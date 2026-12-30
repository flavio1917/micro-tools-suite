"""Scrive il campo `category` nelle ricette (src/data/recipes-{it,en,es,fr}.json).

La mappatura qui sotto è stata scelta a mano, ricetta per ricetta: non si ricava dalle
keyword. La chiave è `image` (o `slug`), uguale nelle 4 lingue, quindi una ricetta ha la
stessa categoria in ogni lingua. I nomi visibili e gli slug delle pagine stanno in
src/i18n/recipe-categories.ts.

Uso, dalla cartella air-fryer:  python3 scripts/recipes/set-category.py [--check]
Ricetta nuova: aggiungere la chiave a una categoria e rilanciare. Lo script tocca solo le
righe "category" e si ferma se una ricetta non ha categoria.
"""
import json
import pathlib
import re
import sys

CATEGORIES = {
    'carne': '''
        arrosto-vitello-rosmarino filetto-maiale-ripieno-prugne cotechino-in-crosta
        cosciotto-maiale-arancia petto-anatra-miele-spezie prosciutto-cotto-glassato-miele
        prime-rib-costata-arrosto boudin-blanc-mele polpettone-ripieno-aria arrosticini-abruzzesi
        polpette-della-nonna-sugo zucchine-ripiene-ligure peperoni-ripieni salsiccia-e-patate
        maiale-katsu funghi-ripieni-salsiccia cheeseburger-sliders costolette-agnello-limone
        polpette-italiane spalla-agnello-greca arrosto-filetto-maiale bistecca-mostarda-balsamica
        bistecca-costata-santa-maria bistecca-new-york-chimichurri braciole-maiale-osso
        braciole-maiale-north-carolina bbq-bacon bistecche-costata-senape filetto-maiale-verdure
        costolette-agnello hamburger-classico hamburger-deluxe hot-dog-newyorkese
        involtini-maiale-prosciutto kofta-manzo-coriandolo polpette-agnello-mediterraneo
        polpette-giapponesi salsicce-intere-arrostite salsiccia-griglia-spirale
        sandwich-bistecca-rafano spiedini-agnello-shawarma spiedini-maiale-teriyaki
        spiedini-manzo-coreano spiedini-manzo-teriyaki
    ''',
    'pollo': '''
        galletti-arrosto-limone-aglio pollo-ripieno-natale arrosto-fesa-tacchino
        cotoletta-fettina-panata pollo-fritto-latticello ali-pollo-aglio-parmigiano ali-pollo-jerk
        ali-pollo-ketchup-senape ali-miele-sriracha bacchette-pollo-tikka cajun-di-pollo
        cosce-pollo-aglio-limone cosce-pollo-senape cosce-pollo-yogurt-rosmarino
        crocchette-pollo-salsa-senape petti-pollo-semplici pollo-barbecue pollo-limone-miele
        pollo-cinque-spezie pollo-arrosto-aglio-erbe pollo-intero-aglio pollo-intero-barbecue
        quesadillas-fajita-pollo spiedini-pollo-yogurt hamburger-tacchino-asiatico
    ''',
    'pesce': '''
        capesante-gratinate baccala-croccante gamberoni-aglio-prezzemolo anelli-calamari-fritti
        frittura-calamari-e-gamberi frittura-di-paranza calamaretti-fritti-croccanti
        gamberi-dorati-fritti crocchette-pesce-fritte filetti-salmone-semplici fish-and-chips
        gamberetti-bacon gamberi-al-cocco gamberi-croccanti-curry merluzzo-al-curry
        merluzzo-crosta-panko orata-griglia-pomodori pesce-gatto-cajun salmone-burro-limone
        salmone-pomodoro-cetriolo salmone-glassato-teriyaki bastoncini-pesce-surgelati
        gamberetti-stile-cajun tacos-pesce-griglia tortini-pesce-surgelati
    ''',
    'patate': '''
        patate-forno-cubetti-rosmarino crocchette-patate-panzarotti patatine-buccia-surgelate
        patatine-dolci-fritte patatine-fritte-cajun patatine-fritte-fatte-in-casa
        patatine-ondulate-surgelate frittelle-di-patate-hash-brown patate-hasselback
        patate-novelle-arrosto fritto-greco patatine-spirale-surgelate tortino-patate-filante
        chips-patate-croccanti patate-spicchi-surgelate patate-a-spicchi patate-al-forno-intere
        patate-arrosto-maionese-piccante
    ''',
    'verdure': '''
        carciofi-alla-giudia-aria verdure-ripiene-riso-carne parmigiana-di-melanzane
        carciofi-croccanti fiori-di-zucca-pastella zucchine-fritte cotoletta-melanzane
        cipolla-fiorita asparagi-arrostiti-semplici asparagi-avvolti-prosciutto
        bocconcini-cavolfiore-salsa-ranch broccoli-arrosto-aglio carote-soia-miele
        carote-arrosto-miele cavolfiore-curcuma peperoni-arrostiti-interi anelli-cipolla
        cavoletti-bruxelles-pancetta chips-cavolo-nero fagiolini-arrosto falafel funghi-panati
        mais-tostato-burro pannocchie-mais burger-ceci-spinaci barchette-zucchine-ricotta
        peperoni-gratinati-capperi asparagi-gratinati-parmigiano spicchi-finocchio-limone
        cipolle-rosse-agrodolce cavoletti-glassati-balsamico pomodorini-confit-origano
        chips-zucchine-parmigiano cavolfiore-salsa-tahina funghi-arrostiti
        melanzane-arrostite-semplici melanzane-grigliate-pesto melanzane-ripiene-mozzarella
    ''',
    'pane-pizza': '''
        alberello-pasta-sfoglia-pesto torta-salata-ricotta-spinaci focaccia-schiacciatina-veloce
        bruschette-pomodoro-basilico panzerotti-pugliesi-rapidi focaccia-morbida-rosmarino
        pizza-da-colazione muffin-formaggio-mais bagel-vegetariani stromboli mini-torta-pasqualina
        casatiello-napoletano mini-pizza-pepperoni pane-aglio pizzette-fiestas biscotti-al-cheddar
        mini-pizze
    ''',
    'uova-formaggi': '''
        bunuelos-colombianos frittata-di-maccheroni uovo-allo-scotch morsi-mozzarella-fritti
        sandwich-muffin-colazione grilled-cheese frittata-verdure-miste spiedini-halloumi-verdure
        mozzarella-in-carrozza uovo-in-vaso-cotto
    ''',
    'antipasti-snack': '''
        crocchette-prosciutto-crudo tortellini-croccanti caldarroste-friggitrice-aria
        arancini-suppli-aria arancini-siciliani-ragu olive-ascolana gnocchi-fritti-aperitivo
        patatine-tortilla involtini-primavera-pollo maiali-in-coperta empanadas-di-manzo
        avocado-fritti samosa-vegetali edamame-speziati-croccanti ceci-tostati-paprika
        suppli-romani-telefono jalapenos-ripieni-bacon sottaceti-fritti
    ''',
    'dolci': '''
        biscotti-natale-glassati mini-panettone galette-des-rois roscon-de-reyes struffoli
        cornetti-sfoglia-ripieni castagnole-ricotta focaccine-alla-fragola
        focaccine-mirtilli-zenzero mini-torta-mele muffin-caffe-streusel muffin-gocce-cioccolato
        muffin-limone-mirtilli pane-banana-noci chips-di-mela crostata-pere-rustica
        mini-pastiera-napoletana amaretti-al-cocco bastoncini-french-toast torta-banana-mascarpone
        sfogliatine-mele souffle-cioccolato toast-farcito-francese torta-al-limone
        muffin-mirtilli-rossi
    ''',
}

DATA = pathlib.Path(__file__).resolve().parents[2] / 'src' / 'data'
SLUG_LINE = re.compile(r'^(\s*)"slug": "([^"]*)",\n', re.M)
CATEGORY_LINE = re.compile(r'^\s*"category": "[^"]*",\n', re.M)

by_key = {}
for category, keys in CATEGORIES.items():
    for key in keys.split():
        if key in by_key:
            sys.exit(f'{key}: in due categorie ({by_key[key]} e {category})')
        by_key[key] = category

check = '--check' in sys.argv
used = set()
for lang in ('it', 'en', 'es', 'fr'):
    file = DATA / f'recipes-{lang}.json'
    raw = file.read_text(encoding='utf-8')
    recipes = json.loads(raw)
    key_of = {r['slug']: r.get('image') or r['slug'] for r in recipes}
    missing = [slug for slug, key in key_of.items() if key not in by_key]
    if missing:
        sys.exit(f'{lang}: ricette senza categoria: {missing}')
    used.update(key_of.values())

    clean = CATEGORY_LINE.sub('', raw)
    out, n = SLUG_LINE.subn(lambda m: f'{m[0]}{m[1]}"category": "{by_key[key_of[m[2]]]}",\n', clean)
    after = json.loads(out)
    strip = lambda rows: [{k: v for k, v in r.items() if k != 'category'} for r in rows]
    if n != len(recipes) or strip(after) != strip(recipes):
        sys.exit(f'{lang}: scrittura non sicura, file non modificato')
    if check:
        print(lang, 'ok' if out == raw else 'DA AGGIORNARE')
    else:
        file.write_text(out, encoding='utf-8')
        print(lang, n, 'ricette')

unknown = sorted(set(by_key) - used)
if unknown:
    sys.exit(f'chiavi che non corrispondono a nessuna ricetta: {unknown}')
