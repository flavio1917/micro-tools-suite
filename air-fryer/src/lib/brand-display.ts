// Nome della marca come si scrive davvero (es. «De'Longhi» per lo slug «delonghi»).
// Per le marche senza voce resta la regola di sempre: slug con l'iniziale maiuscola.
const BRAND_DISPLAY: Record<string, string> = {
  delonghi: "De'Longhi",
};

export const brandDisplayName = (slug: string): string =>
  BRAND_DISPLAY[slug] || (slug ? slug.charAt(0).toUpperCase() + slug.slice(1) : slug);

/** Come brandDisplayName, ma senza voce lascia lo slug com'è (etichette già in maiuscolo via CSS). */
export const brandSpelling = (slug: string): string => BRAND_DISPLAY[slug] || slug;
