// Risposte per marca alla domanda «Come posso resettare la mia friggitrice ad aria {brand}?»
// delle pagine di marca dei codici errore. Se c'è la risposta per marca e lingua, sostituisce
// quella generica di brandFaqsTemplate (page-errors-seo.ts); la domanda resta la stessa.
// Ogni testo riformula i manuali già nel database: non aggiungere tempi o passaggi che non ci sono.

type Lang = 'it' | 'en' | 'es' | 'fr';

export const brandResetAnswers: Record<string, Record<Lang, string>> = {
  // Manuali Philips: serie 1000 E1 «almeno 60 minuti»; serie 2000 e 3000 E1 «almeno 15 minuti»;
  // E4, E6, E9 ed E12 «scollegare e ricollegare».
  philips: {
    it: "Sulle Airfryer Philips il manuale indica di scollegare l'apparecchio e ricollegarlo quando compaiono E4, E6, E9 o E12. Con E1 lasciala prima a temperatura ambiente per almeno 15 minuti (60 minuti sulla serie 1000). Se il codice resta, contatta l'assistenza Philips.",
    en: "On Philips Airfryers, the manual says to unplug the appliance and plug it back in when E4, E6, E9 or E12 appears. With E1, first leave it at room temperature for at least 15 minutes (60 minutes on the 1000 series). If the code persists, contact Philips support.",
    es: "En las Airfryer Philips, el manual indica desenchufar el aparato y volver a enchufarlo cuando aparecen E4, E6, E9 o E12. Con E1, déjala antes a temperatura ambiente durante al menos 15 minutos (60 minutos en la serie 1000). Si el código persiste, contacta con el servicio de atención de Philips.",
    fr: "Sur les Airfryer Philips, le manuel indique de débrancher l'appareil puis de le rebrancher quand E4, E6, E9 ou E12 s'affiche. Avec E1, laissez-la d'abord à température ambiante au moins 15 minutes (60 minutes sur la série 1000). Si le code persiste, contactez le service client Philips.",
  },
};
