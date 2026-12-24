// Categorie e raccolte delle ricette: unica fonte per nomi, slug e testi nelle 4 lingue.
//
// - Gli id delle categorie sono i valori del campo `category` nei dati delle ricette
//   (scritti da scripts/recipes/set-category.py). Gli id delle raccolte sono calcolati
//   dai dati in src/lib/recipe-categories.ts.
// - Nei testi non ci sono numeri scritti a mano: {n} diventa il numero di ricette in build,
//   gradi, minuti e kcal stanno nel riquadro "In numeri", calcolato dai dati.
// - title senza marchio: " | Crispissimo" lo aggiunge la pagina se resta entro 60 caratteri.

export type Lang = 'it' | 'en' | 'es' | 'fr';
export const LANGS: Lang[] = ['it', 'en', 'es', 'fr'];

export const CATEGORY_IDS = ['carne', 'pollo', 'pesce', 'patate', 'verdure', 'pane-pizza', 'uova-formaggi', 'antipasti-snack', 'dolci'] as const;
export const COLLECTION_IDS = ['veloci', 'leggere'] as const;
export type CategoryId = (typeof CATEGORY_IDS)[number];
export type CollectionId = (typeof COLLECTION_IDS)[number];
export type GroupId = CategoryId | CollectionId;
export const GROUP_IDS: GroupId[] = [...CATEGORY_IDS, ...COLLECTION_IDS];

export const GROUP_EMOJI: Record<GroupId, string> = {
  carne: '🥩', pollo: '🍗', pesce: '🐟', patate: '🥔', verdure: '🥦', 'pane-pizza': '🍕',
  'uova-formaggi': '🧀', 'antipasti-snack': '🍢', dolci: '🧁', veloci: '⏱️', leggere: '🥗',
};

export interface GroupText {
  slug: string;
  /** Nome completo: recipeCategory nei dati strutturati, breadcrumb, menu, card dell'indice. */
  name: string;
  /** Nome breve per i filtri della home. */
  short: string;
  /** Link in fondo alle ricette: "Tutte le ricette di carne". */
  all: string;
  title: string;
  h1: string;
  description: string;
  intro: string[];
}

export const GROUP_TEXT: Record<Lang, Record<GroupId, GroupText>> = {
  it: {
    carne: {
      slug: 'carne', name: 'Carne', short: 'Carne', all: 'Tutte le ricette di carne',
      title: 'Ricette di Carne in Friggitrice ad Aria',
      h1: 'Ricette di carne in friggitrice ad aria',
      description: '{n} ricette di carne in friggitrice ad aria: bistecche, polpette, arrosti, costolette e salsicce, con gradi, minuti e calorie per porzione.',
      intro: [
        'Bistecche, polpette, arrosti, costolette, hamburger e salsicce: con la carne la friggitrice ad aria dà il meglio, perché l’aria calda asciuga la superficie e forma la crosticina senza bisogno di molto olio. Prima di cuocere tampona bene i pezzi con carta da cucina e lasciali fuori dal frigorifero per qualche minuto: la carne fredda e umida si lessa invece di dorarsi.',
        'Disponi i pezzi in un solo strato, con un po’ di spazio tra uno e l’altro, e girali a metà cottura. Per arrosti e tagli spessi non fidarti solo del tempo: un termometro da cucina al cuore toglie ogni dubbio. A fine cottura lascia riposare la carne prima di tagliarla, così i succhi restano dentro.',
      ],
    },
    pollo: {
      slug: 'pollo', name: 'Pollo e tacchino', short: 'Pollo', all: 'Tutte le ricette di pollo e tacchino',
      title: 'Ricette di Pollo in Friggitrice ad Aria',
      h1: 'Ricette di pollo e tacchino in friggitrice ad aria',
      description: '{n} ricette di pollo e tacchino in friggitrice ad aria: ali, cosce, petto, cotolette e pollo intero, con gradi, minuti e calorie.',
      intro: [
        'Ali croccanti, cosce speziate, petto morbido, cotolette e pollo intero: qui trovi tutte le ricette con pollo e tacchino. Il segreto della pelle croccante è partire da pezzi asciutti: tamponali bene e aggiungi solo un velo d’olio. Il petto è magro e si asciuga in fretta, quindi una marinatura con yogurt, limone o latticello aiuta a tenerlo tenero.',
        'Le salse dolci, come miele, ketchup o barbecue, bruciano facilmente: spennellale solo negli ultimi minuti. Pollo e tacchino vanno sempre cotti fino al centro. Controlla il punto più spesso, vicino all’osso, con un termometro da cucina e verifica che i succhi siano trasparenti prima di portare in tavola.',
      ],
    },
    pesce: {
      slug: 'pesce', name: 'Pesce e frutti di mare', short: 'Pesce', all: 'Tutte le ricette di pesce',
      title: 'Ricette di Pesce in Friggitrice ad Aria',
      h1: 'Ricette di pesce e frutti di mare in friggitrice ad aria',
      description: '{n} ricette di pesce in friggitrice ad aria: salmone, merluzzo, gamberi, calamari e fritture leggere, con gradi, minuti e calorie.',
      intro: [
        'Salmone, merluzzo, orata, gamberi, calamari e fritture miste: il pesce cuoce in fretta e in friggitrice ad aria sporca poco e lascia meno odore in cucina. Asciugalo sempre con cura, soprattutto se era surgelato, perché l’acqua in superficie impedisce alla panatura di diventare croccante.',
        'Per i filetti delicati usa un foglio di carta forno forata o ungi leggermente il cestello: si staccano senza rompersi. Con gamberi e calamari basta poco per passare da teneri a gommosi, quindi controllali qualche istante prima della fine. Infarina e pana solo all’ultimo momento, scuoti via l’eccesso e aggiungi il succo di limone dopo la cottura, non prima, per non bagnare la crosta.',
      ],
    },
    patate: {
      slug: 'patate', name: 'Patate', short: 'Patate', all: 'Tutte le ricette di patate',
      title: 'Patate in Friggitrice ad Aria: Tutte le Ricette',
      h1: 'Patate in friggitrice ad aria: tutte le ricette',
      description: '{n} ricette di patate in friggitrice ad aria: patatine fritte, spicchi, patate al forno, hasselback e chips, con gradi, minuti e calorie.',
      intro: [
        'Patatine fritte, spicchi, cubetti al rosmarino, chips, crocchette e patate intere: sono il motivo per cui molti comprano una friggitrice ad aria. Se parti da patate fresche, tagliale tutte della stessa misura, sciacquale in acqua fredda per togliere l’amido e asciugale molto bene: è il passaggio che fa la differenza tra croccanti e molli.',
        'Non riempire troppo il cestello e scuotilo più volte durante la cottura, così l’aria arriva su tutti i lati. L’olio serve, ma ne basta poco, distribuito in modo uniforme. Il sale va alla fine, perché richiama acqua. Le patatine surgelate sono già prefritte: vanno nel cestello ancora congelate e di solito senza altro olio.',
      ],
    },
    verdure: {
      slug: 'verdure', name: 'Verdure e contorni', short: 'Verdure', all: 'Tutte le ricette di verdure e contorni',
      title: 'Verdure in Friggitrice ad Aria: Ricette e Contorni',
      h1: 'Verdure e contorni in friggitrice ad aria',
      description: '{n} ricette di verdure in friggitrice ad aria: zucchine, melanzane, carciofi, broccoli e peperoni, con gradi, minuti e calorie per porzione.',
      intro: [
        'Zucchine, melanzane, carciofi, cavolfiore, broccoli, peperoni, funghi e asparagi: in friggitrice ad aria le verdure si arrostiscono ai bordi e restano morbide dentro, senza accendere il forno. Tagliale in pezzi simili tra loro e condiscile in una ciotola con poco olio, mescolando bene: le parti rimaste asciutte tendono a bruciare.',
        'Le verdure ricche d’acqua, come zucchine e melanzane, vengono meglio in piccole quantità e ben distanziate. Quelle a foglia, come il cavolo nero, sono leggere e la ventola può sollevarle: tienile ferme con una griglietta adatta al cestello. Aglio, erbe secche e formaggio grattugiato si scuriscono presto, quindi aggiungili verso la fine. Il sale rende di più a cottura terminata.',
      ],
    },
    'pane-pizza': {
      slug: 'pane-pizza', name: 'Pane, pizza e torte salate', short: 'Pane e pizza', all: 'Tutte le ricette di pane, pizza e torte salate',
      title: 'Pane, Pizza e Torte Salate in Friggitrice ad Aria',
      h1: 'Pane, pizza e torte salate in friggitrice ad aria',
      description: '{n} ricette di pane, pizza e torte salate in friggitrice ad aria: focacce, mini pizze, panzerotti e rustici, con gradi, minuti e calorie.',
      intro: [
        'Focacce, mini pizze, panzerotti, bruschette, casatiello e torte salate: per le piccole porzioni la friggitrice ad aria sostituisce bene il forno, perché si scalda in fretta. Misura prima il cestello e scegli una teglia o uno stampo che lasci passare l’aria ai lati: se il fondo è chiuso, la base resta pallida e umida.',
        'La ventola asciuga e colora presto la superficie. Se l’impasto è alto, copri la parte superiore con un foglio di alluminio ben fissato quando è già dorata e lascia finire la cottura all’interno. Metti la mozzarella ben scolata e solo negli ultimi minuti sulle pizze. Per la pasta sfoglia, spennella con uovo e bucherella la base, così cresce in modo uniforme.',
      ],
    },
    'uova-formaggi': {
      slug: 'uova-formaggi', name: 'Uova e formaggi', short: 'Uova e formaggi', all: 'Tutte le ricette con uova e formaggi',
      title: 'Uova e Formaggi in Friggitrice ad Aria: Ricette',
      h1: 'Ricette con uova e formaggi in friggitrice ad aria',
      description: '{n} ricette con uova e formaggi in friggitrice ad aria: frittate, mozzarella fritta, halloumi e toast filanti, con gradi, minuti e calorie.',
      intro: [
        'Frittate, uova in cocotte, mozzarella impanata, halloumi e toast filanti: ricette semplici, buone per un pranzo veloce o una colazione salata. Per le uova sbattute serve sempre uno stampo adatto al forno, leggermente unto: riempilo solo in parte, perché il composto cresce e poi si sgonfia quando lo tiri fuori.',
        'Con i formaggi il rischio è che escano dalla panatura. Usa pezzi ben freddi, meglio ancora se passati in freezer dopo averli impanati, e fai una doppia passata nell’uovo e nel pangrattato, senza lasciare punti scoperti. Controlla spesso verso la fine: appena la crosta è dorata sono pronti, e pochi istanti in più bastano a farli sciogliere nel cestello.',
      ],
    },
    'antipasti-snack': {
      slug: 'antipasti-snack', name: 'Antipasti e snack', short: 'Antipasti e snack', all: 'Tutte le ricette di antipasti e snack',
      title: 'Antipasti e Snack in Friggitrice ad Aria: Ricette',
      h1: 'Antipasti e snack in friggitrice ad aria',
      description: '{n} ricette di antipasti e snack in friggitrice ad aria: arancini, olive ascolane, samosa e ceci croccanti, con gradi, minuti e calorie.',
      intro: [
        'Arancini e supplì, olive ascolane, samosa, empanadas, rustici, ceci croccanti: tutto quello che si mangia con le mani, dall’aperitivo alla festa. Sono ricette pensate per essere servite calde, quindi conviene preparare e impanare in anticipo, tenere tutto in frigorifero e cuocere poco prima che arrivino gli ospiti.',
        'Cuoci un giro alla volta, con i pezzi distanziati. Se ne servono molti, tieni i primi in forno tiepido mentre finisci gli altri: coperti con un piatto diventerebbero molli. Una leggera spruzzata d’olio sulla panatura aiuta la doratura. Per legumi e castagne scuoti spesso il cestello, perché i pezzi piccoli si scuriscono in modo irregolare.',
      ],
    },
    dolci: {
      slug: 'dolci', name: 'Dolci', short: 'Dolci', all: 'Tutte le ricette di dolci',
      title: 'Dolci in Friggitrice ad Aria: Ricette Facili',
      h1: 'Dolci in friggitrice ad aria',
      description: '{n} ricette di dolci in friggitrice ad aria: muffin, torte, biscotti, cornetti e dolci delle feste, con gradi, minuti e calorie per porzione.',
      intro: [
        'Muffin, torte piccole, biscotti, cornetti ripieni, castagnole e dolci delle feste: in friggitrice ad aria vengono bene soprattutto gli impasti in formato ridotto. Scegli stampi più bassi del cestello e riempili solo in parte, perché la lievitazione porta la superficie vicino alla resistenza e il rischio è che si scurisca prima che l’interno sia cotto.',
        'Se adatti una ricetta pensata per il forno, abbassa un po’ la temperatura e inizia a controllare prima del tempo indicato. La prova dello stecchino vale anche qui: infilalo al centro e sforna quando esce asciutto. Lascia raffreddare i dolci su una griglia, fuori dal cestello, altrimenti il vapore ammorbidisce la base. Zucchero a velo e glasse vanno messi solo a dolce freddo.',
      ],
    },
    veloci: {
      slug: 'veloci', name: 'Ricette veloci', short: 'Veloci (≤20 min)', all: 'Tutte le ricette veloci',
      title: 'Ricette Veloci in Friggitrice ad Aria: 20 Minuti',
      h1: 'Ricette veloci in friggitrice ad aria, pronte in 20 minuti',
      description: '{n} ricette in friggitrice ad aria pronte in 20 minuti al massimo, preparazione e cottura comprese: carne, pesce, verdure e snack.',
      intro: [
        'Qui trovi solo le ricette che, tra preparazione e cottura, si chiudono in 20 minuti al massimo. Abbiamo sommato i due tempi di ogni ricetta: se manca il tempo di preparazione, la ricetta non compare, perché non potremmo garantire il totale.',
        'Per stare davvero nei tempi, accendi la friggitrice ad aria mentre prepari gli ingredienti: molti modelli hanno bisogno di qualche minuto per scaldarsi. Taglia tutto in pezzi piccoli e simili tra loro, così cuociono insieme, e lascia spazio nel cestello: due giri rapidi sono spesso più veloci di un cestello pieno, che cuoce male e va prolungato. Tieni sempre pronti pangrattato, spezie e uno spruzzino d’olio.',
      ],
    },
    leggere: {
      slug: 'leggere', name: 'Ricette leggere', short: 'Leggere (≤300 kcal)', all: 'Tutte le ricette leggere',
      title: 'Ricette Leggere in Friggitrice ad Aria: 300 kcal',
      h1: 'Ricette leggere in friggitrice ad aria, fino a 300 kcal',
      description: '{n} ricette leggere in friggitrice ad aria, fino a 300 kcal per porzione: verdure, pesce, carne e snack con valori nutrizionali indicati.',
      intro: [
        'Questa raccolta riunisce le ricette che non superano 300 kcal per porzione, secondo i valori nutrizionali indicati in ogni pagina. Sono valori medi: cambiano con la marca degli ingredienti, il peso reale delle porzioni e la quantità d’olio che usi, quindi prendili come riferimento e non come misura esatta.',
        'La friggitrice ad aria aiuta perché basta un velo d’olio al posto dell’immersione. Uno spruzzino lo distribuisce meglio di un cucchiaio. Attenzione a ciò che accompagna il piatto: salse, formaggio e pane possono pesare più della ricetta stessa. Per un pasto completo abbina una ricetta di pesce o carne magra a un contorno di verdure, scegliendo dalla lista qui sotto.',
      ],
    },
  },

  en: {
    carne: {
      slug: 'meat', name: 'Meat', short: 'Meat', all: 'All meat recipes',
      title: 'Air Fryer Meat Recipes: Beef, Pork and Lamb',
      h1: 'Air fryer meat recipes',
      description: '{n} air fryer meat recipes: steaks, meatballs, roasts, chops, burgers and sausages, with temperature, cook time and calories per serving.',
      intro: [
        'Steaks, meatballs, roasts, chops, burgers and sausages: meat is where the air fryer really shines, because hot moving air dries the surface and builds a crust without much oil. Pat every piece dry with paper towels before cooking and take it out of the fridge a few minutes ahead. Cold, damp meat steams instead of browning.',
        'Arrange the pieces in a single layer with a little space between them, and turn them halfway through. For roasts and thick cuts, do not rely on time alone: a kitchen thermometer in the center removes any doubt. Let the meat rest before slicing, so the juices stay inside instead of running onto the board.',
      ],
    },
    pollo: {
      slug: 'chicken', name: 'Chicken and turkey', short: 'Chicken', all: 'All chicken and turkey recipes',
      title: 'Air Fryer Chicken Recipes: Wings, Thighs, Breast',
      h1: 'Air fryer chicken and turkey recipes',
      description: '{n} air fryer chicken and turkey recipes: wings, thighs, breast, cutlets and whole chicken, with temperature, cook time and calories.',
      intro: [
        'Crispy wings, spiced thighs, juicy breast, cutlets and whole chicken: this page gathers all our chicken and turkey recipes. Crisp skin starts with dry pieces, so pat them well and add only a light coat of oil. Breast is lean and dries out quickly, which is why a marinade with yogurt, lemon or buttermilk helps keep it tender.',
        'Sweet sauces such as honey, ketchup or barbecue burn easily, so brush them on only in the last few minutes. Poultry must always be cooked all the way through. Check the thickest part, close to the bone, with a kitchen thermometer, and make sure the juices run clear before you serve it.',
      ],
    },
    pesce: {
      slug: 'fish-seafood', name: 'Fish and seafood', short: 'Fish', all: 'All fish and seafood recipes',
      title: 'Air Fryer Fish and Seafood Recipes',
      h1: 'Air fryer fish and seafood recipes',
      description: '{n} air fryer fish and seafood recipes: salmon, cod, shrimp, calamari and fish tacos, with temperature, cook time and calories per serving.',
      intro: [
        'Salmon, cod, sea bream, shrimp, calamari and mixed fried fish: seafood cooks fast, and in an air fryer it makes less mess and leaves less smell in the kitchen. Always dry it carefully, especially if it was frozen, because water on the surface keeps the breading from turning crisp.',
        'For delicate fillets, use perforated parchment paper or lightly oil the basket so they lift out in one piece. Shrimp and calamari go from tender to rubbery in moments, so check them just before the time is up. Flour or bread the fish at the last minute, shake off the excess and add lemon juice after cooking, not before, to keep the crust dry.',
      ],
    },
    patate: {
      slug: 'potatoes', name: 'Potatoes', short: 'Potatoes', all: 'All potato recipes',
      title: 'Air Fryer Potato Recipes: Fries, Wedges, Baked',
      h1: 'Air fryer potato recipes',
      description: '{n} air fryer potato recipes: fries, wedges, baked potatoes, hasselback, chips and hash browns, with temperature, cook time and calories.',
      intro: [
        'Fries, wedges, rosemary cubes, chips, croquettes and whole baked potatoes: they are the reason many people buy an air fryer. If you start with fresh potatoes, cut them all to the same size, rinse them in cold water to remove the starch and dry them very well. That step decides whether they turn out crisp or limp.',
        'Do not overfill the basket, and shake it several times while cooking so the air reaches every side. You do need oil, but only a little, spread evenly. Add salt at the end, because it draws out water. Frozen fries are already par-fried: they go into the basket straight from the freezer and usually need no extra oil.',
      ],
    },
    verdure: {
      slug: 'vegetables', name: 'Vegetables and sides', short: 'Vegetables', all: 'All vegetable and side recipes',
      title: 'Air Fryer Vegetables: Recipes and Side Dishes',
      h1: 'Air fryer vegetables and side dishes',
      description: '{n} air fryer vegetable recipes: zucchini, eggplant, broccoli, cauliflower, peppers and more, with temperature, cook time and calories.',
      intro: [
        'Zucchini, eggplant, artichokes, cauliflower, broccoli, peppers, mushrooms and asparagus: in the air fryer, vegetables roast at the edges and stay soft inside, with no need to turn on the oven. Cut them into similar pieces and toss them in a bowl with a little oil. Any parts left dry tend to burn.',
        'Vegetables with a lot of water, such as zucchini and eggplant, come out better in small batches with plenty of space. Leafy ones like kale are light enough for the fan to lift, so hold them down with a rack that fits your basket. Garlic, dried herbs and grated cheese darken quickly: add them near the end. Season with salt once cooking is done.',
      ],
    },
    'pane-pizza': {
      slug: 'bread-pizza', name: 'Bread, pizza and savory pies', short: 'Bread and pizza', all: 'All bread, pizza and savory pie recipes',
      title: 'Air Fryer Bread, Pizza and Savory Pie Recipes',
      h1: 'Air fryer bread, pizza and savory pies',
      description: '{n} air fryer bread and pizza recipes: focaccia, mini pizzas, stromboli, garlic bread and savory pies, with temperature, cook time and calories.',
      intro: [
        'Focaccia, mini pizzas, stromboli, garlic bread, bagels and savory pies: for small portions the air fryer is a good stand-in for the oven, because it heats up quickly. Measure the basket first and pick a pan that leaves room for air at the sides. If the bottom is sealed off, the base stays pale and damp.',
        'The fan dries and colors the top early. If the dough is thick, cover it with firmly secured foil once it is golden and let the inside finish cooking. On pizza, use well-drained mozzarella and add it only in the last few minutes. For puff pastry, brush with egg and prick the base so it rises evenly.',
      ],
    },
    'uova-formaggi': {
      slug: 'eggs-cheese', name: 'Eggs and cheese', short: 'Eggs and cheese', all: 'All egg and cheese recipes',
      title: 'Air Fryer Egg and Cheese Recipes',
      h1: 'Air fryer egg and cheese recipes',
      description: '{n} air fryer egg and cheese recipes: frittatas, fried mozzarella, halloumi skewers and grilled cheese, with temperature, cook time and calories.',
      intro: [
        'Frittatas, baked eggs, breaded mozzarella, halloumi skewers and grilled cheese: simple recipes for a quick lunch or a savory breakfast. Beaten eggs always need an oven-safe dish, lightly greased. Fill it only part of the way, because the mixture puffs up while cooking and then settles once you take it out.',
        'With cheese, the risk is that it leaks through the breading. Use well-chilled pieces, even better if you freeze them for a while after breading, and coat them twice in egg and breadcrumbs without leaving gaps. Check often near the end: as soon as the crust is golden they are ready, and a few moments too long is enough to melt them into the basket.',
      ],
    },
    'antipasti-snack': {
      slug: 'appetizers-snacks', name: 'Appetizers and snacks', short: 'Appetizers', all: 'All appetizer and snack recipes',
      title: 'Air Fryer Appetizers and Snacks: Easy Recipes',
      h1: 'Air fryer appetizers and snacks',
      description: '{n} air fryer appetizer and snack recipes: rice balls, samosas, empanadas, stuffed olives and crispy chickpeas, with temperature and cook time.',
      intro: [
        'Rice balls, stuffed olives, samosas, empanadas, pigs in a blanket and crispy chickpeas: everything you eat with your hands, from a casual drink to a party. These recipes are best served hot, so shape and bread everything ahead, keep it in the fridge and cook it shortly before your guests arrive.',
        'Cook one batch at a time and leave space between the pieces. If you need a lot, keep the first ones in a warm oven while you finish the rest: covered with a plate, they would turn soft. A light spray of oil on the breading helps it brown. With chickpeas, edamame and chestnuts, shake the basket often, because small pieces color unevenly.',
      ],
    },
    dolci: {
      slug: 'desserts', name: 'Desserts', short: 'Desserts', all: 'All dessert recipes',
      title: 'Air Fryer Desserts: Easy Sweet Recipes',
      h1: 'Air fryer desserts',
      description: '{n} air fryer dessert recipes: muffins, small cakes, cookies, pastries and holiday treats, with temperature, cook time and calories per serving.',
      intro: [
        'Muffins, small cakes, cookies, filled pastries, French toast and holiday treats: the air fryer works best with baking in small sizes. Choose molds that sit lower than the basket and fill them only part of the way. As the batter rises, the top gets close to the heating element and can darken before the center is done.',
        'If you adapt a recipe written for the oven, lower the temperature a little and start checking before the suggested time. The toothpick test works here too: push it into the center and stop when it comes out clean. Cool everything on a rack, out of the basket, or the steam will soften the base. Add powdered sugar and glazes only once cold.',
      ],
    },
    veloci: {
      slug: 'quick', name: 'Quick recipes', short: 'Quick (≤20 min)', all: 'All quick recipes',
      title: 'Quick Air Fryer Recipes Ready in 20 Minutes',
      h1: 'Quick air fryer recipes, ready in 20 minutes',
      description: '{n} air fryer recipes ready in 20 minutes or less, prep and cooking included: meat, fish, vegetables and snacks for busy days.',
      intro: [
        'This page lists only the recipes that take 20 minutes or less from start to finish. We add up the prep time and the cook time of each recipe. If the prep time is missing, the recipe is left out, because we could not promise the total.',
        'To really stay on schedule, switch on the air fryer while you get the ingredients ready: many models need a few minutes to heat up. Cut everything into small, even pieces so they finish together, and leave space in the basket. Two short batches are often faster than one crowded basket, which cooks unevenly and needs extra time. Keep breadcrumbs, spices and an oil sprayer within reach.',
      ],
    },
    leggere: {
      slug: 'light', name: 'Light recipes', short: 'Light (≤300 kcal)', all: 'All light recipes',
      title: 'Light Air Fryer Recipes Under 300 Calories',
      h1: 'Light air fryer recipes, up to 300 kcal',
      description: '{n} light air fryer recipes with up to 300 kcal per serving: vegetables, fish, meat and snacks, each with its nutrition facts.',
      intro: [
        'This collection brings together the recipes that stay within 300 kcal per serving, according to the nutrition facts shown on each page. They are average values: they change with the brand of the ingredients, the real size of your portions and how much oil you use, so treat them as a guide rather than an exact count.',
        'The air fryer helps because a thin film of oil replaces a pan full of it, and a sprayer spreads it better than a spoon. Watch what goes with the dish: sauces, cheese and bread can weigh more than the recipe itself. For a complete meal, pair a fish or lean meat recipe with a vegetable side from the list below.',
      ],
    },
  },

  es: {
    carne: {
      slug: 'carne', name: 'Carne', short: 'Carne', all: 'Todas las recetas de carne',
      title: 'Recetas de Carne en Freidora de Aire',
      h1: 'Recetas de carne en freidora de aire',
      description: '{n} recetas de carne en freidora de aire: filetes, albóndigas, asados, chuletas y salchichas, con grados, minutos y calorías por ración.',
      intro: [
        'Filetes, albóndigas, asados, chuletas, hamburguesas y salchichas: con la carne la freidora de aire da lo mejor de sí, porque el aire caliente seca la superficie y forma una costra sin necesidad de mucho aceite. Antes de cocinar, seca bien las piezas con papel de cocina y sácalas de la nevera unos minutos antes: la carne fría y húmeda se cuece en lugar de dorarse.',
        'Coloca las piezas en una sola capa, con un poco de espacio entre ellas, y dales la vuelta a mitad de cocción. En asados y cortes gruesos no te fíes solo del tiempo: un termómetro de cocina en el centro elimina cualquier duda. Deja reposar la carne antes de cortarla para que los jugos se queden dentro.',
      ],
    },
    pollo: {
      slug: 'pollo', name: 'Pollo y pavo', short: 'Pollo', all: 'Todas las recetas de pollo y pavo',
      title: 'Recetas de Pollo en Freidora de Aire',
      h1: 'Recetas de pollo y pavo en freidora de aire',
      description: '{n} recetas de pollo y pavo en freidora de aire: alitas, muslos, pechuga, empanados y pollo entero, con grados, minutos y calorías.',
      intro: [
        'Alitas crujientes, muslos especiados, pechuga jugosa, filetes empanados y pollo entero: aquí tienes todas las recetas con pollo y pavo. El secreto de una piel crujiente es partir de piezas secas: sécalas bien y añade solo una capa fina de aceite. La pechuga es magra y se reseca enseguida, así que un adobo con yogur, limón o suero de leche ayuda a mantenerla tierna.',
        'Las salsas dulces, como la miel, el kétchup o la barbacoa, se queman con facilidad: ponlas solo en los últimos minutos. El pollo y el pavo deben quedar siempre bien hechos por dentro. Comprueba la parte más gruesa, cerca del hueso, con un termómetro de cocina y asegúrate de que los jugos salgan transparentes antes de servir.',
      ],
    },
    pesce: {
      slug: 'pescado-marisco', name: 'Pescado y marisco', short: 'Pescado', all: 'Todas las recetas de pescado y marisco',
      title: 'Recetas de Pescado en Freidora de Aire',
      h1: 'Recetas de pescado y marisco en freidora de aire',
      description: '{n} recetas de pescado y marisco en freidora de aire: salmón, bacalao, gambas, calamares y frituras ligeras, con grados, minutos y calorías.',
      intro: [
        'Salmón, merluza, dorada, gambas, calamares y frituras variadas: el pescado se hace rápido y en la freidora de aire ensucia poco y deja menos olor en la cocina. Sécalo siempre con cuidado, sobre todo si estaba congelado, porque el agua de la superficie impide que el empanado quede crujiente.',
        'Para los filetes delicados usa papel de horno perforado o engrasa un poco la cesta: así se despegan sin romperse. Las gambas y los calamares pasan de tiernos a gomosos en muy poco tiempo, de modo que revísalos un momento antes del final. Enharina o empana en el último momento, sacude lo que sobre y añade el zumo de limón después de cocinar, no antes, para no mojar la costra.',
      ],
    },
    patate: {
      slug: 'patatas', name: 'Patatas', short: 'Patatas', all: 'Todas las recetas de patatas',
      title: 'Patatas en Freidora de Aire: Todas las Recetas',
      h1: 'Patatas en freidora de aire: todas las recetas',
      description: '{n} recetas de patatas en freidora de aire: fritas, gajos, asadas, hasselback y chips crujientes, con grados, minutos y calorías por ración.',
      intro: [
        'Patatas fritas, gajos, dados con romero, chips, croquetas y patatas enteras: son el motivo por el que mucha gente compra una freidora de aire. Si usas patatas frescas, córtalas todas del mismo tamaño, acláralas con agua fría para quitar el almidón y sécalas muy bien. Ese paso marca la diferencia entre crujientes y blandas.',
        'No llenes demasiado la cesta y agítala varias veces durante la cocción, para que el aire llegue a todos los lados. El aceite hace falta, pero basta con poco y bien repartido. La sal va al final, porque saca el agua. Las patatas congeladas ya vienen prefritas: van a la cesta directamente del congelador y normalmente sin más aceite.',
      ],
    },
    verdure: {
      slug: 'verduras', name: 'Verduras y guarniciones', short: 'Verduras', all: 'Todas las recetas de verduras y guarniciones',
      title: 'Verduras en Freidora de Aire: Recetas Fáciles',
      h1: 'Verduras y guarniciones en freidora de aire',
      description: '{n} recetas de verduras en freidora de aire: calabacín, berenjena, alcachofas, brócoli y pimientos, con grados, minutos y calorías.',
      intro: [
        'Calabacín, berenjena, alcachofas, coliflor, brócoli, pimientos, setas y espárragos: en la freidora de aire las verduras se asan por los bordes y quedan tiernas por dentro, sin encender el horno. Córtalas en trozos parecidos y alíñalas en un bol con un poco de aceite, mezclando bien: las partes que quedan secas tienden a quemarse.',
        'Las verduras con mucha agua, como el calabacín y la berenjena, salen mejor en tandas pequeñas y bien separadas. Las de hoja, como el kale, pesan poco y el ventilador puede levantarlas: sujétalas con una rejilla adecuada para tu cesta. El ajo, las hierbas secas y el queso rallado se oscurecen pronto, así que añádelos hacia el final. La sal, mejor cuando ya estén hechas.',
      ],
    },
    'pane-pizza': {
      slug: 'pan-pizza', name: 'Pan, pizza y tartas saladas', short: 'Pan y pizza', all: 'Todas las recetas de pan, pizza y tartas saladas',
      title: 'Pan, Pizza y Tartas Saladas en Freidora de Aire',
      h1: 'Pan, pizza y tartas saladas en freidora de aire',
      description: '{n} recetas de pan, pizza y tartas saladas en freidora de aire: focaccia, mini pizzas y panes rellenos, con grados, minutos y calorías.',
      intro: [
        'Focaccia, mini pizzas, pan de ajo, tostadas, panes rellenos y tartas saladas: para raciones pequeñas la freidora de aire sustituye bien al horno, porque se calienta enseguida. Mide primero la cesta y elige un molde que deje pasar el aire por los lados: si el fondo queda tapado, la base sale pálida y húmeda.',
        'El ventilador seca y dora pronto la superficie. Si la masa es alta, cubre la parte de arriba con papel de aluminio bien sujeto cuando ya esté dorada y deja que termine de hacerse por dentro. En las pizzas, usa la mozzarella bien escurrida y ponla solo en los últimos minutos. Con el hojaldre, pinta con huevo y pincha la base para que suba de manera uniforme.',
      ],
    },
    'uova-formaggi': {
      slug: 'huevos-queso', name: 'Huevos y queso', short: 'Huevos y queso', all: 'Todas las recetas con huevos y queso',
      title: 'Recetas con Huevos y Queso en Freidora de Aire',
      h1: 'Recetas con huevos y queso en freidora de aire',
      description: '{n} recetas con huevos y queso en freidora de aire: tortillas al horno, mozzarella frita, halloumi y sándwiches, con grados, minutos y calorías.',
      intro: [
        'Frittatas, huevos en cazuelita, mozzarella empanada, brochetas de halloumi y sándwiches de queso: recetas sencillas para una comida rápida o un desayuno salado. Los huevos batidos necesitan siempre un molde apto para horno, un poco engrasado. Llénalo solo en parte, porque la mezcla sube mientras se cocina y luego baja al sacarla.',
        'Con el queso, el riesgo es que se escape del empanado. Usa trozos muy fríos, mejor aún si los pasas por el congelador después de empanarlos, y haz una doble capa de huevo y pan rallado sin dejar huecos. Revisa a menudo hacia el final: en cuanto la costra esté dorada, están listos, y unos instantes de más bastan para que se derritan en la cesta.',
      ],
    },
    'antipasti-snack': {
      slug: 'aperitivos-snacks', name: 'Aperitivos y snacks', short: 'Aperitivos', all: 'Todas las recetas de aperitivos y snacks',
      title: 'Aperitivos y Snacks en Freidora de Aire: Recetas',
      h1: 'Aperitivos y snacks en freidora de aire',
      description: '{n} recetas de aperitivos y snacks en freidora de aire: arancini, empanadas, samosas y garbanzos crujientes, con grados, minutos y calorías.',
      intro: [
        'Arancini, aceitunas rellenas, samosas, empanadas, hojaldres con salchicha y garbanzos crujientes: todo lo que se come con las manos, del aperitivo a la fiesta. Son recetas para servir calientes, así que conviene formar y empanar con antelación, guardar todo en la nevera y cocinar poco antes de que lleguen los invitados.',
        'Haz una tanda cada vez y deja espacio entre las piezas. Si necesitas muchas, mantén las primeras en el horno templado mientras terminas el resto: tapadas con un plato se ablandarían. Un poco de aceite en espray sobre el empanado ayuda a dorarlo. Con garbanzos, edamame y castañas, agita la cesta a menudo, porque las piezas pequeñas se tuestan de forma irregular.',
      ],
    },
    dolci: {
      slug: 'postres', name: 'Postres', short: 'Postres', all: 'Todas las recetas de postres',
      title: 'Postres en Freidora de Aire: Recetas Fáciles',
      h1: 'Postres en freidora de aire',
      description: '{n} recetas de postres en freidora de aire: magdalenas, bizcochos, galletas, hojaldres y dulces de fiesta, con grados, minutos y calorías.',
      intro: [
        'Magdalenas, bizcochos pequeños, galletas, hojaldres rellenos, torrijas y dulces de fiesta: en la freidora de aire salen bien sobre todo las masas en formato pequeño. Elige moldes más bajos que la cesta y llénalos solo en parte: al subir, la superficie se acerca a la resistencia y puede oscurecerse antes de que el centro esté hecho.',
        'Si adaptas una receta pensada para el horno, baja un poco la temperatura y empieza a mirar antes del tiempo indicado. La prueba del palillo también sirve aquí: pínchalo en el centro y saca el postre cuando salga limpio. Deja enfriar sobre una rejilla, fuera de la cesta, o el vapor ablandará la base. El azúcar glas y los glaseados, solo cuando esté frío.',
      ],
    },
    veloci: {
      slug: 'rapidas', name: 'Recetas rápidas', short: 'Rápidas (≤20 min)', all: 'Todas las recetas rápidas',
      title: 'Recetas Rápidas en Freidora de Aire: 20 Minutos',
      h1: 'Recetas rápidas en freidora de aire, listas en 20 minutos',
      description: '{n} recetas en freidora de aire listas en 20 minutos como máximo, con preparación y cocción incluidas: carne, pescado, verduras y snacks.',
      intro: [
        'Aquí solo están las recetas que, entre preparación y cocción, se terminan en 20 minutos como máximo. Sumamos los dos tiempos de cada receta: si falta el de preparación, la receta no aparece, porque no podríamos garantizar el total.',
        'Para cumplir de verdad con el tiempo, enciende la freidora de aire mientras preparas los ingredientes: muchos modelos necesitan unos minutos para calentarse. Corta todo en trozos pequeños y parecidos, para que se hagan a la vez, y deja espacio en la cesta. Dos tandas cortas suelen ser más rápidas que una cesta llena, que cocina mal y obliga a alargar. Ten siempre a mano pan rallado, especias y un pulverizador de aceite.',
      ],
    },
    leggere: {
      slug: 'ligeras', name: 'Recetas ligeras', short: 'Ligeras (≤300 kcal)', all: 'Todas las recetas ligeras',
      title: 'Recetas Ligeras en Freidora de Aire: 300 kcal',
      h1: 'Recetas ligeras en freidora de aire, hasta 300 kcal',
      description: '{n} recetas ligeras en freidora de aire, hasta 300 kcal por ración: verduras, pescado, carne y snacks con sus valores nutricionales.',
      intro: [
        'Esta selección reúne las recetas que no pasan de 300 kcal por ración, según los valores nutricionales que aparecen en cada página. Son valores medios: cambian con la marca de los ingredientes, el peso real de las raciones y la cantidad de aceite que uses, así que tómalos como referencia y no como una medida exacta.',
        'La freidora de aire ayuda porque basta una capa fina de aceite en lugar de una sartén llena, y un pulverizador lo reparte mejor que una cuchara. Cuidado con el acompañamiento: las salsas, el queso y el pan pueden pesar más que la propia receta. Para una comida completa, combina una receta de pescado o carne magra con una guarnición de verduras de la lista de abajo.',
      ],
    },
  },

  fr: {
    carne: {
      slug: 'viande', name: 'Viande', short: 'Viande', all: 'Toutes les recettes de viande',
      title: 'Recettes de Viande au Air Fryer',
      h1: 'Recettes de viande à la friteuse à air',
      description: '{n} recettes de viande à la friteuse à air : steaks, boulettes, rôtis, côtelettes et saucisses, avec température, temps et calories par portion.',
      intro: [
        'Steaks, boulettes, rôtis, côtelettes, burgers et saucisses : la viande est le point fort de la friteuse à air, car l’air chaud sèche la surface et forme une croûte sans beaucoup d’huile. Avant la cuisson, séchez bien les morceaux avec du papier absorbant et sortez-les du réfrigérateur quelques minutes à l’avance : une viande froide et humide cuit à la vapeur au lieu de dorer.',
        'Disposez les morceaux en une seule couche, avec un peu d’espace entre eux, et retournez-les à mi-cuisson. Pour les rôtis et les pièces épaisses, ne vous fiez pas seulement au temps : un thermomètre de cuisine au cœur lève tous les doutes. Laissez reposer la viande avant de la couper, pour que le jus reste à l’intérieur.',
      ],
    },
    pollo: {
      slug: 'poulet', name: 'Poulet et dinde', short: 'Poulet', all: 'Toutes les recettes de poulet et de dinde',
      title: 'Recettes de Poulet au Air Fryer',
      h1: 'Recettes de poulet et de dinde à la friteuse à air',
      description: '{n} recettes de poulet et de dinde à la friteuse à air : ailes, cuisses, blancs, escalopes et poulet entier, avec température, temps et calories.',
      intro: [
        'Ailes croustillantes, cuisses épicées, blancs moelleux, escalopes panées et poulet entier : voici toutes nos recettes de poulet et de dinde. Une peau croustillante commence par des morceaux bien secs : épongez-les et ajoutez seulement un voile d’huile. Le blanc est maigre et se dessèche vite, c’est pourquoi une marinade au yaourt, au citron ou au lait fermenté l’aide à rester tendre.',
        'Les sauces sucrées, comme le miel, le ketchup ou la sauce barbecue, brûlent facilement : badigeonnez-les seulement dans les dernières minutes. La volaille doit toujours être cuite à cœur. Vérifiez la partie la plus épaisse, près de l’os, avec un thermomètre de cuisine, et assurez-vous que le jus qui s’écoule est clair avant de servir.',
      ],
    },
    pesce: {
      slug: 'poisson-fruits-de-mer', name: 'Poisson et fruits de mer', short: 'Poisson', all: 'Toutes les recettes de poisson et fruits de mer',
      title: 'Recettes de Poisson au Air Fryer',
      h1: 'Recettes de poisson et fruits de mer à la friteuse à air',
      description: '{n} recettes de poisson et fruits de mer à la friteuse à air : saumon, cabillaud, crevettes et calamars, avec température, temps et calories.',
      intro: [
        'Saumon, cabillaud, daurade, crevettes, calamars et petites fritures : le poisson cuit vite, et la friteuse à air salit peu et laisse moins d’odeur dans la cuisine. Séchez-le toujours avec soin, surtout s’il était surgelé, car l’eau en surface empêche la panure de devenir croustillante.',
        'Pour les filets fragiles, utilisez du papier cuisson perforé ou huilez légèrement le panier : ils se décollent sans se casser. Les crevettes et les calamars passent de tendres à caoutchouteux en très peu de temps, alors surveillez-les juste avant la fin. Farinez ou panez au dernier moment, secouez l’excédent et ajoutez le jus de citron après la cuisson, pas avant, pour garder une croûte bien sèche.',
      ],
    },
    patate: {
      slug: 'pommes-de-terre', name: 'Pommes de terre', short: 'Pommes de terre', all: 'Toutes les recettes de pommes de terre',
      title: 'Pommes de Terre au Air Fryer : Frites et Recettes',
      h1: 'Pommes de terre à la friteuse à air : toutes les recettes',
      description: '{n} recettes de pommes de terre à la friteuse à air : frites, quartiers, hasselback, chips et rösti, avec température, temps et calories.',
      intro: [
        'Frites, quartiers, cubes au romarin, chips, croquettes et pommes de terre entières : c’est souvent pour elles que l’on achète une friteuse à air. Avec des pommes de terre fraîches, coupez des morceaux de même taille, rincez-les à l’eau froide pour retirer l’amidon et séchez-les très bien. Cette étape fait toute la différence entre croustillant et mou.',
        'Ne remplissez pas trop le panier et secouez-le plusieurs fois pendant la cuisson, afin que l’air atteigne tous les côtés. Il faut de l’huile, mais très peu, bien répartie. Salez à la fin, car le sel fait sortir l’eau. Les frites surgelées sont déjà précuites : elles vont dans le panier sans décongélation et, en général, sans huile supplémentaire.',
      ],
    },
    verdure: {
      slug: 'legumes', name: 'Légumes et accompagnements', short: 'Légumes', all: 'Toutes les recettes de légumes et accompagnements',
      title: 'Légumes au Air Fryer : Recettes Faciles',
      h1: 'Légumes et accompagnements à la friteuse à air',
      description: '{n} recettes de légumes à la friteuse à air : courgettes, aubergines, artichauts, brocoli et poivrons, avec température, temps et calories.',
      intro: [
        'Courgettes, aubergines, artichauts, chou-fleur, brocoli, poivrons, champignons et asperges : à la friteuse à air, les légumes rôtissent sur les bords et restent fondants à l’intérieur, sans allumer le four. Coupez-les en morceaux semblables et mélangez-les dans un saladier avec un peu d’huile : les parties restées sèches ont tendance à brûler.',
        'Les légumes riches en eau, comme la courgette et l’aubergine, sont meilleurs en petites quantités et bien espacés. Les feuilles légères, comme le chou kale, peuvent être soulevées par le ventilateur : maintenez-les avec une grille adaptée au panier. L’ail, les herbes sèches et le fromage râpé brunissent vite, ajoutez-les vers la fin. Salez de préférence une fois la cuisson terminée.',
      ],
    },
    'pane-pizza': {
      slug: 'pain-pizza', name: 'Pain, pizza et tartes salées', short: 'Pain et pizza', all: 'Toutes les recettes de pain, pizza et tartes salées',
      title: 'Pain, Pizza et Tartes Salées au Air Fryer',
      h1: 'Pain, pizza et tartes salées à la friteuse à air',
      description: '{n} recettes de pain, pizza et tartes salées à la friteuse à air : focaccia, mini-pizzas et chaussons, avec température, temps et calories.',
      intro: [
        'Focaccia, mini-pizzas, pain à l’ail, bruschettas, chaussons et tartes salées : pour les petites portions, la friteuse à air remplace bien le four, car elle chauffe vite. Mesurez d’abord le panier et choisissez un moule qui laisse passer l’air sur les côtés : si le fond est bouché, la base reste pâle et humide.',
        'Le ventilateur sèche et colore rapidement le dessus. Si la pâte est épaisse, couvrez-la d’une feuille d’aluminium bien fixée dès qu’elle est dorée et laissez l’intérieur finir de cuire. Sur les pizzas, utilisez une mozzarella bien égouttée et ajoutez-la seulement dans les dernières minutes. Pour la pâte feuilletée, dorez à l’œuf et piquez le fond afin qu’elle lève de façon régulière.',
      ],
    },
    'uova-formaggi': {
      slug: 'oeufs-fromage', name: 'Œufs et fromage', short: 'Œufs et fromage', all: 'Toutes les recettes aux œufs et au fromage',
      title: 'Œufs et Fromage au Air Fryer : Recettes Faciles',
      h1: 'Recettes aux œufs et au fromage à la friteuse à air',
      description: '{n} recettes aux œufs et au fromage à la friteuse à air : frittatas, mozzarella frite, halloumi et croque fondant, avec température et temps.',
      intro: [
        'Frittatas, œufs cocotte, mozzarella panée, brochettes de halloumi et sandwichs au fromage fondu : des recettes simples pour un déjeuner rapide ou un petit-déjeuner salé. Les œufs battus demandent toujours un moule allant au four, légèrement graissé. Ne le remplissez qu’en partie, car l’appareil gonfle à la cuisson puis retombe quand vous le sortez.',
        'Avec le fromage, le risque est qu’il s’échappe de la panure. Utilisez des morceaux bien froids, encore mieux s’ils passent au congélateur après avoir été panés, et faites une double couche d’œuf et de chapelure sans laisser de trous. Surveillez souvent vers la fin : dès que la croûte est dorée, c’est prêt, et quelques instants de trop suffisent à tout faire fondre dans le panier.',
      ],
    },
    'antipasti-snack': {
      slug: 'aperitifs-snacks', name: 'Apéritifs et snacks', short: 'Apéritifs', all: 'Toutes les recettes d’apéritifs et de snacks',
      title: 'Apéritifs et Snacks au Air Fryer : Recettes',
      h1: 'Apéritifs et snacks à la friteuse à air',
      description: '{n} recettes d’apéritifs et de snacks à la friteuse à air : arancini, samoussas, empanadas et pois chiches grillés, avec température et temps.',
      intro: [
        'Arancini, olives farcies, samoussas, empanadas, feuilletés à la saucisse et pois chiches croustillants : tout ce qui se mange avec les doigts, de l’apéritif à la fête. Ces recettes se servent chaudes, il vaut donc mieux façonner et paner à l’avance, garder le tout au réfrigérateur et cuire peu avant l’arrivée des invités.',
        'Cuisez une fournée à la fois en laissant de l’espace entre les pièces. S’il en faut beaucoup, gardez les premières au four tiède pendant que vous terminez : couvertes d’une assiette, elles ramolliraient. Un peu d’huile en spray sur la panure aide à la faire dorer. Pour les pois chiches, les edamames et les châtaignes, secouez souvent le panier, car les petites pièces colorent de façon inégale.',
      ],
    },
    dolci: {
      slug: 'desserts', name: 'Desserts', short: 'Desserts', all: 'Toutes les recettes de desserts',
      title: 'Desserts au Air Fryer : Recettes Faciles',
      h1: 'Desserts à la friteuse à air',
      description: '{n} recettes de desserts à la friteuse à air : muffins, petits gâteaux, biscuits et douceurs de fête, avec température, temps et calories.',
      intro: [
        'Muffins, petits gâteaux, biscuits, feuilletés garnis, pain perdu et douceurs de fête : la friteuse à air réussit surtout les pâtisseries de petit format. Choisissez des moules plus bas que le panier et ne les remplissez qu’en partie : en levant, le dessus se rapproche de la résistance et peut brunir avant que le centre soit cuit.',
        'Si vous adaptez une recette prévue pour le four, baissez un peu la température et commencez à vérifier avant le temps indiqué. Le test du cure-dent fonctionne aussi ici : piquez au centre et arrêtez quand il ressort propre. Laissez refroidir sur une grille, hors du panier, sinon la vapeur ramollit le dessous. Sucre glace et glaçages s’ajoutent seulement à froid.',
      ],
    },
    veloci: {
      slug: 'rapides', name: 'Recettes rapides', short: 'Rapides (≤20 min)', all: 'Toutes les recettes rapides',
      title: 'Recettes Rapides au Air Fryer : 20 Minutes',
      h1: 'Recettes rapides à la friteuse à air, prêtes en 20 minutes',
      description: '{n} recettes à la friteuse à air prêtes en 20 minutes maximum, préparation et cuisson comprises : viande, poisson, légumes et snacks.',
      intro: [
        'Vous trouverez ici uniquement les recettes qui demandent 20 minutes au maximum, préparation et cuisson comprises. Nous additionnons les deux temps de chaque recette : si le temps de préparation manque, la recette n’apparaît pas, car nous ne pourrions pas garantir le total.',
        'Pour vraiment tenir le délai, allumez la friteuse à air pendant que vous préparez les ingrédients : beaucoup de modèles ont besoin de quelques minutes pour chauffer. Coupez tout en petits morceaux réguliers, afin qu’ils cuisent ensemble, et laissez de la place dans le panier. Deux fournées courtes sont souvent plus rapides qu’un panier plein, qui cuit mal et oblige à prolonger. Gardez à portée de main chapelure, épices et spray d’huile.',
      ],
    },
    leggere: {
      slug: 'legeres', name: 'Recettes légères', short: 'Légères (≤300 kcal)', all: 'Toutes les recettes légères',
      title: 'Recettes Légères au Air Fryer : 300 kcal Maximum',
      h1: 'Recettes légères à la friteuse à air, jusqu’à 300 kcal',
      description: '{n} recettes légères à la friteuse à air, jusqu’à 300 kcal par portion : légumes, poisson, viande et snacks avec leurs valeurs nutritionnelles.',
      intro: [
        'Cette sélection réunit les recettes qui ne dépassent pas 300 kcal par portion, selon les valeurs nutritionnelles indiquées sur chaque page. Ce sont des valeurs moyennes : elles changent avec la marque des ingrédients, le poids réel des portions et la quantité d’huile utilisée. Prenez-les comme un repère, pas comme une mesure exacte.',
        'La friteuse à air aide, car un voile d’huile remplace le bain de friture, et un spray le répartit mieux qu’une cuillère. Attention à ce qui accompagne le plat : sauces, fromage et pain peuvent peser plus que la recette elle-même. Pour un repas complet, associez une recette de poisson ou de viande maigre à un accompagnement de légumes choisi dans la liste ci-dessous.',
      ],
    },
  },
};

export interface IndexText {
  home: string;
  /** Voce di menu e breadcrumb: "Ricette". */
  crumb: string;
  title: string;
  h1: string;
  description: string;
  intro: string[];
  categoriesTitle: string;
  collectionsTitle: string;
  /** Testo sotto le raccolte nell'indice. */
  collectionNote: Record<CollectionId, string>;
  recipesCount: string;
  numbersTitle: string;
  statCount: string;
  statTemp: string;
  statTime: string;
  statKcal: string;
  fastest: string;
  fastestNote: string;
  listTitle: string;
  otherTitle: string;
  guidesTitle: string;
  allRecipes: string;
  openPage: string;
  converter: string;
  converterDesc: string;
  frozenTitle: string;
  frozenText: string;
}

export const INDEX_TEXT: Record<Lang, IndexText> = {
  it: {
    home: 'Home', crumb: 'Ricette',
    title: 'Ricette Friggitrice ad Aria per Categoria',
    h1: 'Tutte le ricette per categoria',
    description: '{n} ricette per friggitrice ad aria divise per categoria: carne, pollo, pesce, patate, verdure, pane e pizza, snack e dolci. Scegli da dove partire.',
    intro: [
      'Il ricettario completo di Crispissimo, ordinato per ingrediente principale: {n} ricette per friggitrice ad aria, ognuna con temperatura, minuti di cottura e passaggi. Ogni ricetta sta in una sola categoria, così trovi subito quello che cerchi: la carne separata dal pollo, le patate separate dalle altre verdure.',
      'Se invece parti dal tempo o dalle calorie, usa le raccolte: riuniscono ricette di categorie diverse con un criterio preciso, calcolato sui dati di ogni ricetta.',
    ],
    categoriesTitle: 'Categorie', collectionsTitle: 'Raccolte',
    collectionNote: { veloci: 'Preparazione e cottura in 20 minuti al massimo', leggere: 'Fino a 300 kcal per porzione' },
    recipesCount: '{n} ricette', numbersTitle: 'In numeri',
    statCount: 'Ricette', statTemp: 'Temperatura', statTime: 'Cottura (mediana)', statKcal: 'Kcal per porzione (mediana)',
    fastest: 'Le 3 più veloci', fastestNote: 'preparazione e cottura',
    listTitle: 'Le ricette', otherTitle: 'Altre categorie', guidesTitle: 'Guide utili', allRecipes: 'Tutte le ricette',
    openPage: 'Apri la pagina', converter: 'Convertitore forno → friggitrice ad aria',
    converterDesc: 'Trasforma tempi e gradi del forno in quelli giusti per la friggitrice ad aria.',
    frozenTitle: 'Ricette con prodotti surgelati',
    frozenText: 'Tempi e gradi per i surgelati più comuni: apri la ricetta per i passaggi completi.',
  },
  en: {
    home: 'Home', crumb: 'Recipes',
    title: 'Air Fryer Recipes by Category',
    h1: 'All recipes by category',
    description: '{n} air fryer recipes sorted by category: meat, chicken, fish, potatoes, vegetables, bread and pizza, snacks and desserts. Pick where to start.',
    intro: [
      'The complete Crispissimo cookbook, sorted by main ingredient: {n} air fryer recipes, each with its temperature, cook time and step-by-step method. Every recipe belongs to one category only, so you can find what you need right away: meat is separate from chicken, and potatoes are separate from other vegetables.',
      'If you would rather start from time or calories, use the collections. They bring together recipes from different categories with a clear rule, calculated from the data of each recipe.',
    ],
    categoriesTitle: 'Categories', collectionsTitle: 'Collections',
    collectionNote: { veloci: 'Prep and cooking in 20 minutes or less', leggere: 'Up to 300 kcal per serving' },
    recipesCount: '{n} recipes', numbersTitle: 'At a glance',
    statCount: 'Recipes', statTemp: 'Temperature', statTime: 'Cook time (median)', statKcal: 'Kcal per serving (median)',
    fastest: 'The 3 quickest', fastestNote: 'prep and cooking',
    listTitle: 'The recipes', otherTitle: 'Other categories', guidesTitle: 'Useful guides', allRecipes: 'All recipes',
    openPage: 'Open the page', converter: 'Oven to air fryer converter',
    converterDesc: 'Turn oven times and temperatures into the right air fryer settings.',
    frozenTitle: 'Recipes with frozen products',
    frozenText: 'Times and temperatures for the most common frozen foods: open a recipe for the full method.',
  },
  es: {
    home: 'Inicio', crumb: 'Recetas',
    title: 'Recetas para Freidora de Aire por Categoría',
    h1: 'Todas las recetas por categoría',
    description: '{n} recetas para freidora de aire por categoría: carne, pollo, pescado, patatas, verduras, pan y pizza, snacks y postres. Elige por dónde empezar.',
    intro: [
      'El recetario completo de Crispissimo, ordenado por ingrediente principal: {n} recetas para freidora de aire, cada una con su temperatura, los minutos de cocción y los pasos. Cada receta está en una sola categoría, así encuentras enseguida lo que buscas: la carne separada del pollo y las patatas separadas de las demás verduras.',
      'Si prefieres partir del tiempo o de las calorías, usa las selecciones: reúnen recetas de categorías distintas con un criterio claro, calculado con los datos de cada receta.',
    ],
    categoriesTitle: 'Categorías', collectionsTitle: 'Selecciones',
    collectionNote: { veloci: 'Preparación y cocción en 20 minutos como máximo', leggere: 'Hasta 300 kcal por ración' },
    recipesCount: '{n} recetas', numbersTitle: 'En cifras',
    statCount: 'Recetas', statTemp: 'Temperatura', statTime: 'Cocción (mediana)', statKcal: 'Kcal por ración (mediana)',
    fastest: 'Las 3 más rápidas', fastestNote: 'preparación y cocción',
    listTitle: 'Las recetas', otherTitle: 'Otras categorías', guidesTitle: 'Guías útiles', allRecipes: 'Todas las recetas',
    openPage: 'Abrir la página', converter: 'Conversor de horno a freidora de aire',
    converterDesc: 'Convierte los tiempos y grados del horno en los adecuados para la freidora de aire.',
    frozenTitle: 'Recetas con productos congelados',
    frozenText: 'Tiempos y grados para los congelados más comunes: abre la receta para ver todos los pasos.',
  },
  fr: {
    home: 'Accueil', crumb: 'Recettes',
    title: 'Recettes à la Friteuse à Air par Catégorie',
    h1: 'Toutes les recettes par catégorie',
    description: '{n} recettes à la friteuse à air par catégorie : viande, poulet, poisson, pommes de terre, légumes, pain et pizza, snacks et desserts.',
    intro: [
      'Le livre de recettes complet de Crispissimo, classé par ingrédient principal : {n} recettes à la friteuse à air, chacune avec sa température, son temps de cuisson et ses étapes. Chaque recette appartient à une seule catégorie, pour trouver tout de suite ce que vous cherchez : la viande est séparée du poulet, les pommes de terre des autres légumes.',
      'Si vous préférez partir du temps ou des calories, utilisez les sélections : elles réunissent des recettes de catégories différentes selon un critère précis, calculé à partir des données de chaque recette.',
    ],
    categoriesTitle: 'Catégories', collectionsTitle: 'Sélections',
    collectionNote: { veloci: 'Préparation et cuisson en 20 minutes maximum', leggere: 'Jusqu’à 300 kcal par portion' },
    recipesCount: '{n} recettes', numbersTitle: 'En chiffres',
    statCount: 'Recettes', statTemp: 'Température', statTime: 'Cuisson (médiane)', statKcal: 'Kcal par portion (médiane)',
    fastest: 'Les 3 plus rapides', fastestNote: 'préparation et cuisson',
    listTitle: 'Les recettes', otherTitle: 'Autres catégories', guidesTitle: 'Guides utiles', allRecipes: 'Toutes les recettes',
    openPage: 'Ouvrir la page', converter: 'Convertisseur four → friteuse à air',
    converterDesc: 'Transformez les temps et températures du four en réglages pour la friteuse à air.',
    frozenTitle: 'Recettes avec des produits surgelés',
    frozenText: 'Temps et températures pour les surgelés les plus courants : ouvrez la recette pour toutes les étapes.',
  },
};
