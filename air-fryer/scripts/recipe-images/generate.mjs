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
import { generateImage } from './cf.mjs';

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

const W = 1024, H = 848; // 6:5 come le immagini esistenti; x2 = 2048x1696
const work = path.join(ROOT, '.recipe-images', slug);
const outDir = path.join(ROOT, 'public/images/recipes', slug);
fs.mkdirSync(work, { recursive: true });
fs.mkdirSync(outDir, { recursive: true });

// Asset fissi approvati (cestello, spruzzino...): scripts/recipe-images/assets/<nome>.png
const assetFile = (name) => {
  const f = path.join(ROOT, 'scripts/recipe-images/assets', `${name}.png`);
  if (!fs.existsSync(f)) throw new Error(`Asset mancante: ${f}`);
  return f;
};
const hero = path.join(ROOT, 'public/images/recipes', `${recipe.image || slug}.webp`);

// Una scena può essere una stringa oppure { "scene": "...", "refs": [4, 5] }:
// refs sono i passaggi precedenti da usare come riferimento (stessi pezzi, stesso
// cestello). Senza refs il riferimento è solo la copertina (luce, colori, tavolo):
// FLUX.2 tende a ricopiare l'immagine di riferimento, quindi un passaggio
// precedente si passa solo quando la scena ne è davvero la continuazione.
const stepOf = (i) => (typeof shots.steps[i] === 'string' ? { scene: shots.steps[i], refs: [] } : { refs: [], ...shots.steps[i] });

const buildPrompt = (i) => {
  const { scene, refs, cover } = stepOf(i);
  const lines = [
    shots.style,
    `Recipe context: ${shots.subject}`,
    `Scene for step ${i + 1} of ${shots.steps.length}: ${scene}`,
    'Compose a new photograph of this scene. The reference images are only for consistency, do not copy their composition.',
  ];
  let k = 1;
  if (cover !== false && fs.existsSync(hero)) lines.push(`Reference image ${k++} (cover): use it only for light, colour palette and the wooden table.`);
  for (const r of refs) {
    if (typeof r === 'string' && r.startsWith('asset:')) {
      const name = r.slice(6);
      lines.push(`Reference image ${k++} (${name}): this is exactly the ${name === 'basket' ? 'air fryer basket' : name === 'sprayer' ? 'oil sprayer' : name} to show; keep its exact shape, material and colour.`);
    } else lines.push(`Reference image ${k++} (step ${r}): keep the same food pieces (same number, cut and type) as in it.`);
  }
  return lines.join('\n');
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
  const step = stepOf(i);
  const prompt = buildPrompt(i);
  if (dryRun) { console.log(`\n--- step ${i + 1} (${step.model || '4b'}) ---\n${prompt}`); return; }
  const raw = path.join(work, draft ? `draft_${i + 1}_${seedArg ?? 'base'}.png` : `step_${i + 1}.png`);
  if (useDraft) {
    const d = path.join(work, `draft_${i + 1}_${seedArg}.png`);
    if (!fs.existsSync(d)) throw new Error(`Bozza non trovata: ${d}`);
    fs.copyFileSync(d, raw);
    return finalize(i, raw);
  }
  // "use_asset": il passaggio è direttamente l'immagine di un asset approvato (nessuna chiamata).
  if (step.use_asset) {
    await sharp(assetFile(step.use_asset)).resize(W, H, { fit: 'cover' }).png().toFile(raw);
    if (draft) { console.log(`bozza step ${i + 1}: ${raw} (asset ${step.use_asset})`); return; }
    return finalize(i, raw);
  }
  // Riferimenti: copertina (se esiste e non disattivata), passaggi precedenti, asset fissi.
  const refs = [];
  if (step.cover !== false && fs.existsSync(hero)) refs.push(hero);
  for (const r of step.refs) {
    if (typeof r === 'string' && r.startsWith('asset:')) { refs.push(assetFile(r.slice(6))); continue; }
    const f = path.join(work, `step_${r}.png`);
    if (!fs.existsSync(f)) throw new Error(`Il passaggio ${i + 1} usa come riferimento il passaggio ${r}, che non è ancora stato generato`);
    refs.push(f);
  }
  const png = await generateImage({
    prompt, refs: refs.slice(0, 4), model: step.model || '4b',
    seed: seedArg ?? step.seed ?? (shots.seed ?? 1234) + i, width: W, height: H,
  });
  await sharp(png).png().toFile(raw);
  if (draft) { console.log(`bozza step ${i + 1}: ${raw}`); return; }
  return finalize(i, raw);
}

for (let i = 0; i < shots.steps.length; i++) {
  if (only && only !== i + 1) continue;
  await generate(i);
}
