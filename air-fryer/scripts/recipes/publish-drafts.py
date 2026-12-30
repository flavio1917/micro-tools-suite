#!/usr/bin/env python3
"""Pubblica nel sito le ricette in bozza (scripts/recipes/drafts/*.json) che hanno già la copertina.

Una bozza contiene la ricetta nelle 4 lingue e il nome della cartella immagini ("image").
La ricetta entra nei 4 file src/data/recipes-<lang>.json SOLO se esiste
public/images/recipes/<image>.webp: senza copertina la pagina avrebbe un'immagine rotta.
Le foto dei passaggi (public/images/recipes/<image>/step_N.jpg) sono facoltative.

Le ricette nuove vanno in cima all'elenco, così compaiono per prime nel ricettario.
Uso:  python3 scripts/recipes/publish-drafts.py [file-bozza.json ...]   (default: tutte le bozze)
"""
import glob, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
LANGS = ('it', 'en', 'es', 'fr')


def load(lang):
    return json.load(open(os.path.join(ROOT, 'src', 'data', f'recipes-{lang}.json'), encoding='utf-8'))


def save(lang, data):
    with open(os.path.join(ROOT, 'src', 'data', f'recipes-{lang}.json'), 'w', encoding='utf-8') as f:
        f.write(json.dumps(data, ensure_ascii=False, indent=2))


def main():
    files = sys.argv[1:] or sorted(glob.glob(os.path.join(HERE, 'drafts', '*.json')))
    data = {l: load(l) for l in LANGS}
    slugs = {l: {r['slug'] for r in data[l]} for l in LANGS}
    new = {l: [] for l in LANGS}
    waiting, done = [], []
    for path in files:
        for d in json.load(open(path, encoding='utf-8')):
            base = d['image']
            if not os.path.exists(os.path.join(ROOT, 'public', 'images', 'recipes', f'{base}.webp')):
                waiting.append(base)
                continue
            if all(d[l]['slug'] in slugs[l] for l in LANGS):
                continue  # già pubblicata
            for l in LANGS:
                rec = dict(d[l])
                if rec['slug'] in slugs[l]:
                    sys.exit(f"ERRORE: lo slug {l}/{rec['slug']} esiste già ma la ricetta non è completa nelle 4 lingue")
                if l == 'it':
                    if rec['slug'] != base:
                        rec['image'] = base
                else:
                    rec['isItalian'] = bool(d.get('italian'))
                    rec['image'] = base
                    rec['is_sanitized'] = True
                new[l].append(rec)
            done.append(base)
    if done:
        for l in LANGS:
            save(l, new[l] + data[l])
    print(f"pubblicate {len(done)}: {', '.join(done) or '-'}")
    if waiting:
        print(f"in attesa di copertina {len(waiting)}: {', '.join(waiting)}")


if __name__ == '__main__':
    main()
