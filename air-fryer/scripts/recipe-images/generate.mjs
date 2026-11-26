// Genera le immagini dei passaggi di una ricetta con Cloudflare Workers AI
// (FLUX.2 [klein] 4B, quota gratuita) e le ingrandisce a 2K con Real-ESRGAN.
//
// Uso:
//   CF_ACCOUNT_ID=... node scripts/recipe-images/generate.mjs <slug> [--only 3] [--dry-run]
//
// - Le scene di ogni passaggio stanno in scripts/recipe-images/shots/<slug>.json
//   (regole fisse in "style", una scena per istruzione in "steps").
// - Riferimenti passati al modello: la foto di copertina della ricetta (luce,
//   colori, tavolo) e l'immagine del passaggio precedente (stessi pezzi, stesso
//   cestello), così la sequenza resta coerente.
// - Il token Cloudflare non sta nel codice: lo aggiunge il proxy della sessione
//   alle richieste verso api.cloudflare.com (CF_API_TOKEN serve solo in locale).
// - Uscita: public/images/recipes/<slug>/step_N.jpg a 2048 px di larghezza.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const args = process.argv.slice(2);
const slug = args.find((a) => !a.startsWith('--'));
const only = args.includes('--only') ? Number(args[args.indexOf('--only') + 1]) : null;
const dryRun = args.includes('--dry-run');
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

const buildPrompt = (i) => [
  shots.style,
  `Recipe context: ${shots.subject}`,
  `Scene for step ${i + 1} of ${shots.steps.length}: ${shots.steps[i]}`,
  i > 0 ? 'Keep exactly the same food pieces (same number, cut and type), the same black air fryer basket and the same table as in the previous step reference image.' : '',
  'Use the cover reference image only for light, colour palette and the wooden table.',
].filter(Boolean).join('\n');

async function generate(i) {
  const prompt = buildPrompt(i);
  if (dryRun) { console.log(`\n--- step ${i + 1} ---\n${prompt}`); return; }
  const form = new FormData();
  form.append('prompt', prompt);
  form.append('width', String(W));
  form.append('height', String(H));
  form.append('seed', String(shots.seed ?? 1234));
  form.append('input_image_0', new Blob([await ref512(hero)], { type: 'image/png' }), 'cover.png');
  const prev = path.join(work, `step_${i}.png`);
  if (i > 0 && fs.existsSync(prev)) form.append('input_image_1', new Blob([await ref512(prev)], { type: 'image/png' }), 'previous.png');

  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${process.env.CF_ACCOUNT_ID}/ai/run/${MODEL}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.CF_API_TOKEN || 'proxy-injected'}` },
    body: form,
  });
  const type = res.headers.get('content-type') || '';
  if (!res.ok) throw new Error(`Cloudflare ${res.status}: ${(await res.text()).slice(0, 400)}`);
  let png;
  if (type.startsWith('image/')) png = Buffer.from(await res.arrayBuffer());
  else {
    const body = await res.json();
    const b64 = body?.result?.image;
    if (!b64) throw new Error(`Risposta senza immagine: ${JSON.stringify(body).slice(0, 400)}`);
    png = Buffer.from(b64, 'base64');
  }
  const raw = path.join(work, `step_${i + 1}.png`);
  await sharp(png).png().toFile(raw);

  // Ingrandimento x2 con Real-ESRGAN, poi JPEG (il sito usa step_N.jpg)
  const big = path.join(work, `step_${i + 1}_2k.png`);
  execFileSync('python3', [path.join(ROOT, 'scripts/recipe-images/upscale.py'), process.env.ESRGAN_MODEL || '/opt/esrgan/RealESRGAN_x2plus.pth', raw, big], { stdio: 'inherit' });
  const out = path.join(outDir, `step_${i + 1}.jpg`);
  await sharp(big).jpeg({ quality: 82, mozjpeg: true }).toFile(out);
  const m = await sharp(out).metadata();
  console.log(`step ${i + 1}: ${m.width}x${m.height}, ${(fs.statSync(out).size / 1024).toFixed(0)} KB`);
}

for (let i = 0; i < shots.steps.length; i++) {
  if (only && only !== i + 1) continue;
  await generate(i);
}
