// Guide dedicate ai cibi più cercati ("riscaldare pane friggitrice ad aria",
// "reheat pizza air fryer"...). Ogni guida ha un titolo con la ricerca esatta,
// tre passaggi e l'errore da evitare. Tempi e temperature coincidono con la
// tabella della pagina (riscaldare.ts).

export interface ReheatGuide {
  id: string;
  emoji: string;
  h2: string;
  summary: string;
  steps: string[];
  avoid: string;
}

export const riscaldareGuidesTitle = {
  it: 'Guide rapide per i cibi più comuni',
  en: 'Quick guides for the most common foods',
  es: 'Guías rápidas para los alimentos más comunes',
  fr: 'Guides rapides pour les aliments les plus courants',
} as const;

export const riscaldareAvoidLabel = {
  it: 'Errore da evitare:',
  en: 'Mistake to avoid:',
  es: 'Error a evitar:',
  fr: 'Erreur à éviter :',
} as const;

export const riscaldareGuides: Record<'it' | 'en' | 'es' | 'fr', ReheatGuide[]> = {
  it: [
    {
      id: 'pizza', emoji: '🍕',
      h2: 'Come riscaldare la pizza in friggitrice ad aria',
      summary: 'Bastano 3-4 minuti a 170°C: la base torna croccante e la mozzarella si scioglie di nuovo, senza l’effetto gommoso del microonde.',
      steps: [
        'Togli la pizza dal frigo qualche minuto prima e spruzza qualche goccia d’acqua sul cornicione.',
        'Disponi le fette in un solo strato nel cestello, senza sovrapporle.',
        'Riscalda a 170°C per 3-4 minuti; per la pizza molto farcita aggiungi 1 minuto.',
      ],
      avoid: 'impilare le fette: la parte coperta resta fredda e molle.',
    },
    {
      id: 'pane', emoji: '🥖',
      h2: 'Come riscaldare il pane in friggitrice ad aria',
      summary: 'Pane, panini e focaccia tornano fragranti in 2-4 minuti a 160-170°C. È il modo più rapido per recuperare il pane del giorno prima.',
      steps: [
        'Se il pane è raffermo, passalo velocemente sotto l’acqua o spruzzalo sulla crosta.',
        'Taglia le pagnotte grandi a metà o a fette, così si scaldano anche all’interno.',
        'Riscalda a 160-170°C per 2-4 minuti: 2 per le fette, 4 per panini interi e focaccia.',
      ],
      avoid: 'temperature sopra i 180°C: la crosta brucia prima che la mollica si scaldi.',
    },
    {
      id: 'patatine', emoji: '🍟',
      h2: 'Come riscaldare le patatine fritte in friggitrice ad aria',
      summary: 'Le patatine avanzate tornano croccanti in 4-5 minuti a 180°C, quasi come appena fritte.',
      steps: [
        'Distribuisci le patatine nel cestello in uno strato sottile.',
        'Se sono molto asciutte, aggiungi una leggera spruzzata d’olio.',
        'Riscalda a 180°C per 4-5 minuti, scuotendo il cestello a metà tempo.',
      ],
      avoid: 'riempire troppo il cestello: l’aria non circola e le patatine restano molli.',
    },
    {
      id: 'pollo', emoji: '🍗',
      h2: 'Come riscaldare il pollo in friggitrice ad aria',
      summary: 'Pollo arrosto, cosce e pollo fritto si scaldano in 5-6 minuti a 170°C restando succosi dentro e con la pelle croccante.',
      steps: [
        'Lascia il pollo a temperatura ambiente per 10 minuti; i pezzi grandi tagliali a metà.',
        'Disponili in un solo strato, con la pelle verso l’alto.',
        'Riscalda a 170°C per 5-6 minuti, girandoli a metà; vicino all’osso deve arrivare a 74°C.',
      ],
      avoid: 'alzare la temperatura per fare prima: fuori si secca e vicino all’osso resta freddo.',
    },
    {
      id: 'lasagne', emoji: '🍝',
      h2: 'Come riscaldare lasagne e pasta al forno in friggitrice ad aria',
      summary: 'Le porzioni di lasagne e pasta al forno si scaldano in 6-8 minuti a 160°C dentro una teglietta adatta, con la crosticina di nuovo dorata.',
      steps: [
        'Metti la porzione in una teglietta o pirofila che entra nel cestello.',
        'Se è asciutta, aggiungi un cucchiaio di sugo o d’acqua ai bordi.',
        'Riscalda a 160°C per 6-8 minuti; copri con alluminio ben fissato se la superficie scurisce troppo.',
      ],
      avoid: 'mettere la porzione direttamente sulla griglia: il condimento cola e brucia sul fondo.',
    },
    {
      id: 'arancini', emoji: '🍘',
      h2: 'Come riscaldare arancini e supplì in friggitrice ad aria',
      summary: 'Arancini, supplì e crocchette ritrovano la panatura croccante in 5-7 minuti a 180°C, con il cuore di nuovo caldo e filante.',
      steps: [
        'Togli gli arancini dal frigo 10 minuti prima.',
        'Disponili distanziati nel cestello; quelli grandi si possono tagliare a metà.',
        'Riscalda a 180°C per 5-7 minuti, girandoli a metà tempo.',
      ],
      avoid: 'riscaldarli ancora freddi di frigo: la panatura scurisce prima che il ripieno si scaldi.',
    },
  ],
  en: [
    {
      id: 'pizza', emoji: '🍕',
      h2: 'How to reheat pizza in an air fryer',
      summary: 'Just 3-4 minutes at 340°F (170°C): the crust turns crispy again and the cheese melts, with none of the rubbery texture a microwave gives.',
      steps: [
        'Take the pizza out of the fridge a few minutes early and sprinkle a few drops of water on the crust.',
        'Lay the slices in a single layer in the basket, without stacking them.',
        'Reheat at 340°F (170°C) for 3-4 minutes; add 1 minute for heavily topped pizza.',
      ],
      avoid: 'stacking slices: the covered part stays cold and soggy.',
    },
    {
      id: 'bread', emoji: '🥖',
      h2: 'How to reheat bread in an air fryer',
      summary: 'Bread, rolls and focaccia become fresh and crusty again in 2-4 minutes at 320-340°F (160-170°C), the fastest way to revive day-old bread.',
      steps: [
        'If the bread is stale, run it quickly under the tap or mist the crust with water.',
        'Cut large loaves in half or into slices so the inside warms through.',
        'Reheat at 320-340°F (160-170°C) for 2-4 minutes: 2 for slices, 4 for whole rolls and focaccia.',
      ],
      avoid: 'going above 360°F (180°C): the crust burns before the crumb is warm.',
    },
    {
      id: 'fries', emoji: '🍟',
      h2: 'How to reheat fries in an air fryer',
      summary: 'Leftover fries get crispy again in 4-5 minutes at 360°F (180°C), almost like freshly fried.',
      steps: [
        'Spread the fries in a thin layer in the basket.',
        'If they look very dry, add a light spray of oil.',
        'Reheat at 360°F (180°C) for 4-5 minutes, shaking the basket halfway.',
      ],
      avoid: 'overfilling the basket: air cannot circulate and the fries stay limp.',
    },
    {
      id: 'chicken', emoji: '🍗',
      h2: 'How to reheat chicken in an air fryer',
      summary: 'Roast chicken, chicken legs and fried chicken reheat in 5-6 minutes at 340°F (170°C), juicy inside with crispy skin.',
      steps: [
        'Let the chicken sit at room temperature for 10 minutes; cut large pieces in half.',
        'Arrange them in a single layer, skin side up.',
        'Reheat at 340°F (170°C) for 5-6 minutes, turning halfway; near the bone it should reach 165°F (74°C).',
      ],
      avoid: 'raising the temperature to save time: the outside dries out while the bone area stays cold.',
    },
    {
      id: 'lasagna', emoji: '🍝',
      h2: 'How to reheat lasagna and baked pasta in an air fryer',
      summary: 'Portions of lasagna and baked pasta reheat in 6-8 minutes at 320°F (160°C) in a small oven-safe dish, with a golden top again.',
      steps: [
        'Put the portion in a small dish or ramekin that fits in the basket.',
        'If it looks dry, add a spoonful of sauce or water around the edges.',
        'Reheat at 320°F (160°C) for 6-8 minutes; cover with well-secured foil if the top browns too fast.',
      ],
      avoid: 'placing the portion directly on the grill plate: the sauce drips and burns underneath.',
    },
    {
      id: 'arancini', emoji: '🍘',
      h2: 'How to reheat arancini and croquettes in an air fryer',
      summary: 'Arancini, supplì and croquettes get their crispy coating back in 5-7 minutes at 360°F (180°C), hot and melty in the middle.',
      steps: [
        'Take them out of the fridge 10 minutes before reheating.',
        'Space them out in the basket; cut large ones in half.',
        'Reheat at 360°F (180°C) for 5-7 minutes, turning halfway.',
      ],
      avoid: 'reheating them fridge-cold: the coating darkens before the filling warms up.',
    },
  ],
  es: [
    {
      id: 'pizza', emoji: '🍕',
      h2: 'Cómo recalentar pizza en freidora de aire',
      summary: 'Bastan 3-4 minutos a 170°C: la base vuelve a estar crujiente y el queso se funde de nuevo, sin la textura gomosa del microondas.',
      steps: [
        'Saca la pizza de la nevera unos minutos antes y echa unas gotas de agua en el borde.',
        'Coloca las porciones en una sola capa en la cesta, sin apilarlas.',
        'Recalienta a 170°C durante 3-4 minutos; añade 1 minuto si lleva muchos ingredientes.',
      ],
      avoid: 'apilar las porciones: la parte tapada queda fría y blanda.',
    },
    {
      id: 'pan', emoji: '🥖',
      h2: 'Cómo recalentar pan en freidora de aire',
      summary: 'El pan, los panecillos y la focaccia vuelven a estar crujientes en 2-4 minutos a 160-170°C: la forma más rápida de recuperar el pan del día anterior.',
      steps: [
        'Si el pan está duro, pásalo rápidamente bajo el grifo o rocía la corteza con agua.',
        'Corta las piezas grandes por la mitad o en rebanadas para que se calienten por dentro.',
        'Recalienta a 160-170°C durante 2-4 minutos: 2 para rebanadas, 4 para panecillos enteros y focaccia.',
      ],
      avoid: 'superar los 180°C: la corteza se quema antes de que la miga se caliente.',
    },
    {
      id: 'patatas', emoji: '🍟',
      h2: 'Cómo recalentar patatas fritas en freidora de aire',
      summary: 'Las patatas fritas que sobran vuelven a estar crujientes en 4-5 minutos a 180°C, casi como recién hechas.',
      steps: [
        'Reparte las patatas en una capa fina en la cesta.',
        'Si están muy secas, añade un ligero pulverizado de aceite.',
        'Recalienta a 180°C durante 4-5 minutos, agitando la cesta a mitad de tiempo.',
      ],
      avoid: 'llenar demasiado la cesta: el aire no circula y las patatas quedan blandas.',
    },
    {
      id: 'pollo', emoji: '🍗',
      h2: 'Cómo recalentar pollo en freidora de aire',
      summary: 'El pollo asado, los muslos y el pollo frito se recalientan en 5-6 minutos a 170°C, jugosos por dentro y con la piel crujiente.',
      steps: [
        'Deja el pollo 10 minutos a temperatura ambiente; corta por la mitad las piezas grandes.',
        'Colócalas en una sola capa, con la piel hacia arriba.',
        'Recalienta a 170°C durante 5-6 minutos, dándoles la vuelta a la mitad; junto al hueso debe llegar a 74°C.',
      ],
      avoid: 'subir la temperatura para ir más rápido: por fuera se seca y junto al hueso sigue frío.',
    },
    {
      id: 'lasana', emoji: '🍝',
      h2: 'Cómo recalentar lasaña y pasta al horno en freidora de aire',
      summary: 'Las porciones de lasaña y pasta al horno se recalientan en 6-8 minutos a 160°C en un recipiente apto, con la superficie de nuevo dorada.',
      steps: [
        'Pon la porción en un recipiente pequeño que quepa en la cesta.',
        'Si está seca, añade una cucharada de salsa o de agua por los bordes.',
        'Recalienta a 160°C durante 6-8 minutos; cubre con papel de aluminio bien sujeto si se dora demasiado.',
      ],
      avoid: 'ponerla directamente sobre la rejilla: la salsa gotea y se quema en el fondo.',
    },
    {
      id: 'croquetas', emoji: '🍘',
      h2: 'Cómo recalentar croquetas y arancini en freidora de aire',
      summary: 'Croquetas, arancini y supplì recuperan el rebozado crujiente en 5-7 minutos a 180°C, con el interior caliente de nuevo.',
      steps: [
        'Sácalas de la nevera 10 minutos antes.',
        'Colócalas separadas en la cesta; las grandes se pueden cortar por la mitad.',
        'Recalienta a 180°C durante 5-7 minutos, dándoles la vuelta a mitad de tiempo.',
      ],
      avoid: 'recalentarlas recién sacadas de la nevera: el rebozado se oscurece antes de que el relleno se caliente.',
    },
  ],
  fr: [
    {
      id: 'pizza', emoji: '🍕',
      h2: 'Comment réchauffer une pizza au air fryer',
      summary: 'Il suffit de 3 à 4 minutes à 170°C : la pâte redevient croustillante et le fromage fond à nouveau, sans l’effet caoutchouteux du micro-ondes.',
      steps: [
        'Sortez la pizza du réfrigérateur quelques minutes avant et versez quelques gouttes d’eau sur la croûte.',
        'Disposez les parts en une seule couche dans le panier, sans les superposer.',
        'Réchauffez à 170°C pendant 3 à 4 minutes ; ajoutez 1 minute pour une pizza très garnie.',
      ],
      avoid: 'superposer les parts : la partie couverte reste froide et molle.',
    },
    {
      id: 'pain', emoji: '🥖',
      h2: 'Comment réchauffer du pain au air fryer',
      summary: 'Le pain, les petits pains et la focaccia redeviennent croustillants en 2 à 4 minutes à 160-170°C : la façon la plus rapide de sauver le pain de la veille.',
      steps: [
        'Si le pain est rassis, passez-le rapidement sous l’eau ou vaporisez la croûte.',
        'Coupez les grosses miches en deux ou en tranches pour qu’elles chauffent à cœur.',
        'Réchauffez à 160-170°C pendant 2 à 4 minutes : 2 pour des tranches, 4 pour des petits pains entiers ou de la focaccia.',
      ],
      avoid: 'dépasser 180°C : la croûte brûle avant que la mie soit chaude.',
    },
    {
      id: 'frites', emoji: '🍟',
      h2: 'Comment réchauffer des frites au air fryer',
      summary: 'Les frites restantes redeviennent croustillantes en 4 à 5 minutes à 180°C, presque comme si elles sortaient de la friteuse.',
      steps: [
        'Étalez les frites en une couche fine dans le panier.',
        'Si elles sont très sèches, ajoutez une légère pulvérisation d’huile.',
        'Réchauffez à 180°C pendant 4 à 5 minutes en secouant le panier à mi-temps.',
      ],
      avoid: 'trop remplir le panier : l’air ne circule pas et les frites restent molles.',
    },
    {
      id: 'poulet', emoji: '🍗',
      h2: 'Comment réchauffer du poulet au air fryer',
      summary: 'Le poulet rôti, les cuisses et le poulet frit se réchauffent en 5 à 6 minutes à 170°C, juteux à l’intérieur avec la peau croustillante.',
      steps: [
        'Laissez le poulet 10 minutes à température ambiante ; coupez les gros morceaux en deux.',
        'Disposez-les en une seule couche, peau vers le haut.',
        'Réchauffez à 170°C pendant 5 à 6 minutes en les retournant à mi-temps ; près de l’os, il doit atteindre 74°C.',
      ],
      avoid: 'augmenter la température pour aller plus vite : l’extérieur se dessèche et l’os reste froid.',
    },
    {
      id: 'lasagnes', emoji: '🍝',
      h2: 'Comment réchauffer des lasagnes et des pâtes au four au air fryer',
      summary: 'Les portions de lasagnes et de gratin de pâtes se réchauffent en 6 à 8 minutes à 160°C dans un petit plat adapté, avec le dessus à nouveau doré.',
      steps: [
        'Placez la portion dans un petit plat qui entre dans le panier.',
        'Si elle est sèche, ajoutez une cuillère de sauce ou d’eau sur les bords.',
        'Réchauffez à 160°C pendant 6 à 8 minutes ; couvrez d’aluminium bien fixé si le dessus brunit trop.',
      ],
      avoid: 'poser la portion directement sur la grille : la sauce coule et brûle au fond.',
    },
    {
      id: 'croquettes', emoji: '🍘',
      h2: 'Comment réchauffer des croquettes et des arancini au air fryer',
      summary: 'Croquettes, arancini et supplì retrouvent leur panure croustillante en 5 à 7 minutes à 180°C, avec un cœur de nouveau chaud et fondant.',
      steps: [
        'Sortez-les du réfrigérateur 10 minutes avant.',
        'Espacez-les dans le panier ; coupez les plus gros en deux.',
        'Réchauffez à 180°C pendant 5 à 7 minutes en les retournant à mi-temps.',
      ],
      avoid: 'les réchauffer sortis du réfrigérateur : la panure brunit avant que la farce soit chaude.',
    },
  ],
};
