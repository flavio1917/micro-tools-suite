// Varianti di modello: altri codici modello per cui un manuale riporta gli stessi codici errore
// del modello già nel database (chiave = canonical_slug). Ogni variante è stata controllata con
// pdftotext: la pagina indicata contiene tutti gli expected_codes e nessun altro codice del display.
// NA350, NA352 e NA353 (philips-na351) non ci sono ancora: il manuale ufficiale NA35x ora è nel registro
// (manual_refs in scripts/error-codes/sources.json), ma le varianti vanno prima controllate sulla copertina.

type Lang = 'it' | 'en' | 'es' | 'fr';

export interface ModelVariant {
  model_spec: string;
  source_url: string;
  source_host: 'official' | 'retailer';
  printed_page: number;
  pdf_page: number;
  sha256: string;
  verified_at: string;
  expected_codes: string[];
}

export const modelVariants: Record<string, ModelVariant[]> = {
  // Manuale NA230/NA231 (in copertina «NA230, NA231»), sezione inglese, p. 16.
  'philips-na220-na221': [
    {
      model_spec: 'NA230',
      source_url: 'https://m.media-amazon.com/images/I/B1LucFIoNVL.pdf',
      source_host: 'retailer',
      printed_page: 16,
      pdf_page: 16,
      sha256: '4d5592c455b5bea010caaaee595154a160d5b859efca7d667a55c30e5f883daf',
      verified_at: '2026-12-14',
      expected_codes: ['E1', 'E4', 'E6', 'E9', 'E12'],
    },
    {
      model_spec: 'NA231',
      source_url: 'https://m.media-amazon.com/images/I/B1LucFIoNVL.pdf',
      source_host: 'retailer',
      printed_page: 16,
      pdf_page: 16,
      sha256: '4d5592c455b5bea010caaaee595154a160d5b859efca7d667a55c30e5f883daf',
      verified_at: '2026-12-14',
      expected_codes: ['E1', 'E4', 'E6', 'E9', 'E12'],
    },
  ],
  // Manuale ufficiale De'Longhi IT-5712511411 (in copertina «FH1396»), tabella anomalie a p. 11 (EI stampato al posto di E1).
  'delonghi-fh1394': [
    {
      model_spec: 'FH1396',
      source_url: 'https://dls.delonghigroup.com/files/docs/5/IT-5712511411.pdf',
      source_host: 'official',
      printed_page: 11,
      pdf_page: 12,
      sha256: 'c22a0877e2c2252bbc22ccda4f48bc41aa9477e2cfb750c6e443d8c55a714483',
      verified_at: '2026-12-14',
      expected_codes: ['E1', 'E3', 'E5', 'E6'],
    },
  ],
};

// Riga «Gli stessi codici valgono anche per…»: {models} = codici delle varianti separati da virgola,
// {manual} = link alla fonte, {page} = pagina stampata.
export const variantLineI18n: Record<Lang, { template: string; manual: string }> = {
  it: { template: 'Gli stessi codici valgono anche per: {models} ({manual}, p. {page}).', manual: 'manuale' },
  en: { template: 'The same codes also apply to: {models} ({manual}, p. {page}).', manual: 'manual' },
  es: { template: 'Los mismos códigos valen también para: {models} ({manual}, p. {page}).', manual: 'manual' },
  fr: { template: "Les mêmes codes s'appliquent aussi à : {models} ({manual}, p. {page}).", manual: 'manuel' },
};

export interface VariantLine {
  before: string;
  manual: string;
  after: string;
  url: string;
}

/** Una riga per fonte (stesso manuale e stessa pagina), con il testo diviso attorno al link. */
export function variantLines(canonicalSlug: string, lang: Lang): VariantLine[] {
  const variants = modelVariants[canonicalSlug] || [];
  const t = variantLineI18n[lang] || variantLineI18n.it;
  const groups = new Map<string, ModelVariant[]>();
  for (const v of variants) {
    const key = `${v.source_url}|${v.printed_page}`;
    groups.set(key, [...(groups.get(key) || []), v]);
  }
  return [...groups.values()].map((group) => {
    const text = t.template
      .replace('{models}', group.map((v) => v.model_spec).join(', '))
      .replace('{page}', String(group[0].printed_page));
    const [before, after] = text.split('{manual}');
    return { before, manual: t.manual, after, url: group[0].source_url };
  });
}

/** Codici modello delle varianti, per la ricerca dell'hub. */
export const variantModelSpecs = (canonicalSlug: string): string[] =>
  (modelVariants[canonicalSlug] || []).map((v) => v.model_spec);
