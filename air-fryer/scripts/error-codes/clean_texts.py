#!/usr/bin/env python3
"""Corregge alla fonte i testi dei codici errore in src/data/air-fryer-db.json.

I modelli arrivati dai file errori-*.xlsx portano con sé difetti di estrazione dai PDF: righe
spezzate, pezzi della riga successiva della tabella incollati in fondo, «Airfryer» sostituito con
«La friggitrice ad aria» senza adattare la frase, gravità incollata alla parola seguente.
Le regole stanno qui e non nell'HTML: rebuild-air-fryer-db-i18n.py le applica quando rigenera il
database, e lo script si può rilanciare senza effetti sui testi già corretti.

Uso:  python3 scripts/error-codes/clean_texts.py           corregge e scrive il database
      python3 scripts/error-codes/clean_texts.py --check   non scrive; esce con 1 se resta un difetto
"""
import json, os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
DB = os.path.join(ROOT, 'src', 'data', 'air-fryer-db.json')
LANGS = ('it', 'en', 'es', 'fr')

# Gravità ammesse, per lingua e livello.
SEVERITY_LABELS = {
    'it': {'low': 'Bassa', 'medium': 'Media', 'high': 'Alta'},
    'en': {'low': 'Low', 'medium': 'Medium', 'high': 'High'},
    'es': {'low': 'Baja', 'medium': 'Media', 'high': 'Alta'},
    'fr': {'low': 'Basse', 'medium': 'Moyenne', 'high': 'Haute'},
}

# Inizio della riga successiva della tabella Philips, rimasto in coda al testo («Sullo schermo … i codici»).
DANGLING = {
    'it': r"\s*Sullo schermo di (?:La friggitrice ad aria|Airfryer) (?:vengono visualizzati i codici|viene visualizzata la scritta)\s*$",
    'en': r"\s*(?:The air fryer display shows the codes|On the air fryer display appears the text)\s*$",
    'es': r"\s*En la pantalla de la freidora de aire (?:se muestran los códigos|aparece el texto)\s*$",
    'fr': r"\s*Sur l'écran de la friteuse à air (?:s'affichent les codes|s'affiche le texte)\s*$",
}

# Rimandi a pagine del manuale che sul sito non portano da nessuna parte.
PAGE_REF = {'it': r"\s*\(vedi pagina \d+\)", 'en': r"\s*\(see page \d+\)", 'es': r"\s*\(véase página \d+\)", 'fr': r"\s*\(voir page \d+\)"}

# Concordanze e parole sbagliate.
WORDING = {
    'it': [
        (r"\b([Ll]a friggitrice ad aria potrebbe essere) stato\s+conservato\b", r"\1 stata conservata"),
        (r"rotto/difettato", "guasto o difettoso"),
        (r"\bdifettat([oaie])\b", lambda m: 'difettos' + m.group(1)),
        (r"\bdi La friggitrice", "della friggitrice"),
        (r"\bsistema La friggitrice ad aria", "sistema della friggitrice ad aria"),
    ],
    'en': [(r"broken/defective", "broken or defective")],
    'es': [(r"roto/defectuoso", "roto o defectuoso")],
    'fr': [(r"cassé/défectueux", "cassé ou défectueux"), (r"service de service clientèle", "service clientèle")],
}

MODEL_NAME = [
    (r"^The Serie (\d+) Air Fryer$", r"Airfryer \1 Series"),
    (r"^Quart Mini Air Fryer$", "Lite 2.1-Quart Mini Air Fryer"),  # nome troncato: copertina del manuale CAF-LI211
]
MAX_SYMPTOM_WORDS = 60  # oltre, il «sintomo» è l'intera tabella problemi/soluzioni del manuale incollata


def clean_text(text: str, lang: str) -> str:
    out = re.sub(r"\s+", " ", text or "").strip()
    out = re.sub(DANGLING[lang], "", out)
    out = re.sub(PAGE_REF[lang], "", out)
    for pattern, repl in WORDING[lang]:
        out = re.sub(pattern, repl, out)
    out = re.sub(r"\s+([.,])", r"\1", out).strip()
    if out and out[-1] not in ".!?»":
        out += "."
    return out


def clean_symptom(text: str, lang: str) -> str:
    out = re.sub(r"\s+", " ", text or "").strip()
    return "" if len(out.split()) > MAX_SYMPTOM_WORDS else out


def clean_db(models: list) -> int:
    """Corregge i modelli sul posto; restituisce quanti campi sono cambiati."""
    changed = 0

    def put(obj, key, value):
        nonlocal changed
        if obj.get(key) != value:
            obj[key] = value
            changed += 1

    for m in models:
        for lang, name in list((m.get("model_names") or {}).items()):
            for pattern, repl in MODEL_NAME:
                name = re.sub(pattern, repl, name)
            put(m["model_names"], lang, name)
        codes = m.get("error_codes") or []
        for c in codes:
            for lang in LANGS:
                loc = c["localized"][lang]
                put(loc, "diagnosis", clean_text(loc.get("diagnosis"), lang))
                put(loc, "user_symptom", clean_symptom(loc.get("user_symptom"), lang))
    # Stessa spiegazione, stessa classe: un codice senza classificazione, o classificato in modo diverso,
    # prende quella più usata per lo stesso testo. I modelli del registro (hanno la «quote») non si toccano:
    # la loro classe è in sources.json.
    legacy = [c for m in models for c in m.get("error_codes") or [] if not (c.get("source") or {}).get("quote")]
    same_text = lambda c: c["localized"]["it"]["diagnosis"].lower().split(". se non")[0]
    klass = lambda c: (c.get("severity_level"), c["localized"]["it"].get("classification"))
    votes = {}
    for c in legacy:
        if c.get("severity_level") in ("low", "medium", "high"):
            votes.setdefault(same_text(c), []).append(c)
    for c in legacy:
        same = votes.get(same_text(c))
        if not same:
            continue
        best = max(same, key=lambda x: (sum(klass(y) == klass(x) for y in same), klass(x) == klass(c)))
        put(c, "severity_level", best["severity_level"])
        put(c, "color", best["color"])
        for lang in LANGS:
            put(c["localized"][lang], "classification", best["localized"][lang].get("classification", ""))
    for m in models:
        for c in m.get("error_codes") or []:
            for lang in LANGS:
                put(c["localized"][lang], "severity_label", SEVERITY_LABELS[lang].get(c.get("severity_level"), ""))
    return changed


def main():
    models = json.load(open(DB, encoding="utf-8"))
    changed = clean_db(models)
    if "--check" in sys.argv:
        print(f"clean_texts: {changed} campi da correggere")
        sys.exit(1 if changed else 0)
    if changed:
        with open(DB, "w", encoding="utf-8") as f:
            json.dump(models, f, ensure_ascii=False, indent=2)
    print(f"clean_texts: {changed} campi corretti")


if __name__ == "__main__":
    main()
