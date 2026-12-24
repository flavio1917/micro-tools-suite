// Link contestuali verso l'hub dei codici errore, dalle pagine di marca e dalle guide sorelle.
// L'àncora è la parte tra parentesi quadre: quattro varianti per lingua, una diversa per pagina.
type Lang = 'it' | 'en' | 'es' | 'fr';

export const errorHubLinks: Record<Lang, string[]> = {
  it: [
    'Il display mostra un codice? Cercalo tra i [codici errore della friggitrice ad aria], divisi per tipo di problema.',
    'Lo stesso codice cambia da una marca all’altra: confronta il [significato dei codici errore] prima di intervenire.',
    'Nella [guida completa ai codici errore] trovi i codici documentati nei manuali, marca per marca.',
    'Se non trovi il tuo codice, controlla l’[elenco dei codici errore] di tutte le marche.',
  ],
  en: [
    'Is there a code on the display? Look it up among the [air fryer error codes], sorted by type of problem.',
    'The same code changes from one brand to another: compare the [error code meanings] before you do anything.',
    'The [complete error code guide] collects the codes documented in the manuals, brand by brand.',
    'If your code is not here, check the [list of air fryer error codes] for every brand.',
  ],
  es: [
    '¿La pantalla muestra un código? Búscalo entre los [códigos de error de la freidora de aire], ordenados por tipo de problema.',
    'El mismo código cambia de una marca a otra: compara el [significado de los códigos de error] antes de hacer nada.',
    'En la [guía completa de códigos de error] encuentras los códigos documentados en los manuales, marca por marca.',
    'Si no encuentras tu código, consulta la [lista de códigos de error] de todas las marcas.',
  ],
  fr: [
    'L’écran affiche un code ? Cherchez-le parmi les [codes d’erreur de la friteuse à air], classés par type de problème.',
    'Un même code change d’une marque à l’autre : comparez la [signification des codes d’erreur] avant d’intervenir.',
    'Le [guide complet des codes d’erreur] réunit les codes documentés dans les manuels, marque par marque.',
    'Si vous ne trouvez pas votre code, consultez la [liste des codes d’erreur] de toutes les marques.',
  ],
};
