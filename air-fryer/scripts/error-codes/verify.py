#!/usr/bin/env python3
"""Verifica i codici errore del registro (sources.json) sui manuali PDF ufficiali.

Per ogni modello:
  1. scarica il manuale (cache in .error-codes-cache/, fuori da git) e ne calcola l'impronta SHA-256;
  2. estrae il testo della pagina indicata (pdftotext, poppler-utils);
  3. controlla che ogni frase originale ("quote" ed eventuale "quote_extra") sia presente;
  4. salva uno screenshot della pagina (evidence/<id>.png) come prova da mostrare.

Fonti HTML (manual.type = "html", es. FAQ ufficiali Xiaomi e Tefal): la pagina viene scaricata nella
stessa cache e il testo estratto con html.parser della libreria standard (senza script e stili);
stessi controlli su quote e quote_extra, SHA-256 del file, nessuno screenshot. Se il testo atteso non
c'è (pagina resa via JavaScript) l'errore è «pagina HTML senza testo».

Controlla anche «manual_refs» (una frase per lingua, ciascuna nella sua pagina) e «display_messages»
(la frase del manuale del modello citato, nella pagina indicata).

Uscita: verify-report.json con esito per modello e per codice. Exit code 1 se qualcosa non torna.
Uso:  python3 scripts/error-codes/verify.py [--only <id>] [--no-download]
"""
import hashlib, json, os, re, subprocess, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
from functools import lru_cache
from html.parser import HTMLParser

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
CACHE = os.path.join(ROOT, '.error-codes-cache')
EVID = os.path.join(CACHE, 'evidence')


def norm(s: str) -> str:
    s = s.replace(' ', ' ').replace('’', "'").replace('“', '"').replace('”', '"').replace('•', ' ')
    return re.sub(r'\s+', ' ', s).strip().lower()


@lru_cache(maxsize=None)
def page_text(pdf: str, page: int) -> str:
    out = []
    for mode in (['-layout'], ['-raw'], []):
        r = subprocess.run(['pdftotext', *mode, '-f', str(page), '-l', str(page), pdf, '-'], capture_output=True, text=True)
        out.append(r.stdout)
    return '\n'.join(out)


class _HtmlText(HTMLParser):
    """Testo visibile di una pagina HTML: tutto tranne script, stili e template."""
    SKIP = {'script', 'style', 'noscript', 'template'}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts, self.skip = [], 0

    def handle_starttag(self, tag, attrs):
        if tag in self.SKIP:
            self.skip += 1

    def handle_endtag(self, tag):
        if tag in self.SKIP and self.skip:
            self.skip -= 1

    def handle_data(self, data):
        if not self.skip:
            self.parts.append(data)


def html_text(path: str) -> str:
    parser = _HtmlText()
    parser.feed(open(path, encoding='utf-8', errors='replace').read())
    parser.close()
    return ' '.join(parser.parts)


def found(quote: str, text: str) -> bool:
    q, t = norm(quote), norm(text)
    if q in t:
        return True
    # tabelle su più colonne: tutte le parole della frase presenti nella pagina, nell'ordine, entro una finestra corta
    words = q.split()
    pos = 0
    for w in words:
        i = t.find(w, pos)
        if i < 0 or (pos and i - pos > 400):
            return False
        pos = i + len(w)
    return True


def download(url: str, dest: str):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (crispissimo manual check)'})
    with urllib.request.urlopen(req, timeout=120) as r, open(dest, 'wb') as f:
        f.write(r.read())


def check_html(m: dict, src: dict, no_dl: bool) -> dict:
    """Fonte HTML: scarica la pagina, ne estrae il testo e cerca quote/quote_extra di ogni codice."""
    man = m['manual']
    page = os.path.join(CACHE, man['file'])
    if not os.path.exists(page) and not no_dl:
        download(man['url'], page)
    if not os.path.exists(page):
        return {'id': m['id'], 'ok': False, 'type': 'html', 'error': 'pagina HTML non scaricabile'}
    sha = hashlib.sha256(open(page, 'rb').read()).hexdigest()
    text = html_text(page)
    codes = []
    for cid in m['codes']:
        c = src['codes'][cid]
        res = found(c['quote'], text) and (found(c['quote_extra'], text) if c.get('quote_extra') else True)
        codes.append({'code': c['display_code'], 'quote': c['quote'], 'ok': res})
    out = {'id': m['id'], 'ok': all(x['ok'] for x in codes), 'type': 'html', 'sha256': sha, 'pdf_page': None, 'codes': codes}
    if not out['ok']:
        out['error'] = 'pagina HTML senza testo'
    return out


def fetch(man: dict, no_dl: bool):
    """Percorso del PDF in cache (scaricato se manca), o None se non c'è o non è un PDF.
    «pdf_url»: file diretto, quando «url» è la pagina pubblica che lo mostra in un visualizzatore."""
    pdf = os.path.join(CACHE, man['file'])
    if not os.path.exists(pdf) and not no_dl:
        download(man.get('pdf_url') or man['url'], pdf)
    return pdf if os.path.exists(pdf) and open(pdf, 'rb').read(5) == b'%PDF-' else None


def check_refs(src: dict, no_dl: bool) -> list:
    """manual_refs: la frase di ogni lingua deve stare nella pagina di quella lingua."""
    out = []
    for r in src.get('manual_refs', []):
        pdf = fetch(r['manual'], no_dl)
        if not pdf:
            out.append({'id': r['id'], 'kind': 'ref', 'ok': False, 'error': 'manuale non scaricabile o non PDF'}); continue
        codes = []
        for e in r['entries']:
            for lang, page in e['pages'].items():
                text = page_text(pdf, e.get('pdf_page', page))
                quotes = [q for q in (e['quotes'].get(lang), (e.get('quotes_extra') or {}).get(lang)) if q]
                codes.append({'code': '/'.join(e['codes']), 'lang': lang, 'page': page, 'quote': quotes[0], 'ok': all(found(q, text) for q in quotes)})
        out.append({'id': r['id'], 'kind': 'ref', 'ok': all(c['ok'] for c in codes), 'sha256': hashlib.sha256(open(pdf, 'rb').read()).hexdigest(), 'codes': codes})
    return out


def check_messages(src: dict, no_dl: bool) -> list:
    """display_messages: la frase deve stare nella pagina indicata del manuale del modello."""
    manuals = {m['id']: m['manual'] for m in src['models']}
    out, block = [], src.get('display_messages') or {'items': [], 'texts': {}}
    for it in block['items']:
        pdf = fetch(manuals[it['model_id']], no_dl)
        ok = bool(pdf) and it['text'] in block['texts'] and found(it['quote'], page_text(pdf, it['pdf_page']))
        out.append({'id': f"{it['model_id']}:{it['display']}", 'kind': 'message', 'ok': ok, 'page': it.get('printed_page') or it['pdf_page'], 'quote': it['quote']})
    return out


def main():
    only = sys.argv[sys.argv.index('--only') + 1] if '--only' in sys.argv else None
    no_dl = '--no-download' in sys.argv
    src = json.load(open(os.path.join(HERE, 'sources.json')))
    os.makedirs(EVID, exist_ok=True)
    report, ok_all = [], True
    pool = ThreadPoolExecutor(max_workers=4)
    if not only:
        # Manuali e pagine si preparano in parallelo; i controlli sotto trovano tutto già in memoria.
        manuals = {m['id']: m['manual'] for m in src['models'] if m['manual'].get('type') != 'html'}
        files = {man['file']: man for man in [*manuals.values(), *(r['manual'] for r in src.get('manual_refs', []))]}
        pdfs = dict(zip(files, pool.map(lambda man: fetch(man, no_dl), files.values())))
        pages = {(man['file'], man['pdf_page']) for man in manuals.values()}
        pages |= {(manuals[it['model_id']]['file'], it['pdf_page']) for it in (src.get('display_messages') or {}).get('items', [])}
        pages |= {(r['manual']['file'], e.get('pdf_page', p)) for r in src.get('manual_refs', []) for e in r['entries'] for p in e['pages'].values()}
        list(pool.map(lambda x: pdfs[x[0]] and page_text(pdfs[x[0]], x[1]), sorted(pages)))
    for m in src['models']:
        if only and m['id'] != only:
            continue
        man = m['manual']
        if man.get('type') == 'html':
            res = check_html(m, src, no_dl)
            report.append(res)
            ok_all &= res['ok']
            detail = res.get('error') or ', '.join(f"{x['code']}{'' if x['ok'] else ' ✗'}" for x in res['codes'])
            print(f"{'OK ' if res['ok'] else 'ERR'} {m['id']:<22} html     {detail}")
            continue
        pdf = fetch(man, no_dl)
        if not pdf:
            report.append({'id': m['id'], 'ok': False, 'error': 'manuale non scaricabile o non PDF'}); ok_all = False
            print(f"ERR {m['id']:<22} manuale non scaricabile o non PDF")
            continue
        sha = hashlib.sha256(open(pdf, 'rb').read()).hexdigest()
        text = page_text(pdf, man['pdf_page'])
        codes = []
        for cid in m['codes']:
            c = src['codes'][cid]
            res = found(c['quote'], text) and (found(c['quote_extra'], text) if c.get('quote_extra') else True)
            codes.append({'code': c['display_code'], 'quote': c['quote'], 'ok': res})
            ok_all &= res
        pool.submit(subprocess.run, ['pdftoppm', '-r', '110', '-f', str(man['pdf_page']), '-l', str(man['pdf_page']), '-png', '-singlefile',
                        '-scale-to', '2400', pdf, os.path.join(EVID, m['id'])], capture_output=True)
        report.append({'id': m['id'], 'ok': all(x['ok'] for x in codes), 'sha256': sha, 'pdf_page': man['pdf_page'], 'codes': codes})
        print(f"{'OK ' if report[-1]['ok'] else 'ERR'} {m['id']:<22} pag. {man['pdf_page']:<3} " + ', '.join(f"{x['code']}{'' if x['ok'] else ' ✗'}" for x in codes))
    pool.shutdown(wait=True)  # screenshot delle pagine
    if not only:
        extra = check_refs(src, no_dl) + check_messages(src, no_dl)
        for r in extra:
            ok_all &= r['ok']
            detail = r.get('error') or (f"pag. {r['page']}" if r['kind'] == 'message' else ', '.join(f"{c['code']} {c['lang']} p. {c['page']}{'' if c['ok'] else ' ✗'}" for c in r['codes']))
            print(f"{'OK ' if r['ok'] else 'ERR'} {r['id']:<34} {detail}")
        report += extra
    json.dump(report, open(os.path.join(CACHE, 'verify-report.json'), 'w'), indent=1, ensure_ascii=False)
    sys.exit(0 if ok_all else 1)


if __name__ == '__main__':
    main()
