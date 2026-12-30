export const problemGuidesI18n: Record<string, Record<string, any>> = {
  "it": {
    "reset": {
      "h1": "Come resettare la friggitrice ad aria in sicurezza",
      "title": "Reset friggitrice ad aria: procedura sicura e soluzioni",
      "meta": "Come resettare la friggitrice ad aria: stacca la spina per almeno 15 minuti e azzeri blocchi ed errori temporanei. Quando serve e cosa fare se torna.",
      "intro": "Questa guida offre un orientamento generale per il riavvio o il reset della friggitrice ad aria. Non rappresenta una guida alla riparazione: consulta sempre il manuale del tuo modello per indicazioni specifiche.",
      "stepsTitle": "Passaggi di diagnostica sicura",
      "steps": [
        "Verifiche esterne: Controlla che il cavo di alimentazione sia integro e che la presa a muro funzioni correttamente.",
        "Raffreddamento: Se l'apparecchio è caldo o in blocco di sicurezza, stacca la spina e lascialo raffreddare completamente.",
        "Reset elettrico: Molti falsi allarmi si risolvono staccando la spina per almeno 15 minuti prima di riavviare.",
        "Cosa NON fare: Non aprire la scocca e non tentare riparazioni elettriche fai-da-te."
      ],
      "supportTitle": "Quando contattare l'assistenza",
      "supportItems": [
        "Se noti segnali elettrici anomali, scintille o sbalzi di corrente.",
        "Se avverti un forte odore di bruciato (plastica o cavi) che non dipende dal cibo.",
        "Se il problema si ripresenta frequentemente dopo il reset.",
        "Se la friggitrice è ancora nel periodo di garanzia."
      ],
      "faqs": [
        {"q": "Posso resettare la friggitrice staccando la spina?", "a": "Sì, rimuovere fisicamente la spina dalla presa (hard reset) è il metodo più sicuro ed efficace per ripristinare la scheda madre."},
        {"q": "Quanto tempo devo aspettare prima di riaccenderla?", "a": "È consigliabile attendere almeno 15 minuti per scaricare i condensatori interni e far resettare i sensori."},
        {"q": "Il reset fa sparire i codici di errore?", "a": "Spesso sì, se l'errore era temporaneo (per esempio surriscaldamento o un sensore momentaneamente fuori scala). Se il codice ricompare dopo il reset, consulta la pagina dei codici errore del tuo modello o l'assistenza."},
        {"q": "Esiste un tasto di reset sulla friggitrice?", "a": "La maggior parte dei modelli non ha un tasto dedicato: il reset si fa staccando la spina. Alcuni modelli digitali permettono di tornare alle impostazioni predefinite con una combinazione di tasti indicata nel manuale."}
      ]
    },
    "smoke-smell": {
      "faqs": [
        {"q": "Perché la friggitrice ad aria fa fumo bianco?", "a": "Quasi sempre è grasso che cola sul fondo e brucia, per esempio con pancetta, salsicce o ali di pollo. Versa uno o due cucchiai d'acqua nel cassetto e togli i residui di unto dopo ogni cottura."},
        {"q": "La puzza di plastica al primo utilizzo è pericolosa?", "a": "Al primo avvio è normale: sono residui di produzione. Fai uno o due cicli a vuoto a 200°C per 10-15 minuti con cestello e cassetto puliti. Se l'odore resta dopo alcuni utilizzi, contatta l'assistenza."},
        {"q": "Cosa devo fare se esce fumo nero?", "a": "Stacca subito la spina e non riaccendere la friggitrice. Fumo nero o odore di cavi bruciati indicano un possibile guasto elettrico, non cibo bruciato: fai controllare l'apparecchio all'assistenza."},
        {"q": "Come evito che la carta forno voli contro la resistenza?", "a": "Non inserirla mai vuota durante il preriscaldamento: appoggiaci sempre sopra il cibo, oppure usa carta forata ritagliata della misura del cestello."}
      ],
      "title": "Fumo e puzza friggitrice ad aria: cause e soluzioni",
      "h1": "Fumo e puzza dalla friggitrice ad aria: cause e soluzioni",
      "meta": "Fumo bianco o puzza di plastica dalla friggitrice ad aria? Le cause più comuni (grasso sul fondo, primo utilizzo, residui) e come risolverle in sicurezza.",
      "intro": "Fumo bianco o puzza di plastica dalla friggitrice ad aria? Le cause più comuni (grasso sul fondo, primo utilizzo, residui) e come risolverle in sicurezza.",
      "quickNav": "Vai subito a:",
      "emergencyTitle": "🚨 Regola di Sicurezza Base",
      "emergency": "Se vedi FUMO NERO o senti odore di cavi elettrici bruciati, STACCA SUBITO LA SPINA. Non è grasso che brucia, è un guasto elettrico.",
      "causeLabel": "Causa",
      "solutionLabel": "Soluzione Rapida",
      "fsTitle": "3 Regole per evitare fumo e puzze:",
      "fsList": [
        "Pulisci sempre il grasso residuo sotto il cestello dopo ogni cottura.",
        "Aggiungi un cucchiaio d'acqua sul fondo quando cuoci cibi molto grassi (come pancetta o salsicce).",
        "Esegui un ciclo a vuoto con limone o aceto se la friggitrice è nuova per eliminare l'odore di plastica."
      ],
      "items": [
        { "id": "fumo-bianco", "emoji": "💨", "name": "Fumo Bianco dal retro", "cause": "Cibo troppo grasso (es. salsicce, pancetta) o residui di unto sul fondo del cestello.", "solution": "Aggiungi 2 cucchiai d'acqua sul fondo del cestello (sotto la griglia) prima di cuocere cibi grassi. L'acqua impedisce al grasso colato di bruciare e fumare." },
        { "id": "puzza-plastica", "emoji": "👃", "name": "Puzza di Plastica", "cause": "Residui di fabbricazione sui rivestimenti interni. È normale al primo avvio.", "solution": "Fai un ciclo a vuoto a 200°C per 15-20 minuti mettendo nel cestello mezzo limone o una ciotolina con acqua e aceto. Pulisci tutto a freddo." },
        { "id": "cibo-bruciato", "emoji": "🔥", "name": "Bruciato fuori, crudo dentro", "cause": "Temperatura troppo alta o cestello troppo pieno. L'aria non circola.", "solution": "Abbassa la temperatura di 20°C rispetto alla ricetta del forno e cuoci più a lungo. Non riempire mai il cestello oltre i 3/4." },
        { "id": "cibo-vola", "emoji": "🌪️", "name": "Cibo o carta che vola", "cause": "Alimenti troppo leggeri (es. formaggio, spinaci, carta forno vuota) aspirati dalla ventola.", "solution": "Usa degli stuzzicadenti (ben incastrati) per fissare i cibi. NON mettere mai la carta forno senza cibo pesante sopra, o finirà sulla resistenza." }
      ]
    },
    "wont-turn-on": {
      "h1": "La friggitrice ad aria non si accende: cosa controllare e quando contattare l'assistenza",
      "title": "Friggitrice ad aria non si accende: cause e cosa fare",
      "meta": "Controlla cosa fare se la tua friggitrice ad aria non si accende, come verificare l'alimentazione in sicurezza e quando chiamare il tecnico.",
      "intro": "Una friggitrice che non si avvia può avere un semplice problema di alimentazione o un guasto hardware. Questa guida ti orienta nelle verifiche esterne sicure, senza suggerire procedure di smontaggio.",
      "stepsTitle": "Passaggi di diagnostica sicura",
      "steps": [
        "Verifiche esterne: Testa la presa di corrente con un altro elettrodomestico. Verifica che il cestello sia chiuso perfettamente, poiché un micro-interruttore di sicurezza impedisce l'avvio se aperto.",
        "Reset elettrico: Esegui un reset staccando la spina per 15 minuti e ricollegandola.",
        "Cosa NON fare: Non forzare l'apertura della base, non tagliare o sostituire il cavo di alimentazione da solo e non bypassare i sistemi di sicurezza del cestello."
      ],
      "supportTitle": "Quando contattare l'assistenza",
      "supportItems": [
        "Se l'apparecchio rimane completamente spento anche su prese funzionanti.",
        "Se si sentono rumori anomali (ronzii elettrici) senza accensione del display.",
        "Se il cavo o la spina presentano segni di bruciatura o fusione.",
        "Se l'apparecchio è coperto da garanzia."
      ],
      "faqs": [
        {"q": "Devo contattare l'assistenza se il problema persiste?", "a": "Assolutamente sì. Se i controlli base (presa e cestello) non risolvono il problema, si tratta probabilmente di un guasto alla scheda o al fusibile termico che richiede un intervento tecnico."},
        {"q": "La friggitrice può non accendersi se il cassetto non è inserito bene?", "a": "Sì: molti modelli hanno un micro-interruttore di sicurezza e non partono se il cassetto non è inserito fino in fondo. Estrailo e reinseriscilo finché senti lo scatto."},
        {"q": "Può essere scattata la protezione termica?", "a": "Sì, dopo un uso prolungato o con le prese d'aria ostruite la protezione può bloccare l'apparecchio. Stacca la spina, lasciala raffreddare per circa 30 minuti e libera le aperture di ventilazione."}
      ]
    },
    "not-heating": {
      "h1": "La friggitrice ad aria non scalda: cause e verifiche di base",
      "title": "Friggitrice ad aria non scalda: controlli e soluzioni",
      "meta": "La friggitrice ad aria si accende ma non scalda? Cestello non agganciato, protezione termica o resistenza guasta: controlli sicuri e quando chiamare il tecnico.",
      "intro": "Se l'apparecchio si accende ma l'aria rimane fredda, il problema riguarda quasi sempre la resistenza o il termostato. Questa guida elenca controlli sicuri e spiega quando fermarsi.",
      "stepsTitle": "Passaggi di diagnostica sicura",
      "steps": [
        "Verifiche esterne: Avvia un programma base assicurandoti di aver impostato una temperatura elevata (es. 200°C) e non una modalità 'Keep Warm' o 'Scongelamento'.",
        "Raffreddamento e reset: Lascia raffreddare l'apparecchio, stacca la spina per 15 minuti e riprova con il cestello ben inserito.",
        "Cosa NON fare: Non smontare le viti interne per accedere alla resistenza e non toccarla mai a mani nude o ad apparecchio collegato."
      ],
      "supportTitle": "Quando contattare l'assistenza",
      "supportItems": [
        "Se la resistenza non si arroventa minimamente dopo 5 minuti di programma a 200°C.",
        "Se l'apparecchio emette aria fredda in ogni programma.",
        "Se sul display compare un codice di errore fisso.",
        "Se la macchina è in garanzia."
      ],
      "faqs": [
        {"q": "Perché la ventola gira ma la friggitrice non scalda?", "a": "Può essere intervenuta una protezione termica oppure essersi guastati la resistenza o il termostato. Stacca la spina per 15 minuti e riprova; se continua a non scaldare, non smontarla e rivolgiti all'assistenza."},
        {"q": "Il cibo cuoce lentamente: è un guasto?", "a": "Non sempre. Cestello troppo pieno, cibo surgelato in blocchi o mancato preriscaldamento allungano molto i tempi. Cuoci in un solo strato e scuoti a metà cottura prima di pensare a un guasto."},
        {"q": "Ogni quanto devo pulire la resistenza?", "a": "Controllala ogni poche settimane e puliscila quando vedi depositi di grasso: lo sporco sulla resistenza riduce il calore e può causare fumo. Fallo sempre a friggitrice fredda e scollegata."}
      ]
    },
    "fan-not-working": {
      "h1": "La ventola della friggitrice ad aria non gira: cause e verifiche",
      "title": "Ventola friggitrice ad aria non gira: cause e soluzioni",
      "meta": "Scopri perché la ventola della friggitrice ad aria può bloccarsi, le verifiche sicure che puoi fare e quando affidarti a un tecnico.",
      "intro": "La ventola è cruciale per la circolazione del calore. Se non gira, l'apparecchio si surriscalda rapidamente. Questa pagina ti guida nel riconoscere il problema in sicurezza.",
      "stepsTitle": "Passaggi di diagnostica sicura",
      "steps": [
        "Verifiche esterne: Accendi la friggitrice e ascolta attentamente: dovresti sentire il rumore fluido del motore. Se senti un ronzio forzato, spegni subito.",
        "Ispezione visiva: A freddo e con spina staccata, controlla se ci sono residui solidi di cibo che bloccano fisicamente le pale.",
        "Cosa NON fare: Non inserire cacciaviti, coltelli o le dita tra le pale della ventola e non usarla senza la ventola funzionante (rischio di fusione)."
      ],
      "supportTitle": "Quando contattare l'assistenza",
      "supportItems": [
        "Se il motore non emette alcun suono o ronza senza girare.",
        "Se l'apparecchio va in blocco di surriscaldamento (mostrando spesso un codice di errore come E1, E2 o E3).",
        "Se noti scintille vicino al motore della ventola.",
        "Se hai acquistato l'apparecchio da meno di due anni (garanzia)."
      ],
      "faqs": [
        {"q": "È normale che la ventola giri ancora dopo lo spegnimento?", "a": "Sì, in molti modelli la ventola resta accesa per qualche secondo o minuto per raffreddare la resistenza. Lascia che si fermi da sola prima di staccare la spina."},
        {"q": "La ventola fa un rumore strano: cosa controllo?", "a": "A friggitrice fredda e scollegata, verifica che nessun pezzo di carta forno o di cibo sia finito vicino alla ventola o alla resistenza. Se il rumore continua, smetti di usarla e contatta l'assistenza."},
        {"q": "Posso usare la friggitrice se la ventola non gira?", "a": "No. Senza ventola il calore non circola e la resistenza può surriscaldarsi: stacca la spina e fai controllare l'apparecchio."}
      ]
    }
  },
  "en": {
    "reset": {
      "h1": "How to Reset Your Air Fryer Safely",
      "title": "Air Fryer Reset: Safe Procedure and Solutions",
      "meta": "How to reset an air fryer: unplug it for at least 15 minutes to clear locks and temporary error codes. When it helps and what to do if the problem comes back.",
      "intro": "This guide provides general guidance on safely restarting or resetting your air fryer. It is not a repair manual: always consult your model's manual for specific instructions.",
      "stepsTitle": "Safe Troubleshooting Steps",
      "steps": [
        "External Checks: Ensure the power cord is intact and the wall outlet works correctly by testing it with another device.",
        "Cooling Down: If the appliance is hot or in a safety lockout, unplug it and let it cool down completely.",
        "Basic Electrical Reset: Unplug the air fryer for at least 15 minutes to discharge the internal capacitors before turning it back on.",
        "What NOT to do: Do not disassemble the appliance, do not force buttons, and do not attempt DIY electrical repairs."
      ],
      "supportTitle": "When to Contact Support",
      "supportItems": [
        "If you notice electrical sparks or power surges.",
        "If there is a persistent smell of electrical burning.",
        "If the problem systematically occurs again after a reset.",
        "If the device is still under warranty."
      ],
      "faqs": [
        {"q": "Can I reset the air fryer just by unplugging it?", "a": "Yes, physically removing the plug from the outlet (hard reset) is the safest and most effective way to reset the internal board."},
        {"q": "How long should I wait before turning it back on?", "a": "It is recommended to wait at least 15 minutes to allow the motherboard to discharge residual voltage."},
        {"q": "Does a reset clear error codes?", "a": "Often yes, if the error was temporary (for example overheating or a sensor briefly out of range). If the code comes back after the reset, check the error code page for your model or contact support."},
        {"q": "Is there a reset button on the air fryer?", "a": "Most models have no dedicated button: you reset them by unplugging. Some digital models can restore default settings with a key combination described in the manual."}
      ]
    },
    "smoke-smell": {
      "faqs": [
        {"q": "Why is my air fryer producing white smoke?", "a": "Almost always it is fat dripping to the bottom and burning, for example with bacon, sausages or chicken wings. Pour one or two tablespoons of water into the drawer and remove grease after every use."},
        {"q": "Is the plastic smell on first use dangerous?", "a": "It is normal on first use: it comes from manufacturing residues. Run one or two empty cycles at 400°F for 10-15 minutes with a clean basket and drawer. If the smell persists after several uses, contact support."},
        {"q": "What should I do if black smoke comes out?", "a": "Unplug it immediately and do not switch it back on. Black smoke or a smell of burning wires points to a possible electrical fault, not burnt food: have the appliance checked by support."},
        {"q": "How do I stop parchment paper flying into the heating element?", "a": "Never put it in empty while preheating: always place food on top of it, or use perforated paper cut to the size of the basket."}
      ],
      "title": "Air Fryer Smoke and Smell: Causes and Solutions",
      "h1": "Air Fryer Smoke and Bad Smells: Causes and Fixes",
      "meta": "White smoke or a plastic smell from your air fryer? The most common causes (grease in the drawer, first use, food residue) and how to fix them safely.",
      "intro": "White smoke or a plastic smell from your air fryer? The most common causes (grease in the drawer, first use, food residue) and how to fix them safely.",
      "quickNav": "Jump to:",
      "emergencyTitle": "🚨 Basic Safety Rule",
      "emergency": "If you see BLACK SMOKE or smell burning wires, UNPLUG IT IMMEDIATELY. That's not burning grease; it's an electrical fault.",
      "causeLabel": "Cause",
      "solutionLabel": "Quick Fix",
      "fsTitle": "3 Rules to avoid smoke and smells:",
      "fsList": [
        "Always clean residual grease from under the basket after every use.",
        "Add a tablespoon of water to the bottom when cooking very fatty foods (like bacon or sausages).",
        "Run an empty cycle with lemon or vinegar if the air fryer is new to eliminate the plastic smell."
      ],
      "items": [
        { "id": "white-smoke", "emoji": "💨", "name": "White Smoke", "cause": "Food is too greasy (e.g., sausages, bacon) or there is grease residue at the bottom.", "solution": "Add 2 tablespoons of water to the bottom of the basket (under the grate) before cooking fatty foods. The water prevents dripped fat from smoking." },
        { "id": "plastic-smell", "emoji": "👃", "name": "Plastic Smell", "cause": "Manufacturing residues on the internal coatings. Completely normal on the first run.", "solution": "Run an empty cycle at 400°F (200°C) for 15-20 minutes with half a lemon or a small bowl of water and vinegar. Wipe down when cool." },
        { "id": "burnt-food", "emoji": "🔥", "name": "Burnt outside, raw inside", "cause": "Temperature too high or basket overcrowded. Air cannot circulate.", "solution": "Lower the temperature by 25°F compared to the oven recipe and cook longer. Never fill the basket more than 3/4 full." },
        { "id": "flying-food", "emoji": "🌪️", "name": "Food or paper flying", "cause": "Lightweight items (e.g., cheese slices, empty parchment paper) sucked up by the fan.", "solution": "Use toothpicks (firmly secured) to weigh down light foods. NEVER put parchment paper in without heavy food on top." }
      ]
    },
    "wont-turn-on": {
      "h1": "Air Fryer Won't Turn On: What to Check and When to Contact Support",
      "title": "Air Fryer Won't Turn On: Causes and Safe Steps",
      "meta": "Air fryer won't turn on? Check the outlet, the cord and the drawer latch, then the internal fuse: safe steps to follow and when to call a technician.",
      "intro": "An air fryer that won't start might have a simple power issue or a hardware failure. This guide orients you through safe external checks without suggesting disassembly.",
      "stepsTitle": "Safe Troubleshooting Steps",
      "steps": [
        "External Checks: Test the wall outlet with another appliance. Ensure the basket is closed perfectly, as a safety micro-switch prevents starting if open.",
        "Electrical Reset: Perform a reset by unplugging for 15 minutes and reconnecting.",
        "What NOT to do: Do not force the base open, do not cut or replace the power cord yourself, and do not bypass the basket safety systems."
      ],
      "supportTitle": "When to Contact Support",
      "supportItems": [
        "If the appliance remains completely dead even on working outlets.",
        "If you hear abnormal noises (electrical buzzing) but the display won't turn on.",
        "If the cord or plug shows signs of burning or melting.",
        "If the appliance is covered by warranty."
      ],
      "faqs": [
        {"q": "Should I contact support if the problem persists?", "a": "Absolutely yes. If basic checks (outlet and basket) don't solve the issue, it is likely a board or thermal fuse failure requiring technical service."},
        {"q": "Can the air fryer fail to start if the drawer is not inserted properly?", "a": "Yes: many models have a safety micro-switch and will not start unless the drawer is pushed all the way in. Take it out and reinsert it until it clicks."},
        {"q": "Could the thermal protection have tripped?", "a": "Yes, after long use or with blocked air vents the protection can shut the appliance down. Unplug it, let it cool for about 30 minutes and clear the ventilation openings."}
      ]
    },
    "not-heating": {
      "h1": "Air Fryer Not Heating: Causes and Basic Checks",
      "title": "Air Fryer Not Heating: What to Check and Solutions",
      "meta": "Air fryer turns on but won't heat? Basket not locked, overheat protection or a faulty heating element: the safe checks to do and when to call support.",
      "intro": "If the appliance turns on but the air remains cold, the problem almost always involves the heating element or thermostat. This guide lists safe checks and explains when to stop.",
      "stepsTitle": "Safe Troubleshooting Steps",
      "steps": [
        "External Checks: Start a basic program making sure you set a high temperature (e.g. 200°C) and not a 'Keep Warm' or 'Defrost' mode.",
        "Cooling and Reset: Let the appliance cool, unplug for 15 minutes, and try again with the basket firmly inserted.",
        "What NOT to do: Do not remove internal screws to access the heating element and never touch it bare-handed or when plugged in."
      ],
      "supportTitle": "When to Contact Support",
      "supportItems": [
        "If the heating element does not glow or warm up at all after 5 minutes at 200°C.",
        "If the appliance blows cold air on every program.",
        "If a fixed error code appears on the display.",
        "If the machine is under warranty."
      ],
      "faqs": [
        {"q": "Why does the fan spin but the air fryer does not heat?", "a": "A thermal cut-out may have tripped, or the heating element or thermostat may be faulty. Unplug it for 15 minutes and try again; if it still does not heat, do not open it and contact support."},
        {"q": "Food cooks slowly: is it a fault?", "a": "Not always. An overfilled basket, frozen food stuck together or skipping preheating can make cooking much slower. Cook in a single layer and shake halfway before suspecting a fault."},
        {"q": "How often should I clean the heating element?", "a": "Check it every few weeks and clean it when you see grease deposits: dirt on the element reduces heat and can cause smoke. Always do it with the air fryer cold and unplugged."}
      ]
    },
    "fan-not-working": {
      "h1": "Air Fryer Fan Not Working: Causes and Checks",
      "title": "Air Fryer Fan Not Working: Causes and Solutions",
      "meta": "Air fryer fan not spinning or noisy? Find out why it gets stuck (grease, paper, overheating), the safe checks you can do and when to call a technician.",
      "intro": "The fan is crucial for heat circulation. If it doesn't spin, the appliance overheats rapidly. This page guides you in recognizing the problem safely.",
      "stepsTitle": "Safe Troubleshooting Steps",
      "steps": [
        "External Checks: Turn on the fryer and listen carefully: you should hear the fluid noise of the motor. If you hear a forced buzzing, turn it off immediately.",
        "Visual Inspection: When cold and unplugged, check if there are solid food residues physically blocking the blades.",
        "What NOT to do: Do not insert screwdrivers, knives, or fingers between the fan blades and do not use it without a working fan (melting risk)."
      ],
      "supportTitle": "When to Contact Support",
      "supportItems": [
        "If the motor makes no sound or buzzes without spinning.",
        "If the appliance enters an overheating lockout (often showing an error code like E1, E2, or E3).",
        "If you notice sparks near the fan motor.",
        "If you purchased the appliance less than two years ago (warranty)."
      ],
      "faqs": [
        {"q": "Is it normal for the fan to keep running after switching off?", "a": "Yes, on many models the fan keeps running for a few seconds or minutes to cool the heating element. Let it stop on its own before unplugging."},
        {"q": "The fan makes a strange noise: what should I check?", "a": "With the air fryer cold and unplugged, check that no parchment paper or food has ended up near the fan or heating element. If the noise continues, stop using it and contact support."},
        {"q": "Can I use the air fryer if the fan does not spin?", "a": "No. Without the fan the heat does not circulate and the heating element can overheat: unplug it and have the appliance checked."}
      ]
    }
  },
  "es": {
    "reset": {
      "h1": "Cómo reiniciar la freidora de aire de forma segura",
      "title": "Reinicio freidora de aire: procedimiento seguro y guía",
      "meta": "Cómo reiniciar la freidora de aire: desenchúfala al menos 15 minutos para borrar bloqueos y errores temporales. Cuándo sirve y qué hacer si el problema vuelve.",
      "intro": "Esta guía ofrece orientación general sobre cómo reiniciar tu freidora de aire de forma segura. No es un manual de reparación: consulta siempre el manual de tu modelo para instrucciones específicas.",
      "stepsTitle": "Pasos de diagnóstico seguro",
      "steps": [
        "Comprobaciones externas: Asegúrate de que el cable esté intacto y que la toma de corriente funcione probándola con otro dispositivo.",
        "Enfriamiento: Si el aparato está caliente o en bloqueo de seguridad, desenchúfalo y déjalo enfriar completamente.",
        "Reinicio eléctrico básico: Desenchufa la freidora durante al menos 15 minutos para descargar los condensadores antes de volver a encenderla.",
        "Qué NO hacer: No desmontes el aparato, no fuerces los botones y no intentes reparaciones eléctricas caseras."
      ],
      "supportTitle": "Cuándo contactar al servicio",
      "supportItems": [
        "Si notas chispas eléctricas o subidas de tensión.",
        "Si hay un olor persistente a quemado eléctrico.",
        "Si el problema vuelve a ocurrir sistemáticamente después de un reinicio.",
        "Si el dispositivo todavía está en garantía."
      ],
      "faqs": [
        {"q": "¿Puedo reiniciar la freidora simplemente desenchufándola?", "a": "Sí, quitar físicamente el enchufe (hard reset) es la forma más segura y efectiva de reiniciar la placa interna."},
        {"q": "¿Cuánto tiempo debo esperar antes de volver a encenderla?", "a": "Se recomienda esperar al menos 15 minutos para permitir que la placa base descargue la tensión residual."},
        {"q": "¿El reinicio borra los códigos de error?", "a": "A menudo sí, si el error era temporal (por ejemplo sobrecalentamiento o un sensor momentáneamente fuera de rango). Si el código vuelve a aparecer, consulta la página de códigos de error de tu modelo o el servicio técnico."},
        {"q": "¿Hay un botón de reinicio en la freidora?", "a": "La mayoría de modelos no tiene un botón específico: se reinician desenchufándolos. Algunos modelos digitales permiten volver a los ajustes de fábrica con una combinación de teclas indicada en el manual."}
      ]
    },
    "smoke-smell": {
      "faqs": [
        {"q": "¿Por qué la freidora de aire echa humo blanco?", "a": "Casi siempre es grasa que gotea al fondo y se quema, por ejemplo con beicon, salchichas o alitas de pollo. Echa una o dos cucharadas de agua en el cajón y retira la grasa después de cada uso."},
        {"q": "¿Es peligroso el olor a plástico del primer uso?", "a": "En el primer uso es normal: son restos de fabricación. Haz uno o dos ciclos en vacío a 200 °C durante 10-15 minutos con la cesta y el cajón limpios. Si el olor sigue tras varios usos, contacta con el servicio técnico."},
        {"q": "¿Qué hago si sale humo negro?", "a": "Desenchúfala de inmediato y no vuelvas a encenderla. El humo negro o el olor a cables quemados indican una posible avería eléctrica, no comida quemada: haz revisar el aparato por el servicio técnico."},
        {"q": "¿Cómo evito que el papel de horno vuele hacia la resistencia?", "a": "No lo pongas nunca vacío durante el precalentamiento: coloca siempre la comida encima, o usa papel perforado recortado a la medida de la cesta."}
      ],
      "title": "Freidora de aire humo y olor: causas y soluciones",
      "h1": "Humo y mal olor en la freidora de aire: causas y soluciones",
      "meta": "¿Humo blanco u olor a plástico en la freidora de aire? Causas comunes (grasa en el fondo, primer uso, restos de comida) y cómo solucionarlas con seguridad.",
      "intro": "¿Humo blanco u olor a plástico en la freidora de aire? Causas comunes (grasa en el fondo, primer uso, restos de comida) y cómo solucionarlas con seguridad.",
      "quickNav": "Ir a:",
      "emergencyTitle": "🚨 Regla Básica de Seguridad",
      "emergency": "Si ves HUMO NEGRO o hueles a cables quemados, DESENCHÚFALA INMEDIATAMENTE. No es grasa quemada, es un fallo eléctrico.",
      "causeLabel": "Causa",
      "solutionLabel": "Solución Rápida",
      "fsTitle": "3 Reglas para evitar humo y olores:",
      "fsList": [
        "Limpia siempre la grasa residual debajo de la cesta después de cada uso.",
        "Añade una cucharada de agua en el fondo al cocinar alimentos muy grasos (como tocino o salchichas).",
        "Realiza un ciclo en vacío con limón o vinagre si la freidora es nueva para eliminar el olor a plástico."
      ],
      "items": [
        { "id": "humo-blanco", "emoji": "💨", "name": "Humo Blanco", "cause": "Comida muy grasa (ej. salchichas, bacon) o restos de aceite en el fondo.", "solution": "Añade 2 cucharadas de agua en el fondo de la cesta (bajo la rejilla) antes de cocinar. El agua evita que la grasa goteada humee." },
        { "id": "olor-plastico", "emoji": "👃", "name": "Olor a Plástico", "cause": "Residuos de fabricación en los revestimientos. Es normal al principio.", "solution": "Haz un ciclo en vacío a 200°C durante 15-20 min con medio limón o un bol con agua y vinagre. Limpia cuando se enfríe." },
        { "id": "comida-quemada", "emoji": "🔥", "name": "Quemado fuera, crudo dentro", "cause": "Temperatura muy alta o cesta demasiado llena. El aire no circula.", "solution": "Baja la temperatura 20°C respecto a la receta de horno y cocina más tiempo. No llenes la cesta más de 3/4." },
        { "id": "comida-vuela", "emoji": "🌪️", "name": "Comida o papel volando", "cause": "Alimentos ligeros (ej. queso, espinacas, papel vacío) absorbidos por el ventilador.", "solution": "Usa palillos (bien clavados) para fijar alimentos. NUNCA pongas papel de horno sin comida pesada encima." }
      ]
    },
    "wont-turn-on": {
      "h1": "Freidora de aire no enciende: qué comprobar y cuándo contactar al servicio",
      "title": "Freidora de aire no enciende: causas y pasos seguros",
      "meta": "Consulta qué puede ocurrir si tu freidora de aire no enciende, cómo comprobar la alimentación de forma segura y cuándo contactar al servicio técnico.",
      "intro": "Una freidora que no arranca puede tener un simple problema de energía o un fallo de hardware. Esta guía te orienta en comprobaciones externas seguras sin sugerir desmontajes.",
      "stepsTitle": "Pasos de diagnóstico seguro",
      "steps": [
        "Comprobaciones externas: Prueba el enchufe con otro electrodoméstico. Asegúrate de que la cesta esté perfectamente cerrada, ya que un microinterruptor de seguridad impide el encendido si está abierta.",
        "Reinicio eléctrico: Realiza un reinicio desenchufando durante 15 minutos y volviendo a conectar.",
        "Qué NO hacer: No fuerces la apertura de la base, no cortes ni cambies el cable tú mismo y no evadas los sistemas de seguridad de la cesta."
      ],
      "supportTitle": "Cuándo contactar al servicio",
      "supportItems": [
        "Si el aparato sigue completamente apagado incluso en enchufes que funcionan.",
        "Si se escuchan ruidos extraños (zumbidos) pero la pantalla no se enciende.",
        "Si el cable o el enchufe muestran signos de quemaduras o fusión.",
        "Si el aparato está cubierto por la garantía."
      ],
      "faqs": [
        {"q": "¿Debo contactar al servicio técnico si el problema persiste?", "a": "Absolutamente sí. Si las comprobaciones básicas (enchufe y cesta) no resuelven el problema, es probable que se trate de un fallo en la placa o el fusible térmico."},
        {"q": "¿Puede no encenderse si el cajón no está bien colocado?", "a": "Sí: muchos modelos tienen un microinterruptor de seguridad y no arrancan si el cajón no está metido hasta el fondo. Sácalo y vuelve a colocarlo hasta oír el clic."},
        {"q": "¿Puede haber saltado la protección térmica?", "a": "Sí, tras un uso prolongado o con las rejillas de ventilación tapadas la protección puede bloquear el aparato. Desenchúfala, déjala enfriar unos 30 minutos y despeja las aberturas de ventilación."}
      ]
    },
    "not-heating": {
      "h1": "Freidora de aire no calienta: causas y comprobaciones básicas",
      "title": "Freidora de aire no calienta: controles y soluciones",
      "meta": "Descubre por qué la freidora de aire se enciende pero no calienta, los controles seguros que debes hacer y cuándo pedir reparación.",
      "intro": "Si el aparato se enciende pero el aire sigue frío, el problema casi siempre involucra la resistencia o el termostato. Esta guía enumera comprobaciones seguras y explica cuándo detenerse.",
      "stepsTitle": "Pasos de diagnóstico seguro",
      "steps": [
        "Comprobaciones externas: Inicia un programa básico asegurándote de establecer una temperatura alta (ej. 200°C) y no un modo de 'Mantener Caliente' o 'Descongelar'.",
        "Enfriamiento y reinicio: Deja enfriar el aparato, desenchufa durante 15 minutos e intenta de nuevo con la cesta bien insertada.",
        "Qué NO hacer: No quites tornillos internos para acceder a la resistencia y nunca la toques con las manos desnudas o enchufada."
      ],
      "supportTitle": "Cuándo contactar al servicio",
      "supportItems": [
        "Si la resistencia no se enrojece ni calienta en absoluto después de 5 minutos a 200°C.",
        "Si el aparato expulsa aire frío en todos los programas.",
        "Si aparece un código de error fijo en la pantalla.",
        "Si la máquina está en garantía."
      ],
      "faqs": [
        {"q": "¿Por qué el ventilador gira pero la freidora no calienta?", "a": "Puede haber saltado una protección térmica o haberse averiado la resistencia o el termostato. Desenchúfala 15 minutos y vuelve a probar; si sigue sin calentar, no la desmontes y contacta con el servicio técnico."},
        {"q": "La comida se cocina despacio: ¿es una avería?", "a": "No siempre. Una cesta demasiado llena, congelados pegados en bloque o no precalentar alargan mucho los tiempos. Cocina en una sola capa y agita a mitad de cocción antes de pensar en una avería."},
        {"q": "¿Cada cuánto debo limpiar la resistencia?", "a": "Revísala cada pocas semanas y límpiala cuando veas grasa acumulada: la suciedad en la resistencia reduce el calor y puede provocar humo. Hazlo siempre con la freidora fría y desenchufada."}
      ]
    },
    "fan-not-working": {
      "h1": "Ventilador de freidora de aire no funciona: causas y comprobaciones",
      "title": "Ventilador freidora de aire no funciona: qué hacer",
      "meta": "Descubre por qué el ventilador de la freidora de aire puede bloquearse, las comprobaciones seguras que puedes hacer y cuándo acudir a un técnico.",
      "intro": "El ventilador es crucial para la circulación del calor. Si no gira, el aparato se sobrecalienta rápidamente. Esta página te guía para reconocer el problema de forma segura.",
      "stepsTitle": "Pasos de diagnóstico seguro",
      "steps": [
        "Comprobaciones externas: Enciende la freidora y escucha atentamente: deberías oír el ruido fluido del motor. Si escuchas un zumbido forzado, apágala inmediatamente.",
        "Inspección visual: En frío y desenchufada, comprueba si hay restos sólidos de comida bloqueando físicamente las aspas.",
        "Qué NO hacer: No introduzcas destornilladores, cuchillos ni dedos entre las aspas del ventilador y no la uses sin el ventilador funcionando."
      ],
      "supportTitle": "Cuándo contactar al servicio",
      "supportItems": [
        "Si el motor no hace ningún sonido o zumba sin girar.",
        "Si el aparato entra en bloqueo por sobrecalentamiento (mostrando a menudo códigos E1, E2 o E3).",
        "Si notas chispas cerca del motor del ventilador.",
        "Si compraste el aparato hace menos de dos años (garantía)."
      ],
      "faqs": [
        {"q": "¿Es normal que el ventilador siga girando después de apagarla?", "a": "Sí, en muchos modelos el ventilador sigue unos segundos o minutos para enfriar la resistencia. Deja que se detenga solo antes de desenchufarla."},
        {"q": "El ventilador hace un ruido extraño: ¿qué reviso?", "a": "Con la freidora fría y desenchufada, comprueba que ningún trozo de papel de horno o de comida haya quedado cerca del ventilador o de la resistencia. Si el ruido continúa, deja de usarla y contacta con el servicio técnico."},
        {"q": "¿Puedo usar la freidora si el ventilador no gira?", "a": "No. Sin ventilador el calor no circula y la resistencia puede sobrecalentarse: desenchúfala y haz revisar el aparato."}
      ]
    }
  },
  "fr": {
    "reset": {
      "h1": "Comment réinitialiser la friteuse à air en toute sécurité",
      "title": "Réinitialisation friteuse à air : procédure sûre",
      "meta": "Réinitialiser une friteuse à air : débranchez-la 15 minutes pour effacer blocages et erreurs temporaires. Quand le faire et que faire si le problème revient.",
      "intro": "Ce guide fournit des orientations générales pour redémarrer ou réinitialiser votre friteuse à air en toute sécurité. Ce n'est pas un manuel de réparation : consultez toujours le manuel de votre modèle.",
      "stepsTitle": "Étapes de diagnostic en sécurité",
      "steps": [
        "Vérifications externes : Assurez-vous que le cordon d'alimentation est intact et que la prise fonctionne en la testant avec un autre appareil.",
        "Refroidissement : Si l'appareil est chaud ou bloqué par sécurité, débranchez-le et laissez-le refroidir complètement.",
        "Réinitialisation électrique de base : Débranchez la friteuse pendant au moins 15 minutes pour décharger les condensateurs avant de la rallumer.",
        "Ce qu'il NE faut PAS faire : Ne démontez pas l'appareil, ne forcez pas les boutons et ne tentez pas de réparations électriques vous-même."
      ],
      "supportTitle": "Quand contacter l'assistance",
      "supportItems": [
        "Si vous remarquez des étincelles électriques ou des surtensions.",
        "S'il y a une odeur persistante de brûlé électrique.",
        "Si le problème se reproduit systématiquement après une réinitialisation.",
        "Si l'appareil est encore sous garantie."
      ],
      "faqs": [
        {"q": "Puis-je réinitialiser la friteuse simplement en la débranchant ?", "a": "Oui, retirer physiquement la fiche de la prise (hard reset) est le moyen le plus sûr de réinitialiser la carte interne."},
        {"q": "Combien de temps dois-je attendre avant de la rallumer ?", "a": "Il est recommandé d'attendre au moins 15 minutes pour permettre à la carte mère de décharger la tension résiduelle."},
        {"q": "La réinitialisation efface-t-elle les codes d'erreur ?", "a": "Souvent oui, si l'erreur était temporaire (par exemple une surchauffe ou un capteur momentanément hors plage). Si le code revient après la réinitialisation, consultez la page des codes d'erreur de votre modèle ou le SAV."},
        {"q": "Y a-t-il un bouton de réinitialisation sur la friteuse ?", "a": "La plupart des modèles n'ont pas de bouton dédié : on les réinitialise en les débranchant. Certains modèles numériques permettent de revenir aux réglages d'usine avec une combinaison de touches indiquée dans le manuel."}
      ]
    },
    "smoke-smell": {
      "faqs": [
        {"q": "Pourquoi ma friteuse à air fait-elle de la fumée blanche ?", "a": "Presque toujours, c'est de la graisse qui coule au fond et brûle, par exemple avec du lard, des saucisses ou des ailes de poulet. Versez une ou deux cuillères à soupe d'eau dans le tiroir et retirez la graisse après chaque cuisson."},
        {"q": "L'odeur de plastique à la première utilisation est-elle dangereuse ?", "a": "C'est normal à la première utilisation : ce sont des résidus de fabrication. Faites un ou deux cycles à vide à 200 °C pendant 10 à 15 minutes avec le panier et le tiroir propres. Si l'odeur persiste après plusieurs utilisations, contactez le SAV."},
        {"q": "Que faire si de la fumée noire sort ?", "a": "Débranchez immédiatement et ne rallumez pas. Une fumée noire ou une odeur de câbles brûlés indique une possible panne électrique, pas des aliments brûlés : faites vérifier l'appareil par le SAV."},
        {"q": "Comment éviter que le papier cuisson s'envole vers la résistance ?", "a": "Ne le mettez jamais vide pendant le préchauffage : posez toujours les aliments dessus, ou utilisez du papier perforé découpé à la taille du panier."}
      ],
      "title": "Friteuse à air fumée et odeur : causes et solutions",
      "h1": "Fumée et mauvaise odeur dans la friteuse à air : causes et solutions",
      "meta": "Fumée blanche ou odeur de plastique dans la friteuse à air ? Causes fréquentes (graisse au fond, première utilisation, résidus) et comment y remédier.",
      "intro": "Fumée blanche ou odeur de plastique dans la friteuse à air ? Causes fréquentes (graisse au fond, première utilisation, résidus) et comment y remédier.",
      "quickNav": "Aller à :",
      "emergencyTitle": "🚨 Règle de Sécurité de Base",
      "emergency": "Si vous voyez de la FUMÉE NOIRE ou sentez une odeur de fils brûlés, DÉBRANCHEZ IMMÉDIATEMENT. C'est un défaut électrique.",
      "causeLabel": "Cause",
      "solutionLabel": "Solution Rapide",
      "fsTitle": "3 Règles pour éviter la fumée et les odeurs :",
      "fsList": [
        "Nettoyez toujours la graisse résiduelle sous le panier après chaque utilisation.",
        "Ajoutez une cuillère à soupe d'eau au fond lorsque vous cuisinez des aliments très gras.",
        "Faites un cycle à vide avec du citron ou du vinaigre si la friteuse est neuve pour éliminer l'odeur de plastique."
      ],
      "items": [
        { "id": "fumee-blanche", "emoji": "💨", "name": "Fumée Blanche", "cause": "Aliments trop gras (ex. saucisses, bacon) ou résidus de graisse au fond.", "solution": "Ajoutez 2 cuillères à soupe d'eau au fond du panier (sous la grille) avant de cuire des aliments gras. L'eau empêche la graisse de fumer." },
        { "id": "odeur-plastique", "emoji": "👃", "name": "Odeur de Plastique", "cause": "Résidus de fabrication sur les revêtements. C'est normal au début.", "solution": "Faites un cycle à vide à 200°C pendant 15-20 min avec un demi-citron ou un bol d'eau et de vinaigre. Nettoyez à froid." },
        { "id": "nourriture-brulee", "emoji": "🔥", "name": "Brûlé dehors, cru dedans", "cause": "Température trop élevée ou panier trop plein. L'air ne circule pas.", "solution": "Baissez la température de 20°C par rapport au four et cuisez plus longtemps. Ne remplissez jamais à plus des 3/4." },
        { "id": "nourriture-vole", "emoji": "🌪️", "name": "Nourriture qui vole", "cause": "Aliments légers (ex. fromage, papier cuisson vide) aspirés par le ventilateur.", "solution": "Utilisez des cure-dents pour fixer les aliments légers. Ne mettez JAMAIS de papier cuisson sans aliments lourds dessus." }
      ]
    },
    "wont-turn-on": {
      "h1": "Friteuse à air ne s'allume pas : que vérifier et quand appeler l'assistance",
      "title": "Friteuse à air ne s'allume pas : causes et étapes sûres",
      "meta": "Vérifiez ce qu'il faut faire si votre friteuse à air ne s'allume pas, comment tester l'alimentation en toute sécurité et quand appeler un technicien.",
      "intro": "Une friteuse qui ne démarre pas peut avoir un simple problème d'alimentation ou une panne matérielle. Ce guide vous oriente dans des vérifications externes sûres sans suggérer de démontage.",
      "stepsTitle": "Étapes de diagnostic en sécurité",
      "steps": [
        "Vérifications externes : Testez la prise murale avec un autre appareil. Assurez-vous que le panier est parfaitement fermé, car un micro-interrupteur de sécurité empêche le démarrage s'il est ouvert.",
        "Réinitialisation électrique : Effectuez une réinitialisation en débranchant pendant 15 minutes puis en rebranchant.",
        "Ce qu'il NE faut PAS faire : Ne forcez pas l'ouverture de la base, ne coupez ni ne remplacez le cordon vous-même."
      ],
      "supportTitle": "Quand contacter l'assistance",
      "supportItems": [
        "Si l'appareil reste complètement éteint même sur des prises fonctionnelles.",
        "Si vous entendez des bruits anormaux (bourdonnements électriques) mais que l'écran ne s'allume pas.",
        "Si le cordon ou la fiche présente des signes de brûlure.",
        "Si l'appareil est couvert par la garantie."
      ],
      "faqs": [
        {"q": "Dois-je contacter l'assistance si le problème persiste ?", "a": "Absolument oui. Si les vérifications de base (prise et panier) ne résolvent pas le problème, il s'agit probablement d'une panne de carte ou de fusible thermique."},
        {"q": "La friteuse peut-elle ne pas démarrer si le tiroir est mal inséré ?", "a": "Oui : de nombreux modèles ont un micro-interrupteur de sécurité et ne démarrent pas si le tiroir n'est pas enfoncé jusqu'au bout. Retirez-le et remettez-le jusqu'au clic."},
        {"q": "La protection thermique a-t-elle pu se déclencher ?", "a": "Oui, après une utilisation prolongée ou avec des grilles d'aération obstruées, la protection peut bloquer l'appareil. Débranchez-la, laissez-la refroidir environ 30 minutes et dégagez les ouvertures d'aération."}
      ]
    },
    "not-heating": {
      "h1": "La friteuse à air ne chauffe pas : causes et vérifications de base",
      "title": "Friteuse à air ne chauffe pas : causes et solutions",
      "meta": "Découvrez pourquoi la friteuse à air s'allume mais ne chauffe pas, les contrôles sûrs à effectuer et quand demander une réparation.",
      "intro": "Si l'appareil s'allume mais que l'air reste froid, le problème concerne presque toujours la résistance ou le thermostat. Ce guide énumère des vérifications sûres et explique quand s'arrêter.",
      "stepsTitle": "Étapes de diagnostic en sécurité",
      "steps": [
        "Vérifications externes : Démarrez un programme de base en vous assurant de régler une température élevée (ex. 200°C) et non un mode 'Maintien au chaud' ou 'Décongélation'.",
        "Refroidissement et réinitialisation : Laissez refroidir l'appareil, débranchez pendant 15 minutes et réessayez avec le panier bien inséré.",
        "Ce qu'il NE faut PAS faire : Ne retirez pas les vis internes pour accéder à la résistance et ne la touchez jamais à mains nues ou lorsque l'appareil est branché."
      ],
      "supportTitle": "Quand contacter l'assistance",
      "supportItems": [
        "Si la résistance ne rougit pas ou ne chauffe pas du tout après 5 minutes à 200°C.",
        "Si l'appareil souffle de l'air froid à chaque programme.",
        "Si un code d'erreur fixe apparaît à l'écran.",
        "Si la machine est sous garantie."
      ],
      "faqs": [
        {"q": "Pourquoi le ventilateur tourne mais la friteuse ne chauffe pas ?", "a": "Une sécurité thermique a pu se déclencher, ou la résistance ou le thermostat sont peut-être défectueux. Débranchez-la 15 minutes et réessayez ; si elle ne chauffe toujours pas, ne la démontez pas et contactez le SAV."},
        {"q": "Les aliments cuisent lentement : est-ce une panne ?", "a": "Pas toujours. Un panier trop rempli, des surgelés collés en bloc ou l'absence de préchauffage allongent beaucoup la cuisson. Cuisez en une seule couche et secouez à mi-cuisson avant de penser à une panne."},
        {"q": "À quelle fréquence nettoyer la résistance ?", "a": "Contrôlez-la toutes les quelques semaines et nettoyez-la dès que vous voyez des dépôts de graisse : la saleté réduit la chaleur et peut provoquer de la fumée. Faites-le toujours friteuse froide et débranchée."}
      ]
    },
    "fan-not-working": {
      "h1": "Ventilateur de friteuse à air ne tourne pas : causes et vérifications",
      "title": "Ventilateur friteuse à air ne tourne pas : que faire",
      "meta": "Le ventilateur de la friteuse à air ne tourne pas ? Causes possibles, vérifications à faire en toute sécurité et quand contacter l'assistance.",
      "intro": "Le ventilateur est crucial pour la circulation de la chaleur. S'il ne tourne pas, l'appareil surchauffe rapidement. Cette page vous guide pour reconnaître le problème en toute sécurité.",
      "stepsTitle": "Étapes de diagnostic en sécurité",
      "steps": [
        "Vérifications externes : Allumez la friteuse et écoutez attentivement : vous devriez entendre le bruit fluide du moteur. Si vous entendez un bourdonnement forcé, éteignez immédiatement.",
        "Inspection visuelle : À froid et débranché, vérifiez s'il y a des résidus solides de nourriture qui bloquent physiquement les pales.",
        "Ce qu'il NE faut PAS faire : N'insérez pas de tournevis, de couteaux ou de doigts entre les pales du ventilateur et ne l'utilisez pas sans ventilateur en état de marche."
      ],
      "supportTitle": "Quand contacter l'assistance",
      "supportItems": [
        "Si le moteur ne fait aucun son ou bourdonne sans tourner.",
        "Si l'appareil se met en sécurité pour surchauffe (affichant souvent les codes E1, E2 ou E3).",
        "Si vous remarquez des étincelles près du moteur du ventilateur.",
        "Si vous avez acheté l'appareil il y a moins de deux ans (garantie)."
      ],
      "faqs": [
        {"q": "Est-il normal que le ventilateur tourne encore après l'arrêt ?", "a": "Oui, sur beaucoup de modèles le ventilateur continue quelques secondes ou minutes pour refroidir la résistance. Laissez-le s'arrêter seul avant de débrancher."},
        {"q": "Le ventilateur fait un bruit étrange : que vérifier ?", "a": "Friteuse froide et débranchée, vérifiez qu'aucun morceau de papier cuisson ou d'aliment ne se trouve près du ventilateur ou de la résistance. Si le bruit continue, cessez de l'utiliser et contactez le SAV."},
        {"q": "Puis-je utiliser la friteuse si le ventilateur ne tourne pas ?", "a": "Non. Sans ventilateur la chaleur ne circule pas et la résistance peut surchauffer : débranchez-la et faites vérifier l'appareil."}
      ]
    }
  }
};
