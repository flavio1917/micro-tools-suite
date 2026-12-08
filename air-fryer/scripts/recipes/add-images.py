#!/usr/bin/env python3
"""Prepara le immagini di una ricetta nel formato del sito.

  copertina -> public/images/recipes/<image>.webp        (quadrata 1024x1024, ritaglio centrale)
  passaggi  -> public/images/recipes/<image>/step_N.jpg      960x720, JPEG (riserva e dati strutturati)
               public/images/recipes/<image>/step_N.webp     960x720, per desktop e telefoni ad alta densità
               public/images/recipes/<image>/step_N-640.webp 640x480, per la maggior parte dei telefoni
               Tutte ritagliate al centro in 4:3, così hanno la stessa misura; la pagina sceglie
               la versione giusta con srcset.

Uso:
  python3 scripts/recipes/add-images.py <image> --cover copertina.png
  python3 scripts/recipes/add-images.py <image> --steps foto1.png foto2.png ...
  (le due opzioni si possono usare insieme)

Nei passaggi "-" lascia quel numero senza foto: "--steps a.jpg - c.jpg" crea step_1 e step_3
(e cancella un'eventuale foto già presente per il passaggio 2).
Con --start si comincia da un altro numero, senza toccare gli altri passaggi:
"--start 4 --steps d.jpg" aggiorna solo step_4.
Nella copertina le bande uniformi bianche o trasparenti sui bordi vengono tolte prima del ritaglio.
Con --cx si sposta il ritaglio quadrato in orizzontale: 0.5 è il centro (predefinito), 0.45 un po'
a sinistra, 0.55 un po' a destra. Serve quando il piatto non è al centro della foto.
"""
import argparse, os
from PIL import Image, ImageOps

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.abspath(os.path.join(HERE, '..', '..', 'public', 'images', 'recipes'))
STEP_W, STEP_H = 960, 720
STEP_SMALL_W = 640


def crop_ratio(im, rw, rh):
    """Ritaglio centrale alle proporzioni rw:rh."""
    w, h = im.size
    if w * rh > h * rw:
        nw = round(h * rw / rh)
        x0 = (w - nw) // 2
        return im.crop((x0, 0, x0 + nw, h))
    nh = round(w * rh / rw)
    y0 = (h - nh) // 2
    return im.crop((0, y0, w, y0 + nh))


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
    ap.add_argument('image')
    ap.add_argument('--cover')
    ap.add_argument('--steps', nargs='*', default=[])
    ap.add_argument('--start', type=int, default=1, help='numero del primo passaggio dato in --steps')
    ap.add_argument('--cx', type=float, default=0.5, help='centro orizzontale del ritaglio della copertina (0-1)')
    a = ap.parse_args()
    if a.cover:
        im = trim_bands(open_rgb(a.cover))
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
