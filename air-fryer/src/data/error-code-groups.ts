// Codici errore diversi da E1–E4, raggruppati per tipo di problema (hub dei codici errore).
// I codici e le spiegazioni restano nel database e nel registro scripts/error-codes/sources.json:
// qui c'è solo a quale gruppo appartiene ogni codice, in base a ciò che dice il manuale.
// Un codice nuovo nel database che manca qui ferma la build: va assegnato a un gruppo a mano.
import { displayCodesOf, firstSentence, firstSentences, listedModels, modelName, sourceOf, type ErrorLang } from '../lib/error-code-text';
import displayMessages from './error-display-messages.json';

export type GroupId = 'sensor' | 'heat' | 'fan' | 'basket' | 'power' | 'generic' | 'status';
/** Ordine delle sezioni nella pagina. */
export const GROUP_ORDER: GroupId[] = ['sensor', 'heat', 'fan', 'basket', 'power', 'generic', 'status'];

const CODE_GROUP: Record<string, GroupId> = {
  // Cosori: secondo sensore, altra zona o altro cestello (circuito aperto o cortocircuito).
  'cosori:E21': 'sensor', 'cosori:E22': 'sensor', 'cosori:E24': 'sensor', 'cosori:E25': 'sensor', 'cosori:E26': 'sensor', 'cosori:E27': 'sensor',
  'tefal:Er. 4': 'sensor',
  'cosori:E28': 'heat', 'typhur:E11': 'heat', 'tefal:Er. 3': 'heat',
  'cosori:E12': 'fan', 'cosori:E30': 'fan', 'tefal:Er. 1': 'fan', 'tefal:Er. 2': 'fan',
  'ninja:LID': 'basket',
  'tefal:Er. 5': 'power', 'tefal:Er. 6': 'power',
  // Il manuale segnala il malfunzionamento senza dire quale parte è coinvolta.
  'philips:E6': 'generic', 'philips:E9': 'generic', 'philips:E12': 'generic',
  'delonghi:E5': 'generic', 'delonghi:E6': 'generic',
  'ninja:E': 'generic',
  'typhur:E12': 'generic', 'typhur:E16': 'generic',
};

// Codici del database senza un manuale ufficiale verificato: fuori dai gruppi.
const UNVERIFIED = new Set([
  'philips-na555:E12', // home.id pubblica solo la guida rapida della NA555, senza i codici
]);

const E1_TO_E4 = /^E0?[1-4]$/i;

export interface GroupSource { model: string; spec: string; url: string; page?: number }
export interface GroupRow { codes: string[]; label: string; meaning: string; brands: { brand: string; sources: GroupSource[] }[] }

// In questi gruppi il manuale dice anche che cosa fare: si tiene più della prima frase.
const WITH_ACTION: GroupId[] = ['heat', 'fan', 'power', 'basket'];

/** Righe di ogni gruppo: una per codice e significato, con marca, modelli e pagina del manuale. */
export function groupRows(lang: ErrorLang): Record<GroupId, GroupRow[]> {
  const out = Object.fromEntries(GROUP_ORDER.map((g) => [g, [] as GroupRow[]])) as Record<GroupId, GroupRow[]>;
  const add = (group: GroupId, brand: string, source: GroupSource, row: Omit<GroupRow, 'brands'>) => {
    let same = out[group].find((r) => r.label === row.label && r.meaning === row.meaning);
    if (!same) out[group].push((same = { ...row, brands: [] }));
    const entry = same.brands.find((b) => b.brand === brand);
    if (entry) entry.sources.push(source);
    else same.brands.push({ brand, sources: [source] });
  };

  for (const m of listedModels) {
    // Codici dello stesso modello con la stessa spiegazione: una riga sola («E12 / E16»).
    const perMeaning = new Map<string, { group: GroupId; codes: string[]; text: string; err: any }>();
    for (const err of m.error_codes || []) {
      const codes = displayCodesOf(err).filter((c) => !E1_TO_E4.test(c));
      if (codes.length === 0 || UNVERIFIED.has(`${m.canonical_slug}:${err.code}`)) continue;
      const group = CODE_GROUP[`${m.brand_slug}:${codes[0]}`];
      if (!group || codes.some((c) => CODE_GROUP[`${m.brand_slug}:${c}`] !== group)) {
        throw new Error(`Codice senza gruppo in src/data/error-code-groups.ts: ${m.canonical_slug} ${codes.join(' / ')}`);
      }
      const diagnosis = err.localized?.[lang]?.diagnosis || '';
      const text = WITH_ACTION.includes(group) ? firstSentences(diagnosis, 230) : firstSentence(diagnosis);
      if (!text || !sourceOf(err, lang)) throw new Error(`Codice senza testo o senza fonte: ${m.canonical_slug} ${err.code}`);
      const generic = codes.reduce((t, c) => t.split(new RegExp(`\\b${c.replace('.', '\\.')}\\b`)).join('#'), text);
      const key = `${group}|${generic}`;
      const hit = perMeaning.get(key);
      if (hit) hit.codes.push(...codes);
      else perMeaning.set(key, { group, codes: [...codes], text: generic, err });
    }
    for (const { group, codes, text, err } of perMeaning.values()) {
      const label = err.source?.printed_as || codes.join(', ');
      add(group, m.brand_slug, { model: modelName(m, lang), spec: m.model_spec, ...sourceOf(err, lang)! },
        { codes, label, meaning: text.split('#').join(codes.join('/')) });
    }
  }

  const byId = new Map(listedModels.map((m) => [m.canonical_slug, m]));
  for (const msg of displayMessages as any[]) {
    const m = byId.get(msg.model_id);
    if (!m) continue;
    add(msg.group as GroupId, m.brand_slug,
      { model: modelName(m, lang), spec: m.model_spec, url: msg.source.manual_url, page: msg.source.manual_page },
      { codes: [msg.display], label: msg.display, meaning: msg.meaning[lang] });
  }
  return out;
}

/** Codici realmente presenti nel database («marca:codice»), per controllare la tabella riassuntiva. */
export const documentedCodes = new Set<string>([
  ...listedModels.flatMap((m) => (m.error_codes || []).flatMap((c: any) => displayCodesOf(c).map((d) => `${m.brand_slug}:${d}`))),
  ...(displayMessages as any[]).map((x) => `${x.model_id.split('-')[0]}:${x.display}`),
]);
