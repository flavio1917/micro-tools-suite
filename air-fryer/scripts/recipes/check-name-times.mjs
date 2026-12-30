#!/usr/bin/env node
// Controllo: i tempi scritti nel nome di una ricetta devono coincidere con il suo
// tempo di cottura (campo "time", quello del badge sulle card e del timer).
//
// Campi controllati, in tutte e 4 le lingue: title (nome, card, schema Recipe),
// seoTitle (<title>) e seoH1 (H1). Si cercano:
//  - minuti: "in 8 Minuti", "15 Min", "8 Minutes", "20 minutos", "15-Minute", "8'";
//    se il numero è diverso dal tempo di cottura è un'incoerenza (errore);
//  - ore: "1 Ora", "1 Hour", "1 Hora", "1 Heure"; se ore x 60 è diverso dal tempo
//    di cottura è un caso da verificare (avviso): un'ora può essere un arrotondamento.
//
// Uso:  node scripts/recipes/check-name-times.mjs   (esce con codice 1 se trova errori)
// Lo stesso controllo gira dentro scripts/seo-check.mjs a fine build.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const LANGS = ['it', 'en', 'es', 'fr'];
export const FIELDS = ['title', 'seoTitle', 'seoH1'];

const MINUTES = /(\d+)(?:\s*[-–]\s*(\d+))?\s*-?\s*(?:minut[a-z]*|mins?\b|')/gi;
const HOURS = /(\d+(?:[.,]\d+)?)\s*(?:hours?|horas?|heures?|or[ae])\b/gi;

const parseTime = (t) => {
  const m = String(t ?? '').match(/^\s*(\d+)(?:\s*[-–]\s*(\d+))?\s*$/);
  return m ? { from: Number(m[1]), to: Number(m[2] ?? m[1]) } : null;
};

// Restituisce { errors, warnings }: ogni voce ha lang, slug, field, text, found, time.
export function checkNameTimes(datasets) {
  const errors = [];
  const warnings = [];
  for (const lang of LANGS) {
    for (const r of datasets[lang] || []) {
      const time = parseTime(r.time);
      for (const field of FIELDS) {
        const text = r[field];
        if (!text || typeof text !== 'string') continue;
        const base = { lang, slug: r.slug, field, text, time: r.time, prep: r.prep_time };
        for (const m of text.matchAll(MINUTES)) {
          const from = Number(m[1]);
          const to = Number(m[2] ?? m[1]);
          const ok = time && time.from === from && time.to === to;
          if (!ok) errors.push({ ...base, found: m[0].trim() });
        }
        for (const m of text.matchAll(HOURS)) {
          const minutes = Number(m[1].replace(',', '.')) * 60;
          const ok = time && time.from === minutes && time.to === minutes;
          if (!ok) warnings.push({ ...base, found: m[0].trim() });
        }
      }
    }
  }
  return { errors, warnings };
}

export function loadDatasets(dataDir) {
  return Object.fromEntries(LANGS.map((l) => [l, JSON.parse(fs.readFileSync(path.join(dataDir, `recipes-${l}.json`), 'utf8'))]));
}

export const describe = (x) => `${x.lang} ${x.slug} [${x.field}] "${x.text}": "${x.found}" ma cottura ${x.time} min`;

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dataDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'src', 'data');
  const { errors, warnings } = checkNameTimes(loadDatasets(dataDir));
  let checked = 0;
  for (const [lang, list] of Object.entries(loadDatasets(dataDir))) checked += list.length;
  console.log(`check-name-times: ${checked} ricette controllate (${LANGS.join(', ')})`);
  for (const e of errors) console.log(`  INCOERENZA  ${describe(e)}`);
  for (const w of warnings) console.log(`  DA VERIFICARE  ${describe(w)}`);
  console.log(`check-name-times: ${errors.length} incoerenze, ${warnings.length} da verificare`);
  process.exit(errors.length ? 1 : 0);
}
