// Pagine dedicate "riscaldare <cibo> in friggitrice ad aria", una per gruppo di
// alimenti cercati su Google (dati Search Console: 277 ricerche diverse finivano
// tutte sulla pagina generica). La pagina principale resta l'indice con la tabella
// di 22 cibi e collega ogni scheda alla sua guida.
//
// URL: /strumenti/riscaldare-cibo-friggitrice-ad-aria/<slug>/ (e equivalenti EN/ES/FR).
// Tempi e temperature coincidono con la tabella della pagina principale (riscaldare.ts).

import type { ProductId } from '../../../lib/affiliate';
import { reheatFoodsIt } from './reheat-foods-it';
import { reheatFoodsEn } from './reheat-foods-en';
import { reheatFoodsEs } from './reheat-foods-es';
import { reheatFoodsFr } from './reheat-foods-fr';

export type ReheatLang = 'it' | 'en' | 'es' | 'fr';

export type ReheatFoodId =
  | 'pizza' | 'pollo' | 'pasta' | 'pane' | 'patatine' | 'pesce'
  | 'snack' | 'carne' | 'torta' | 'colazione' | 'riso';

export interface ReheatFoodContent {
  /** Titolo SEO (max 60 caratteri). */
  title: string;
  /** Meta description (max ~155 caratteri, senza puntini finali). */
  description: string;
  h1: string;
  /** Nome breve per briciole di pane, link e chip. */
  short: string;
  /** Temperatura e tempo principali (risposta rapida). */
  temp: string;
  time: string;
  /** Una frase che risponde subito alla ricerca. */
  answer: string;
  intro: string;
  variants: { name: string; temp: string; time: string; note: string }[];
  steps: string[];
  mistakes: string[];
  whyTitle: string;
  why: string;
  faqs: { q: string; a: string }[];
  /** Nota di sicurezza alimentare specifica (carne, pesce, riso). */
  safety?: string;
}

export const REHEAT_FOOD_IDS: ReheatFoodId[] = [
  'pizza', 'pollo', 'pasta', 'pane', 'patatine', 'pesce', 'snack', 'carne', 'torta', 'colazione', 'riso',
];

export const REHEAT_FOOD_META: Record<ReheatFoodId, { emoji: string; product: ProductId; slug: Record<ReheatLang, string> }> = {
  pizza:     { emoji: '🍕', product: 'liners',      slug: { it: 'pizza', en: 'pizza', es: 'pizza', fr: 'pizza' } },
  pollo:     { emoji: '🍗', product: 'thermometer', slug: { it: 'pollo', en: 'chicken', es: 'pollo', fr: 'poulet' } },
  pasta:     { emoji: '🍝', product: 'molds',       slug: { it: 'pasta', en: 'pasta', es: 'pasta', fr: 'pates' } },
  pane:      { emoji: '🥖', product: 'oilspray',    slug: { it: 'pane', en: 'bread', es: 'pan', fr: 'pain' } },
  patatine:  { emoji: '🍟', product: 'oilspray',    slug: { it: 'patatine', en: 'fries', es: 'patatas-fritas', fr: 'frites' } },
  pesce:     { emoji: '🍤', product: 'liners',      slug: { it: 'frittura-pesce', en: 'fried-fish', es: 'pescado-frito', fr: 'poisson-frit' } },
  snack:     { emoji: '🍘', product: 'oilspray',    slug: { it: 'arancini', en: 'egg-rolls', es: 'croquetas', fr: 'nems' } },
  carne:     { emoji: '🥩', product: 'thermometer', slug: { it: 'carne', en: 'steak', es: 'carne', fr: 'viande' } },
  torta:     { emoji: '🥧', product: 'molds',       slug: { it: 'torta-salata', en: 'quiche', es: 'tortilla', fr: 'quiche' } },
  colazione: { emoji: '🥐', product: 'liners',      slug: { it: 'cornetti', en: 'croissants', es: 'churros', fr: 'croissants' } },
  riso:      { emoji: '🍚', product: 'molds',       slug: { it: 'riso', en: 'rice', es: 'arroz', fr: 'riz' } },
};

export const REHEAT_FOODS: Record<ReheatLang, Record<ReheatFoodId, ReheatFoodContent>> = {
  it: reheatFoodsIt,
  en: reheatFoodsEn,
  es: reheatFoodsEs,
  fr: reheatFoodsFr,
};

const HUB_PATH: Record<ReheatLang, string> = {
  it: '/strumenti/riscaldare-cibo-friggitrice-ad-aria',
  en: '/en/tools/reheat-food-air-fryer',
  es: '/es/herramientas/recalentar-comida-freidora-aire',
  fr: '/fr/outils/rechauffer-aliments-friteuse-air',
};

export const reheatHubPath = (lang: ReheatLang) => `${HUB_PATH[lang]}/`;
export const reheatFoodPath = (lang: ReheatLang, id: ReheatFoodId) => `${HUB_PATH[lang]}/${REHEAT_FOOD_META[id].slug[lang]}/`;
export const reheatFoodUrl = (lang: ReheatLang, id: ReheatFoodId) => `https://www.crispissimo.com${reheatFoodPath(lang, id)}`;

/**
 * Schede della tabella nella pagina principale -> guida dedicata.
 * Stesso ordine delle schede in riscaldare.ts (uguale nelle 4 lingue).
 */
export const REHEAT_CARD_GUIDE: Record<string, (ReheatFoodId | null)[]> = {
  lievitati: ['pizza', 'pane', 'colazione', 'torta', 'torta', 'colazione'],
  carne: ['carne', 'pollo', 'carne', 'carne', 'carne', 'carne', 'carne'],
  pesce: ['pesce', 'pesce'],
  primi: ['pasta', 'pasta', 'torta', 'pane'],
  contorni: ['patatine', 'snack'],
};

export const REHEAT_UI: Record<ReheatLang, {
  tools: string; hubCrumb: string; quick: string; tempLabel: string; timeLabel: string;
  variantsTitle: string; colFood: string; colTemp: string; colTime: string; colNote: string;
  stepsTitle: string; mistakesTitle: string; faqTitle: string; safetyTitle: string;
  othersTitle: string; backToHub: string; guideLink: string; guidesTitle: string; updated: string;
}> = {
  it: {
    tools: 'Strumenti', hubCrumb: 'Riscaldare Cibo', quick: 'Risposta rapida', tempLabel: 'Temperatura', timeLabel: 'Tempo',
    variantsTitle: 'Tempi e temperature per tipo', colFood: 'Cibo', colTemp: 'Temp.', colTime: 'Tempo', colNote: 'Nota',
    stepsTitle: 'Come fare, passo per passo', mistakesTitle: 'Errori da evitare', faqTitle: 'Domande frequenti', safetyTitle: 'Sicurezza alimentare',
    othersTitle: 'Riscaldare altri cibi in friggitrice ad aria', backToHub: 'Tabella completa con 22 cibi', guideLink: 'Guida completa',
    guidesTitle: 'Guide complete per alimento', updated: 'Tempi indicativi per friggitrici ad aria a cestello da 4-6 litri, preriscaldate.',
  },
  en: {
    tools: 'Tools', hubCrumb: 'Reheating Food', quick: 'Quick answer', tempLabel: 'Temperature', timeLabel: 'Time',
    variantsTitle: 'Times and temperatures by type', colFood: 'Food', colTemp: 'Temp.', colTime: 'Time', colNote: 'Note',
    stepsTitle: 'Step by step', mistakesTitle: 'Mistakes to avoid', faqTitle: 'Frequently asked questions', safetyTitle: 'Food safety',
    othersTitle: 'Reheat other foods in an air fryer', backToHub: 'Full chart with 22 foods', guideLink: 'Full guide',
    guidesTitle: 'Full guides by food', updated: 'Indicative times for 4-6 qt basket air fryers, preheated.',
  },
  es: {
    tools: 'Herramientas', hubCrumb: 'Recalentar Comida', quick: 'Respuesta rápida', tempLabel: 'Temperatura', timeLabel: 'Tiempo',
    variantsTitle: 'Tiempos y temperaturas por tipo', colFood: 'Alimento', colTemp: 'Temp.', colTime: 'Tiempo', colNote: 'Nota',
    stepsTitle: 'Paso a paso', mistakesTitle: 'Errores que debes evitar', faqTitle: 'Preguntas frecuentes', safetyTitle: 'Seguridad alimentaria',
    othersTitle: 'Recalentar otros alimentos en freidora de aire', backToHub: 'Tabla completa con 22 alimentos', guideLink: 'Guía completa',
    guidesTitle: 'Guías completas por alimento', updated: 'Tiempos orientativos para freidoras de aire de cesta de 4-6 litros, precalentadas.',
  },
  fr: {
    tools: 'Outils', hubCrumb: 'Réchauffer Aliments', quick: 'Réponse rapide', tempLabel: 'Température', timeLabel: 'Temps',
    variantsTitle: 'Temps et températures par type', colFood: 'Aliment', colTemp: 'Temp.', colTime: 'Temps', colNote: 'Remarque',
    stepsTitle: 'Étape par étape', mistakesTitle: 'Erreurs à éviter', faqTitle: 'Questions fréquentes', safetyTitle: 'Sécurité alimentaire',
    othersTitle: 'Réchauffer d’autres aliments au air fryer', backToHub: 'Tableau complet avec 22 aliments', guideLink: 'Guide complet',
    guidesTitle: 'Guides complets par aliment', updated: 'Temps indicatifs pour air fryers à panier de 4 à 6 litres, préchauffés.',
  },
};
