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
  // Manuale Tower T17177, p. 16: con E2 o E4 autodiagnosi e ritorno al funzionamento normale;
  // altrimenti staccare subito la spina e contattare l'assistenza Tower.
  tower: {
    it: "Con E2 o E4 la friggitrice Tower esegue da sola un'autodiagnosi e torna al funzionamento normale. Se non succede, il manuale indica di staccare subito la spina e contattare l'assistenza clienti Tower.",
    en: "With E2 or E4, the Tower air fryer runs a self-diagnosis and returns to normal on its own. If it does not, the manual says to unplug it immediately and contact Tower customer service.",
    es: "Con E2 o E4, la freidora Tower realiza un autodiagnóstico y vuelve sola al funcionamiento normal. Si no ocurre, el manual indica desenchufarla de inmediato y contactar con el servicio de atención al cliente de Tower.",
    fr: "Avec E2 ou E4, la friteuse Tower effectue un autodiagnostic et revient seule au fonctionnement normal. Sinon, le manuel indique de la débrancher immédiatement et de contacter le service client Tower.",
  },
  // Manuale Gourmia GAF818, p. 18: per E01, E02 ed E03 solo «contattare il servizio clienti».
  gourmia: {
    it: "Il manuale Gourmia non prevede un reset: per E01, E02 ed E03 indica di contattare l'assistenza clienti Gourmia.",
    en: "The Gourmia manual gives no reset: for E01, E02 and E03 it says to contact Gourmia customer service.",
    es: "El manual de Gourmia no prevé ningún reinicio: para E01, E02 y E03 indica contactar con el servicio de atención al cliente de Gourmia.",
    fr: "Le manuel Gourmia ne prévoit pas de réinitialisation : pour E01, E02 et E03, il indique de contacter le service client Gourmia.",
  },
  // Manuale Chefman RJ38-SQPF-5T, p. 16: E1/E2 «contattare il supporto Chefman per la sostituzione».
  chefman: {
    it: "Il manuale Chefman non prevede un reset per E1 ed E2: indica di contattare l'assistenza Chefman per la sostituzione.",
    en: "The Chefman manual gives no reset for E1 and E2: it says to contact Chefman customer support about a replacement.",
    es: "El manual de Chefman no prevé ningún reinicio para E1 y E2: indica contactar con el servicio de atención de Chefman para la sustitución.",
    fr: "Le manuel Chefman ne prévoit pas de réinitialisation pour E1 et E2 : il indique de contacter le service client Chefman pour un remplacement.",
  },
  // Manuale Typhur Dome 2, p. 14: E11 spegnere, staccare e lasciar raffreddare; E1-E4, E12, E16
  // spegnere, scollegare, attendere, ricollegare e riaccendere; se persiste, assistenza.
  typhur: {
    it: "Con E11 spegni la Typhur, stacca la spina e lasciala raffreddare fino a temperatura ambiente. Con E1, E2, E3, E4, E12 o E16 spegni, scollega l'alimentazione, attendi, ricollega e riaccendi; se il codice resta, contatta l'assistenza Typhur.",
    en: "With E11, switch the Typhur off, unplug it and let it cool to room temperature. With E1, E2, E3, E4, E12 or E16, switch it off, disconnect the power, wait, reconnect and switch it back on; if the code persists, contact Typhur support.",
    es: "Con E11, apaga la Typhur, desenchúfala y déjala enfriar hasta temperatura ambiente. Con E1, E2, E3, E4, E12 o E16, apágala, desconecta la alimentación, espera, vuelve a conectarla y enciéndela; si el código persiste, contacta con el servicio de Typhur.",
    fr: "Avec E11, éteignez la Typhur, débranchez-la et laissez-la refroidir à température ambiante. Avec E1, E2, E3, E4, E12 ou E16, éteignez-la, coupez l'alimentation, attendez, rebranchez et rallumez ; si le code persiste, contactez le service client Typhur.",
  },
  // Manuale Tefal ActiFry AH950 (tefal-ah950): «Unplug the appliance, wait for 10 seconds, plug the
  // appliance in again and press button. If the LCD screen still shows Er, see the table of error codes».
  tefal: {
    it: "Sulle ActiFry il manuale indica di staccare la spina, attendere 10 secondi, ricollegarla e premere il tasto di avvio; se il display mostra ancora Er, consulta la tabella dei codici.",
    en: "On ActiFry models, the manual says to unplug the appliance, wait 10 seconds, plug it back in and press the start button; if the display still shows Er, check the error code table.",
    es: "En los modelos ActiFry, el manual indica desenchufar el aparato, esperar 10 segundos, volver a enchufarlo y pulsar el botón de inicio; si la pantalla sigue mostrando Er, consulta la tabla de códigos.",
    fr: "Sur les ActiFry, le manuel indique de débrancher l'appareil, d'attendre 10 secondes, de le rebrancher et d'appuyer sur le bouton de démarrage ; si l'écran affiche toujours Er, consultez le tableau des codes.",
  },
  // FAQ Xiaomi KA-125146 (Mi Smart Air Fryer 3,5 L, E1/E2: staccare la spina per qualche minuto)
  // e KA-645868 (Air Fryer 6,5 L, E03/E04: standby, 5-10 minuti, riprovare sopra i 100 °C).
  xiaomi: {
    it: "Dipende dal modello. Sulla Mi Smart Air Fryer 3,5 L, con E1 o E2, Xiaomi indica di staccare la spina per qualche minuto e riaccendere; sulla Xiaomi Air Fryer 6,5 L, con E03 o E04, di metterla in standby, attendere 5-10 minuti e riprovare sopra i 100 °C. Negli altri casi, e se il codice resta, contatta l'assistenza Xiaomi.",
    en: "It depends on the model. On the Mi Smart Air Fryer 3.5L, with E1 or E2, Xiaomi says to unplug it for a few minutes and switch it back on; on the Xiaomi Air Fryer 6.5L, with E03 or E04, to put it in standby, wait 5–10 minutes and try again above 100 °C. In other cases, or if the code persists, contact Xiaomi support.",
    es: "Depende del modelo. En la Mi Smart Air Fryer 3,5 L, con E1 o E2, Xiaomi indica desenchufarla unos minutos y volver a encenderla; en la Xiaomi Air Fryer 6,5 L, con E03 o E04, ponerla en espera, esperar 5-10 minutos y volver a intentarlo por encima de 100 °C. En los demás casos, o si el código persiste, contacta con el servicio de Xiaomi.",
    fr: "Cela dépend du modèle. Sur la Mi Smart Air Fryer 3,5 L, avec E1 ou E2, Xiaomi indique de la débrancher quelques minutes puis de la rallumer ; sur la Xiaomi Air Fryer 6,5 L, avec E03 ou E04, de la mettre en veille, d'attendre 5 à 10 minutes et de réessayer au-dessus de 100 °C. Dans les autres cas, ou si le code persiste, contactez le service Xiaomi.",
  },
};
