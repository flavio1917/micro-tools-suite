// Introduzioni e cause più comuni per le guide ai problemi.
// L'introduzione parte dalla domanda esatta che si cerca ("la friggitrice ad
// aria non scalda?"); le cause sono concrete e verificabili senza aprire
// l'apparecchio. Si aggiungono ai dati di problem-guides.ts.

export interface GuideExtra {
  intro: string;
  causesTitle: string;
  causes: { name: string; detail: string }[];
}

export const problemGuidesExtra: Record<'it' | 'en' | 'es' | 'fr', Record<string, GuideExtra>> = {
  it: {
    'not-heating': {
      intro: "La friggitrice ad aria non scalda? Se si accende ma l'aria resta fredda o il cibo non cuoce, la causa è quasi sempre un blocco di sicurezza, il cestello inserito male o un guasto a resistenza o termostato. Qui trovi i controlli da fare in sicurezza e quando chiamare l'assistenza.",
      causesTitle: 'Cause più comuni',
      causes: [
        { name: 'Cestello non inserito fino in fondo', detail: 'molti modelli non scaldano se il sensore del cassetto non rileva il cestello agganciato.' },
        { name: 'Protezione da surriscaldamento attiva', detail: "dopo un uso prolungato o con le prese d'aria coperte l'apparecchio si blocca finché non si raffredda." },
        { name: "Prese d'aria ostruite", detail: "una parete troppo vicina o un panno sopra la friggitrice impediscono il ricambio d'aria e fanno scattare la sicurezza." },
        { name: 'Resistenza o termostato guasti', detail: "se la ventola gira ma l'aria resta fredda anche dopo il reset, serve l'assistenza." },
      ],
    },
    'wont-turn-on': {
      intro: "La friggitrice ad aria non si accende? Display spento e nessuna reazione ai tasti possono dipendere dalla presa, dal cavo, dal cassetto non agganciato o da un fusibile interno. Ecco le verifiche esterne da fare in sicurezza, senza aprire l'apparecchio.",
      causesTitle: 'Cause più comuni',
      causes: [
        { name: 'Presa o ciabatta senza corrente', detail: 'prova una presa a muro diversa, senza prolunghe: una friggitrice ad aria assorbe anche più di 1500 W.' },
        { name: 'Cassetto non agganciato', detail: 'con il cestello aperto o storto molti modelli non si accendono per sicurezza.' },
        { name: 'Cavo o spina danneggiati', detail: "pieghe, bruciature o spina calda sono un segnale di pericolo: non usare l'apparecchio." },
        { name: 'Fusibile termico interno', detail: "scatta dopo un surriscaldamento e non si sostituisce da soli: serve l'assistenza." },
      ],
    },
    'fan-not-working': {
      intro: "La ventola della friggitrice ad aria non gira o fa rumore? Senza ventola il calore non circola e l'apparecchio può spegnersi per surriscaldamento. Vediamo come capire se si tratta di sporcizia, di un blocco di sicurezza o di un guasto del motore.",
      causesTitle: 'Cause più comuni',
      causes: [
        { name: 'Grasso e residui', detail: 'gli accumuli sulla ventola o sulla resistenza ne frenano la rotazione e la rendono rumorosa.' },
        { name: 'Carta forno o cibo leggero risucchiati', detail: 'fogli liberi e alimenti molto leggeri possono finire contro la ventola e bloccarla.' },
        { name: 'Protezione termica', detail: "se la ventola si ferma dopo molti minuti di cottura, l'apparecchio può essersi surriscaldato." },
        { name: 'Motore guasto', detail: "ronzio senza rotazione o odore di bruciato indicano un guasto: stacca la spina e contatta l'assistenza." },
      ],
    },
    reset: {
      intro: "Come resettare la friggitrice ad aria? Nella maggior parte dei modelli il reset si fa staccando la spina per almeno 15 minuti: così si azzerano i blocchi temporanei e molti codici errore. Questa guida spiega la procedura sicura e cosa fare se il problema ritorna.",
      causesTitle: 'Quando serve il reset',
      causes: [
        { name: 'Blocco dopo un surriscaldamento', detail: 'con la spina staccata i sensori tornano a temperatura e la protezione si disattiva.' },
        { name: 'Codici errore temporanei', detail: 'alcuni codici, come E3 (surriscaldamento) su diversi modelli Cosori, spariscono dopo il riavvio se la causa era momentanea.' },
        { name: 'Display o tasti bloccati', detail: "togliere corrente azzera l'elettronica quando i tasti non rispondono più." },
        { name: 'Errore che ritorna', detail: "se dopo il reset il problema ricompare, non insistere: è il segnale che serve l'assistenza." },
      ],
    },
  },
  en: {
    'not-heating': {
      intro: "Air fryer not heating? If it turns on but the air stays cold or the food doesn't cook, the cause is almost always a safety lock, a basket that isn't fully inserted, or a faulty heating element or thermostat. Here are the safe checks to do and when to call support.",
      causesTitle: 'Most common causes',
      causes: [
        { name: 'Basket not fully inserted', detail: "many models won't heat if the drawer sensor doesn't detect the basket locked in place." },
        { name: 'Overheat protection triggered', detail: 'after long use or with blocked vents the appliance shuts down until it cools.' },
        { name: 'Blocked air vents', detail: 'a wall too close or a cloth on top stops the airflow and trips the safety cut-out.' },
        { name: 'Faulty heating element or thermostat', detail: 'if the fan spins but the air stays cold even after a reset, contact support.' },
      ],
    },
    'wont-turn-on': {
      intro: "Air fryer won't turn on? A blank display and no response to the buttons can come from the outlet, the cord, a drawer that isn't latched or an internal fuse. Here are the external checks you can do safely, without opening the appliance.",
      causesTitle: 'Most common causes',
      causes: [
        { name: 'Dead outlet or power strip', detail: 'try a different wall outlet without an extension cord: an air fryer can draw more than 1500 W.' },
        { name: 'Drawer not latched', detail: "with the basket open or crooked many models won't start, for safety." },
        { name: 'Damaged cord or plug', detail: "kinks, burn marks or a hot plug are a danger sign: don't use the appliance." },
        { name: 'Internal thermal fuse', detail: "it trips after overheating and can't be replaced at home: contact support." },
      ],
    },
    'fan-not-working': {
      intro: 'Air fryer fan not working or noisy? Without the fan, heat does not circulate and the appliance may shut down from overheating. Here is how to tell whether it is grease, a safety lock or a motor fault.',
      causesTitle: 'Most common causes',
      causes: [
        { name: 'Grease and food residue', detail: 'build-up on the fan or heating element slows it down and makes it noisy.' },
        { name: 'Parchment paper or light food sucked up', detail: 'loose sheets and very light food can hit the fan and stop it.' },
        { name: 'Thermal protection', detail: 'if the fan stops after many minutes of cooking, the appliance may have overheated.' },
        { name: 'Faulty motor', detail: 'humming without spinning or a burning smell means a fault: unplug it and contact support.' },
      ],
    },
    reset: {
      intro: 'How do you reset an air fryer? On most models you reset it by unplugging it for at least 15 minutes: this clears temporary locks and many error codes. This guide explains the safe procedure and what to do if the problem comes back.',
      causesTitle: 'When a reset helps',
      causes: [
        { name: 'Lock after overheating', detail: 'with the plug out, the sensors cool down and the protection releases.' },
        { name: 'Temporary error codes', detail: 'some codes, such as E3 (overheating) on several Cosori models, disappear after a restart if the cause was temporary.' },
        { name: 'Frozen display or buttons', detail: 'cutting the power resets the electronics when the buttons stop responding.' },
        { name: 'Error that comes back', detail: "if the problem returns after a reset, don't keep trying: it means the air fryer needs service." },
      ],
    },
  },
  es: {
    'not-heating': {
      intro: '¿La freidora de aire no calienta? Si se enciende pero el aire sale frío o la comida no se cocina, la causa casi siempre es un bloqueo de seguridad, la cesta mal colocada o una avería de la resistencia o del termostato. Aquí tienes las comprobaciones seguras y cuándo llamar al servicio técnico.',
      causesTitle: 'Causas más comunes',
      causes: [
        { name: 'Cesta mal encajada', detail: 'muchos modelos no calientan si el sensor del cajón no detecta la cesta bien colocada.' },
        { name: 'Protección contra sobrecalentamiento', detail: 'tras un uso prolongado o con las rejillas tapadas, el aparato se bloquea hasta que se enfría.' },
        { name: 'Rejillas de ventilación obstruidas', detail: 'una pared demasiado cerca o un paño encima impiden la circulación del aire y activan la seguridad.' },
        { name: 'Resistencia o termostato averiados', detail: 'si el ventilador gira pero el aire sigue frío incluso tras reiniciar, hace falta el servicio técnico.' },
      ],
    },
    'wont-turn-on': {
      intro: '¿La freidora de aire no enciende? La pantalla apagada y los botones sin respuesta pueden deberse al enchufe, al cable, al cajón mal cerrado o a un fusible interno. Estas son las comprobaciones externas que puedes hacer con seguridad, sin abrir el aparato.',
      causesTitle: 'Causas más comunes',
      causes: [
        { name: 'Enchufe o regleta sin corriente', detail: 'prueba otro enchufe de pared, sin alargadores: una freidora de aire puede consumir más de 1500 W.' },
        { name: 'Cajón mal cerrado', detail: 'con la cesta abierta o torcida, muchos modelos no se encienden por seguridad.' },
        { name: 'Cable o enchufe dañados', detail: 'dobleces, quemaduras o un enchufe caliente son una señal de peligro: no uses el aparato.' },
        { name: 'Fusible térmico interno', detail: 'salta tras un sobrecalentamiento y no se cambia en casa: contacta con el servicio técnico.' },
      ],
    },
    'fan-not-working': {
      intro: '¿El ventilador de la freidora de aire no funciona o hace ruido? Sin ventilador el calor no circula y el aparato puede apagarse por sobrecalentamiento. Veamos cómo saber si es suciedad, un bloqueo de seguridad o una avería del motor.',
      causesTitle: 'Causas más comunes',
      causes: [
        { name: 'Grasa y restos de comida', detail: 'la suciedad acumulada en el ventilador o en la resistencia lo frena y lo vuelve ruidoso.' },
        { name: 'Papel de horno o alimentos ligeros aspirados', detail: 'las hojas sueltas y los alimentos muy ligeros pueden golpear el ventilador y bloquearlo.' },
        { name: 'Protección térmica', detail: 'si el ventilador se para tras muchos minutos de cocción, el aparato puede haberse sobrecalentado.' },
        { name: 'Motor averiado', detail: 'un zumbido sin giro u olor a quemado indican una avería: desenchúfala y contacta con el servicio técnico.' },
      ],
    },
    reset: {
      intro: '¿Cómo reiniciar la freidora de aire? En la mayoría de los modelos basta con desenchufarla al menos 15 minutos: así se eliminan los bloqueos temporales y muchos códigos de error. Esta guía explica el procedimiento seguro y qué hacer si el problema vuelve.',
      causesTitle: 'Cuándo sirve reiniciar',
      causes: [
        { name: 'Bloqueo tras un sobrecalentamiento', detail: 'con el enchufe fuera, los sensores se enfrían y la protección se desactiva.' },
        { name: 'Códigos de error temporales', detail: 'algunos códigos, como E3 (sobrecalentamiento) en varios modelos Cosori, desaparecen tras reiniciar si la causa era momentánea.' },
        { name: 'Pantalla o botones bloqueados', detail: 'cortar la corriente reinicia la electrónica cuando los botones dejan de responder.' },
        { name: 'Error que vuelve', detail: 'si el problema reaparece tras el reinicio, no insistas: es señal de que hace falta el servicio técnico.' },
      ],
    },
  },
  fr: {
    'not-heating': {
      intro: "La friteuse à air ne chauffe pas ? Si elle s'allume mais que l'air reste froid ou que les aliments ne cuisent pas, la cause est presque toujours une sécurité enclenchée, un panier mal inséré ou une panne de la résistance ou du thermostat. Voici les vérifications sûres et quand appeler le SAV.",
      causesTitle: 'Causes les plus fréquentes',
      causes: [
        { name: 'Panier mal inséré', detail: 'beaucoup de modèles ne chauffent pas si le capteur du tiroir ne détecte pas le panier bien enclenché.' },
        { name: 'Protection contre la surchauffe', detail: "après une longue utilisation ou avec les aérations couvertes, l'appareil se bloque jusqu'à refroidissement." },
        { name: 'Aérations obstruées', detail: "un mur trop proche ou un torchon posé dessus empêchent l'air de circuler et déclenchent la sécurité." },
        { name: 'Résistance ou thermostat en panne', detail: "si le ventilateur tourne mais que l'air reste froid même après une réinitialisation, contactez le SAV." },
      ],
    },
    'wont-turn-on': {
      intro: "La friteuse à air ne s'allume pas ? Un écran éteint et des boutons sans réaction peuvent venir de la prise, du câble, du tiroir mal fermé ou d'un fusible interne. Voici les vérifications extérieures à faire en toute sécurité, sans ouvrir l'appareil.",
      causesTitle: 'Causes les plus fréquentes',
      causes: [
        { name: 'Prise ou multiprise sans courant', detail: 'essayez une autre prise murale, sans rallonge : une friteuse à air peut consommer plus de 1500 W.' },
        { name: 'Tiroir mal fermé', detail: "avec le panier ouvert ou de travers, beaucoup de modèles ne démarrent pas par sécurité." },
        { name: 'Câble ou fiche abîmés', detail: "plis, traces de brûlure ou fiche chaude sont un signal de danger : n'utilisez pas l'appareil." },
        { name: 'Fusible thermique interne', detail: 'il saute après une surchauffe et ne se remplace pas soi-même : contactez le SAV.' },
      ],
    },
    'fan-not-working': {
      intro: "Le ventilateur de la friteuse à air ne tourne pas ou fait du bruit ? Sans ventilateur, la chaleur ne circule pas et l'appareil peut se couper par surchauffe. Voyons comment savoir s'il s'agit de saleté, d'une sécurité ou d'une panne du moteur.",
      causesTitle: 'Causes les plus fréquentes',
      causes: [
        { name: 'Graisse et résidus', detail: 'les dépôts sur le ventilateur ou la résistance le freinent et le rendent bruyant.' },
        { name: 'Papier cuisson ou aliments légers aspirés', detail: 'les feuilles libres et les aliments très légers peuvent heurter le ventilateur et le bloquer.' },
        { name: 'Protection thermique', detail: "si le ventilateur s'arrête après de longues minutes de cuisson, l'appareil a peut-être surchauffé." },
        { name: 'Moteur en panne', detail: 'un bourdonnement sans rotation ou une odeur de brûlé indiquent une panne : débranchez et contactez le SAV.' },
      ],
    },
    reset: {
      intro: "Comment réinitialiser une friteuse à air ? Sur la plupart des modèles, il suffit de la débrancher au moins 15 minutes : cela efface les blocages temporaires et de nombreux codes d'erreur. Ce guide explique la procédure sûre et que faire si le problème revient.",
      causesTitle: 'Quand réinitialiser',
      causes: [
        { name: 'Blocage après une surchauffe', detail: 'une fois débranchée, les capteurs refroidissent et la protection se désactive.' },
        { name: "Codes d'erreur temporaires", detail: 'certains codes, comme E3 (surchauffe) sur plusieurs modèles Cosori, disparaissent après un redémarrage si la cause était passagère.' },
        { name: 'Écran ou boutons bloqués', detail: "couper le courant réinitialise l'électronique quand les boutons ne répondent plus." },
        { name: 'Erreur qui revient', detail: "si le problème réapparaît après la réinitialisation, n'insistez pas : la friteuse a besoin du SAV." },
      ],
    },
  },
};
