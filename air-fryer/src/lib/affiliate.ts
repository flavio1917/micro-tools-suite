// Link affiliati Amazon: un solo punto in cui stanno negozi, ID e prodotti.
//
// - Ogni lingua del sito usa il suo negozio Amazon con il suo ID affiliato
//   (una pagina spagnola manda sempre su amazon.es, mai su amazon.it).
// - I link portano alla ricerca della categoria sul negozio giusto: non si
//   rompono quando un prodotto esaurisce, e prezzi/sconti li mostra Amazon
//   (le regole Amazon vietano di mostrare prezzi non presi dalla sua API).
// - Le immagini sono nostre (public/images/affiliate/<id>.webp): Amazon vieta
//   di salvare sul sito le foto dei suoi prodotti. Finché manca l'immagine si
//   usa l'emoji della categoria.
// - scripts/seo-check.mjs blocca la build se una pagina punta al negozio o
//   all'ID di un'altra lingua.

export type Lang = 'it' | 'en' | 'es' | 'fr';

export const AMAZON_STORES: Record<Lang, { host: string; tag: string }> = {
  it: { host: 'www.amazon.it', tag: 'crispissimo-21' },
  es: { host: 'www.amazon.es', tag: 'crispissimo0b-21' },
  fr: { host: 'www.amazon.fr', tag: 'crispissim0eb-21' },
  en: { host: 'www.amazon.com', tag: 'crispissimo-20' },
};

export type ProductId =
  | 'airfryer' | 'airfryer-single' | 'airfryer-dual' | 'airfryer-xxl'
  | 'oilspray' | 'thermometer' | 'liners' | 'molds' | 'smartplug' | 'skewers' | 'rack';

interface ProductText { name: string; benefit: string; query: string }
interface Product {
  emoji: string;
  text: Record<Lang, ProductText>;
  /** Nome da usare fuori dal riquadro delle 3 friggitrici, dove "Doppio cestello" da solo non si capirebbe. */
  fullName?: Record<Lang, string>;
}

export const PRODUCTS: Record<ProductId, Product> = {
  airfryer: { emoji: '🍟', text: {
    it: { name: 'Friggitrici ad aria in offerta', benefit: 'I modelli più scelti di oggi su Amazon', query: 'friggitrice ad aria' },
    en: { name: 'Air fryers on sale', benefit: "Today's most popular models on Amazon", query: 'air fryer' },
    es: { name: 'Freidoras de aire en oferta', benefit: 'Los modelos más elegidos hoy en Amazon', query: 'freidora de aire' },
    fr: { name: 'Friteuses à air en promo', benefit: "Les modèles les plus choisis aujourd'hui sur Amazon", query: 'friteuse à air' },
  } },
  'airfryer-single': { emoji: '🍟', fullName: { it: 'Friggitrice a cestello singolo', en: 'Single basket air fryer', es: 'Freidora de aire de cesta única', fr: 'Friteuse à air à panier unique' }, text: {
    it: { name: 'Cestello singolo 5-7 L', benefit: 'La scelta più diffusa', query: 'friggitrice ad aria 6 litri' },
    en: { name: 'Single basket 5-7 qt', benefit: 'The most popular choice', query: 'air fryer 6 quart' },
    es: { name: 'Cesta única 5-7 L', benefit: 'La opción más elegida', query: 'freidora de aire 6 litros' },
    fr: { name: 'Panier unique 5-7 L', benefit: 'Le choix le plus courant', query: 'friteuse à air 6 litres' },
  } },
  'airfryer-dual': { emoji: '🍗', fullName: { it: 'Friggitrice a doppio cestello', en: 'Dual basket air fryer', es: 'Freidora de aire de doble cesta', fr: 'Friteuse à air à double panier' }, text: {
    it: { name: 'Doppio cestello', benefit: 'Due cotture insieme', query: 'friggitrice ad aria doppio cestello' },
    en: { name: 'Dual basket', benefit: 'Cook two foods at once', query: 'dual basket air fryer' },
    es: { name: 'Doble cesta', benefit: 'Dos cocciones a la vez', query: 'freidora de aire doble cesta' },
    fr: { name: 'Double panier', benefit: 'Deux cuissons en même temps', query: 'friteuse à air double panier' },
  } },
  'airfryer-xxl': { emoji: '👨‍👩‍👧', fullName: { it: 'Friggitrice XXL per la famiglia', en: 'XXL air fryer for families', es: 'Freidora de aire XXL para familias', fr: 'Friteuse à air XXL pour la famille' }, text: {
    it: { name: 'XXL per la famiglia', benefit: '8 litri e oltre', query: 'friggitrice ad aria XXL 8 litri' },
    en: { name: 'XXL for families', benefit: '8 quarts and up', query: 'large air fryer 8 quart' },
    es: { name: 'XXL para familias', benefit: '8 litros o más', query: 'freidora de aire XXL 8 litros' },
    fr: { name: 'XXL pour la famille', benefit: '8 litres et plus', query: 'friteuse à air XXL 8 litres' },
  } },
  oilspray: { emoji: '🫒', text: {
    it: { name: 'Spray per olio da cucina', benefit: 'Doratura croccante con un velo d’olio', query: 'nebulizzatore olio cucina' },
    en: { name: 'Oil sprayer for cooking', benefit: 'Golden, crispy results with a light mist of oil', query: 'oil sprayer for cooking' },
    es: { name: 'Pulverizador de aceite', benefit: 'Dorado crujiente con una fina capa de aceite', query: 'pulverizador aceite cocina' },
    fr: { name: 'Pulvérisateur d’huile', benefit: 'Une panure dorée avec un voile d’huile', query: 'pulvérisateur huile cuisine' },
  } },
  thermometer: { emoji: '🌡️', text: {
    it: { name: 'Termometro da cucina digitale', benefit: 'Carne sicura e succosa: controlli la temperatura al cuore', query: 'termometro da cucina digitale' },
    en: { name: 'Digital meat thermometer', benefit: 'Safe, juicy meat: check the internal temperature', query: 'digital meat thermometer' },
    es: { name: 'Termómetro de cocina digital', benefit: 'Carne segura y jugosa: controla la temperatura interior', query: 'termómetro de cocina digital' },
    fr: { name: 'Thermomètre de cuisine digital', benefit: 'Une viande sûre et juteuse : contrôlez la température à cœur', query: 'thermomètre de cuisine digital' },
  } },
  liners: { emoji: '📄', text: {
    it: { name: 'Carta forno forata per friggitrice', benefit: 'Cestello pulito e meno fumo dal grasso', query: 'carta forno friggitrice ad aria' },
    en: { name: 'Air fryer parchment liners', benefit: 'A cleaner basket and less smoke from grease', query: 'air fryer parchment paper liners' },
    es: { name: 'Papel de horno para freidora', benefit: 'Cesta limpia y menos humo por la grasa', query: 'papel de horno freidora de aire' },
    fr: { name: 'Papier cuisson pour air fryer', benefit: 'Un panier propre et moins de fumée', query: 'papier cuisson friteuse à air' },
  } },
  molds: { emoji: '🧁', text: {
    it: { name: 'Stampi in silicone per friggitrice', benefit: 'Dolci e sformati senza sporcare il cestello', query: 'stampi silicone friggitrice ad aria' },
    en: { name: 'Silicone air fryer molds', benefit: 'Bake and cook without messing up the basket', query: 'silicone air fryer liners molds' },
    es: { name: 'Moldes de silicona para freidora', benefit: 'Postres y bizcochos sin ensuciar la cesta', query: 'molde silicona freidora de aire' },
    fr: { name: 'Moules en silicone pour air fryer', benefit: 'Desserts et gratins sans salir le panier', query: 'moule silicone friteuse à air' },
  } },
  smartplug: { emoji: '🔌', text: {
    it: { name: 'Presa smart con misuratore di consumo', benefit: 'Vedi quanti kWh consuma davvero ogni cottura', query: 'presa smart misuratore consumo' },
    en: { name: 'Smart plug with energy monitor', benefit: 'See how many kWh each cook really uses', query: 'smart plug energy monitoring' },
    es: { name: 'Enchufe inteligente con medidor', benefit: 'Mira cuántos kWh consume de verdad cada cocción', query: 'enchufe inteligente medidor consumo' },
    fr: { name: 'Prise connectée avec mesure', benefit: 'Voyez combien de kWh consomme chaque cuisson', query: 'prise connectée mesure consommation' },
  } },
  skewers: { emoji: '🍢', text: {
    it: { name: 'Spiedini e griglia per friggitrice', benefit: 'Spiedini cotti in modo uniforme nel cestello', query: 'spiedini friggitrice ad aria' },
    en: { name: 'Air fryer skewer rack', benefit: 'Evenly cooked skewers in the basket', query: 'air fryer skewer rack' },
    es: { name: 'Brochetas para freidora de aire', benefit: 'Brochetas cocinadas de forma uniforme', query: 'brochetas freidora de aire' },
    fr: { name: 'Brochettes pour air fryer', benefit: 'Des brochettes cuites uniformément', query: 'brochettes friteuse à air' },
  } },
  rack: { emoji: '🔥', text: {
    it: { name: 'Griglia multipiano per friggitrice', benefit: 'Più cibo in un solo strato, più croccante', query: 'griglia friggitrice ad aria' },
    en: { name: 'Air fryer multi-layer rack', benefit: 'More food in a single layer, crispier results', query: 'air fryer multi layer rack' },
    es: { name: 'Rejilla de varios niveles para freidora', benefit: 'Más comida en una sola capa, más crujiente', query: 'rejilla freidora de aire' },
    fr: { name: 'Grille multi-niveaux pour air fryer', benefit: 'Plus d’aliments en une couche, plus croustillants', query: 'grille friteuse à air' },
  } },
};

export const AFFILIATE_UI: Record<Lang, {
  forRecipe: string; stickyRecipe: string; recommended: string; cta: string; ctaShort: string; ad: string; disclosure: string;
  top3Title: string; top3Sub: string; top3Cta: string; brandChip: (b: string) => string; close: string; pause: string; play: string;
}> = {
  it: { forRecipe: 'Consigliato per questa ricetta', stickyRecipe: 'Per questa ricetta', recommended: 'Consigliato', cta: 'Vedi prezzo su Amazon', ctaShort: 'Vedi su Amazon', ad: 'Annuncio',
    disclosure: 'In qualità di Affiliato Amazon, Crispissimo riceve un guadagno dagli acquisti idonei, senza costi per te.',
    top3Title: 'Friggitrice da cambiare? Le più scelte in offerta oggi', top3Sub: 'Se la riparazione costa più di metà del prezzo, conviene valutare un modello nuovo.', top3Cta: 'Vedi offerte', brandChip: (b) => `Friggitrici ${b}`, close: 'Chiudi', pause: 'Ferma la rotazione', play: 'Riprendi la rotazione' },
  en: { forRecipe: 'Recommended for this recipe', stickyRecipe: 'For this recipe', recommended: 'Recommended', cta: 'Check price on Amazon', ctaShort: 'See on Amazon', ad: 'Ad',
    disclosure: 'As an Amazon Associate, Crispissimo earns from qualifying purchases, at no extra cost to you.',
    top3Title: 'Time for a new air fryer? Most popular deals today', top3Sub: 'If the repair costs more than half the price, a new model is usually the better deal.', top3Cta: 'See deals', brandChip: (b) => `${b} air fryers`, close: 'Close', pause: 'Pause rotation', play: 'Resume rotation' },
  es: { forRecipe: 'Recomendado para esta receta', stickyRecipe: 'Para esta receta', recommended: 'Recomendado', cta: 'Ver precio en Amazon', ctaShort: 'Ver en Amazon', ad: 'Anuncio',
    disclosure: 'Como Afiliado de Amazon, Crispissimo obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables, sin coste para ti.',
    top3Title: '¿Toca cambiar de freidora? Las más elegidas en oferta hoy', top3Sub: 'Si la reparación cuesta más de la mitad del precio, conviene valorar un modelo nuevo.', top3Cta: 'Ver ofertas', brandChip: (b) => `Freidoras ${b}`, close: 'Cerrar', pause: 'Pausar la rotación', play: 'Reanudar la rotación' },
  fr: { forRecipe: 'Recommandé pour cette recette', stickyRecipe: 'Pour cette recette', recommended: 'Recommandé', cta: 'Voir le prix sur Amazon', ctaShort: 'Voir sur Amazon', ad: 'Annonce',
    disclosure: 'En tant que Partenaire Amazon, Crispissimo réalise un bénéfice sur les achats remplissant les conditions requises, sans frais pour vous.',
    top3Title: 'Friteuse à changer ? Les plus choisies en promo aujourd’hui', top3Sub: 'Si la réparation coûte plus de la moitié du prix, mieux vaut un modèle neuf.', top3Cta: 'Voir les offres', brandChip: (b) => `Friteuses ${b}`, close: 'Fermer', pause: 'Mettre la rotation en pause', play: 'Reprendre la rotation' },
};

export const asLang = (lang: string): Lang => (['it', 'en', 'es', 'fr'].includes(lang) ? lang : 'it') as Lang;

// Link alla ricerca Amazon della categoria, sul negozio della lingua, con l'ID giusto.
export function amazonSearchUrl(lang: string, query: string): string {
  const store = AMAZON_STORES[asLang(lang)];
  return `https://${store.host}/s?k=${encodeURIComponent(query)}&tag=${store.tag}`;
}

export function productLink(lang: string, id: ProductId, brand?: string): string {
  const t = PRODUCTS[id].text[asLang(lang)];
  return amazonSearchUrl(lang, brand ? `${t.query} ${brand}` : t.query);
}

// --- Scelta del prodotto in base al contenuto -------------------------------

const has = (text: string, words: string[]) => words.some((w) => text.includes(w));

// Categorie della ricetta (campo keywords) che indicano un dolce.
const DESSERT_CATEGORIES = ['dolce', 'dolci', 'dessert'];

// Ricette: si usa sempre il testo della ricetta italiana (stessa logica in tutte le lingue).
// Gli stampi in silicone ("Dolci e sformati") vanno solo ai dolci, riconosciuti dalla
// categoria "Dolce": cercare parole nel testo li dava anche a ricette salate
// ("paprika dolce", "agrodolce", "torta salata", "muffin" salati, "frittelle" di patate).
// Per lo spray si cerca "arancin" (arancini) e non "aranc", che prendeva anche l'arancia.
export function productForRecipe(recipeIt: { title?: string; ingredients?: string[]; keywords?: string[] } | undefined): ProductId {
  if (!recipeIt) return 'liners';
  const text = [recipeIt.title, ...(recipeIt.ingredients || []), ...(recipeIt.keywords || [])].join(' ').toLowerCase();
  const isDessert = (recipeIt.keywords || []).some((k) => DESSERT_CATEGORIES.includes(k.trim().toLowerCase()));
  if (has(text, ['spiedin', 'arrosticin', 'kebab', 'skewer'])) return 'skewers';
  if (isDessert) return 'molds';
  if (has(text, ['pangrattato', 'panatura', 'impanat', 'cotolett', 'patatine', 'crocchett', 'fritt', 'nugget', 'chips', 'anelli', 'bastoncin', 'suppl', 'arancin', 'olive ascolan'])) return 'oilspray';
  if (has(text, ['pollo', 'manzo', 'maiale', 'agnello', 'bistecc', 'carne', 'salsicc', 'costin', 'arrosto', 'tacchino', 'vitello', 'hamburger', 'polpett', 'filetto'])) return 'thermometer';
  return 'liners';
}

export type ToolContext =
  | 'primo' | 'materiali' | 'pulizia' | 'fumo' | 'surgelati' | 'riscaldare' | 'calorie' | 'consumi' | 'convertitore'
  | 'nonscalda' | 'nonsiaccende' | 'ventola' | 'reset' | 'codici';

// Strumenti: un prodotto per sezione; i guasti mostrano le friggitrici (top 3).
export const TOOL_PRODUCT: Record<ToolContext, ProductId | 'top3' | null> = {
  primo: 'oilspray',
  materiali: 'molds',
  pulizia: 'liners',
  fumo: 'liners',
  surgelati: 'liners',
  riscaldare: 'rack',
  calorie: 'oilspray',
  consumi: 'smartplug',
  convertitore: 'thermometer',
  nonscalda: 'top3',
  nonsiaccende: 'top3',
  ventola: 'top3',
  reset: null,
  codici: 'top3',
};

export const TOP3: ProductId[] = ['airfryer-single', 'airfryer-dual', 'airfryer-xxl'];


// --- Rotazione dei banner ---------------------------------------------------
// Il primo banner è sempre quello scelto dalla logica qui sopra; dopo di lui
// girano questi, dal più al meno utile per chi sta leggendo quella pagina.
export const ROTATION: Record<ProductId | 'top3', ProductId[]> = {
  thermometer: ['liners', 'oilspray', 'rack'],
  oilspray: ['liners', 'rack', 'airfryer'],
  liners: ['oilspray', 'rack', 'airfryer'],
  molds: ['liners', 'rack', 'airfryer'],
  skewers: ['liners', 'oilspray', 'rack'],
  rack: ['liners', 'oilspray', 'airfryer'],
  smartplug: ['airfryer', 'liners', 'oilspray'],
  airfryer: ['airfryer-dual', 'oilspray', 'liners'],
  'airfryer-single': ['airfryer-dual', 'airfryer-xxl', 'liners'],
  'airfryer-dual': ['airfryer-xxl', 'airfryer-single', 'liners'],
  'airfryer-xxl': ['airfryer-dual', 'airfryer-single', 'liners'],
  top3: ['airfryer-dual', 'airfryer-xxl', 'airfryer-single'],
};
