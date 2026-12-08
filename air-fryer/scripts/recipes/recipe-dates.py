"""Date reali delle ricette (pubblicazione e ultima modifica) dalla cronologia git.

Uso (dalla cartella air-fryer, con la cronologia completa: git fetch --unshallow):
    python3 scripts/recipes/recipe-dates.py

Scrive src/data/recipe-dates.json, letto da src/components/SchemaRecipe.astro per
datePublished e dateModified. Le date non si inventano: una ricetta compare nel
file solo se si trova nella cronologia del suo file dati (src/data/recipes-<lingua>.json,
seguendo anche il vecchio nome src/data/recipes.json).

- published: giorno del primo commit sul ramo in cui la ricetta compare nel file dati
  della sua lingua. La ricetta si segue all'indietro anche se ha cambiato slug,
  immagine o titolo (basta che uno dei tre coincida da un commit al precedente) e
  anche se per un periodo è stata tolta e poi ripristinata.
- modified: giorno dell'ultimo commit che ha cambiato il contenuto mostrato in pagina
  (titolo, descrizione, ingredienti, procedimento, consiglio, tempi, temperatura,
  porzioni, valori nutrizionali, immagine). Non contano i soli campi SEO (seoTitle,
  seoDescription, seoH1, keywords) né lo slug. Si scrive solo se è dopo published.

Va rieseguito dopo aver aggiunto o modificato ricette (e committato i dati):
le ricette non ancora presenti nella cronologia restano senza date.
"""
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))  # air-fryer/
OUT = os.path.join(ROOT, 'src', 'data', 'recipe-dates.json')
LANGS = ['it', 'en', 'es', 'fr']
CONTENT_FIELDS = ['title', 'description', 'ingredients', 'instructions', 'tip', 'temp', 'time',
                  'prep_time', 'portions', 'nutrition', 'image', 'alt']


def git(*args):
    return subprocess.run(['git', *args], cwd=ROOT, check=True, capture_output=True, text=True).stdout


def history(lang):
    """Commit che toccano il file dati della lingua, dal più vecchio: (sha, giorno, percorso)."""
    rel = f'src/data/recipes-{lang}.json'
    # niente --reverse: con --follow git perde i commit precedenti alla rinomina
    out = git('log', '--follow', '--format=@%H %cI', '--name-only', '--', rel)
    commits, cur = [], None
    for line in out.splitlines():
        if line.startswith('@'):
            sha, date = line[1:].split(' ', 1)
            cur = [sha, date[:10], None]
            commits.append(cur)
        elif line.strip() and cur is not None:
            cur[2] = line.strip()  # percorso relativo alla radice del repository, come vuole git show
    return [(sha, day, path) for sha, day, path in reversed(commits) if path]


def load(sha, path):
    try:
        return json.loads(git('show', f'{sha}:{path}'))
    except (subprocess.CalledProcessError, json.JSONDecodeError):
        return None  # file assente o JSON non valido in quel commit: lo si salta


def ids(r):
    return {('slug', r.get('slug')), ('image', r.get('image') or r.get('slug')), ('title', r.get('title'))}


def content(r):
    return json.dumps({k: r.get(k) for k in CONTENT_FIELDS}, sort_keys=True, ensure_ascii=False)


def dates_for(lang):
    commits = history(lang)
    snapshots = []
    for sha, day, path in commits:
        data = load(sha, path)
        if isinstance(data, list):
            snapshots.append((day, [r for r in data if isinstance(r, dict) and r.get('slug')]))
    if not snapshots:
        return {}
    current = json.load(open(os.path.join(ROOT, 'src', 'data', f'recipes-{lang}.json'), encoding='utf-8'))
    result = {}
    for r in current:
        if not r.get('slug'):
            continue
        want = ids(r)
        found = []  # (giorno, contenuto) dal più recente al più vecchio
        gap = False
        for day, recipes in reversed(snapshots):
            # dopo un commit in cui la ricetta mancava vale solo lo stesso slug o la
            # stessa immagine (un titolo uguale da solo non basta a dire che è lei)
            usable = {i for i in want if i[1] is not None and (not gap or i[0] != 'title')}
            match = next((x for x in recipes if ids(x) & usable), None)
            if match is None:
                # assente in questo commit: non ancora creata, oppure tolta e poi
                # rimessa (es. 5 ricette italiane tolte a marzo e rimesse il 16/11):
                # si continua a cercare più indietro
                gap = bool(found)
                continue
            found.append((day, content(match)))
            want = ids(match)
            gap = False
        if not found:
            continue
        found.reverse()  # dal più vecchio
        published = found[0][0]
        modified = published
        for (d0, c0), (d1, c1) in zip(found, found[1:]):
            if c1 != c0:
                modified = d1
        entry = {'published': published}
        if modified > published:
            entry['modified'] = modified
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
        print(f'{lang}: {len(out[lang])}/{total} ricette con data di pubblicazione, '
              f'{sum(1 for v in out[lang].values() if "modified" in v)} con data di modifica')


if __name__ == '__main__':
    main()
