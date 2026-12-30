// Funzioni comuni all'hub dei codici errore e alle pagine di marca: quali modelli mostrare,
// quali codici compaiono sul display, come accorciare la spiegazione del manuale, da dove viene.
import { rawV2Models } from './air-fryer-db';
import { isHiddenFromLists } from '../data/air-fryer-overrides';

export type ErrorLang = 'it' | 'en' | 'es' | 'fr';

const brandsWithCodes = new Set(rawV2Models.filter((m) => (m.error_codes || []).length).map((m) => m.brand_slug));

/** Modelli mostrati nell'hub: stessi filtri di src/pages/[...lang]/[hub]/[tool]/[brand]/index.astro. */
export const listedModels: any[] = rawV2Models.filter((m) =>
  brandsWithCodes.has(m.brand_slug) &&
  m.is_deduplication_validated !== false &&
  m.metadata?.parsing_status !== 'manual_review' &&
  !(m.duplicate_group && m.is_ambiguous) &&
  m.seo_status !== 'fallback_only' &&
  !isHiddenFromLists(m.canonical_slug) &&
  m.route_slug &&
  ((m.error_codes && m.error_codes.length > 0) || (m.symptoms && m.symptoms.length > 0))
);

// Una frase finisce con . ! ? seguiti da uno spazio: «6.5L» non spezza la frase.
const SENTENCE = /(?:[^.!?]|[.!?](?=[^\s.!?]))+[.!?]+(?=\s|$)/g;
const oneLine = (text: string) => (text || '').replace(/\s+/g, ' ').trim();

export const firstSentence = (text: string): string => {
  const one = oneLine(text);
  return ((one.match(SENTENCE) || [one])[0] || '').trim();
};

/** «Er. 1», «Add Food»: lo spazio dentro un codice non va a capo. */
export const unbroken = (code: string): string => code.replace(/ /g, '\u00a0');

/** Le prime frasi intere che stanno in `max` caratteri. */
export const firstSentences = (text: string, max = 170): string => {
  const one = oneLine(text);
  let out = '';
  for (const part of one.match(SENTENCE) || [one]) {
    const next = `${out} ${part.trim()}`.trim();
    if (next.length > max) break;
    out = next;
  }
  return out || one.slice(0, max);
};

/** Chiave del significato: prima frase, minuscola, senza punteggiatura finale. */
export const meaningKey = (text: string): string => firstSentence(text).toLowerCase().replace(/[\s.!?;:,]+$/, '');

// Codici che compaiono sul display (E1, E02, LID, "Er. 3"...), non le voci-sintomo (SYMPTOM-FAN...).
// display_code può contenerne più di uno separati da "/" (Tefal: "Er. 1 / Er. 2"): ogni parte è un codice.
const CODE_PART = /^[A-Z]{1,3}(?:\.\s?)?\d{0,3}$/i;
export const displayCodesOf = (c: any): string[] => {
  const parts = String(c.display_code || c.code || '').split('/').map((p) => p.trim()).filter(Boolean);
  return parts.length > 0 && parts.every((p) => CODE_PART.test(p)) ? parts : [];
};

const codeNum = (c: string) => Number((c.match(/\d+/) || ['999'])[0]);
export const byCode = (a: string, b: string): number => codeNum(a) - codeNum(b) || a.length - b.length || a.localeCompare(b);
// Per famiglia (lettere, poi numero): «E1, E2, Er. 1», non «E1, Er. 1, E2».
const codeFamily = (c: string) => c.replace(/[^a-z]/gi, '').toUpperCase();
export const byFamily = (a: string, b: string): number => codeFamily(a).localeCompare(codeFamily(b)) || byCode(a, b);

export const modelName = (m: any, lang: ErrorLang): string => m.model_names?.[lang] || m.model_names?.en || m.model_spec;
export const modelLabel = (m: any, lang: ErrorLang): string => `${modelName(m, lang)}${m.model_spec ? ` (${m.model_spec})` : ''}`;

/**
 * Oltre questa lunghezza una spiegazione già mostrata nella pagina non si ripete («Stesso significato di E1.»).
 * Quelle più brevi si riscrivono: sono più chiare del rimando, soprattutto se la marca ha più righe per E1.
 */
export const MAX_REPEATED = 120;

/** Al massimo tre modelli; senza il codice tra parentesi se l'elenco supera `max` caratteri. */
export const listModels = (labels: string[], andMore = '', max = 120): string => {
  const join = (names: string[]) => (names.length > 3 ? `${names.slice(0, 3).join(', ')} ${andMore}`.trim() : names.join(', '));
  const full = join(labels);
  return full.length <= max ? full : join(labels.map((l) => l.replace(/ \([^()]*\)$/, '')));
};

/** I codici più diffusi della marca (per numero di modelli), al massimo `max`, in ordine di famiglia. */
export const topCodesOf = (models: any[], max = 4): string[] => {
  const seen = new Map<string, Set<string>>();
  for (const m of models) {
    for (const c of m.error_codes || []) {
      for (const code of displayCodesOf(c)) seen.set(code, (seen.get(code) || new Set()).add(modelLabel(m, 'it')));
    }
  }
  return [...seen.keys()].sort((a, b) => seen.get(b)!.size - seen.get(a)!.size || byCode(a, b)).slice(0, max).sort(byFamily);
};

/** Fonte di un codice: indirizzo del manuale e pagina (nella lingua della pagina, se il manuale la contiene). */
export const sourceOf = (c: any, lang: ErrorLang): { url: string; page?: number } | null => {
  const url = c.source?.manual_url;
  if (!url || !/^https?:\/\//i.test(url)) return null;
  return { url, page: c.source?.manual_pages?.[lang] ?? c.source?.manual_page ?? undefined };
};
export const PAGE_WORD: Record<ErrorLang, string> = { it: 'pag.', en: 'p.', es: 'pág.', fr: 'p.' };

/** «E21, E22, E24, E25, E26, E27» → «E21, E22, E24–E27» (intervalli da tre codici in su). */
export const compressCodes = (codes: string[]): string => {
  const sorted = [...new Set(codes)].sort(byFamily);
  const out: string[] = [];
  for (let i = 0; i < sorted.length; ) {
    const head = sorted[i].match(/^(\D+)(\d+)$/);
    let j = i;
    while (head && j + 1 < sorted.length) {
      const next = sorted[j + 1].match(/^(\D+)(\d+)$/);
      if (!next || next[1] !== head[1] || Number(next[2]) !== Number(head[2]) + (j + 1 - i)) break;
      j++;
    }
    if (j - i >= 2) out.push(`${sorted[i]}–${sorted[j]}`);
    else out.push(...sorted.slice(i, j + 1));
    i = j + 1;
  }
  return out.join(', ');
};
