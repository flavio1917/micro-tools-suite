"""Data dell'ultima modifica dei dati dei codici errore, dalla cronologia git.

Uso (dalla cartella air-fryer, dopo aver committato i dati, con la cronologia completa:
git fetch --unshallow):
    python3 scripts/error-codes/error-codes-date.py

Scrive src/data/error-codes-date.json, letto dall'hub dei codici errore e dalle pagine di marca
(«Aggiornato il …» e dateModified). Serve un file committato perché Vercel clona il repository
senza cronologia.

Contano solo i file dei DATI, non i componenti Astro, il layout o il CSS:
- src/data/air-fryer-db.json (codici e testi dei manuali)
- src/data/error-display-messages.json (scritte del display)
Il registro delle fonti (sources.json) e i file errori-*.xlsx non si contano a parte: import.py e
rebuild-air-fryer-db-i18n.py ne riversano il contenuto nei due file qui sopra.

Un commit vale solo se il contenuto cambia davvero: si confrontano i JSON letti, senza i campi
updated_at e verified_at, quindi i commit di sola formattazione non spostano la data.
"hub": ultima modifica di una marca qualsiasi. "brands": ultima modifica dei dati di ogni marca.
Se la data di una marca non è ricavabile la voce manca e la pagina non mostra la data.
"""
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))  # air-fryer/
OUT = os.path.join(ROOT, 'src', 'data', 'error-codes-date.json')
DB = 'src/data/air-fryer-db.json'
MESSAGES = 'src/data/error-display-messages.json'
IGNORED = ('updated_at', 'verified_at')


def git(*args):
    return subprocess.run(['git', *args], cwd=ROOT, check=True, capture_output=True, text=True).stdout


def load(sha, rel):
    try:
        return json.loads(git('show', f'{sha}:./{rel}'))
    except (subprocess.CalledProcessError, json.JSONDecodeError):
        return []  # file assente o non valido in quel commit


def clean(x):
    if isinstance(x, dict):
        return {k: clean(v) for k, v in x.items() if k not in IGNORED}
    return [clean(v) for v in x] if isinstance(x, list) else x


def by_brand(sha):
    """Dati di ogni marca in quel commit, in una forma confrontabile."""
    out, brand_of = {}, {}
    for m in load(sha, DB):
        if not isinstance(m, dict) or not m.get('brand_slug'):
            continue
        brand_of[m.get('canonical_slug')] = m['brand_slug']
        out.setdefault(m['brand_slug'], []).append(json.dumps(clean(m), sort_keys=True))
    for x in load(sha, MESSAGES):
        if x.get('model_id') in brand_of:
            out[brand_of[x['model_id']]].append(json.dumps(clean(x), sort_keys=True))
    return {b: sorted(v) for b, v in out.items()}


def main():
    if git('rev-parse', '--is-shallow-repository').strip() == 'true':
        sys.exit('Cronologia incompleta: esegui prima "git fetch --unshallow".')
    if git('status', '--porcelain', '--', DB, MESSAGES).strip():
        sys.exit('Ci sono dati non ancora committati: la data verrebbe sbagliata.')
    log = [line.split(' ') for line in git('log', '--format=%H %cs', '--', DB, MESSAGES).splitlines()]
    current = by_brand('HEAD')
    dates = {}
    newer = None  # (giorno, dati) del commit successivo
    for sha, day in log:  # dal più recente
        data = by_brand(sha)
        if newer:
            for b in current:
                if b not in dates and data.get(b) != newer[1].get(b):
                    dates[b] = newer[0]
        newer = (day, data)
        if len(dates) == len(current):
            break
    else:
        for b in current:
            if newer and b in newer[1]:
                dates.setdefault(b, newer[0])
    out = {'hub': max(dates.values()) if dates else None, 'brands': dict(sorted(dates.items()))}
    with open(OUT, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
        f.write('\n')
    print(json.dumps(out, ensure_ascii=False))


if __name__ == '__main__':
    main()
