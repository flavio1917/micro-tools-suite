// Categorie e raccolte delle ricette: regole e calcoli condivisi da schema, home,
// breadcrumb, menu e pagine categoria. Nomi, slug e testi: src/i18n/recipe-categories.ts.
import recipesIt from '../data/recipes-it.json';
import recipesEn from '../data/recipes-en.json';
import recipesEs from '../data/recipes-es.json';
import recipesFr from '../data/recipes-fr.json';
import { SITE_URL } from './site-urls';
import {
  CATEGORY_IDS, COLLECTION_IDS, GROUP_IDS, GROUP_TEXT, LANGS,
  type CategoryId, type CollectionId, type GroupId, type Lang,
} from '../i18n/recipe-categories';

/** "Veloci": preparazione + cottura. Senza tempo di preparazione il totale non è noto e la ricetta resta fuori. */
export const FAST_MAX_MINUTES = 20;
/** "Leggere": kcal per porzione. */
export const LIGHT_MAX_KCAL = 300;
/** Sotto questa soglia di ricette indicizzabili una pagina categoria non si crea. */
export const MIN_RECIPES = 6;

const DATASETS: Record<Lang, any[]> = { it: recipesIt, en: recipesEn, es: recipesEs, fr: recipesFr };

export const toLang = (lang?: string): Lang => (LANGS.includes(lang as Lang) ? (lang as Lang) : 'it');
export const recipesOf = (lang?: string): any[] => DATASETS[toLang(lang)];

/** Chiave che unisce le versioni linguistiche della stessa ricetta. */
export const recipeKey = (recipe: any): string => recipe.image || recipe.slug;

const italianByKey = new Map<string, any>(recipesIt.map((r: any) => [recipeKey(r), r]));

const minutes = (value: unknown): number | null => {
  const m = String(value ?? '').match(/\d+/);
  return m ? parseInt(m[0], 10) : null;
};

export const cookMinutes = (recipe: any): number | null => minutes(recipe.time);
export const totalMinutes = (recipe: any): number | null => {
  const cook = minutes(recipe.time);
  const prep = minutes(recipe.prep_time);
  return cook === null || prep === null ? null : cook + prep;
};
/** I valori nutrizionali stanno solo nei dati italiani: valgono per tutte le lingue. */
export const recipeKcal = (recipe: any): number | null =>
  (recipe.nutrition ?? italianByKey.get(recipeKey(recipe))?.nutrition)?.kcal ?? null;

export function recipeCategory(recipe: any): CategoryId {
  if (!(CATEGORY_IDS as readonly string[]).includes(recipe.category)) {
    throw new Error(`Ricetta "${recipe.slug}": category mancante o sconosciuta (${recipe.category}). Vedi scripts/recipes/set-category.py`);
  }
  return recipe.category;
}

const COLLECTION_RULES: Record<CollectionId, (recipe: any) => boolean> = {
  veloci: (r) => { const t = totalMinutes(r); return t !== null && t <= FAST_MAX_MINUTES; },
  leggere: (r) => { const k = recipeKcal(r); return k !== null && k <= LIGHT_MAX_KCAL; },
};
export const recipeCollections = (recipe: any): CollectionId[] => COLLECTION_IDS.filter((id) => COLLECTION_RULES[id](recipe));

const inGroup = (recipe: any, id: GroupId): boolean =>
  id in COLLECTION_RULES ? COLLECTION_RULES[id as CollectionId](recipe) : recipeCategory(recipe) === id;

/** Ricette indicizzabili di una categoria o raccolta, nello stesso ordine della home. */
export const groupRecipes = (lang: string | undefined, id: GroupId): any[] =>
  recipesOf(lang).filter((r) => r.noindex !== true && inGroup(r, id));

export const indexableCount = (lang?: string): number => recipesOf(lang).filter((r) => r.noindex !== true).length;

// ---- Pagine esistenti e percorsi -------------------------------------------------------
const PREFIX: Record<Lang, string> = { it: '', en: '/en', es: '/es', fr: '/fr' };
export const CATEGORY_SEGMENT: Record<Lang, string> = { it: 'categoria', en: 'category', es: 'categoria', fr: 'categorie' };

const counts = Object.fromEntries(
  LANGS.map((l) => [l, Object.fromEntries(GROUP_IDS.map((id) => [id, groupRecipes(l, id).length]))])
) as Record<Lang, Record<GroupId, number>>;

export const groupCount = (lang: string | undefined, id: GroupId): number => counts[toLang(lang)][id];
export const groupExists = (lang: string | undefined, id: GroupId): boolean => groupCount(lang, id) >= MIN_RECIPES;

export const recipesIndexPath = (lang?: string): string => `${PREFIX[toLang(lang)]}/recipes`;
export const groupPath = (lang: string | undefined, id: GroupId): string => {
  const l = toLang(lang);
  return `${PREFIX[l]}/recipes/${CATEGORY_SEGMENT[l]}/${GROUP_TEXT[l][id].slug}`;
};
export const recipePath = (lang: string | undefined, recipe: any): string => `${PREFIX[toLang(lang)]}/recipes/${recipe.slug}`;

/** Voci per menu, indice e link correlati: solo le pagine che esistono nella lingua. */
export const groupLinks = (lang?: string, ids: readonly GroupId[] = GROUP_IDS) => {
  const l = toLang(lang);
  return ids.filter((id) => groupExists(l, id)).map((id) => ({ id, href: groupPath(l, id), count: groupCount(l, id), text: GROUP_TEXT[l][id] }));
};

export const recipesIndexAlternates = () => Object.fromEntries(LANGS.map((l) => [l, SITE_URL + recipesIndexPath(l)]));
export const groupAlternates = (id: GroupId) =>
  Object.fromEntries(LANGS.filter((l) => groupExists(l, id)).map((l) => [l, SITE_URL + groupPath(l, id)]));

// ---- Riquadro "In numeri" ----------------------------------------------------------------
const median = (values: number[]): number | null => {
  if (!values.length) return null;
  const s = [...values].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return Math.round(s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2);
};
const known = (values: (number | null)[]): number[] => values.filter((v): v is number => v !== null);

/** Le ricette senza un dato escono solo dal calcolo che lo usa. */
export function groupStats(recipes: any[]) {
  const temps = known(recipes.map((r) => (typeof r.temp === 'number' ? r.temp : null)));
  return {
    count: recipes.length,
    tempMin: Math.min(...temps),
    tempMax: Math.max(...temps),
    time: median(known(recipes.map(cookMinutes))),
    kcal: median(known(recipes.map(recipeKcal))),
    fastest: recipes
      .map((recipe) => ({ recipe, total: totalMinutes(recipe) }))
      .filter((x): x is { recipe: any; total: number } => x.total !== null)
      .sort((a, b) => a.total - b.total)
      .slice(0, 3),
  };
}

// ---- Prodotti surgelati ------------------------------------------------------------------
// Elenco scelto a mano (la parola "surgelato" nel testo non basta). Non è una pagina:
// sono i link nella guida alla cottura dei surgelati.
const FROZEN_KEYS = [
  'patatine-buccia-surgelate', 'patatine-ondulate-surgelate', 'patatine-spirale-surgelate', 'patate-spicchi-surgelate',
  'bastoncini-pesce-surgelati', 'arancini-suppli-aria', 'funghi-panati',
];
export const frozenRecipes = (lang?: string): any[] =>
  FROZEN_KEYS.map((key) => recipesOf(lang).find((r) => recipeKey(r) === key)).filter((r) => r && r.noindex !== true);
