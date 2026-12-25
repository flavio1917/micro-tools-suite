export interface GenericGuidance {
  commonSymptoms: { symptom: string; advice: string }[];
  generalSafetySteps: string[];
  /** Display spento: titolo e controlli (sostituisce i significati generici di E1–E4, che non avevano fonte). */
  displayOff: { title: string; meaning: string };
  /** Rimando alle tabelle per marca della pagina, prima dei link a E1–E2 ed E3–E4. */
  codesByBrand: string;
  stopUsage: string[];
  disclaimer: string;
}

export const genericAirFryerGuidance: Record<'it'|'en'|'fr'|'es', GenericGuidance> = {
  it: {
    disclaimer: "E1, E2, E3 e altri codici non hanno un significato universale: cambiano in base a marca, modello e versione. Usa questa guida solo per orientarti e verifica sempre il manuale della tua friggitrice.",
    generalSafetySteps: [
      "Spegnere e scollegare la friggitrice dalla presa di corrente.",
      "Attendere che l'apparecchio si raffreddi completamente.",
      "Controllare che cestello, cassetto, coperchio o sonda siano inseriti e chiusi correttamente.",
      "Verificare che le prese d'aria e le ventole non siano ostruite.",
      "Riaccendere solo se non ci sono fumo nero, odore intenso di bruciato, cavo danneggiato o componenti palesemente deformati."
    ],
    commonSymptoms: [
      {
        symptom: "La friggitrice non si accende",
        advice: "Verifica che la spina sia inserita saldamente e che la presa funzioni. Assicurati che il cestello sia chiuso completamente, poiché molti modelli hanno un microinterruttore di sicurezza."
      },
      {
        symptom: "Il cestello o cassetto non viene rilevato",
        advice: "Estrai e reinserisci il cestello spingendolo a fondo. Controlla che non ci siano residui di cibo che bloccano la chiusura o il sensore di contatto."
      },
      {
        symptom: "Fumo bianco durante la cottura",
        advice: "È spesso causato da cibi molto grassi (es. salsicce, pancetta). Il grasso cola sul fondo e brucia. Puoi provare ad aggiungere un cucchiaio d'acqua sul fondo del cestello esterno prima di cuocere per ridurre il fumo, o svuotare il grasso in eccesso."
      },
      {
        symptom: "Fumo nero",
        advice: "Spegnere immediatamente l'apparecchio. Potrebbe esserci del cibo incastrato sulla serpentina riscaldante superiore, oppure un potenziale guasto elettrico. Se non è causato da residui bruciati, non riutilizzare e contatta l'assistenza."
      },
      {
        symptom: "Cibo poco cotto o poco croccante",
        advice: "Non sovraccaricare il cestello. Assicurati di scuotere il cibo a metà cottura e valuta di aumentare leggermente tempi o temperatura rispetto alle istruzioni standard."
      },
      {
        symptom: "Cottura non uniforme",
        advice: "Gli alimenti si sovrappongono troppo. Cuoci in lotti più piccoli e assicurati che l'aria circoli liberamente intorno al cibo."
      },
      {
        symptom: "Errore sul display che ricompare dopo spegnimento",
        advice: "Se un errore persiste dopo aver scollegato l'apparecchio per 15-20 minuti, indica solitamente un guasto a un sensore o al circuito. Evita il fai-da-te su componenti elettrici e consulta l'assistenza."
      }
    ],
    displayOff: {
      title: "Display spento",
      meaning: "Controlla che la spina sia inserita bene, che la presa funzioni con un altro apparecchio e che il cestello sia in posizione. Sulle Ninja lo schermo nero può essere solo lo standby: premi il tasto di accensione. Se non si accende neanche con un’altra presa, contatta l’assistenza."
    },
    codesByBrand: "Per E1, E2, E3 ed E4 non esiste un significato valido per tutte le marche. Trovi quello della tua nelle tabelle:",
    stopUsage: [
      "Esce fumo nero, o senti odore di bruciato o di plastica fusa: spegni subito e stacca la spina.",
      "Vedi scintille, oppure il cavo, la spina o un’altra parte sono danneggiati o deformati.",
      "Il codice ricompare anche dopo che l’apparecchio si è raffreddato ed è stato ricollegato.",
      "Il manuale indica l’assistenza per quel codice, come succede con quasi tutti i guasti al sensore di temperatura."
    ]
  },
  en: {
    disclaimer: "E1, E2, E3, and other codes do not have a universal meaning: they vary by brand, model, and version. Use this guide only for orientation and always check your fryer's manual.",
    generalSafetySteps: [
      "Turn off and unplug the fryer from the electrical outlet.",
      "Wait for the appliance to cool down completely.",
      "Check that the basket, drawer, lid, or probe are inserted and closed correctly.",
      "Verify that the air vents and fans are not obstructed.",
      "Turn on again only if there is no black smoke, intense burning smell, damaged cord, or visibly deformed components."
    ],
    commonSymptoms: [
      {
        symptom: "The fryer will not turn on",
        advice: "Check that the plug is securely inserted and the outlet is working. Make sure the basket is completely closed, as many models have a safety microswitch."
      },
      {
        symptom: "The basket or drawer is not detected",
        advice: "Remove and reinsert the basket by pushing it all the way in. Check for any food residue blocking the closure or the contact sensor."
      },
      {
        symptom: "White smoke during cooking",
        advice: "This is often caused by very fatty foods (e.g., sausages, bacon). The fat drips to the bottom and burns. You can try adding a tablespoon of water to the bottom of the outer basket before cooking to reduce smoke, or empty excess fat."
      },
      {
        symptom: "Black smoke",
        advice: "Turn off the appliance immediately. There could be food stuck on the upper heating element, or a potential electrical fault. If it's not caused by burnt residue, do not reuse it and contact support."
      },
      {
        symptom: "Food undercooked or not crispy",
        advice: "Do not overload the basket. Make sure to shake the food halfway through cooking and consider slightly increasing the time or temperature compared to standard instructions."
      },
      {
        symptom: "Uneven cooking",
        advice: "Foods are overlapping too much. Cook in smaller batches and ensure air circulates freely around the food."
      },
      {
        symptom: "Display error reappears after turning off",
        advice: "If an error persists after unplugging the appliance for 15-20 minutes, it usually indicates a faulty sensor or circuit. Avoid DIY repairs on electrical components and consult support."
      }
    ],
    displayOff: {
      title: "Blank display",
      meaning: "Check that the plug is firmly in, that the outlet works with another appliance and that the basket is in place. On Ninja models a black screen may simply be standby: press the power button. If it does not turn on from another outlet either, contact customer service."
    },
    codesByBrand: "E1, E2, E3 and E4 have no meaning that holds for every brand. Find yours in the tables:",
    stopUsage: [
      "Black smoke comes out, or you smell burning or melted plastic: switch it off and unplug it at once.",
      "You see sparks, or the cord, the plug or any other part is damaged or deformed.",
      "The code comes back even after the appliance has cooled down and been plugged in again.",
      "The manual sends you to customer service for that code, as it does for almost every temperature sensor fault."
    ]
  },
  fr: {
    disclaimer: "Les codes E1, E2, E3, etc. n'ont pas une signification universelle : ils varient selon la marque, le modèle et la version. Utilisez ce guide uniquement pour vous orienter et consultez toujours le manuel de votre friteuse.",
    generalSafetySteps: [
      "Éteignez et débranchez la friteuse de la prise électrique.",
      "Attendez que l'appareil refroidisse complètement.",
      "Vérifiez que le panier, le tiroir, le couvercle ou la sonde sont insérés et fermés correctement.",
      "Vérifiez que les bouches d'aération et les ventilateurs ne sont pas obstrués.",
      "Ne rallumez que s'il n'y a pas de fumée noire, d'odeur intense de brûlé, de câble endommagé ou de composants visiblement déformés."
    ],
    commonSymptoms: [
      {
        symptom: "La friteuse ne s'allume pas",
        advice: "Vérifiez que la fiche est bien branchée et que la prise fonctionne. Assurez-vous que le panier est complètement fermé, car de nombreux modèles possèdent un micro-interrupteur de sécurité."
      },
      {
        symptom: "Le panier ou le tiroir n'est pas détecté",
        advice: "Retirez et réinsérez le panier en le poussant à fond. Vérifiez qu'il n'y a pas de résidus de nourriture bloquant la fermeture ou le capteur de contact."
      },
      {
        symptom: "Fumée blanche pendant la cuisson",
        advice: "Cela est souvent causé par des aliments très gras (ex. saucisses, bacon). La graisse coule au fond et brûle. Vous pouvez essayer d'ajouter une cuillère à soupe d'eau au fond du panier externe avant la cuisson pour réduire la fumée, ou vider l'excès de graisse."
      },
      {
        symptom: "Fumée noire",
        advice: "Éteignez immédiatement l'appareil. Il peut y avoir de la nourriture coincée sur la résistance supérieure, ou un dysfonctionnement électrique potentiel. Si ce n'est pas causé par des résidus brûlés, ne réutilisez pas l'appareil et contactez le support."
      },
      {
        symptom: "Nourriture pas assez cuite ou pas croustillante",
        advice: "Ne surchargez pas le panier. Assurez-vous de secouer la nourriture à mi-cuisson et envisagez d'augmenter légèrement le temps ou la température par rapport aux instructions standard."
      },
      {
        symptom: "Cuisson inégale",
        advice: "Les aliments se chevauchent trop. Cuisinez en plus petites quantités et assurez-vous que l'air circule librement autour de la nourriture."
      },
      {
        symptom: "L'erreur à l'écran réapparaît après l'extinction",
        advice: "Si une erreur persiste après avoir débranché l'appareil pendant 15-20 minutes, cela indique généralement un capteur ou un circuit défectueux. Évitez les réparations de bricolage sur les composants électriques et consultez le support."
      }
    ],
    displayOff: {
      title: "Écran éteint",
      meaning: "Vérifiez que la fiche est bien enfoncée, que la prise fonctionne avec un autre appareil et que le panier est en place. Sur les Ninja, un écran noir peut simplement indiquer la veille : appuyez sur la touche marche. Si l’appareil ne s’allume pas non plus sur une autre prise, contactez le service client."
    },
    codesByBrand: "E1, E2, E3 et E4 n’ont pas de signification valable pour toutes les marques. Trouvez la vôtre dans les tableaux :",
    stopUsage: [
      "De la fumée noire s’échappe, ou vous sentez une odeur de brûlé ou de plastique fondu : éteignez et débranchez tout de suite.",
      "Vous voyez des étincelles, ou le câble, la fiche ou une autre pièce est abîmé ou déformé.",
      "Le code revient même après que l’appareil a refroidi et a été rebranché.",
      "Le manuel renvoie au service client pour ce code, comme pour presque toutes les pannes du capteur de température."
    ]
  },
  es: {
    disclaimer: "Los códigos E1, E2, E3 y otros no tienen un significado universal: varían según la marca, modelo y versión. Utilice esta guía solo para orientarse y compruebe siempre el manual de su freidora.",
    generalSafetySteps: [
      "Apague y desconecte la freidora de la toma de corriente.",
      "Espere a que el aparato se enfríe completamente.",
      "Compruebe que la cesta, el cajón, la tapa o la sonda estén insertados y cerrados correctamente.",
      "Verifique que las rejillas de ventilación y los ventiladores no estén obstruidos.",
      "Vuelva a encender solo si no hay humo negro, olor intenso a quemado, cable dañado o componentes visiblemente deformados."
    ],
    commonSymptoms: [
      {
        symptom: "La freidora no se enciende",
        advice: "Verifique que el enchufe esté bien insertado y que la toma funcione. Asegúrese de que la cesta esté completamente cerrada, ya que muchos modelos tienen un microinterruptor de seguridad."
      },
      {
        symptom: "La cesta o cajón no es detectado",
        advice: "Retire y vuelva a insertar la cesta empujándola hasta el fondo. Compruebe si hay residuos de comida bloqueando el cierre o el sensor de contacto."
      },
      {
        symptom: "Humo blanco durante la cocción",
        advice: "A menudo es causado por alimentos muy grasos (ej. salchichas, tocino). La grasa gotea al fondo y se quema. Puede intentar añadir una cucharada de agua en el fondo de la cesta exterior antes de cocinar para reducir el humo, o vaciar el exceso de grasa."
      },
      {
        symptom: "Humo negro",
        advice: "Apague el aparato inmediatamente. Podría haber comida atascada en el elemento calefactor superior, o un posible fallo eléctrico. Si no es causado por residuos quemados, no lo vuelva a usar y contacte al soporte."
      },
      {
        symptom: "Comida poco hecha o poco crujiente",
        advice: "No sobrecargue la cesta. Asegúrese de agitar la comida a mitad de cocción y considere aumentar ligeramente el tiempo o la temperatura en comparación con las instrucciones estándar."
      },
      {
        symptom: "Cocción desigual",
        advice: "Los alimentos se superponen demasiado. Cocine en lotes más pequeños y asegúrese de que el aire circule libremente alrededor de la comida."
      },
      {
        symptom: "El error en pantalla reaparece después de apagar",
        advice: "Si un error persiste después de desenchufar el aparato durante 15-20 minutos, suele indicar un sensor o circuito defectuoso. Evite reparaciones caseras en componentes eléctricos y consulte al soporte."
      }
    ],
    displayOff: {
      title: "Pantalla apagada",
      meaning: "Comprueba que el enchufe esté bien metido, que la toma funcione con otro aparato y que la cesta esté en su sitio. En las Ninja, la pantalla negra puede ser solo el modo de espera: pulsa el botón de encendido. Si tampoco se enciende en otra toma, contacta con el servicio técnico."
    },
    codesByBrand: "E1, E2, E3 y E4 no tienen un significado válido para todas las marcas. Busca el de la tuya en las tablas:",
    stopUsage: [
      "Sale humo negro, o hueles a quemado o a plástico derretido: apágala y desenchúfala enseguida.",
      "Ves chispas, o el cable, el enchufe u otra pieza están dañados o deformados.",
      "El código reaparece incluso después de que el aparato se haya enfriado y se haya vuelto a enchufar.",
      "El manual remite al servicio técnico para ese código, como ocurre con casi todas las averías del sensor de temperatura."
    ]
  }
};
