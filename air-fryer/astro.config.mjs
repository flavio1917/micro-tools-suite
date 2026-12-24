import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import fs from 'node:fs';

// Pagine modello dei codici errore: sono indicizzabili (e quindi in sitemap) SOLO
// quelle validate a mano con seo_status_override: 'indexable' in
// src/data/air-fryer-overrides.ts. Tutte le altre sono noindex.
// Questo file non può importare TypeScript: tenere la lista allineata a mano.
// scripts/seo-check.mjs blocca la build se sitemap e meta robots non coincidono.
const INDEXABLE_MODEL_PATHS = ['philips/na351', 'philips/na220-na221', 'cosori/turboblaze-6-0-quart-smart-air-fryer'];
const ERROR_HUB_PATHS = [
  'strumenti/codici-errore-friggitrice-ad-aria',
  'en/tools/air-fryer-error-codes',
  'es/herramientas/codigos-error-freidora-aire',
  'fr/outils/codes-erreur-friteuse-air',
];

// Ricette marcate "noindex": true nei dati (pagine troppo povere): fuori dalla sitemap.
const NOINDEX_RECIPE_PATHS = new Set(
  ['it', 'en', 'es', 'fr'].flatMap((lang) =>
    JSON.parse(fs.readFileSync(new URL(`./src/data/recipes-${lang}.json`, import.meta.url), 'utf8'))
      .filter((r) => r && r.noindex === true)
      .map((r) => (lang === 'it' ? `/recipes/${r.slug}` : `/${lang}/recipes/${r.slug}`))
  )
);

function isNoindexModelPage(pageUrl) {
  const p = decodeURI(new URL(pageUrl).pathname).replace(/^\/|\/$/g, '');
  for (const hub of ERROR_HUB_PATHS) {
    if (!p.startsWith(hub + '/')) continue;
    const rest = p.slice(hub.length + 1); // "<brand>" oppure "<brand>/<modello>"
    return rest.split('/').length >= 2 && !INDEXABLE_MODEL_PATHS.includes(rest);
  }
  return false;
}

// Pagine il cui canonical è SENZA slash finale (ricette, indice e categorie delle
// ricette, hub degli strumenti, convertitori). Tutte le altre pagine hanno il canonical con lo slash finale.
const CANONICAL_WITHOUT_TRAILING_SLASH = new RegExp(
  '^/(?:(?:en|es|fr)/)?recipes/[^/]+/$' +
  '|^/(?:(?:en|es|fr)/)?recipes/$' +
  '|^/(?:(?:es/)?recipes/categoria|en/recipes/category|fr/recipes/categorie)/[^/]+/$' +
  '|^/(?:strumenti|en/tools|es/herramientas|fr/outils)/$' +
  '|^/(?:convertitore|en/converter|es/convertidor|fr/convertisseur)/$'
);

// Strumenti e convertitore di ogni lingua (hub compreso), per le sitemap per sezione.
const SECTION_TOOLS = {
  it: /^\/(?:strumenti|convertitore)(?:\/|$)/,
  en: /^\/en\/(?:tools|converter)(?:\/|$)/,
  es: /^\/es\/(?:herramientas|convertidor)(?:\/|$)/,
  fr: /^\/fr\/(?:outils|convertisseur)(?:\/|$)/,
};

// Ricette (un solo segmento dopo /recipes/) e, a parte, indice + categorie.
const SECTION_RECIPES = {
  it: /^\/recipes\/[^/]+\/?$/,
  en: /^\/en\/recipes\/[^/]+\/?$/,
  es: /^\/es\/recipes\/[^/]+\/?$/,
  fr: /^\/fr\/recipes\/[^/]+\/?$/,
};
const SECTION_CATEGORIES = {
  it: /^\/recipes\/?$|^\/recipes\/categoria\/[^/]+\/?$/,
  en: /^\/en\/recipes\/?$|^\/en\/recipes\/category\/[^/]+\/?$/,
  es: /^\/es\/recipes\/?$|^\/es\/recipes\/categoria\/[^/]+\/?$/,
  fr: /^\/fr\/recipes\/?$|^\/fr\/recipes\/categorie\/[^/]+\/?$/,
};

export default defineConfig({
  site: 'https://www.crispissimo.com',
  
  output: 'static', // <--- Torna a static!
  adapter: vercel(), 

  i18n: {
    defaultLocale: 'it',
    locales: ['it', 'en', 'es', 'fr'],
    routing: {
      prefixDefaultLocale: false 
    }
  },
  integrations: [
    // La sitemap deve contenere SOLO gli URL canonici, scritti esattamente come nel
    // <link rel="canonical"> (verificato da scripts/seo-check.mjs dopo la build).
    // Niente lastmod/changefreq/priority: lastmod = data della build per tutte le
    // pagine è un segnale falso, changefreq e priority sono ignorati da Google.
    sitemap({
      filter: (page) => !isNoindexModelPage(page) && !NOINDEX_RECIPE_PATHS.has(decodeURI(new URL(page).pathname).replace(/\/$/, '')),
      // Una sitemap per sezione e lingua: in Search Console (Sitemap -> Visualizza
      // indicizzazione delle pagine) si vede quante pagine di ognuna sono in indice.
      // Le pagine che non rientrano in nessun gruppo finiscono in sitemap-pages-0.xml.
      chunks: {
        'tools-it': (item) => (SECTION_TOOLS.it.test(new URL(item.url).pathname) ? item : undefined),
        'tools-en': (item) => (SECTION_TOOLS.en.test(new URL(item.url).pathname) ? item : undefined),
        'tools-es': (item) => (SECTION_TOOLS.es.test(new URL(item.url).pathname) ? item : undefined),
        'tools-fr': (item) => (SECTION_TOOLS.fr.test(new URL(item.url).pathname) ? item : undefined),
        'categories-it': (item) => (SECTION_CATEGORIES.it.test(new URL(item.url).pathname) ? item : undefined),
        'categories-en': (item) => (SECTION_CATEGORIES.en.test(new URL(item.url).pathname) ? item : undefined),
        'categories-es': (item) => (SECTION_CATEGORIES.es.test(new URL(item.url).pathname) ? item : undefined),
        'categories-fr': (item) => (SECTION_CATEGORIES.fr.test(new URL(item.url).pathname) ? item : undefined),
        'recipes-it': (item) => (SECTION_RECIPES.it.test(new URL(item.url).pathname) ? item : undefined),
        'recipes-en': (item) => (SECTION_RECIPES.en.test(new URL(item.url).pathname) ? item : undefined),
        'recipes-es': (item) => (SECTION_RECIPES.es.test(new URL(item.url).pathname) ? item : undefined),
        'recipes-fr': (item) => (SECTION_RECIPES.fr.test(new URL(item.url).pathname) ? item : undefined),
      },
      serialize: (item) => {
        const url = new URL(item.url);
        if (CANONICAL_WITHOUT_TRAILING_SLASH.test(decodeURI(url.pathname))) {
          url.pathname = url.pathname.replace(/\/$/, '');
          item.url = url.href;
        }
        return item;
      }
    })
  ],
  vite: {
    plugins: [tailwindcss()]
  },
  prefetch: true
});