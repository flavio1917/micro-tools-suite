#!/usr/bin/env python3
"""Prepara le immagini di una ricetta nel formato del sito.

  copertina -> public/images/recipes/<image>.webp        (quadrata 1024x1024, ritaglio centrale)
               public/images/recipes/<image>-4x3.webp    1024x768  } formati per i dati strutturati
               public/images/recipes/<image>-16x9.webp   1024x576  } Recipe (Google consiglia 1:1, 4:3, 16:9)
  passaggi  -> public/images/recipes/<image>/step_N.jpg      960x720, JPEG (riserva e dati strutturati)
               public/images/recipes/<image>/step_N.webp     960x720, per desktop e telefoni ad alta densità
               public/images/recipes/<image>/step_N-640.webp 640x480, per la maggior parte dei telefoni
               Tutte ritagliate al centro in 4:3, così hanno la stessa misura; la pagina sceglie
               la versione giusta con srcset.

Uso:
  python3 scripts/recipes/add-images.py <image> --cover copertina.png
  python3 scripts/recipes/add-images.py <image> --steps foto1.png foto2.png ...
  (le due opzioni si possono usare insieme)
  python3 scripts/recipes/add-images.py <image> --formats [--cy 0.4]
  python3 scripts/recipes/add-images.py --all-formats

Nei passaggi "-" lascia quel numero senza foto: "--steps a.jpg - c.jpg" crea step_1 e step_3
(e cancella un'eventuale foto già presente per il passaggio 2).
Con --start si comincia da un altro numero, senza toccare gli altri passaggi:
"--start 4 --steps d.jpg" aggiorna solo step_4.
Nella copertina le bande uniformi bianche o trasparenti sui bordi vengono tolte prima del ritaglio.
Con --cx si sposta il ritaglio quadrato in orizzontale: 0.5 è il centro (predefinito), 0.45 un po'
a sinistra, 0.55 un po' a destra. Serve quando il piatto non è al centro della foto.

Formati 4:3 e 16:9 (e 1:1 se la copertina non è quadrata, <image>-1x1.webp): con --cover si
ricavano dalla foto originale; --formats li rifà partendo dalla copertina già pubblicata e
--all-formats li crea per tutte le copertine usate dalle ricette che non li hanno ancora.
Con --cy si sposta il ritaglio in verticale (0.5 centro, 0.4 un po' più in alto) se il piatto
viene tagliato; i valori già scelti sono in FORMAT_CY. Lato massimo 1024 px, senza ingrandire
le foto piccole.
"""
import argparse, json, os
from PIL import Image, ImageOps

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.abspath(os.path.join(HERE, '..', '..', 'public', 'images', 'recipes'))
STEP_W, STEP_H = 960, 720
STEP_SMALL_W = 640
COVER_FORMATS = {'4x3': (4, 3), '16x9': (16, 9)}
COVER_FORMAT_MAX_W = 1024
# Centro verticale dei formati scelto guardando i ritagli: con 0.5 si tagliava la cima del piatto.
FORMAT_CY = {
    'alberello-pasta-sfoglia-pesto': 0.36,
    'cheeseburger-sliders': 0.45,
    'hamburger-tacchino-asiatico': 0.43,
    'muffin-gocce-cioccolato': 0.36,
    'muffin-mirtilli-rossi': 0.46,
    'sandwich-bistecca-rafano': 0.47,
    'souffle-cioccolato': 0.47,
}
DATA = os.path.abspath(os.path.join(HERE, '..', '..', 'src', 'data'))


def crop_ratio(im, rw, rh, cx=0.5, cy=0.5):
    """Ritaglio alle proporzioni rw:rh, centrato in (cx, cy) (0.5, 0.5 = centro)."""
    w, h = im.size
    if w * rh > h * rw:
        nw = round(h * rw / rh)
        x0 = max(0, min(w - nw, round(w * cx - nw / 2)))
        return im.crop((x0, 0, x0 + nw, h))
    nh = round(w * rh / rw)
    y0 = max(0, min(h - nh, round(h * cy - nh / 2)))
    return im.crop((0, y0, w, y0 + nh))


def save_cover_formats(im, image, cx=0.5, cy=0.5, with_1x1=False):
    """Copertina nei formati 4:3 e 16:9 (e 1:1 se with_1x1) per i dati strutturati Recipe.
    Senza 1:1 toglie un eventuale <image>-1x1.webp rimasto: la copertina quadrata vale già da 1:1."""
    ratios = dict(COVER_FORMATS, **({'1x1': (1, 1)} if with_1x1 else {}))
    stale = os.path.join(OUT, f'{image}-1x1.webp')
    if not with_1x1 and os.path.exists(stale):
        os.remove(stale)
    for name, (rw, rh) in ratios.items():
        c = crop_ratio(im, rw, rh, cx, cy)
        tw = min(COVER_FORMAT_MAX_W, c.width)
        c = c.resize((tw, round(tw * rh / rw)), Image.LANCZOS)
        dest = os.path.join(OUT, f'{image}-{name}.webp')
        c.save(dest, 'WEBP', quality=82, method=6)
        print(f'formato {name}: {dest} {c.width}x{c.height} {os.path.getsize(dest) // 1024} KB')


def formats_from_cover(image, cx=0.5, cy=None):
    """Formati ricavati dalla copertina già pubblicata (<image>.webp); 1:1 solo se non è quadrata."""
    if cy is None:
        cy = FORMAT_CY.get(image, 0.5)
    im = open_rgb(os.path.join(OUT, f'{image}.webp'))
    save_cover_formats(im, image, cx, cy, with_1x1=im.width != im.height)


def missing_formats(image):
    """Formati che mancano per la copertina <image>.webp."""
    names = list(COVER_FORMATS)
    with Image.open(os.path.join(OUT, f'{image}.webp')) as im:
        if im.width != im.height:
            names.append('1x1')
    return [n for n in names if not os.path.exists(os.path.join(OUT, f'{image}-{n}.webp'))]


def cover_images():
    """Nomi delle copertine usate dalle ricette (campo image, o slug se manca)."""
    names = set()
    for lang in ('it', 'en', 'es', 'fr'):
        with open(os.path.join(DATA, f'recipes-{lang}.json'), encoding='utf-8') as f:
            names.update(r.get('image') or r['slug'] for r in json.load(f) if r.get('slug'))
    return sorted(names)


def open_rgb(path):
    im = ImageOps.exif_transpose(Image.open(path))
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA')
        bg = Image.new('RGBA', im.size, (255, 255, 255, 255))
        im = Image.alpha_composite(bg, im)
    return im.convert('RGB')


def trim_bands(im, thr=245):
    """Toglie righe e colonne quasi bianche sui bordi (bande di letterbox)."""
    g = im.convert('L')
    w, h = g.size
    px = g.load()
    def white_row(y): return min(px[x, y] for x in range(0, w, 4)) >= thr
    def white_col(x): return min(px[x, y] for y in range(0, h, 4)) >= thr
    top = 0
    while top < h // 3 and white_row(top): top += 1
    bottom = h
    while bottom > h - h // 3 and white_row(bottom - 1): bottom -= 1
    left = 0
    while left < w // 3 and white_col(left): left += 1
    right = w
    while right > w - w // 3 and white_col(right - 1): right -= 1
    if (left, top, right, bottom) != (0, 0, w, h):
        print(f'tolte bande: sopra {top}, sotto {h - bottom}, sinistra {left}, destra {w - right}')
    return im.crop((left, top, right, bottom))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('image', nargs='?')
    ap.add_argument('--cover')
    ap.add_argument('--formats', action='store_true', help='rifà 4:3 e 16:9 dalla copertina già pubblicata')
    ap.add_argument('--all-formats', action='store_true', help='crea i formati mancanti per tutte le copertine')
    ap.add_argument('--cy', type=float, help='centro verticale del ritaglio dei formati (0-1, predefinito 0.5 o FORMAT_CY)')
    ap.add_argument('--steps', nargs='*', default=[])
    ap.add_argument('--start', type=int, default=1, help='numero del primo passaggio dato in --steps')
    ap.add_argument('--cx', type=float, default=0.5, help='centro orizzontale del ritaglio della copertina (0-1)')
    a = ap.parse_args()
    if a.all_formats:
        for image in cover_images():
            if missing_formats(image):
                formats_from_cover(image)
        return
    if not a.image:
        ap.error('manca il nome dell\'immagine')
    if a.formats:
        formats_from_cover(a.image, a.cx, a.cy)
    if a.cover:
        im = trim_bands(open_rgb(a.cover))
        save_cover_formats(im, a.image, a.cx, 0.5 if a.cy is None else a.cy)  # dalla foto intera, prima del ritaglio quadrato
        side = min(im.size)
        x0 = round(im.width * a.cx - side / 2)
        x0 = max(0, min(im.width - side, x0))
        y0 = (im.height - side) // 2
        im = im.crop((x0, y0, x0 + side, y0 + side))
        im = im.resize((1024, 1024), Image.LANCZOS)
        dest = os.path.join(OUT, f'{a.image}.webp')
        im.save(dest, 'WEBP', quality=82, method=6)
        print('copertina', dest, f'{os.path.getsize(dest) // 1024} KB')
    for i, p in enumerate(a.steps, a.start):
        folder = os.path.join(OUT, a.image)
        names = [f'step_{i}.jpg', f'step_{i}.webp', f'step_{i}-{STEP_SMALL_W}.webp']
        if p == '-':
            for n in names:
                if os.path.exists(os.path.join(folder, n)):
                    os.remove(os.path.join(folder, n))
            print('passaggio', i, 'senza foto')
            continue
        os.makedirs(folder, exist_ok=True)
        big = crop_ratio(open_rgb(p), 4, 3).resize((STEP_W, STEP_H), Image.LANCZOS)
        small = big.resize((STEP_SMALL_W, STEP_SMALL_W * STEP_H // STEP_W), Image.LANCZOS)
        jpg, webp, webp_s = (os.path.join(folder, n) for n in names)
        big.save(jpg, 'JPEG', quality=80, optimize=True, progressive=True)
        big.save(webp, 'WEBP', quality=76, method=6)
        small.save(webp_s, 'WEBP', quality=76, method=6)
        kb = lambda f: os.path.getsize(f) // 1024
        print(f'passaggio {i}: jpg {kb(jpg)} KB, webp {kb(webp)} KB, webp 640 {kb(webp_s)} KB')

if __name__ == '__main__':
    main()
