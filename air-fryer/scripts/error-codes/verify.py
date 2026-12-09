#!/usr/bin/env python3
"""Verifica i codici errore del registro (sources.json) sui manuali PDF ufficiali.

Per ogni modello:
  1. scarica il manuale (cache in .error-codes-cache/, fuori da git) e ne calcola l'impronta SHA-256;
  2. estrae il testo della pagina indicata (pdftotext, poppler-utils);
  3. controlla che ogni frase originale ("quote" ed eventuale "quote_extra") sia presente;
  4. salva uno screenshot della pagina (evidence/<id>.png) come prova da mostrare.

Uscita: verify-report.json con esito per modello e per codice. Exit code 1 se qualcosa non torna.
Uso:  python3 scripts/error-codes/verify.py [--only <id>] [--no-download]
"""
import hashlib, json, os, re, subprocess, sys, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
CACHE = os.path.join(ROOT, '.error-codes-cache')
EVID = os.path.join(CACHE, 'evidence')


def norm(s: str) -> str:
    s = s.replace(' ', ' ').replace('’', "'").replace('“', '"').replace('”', '"').replace('•', ' ')
    return re.sub(r'\s+', ' ', s).strip().lower()


def page_text(pdf: str, page: int) -> str:
    out = []
    for mode in (['-layout'], ['-raw'], []):
        r = subprocess.run(['pdftotext', *mode, '-f', str(page), '-l', str(page), pdf, '-'], capture_output=True, text=True)
        out.append(r.stdout)
    return '\n'.join(out)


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


def main():
    only = sys.argv[sys.argv.index('--only') + 1] if '--only' in sys.argv else None
    no_dl = '--no-download' in sys.argv
    src = json.load(open(os.path.join(HERE, 'sources.json')))
    os.makedirs(EVID, exist_ok=True)
    report, ok_all = [], True
    for m in src['models']:
        if only and m['id'] != only:
            continue
        man = m['manual']
        pdf = os.path.join(CACHE, man['file'])
        if not os.path.exists(pdf) and not no_dl:
            download(man['url'], pdf)
        if not os.path.exists(pdf) or open(pdf, 'rb').read(5) != b'%PDF-':
            report.append({'id': m['id'], 'ok': False, 'error': 'manuale non scaricabile o non PDF'}); ok_all = False; continue
        sha = hashlib.sha256(open(pdf, 'rb').read()).hexdigest()
        text = page_text(pdf, man['pdf_page'])
        codes = []
        for cid in m['codes']:
            c = src['codes'][cid]
            res = found(c['quote'], text) and (found(c['quote_extra'], text) if c.get('quote_extra') else True)
            codes.append({'code': c['display_code'], 'quote': c['quote'], 'ok': res})
            ok_all &= res
        subprocess.run(['pdftoppm', '-r', '110', '-f', str(man['pdf_page']), '-l', str(man['pdf_page']), '-png', '-singlefile',
                        '-scale-to', '2400', pdf, os.path.join(EVID, m['id'])], capture_output=True)
        report.append({'id': m['id'], 'ok': all(x['ok'] for x in codes), 'sha256': sha, 'pdf_page': man['pdf_page'], 'codes': codes})
        print(f"{'OK ' if report[-1]['ok'] else 'ERR'} {m['id']:<22} pag. {man['pdf_page']:<3} " + ', '.join(f"{x['code']}{'' if x['ok'] else ' ✗'}" for x in codes))
    json.dump(report, open(os.path.join(CACHE, 'verify-report.json'), 'w'), indent=1, ensure_ascii=False)
    sys.exit(0 if ok_all else 1)


if __name__ == '__main__':
    main()
