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
  // Manuali Ninja: per il messaggio «E» solo «contattare il servizio clienti»; schermo nero = standby.
  ninja: {
    it: "I manuali Ninja non prevedono un reset per il messaggio «E»: indicano solo di contattare il servizio clienti Ninja. Se lo schermo è nero, la friggitrice è in standby: premi il tasto di accensione per riattivarla.",
    en: "Ninja manuals give no reset for the “E” message: they only say to contact Ninja customer service. If the screen is black, the air fryer is in standby: press the power button to wake it up.",
    es: "Los manuales de Ninja no prevén ningún reinicio para el mensaje «E»: solo indican contactar con el servicio de atención al cliente de Ninja. Si la pantalla está apagada, la freidora está en espera: pulsa el botón de encendido para reactivarla.",
    fr: "Les manuels Ninja ne prévoient pas de réinitialisation pour le message « E » : ils indiquent seulement de contacter le service client Ninja. Si l'écran est noir, la friteuse est en veille : appuyez sur le bouton marche pour la réactiver.",
  },
  // Manuale De'Longhi MultiFry FH1394: reset a p. 8 (tasto avvio/arresto programmi per almeno 2 secondi);
  // tabella anomalie a p. 9 (E1/EI ed E3: spegnere e lasciar raffreddare; E5 ed E6: centro assistenza).
  delonghi: {
    it: "Sulla MultiFry il manuale indica di tenere premuto per almeno 2 secondi il tasto avvio/arresto programmi. Con E1 o E3 spegni e lascia raffreddare la friggitrice; con E5 o E6 serve un centro assistenza De'Longhi autorizzato.",
    en: "On the MultiFry, the manual says to hold the programme start/stop button for at least 2 seconds. With E1 or E3, switch the fryer off and let it cool down; E5 or E6 need an authorised De'Longhi service centre.",
    es: "En la MultiFry, el manual indica mantener pulsado al menos 2 segundos el botón de inicio/parada de programas. Con E1 o E3, apaga la freidora y déjala enfriar; con E5 o E6 hace falta un servicio técnico autorizado De'Longhi.",
    fr: "Sur la MultiFry, le manuel indique de maintenir la touche marche/arrêt des programmes enfoncée au moins 2 secondes. Avec E1 ou E3, éteignez la friteuse et laissez-la refroidir ; E5 ou E6 nécessitent un centre de service agréé De'Longhi.",
  },
};
