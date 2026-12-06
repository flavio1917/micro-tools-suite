#!/usr/bin/env python3
"""Prepara le immagini di una ricetta nel formato del sito.

  copertina -> public/images/recipes/<image>.webp        (quadrata 1024x1024, ritaglio centrale)
  passaggi  -> public/images/recipes/<image>/step_N.jpg  (lato lungo 1280 px, nell'ordine dato)

Uso:
  python3 scripts/recipes/add-images.py <image> --cover copertina.png
  python3 scripts/recipes/add-images.py <image> --steps foto1.png foto2.png ...
  (le due opzioni si possono usare insieme)

Nei passaggi "-" lascia quel numero senza foto: "--steps a.jpg - c.jpg" crea step_1 e step_3.
Nella copertina le bande uniformi bianche o trasparenti sui bordi vengono tolte prima del ritaglio.
Con --cx si sposta il ritaglio quadrato in orizzontale: 0.5 è il centro (predefinito), 0.45 un po'
a sinistra, 0.55 un po' a destra. Serve quando il piatto non è al centro della foto.
"""
import argparse, os
from PIL import Image, ImageOps

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.abspath(os.path.join(HERE, '..', '..', 'public', 'images', 'recipes'))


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
    for i, p in enumerate(a.steps, 1):
        if p == '-':
            print('passaggio', i, 'senza foto')
            continue
        im = open_rgb(p)
        im.thumbnail((1280, 1280), Image.LANCZOS)
        os.makedirs(os.path.join(OUT, a.image), exist_ok=True)
        dest = os.path.join(OUT, a.image, f'step_{i}.jpg')
        im.save(dest, 'JPEG', quality=85, optimize=True, progressive=True)
        print('passaggio', i, dest, im.size, f'{os.path.getsize(dest) // 1024} KB')


if __name__ == '__main__':
    main()
