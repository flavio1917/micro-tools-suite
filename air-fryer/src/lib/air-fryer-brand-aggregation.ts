import type { AirFryerModel } from '../types/air-fryer';
import { rawV2Models } from './air-fryer-db';
import { byFamily, displayCodesOf, MAX_REPEATED, meaningKey, modelName, type ErrorLang } from './error-code-text';
import { toSafeAnchorId } from './air-fryer-anchor';

export interface BrandMessage {
  /** Voce del database da mostrare nella scheda (la spiegazione più breve tra quelle equivalenti). */
  error: any;
  /** Codici uniti perché hanno la stessa spiegazione; per le voci-sintomo c'è solo la chiave. */
  codes: string[];
  models: { name: string; spec: string }[];
  slug: string;
  anchorId: string;
  /** Codice di una scheda precedente con la stessa spiegazione, documentata su altri modelli. */
  sameAs?: string;
}

/**
 * Codici di una marca per la vista «marca scelta»: una scheda per significato, non per modello.
 * - stesso codice e stesso significato su più modelli: una scheda, con l'elenco dei modelli;
 * - codici diversi con la stessa spiegazione sugli stessi modelli: una scheda («E1 / E2»);
 * - stesso codice con significati o tempi di attesa diversi: schede separate, con ancore diverse
 *   (Philips E1: 60 minuti sulla serie 1000, 15 sulle serie 2000 e 3000).
 */
export function aggregateBrandMessages(brandModels: AirFryerModel[], lang: ErrorLang): BrandMessage[] {
  const ids = new Set(brandModels.map((m) => m.id));
  const perCode = new Map<string, BrandMessage>();
  for (const m of rawV2Models.filter((x) => ids.has(x.canonical_slug))) {
    for (const error of m.error_codes || []) {
      const text = error.localized?.[lang]?.diagnosis || '';
      const codes = displayCodesOf(error);
      const id = codes.length > 0 ? codes.join('/') : error.code;
      const key = `${id}|${meaningKey(text)}|${minutesOf(text)}`;
      const model = { name: modelName(m, lang), spec: m.model_spec };
      const hit = perCode.get(key);
      if (!hit) {
        perCode.set(key, { error, codes: codes.length > 0 ? codes : [error.code], models: [model], slug: m.canonical_slug, anchorId: '' });
        continue;
      }
      hit.models.push(model);
      if (text.length < hit.error.localized[lang].diagnosis.length) Object.assign(hit, { error, slug: m.canonical_slug });
    }
  }

  // Seconda passata: codici diversi, stessa spiegazione (senza contare il codice) e stessi modelli.
  const perText = new Map<string, BrandMessage>();
  for (const msg of perCode.values()) {
    const plain = withoutCodes(msg.error.localized[lang].diagnosis, msg.codes, '#');
    const key = `${plain}|${msg.models.map((x) => x.spec || x.name).sort().join(',')}`;
    const hit = displayCodesOf(msg.error).length > 0 ? perText.get(key) : undefined;
    if (!hit) { perText.set(key, msg); continue; }
    hit.codes.push(...msg.codes);
    hit.error = { ...hit.error, localized: { ...hit.error.localized, [lang]: { ...hit.error.localized[lang], diagnosis: plain.split('#').join(hit.codes.join('/')) } } };
  }

  const seen = new Map<string, number>();
  const firstCode = new Map<string, string>();
  return [...perText.values()]
    .sort((a, b) => byFamily(a.codes[0], b.codes[0]) || b.models.length - a.models.length)
    .map((msg) => {
      const base = toSafeAnchorId(`brand-${rawV2Models.find((m) => m.canonical_slug === msg.slug)!.brand_slug}-error`, msg.codes.join('-'));
      const n = (seen.get(base) || 0) + 1;
      seen.set(base, n);
      const plain = withoutCodes(msg.error.localized[lang].diagnosis, msg.codes);
      const sameAs = plain.length > MAX_REPEATED ? firstCode.get(plain) : undefined;
      if (!sameAs) firstCode.set(plain, msg.codes[0]);
      return { ...msg, sameAs, anchorId: n > 1 ? `${base}-${n}` : base };
    });
}

/** I minuti di attesa indicati nel testo: due spiegazioni con tempi diversi non sono equivalenti. */
const minutesOf = (text: string): string => [...text.matchAll(/(\d+)\s*min/gi)].map((m) => m[1]).join(',');

/** La spiegazione con i codici sostituiti da un segnaposto, per confrontare testi uguali su codici diversi. */
export function withoutCodes(text: string, codes: string[], mark = '#'): string {
  return codes.reduce((t, c) => t.replace(new RegExp(`(?<![\\p{L}\\d])${c.replace('.', '\\.')}(?![\\p{L}\\d])`, 'gu'), mark), text);
}

export function aggregateBrandSuggestions(brandModels: AirFryerModel[]): string[] {
  const allSuggestions: string[] = [];

  for (const model of brandModels) {
    if (model.generic_suggestions) {
      allSuggestions.push(...model.generic_suggestions);
    }
  }

  // Deduplicate identical or very similar suggestions
  const uniqueSuggestions: string[] = [];
  const seenNormalized = new Set<string>();

  for (const sugg of allSuggestions) {
    // Normalize string for comparison: lowercase, remove punctuation, remove extra spaces
    const normalized = sugg.toLowerCase().replace(/[.,!?;:]/g, '').replace(/\s+/g, ' ').trim();
    
    // Very simple fuzzy matching: if a suggestion is a direct substring or very close, skip
    // For simplicity, we just use strict normalized equality here, which handles 90% of duplicates
    if (!seenNormalized.has(normalized)) {
      seenNormalized.add(normalized);
      uniqueSuggestions.push(sugg);
    }
  }

  return uniqueSuggestions;
}
