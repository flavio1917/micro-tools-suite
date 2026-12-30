// Dettagli dei modelli di una marca per il filtro dell'hub dei codici errore, un file per marca e lingua:
//   /data/error-codes/it/cosori.json
// Il filtro (AirFryerDatabase.astro) lo scarica solo quando l'utente sceglie la marca, così nell'HTML
// dell'hub non ci sono testi nascosti. L'HTML è quello degli stessi componenti usati prima nella pagina.
import type { APIRoute, GetStaticPaths } from 'astro';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import AirFryerModelCard from '../../../../components/air-fryer-errors/AirFryerModelCard.astro';
import BrandErrorOverview from '../../../../components/air-fryer-errors/BrandErrorOverview.astro';
import { isHiddenFromLists } from '../../../../data/air-fryer-overrides';
import { airFryerModels, getBrands } from '../../../../lib/air-fryer-db';
import { getSearchIndex } from '../../../../lib/air-fryer-search-index';
import type { ErrorLang } from '../../../../lib/error-code-text';

export const prerender = true;

const LANGS: ErrorLang[] = ['it', 'en', 'es', 'fr'];

export const getStaticPaths = (() =>
  LANGS.flatMap((lang) => getBrands().map((brand) => ({ params: { lang, brand } })))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params }) => {
  const lang = params.lang as ErrorLang;
  const brand = params.brand as string;
  const brandModels = airFryerModels.filter((m) => m.brand === brand && !isHiddenFromLists(m.id));

  const container = await AstroContainer.create();
  const overview = await container.renderToString(BrandErrorOverview, { props: { brand, brandModels, lang } });
  const models: Record<string, string> = {};
  for (const model of brandModels) {
    models[model.id] = await container.renderToString(AirFryerModelCard, { props: { model, lang } });
  }

  // Le voci dell'indice servono a riconoscere i parametri ?model= e ?code= (air-fryer-query-validation.ts).
  const index = getSearchIndex(lang).filter((item) => item.brand_slug === brand);
  return new Response(JSON.stringify({ index, overview, models }), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
