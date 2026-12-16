export interface FAQItem {
  question: string;
  answer: string;
}

export interface PageErrorsSeoData {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  modelMetaTitle?: string;
  modelMetaDescription?: string;
  modelH1?: string;
  brandMetaTitle?: string;
  brandMetaDescription?: string;
  /** Title per le marche i cui codici principali non contengono cifre (es. Ninja «E»): {code} = primo codice. */
  brandMetaTitleNoDigits?: string;
  brandH1?: string;
  brandIntro?: string;
  brandCodesH2?: string;
  brandColCode?: string;
  brandColMeaning?: string;
  brandColModels?: string;
  brandColSeverity?: string;
  brandCodeFaqQ?: string;
  brandCodeFaqA?: string;
  brandAndMore?: string;
  // Suggerimento sul codice esatto mostrato accanto alla marca (es. E03 nella sezione E3).
  codeOnDisplayTitle?: string;
  brandSeeTable?: string;
  jumpLabel?: string;
  codeSummaryH2?: string;
  codeSummaryH3?: string;
  codeSummaryIntro?: string;
  colBrand?: string;
  jumpReset?: string;
  resetH2?: string;
  resetText?: string;
  resetBrandsLabel?: string;
  resetGuideLink?: string;
  resetGuideUrl?: string;
  linkWontTurnOnUrl?: string;
  linkNotHeatingUrl?: string;
  linkFanUrl?: string;
  brandSymptomsH2?: string;
  brandColProblem?: string;
  brandColSolution?: string;
  brandsTitle?: string;
  introParagraph: string;
  usefulResourcesTitle: string;
  linkCleaning: string;
  linkCleaningUrl: string;
  linkConverter: string;
  linkConverterUrl: string;
  linkRecipes: string;
  linkRecipesUrl: string;
  breadcrumbHome: string;
  breadcrumbTools: string;
  breadcrumbCurrent: string;
  faqs: FAQItem[];
  brandFaqsTemplate?: FAQItem[];
  modelFaqsTemplate?: FAQItem[];
}

export const pageErrorsSeoTranslations: Record<string, PageErrorsSeoData> = {
  it: {
    metaTitle: "Codici errore friggitrice ad aria: E1, E2, E3, E4 e reset | Crispissimo",
    metaDescription: "Cosa significano E1, E2, E3 ed E4 sulla friggitrice ad aria, marca per marca, e come resettarla: dai manuali di Philips, Cosori, Ninja, De'Longhi e altri.",
    h1: "Codici errore friggitrice ad aria: significato e soluzioni",
    modelMetaTitle: "{brand} {model}: codici errore friggitrice ad aria | Crispissimo",
    modelMetaDescription: "Scopri codici errore, problemi comuni, controlli sicuri e manuale ufficiale di {brand} {model}.",
    modelH1: "Codici errore friggitrice ad aria {brand} {model}",
    brandMetaTitle: "Codici errore friggitrice {brand}: {codes} e soluzioni | Crispissimo",
    brandMetaTitleNoDigits: "Friggitrice {brand} errore {code}: cosa significa e cosa fare | Crispissimo",
    brandMetaDescription: "Codici errore della friggitrice ad aria {brand} spiegati: {codes}. Cosa significano, come fare un riavvio sicuro e quando chiamare l'assistenza.",
    brandH1: "Codici errore friggitrice ad aria {brand}: significato e soluzioni",
    brandIntro: "Questa guida raccoglie i principali codici di errore documentati per le friggitrici ad aria {brand}. I dati derivano da fonti neutrali e manuali: seleziona il tuo modello per diagnosticare problemi e scoprire come forzare un riavvio sicuro, senza finte promesse di riparazioni fai-da-te.",
    brandCodesH2: "Tabella dei codici errore {brand}",
    brandColCode: "Codice",
    brandColMeaning: "Cosa significa",
    brandColModels: "Modelli",
    brandColSeverity: "Gravità",
    brandCodeFaqQ: "Cosa significa l'errore {code} sulla friggitrice ad aria {brand}?",
    brandCodeFaqA: "{meaning} Il codice {code} è documentato su: {models}.",
    brandAndMore: "e altri",
    codeOnDisplayTitle: "Codice mostrato sul display:",
    brandSeeTable: "Per gli altri modelli vedi la tabella.",
    jumpLabel: "Vai a:",
    codeSummaryH2: "Cosa significano E1, E2, E3 ed E4, marca per marca",
    codeSummaryH3: "Errore {code} sulla friggitrice ad aria: cosa significa",
    codeSummaryIntro: "Lo stesso codice può voler dire cose diverse a seconda della marca e del modello. Trova la riga della tua friggitrice: ogni significato viene dal manuale indicato nella pagina della marca.",
    colBrand: "Marca",
    jumpReset: "Reset",
    resetH2: "Come resettare la friggitrice ad aria",
    resetText: "Non esiste un reset uguale per tutte le friggitrici. Molti manuali indicano di spegnere l'apparecchio, staccare la spina e ricollegarlo; per alcuni codici bisogna aspettare di più (sulle Philips con E1, da 15 a 60 minuti a temperatura ambiente secondo la serie), mentre i guasti al sensore di temperatura richiedono di solito l'assistenza. Se il codice ricompare dopo il riavvio, contatta l'assistenza della marca.",
    resetBrandsLabel: "Cosa dice il manuale, marca per marca:",
    resetGuideLink: "Guida completa al reset della friggitrice ad aria",
    resetGuideUrl: "/strumenti/reset-friggitrice-ad-aria/",
    linkWontTurnOnUrl: "/strumenti/friggitrice-ad-aria-non-si-accende/",
    linkNotHeatingUrl: "/strumenti/friggitrice-ad-aria-non-scalda/",
    linkFanUrl: "/strumenti/ventola-friggitrice-ad-aria-non-gira/",
    brandSymptomsH2: "Problemi senza codice sulle friggitrici {brand}",
    brandColProblem: "Problema",
    brandColSolution: "Causa e soluzione",
    brandsTitle: "Marche Documentate",
    introParagraph: "Seleziona marca e modello per consultare i codici errore documentati. Lo stesso codice può avere significati diversi a seconda del produttore.",
    usefulResourcesTitle: "Risorse Utili",
    linkCleaning: "Come pulire la friggitrice ad aria",
    linkCleaningUrl: "/strumenti/pulire-resistenza-friggitrice-ad-aria/",
    linkConverter: "Convertitore tempi e gradi forno",
    linkConverterUrl: "/convertitore",
    linkRecipes: "Ricette base per iniziare",
    linkRecipesUrl: "/#ricettario",
    breadcrumbHome: "Home",
    breadcrumbTools: "Strumenti",
    breadcrumbCurrent: "Codici Errore",
    faqs: [
      {
        question: "Cosa può significare un codice E1, E2, E3 o E4?",
        answer: "Questi codici indicano spesso anomalie nei sensori termici (circuito aperto o in corto) o malfunzionamenti. È sconsigliato l'uso finché non viene risolto il problema."
      },
      {
        question: "Perché lo stesso codice può cambiare da una marca all’altra?",
        answer: "Perché ogni produttore usa schede e software differenti. Ad esempio, E1 potrebbe essere il sensore per una marca e un errore ventola per un'altra."
      },
      {
        question: "Come fare un riavvio sicuro?",
        answer: "Scollega la friggitrice dalla presa elettrica, aspetta che si raffreddi per almeno 15-20 minuti, poi ricollegala e verifica se l'errore scompare."
      },
      {
        question: "Quando contattare l’assistenza?",
        answer: "Se l'errore persiste dopo il riavvio, se si verificano fumo anomalo o se si avvertono odori persistenti di componenti bruciati."
      }
    ],
    brandFaqsTemplate: [
      {
        question: "Cosa significa il codice E1 su una friggitrice {brand}?",
        answer: "Il codice E1 su {brand} indica solitamente un problema al sensore di temperatura (circuito interrotto o in corto). Verifica il manuale specifico e contatta l'assistenza se l'errore persiste."
      },
      {
        question: "Come posso resettare la mia friggitrice ad aria {brand}?",
        answer: "Per resettare la tua friggitrice {brand}, scollega la spina dalla presa elettrica per almeno 15-20 minuti, poi ricollegala. Questo hard reset risolve molti errori temporanei."
      },
      {
        question: "Perché la friggitrice {brand} fa fumo bianco?",
        answer: "Il fumo bianco è spesso causato da cibi troppo grassi. Aggiungi un paio di cucchiai d'acqua sul fondo del cestello della tua {brand} prima della cottura per evitare che il grasso bruci."
      },
      {
        question: "Quanto dura la garanzia per le friggitrici {brand}?",
        answer: "Generalmente {brand} offre 2 anni di garanzia sui propri elettrodomestici, ma ti consigliamo di verificare lo scontrino o il sito ufficiale per i termini esatti."
      }
    ],
    modelFaqsTemplate: [
      {
        question: "Cosa significa E1 o E2 su {brand} {model}?",
        answer: "Il significato di E1 ed E2 cambia da marca a marca e da modello a modello: per questo modello trovi la spiegazione del manuale nella tabella dei codici qui sopra."
      },
      {
        question: "Come pulire la resistenza di {brand} {model}?",
        answer: "Capovolgi la friggitrice {brand} {model} a freddo e scollegata. Usa una spugna morbida con acqua calda e pochissimo detersivo per piatti per pulire delicatamente la resistenza."
      },
      {
        question: "Posso usare la carta forno in {brand} {model}?",
        answer: "Sì, puoi usare la carta forno in {brand} {model}, ma non inserirla mai vuota durante il preriscaldamento. Metti sempre del cibo pesante sopra per evitare che voli contro la resistenza."
      },
      {
        question: "Dove trovare il manuale di {brand} {model}?",
        answer: "Puoi trovare il manuale originale di {brand} {model} sul sito ufficiale del produttore o controllare le guide specifiche per il tuo modello in questa pagina per risolvere problemi comuni."
      }
    ]
  },
  en: {
    metaTitle: "Air Fryer Error Codes: E1, E2, E3, E4 Meanings and Reset | Crispissimo",
    metaDescription: "What E1, E2, E3 and E4 mean on an air fryer, brand by brand, and how to reset it: from the manuals of Philips, Cosori, Ninja, De'Longhi and more.",
    h1: "Air Fryer Error Codes: Meanings and Solutions",
    modelMetaTitle: "{brand} {model} Air Fryer Error Codes and Fixes | Crispissimo",
    modelMetaDescription: "Discover error codes, common problems, safety checks and official manual for {brand} {model}.",
    modelH1: "{brand} {model} Air Fryer Error Codes and Problems",
    brandMetaTitle: "{brand} Air Fryer Error Codes: {codes} Meaning & Fix | Crispissimo",
    brandMetaTitleNoDigits: "{brand} air fryer {code} error: what it means and what to do | Crispissimo",
    brandMetaDescription: "{brand} air fryer error codes explained: {codes}. What each code means, how to reset your air fryer safely and when to contact support.",
    brandH1: "{brand} Air Fryer Error Codes: Meaning and Fixes",
    brandIntro: "This guide collects the main documented error codes for {brand} air fryers. The data comes from neutral sources and manuals: select your model to diagnose problems and find out how to safely restart the unit.",
    brandCodesH2: "{brand} air fryer error code list",
    brandColCode: "Code",
    brandColMeaning: "What it means",
    brandColModels: "Models",
    brandColSeverity: "Severity",
    brandCodeFaqQ: "What does error {code} mean on a {brand} air fryer?",
    brandCodeFaqA: "{meaning} Code {code} is documented on: {models}.",
    brandAndMore: "and more",
    codeOnDisplayTitle: "Code shown on the display:",
    brandSeeTable: "For other models, see the table.",
    jumpLabel: "Jump to:",
    codeSummaryH2: "What E1, E2, E3 and E4 mean, brand by brand",
    codeSummaryH3: "{code} error on an air fryer: what it means",
    codeSummaryIntro: "The same code can mean different things depending on the brand and model. Find the row for your air fryer: each meaning comes from the manual cited on the brand page.",
    colBrand: "Brand",
    jumpReset: "Reset",
    resetH2: "How to reset an air fryer",
    resetText: "There is no single reset that works for every air fryer. Many manuals say to switch the appliance off, unplug it and plug it back in; some codes need a longer wait (on Philips models with E1, 15 to 60 minutes at room temperature depending on the series), while temperature sensor faults usually need the manufacturer's service. If the code comes back after the restart, contact the brand's support.",
    resetBrandsLabel: "What each manual says, brand by brand:",
    resetGuideLink: "Full guide to resetting an air fryer",
    resetGuideUrl: "/en/tools/air-fryer-reset/",
    linkWontTurnOnUrl: "/en/tools/air-fryer-wont-turn-on/",
    linkNotHeatingUrl: "/en/tools/air-fryer-not-heating/",
    linkFanUrl: "/en/tools/air-fryer-fan-not-working/",
    brandSymptomsH2: "{brand} air fryer problems without an error code",
    brandColProblem: "Problem",
    brandColSolution: "Cause and fix",
    brandsTitle: "Documented Brands",
    introParagraph: "Select your brand and model to look up documented error codes. Note that the same code may mean different things depending on the manufacturer.",
    usefulResourcesTitle: "Useful Resources",
    linkCleaning: "How to clean the air fryer",
    linkCleaningUrl: "/en/tools/clean-air-fryer-heating-element/",
    brandFaqsTemplate: [
      {
        question: "What does error code E1 mean on a {brand} air fryer?",
        answer: "On {brand} air fryers, E1 usually points to a temperature sensor problem (open or short circuit). Check the manual for your model and contact support if the error persists."
      },
      {
        question: "How do I reset my {brand} air fryer?",
        answer: "To reset your {brand} air fryer, unplug it from the wall socket for at least 15-20 minutes, then plug it back in. This hard reset clears many temporary errors."
      },
      {
        question: "Why is my {brand} air fryer producing white smoke?",
        answer: "White smoke is often caused by very fatty food. Add a couple of tablespoons of water to the bottom of your {brand} basket before cooking so the fat does not burn."
      },
      {
        question: "How long is the warranty on {brand} air fryers?",
        answer: "{brand} generally offers a 2-year warranty on its appliances, but check your receipt or the official website for the exact terms in your country."
      }
    ],
    modelFaqsTemplate: [
      {
        question: "What do E1 or E2 mean on the {brand} {model}?",
        answer: "What E1 and E2 mean varies by brand and model: for this model, see the manual's explanation in the code table above."
      },
      {
        question: "How do I clean the heating element of the {brand} {model}?",
        answer: "Turn the {brand} {model} upside down when it is cold and unplugged. Gently clean the heating element with a soft sponge, warm water and a tiny amount of dish soap."
      },
      {
        question: "Can I use parchment paper in the {brand} {model}?",
        answer: "Yes, you can use parchment paper in the {brand} {model}, but never put it in empty while preheating. Always place heavy food on top so it cannot fly into the heating element."
      },
      {
        question: "Where can I find the {brand} {model} manual?",
        answer: "You can find the original {brand} {model} manual on the manufacturer's official website, or check the model-specific guidance on this page to solve common problems."
      }
    ],
    linkConverter: "Oven time and temperature converter",
    linkConverterUrl: "/en/converter",
    linkRecipes: "Basic recipes to get started",
    linkRecipesUrl: "/en/#ricettario",
    breadcrumbHome: "Home",
    breadcrumbTools: "Tools",
    breadcrumbCurrent: "Error Codes",
    faqs: [
      {
        question: "What can an E1, E2, E3 or E4 code mean?",
        answer: "These codes often indicate anomalies in the thermal sensors (open or short circuit) or malfunctions. It is not recommended to use the appliance until the issue is resolved."
      },
      {
        question: "Why can the same code vary from one brand to another?",
        answer: "Because each manufacturer uses different boards and software. For example, E1 could mean a sensor issue for one brand and a fan error for another."
      },
      {
        question: "How to perform a safe restart?",
        answer: "Unplug the air fryer from the electrical outlet, wait for it to cool down for at least 15-20 minutes, then plug it back in and see if the error disappears."
      },
      {
        question: "When to contact customer support?",
        answer: "If the error persists after a restart, if there is abnormal smoke, or if you notice persistent smells of burnt components."
      }
    ]
  },
  es: {
    metaTitle: "Códigos de error freidora de aire: E1, E2, E3, E4 y reinicio | Crispissimo",
    metaDescription: "Qué significan E1, E2, E3 y E4 en la freidora de aire, marca por marca, y cómo reiniciarla: según los manuales de Philips, Cosori, Ninja, De'Longhi y otras.",
    h1: "Códigos de error de freidora de aire: significado y soluciones",
    modelMetaTitle: "{brand} {model}: códigos de error freidora de aire | Crispissimo",
    modelMetaDescription: "Descubra los códigos de error, problemas comunes, controles de seguridad y manual oficial de {brand} {model}.",
    modelH1: "Códigos de error de la freidora de aire {brand} {model}",
    brandMetaTitle: "Códigos de error freidora {brand}: {codes} y soluciones | Crispissimo",
    brandMetaTitleNoDigits: "Freidora {brand} error {code}: qué significa y qué hacer | Crispissimo",
    brandMetaDescription: "Códigos de error de la freidora de aire {brand}: {codes}. Qué significa cada uno, cómo reiniciar con seguridad y cuándo llamar al servicio técnico.",
    brandH1: "Códigos de error de freidoras de aire {brand}: significado y soluciones",
    brandIntro: "Esta guía recopila los principales códigos de error documentados para freidoras de aire {brand}. Los datos provienen de fuentes neutrales: selecciona tu modelo para diagnosticar problemas y descubrir cómo forzar un reinicio seguro.",
    brandCodesH2: "Tabla de códigos de error {brand}",
    brandColCode: "Código",
    brandColMeaning: "Qué significa",
    brandColModels: "Modelos",
    brandColSeverity: "Gravedad",
    brandCodeFaqQ: "¿Qué significa el error {code} en la freidora de aire {brand}?",
    brandCodeFaqA: "{meaning} El código {code} está documentado en: {models}.",
    brandAndMore: "y otros",
    codeOnDisplayTitle: "Código que aparece en la pantalla:",
    brandSeeTable: "Para los demás modelos, consulta la tabla.",
    jumpLabel: "Ir a:",
    codeSummaryH2: "Qué significan E1, E2, E3 y E4, marca por marca",
    codeSummaryH3: "Error {code} en la freidora de aire: qué significa",
    codeSummaryIntro: "El mismo código puede significar cosas distintas según la marca y el modelo. Busca la fila de tu freidora: cada significado procede del manual citado en la página de la marca.",
    colBrand: "Marca",
    jumpReset: "Reinicio",
    resetH2: "Cómo reiniciar la freidora de aire",
    resetText: "No existe un reinicio igual para todas las freidoras. Muchos manuales indican apagar el aparato, desenchufarlo y volver a enchufarlo; algunos códigos exigen esperar más (en las Philips con E1, de 15 a 60 minutos a temperatura ambiente según la serie), mientras que las averías del sensor de temperatura suelen requerir el servicio técnico. Si el código vuelve a aparecer tras el reinicio, contacta con el servicio de la marca.",
    resetBrandsLabel: "Qué dice el manual, marca por marca:",
    resetGuideLink: "Guía completa para reiniciar la freidora de aire",
    resetGuideUrl: "/es/herramientas/reset-freidora-aire/",
    linkWontTurnOnUrl: "/es/herramientas/freidora-aire-no-enciende/",
    linkNotHeatingUrl: "/es/herramientas/freidora-aire-no-calienta/",
    linkFanUrl: "/es/herramientas/freidora-aire-ventilador-no-funciona/",
    brandSymptomsH2: "Problemas sin código en las freidoras {brand}",
    brandColProblem: "Problema",
    brandColSolution: "Causa y solución",
    brandsTitle: "Marcas Documentadas",
    introParagraph: "Selecciona marca y modelo para consultar los códigos de error documentados. El mismo código puede tener significados distintos según el fabricante.",
    usefulResourcesTitle: "Recursos Útiles",
    linkCleaning: "Cómo limpiar la freidora de aire",
    linkCleaningUrl: "/es/herramientas/limpiar-resistencia-freidora-aire/",
    linkConverter: "Conversor de tiempos y temperaturas",
    linkConverterUrl: "/es/convertidor",
    linkRecipes: "Recetas básicas para empezar",
    linkRecipesUrl: "/es/#ricettario",
    breadcrumbHome: "Inicio",
    breadcrumbTools: "Herramientas",
    breadcrumbCurrent: "Códigos de Error",
    faqs: [
      {
        question: "¿Qué puede significar un código E1, E2, E3 o E4?",
        answer: "Estos códigos indican a menudo anomalías en los sensores térmicos o fallos de funcionamiento. Se desaconseja el uso hasta que se resuelva el problema."
      },
      {
        question: "¿Por qué el mismo código puede cambiar de una marca a otra?",
        answer: "Porque cada fabricante utiliza componentes y software diferentes. Por ejemplo, E1 podría referirse a un sensor para una marca y a un ventilador para otra."
      },
      {
        question: "¿Cómo hacer un reinicio seguro?",
        answer: "Desenchufa la freidora de la toma eléctrica, espera a que se enfríe durante al menos 15-20 minutos, luego vuelve a conectarla y verifica si el error desaparece."
      },
      {
        question: "¿Cuándo contactar al servicio de asistencia?",
        answer: "Si el error persiste después del reinicio, si hay humo anormal, o si notas olores persistentes a componentes quemados."
      }
    ],
    brandFaqsTemplate: [
      {
        question: "¿Qué significa el código E1 en una freidora {brand}?",
        answer: "El código E1 en {brand} suele indicar un problema con el sensor de temperatura. Revisa tu manual específico y contacta al servicio técnico si persiste."
      },
      {
        question: "¿Cómo puedo reiniciar mi freidora de aire {brand}?",
        answer: "Para reiniciar tu freidora {brand}, desenchúfala de la toma de corriente durante al menos 15-20 minutos y vuelve a conectarla. Este reinicio soluciona muchos errores temporales."
      },
      {
        question: "¿Por qué mi freidora {brand} echa humo blanco?",
        answer: "El humo blanco suele deberse a alimentos muy grasos. Añade un par de cucharadas de agua en el fondo de la cesta de tu {brand} antes de cocinar para evitar que la grasa se queme."
      },
      {
        question: "¿Cuánto dura la garantía de las freidoras {brand}?",
        answer: "{brand} generalmente ofrece 2 años de garantía en sus electrodomésticos, pero te recomendamos comprobar tu recibo o el sitio web oficial para conocer las condiciones exactas."
      }
    ],
    modelFaqsTemplate: [
      {
        question: "¿Qué significan E1 o E2 en {brand} {model}?",
        answer: "El significado de E1 y E2 cambia según la marca y el modelo: para este modelo, consulta la explicación del manual en la tabla de códigos de arriba."
      },
      {
        question: "¿Cómo limpiar la resistencia de {brand} {model}?",
        answer: "Pon tu {brand} {model} boca abajo cuando esté fría y desenchufada. Usa una esponja suave con agua tibia y un poco de jabón para limpiar suavemente la resistencia."
      },
      {
        question: "¿Puedo usar papel de horno en {brand} {model}?",
        answer: "Sí, puedes usar papel de horno en {brand} {model}, pero nunca lo pongas vacío durante el precalentamiento. Pon siempre comida pesada encima para evitar que vuele hacia la resistencia."
      },
      {
        question: "¿Dónde encontrar el manual de {brand} {model}?",
        answer: "Puedes encontrar el manual original de {brand} {model} en el sitio web oficial del fabricante, o consultar las guías específicas en esta página para resolver problemas comunes."
      }
    ]
  },
  fr: {
    metaTitle: "Codes d’erreur friteuse à air : E1 à E4 et réinitialisation | Crispissimo",
    metaDescription: "Ce que signifient E1, E2, E3 et E4 sur une friteuse à air, marque par marque, et comment la réinitialiser : manuels Philips, Cosori, Ninja, De'Longhi, etc.",
    h1: "Codes d’erreur friteuse à air : signification et solutions",
    modelMetaTitle: "{brand} {model} : codes erreur friteuse à air | Crispissimo",
    modelMetaDescription: "Découvrez les codes d'erreur, problèmes courants, contrôles de sécurité et le manuel officiel de {brand} {model}.",
    modelH1: "Codes d'erreur de la friteuse à air {brand} {model}",
    brandMetaTitle: "Codes erreur friteuse {brand} : {codes} et solutions | Crispissimo",
    brandMetaTitleNoDigits: "Friteuse {brand} erreur {code} : signification et solutions | Crispissimo",
    brandMetaDescription: "Codes d'erreur de la friteuse à air {brand} : {codes}. Signification de chaque code, réinitialisation en toute sécurité et quand contacter le SAV.",
    brandH1: "Codes d'erreur des friteuses à air {brand} : signification et solutions",
    brandIntro: "Ce guide rassemble les principaux codes d'erreur documentés pour les friteuses à air {brand}. Les données proviennent de sources neutres : sélectionnez votre modèle pour diagnostiquer les problèmes et découvrir comment forcer un redémarrage en toute sécurité.",
    brandCodesH2: "Tableau des codes d'erreur {brand}",
    brandColCode: "Code",
    brandColMeaning: "Signification",
    brandColModels: "Modèles",
    brandColSeverity: "Gravité",
    brandCodeFaqQ: "Que signifie l'erreur {code} sur une friteuse à air {brand} ?",
    brandCodeFaqA: "{meaning} Le code {code} est documenté sur : {models}.",
    brandAndMore: "et autres",
    codeOnDisplayTitle: "Code affiché à l'écran :",
    brandSeeTable: "Pour les autres modèles, consultez le tableau.",
    jumpLabel: "Aller à :",
    codeSummaryH2: "Que signifient E1, E2, E3 et E4, marque par marque",
    codeSummaryH3: "Erreur {code} sur une friteuse à air : ce qu'elle signifie",
    codeSummaryIntro: "Un même code peut signifier des choses différentes selon la marque et le modèle. Trouvez la ligne de votre friteuse : chaque signification provient du manuel cité sur la page de la marque.",
    colBrand: "Marque",
    jumpReset: "Réinitialisation",
    resetH2: "Comment réinitialiser une friteuse à air",
    resetText: "Il n'existe pas de réinitialisation identique pour toutes les friteuses. De nombreux manuels indiquent d'éteindre l'appareil, de le débrancher puis de le rebrancher ; certains codes demandent d'attendre plus longtemps (sur les Philips avec E1, de 15 à 60 minutes à température ambiante selon la série), tandis que les pannes du capteur de température nécessitent généralement le SAV. Si le code réapparaît après le redémarrage, contactez le service client de la marque.",
    resetBrandsLabel: "Ce que dit le manuel, marque par marque :",
    resetGuideLink: "Guide complet pour réinitialiser une friteuse à air",
    resetGuideUrl: "/fr/outils/reset-friteuse-air/",
    linkWontTurnOnUrl: "/fr/outils/friteuse-air-ne-sallume-pas/",
    linkNotHeatingUrl: "/fr/outils/friteuse-air-ne-chauffe-pas/",
    linkFanUrl: "/fr/outils/friteuse-air-ventilateur-ne-marche-pas/",
    brandSymptomsH2: "Problèmes sans code sur les friteuses {brand}",
    brandColProblem: "Problème",
    brandColSolution: "Cause et solution",
    brandsTitle: "Marques Documentées",
    introParagraph: "Sélectionnez la marque et le modèle pour consulter les codes d'erreur documentés. Le même code peut avoir des significations différentes selon le fabricant.",
    usefulResourcesTitle: "Ressources Utiles",
    linkCleaning: "Comment nettoyer la friteuse à air",
    linkCleaningUrl: "/fr/outils/nettoyer-resistance-friteuse-air/",
    brandFaqsTemplate: [
      {
        question: "Que signifie le code E1 sur une friteuse à air {brand} ?",
        answer: "Sur les friteuses {brand}, le code E1 indique généralement un problème de sonde de température (circuit ouvert ou court-circuit). Consultez le manuel de votre modèle et contactez le SAV si l'erreur persiste."
      },
      {
        question: "Comment réinitialiser ma friteuse à air {brand} ?",
        answer: "Pour réinitialiser votre friteuse {brand}, débranchez-la de la prise pendant au moins 15 à 20 minutes, puis rebranchez-la. Cette réinitialisation corrige de nombreuses erreurs temporaires."
      },
      {
        question: "Pourquoi ma friteuse {brand} fait-elle de la fumée blanche ?",
        answer: "La fumée blanche vient souvent d'aliments très gras. Ajoutez deux cuillères à soupe d'eau au fond du panier de votre {brand} avant la cuisson pour éviter que la graisse ne brûle."
      },
      {
        question: "Quelle est la durée de la garantie des friteuses {brand} ?",
        answer: "{brand} offre généralement une garantie de 2 ans sur ses appareils, mais vérifiez votre ticket de caisse ou le site officiel pour les conditions exactes."
      }
    ],
    modelFaqsTemplate: [
      {
        question: "Que signifient E1 ou E2 sur la {brand} {model} ?",
        answer: "La signification de E1 et E2 varie selon la marque et le modèle : pour ce modèle, consultez l'explication du manuel dans le tableau des codes ci-dessus."
      },
      {
        question: "Comment nettoyer la résistance de la {brand} {model} ?",
        answer: "Retournez la {brand} {model} froide et débranchée. Nettoyez délicatement la résistance avec une éponge douce, de l'eau chaude et très peu de liquide vaisselle."
      },
      {
        question: "Puis-je utiliser du papier cuisson dans la {brand} {model} ?",
        answer: "Oui, vous pouvez utiliser du papier cuisson dans la {brand} {model}, mais ne le mettez jamais vide pendant le préchauffage. Placez toujours des aliments lourds dessus pour qu'il ne touche pas la résistance."
      },
      {
        question: "Où trouver le manuel de la {brand} {model} ?",
        answer: "Vous trouverez le manuel original de la {brand} {model} sur le site officiel du fabricant, ou consultez les indications propres à votre modèle sur cette page pour résoudre les problèmes courants."
      }
    ],
    linkConverter: "Convertisseur de temps et température",
    linkConverterUrl: "/fr/convertisseur",
    linkRecipes: "Recettes de base pour commencer",
    linkRecipesUrl: "/fr/#ricettario",
    breadcrumbHome: "Accueil",
    breadcrumbTools: "Outils",
    breadcrumbCurrent: "Codes d'Erreur",
    faqs: [
      {
        question: "Que peut signifier un code E1, E2, E3 ou E4 ?",
        answer: "Ces codes indiquent souvent des anomalies des capteurs thermiques ou des courts-circuits. L'utilisation est déconseillée jusqu'à ce que le problème soit résolu."
      },
      {
        question: "Pourquoi le même code peut-il changer d'une marque à l'autre ?",
        answer: "Parce que chaque fabricant utilise des composants et des logiciels différents. Par exemple, E1 pourrait indiquer un capteur pour une marque et un problème de ventilateur pour une autre."
      },
      {
        question: "Comment effectuer un redémarrage en toute sécurité ?",
        answer: "Débranchez la friteuse de la prise électrique, attendez au moins 15 à 20 minutes qu'elle refroidisse, puis rebranchez-la pour voir si l'erreur disparaît."
      },
      {
        question: "Quand contacter le service client ?",
        answer: "Si l'erreur persiste après un redémarrage, s'il y a de la fumée anormale, ou si vous remarquez des odeurs persistantes de composants brûlés."
      }
    ]
  }
};

export const modelMetaTemplate: Record<string, string> = {
  it: "Codici errore della friggitrice ad aria {model}: cosa significano, come fare un riavvio sicuro e quando rivolgersi all'assistenza.",
  en: "Error codes for the {model} air fryer: what they mean, how to restart it safely and when to contact support.",
  es: "Códigos de error de la freidora de aire {model}: qué significan, cómo reiniciarla con seguridad y cuándo llamar al servicio técnico.",
  fr: "Codes d'erreur de la friteuse à air {model} : signification, redémarrage en toute sécurité et quand contacter le SAV."
};
