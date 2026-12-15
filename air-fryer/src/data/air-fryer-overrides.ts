export type SeoStatus = 'indexable' | 'noindex' | 'fallback_only';
export type Severity = 'safe_check' | 'caution' | 'stop_and_support' | 'manual_review';
export type EvidenceLevel = 'model_specific' | 'brand_inferred' | 'generic';

export interface ErrorOverride {
  severity?: Severity;
  evidence_level?: EvidenceLevel;
}

export interface ModelOverrides {
  route_slug?: string;
  seo_status_override?: SeoStatus;
  is_deduplication_validated?: boolean;
  // La pagina resta raggiungibile (noindex, fuori sitemap) ma non compare in tabelle,
  // liste e ricerca dell'hub e delle pagine di marca: nessun link interno la raggiunge.
  hide_from_lists?: boolean;
  // Title scritto a mano per lingua, solo per la pagina modello (anche nel JSON-LD).
  // Se manca si usa il modello generico modelMetaTitle.
  meta_title?: Partial<Record<'it' | 'en' | 'es' | 'fr', string>>;
  // Nome completo del modello nella pagina modello (H1, sottotitolo, description, FAQ,
  // breadcrumb). Se manca si usa «Marca model_spec».
  display_name?: string;
  errors?: Record<string, ErrorOverride>;
}

export const overrides: Record<string, ModelOverrides> = {
  'philips-na351': {
    route_slug: 'na351',
    seo_status_override: 'indexable',
    is_deduplication_validated: true,
    errors: {
      'E1': { severity: 'caution' },
      'E4': { severity: 'caution' },
      'E12': { severity: 'caution' },
    }
  },
  'philips-na220-na221': {
    route_slug: 'na220-na221',
    seo_status_override: 'indexable',
    is_deduplication_validated: true,
    errors: {
      'E1': { severity: 'caution' },
      'E4': { severity: 'caution' },
      'E6': { severity: 'caution' },
      'E9': { severity: 'caution' },
      'E12': { severity: 'caution' },
    }
  },
  // TurboBlaze CAF-DC601: pagina principale (URL invariato), codici dal manuale USA p.18.
  'cosori-caf-dc601-kus-turboblaze-6-0-quart-smart-air-fryer': {
    route_slug: 'turboblaze-6-0-quart-smart-air-fryer',
    seo_status_override: 'indexable',
    is_deduplication_validated: true,
    display_name: 'Cosori TurboBlaze CAF-DC601-KUS',
    meta_title: {
      it: 'Cosori TurboBlaze CAF-DC601: codici errore e soluzioni',
      en: 'Cosori TurboBlaze CAF-DC601: error codes and fixes',
      es: 'Cosori TurboBlaze CAF-DC601: códigos de error y soluciones',
      fr: "Cosori TurboBlaze CAF-DC601 : codes d'erreur et solutions",
    },
  },
  // Doppione della TurboBlaze CAF-DC601 (stesso manuale): la pagina principale è
  // turboblaze-6-0-quart-smart-air-fryer. Questa resta online ma fuori dalle liste.
  'cosori-caf-dc601-kus-turboblaze-6-0-quart-air-fryer': {
    hide_from_lists: true,
  },
  // Doppione della Cosori CAF-R901-AUS (stesso manuale): la pagina principale è
  // 9-0-quart-dual-basket-air-fryer. Questa resta online ma fuori dalle liste.
  'cosori-caf-r901-aus-9-quart-double-air-fryer': {
    hide_from_lists: true,
  },
};

// Modello da tenere fuori da tabelle, liste e ricerca (pagina comunque generata).
export function isHiddenFromLists(canonicalSlug: string): boolean {
  return overrides[canonicalSlug]?.hide_from_lists === true;
}

// Title scritto a mano per la pagina modello, se esiste per quella lingua.
export function getModelMetaTitle(canonicalSlug: string, lang: 'it' | 'en' | 'es' | 'fr'): string | undefined {
  return overrides[canonicalSlug]?.meta_title?.[lang];
}

// Nome completo scritto a mano per la pagina modello, se esiste.
export function getModelDisplayName(canonicalSlug: string): string | undefined {
  return overrides[canonicalSlug]?.display_name;
}

// Stato SEO effettivo di una pagina modello. Regola: indicizzabile SOLO se
// esplicitamente validata qui con seo_status_override: 'indexable'; tutto il resto
// è noindex (pagine generate dal database, non ancora verificate a mano).
// Deve restare allineato con INDEXABLE_OVERRIDES in astro.config.mjs (sitemap):
// scripts/seo-check.mjs segnala ogni pagina indicizzabile assente dalla sitemap.
export function getEffectiveSeoStatus(canonicalSlug: string): SeoStatus {
  return overrides[canonicalSlug]?.seo_status_override === 'indexable' ? 'indexable' : 'noindex';
}
