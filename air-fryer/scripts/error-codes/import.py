#!/usr/bin/env python3
"""Importa nel database del sito (src/data/air-fryer-db.json) i modelli del registro sources.json
che hanno superato verify.py. I modelli già presenti con lo stesso canonical_slug vengono aggiornati.

Foto: scripts/error-codes/photos/<id>.webp (600x600, sfondo bianco) -> public/images/air-fryers/<brand>/<id>.webp
image_path resta vuoto se la foto non c'è né in photos/ né già in public/ (niente immagini rotte).
Fonti HTML (manual.type = "html"): manual_page è null.
Un modello già importato e identico a prima conserva le sue date (updated_at, verified_at).
manual_refs: aggiunge ai modelli dei file errori-*.xlsx il manuale ufficiale e la pagina per lingua.
display_messages: scrive src/data/error-display-messages.json (scritte del display che non sono codici).
Alla fine applica le regole di clean_texts.py.
Uso:  python3 scripts/error-codes/import.py
"""
import json, os, shutil, sys
from datetime import datetime, timezone

from clean_texts import clean_db

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
DB = os.path.join(ROOT, 'src', 'data', 'air-fryer-db.json')
MESSAGES = os.path.join(ROOT, 'src', 'data', 'error-display-messages.json')
REPORT = os.path.join(ROOT, '.error-codes-cache', 'verify-report.json')

# Classi di gravità già usate nel database (stessi testi nelle 4 lingue).
SEVERITY = {
    'hardware': ('high', 'red', {'it': ('Riparazione Hardware', 'Alta'), 'en': ('Hardware Repair', 'High'), 'es': ('Reparación de Hardware', 'Alta'), 'fr': ('Réparation Matérielle', 'Haute')}),
    'power': ('high', 'red', {'it': ('Errore Alimentazione Elettrica', 'Alta'), 'en': ('Electrical Power Supply Error', 'High'), 'es': ('Error de Alimentación Eléctrica', 'Alta'), 'fr': ("Erreur d'Alimentation Électrique", 'Haute')}),
    'ambient': ('medium', 'yellow', {'it': ('Ripristino Termico Ambientale', 'Media'), 'en': ('Environmental Thermal Restoration', 'Medium'), 'es': ('Restablecimiento Térmico Ambiental', 'Media'), 'fr': ('Restauration Thermique Ambiante', 'Moyenne')}),
    'user_check': ('low', 'green', {'it': ('Controllo Utente', 'Bassa'), 'en': ('User Check', 'Low'), 'es': ('Comprobación del Usuario', 'Baja'), 'fr': ('Vérification Utilisateur', 'Basse')}),
    'cooldown': ('medium', 'yellow', {'it': ('Spegnimento e Raffreddamento', 'Media'), 'en': ('Switch Off and Cool Down', 'Medium'), 'es': ('Apagado y Enfriamiento', 'Media'), 'fr': ('Arrêt et Refroidissement', 'Moyenne')}),
}


def undated(x):
    """Copia senza date, per capire se un modello è cambiato davvero. Per le fonti HTML (senza pagina)
    si ignora anche l'impronta: la pagina cambia a ogni scaricamento anche se il testo è lo stesso."""
    if isinstance(x, dict):
        skip = {'updated_at', 'verified_at'} | ({'manual_sha256'} if x.get('manual_page', 0) is None else set())
        return {k: undated(v) for k, v in x.items() if k not in skip}
    return [undated(v) for v in x] if isinstance(x, list) else x


def apply_refs(src: dict, verified: dict, db: list, today: str):
    """Manuale ufficiale, pagina per lingua e frase sui codici dei modelli importati dagli xlsx."""
    by_slug = {m['canonical_slug']: m for m in db}
    for r in src.get('manual_refs', []):
        if r['id'] not in verified:
            print(f"manual_refs saltato (non verificato): {r['id']}"); continue
        for e in r['entries']:
            for c in by_slug[r['id']]['error_codes']:
                if c['code'] not in e['codes']:
                    continue
                source = {**(c.get('source') or {}), 'manual_url': r['manual']['url'], 'manual_page': e['pages'].get('en'),
                          'manual_pages': e['pages'], 'manual_sha256': verified[r['id']]['sha256'], 'quote': e['quotes']['en']}
                if e.get('printed_as'):
                    source['printed_as'] = e['printed_as']
                if undated(c.get('source')) != undated(source):
                    c['source'] = {**source, 'verified_at': today}
                for lang, text in (e.get('text') or {}).items():
                    c['localized'][lang]['diagnosis'] = text


def write_messages(src: dict, verified: dict):
    block = src.get('display_messages') or {'items': [], 'texts': {}}
    manuals = {m['id']: m['manual'] for m in src['models']}
    out = [{'display': it['display'], 'group': it['group'], 'model_id': it['model_id'], 'meaning': block['texts'][it['text']],
            'source': {'manual_url': manuals[it['model_id']]['url'], 'manual_page': it.get('printed_page') or it['pdf_page'], 'quote': it['quote']}}
           for it in block['items'] if f"{it['model_id']}:{it['display']}" in verified]
    with open(MESSAGES, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
        f.write('\n')
    print(f'scritte del display: {len(out)} su {len(block["items"])}')


def main():
    src = json.load(open(os.path.join(HERE, 'sources.json')))
    verified = {r['id']: r for r in json.load(open(REPORT)) if r.get('ok')} if os.path.exists(REPORT) else {}
    db = json.load(open(DB))
    by_slug = {m['canonical_slug']: i for i, m in enumerate(db)}
    now = datetime.now(timezone.utc).isoformat()
    added, skipped = [], []
    for m in src['models']:
        if m['id'] not in verified:
            skipped.append(m['id']); continue
        photo_src = os.path.join(HERE, 'photos', f"{m['id']}.webp")
        image_path = f"/images/air-fryers/{m['brand_slug']}/{m['id']}.webp"
        dest = os.path.join(ROOT, 'public', image_path.lstrip('/'))
        if os.path.exists(photo_src):
            os.makedirs(os.path.dirname(dest), exist_ok=True)
            shutil.copyfile(photo_src, dest)
        elif not os.path.exists(dest):
            image_path = ''
        manual_page = None if m['manual'].get('type') == 'html' else (m['manual'].get('printed_page') or m['manual'].get('pdf_page'))
        source = {'manual_url': m['manual']['url'], 'specs_url': m['manual']['url'], 'manual_page': manual_page,
                  'manual_sha256': verified[m['id']].get('sha256'), 'verified_at': now[:10]}
        codes = []
        for cid in m['codes']:
            c = src['codes'][cid]
            level, color, labels = SEVERITY[c['severity']]
            codes.append({
                'code': c['code'], 'display_code': c['display_code'], 'aliases': c.get('aliases', []),
                'localized': {l: {'diagnosis': c['text'][l], 'user_symptom': '', 'classification': labels[l][0], 'severity_label': labels[l][1]} for l in ('it', 'en', 'es', 'fr')},
                'severity_level': level, 'color': color, 'source_language': m['manual']['language'],
                'source': {**source, 'quote': c['quote']},
            })
        entry = {
            'canonical_slug': m['id'], 'route_slug': m['route_slug'], 'brand_slug': m['brand_slug'], 'brand': m['brand'],
            'model_names': m['names'], 'model_spec': m['model_spec'], 'specs': m['specs'], 'source': source,
            'image_path': image_path, 'error_codes': codes, 'updated_at': now,
        }
        if m['id'] in by_slug:
            if undated(db[by_slug[m['id']]]) != undated(entry):
                db[by_slug[m['id']]] = entry
        else:
            db.append(entry)
        added.append(m['id'])
    apply_refs(src, verified, db, now[:10])
    clean_db(db)
    with open(DB, 'w', encoding='utf-8') as f:
        json.dump(db, f, ensure_ascii=False, indent=2)
    write_messages(src, verified)
    print(f'importati {len(added)}: {", ".join(added)}')
    if skipped:
        print(f'saltati (non verificati) {len(skipped)}: {", ".join(skipped)}')
        sys.exit(1)


if __name__ == '__main__':
    main()
