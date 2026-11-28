export const problemiBackBtnLabel = {
  it: "Vai alle ricette",
  en: "Go to Recipes",
  es: "Ir a las recetas",
  fr: "Voir les recettes"
} as const;

export const problemiContent = {
  it: {
    title: "Risoluzione Problemi Friggitrice ad Aria | Fumo e Cattivi Odori",
    h1: "Fumo e puzza dalla friggitrice ad aria: cause e soluzioni",
    desc: "Fumo bianco o puzza di plastica dalla friggitrice ad aria? Le cause più comuni (grasso sul fondo, primo utilizzo, residui) e come risolverle in sicurezza.",
    quickNav: "Vai subito a:",
    emergencyTitle: "🚨 Regola di Sicurezza Base",
    emergency: "Se vedi FUMO NERO o senti odore di cavi elettrici bruciati, STACCA SUBITO LA SPINA. Non è grasso che brucia, è un guasto elettrico.",
    causeLabel: "Causa",
    solutionLabel: "Soluzione Rapida",
    
    // NUOVI CONTENUTI SEO - Featured Snippet
    fsTitle: "3 Regole per evitare fumo e puzze:",
    fsList: [
      "Pulisci sempre il grasso residuo sotto il cestello dopo ogni cottura.",
      "Aggiungi un cucchiaio d'acqua sul fondo quando cuoci cibi molto grassi (come pancetta o salsicce).",
      "Esegui un ciclo a vuoto con limone o aceto se la friggitrice è nuova per eliminare l'odore di plastica."
    ],

    items: [
      { 
        id: "fumo-bianco", emoji: "💨", name: "Fumo Bianco dal retro", 
        cause: "Cibo troppo grasso (es. salsicce, pancetta) o residui di unto sul fondo del cestello.", 
        solution: "Aggiungi 2 cucchiai d'acqua sul fondo del cestello (sotto la griglia) prima di cuocere cibi grassi. L'acqua impedisce al grasso colato di bruciare e fumare."
      },
      { 
        id: "puzza-plastica", emoji: "👃", name: "Puzza di Plastica", 
        cause: "Residui di fabbricazione sui rivestimenti interni. È normale al primo avvio.", 
        solution: "Fai un ciclo a vuoto a 200°C per 15-20 minuti mettendo nel cestello mezzo limone o una ciotolina con acqua e aceto. Pulisci tutto a freddo."
      },
      { 
        id: "cibo-bruciato", emoji: "🔥", name: "Bruciato fuori, crudo dentro", 
        cause: "Temperatura troppo alta o cestello troppo pieno. L'aria non circola.", 
        solution: "Abbassa la temperatura di 20°C rispetto alla ricetta del forno e cuoci più a lungo. Non riempire mai il cestello oltre i 3/4."
      },
      { 
        id: "cibo-vola", emoji: "🌪️", name: "Cibo o carta che vola", 
        cause: "Alimenti troppo leggeri (es. formaggio, spinaci, carta forno vuota) aspirati dalla ventola.", 
        solution: "Usa degli stuzzicadenti (ben incastrati) per fissare i cibi. NON mettere mai la carta forno senza cibo pesante sopra, o finirà sulla resistenza."
      }
    ]
  },
  en: {
    title: "Air Fryer Troubleshooting | Smoke and Bad Smells",
    h1: "Air Fryer Smoke and Bad Smells: Causes and Fixes",
    desc: "White smoke or a plastic smell from your air fryer? The most common causes (grease in the drawer, first use, food residue) and how to fix them safely.",
    quickNav: "Jump to:",
    emergencyTitle: "🚨 Basic Safety Rule",
    emergency: "If you see BLACK SMOKE or smell burning wires, UNPLUG IT IMMEDIATELY. That's not burning grease; it's an electrical fault.",
    causeLabel: "Cause",
    solutionLabel: "Quick Fix",
    
    fsTitle: "3 Rules to avoid smoke and smells:",
    fsList: [
      "Always clean residual grease from under the basket after every use.",
      "Add a tablespoon of water to the bottom when cooking very fatty foods (like bacon or sausages).",
      "Run an empty cycle with lemon or vinegar if the air fryer is new to eliminate the plastic smell."
    ],

    items: [
      { 
        id: "white-smoke", emoji: "💨", name: "White Smoke", 
        cause: "Food is too greasy (e.g., sausages, bacon) or there is grease residue at the bottom.", 
        solution: "Add 2 tablespoons of water to the bottom of the basket (under the grate) before cooking fatty foods. The water prevents dripped fat from smoking."
      },
      { 
        id: "plastic-smell", emoji: "👃", name: "Plastic Smell", 
        cause: "Manufacturing residues on the internal coatings. Completely normal on the first run.", 
        solution: "Run an empty cycle at 400°F (200°C) for 15-20 minutes with half a lemon or a small bowl of water and vinegar. Wipe down when cool."
      },
      { 
        id: "burnt-food", emoji: "🔥", name: "Burnt outside, raw inside", 
        cause: "Temperature too high or basket overcrowded. Air cannot circulate.", 
        solution: "Lower the temperature by 25°F compared to the oven recipe and cook longer. Never fill the basket more than 3/4 full."
      },
      { 
        id: "flying-food", emoji: "🌪️", name: "Food or paper flying", 
        cause: "Lightweight items (e.g., cheese slices, empty parchment paper) sucked up by the fan.", 
        solution: "Use toothpicks (firmly secured) to weigh down light foods. NEVER put parchment paper in without heavy food on top."
      }
    ]
  },
  es: {
    title: "Solución de Problemas Freidora de Aire | Humo y Olores",
    h1: "Humo y mal olor en la freidora de aire: causas y soluciones",
    desc: "¿Humo blanco u olor a plástico en la freidora de aire? Causas comunes (grasa en el fondo, primer uso, restos de comida) y cómo solucionarlas con seguridad.",
    quickNav: "Ir a:",
    emergencyTitle: "🚨 Regla Básica de Seguridad",
    emergency: "Si ves HUMO NEGRO o hueles a cables quemados, DESENCHÚFALA INMEDIATAMENTE. No es grasa quemada, es un fallo eléctrico.",
    causeLabel: "Causa",
    solutionLabel: "Solución Rápida",
    
    fsTitle: "3 Reglas para evitar humo y olores:",
    fsList: [
      "Limpia siempre la grasa residual debajo de la cesta después de cada uso.",
      "Añade una cucharada de agua en el fondo al cocinar alimentos muy grasos (como tocino o salchichas).",
      "Realiza un ciclo en vacío con limón o vinagre si la freidora es nueva para eliminar el olor a plástico."
    ],

    items: [
      { 
        id: "humo-blanco", emoji: "💨", name: "Humo Blanco", 
        cause: "Comida muy grasa (ej. salchichas, bacon) o restos de aceite en el fondo.", 
        solution: "Añade 2 cucharadas de agua en el fondo de la cesta (bajo la rejilla) antes de cocinar. El agua evita que la grasa goteada humee."
      },
      { 
        id: "olor-plastico", emoji: "👃", name: "Olor a Plástico", 
        cause: "Residuos de fabricación en los revestimientos. Es normal al principio.", 
        solution: "Haz un ciclo en vacío a 200°C durante 15-20 min con medio limón o un bol con agua y vinagre. Limpia cuando se enfríe."
      },
      { 
        id: "comida-quemada", emoji: "🔥", name: "Quemado fuera, crudo dentro", 
        cause: "Temperatura muy alta o cesta demasiado llena. El aire no circula.", 
        solution: "Baja la temperatura 20°C respecto a la receta de horno y cocina más tiempo. No llenes la cesta más de 3/4."
      },
      { 
        id: "comida-vuela", emoji: "🌪️", name: "Comida o papel volando", 
        cause: "Alimentos ligeros (ej. queso, espinacas, papel vacío) absorbidos por el ventilador.", 
        solution: "Usa palillos (bien clavados) para fijar alimentos. NUNCA pongas papel de horno sin comida pesada encima."
      }
    ]
  },
  fr: {
    title: "Dépannage Friteuse à Air | Fumée et Mauvaises Odeurs",
    h1: "Fumée et mauvaise odeur dans la friteuse à air : causes et solutions",
    desc: "Fumée blanche ou odeur de plastique dans la friteuse à air ? Causes fréquentes (graisse au fond, première utilisation, résidus) et comment y remédier.",
    quickNav: "Aller à :",
    emergencyTitle: "🚨 Règle de Sécurité de Base",
    emergency: "Si vous voyez de la FUMÉE NOIRE ou sentez une odeur de fils brûlés, DÉBRANCHEZ IMMÉDIATEMENT. C'est un défaut électrique.",
    causeLabel: "Cause",
    solutionLabel: "Solution Rapide",

    fsTitle: "3 Règles pour éviter la fumée et les odeurs :",
    fsList: [
      "Nettoyez toujours la graisse résiduelle sous le panier après chaque utilisation.",
      "Ajoutez une cuillère à soupe d'eau au fond lorsque vous cuisinez des aliments très gras.",
      "Faites un cycle à vide avec du citron ou du vinaigre si la friteuse est neuve pour éliminer l'odeur de plastique."
    ],

    items: [
      { 
        id: "fumee-blanche", emoji: "💨", name: "Fumée Blanche", 
        cause: "Aliments trop gras (ex. saucisses, bacon) ou résidus de graisse au fond.", 
        solution: "Ajoutez 2 cuillères à soupe d'eau au fond du panier (sous la grille) avant de cuire des aliments gras. L'eau empêche la graisse de fumer."
      },
      { 
        id: "odeur-plastique", emoji: "👃", name: "Odeur de Plastique", 
        cause: "Résidus de fabrication sur les revêtements. C'est normal au début.", 
        solution: "Faites un cycle à vide à 200°C pendant 15-20 min avec un demi-citron ou un bol d'eau et de vinaigre. Nettoyez à froid."
      },
      { 
        id: "nourriture-brulee", emoji: "🔥", name: "Brûlé dehors, cru dedans", 
        cause: "Température trop élevée ou panier trop plein. L'air ne circule pas.", 
        solution: "Baissez la température de 20°C par rapport au four et cuisez plus longtemps. Ne remplissez jamais à plus des 3/4."
      },
      { 
        id: "nourriture-vole", emoji: "🌪️", name: "Nourriture qui vole", 
        cause: "Aliments légers (ex. fromage, papier cuisson vide) aspirés par le ventilateur.", 
        solution: "Utilisez des cure-dents pour fixer les aliments légers. Ne mettez JAMAIS de papier cuisson sans aliments lourds dessus."
      }
    ]
  }
} as const;
