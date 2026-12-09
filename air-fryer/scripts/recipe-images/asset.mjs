// Genera un'immagine di riferimento fissa (cestello, spruzzino...) da usare in
// tutte le ricette: node scripts/recipe-images/asset.mjs basket [--model 9b] [--seed N]
// Salva una bozza in .recipe-images/assets/; quella approvata va copiata in
// scripts/recipe-images/assets/<nome>.png.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { generateImage } from './cf.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const args = process.argv.slice(2);
const name = args.find((a) => !a.startsWith('--') && !/^\d+$/.test(a) && a !== '9b' && a !== '4b');
const model = args.includes('--model') ? args[args.indexOf('--model') + 1] : '9b';
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/recipe-images/assets/assets.json'), 'utf8'));
const item = cfg.items[name];
if (!item) throw new Error(`Asset sconosciuto: ${name}`);
const seed = args.includes('--seed') ? Number(args[args.indexOf('--seed') + 1]) : item.seed;
const png = await generateImage({ prompt: `${cfg.style}\n${item.prompt}`, model, seed, width: 1024, height: 848 });
const dir = path.join(ROOT, '.recipe-images/assets');
fs.mkdirSync(dir, { recursive: true });
const out = path.join(dir, `${name}_${model}_${seed}.png`);
await sharp(png).png().toFile(out);
console.log(out);
