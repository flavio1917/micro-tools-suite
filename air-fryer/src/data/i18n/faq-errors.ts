export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqErrorsTranslation {
  sectionTitle: string;
  faqs: FaqItem[];
}

export const faqErrorsTranslations: Record<string, FaqErrorsTranslation> = {
  it: {
    sectionTitle: "Domande Frequenti sui Guasti e Codici Errore",
    faqs: [
      {
        question: "Cosa fare se esce fumo bianco dalla friggitrice ad aria?",
        answer: "Il fumo bianco è causato dall'accumulo di grasso in eccesso che cola sul fondo e brucia, o da residui di cotture precedenti. Spegni l'apparecchio, lascialo raffreddare e pulisci accuratamente il cestello e la resistenza. Per evitare il problema, non cuocere cibi troppo grassi senza un po' d'acqua sul fondo."
      },
      {
        question: "Cosa significano i codici di errore E1 o E2?",
        answer: "Dipende dalla marca. Su Cosori, Instant, Xiaomi e su alcune Cecotec, E1 ed E2 indicano un circuito aperto o un cortocircuito, di solito nel sensore di temperatura. Sulle Airfryer Philips delle serie 1000, 2000 e 3000, invece, E1 compare quando l'apparecchio è troppo freddo, e sulla serie 1000 E2 indica che il divisorio non è installato. Trovi tutti i significati nella tabella per marca in questa pagina."
      },
      {
        question: "Come faccio a resettare la friggitrice ad aria?",
        answer: "Per un reset di base (hard reset), scollega la spina dalla presa di corrente per almeno 10-15 minuti. Questo permette ai condensatori di scaricarsi e alla scheda elettronica di riavviarsi. Se alla riaccensione l'errore persiste, l'hardware è probabilmente danneggiato."
      },
      {
        question: "Quando è strettamente necessario chiamare l'assistenza?",
        answer: "Devi contattare l'assistenza se i codici di errore (come E1, E2, E3) persistono dopo un reset e dopo che la macchina si è completamente raffreddata, oppure se noti sintomi fisici gravi come fumo nero, scintille o forte odore di plastica fusa."
      },
      {
        question: "Perché il display mostra il messaggio 'Pot' o 'Out'?",
        answer: "Questi messaggi indicano che il sensore di sicurezza non rileva la presenza del cestello. Verifica che sia inserito fino in fondo (deve fare un 'clic' metallico). Se il problema persiste, i contatti tra cestello e corpo macchina potrebbero essere sporchi o piegati."
      },
      {
        question: "Un codice errore significa che la friggitrice è rotta?",
        answer: "Non sempre. Su una Philips, E1 può voler dire solo che l’apparecchio è troppo freddo: basta lasciarlo a temperatura ambiente. Su una Cosori, E3 segnala un surriscaldamento e il manuale chiede di spegnerla e farla raffreddare. Messaggi come LID, Add Food o Hold non sono guasti. Un sensore di temperatura in circuito aperto o in cortocircuito, come E1 ed E2 su Cosori, è invece un guasto vero: serve l’assistenza."
      },
      {
        question: "Perché lo stesso codice ha significati diversi tra marche?",
        answer: "Perché ogni produttore assegna i codici ai propri controlli, senza una regola comune. E1, per esempio, su una Philips serie 2000 indica che l’apparecchio è troppo freddo, mentre sulla Cosori CP158 segnala un circuito aperto nel sensore di temperatura. Anche E3 cambia: surriscaldamento su Cosori, cortocircuito del sensore inferiore sulla Tefal Multicook ActiFry. Per questo conviene partire dalla marca e dal modello, non dal codice."
      }
    ]
  },
  en: {
    sectionTitle: "Frequently Asked Questions about Breakdowns and Error Codes",
    faqs: [
      {
        question: "What to do if white smoke comes out of the air fryer?",
        answer: "White smoke is caused by excess fat accumulating at the bottom and burning, or by residues from previous cooking. Turn off the appliance, let it cool down, and thoroughly clean the basket and the heating element. To avoid this, do not cook overly fatty foods without a little water at the bottom."
      },
      {
        question: "What do the E1 or E2 error codes mean?",
        answer: "It depends on the brand. On Cosori, Instant, Xiaomi and some Cecotec models, E1 and E2 indicate an open circuit or a short circuit, usually in the temperature sensor. On Philips Airfryer 1000, 2000 and 3000 series, E1 instead appears when the appliance is too cold, and on the 1000 series E2 means the divider is not installed. You can find every meaning in the brand-by-brand table on this page."
      },
      {
        question: "How do I reset my air fryer?",
        answer: "For a basic reset (hard reset), unplug it from the power outlet for at least 10-15 minutes. This allows the capacitors to discharge and the electronic board to reboot. If the error persists upon restarting, the hardware is likely damaged."
      },
      {
        question: "When is it absolutely necessary to call customer service?",
        answer: "You must contact support if error codes (such as E1, E2, E3) persist after a reset and after the machine has completely cooled down, or if you notice severe physical symptoms like black smoke, sparks, or a strong smell of burning plastic."
      },
      {
        question: "Why does the display show the message 'Pot' or 'Out'?",
        answer: "These messages indicate that the safety sensor does not detect the presence of the basket. Check that it is pushed all the way in (it should make a metallic 'click'). If the problem persists, the contacts between the basket and the machine body might be dirty or bent."
      },
      {
        question: "Does an error code mean my air fryer is broken?",
        answer: "Not always. On a Philips, E1 may simply mean the appliance is too cold: leave it at room temperature. On a Cosori, E3 signals overheating and the manual says to switch it off and let it cool down. Messages such as LID, Add Food or Hold are not faults. An open or short circuit in the temperature sensor, like E1 and E2 on Cosori, is a real fault: you need customer service."
      },
      {
        question: "Why does the same code mean different things on different brands?",
        answer: "Because each manufacturer assigns codes to its own checks, with no common rule. On a Philips 2000 Series, for example, E1 means the appliance is too cold, while on the Cosori CP158 it signals an open circuit in the temperature sensor. E3 changes too: overheating on Cosori, a short circuit in the lower sensor on the Tefal Multicook ActiFry. That is why you should start from the brand and model, not from the code."
      }
    ]
  },
  es: {
    sectionTitle: "Preguntas Frecuentes sobre Averías y Códigos de Error",
    faqs: [
      {
        question: "¿Qué hacer si sale humo blanco de la freidora de aire?",
        answer: "El humo blanco es causado por la acumulación de grasa que gotea en el fondo y se quema, o por residuos de cocciones anteriores. Apague el aparato, déjelo enfriar y limpie a fondo la cesta y la resistencia. Para evitar el problema, no cocine alimentos muy grasos sin un poco de agua en el fondo."
      },
      {
        question: "¿Qué significan los códigos de error E1 o E2?",
        answer: "Depende de la marca. En Cosori, Instant, Xiaomi y algunas Cecotec, E1 y E2 indican un circuito abierto o un cortocircuito, normalmente en el sensor de temperatura. En las Airfryer Philips de las series 1000, 2000 y 3000, en cambio, E1 aparece cuando el aparato está demasiado frío, y en la serie 1000 E2 indica que el separador no está instalado. Encontrarás todos los significados en la tabla por marca de esta página."
      },
      {
        question: "¿Cómo reinicio mi freidora de aire?",
        answer: "Para un reinicio básico (hard reset), desenchufe el cable de la toma de corriente durante al menos 10-15 minutos. Esto permite que los condensadores se descarguen y la placa electrónica se reinicie. Si el error persiste al encender, el hardware probablemente esté dañado."
      },
      {
        question: "¿Cuándo es estrictamente necesario llamar al servicio técnico?",
        answer: "Debe contactar con asistencia si los códigos de error (como E1, E2, E3) persisten después de un reinicio y después de que la máquina se haya enfriado completamente, o si nota síntomas físicos graves como humo negro, chispas o un fuerte olor a plástico derretido."
      },
      {
        question: "¿Por qué la pantalla muestra el mensaje 'Pot' o 'Out'?",
        answer: "Estos mensajes indican que el sensor de seguridad no detecta la presencia de la cesta. Verifique que esté insertada hasta el fondo (debe hacer un 'clic' metálico). Si el problema persiste, los contactos entre la cesta y el cuerpo de la máquina podrían estar sucios o doblados."
      },
      {
        question: "¿Un código de error significa que la freidora está rota?",
        answer: "No siempre. En una Philips, E1 puede indicar solo que el aparato está demasiado frío: basta con dejarlo a temperatura ambiente. En una Cosori, E3 señala un sobrecalentamiento y el manual pide apagarla y dejarla enfriar. Mensajes como LID, Add Food o Hold no son averías. En cambio, un sensor de temperatura en circuito abierto o en cortocircuito, como E1 y E2 en Cosori, sí es una avería: hace falta el servicio técnico."
      },
      {
        question: "¿Por qué el mismo código tiene significados distintos según la marca?",
        answer: "Porque cada fabricante asigna los códigos a sus propios controles, sin una regla común. En una Philips serie 2000, por ejemplo, E1 indica que el aparato está demasiado frío, mientras que en la Cosori CP158 señala un circuito abierto en el sensor de temperatura. E3 también cambia: sobrecalentamiento en Cosori, cortocircuito del sensor inferior en la Tefal Multicook ActiFry. Por eso conviene partir de la marca y el modelo, no del código."
      }
    ]
  },
  fr: {
    sectionTitle: "Foire Aux Questions sur les Pannes et Codes d'Erreur",
    faqs: [
      {
        question: "Que faire si de la fumée blanche sort de la friteuse à air ?",
        answer: "La fumée blanche est causée par l'accumulation de graisse qui coule au fond et brûle, ou par des résidus de cuissons précédentes. Éteignez l'appareil, laissez-le refroidir et nettoyez soigneusement le panier et la résistance. Pour éviter le problème, ne cuisinez pas d'aliments trop gras sans un peu d'eau au fond."
      },
      {
        question: "Que signifient les codes d'erreur E1 ou E2 ?",
        answer: "Cela dépend de la marque. Sur les Cosori, Instant, Xiaomi et certaines Cecotec, E1 et E2 indiquent un circuit ouvert ou un court-circuit, généralement dans le capteur de température. Sur les Airfryer Philips des séries 1000, 2000 et 3000, en revanche, E1 apparaît quand l'appareil est trop froid, et sur la série 1000 E2 signifie que le séparateur n'est pas installé. Vous trouverez toutes les significations dans le tableau par marque de cette page."
      },
      {
        question: "Comment réinitialiser ma friteuse à air ?",
        answer: "Pour une réinitialisation de base (hard reset), débranchez la fiche de la prise de courant pendant au moins 10-15 minutes. Cela permet aux condensateurs de se décharger et à la carte électronique de redémarrer. Si l'erreur persiste au redémarrage, le matériel est probablement endommagé."
      },
      {
        question: "Quand est-il strictement nécessaire d'appeler l'assistance ?",
        answer: "Vous devez contacter l'assistance si les codes d'erreur (tels que E1, E2, E3) persistent après une réinitialisation et après que la machine ait complètement refroidi, ou si vous remarquez des symptômes physiques graves comme de la fumée noire, des étincelles ou une forte odeur de plastique fondu."
      },
      {
        question: "Pourquoi l'écran affiche-t-il le message 'Pot' ou 'Out' ?",
        answer: "Ces messages indiquent que le capteur de sécurité ne détecte pas la présence du panier. Vérifiez qu'il est enfoncé jusqu'au bout (il doit faire un 'clic' métallique). Si le problème persiste, les contacts entre le panier et le corps de la machine pourraient être sales ou tordus."
      },
      {
        question: "Un code d’erreur signifie-t-il que la friteuse est en panne ?",
        answer: "Pas toujours. Sur une Philips, E1 peut simplement vouloir dire que l’appareil est trop froid : il suffit de le laisser à température ambiante. Sur une Cosori, E3 signale une surchauffe et le manuel demande de la laisser refroidir. Des messages comme LID, Add Food ou Hold ne sont pas des pannes. Un capteur de température en circuit ouvert ou en court-circuit, comme E1 et E2 sur Cosori, est en revanche une vraie panne : contactez le service client."
      },
      {
        question: "Pourquoi un même code a-t-il des significations différentes selon la marque ?",
        answer: "Parce que chaque fabricant attribue les codes à ses propres contrôles, sans règle commune. Sur une Philips série 2000, par exemple, E1 indique que l’appareil est trop froid, alors que sur la Cosori CP158 il signale un circuit ouvert dans le capteur de température. E3 change aussi : surchauffe sur Cosori, court-circuit du capteur inférieur sur la Tefal Multicook ActiFry. Mieux vaut donc partir de la marque et du modèle, pas du code."
      }
    ]
  }
};
