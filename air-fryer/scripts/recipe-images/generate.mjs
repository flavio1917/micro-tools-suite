// Genera le immagini dei passaggi di una ricetta con Cloudflare Workers AI
// (FLUX.2 [klein] 4B, quota gratuita) e le ingrandisce a 2K con Real-ESRGAN.
//
// Uso:
//   CF_ACCOUNT_ID=... NODE_USE_ENV_PROXY=1 node scripts/recipe-images/generate.mjs <slug> [--only 3] [--dry-run]
//   (NODE_USE_ENV_PROXY=1 fa passare il fetch di Node dal proxy della sessione cloud)
//
// - Le scene di ogni passaggio stanno in scripts/recipe-images/shots/<slug>.json
//   (regole fisse in "style", una scena per istruzione in "steps").
// - Riferimenti passati al modello: la foto di copertina della ricetta (luce,
//   colori, tavolo) e l'immagine del passaggio precedente (stessi pezzi, stesso
//   cestello), così la sequenza resta coerente.
// - Il token Cloudflare non sta nel codice: lo aggiunge il proxy della sessione
//   alle richieste verso api.cloudflare.com (CF_API_TOKEN serve solo in locale).
// - Uscita: public/images/recipes/<slug>/step_N.jpg a 2048 px di larghezza.
// - --draft --seed N: prova veloce a 1024 px (niente ingrandimento) per scegliere
//   il seme migliore, da fissare poi come "seed" del passaggio nel file delle scene.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const args = process.argv.slice(2);
const slug = args.find((a) => !a.startsWith('--'));
const only = args.includes('--only') ? Number(args[args.indexOf('--only') + 1]) : null;
const dryRun = args.includes('--dry-run');
const draft = args.includes('--draft'); // solo immagine 1024 in .recipe-images, senza ingrandimento
const seedArg = args.includes('--seed') ? Number(args[args.indexOf('--seed') + 1]) : null;
const useDraft = args.includes('--use-draft'); // con --only N --seed S: promuove la bozza scelta senza rigenerarla
if (!slug) { console.error('Uso: node scripts/recipe-images/generate.mjs <slug> [--only N] [--dry-run]'); process.exit(1); }

const shots = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/recipe-images/shots', `${slug}.json`), 'utf8'));
const recipe = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/recipes-it.json'), 'utf8')).find((r) => r.slug === slug);
if (!recipe) throw new Error(`Ricetta non trovata: ${slug}`);
if (shots.steps.length !== recipe.instructions.length) {
  throw new Error(`Le scene (${shots.steps.length}) devono essere una per istruzione (${recipe.instructions.length})`);
}

const MODEL = '@cf/black-forest-labs/flux-2-klein-4b';
const W = 1024, H = 848; // 6:5 come le immagini esistenti; x2 = 2048x1696
const work = path.join(ROOT, '.recipe-images', slug);
const outDir = path.join(ROOT, 'public/images/recipes', slug);
fs.mkdirSync(work, { recursive: true });
fs.mkdirSync(outDir, { recursive: true });

const ref512 = async (file) => sharp(file).resize(512, 512, { fit: 'inside' }).png().toBuffer();
const hero = path.join(ROOT, 'public/images/recipes', `${recipe.image || slug}.webp`);

// Una scena può essere una stringa oppure { "scene": "...", "refs": [4, 5] }:
// refs sono i passaggi precedenti da usare come riferimento (stessi pezzi, stesso
// cestello). Senza refs il riferimento è solo la copertina (luce, colori, tavolo):
// FLUX.2 tende a ricopiare l'immagine di riferimento, quindi un passaggio
// precedente si passa solo quando la scena ne è davvero la continuazione.
const stepOf = (i) => (typeof shots.steps[i] === 'string' ? { scene: shots.steps[i], refs: [] } : { refs: [], ...shots.steps[i] });

const buildPrompt = (i) => {
  const { scene, refs } = stepOf(i);
  return [
    shots.style,
    `Recipe context: ${shots.subject}`,
    `Scene for step ${i + 1} of ${shots.steps.length}: ${scene}`,
    'Compose a new photograph of this scene. The reference images are only for consistency, do not copy their composition.',
    'Reference image 1 (cover): use it only for light, colour palette and the wooden table.',
    ...refs.map((n, k) => `Reference image ${k + 2} (step ${n}): keep the same food pieces (same number, cut and type) and the same air fryer basket as in it.`),
  ].join('\n');
};

async function finalize(i, raw) {
  // Ingrandimento x2 con Real-ESRGAN, poi JPEG (il sito usa step_N.jpg)
  const big = path.join(work, `step_${i + 1}_2k.png`);
  execFileSync('python3', [path.join(ROOT, 'scripts/recipe-images/upscale.py'), process.env.ESRGAN_MODEL || '/opt/esrgan/RealESRGAN_x2plus.pth', raw, big], { stdio: 'inherit' });
  const out = path.join(outDir, `step_${i + 1}.jpg`);
  await sharp(big).jpeg({ quality: 82, mozjpeg: true }).toFile(out);
  const m = await sharp(out).metadata();
  console.log(`step ${i + 1}: ${m.width}x${m.height}, ${(fs.statSync(out).size / 1024).toFixed(0)} KB`);
}

async function generate(i) {
  const prompt = buildPrompt(i);
  if (dryRun) { console.log(`\n--- step ${i + 1} ---\n${prompt}`); return; }
  if (useDraft) {
    const d = path.join(work, `draft_${i + 1}_${seedArg}.png`);
    if (!fs.existsSync(d)) throw new Error(`Bozza non trovata: ${d}`);
    const raw = path.join(work, `step_${i + 1}.png`);
    fs.copyFileSync(d, raw);
    return finalize(i, raw);
  }
  const form = new FormData();
  form.append('prompt', prompt);
  form.append('width', String(W));
  form.append('height', String(H));
  form.append('seed', String(seedArg ?? stepOf(i).seed ?? (shots.seed ?? 1234) + i));
  form.append('input_image_0', new Blob([await ref512(hero)], { type: 'image/png' }), 'cover.png');
  const refs = stepOf(i).refs.slice(0, 3);
  for (const [k, n] of refs.entries()) {
    const ref = path.join(work, `step_${n}.png`);
    if (!fs.existsSync(ref)) throw new Error(`Il passaggio ${i + 1} usa come riferimento il passaggio ${n}, che non è ancora stato generato`);
    form.append(`input_image_${k + 1}`, new Blob([await ref512(ref)], { type: 'image/png' }), `step_${n}.png`);
  }

  // Fino a 4 tentativi sugli errori temporanei (5xx); la quota gratuita
  // esaurita (429 o errore di quota) si ferma subito: riprende dopo le 00:00 UTC.
  let res;
  for (let attempt = 1; ; attempt++) {
    res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${process.env.CF_ACCOUNT_ID}/ai/run/${MODEL}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.CF_API_TOKEN || 'proxy-injected'}` },
      body: form,
    });
    if (res.ok) break;
    const text = (await res.text()).slice(0, 400);
    if (res.status === 429 || /quota|neurons|limit/i.test(text)) throw new Error(`Quota Cloudflare esaurita per oggi (riprende alle 00:00 UTC): ${text}`);
    if (res.status < 500 || attempt === 4) throw new Error(`Cloudflare ${res.status}: ${text}`);
    console.log(`step ${i + 1}: errore ${res.status}, nuovo tentativo ${attempt + 1}/4`);
    await new Promise((r) => setTimeout(r, 4000 * attempt));
  }
  const type = res.headers.get('content-type') || '';
  let png;
  if (type.startsWith('image/')) png = Buffer.from(await res.arrayBuffer());
  else {
    const body = await res.json();
    const b64 = body?.result?.image;
    if (!b64) throw new Error(`Risposta senza immagine: ${JSON.stringify(body).slice(0, 400)}`);
    png = Buffer.from(b64, 'base64');
  }
  const raw = path.join(work, draft ? `draft_${i + 1}_${seedArg ?? 'base'}.png` : `step_${i + 1}.png`);
  await sharp(png).png().toFile(raw);
  if (draft) { console.log(`bozza step ${i + 1}: ${raw}`); return; }

  return finalize(i, raw);
}

for (let i = 0; i < shots.steps.length; i++) {
  if (only && only !== i + 1) continue;
  await generate(i);
}
