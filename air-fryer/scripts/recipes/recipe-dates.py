"""Date di pubblicazione delle ricette dalla cronologia git, solo quando sono affidabili.

Uso (dalla cartella air-fryer, con la cronologia completa: git fetch --unshallow):
    python3 scripts/recipes/recipe-dates.py

Scrive src/data/recipe-dates.json, letto da src/components/SchemaRecipe.astro e da
scripts/seo-check.mjs. Le date non si inventano:

- published: giorno (data autore) del primo commit che ha introdotto lo slug nel file dati
  della sua lingua (src/data/recipes-<lingua>.json, seguendo anche il vecchio nome
  src/data/recipes.json), SOLO se quel commit ha aggiunto al massimo 10 ricette a quel
  file. Un commit con più ricette è un import in blocco: la sua data non è quella in cui
  la ricetta è andata online, quindi la data si omette.
- modified: solo se la ricetta ha un campo esplicito "dateModified" nei dati (AAAA-MM-GG).
  Le date dei commit non valgono come modifiche reali.

Ogni ricetta attuale compare nel file: {} vuol dire "valutata, nessuna data affidabile".
Una ricetta assente dal file non è ancora stata valutata (seo-check lo segnala):
va rieseguito dopo aver aggiunto o rinominato ricette e committato i dati.
"""
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))  # air-fryer/
OUT = os.path.join(ROOT, 'src', 'data', 'recipe-dates.json')
LANGS = ['it', 'en', 'es', 'fr']
MAX_ADDED = 10  # oltre questo numero di ricette aggiunte in un commit, la data non è affidabile


def git(*args):
    return subprocess.run(['git', *args], cwd=ROOT, check=True, capture_output=True, text=True).stdout


def history(lang):
    """Commit che toccano il file dati della lingua, dal più vecchio: (sha, giorno autore, percorso)."""
    rel = f'src/data/recipes-{lang}.json'
    # niente --reverse: con --follow git perde i commit precedenti alla rinomina
    out = git('log', '--follow', '--format=@%H %ad', '--date=short', '--name-only', '--', rel)
    commits, cur = [], None
    for line in out.splitlines():
        if line.startswith('@'):
            sha, day = line[1:].split(' ', 1)
            cur = [sha, day, None]
            commits.append(cur)
        elif line.strip() and cur is not None:
            cur[2] = line.strip()  # percorso relativo alla radice del repository, come vuole git show
    return [(sha, day, path) for sha, day, path in reversed(commits) if path]


def load(sha, path):
    try:
        return json.loads(git('show', f'{sha}:{path}'))
    except (subprocess.CalledProcessError, json.JSONDecodeError):
        return None  # file assente o JSON non valido in quel commit: lo si salta


def dates_for(lang):
    first = {}  # slug -> (giorno, ricette aggiunte da quel commit)
    before = set()
    for sha, day, path in history(lang):
        data = load(sha, path)
        if not isinstance(data, list):
            continue
        slugs = {r['slug'] for r in data if isinstance(r, dict) and r.get('slug')}
        added = slugs - before
        for slug in added:
            first.setdefault(slug, (day, len(added)))
        before = slugs
    current = json.load(open(os.path.join(ROOT, 'src', 'data', f'recipes-{lang}.json'), encoding='utf-8'))
    result = {}
    for r in current:
        if not r.get('slug'):
            continue
        entry = {}
        day, added = first.get(r['slug'], (None, 0))
        if day and added <= MAX_ADDED:
            entry['published'] = day
        if r.get('dateModified'):
            entry['modified'] = r['dateModified']
        result[r['slug']] = entry
    return result


def main():
    if git('rev-parse', '--is-shallow-repository').strip() == 'true':
        sys.exit('Cronologia incompleta: esegui prima "git fetch --unshallow".')
    out = {lang: dates_for(lang) for lang in LANGS}
    with open(OUT, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, indent=2, sort_keys=True)
        f.write('\n')
    for lang in LANGS:
        total = sum(1 for r in json.load(open(os.path.join(ROOT, 'src', 'data', f'recipes-{lang}.json'), encoding='utf-8')) if r.get('slug'))
        print(f'{lang}: {sum(1 for v in out[lang].values() if "published" in v)}/{total} ricette con data di pubblicazione, '
              f'{sum(1 for v in out[lang].values() if "modified" in v)} con data di modifica')


if __name__ == '__main__':
    main()
