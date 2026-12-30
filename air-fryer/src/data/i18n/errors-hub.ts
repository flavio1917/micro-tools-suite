// Testi dell'hub dei codici errore: ancore, indice, tabella riassuntiva, gruppi di codici, date.
// Ogni affermazione della tabella riassuntiva rimanda ai codici del database che la sostengono
// («evidence»): se un codice sparisce dal database la build si ferma.
import type { ErrorLang } from '../../lib/error-code-text';
import type { GroupId } from '../error-code-groups';

export type SectionId = 'quick' | 'finder' | 'e12' | 'e34' | GroupId | 'reset' | 'brands' | 'faq';

/** Ancore stabili: non rinominarle (sono nell'indice della pagina e possono essere linkate da fuori). */
export const ANCHORS: Record<ErrorLang, Record<SectionId, string>> = {
  it: { quick: 'cosa-fare-subito', finder: 'cerca-marca', e12: 'e1-e2', e34: 'e3-e4', sensor: 'sensore-temperatura', heat: 'surriscaldamento', fan: 'ventola', basket: 'cestello-coperchio', power: 'alimentazione', generic: 'guasto-generico', status: 'messaggi-display', reset: 'reset', brands: 'marche', faq: 'faq' },
  en: { quick: 'what-to-do-first', finder: 'find-your-brand', e12: 'e1-e2', e34: 'e3-e4', sensor: 'temperature-sensor', heat: 'overheating', fan: 'fan', basket: 'basket-lid', power: 'power-supply', generic: 'general-fault', status: 'display-messages', reset: 'reset', brands: 'brands', faq: 'faq' },
  es: { quick: 'que-hacer-primero', finder: 'busca-tu-marca', e12: 'e1-e2', e34: 'e3-e4', sensor: 'sensor-temperatura', heat: 'sobrecalentamiento', fan: 'ventilador', basket: 'cesta-tapa', power: 'alimentacion-electrica', generic: 'fallo-general', status: 'mensajes-pantalla', reset: 'reset', brands: 'marcas', faq: 'faq' },
  fr: { quick: 'que-faire', finder: 'votre-marque', e12: 'e1-e2', e34: 'e3-e4', sensor: 'capteur-temperature', heat: 'surchauffe', fan: 'ventilateur', basket: 'panier-couvercle', power: 'alimentation-electrique', generic: 'panne-generale', status: 'messages-ecran', reset: 'reset', brands: 'marques', faq: 'faq' },
};

export interface SummaryRow { codes: string; target: SectionId; evidence: string[]; meaning: string; action: string }

export interface ErrorsHubText {
  updatedOn: string;
  toc: string;
  /** Voci dell'indice; {codes} = codici del gruppo. */
  tocItems: Record<SectionId, string>;
  quickH2: string;
  quickIntro: string;
  colMeaning: string;
  colAction: string;
  summary: SummaryRow[];
  finderH2: string;
  e12H2: string;
  e34H2: string;
  colMessage: string;
  colSource: string;
  /** {codes} = codici del gruppo, ricavati dai dati. */
  groups: Record<GroupId, { h2: string; intro: string; guide?: { key: 'fan' | 'wontTurnOn' | 'reset'; text: string } }>;
  mainCodes: string;
  /** Il plurale; con un solo modello si usa modelOne. */
  models: string;
  modelOne: string;
  sameAs: string;
  sameAsFaq: string;
  finder: { loading: string; loadError: string; openBrandPage: string };
}

// Codici che sostengono ogni riga della tabella riassuntiva, uguali nelle quattro lingue.
const EV = {
  e1: ['cosori:E1', 'instant:E1', 'xiaomi:E1', 'gourmia:E01', 'philips:E1'],
  e2: ['cosori:E2', 'instant:E2', 'xiaomi:E2', 'gourmia:E02', 'philips:E2'],
  e3: ['cosori:E3', 'cosori:E03', 'gourmia:E03'],
  e4: ['cosori:E4', 'cosori:E04', 'philips:E4'],
  philips: ['philips:E6', 'philips:E9', 'philips:E12'],
  heat: ['typhur:E11', 'cosori:E28'],
  motor: ['cosori:E12', 'cosori:E30'],
  sensor: ['cosori:E21', 'cosori:E22', 'cosori:E24', 'cosori:E25', 'cosori:E26', 'cosori:E27'],
  fan: ['tefal:Er. 1', 'tefal:Er. 2'],
  ninja: ['ninja:E'],
  basket: ['ninja:LID', 'cecotec:OPEN', 'tower:Pot'],
  status: ['gourmia:Add Food', 'gourmia:Turn Food', 'cosori:Hold', 'cosori:End'],
};

export const errorsHubText: Record<ErrorLang, ErrorsHubText> = {
  it: {
    updatedOn: 'Aggiornato il',
    toc: 'In questa pagina',
    tocItems: { quick: 'Cosa fare subito', finder: 'Cerca per marca', e12: 'E1 ed E2', e34: 'E3 ed E4', sensor: 'Sensore', heat: 'Surriscaldamento', fan: 'Ventola e motore', basket: 'Cestello o coperchio', power: 'Alimentazione', generic: 'Guasto generico', status: 'Messaggi del display', reset: 'Reset', brands: 'Marche', faq: 'Domande frequenti' },
    quickH2: 'Cosa fare subito: i codici più comuni',
    quickIntro: 'Il significato dipende dalla marca: quando cambia, la tabella lo dice. Tutti i codici vengono dai manuali raccolti in questa pagina.',
    colMeaning: 'Significato più comune',
    colAction: 'Cosa fare subito',
    summary: [
      { codes: 'E1, E01', target: 'e12', evidence: EV.e1, meaning: 'Cosori, Instant, Xiaomi e Gourmia: circuito aperto, di solito nel sensore di temperatura. Philips: apparecchio troppo freddo.', action: 'Philips: lasciala a temperatura ambiente da 15 a 60 minuti, secondo la serie. Altre marche: stacca la spina e contatta l’assistenza.' },
      { codes: 'E2, E02', target: 'e12', evidence: EV.e2, meaning: 'Cosori, Instant, Xiaomi e Gourmia: cortocircuito nel sensore di temperatura. Philips serie 1000: divisorio non installato.', action: 'Philips: monta il divisorio. Altre marche: stacca la spina e contatta l’assistenza.' },
      { codes: 'E3, E03', target: 'e34', evidence: EV.e3, meaning: 'Cosori: protezione dal surriscaldamento. Gourmia: il sensore rileva più di 260 °C.', action: 'Cosori: spegni, stacca la spina e lasciala raffreddare del tutto. Gourmia: contatta l’assistenza.' },
      { codes: 'E4, E04', target: 'e34', evidence: EV.e4, meaning: 'Cosori da 120 V: collegata a una presa da 220–240 V. Philips: possibile malfunzionamento.', action: 'Cosori: stacca subito la spina. Philips: scollega e ricollega; se il codice resta, chiama l’assistenza.' },
      { codes: 'E6, E9, E12', target: 'generic', evidence: EV.philips, meaning: 'Philips: errore dell’apparecchio; il manuale non dice quale parte.', action: 'Scollega e ricollega. Se il codice resta, chiama l’assistenza.' },
      { codes: 'E11, E28', target: 'heat', evidence: EV.heat, meaning: 'Surriscaldamento: Typhur (E11), Cosori a due zone (E28).', action: 'Spegni, stacca la spina e lascia raffreddare prima di riprovare.' },
      { codes: 'E12, E30', target: 'fan', evidence: EV.motor, meaning: 'Cosori: guasto del motore.', action: 'Non usarla e contatta l’assistenza.' },
      { codes: 'E21, E22, E24–E27', target: 'sensor', evidence: EV.sensor, meaning: 'Cosori: circuito aperto o cortocircuito in uno dei sensori di temperatura.', action: 'Stacca la spina e contatta l’assistenza.' },
      { codes: 'Er. 1, Er. 2', target: 'fan', evidence: EV.fan, meaning: 'Tefal ActiFry: la ventola non funziona.', action: 'Controlla che le parti rimovibili siano montate bene e senza corpi estranei.' },
      { codes: 'E', target: 'generic', evidence: EV.ninja, meaning: 'Ninja: l’apparecchio non funziona correttamente.', action: 'Contatta l’assistenza: il manuale non prevede un reset.' },
      { codes: 'LID, OPEN, Pot', target: 'basket', evidence: EV.basket, meaning: 'Coperchio o cestello fuori posto: Ninja (LID), Cecotec (OPEN), Tower (Pot).', action: 'Riposiziona il coperchio o reinserisci il cestello fino in fondo.' },
      { codes: 'Add Food, Turn Food, Hold, End', target: 'status', evidence: EV.status, meaning: 'Non sono errori: indicano le fasi della cottura.', action: 'Segui l’indicazione: non c’è nulla da riparare.' },
    ],
    finderH2: 'Cerca i codici della tua marca',
    e12H2: 'Errori E1 ed E2: cosa significano, marca per marca',
    e34H2: 'Errori E3 ed E4: cosa significano, marca per marca',
    colMessage: 'Messaggio',
    colSource: 'Marca, modello e fonte',
    groups: {
      sensor: { h2: 'Altri codici del sensore di temperatura: {codes}', intro: 'Alcuni modelli hanno più di un sensore di temperatura, per esempio uno per zona o per cestello, e usano un codice diverso per ciascuno. I manuali non prevedono riparazioni fai da te: stacca la spina e contatta l’assistenza.' },
      heat: { h2: 'Surriscaldamento e temperatura: {codes}', intro: 'L’apparecchio si è fermato perché è troppo caldo o, con Er. 3, troppo freddo. Spegni, stacca la spina e riaccendi solo quando è tornato a temperatura ambiente. Se il codice ricompare, contatta l’assistenza.' },
      fan: { h2: 'Ventola e motore: {codes}', intro: 'La ventola non gira o il motore è guasto. Per le ActiFry il manuale Tefal chiede di controllare che le parti rimovibili siano montate bene e senza corpi estranei; per le Cosori rimanda subito all’assistenza.', guide: { key: 'fan', text: 'Ventola della friggitrice ad aria che non gira: cosa controllare' } },
      basket: { h2: 'Cestello o coperchio non rilevato: {codes}', intro: 'Non è un guasto: la friggitrice si ferma, o non parte, perché cestello o coperchio non sono al loro posto. Reinseriscili a fondo e la cottura può riprendere.' },
      power: { h2: 'Alimentazione elettrica: {codes}', intro: 'Questi codici riguardano la tensione della presa, non un pezzo della friggitrice. Anche E4 su diverse Cosori segnala una presa sbagliata: i modelli da 120 V non vanno collegati a una rete da 220–240 V.', guide: { key: 'wontTurnOn', text: 'Friggitrice ad aria che non si accende: i controlli da fare' } },
      generic: { h2: 'Guasto generico: {codes}', intro: 'Qui il manuale segnala un malfunzionamento ma non indica quale parte è coinvolta. Dove è previsto un riavvio (Philips e Typhur) scollega l’apparecchio e ricollegalo; se il codice resta, serve l’assistenza della marca.', guide: { key: 'reset', text: 'Come resettare la friggitrice ad aria, passo per passo' } },
      status: { h2: 'Messaggi del display che non sono errori: {codes}', intro: 'Queste scritte in inglese accompagnano la cottura: dicono quando aggiungere o girare il cibo, che una zona è in attesa o che il programma è finito. Non segnalano un guasto.' },
    },
    mainCodes: 'Codici principali',
    models: '{n} modelli',
    modelOne: '1 modello',
    sameAs: 'Stesso significato di {code}.',
    sameAsFaq: 'Ha lo stesso significato di {other}, spiegato qui sopra. Il codice {code} è documentato su: {models}.',
    finder: { loading: 'Carico i codici…', loadError: 'Non riesco a caricare i dettagli in questo momento.', openBrandPage: 'Apri la pagina con tutti i codici della marca' },
  },
  en: {
    updatedOn: 'Updated on',
    toc: 'On this page',
    tocItems: { quick: 'What to do first', finder: 'Find your brand', e12: 'E1 and E2', e34: 'E3 and E4', sensor: 'Sensor', heat: 'Overheating', fan: 'Fan and motor', basket: 'Basket or lid', power: 'Power supply', generic: 'General fault', status: 'Display messages', reset: 'Reset', brands: 'Brands', faq: 'FAQ' },
    quickH2: 'What to do first: the most common codes',
    quickIntro: 'The meaning depends on the brand: where it changes, the table says so. Every code comes from the manuals collected on this page.',
    colMeaning: 'Most common meaning',
    colAction: 'What to do first',
    summary: [
      { codes: 'E1, E01', target: 'e12', evidence: EV.e1, meaning: 'Cosori, Instant, Xiaomi and Gourmia: open circuit, usually in the temperature sensor. Philips: the appliance is too cold.', action: 'Philips: leave it at room temperature for 15 to 60 minutes, depending on the series. Other brands: unplug it and contact customer service.' },
      { codes: 'E2, E02', target: 'e12', evidence: EV.e2, meaning: 'Cosori, Instant, Xiaomi and Gourmia: short circuit in the temperature sensor. Philips 1000 Series: divider not installed.', action: 'Philips: fit the divider. Other brands: unplug it and contact customer service.' },
      { codes: 'E3, E03', target: 'e34', evidence: EV.e3, meaning: 'Cosori: overheat protection. Gourmia: the sensor reads more than 500 °F (260 °C).', action: 'Cosori: switch it off, unplug it and let it cool down completely. Gourmia: contact customer service.' },
      { codes: 'E4, E04', target: 'e34', evidence: EV.e4, meaning: '120 V Cosori models: plugged into a 220–240 V outlet. Philips: possible malfunction.', action: 'Cosori: unplug it right away. Philips: unplug it and plug it back in; if the code stays, call customer service.' },
      { codes: 'E6, E9, E12', target: 'generic', evidence: EV.philips, meaning: 'Philips: appliance error; the manual does not say which part.', action: 'Unplug it and plug it back in. If the code stays, call customer service.' },
      { codes: 'E11, E28', target: 'heat', evidence: EV.heat, meaning: 'Overheating: Typhur (E11), two-zone Cosori models (E28).', action: 'Switch it off, unplug it and let it cool before trying again.' },
      { codes: 'E12, E30', target: 'fan', evidence: EV.motor, meaning: 'Cosori: motor failure.', action: 'Stop using it and contact customer service.' },
      { codes: 'E21, E22, E24–E27', target: 'sensor', evidence: EV.sensor, meaning: 'Cosori: open or short circuit in one of the temperature sensors.', action: 'Unplug it and contact customer service.' },
      { codes: 'Er. 1, Er. 2', target: 'fan', evidence: EV.fan, meaning: 'Tefal ActiFry: the fan is not working.', action: 'Check that the removable parts are fitted correctly and free of foreign objects.' },
      { codes: 'E', target: 'generic', evidence: EV.ninja, meaning: 'Ninja: the unit is not working properly.', action: 'Contact customer service: the manual gives no reset.' },
      { codes: 'LID, OPEN, Pot', target: 'basket', evidence: EV.basket, meaning: 'Lid or basket out of place: Ninja (LID), Cecotec (OPEN), Tower (Pot).', action: 'Reposition the lid or push the basket all the way back in.' },
      { codes: 'Add Food, Turn Food, Hold, End', target: 'status', evidence: EV.status, meaning: 'Not errors: they mark the stages of cooking.', action: 'Follow the prompt: there is nothing to fix.' },
    ],
    finderH2: 'Find the codes for your brand',
    e12H2: 'E1 and E2 errors: what they mean, brand by brand',
    e34H2: 'E3 and E4 errors: what they mean, brand by brand',
    colMessage: 'Message',
    colSource: 'Brand, model and source',
    groups: {
      sensor: { h2: 'Other temperature sensor codes: {codes}', intro: 'Some models have more than one temperature sensor, for example one per zone or per basket, and use a different code for each. The manuals do not describe any home repair: unplug the appliance and contact customer service.' },
      heat: { h2: 'Overheating and temperature: {codes}', intro: 'The appliance has stopped because it is too hot or, with Er. 3, too cold. Switch it off, unplug it and only turn it back on once it is at room temperature. If the code comes back, contact customer service.' },
      fan: { h2: 'Fan and motor: {codes}', intro: 'The fan is not turning or the motor has failed. For ActiFry models the Tefal manual asks you to check that the removable parts are fitted correctly and free of foreign objects; for Cosori it sends you straight to customer service.', guide: { key: 'fan', text: 'Air fryer fan not spinning: what to check' } },
      basket: { h2: 'Basket or lid not detected: {codes}', intro: 'This is not a fault: the air fryer stops, or will not start, because the basket or the lid is out of place. Push it fully back in and cooking can continue.' },
      power: { h2: 'Power supply: {codes}', intro: 'These codes are about the voltage at the outlet, not a part of the air fryer. E4 on several Cosori models also points to the wrong outlet: 120 V models must not be plugged into a 220–240 V supply.', guide: { key: 'wontTurnOn', text: 'Air fryer won’t turn on: the checks to run' } },
      generic: { h2: 'General fault: {codes}', intro: 'Here the manual reports a malfunction but does not say which part is involved. Where a restart is suggested (Philips and Typhur), unplug the appliance and plug it back in; if the code stays, you need the brand’s customer service.', guide: { key: 'reset', text: 'How to reset an air fryer, step by step' } },
      status: { h2: 'Display messages that are not errors: {codes}', intro: 'These messages guide you through cooking: they tell you when to add or turn the food, that one zone is waiting, or that the program has finished. They do not mean anything is broken.' },
    },
    mainCodes: 'Main codes',
    models: '{n} models',
    modelOne: '1 model',
    sameAs: 'Same meaning as {code}.',
    sameAsFaq: 'It means the same as {other}, explained above. Code {code} is documented on: {models}.',
    finder: { loading: 'Loading codes…', loadError: 'The details cannot be loaded right now.', openBrandPage: 'Open the page with all the codes for this brand' },
  },
  es: {
    updatedOn: 'Actualizado el',
    toc: 'En esta página',
    tocItems: { quick: 'Qué hacer primero', finder: 'Busca tu marca', e12: 'E1 y E2', e34: 'E3 y E4', sensor: 'Sensor', heat: 'Sobrecalentamiento', fan: 'Ventilador y motor', basket: 'Cesta o tapa', power: 'Alimentación', generic: 'Fallo general', status: 'Mensajes en pantalla', reset: 'Reinicio', brands: 'Marcas', faq: 'Preguntas frecuentes' },
    quickH2: 'Qué hacer primero: los códigos más comunes',
    quickIntro: 'El significado depende de la marca: cuando cambia, la tabla lo indica. Todos los códigos proceden de los manuales recogidos en esta página.',
    colMeaning: 'Significado más común',
    colAction: 'Qué hacer primero',
    summary: [
      { codes: 'E1, E01', target: 'e12', evidence: EV.e1, meaning: 'Cosori, Instant, Xiaomi y Gourmia: circuito abierto, normalmente en el sensor de temperatura. Philips: aparato demasiado frío.', action: 'Philips: déjala a temperatura ambiente de 15 a 60 minutos, según la serie. Otras marcas: desenchúfala y contacta con el servicio técnico.' },
      { codes: 'E2, E02', target: 'e12', evidence: EV.e2, meaning: 'Cosori, Instant, Xiaomi y Gourmia: cortocircuito en el sensor de temperatura. Philips serie 1000: divisor sin instalar.', action: 'Philips: monta el divisor. Otras marcas: desenchúfala y contacta con el servicio técnico.' },
      { codes: 'E3, E03', target: 'e34', evidence: EV.e3, meaning: 'Cosori: protección contra el sobrecalentamiento. Gourmia: el sensor detecta más de 260 °C.', action: 'Cosori: apágala, desenchúfala y déjala enfriar del todo. Gourmia: contacta con el servicio técnico.' },
      { codes: 'E4, E04', target: 'e34', evidence: EV.e4, meaning: 'Cosori de 120 V: conectada a una toma de 220–240 V. Philips: posible mal funcionamiento.', action: 'Cosori: desenchúfala enseguida. Philips: desenchufa y vuelve a enchufar; si el código sigue, llama al servicio técnico.' },
      { codes: 'E6, E9, E12', target: 'generic', evidence: EV.philips, meaning: 'Philips: error del aparato; el manual no dice qué pieza.', action: 'Desenchufa y vuelve a enchufar. Si el código sigue, llama al servicio técnico.' },
      { codes: 'E11, E28', target: 'heat', evidence: EV.heat, meaning: 'Sobrecalentamiento: Typhur (E11), Cosori de dos zonas (E28).', action: 'Apágala, desenchúfala y déjala enfriar antes de volver a probar.' },
      { codes: 'E12, E30', target: 'fan', evidence: EV.motor, meaning: 'Cosori: avería del motor.', action: 'No la uses y contacta con el servicio técnico.' },
      { codes: 'E21, E22, E24–E27', target: 'sensor', evidence: EV.sensor, meaning: 'Cosori: circuito abierto o cortocircuito en uno de los sensores de temperatura.', action: 'Desenchúfala y contacta con el servicio técnico.' },
      { codes: 'Er. 1, Er. 2', target: 'fan', evidence: EV.fan, meaning: 'Tefal ActiFry: el ventilador no funciona.', action: 'Comprueba que las piezas extraíbles estén bien montadas y sin cuerpos extraños.' },
      { codes: 'E', target: 'generic', evidence: EV.ninja, meaning: 'Ninja: el aparato no funciona correctamente.', action: 'Contacta con el servicio técnico: el manual no prevé ningún reinicio.' },
      { codes: 'LID, OPEN, Pot', target: 'basket', evidence: EV.basket, meaning: 'Tapa o cesta fuera de su sitio: Ninja (LID), Cecotec (OPEN), Tower (Pot).', action: 'Vuelve a colocar la tapa o introduce la cesta hasta el fondo.' },
      { codes: 'Add Food, Turn Food, Hold, End', target: 'status', evidence: EV.status, meaning: 'No son errores: indican las fases de la cocción.', action: 'Sigue la indicación: no hay nada que reparar.' },
    ],
    finderH2: 'Busca los códigos de tu marca',
    e12H2: 'Errores E1 y E2: qué significan, marca por marca',
    e34H2: 'Errores E3 y E4: qué significan, marca por marca',
    colMessage: 'Mensaje',
    colSource: 'Marca, modelo y fuente',
    groups: {
      sensor: { h2: 'Otros códigos del sensor de temperatura: {codes}', intro: 'Algunos modelos tienen más de un sensor de temperatura, por ejemplo uno por zona o por cesta, y usan un código distinto para cada uno. Los manuales no prevén reparaciones caseras: desenchufa el aparato y contacta con el servicio técnico.' },
      heat: { h2: 'Sobrecalentamiento y temperatura: {codes}', intro: 'El aparato se ha detenido porque está demasiado caliente o, con Er. 3, demasiado frío. Apágalo, desenchúfalo y enciéndelo solo cuando vuelva a temperatura ambiente. Si el código reaparece, contacta con el servicio técnico.' },
      fan: { h2: 'Ventilador y motor: {codes}', intro: 'El ventilador no gira o el motor está averiado. Para las ActiFry, el manual de Tefal pide comprobar que las piezas extraíbles estén bien montadas y sin cuerpos extraños; para las Cosori remite directamente al servicio técnico.', guide: { key: 'fan', text: 'Ventilador de la freidora de aire que no gira: qué comprobar' } },
      basket: { h2: 'Cesta o tapa no detectada: {codes}', intro: 'No es una avería: la freidora se detiene, o no arranca, porque la cesta o la tapa no están en su sitio. Colócalas hasta el fondo y la cocción puede continuar.' },
      power: { h2: 'Alimentación eléctrica: {codes}', intro: 'Estos códigos se refieren a la tensión de la toma, no a una pieza de la freidora. También E4 en varias Cosori señala una toma equivocada: los modelos de 120 V no deben conectarse a una red de 220–240 V.', guide: { key: 'wontTurnOn', text: 'La freidora de aire no enciende: qué comprobar' } },
      generic: { h2: 'Fallo general: {codes}', intro: 'Aquí el manual avisa de un mal funcionamiento, pero no dice qué pieza está afectada. Donde se prevé un reinicio (Philips y Typhur), desenchufa el aparato y vuelve a enchufarlo; si el código sigue, hace falta el servicio técnico de la marca.', guide: { key: 'reset', text: 'Cómo reiniciar la freidora de aire, paso a paso' } },
      status: { h2: 'Mensajes en pantalla que no son errores: {codes}', intro: 'Estos mensajes en inglés acompañan la cocción: indican cuándo añadir o dar la vuelta a la comida, que una zona está en espera o que el programa ha terminado. No señalan ninguna avería.' },
    },
    mainCodes: 'Códigos principales',
    models: '{n} modelos',
    modelOne: '1 modelo',
    sameAs: 'Mismo significado que {code}.',
    sameAsFaq: 'Significa lo mismo que {other}, explicado más arriba. El código {code} está documentado en: {models}.',
    finder: { loading: 'Cargando los códigos…', loadError: 'Ahora mismo no se pueden cargar los detalles.', openBrandPage: 'Abre la página con todos los códigos de la marca' },
  },
  fr: {
    updatedOn: 'Mis à jour le',
    toc: 'Sur cette page',
    tocItems: { quick: 'Que faire en premier', finder: 'Votre marque', e12: 'E1 et E2', e34: 'E3 et E4', sensor: 'Capteur', heat: 'Surchauffe', fan: 'Ventilateur et moteur', basket: 'Panier ou couvercle', power: 'Alimentation', generic: 'Panne générale', status: 'Messages à l’écran', reset: 'Réinitialisation', brands: 'Marques', faq: 'Questions fréquentes' },
    quickH2: 'Que faire en premier : les codes les plus courants',
    quickIntro: 'La signification dépend de la marque : quand elle change, le tableau le précise. Tous les codes proviennent des manuels réunis sur cette page.',
    colMeaning: 'Signification la plus courante',
    colAction: 'Que faire en premier',
    summary: [
      { codes: 'E1, E01', target: 'e12', evidence: EV.e1, meaning: 'Cosori, Instant, Xiaomi et Gourmia : circuit ouvert, en général dans le capteur de température. Philips : appareil trop froid.', action: 'Philips : laissez-la à température ambiante de 15 à 60 minutes, selon la série. Autres marques : débranchez-la et contactez le service client.' },
      { codes: 'E2, E02', target: 'e12', evidence: EV.e2, meaning: 'Cosori, Instant, Xiaomi et Gourmia : court-circuit dans le capteur de température. Philips série 1000 : séparateur non installé.', action: 'Philips : installez le séparateur. Autres marques : débranchez-la et contactez le service client.' },
      { codes: 'E3, E03', target: 'e34', evidence: EV.e3, meaning: 'Cosori : protection contre la surchauffe. Gourmia : le capteur relève plus de 260 °C.', action: 'Cosori : éteignez, débranchez et laissez refroidir complètement. Gourmia : contactez le service client.' },
      { codes: 'E4, E04', target: 'e34', evidence: EV.e4, meaning: 'Cosori 120 V : branchée sur une prise de 220–240 V. Philips : dysfonctionnement possible.', action: 'Cosori : débranchez-la tout de suite. Philips : débranchez puis rebranchez ; si le code reste, appelez le service client.' },
      { codes: 'E6, E9, E12', target: 'generic', evidence: EV.philips, meaning: 'Philips : erreur de l’appareil ; le manuel ne précise pas la pièce.', action: 'Débranchez puis rebranchez. Si le code reste, appelez le service client.' },
      { codes: 'E11, E28', target: 'heat', evidence: EV.heat, meaning: 'Surchauffe : Typhur (E11), Cosori à deux zones (E28).', action: 'Éteignez, débranchez et laissez refroidir avant de réessayer.' },
      { codes: 'E12, E30', target: 'fan', evidence: EV.motor, meaning: 'Cosori : panne du moteur.', action: 'Ne l’utilisez plus et contactez le service client.' },
      { codes: 'E21, E22, E24–E27', target: 'sensor', evidence: EV.sensor, meaning: 'Cosori : circuit ouvert ou court-circuit dans l’un des capteurs de température.', action: 'Débranchez-la et contactez le service client.' },
      { codes: 'Er. 1, Er. 2', target: 'fan', evidence: EV.fan, meaning: 'Tefal ActiFry : le ventilateur ne fonctionne pas.', action: 'Vérifiez que les pièces amovibles sont bien montées et sans corps étranger.' },
      { codes: 'E', target: 'generic', evidence: EV.ninja, meaning: 'Ninja : l’appareil ne fonctionne pas correctement.', action: 'Contactez le service client : le manuel ne prévoit pas de réinitialisation.' },
      { codes: 'LID, OPEN, Pot', target: 'basket', evidence: EV.basket, meaning: 'Couvercle ou panier mal placé : Ninja (LID), Cecotec (OPEN), Tower (Pot).', action: 'Repositionnez le couvercle ou remettez le panier bien au fond.' },
      { codes: 'Add Food, Turn Food, Hold, End', target: 'status', evidence: EV.status, meaning: 'Ce ne sont pas des erreurs : ces messages indiquent les étapes de la cuisson.', action: 'Suivez l’indication : il n’y a rien à réparer.' },
    ],
    finderH2: 'Trouvez les codes de votre marque',
    e12H2: 'Erreurs E1 et E2 : leur signification, marque par marque',
    e34H2: 'Erreurs E3 et E4 : leur signification, marque par marque',
    colMessage: 'Message',
    colSource: 'Marque, modèle et source',
    groups: {
      sensor: { h2: 'Autres codes du capteur de température : {codes}', intro: 'Certains modèles ont plusieurs capteurs de température, par exemple un par zone ou par panier, et utilisent un code différent pour chacun. Les manuels ne prévoient aucune réparation à la maison : débranchez l’appareil et contactez le service client.' },
      heat: { h2: 'Surchauffe et température : {codes}', intro: 'L’appareil s’est arrêté parce qu’il est trop chaud ou, avec Er. 3, trop froid. Éteignez-le, débranchez-le et ne le rallumez que lorsqu’il est revenu à température ambiante. Si le code revient, contactez le service client.' },
      fan: { h2: 'Ventilateur et moteur : {codes}', intro: 'Le ventilateur ne tourne pas ou le moteur est en panne. Pour les ActiFry, le manuel Tefal demande de vérifier que les pièces amovibles sont bien montées et sans corps étranger ; pour les Cosori, il renvoie directement au service client.', guide: { key: 'fan', text: 'Ventilateur de la friteuse à air qui ne tourne pas : que vérifier' } },
      basket: { h2: 'Panier ou couvercle non détecté : {codes}', intro: 'Ce n’est pas une panne : la friteuse s’arrête, ou ne démarre pas, parce que le panier ou le couvercle n’est pas en place. Remettez-le bien au fond et la cuisson peut reprendre.' },
      power: { h2: 'Alimentation électrique : {codes}', intro: 'Ces codes concernent la tension de la prise, pas une pièce de la friteuse. E4 sur plusieurs Cosori signale aussi une mauvaise prise : les modèles 120 V ne doivent pas être branchés sur un réseau 220–240 V.', guide: { key: 'wontTurnOn', text: 'La friteuse à air ne s’allume pas : les vérifications à faire' } },
      generic: { h2: 'Panne générale : {codes}', intro: 'Ici, le manuel signale un dysfonctionnement sans préciser la pièce concernée. Là où un redémarrage est prévu (Philips et Typhur), débranchez l’appareil puis rebranchez-le ; si le code reste, il faut contacter le service client de la marque.', guide: { key: 'reset', text: 'Comment réinitialiser une friteuse à air, étape par étape' } },
      status: { h2: 'Messages à l’écran qui ne sont pas des erreurs : {codes}', intro: 'Ces messages en anglais accompagnent la cuisson : ils indiquent quand ajouter ou retourner les aliments, qu’une zone est en attente ou que le programme est terminé. Ils ne signalent aucune panne.' },
    },
    mainCodes: 'Codes principaux',
    models: '{n} modèles',
    modelOne: '1 modèle',
    sameAs: 'Même signification que {code}.',
    sameAsFaq: 'Il a la même signification que {other}, expliquée ci-dessus. Le code {code} est documenté sur : {models}.',
    finder: { loading: 'Chargement des codes…', loadError: 'Impossible de charger les détails pour le moment.', openBrandPage: 'Ouvrir la page avec tous les codes de la marque' },
  },
};
