"""Controlla i testi e le ancore dell'hub dei codici errore e delle pagine di marca dopo la build.

Uso (dalla cartella air-fryer):
    npm run build && python3 scripts/error-codes/check-pages.py [cartella della build] [-v]

Per lingua conta, nell'hub, nelle pagine di marca, nelle pagine modello e nei file JSON del filtro:
etichette doppie («Gravità: Gravità»), valori inglesi nei testi IT/ES/FR, campi incollati
(«MediaAnalisi:», «il<time>23»), «di La friggitrice», «conservato» riferito alla friggitrice, tag HTML scritti come
testo, segnaposto rimasti ({brand}, undefined) e paragrafi oltre 120 caratteri ripetuti nella stessa vista.
Per l'hub controlla anche l'indice: ogni voce porta a un id unico su un <h2> visibile. Conta le parole
visibili, quelle nascoste e quelle nei <details> chiusi.

Esce con 1 se c'è un difetto. Le pagine modello si contano ma non bloccano (in gran parte noindex).
"""
import glob
import html
import json
import os
import re
import sys
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))  # air-fryer/
HUBS = {'it': 'strumenti/codici-errore-friggitrice-ad-aria', 'en': 'en/tools/air-fryer-error-codes',
        'es': 'es/herramientas/codigos-error-freidora-aire', 'fr': 'fr/outils/codes-erreur-friteuse-air'}
VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr',
        'path', 'circle', 'rect', 'line', 'polyline', 'polygon'}
INLINE = {'a', 'span', 'strong', 'b', 'em', 'i', 'button', 'time', 'svg', 'path'}
SKIP = {'script', 'style', 'template', 'head', 'svg'}
DEFECTS = {
    'etichetta doppia': r'(Gravità: ?Gravità|Severity: ?Severity|Gravedad: ?Gravedad|Gravité ?: ?Gravité)',
    'valore inglese (non EN)': r'\b(Low|Medium|High|Unknown|Severity|Software Reset|Hardware Repair|Model Spec)\b',
    'campo incollato': r'(Medi[ao]|Medium|Moyenne|Alta|High|Haute|Bassa|Low|Baja|Basse)(An[aá]l[iy]sis?|Analisi|Analyse|Diagnos)|[a-zà-ú][.!?:][A-ZÀ-Ú][a-zà-ú]',
    'articolo «di La»': r'\b(di|a|da|in|su|con|sistema) La friggitrice|\b(of|the|The) The air fryer|\b(de|del|a) La freidora|\b(de|à|du) La friteuse',
    '«conservato» per friggitrice': r'(friggitrice|Airfryer)[^.\n]{0,40}\b(stato|essere) (stato )?conservato|difettato',
    'HTML come testo': r'</?(span|p|strong|b|a|div|br)\b[^>\n]*>|&(lt|gt|amp|quot);',
    'segnaposto': r'\{(brand|code|codes|models|n|other|meaning)\}|\bundefined\b|\bNaN\b|\[object',
}


# Testo attaccato a un tag dentro la frase: «Aggiornato il<time>23 dicembre».
TAG = r'(?:time|a|strong|em|b|code|span)'
GLUED = re.compile(rf'[\w:,.;)»]<{TAG}\b[^>]*>[\w«(][^<]{{0,30}}|[\w:]</{TAG}>[\w(«][^<]{{0,30}}')


class Page(HTMLParser):
    """Testo a paragrafi, id con il loro tag, link interni e conteggio delle parole per visibilità."""

    def __init__(self, source):
        super().__init__()
        self.stack, self.parts, self.ids, self.links = [], [], [], []
        self.words = {'visibili': 0, 'nascoste': 0, 'chiuse': 0}
        self.feed(source)
        self.text = ''.join(self.parts)
        main = re.search(r'<main\b.*?</main>', source, re.S)
        body = re.sub(r'<(script|style|svg)\b.*?</\1>', '', main.group(0) if main else source, flags=re.S)
        self.glued = [re.sub(r'<(/?\w+)[^>]*>', r'<\1>', m.group(0)) for m in GLUED.finditer(body)]

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        parent = self.stack[-1][1] if self.stack else 'visibili'
        mode = parent
        cls = (a.get('class') or '').split()
        if tag in SKIP:
            mode = 'saltate'
        elif parent != 'saltate':
            if 'hidden' in cls or 'sr-only' in cls or 'hidden' in a:
                mode = 'nascoste'
            elif parent == 'details':
                mode = 'visibili' if tag == 'summary' else 'chiuse'
            elif tag == 'details' and 'open' not in a and parent == 'visibili':
                mode = 'details'
        if a.get('id') and mode != 'saltate':
            self.ids.append((a['id'], tag, mode))
        if tag == 'a' and a.get('href'):
            self.links.append(a['href'])
        if tag not in INLINE and mode != 'saltate':
            self.parts.append('\n')
        if tag not in VOID:
            self.stack.append((tag, mode))

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                if tag not in INLINE and self.stack[i][1] != 'saltate':
                    self.parts.append('\n')
                del self.stack[i:]
                break

    def handle_data(self, data):
        mode = self.stack[-1][1] if self.stack else 'visibili'
        if mode == 'saltate':
            return
        self.parts.append(data)
        self.words['chiuse' if mode == 'details' else mode] += len(re.findall(r'\w+', data))


def defects(page, lang):
    text = page.text
    found = {k: [m.group(0) for m in re.finditer(r, text)] for k, r in DEFECTS.items() if not (lang == 'en' and k.startswith('valore'))}
    found['campo incollato'] += page.glued
    seen, repeated = set(), []
    for par in text.split('\n'):
        par = re.sub(r'\s+', ' ', par).strip()
        if len(par) > 120:
            if par in seen:
                repeated.append(par)
            seen.add(par)
    found['paragrafi ripetuti'] = repeated
    return found


def read(path):
    with open(path, encoding='utf-8') as f:
        return f.read()


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('-')]
    root, verbose = args[0] if args else os.path.join(ROOT, 'dist', 'client'), '-v' in sys.argv
    failed = False
    cache = {}

    def page(path):
        if path not in cache:
            cache[path] = Page(read(path))
        return cache[path]

    for lang, hub in HUBS.items():
        views = {
            'hub': [page(f'{root}/{hub}/index.html')],
            'marche': [page(p) for p in sorted(glob.glob(f'{root}/{hub}/*/index.html'))],
            'filtro': [],
            'modelli': [page(p) for p in sorted(glob.glob(f'{root}/{hub}/*/*/index.html'))],
        }
        for p in sorted(glob.glob(f'{root}/data/error-codes/{lang}/*.json')):
            data = json.loads(read(p))
            views['filtro'] += [Page(x) for x in (data['overview'], *data['models'].values())]
        for name, pages in views.items():
            total = {}
            for p in pages:
                for k, v in defects(p, lang).items():
                    total.setdefault(k, []).extend(v)
            counts = {k: len(v) for k, v in total.items()}
            if name != 'modelli':
                failed |= any(counts.values())
            print(f'{lang} {name:<8}{len(pages):>3}  ' + ' | '.join(f'{k} {n}' for k, n in counts.items()))
            if verbose:
                for k, v in total.items():
                    for x in sorted(set(v))[:6]:
                        print(f'      {k}: {x[:140]}')

        h = page(f'{root}/{hub}/index.html')
        ids = {}
        for i, tag, mode in h.ids:
            ids.setdefault(i, []).append((tag, mode))
        toc = re.search(r'<nav aria-labelledby="toc-title".*?</nav>', read(f'{root}/{hub}/index.html'), re.S)
        targets = re.findall(r'href="#([^"]+)"', toc.group(0)) if toc else []
        problems = [f'#{t}: {ids.get(t)}' for t in targets if ids.get(t) != [('h2', 'visibili')]]
        problems += [f'id ripetuto: {i}' for i, v in ids.items() if len(v) > 1]
        for link in h.links:
            path, _, anchor = html.unescape(link).partition('#')
            if not anchor or path.startswith('http'):
                continue
            target = h if not path else page(f'{root}/{path.strip("/")}/index.html')
            if anchor not in [i for i, _, _ in target.ids]:
                problems.append(f'link senza destinazione: {link}')
        failed |= bool(problems) or not targets
        print(f'{lang} ancore   indice {len(targets)} voci, {len(problems)} problemi {problems[:5]}')
        print(f'{lang} parole   ' + ' | '.join(f'{k} {n}' for k, n in h.words.items()))
    sys.exit(1 if failed else 0)


if __name__ == '__main__':
    main()
