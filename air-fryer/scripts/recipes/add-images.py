#!/usr/bin/env python3
"""Prepara le immagini di una ricetta nel formato del sito.

  copertina -> public/images/recipes/<image>.webp        (quadrata 1024x1024, ritaglio centrale)
  passaggi  -> public/images/recipes/<image>/step_N.jpg  (lato lungo 1280 px, nell'ordine dato)

Uso:
  python3 scripts/recipes/add-images.py <image> --cover copertina.png
  python3 scripts/recipes/add-images.py <image> --steps foto1.png foto2.png ...
  (le due opzioni si possono usare insieme)
"""
import argparse, os
from PIL import Image, ImageOps

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.abspath(os.path.join(HERE, '..', '..', 'public', 'images', 'recipes'))


def open_rgb(path):
    return ImageOps.exif_transpose(Image.open(path)).convert('RGB')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('image')
    ap.add_argument('--cover')
    ap.add_argument('--steps', nargs='*', default=[])
    a = ap.parse_args()
    if a.cover:
        im = open_rgb(a.cover)
        side = min(im.size)
        im = im.crop(((im.width - side) // 2, (im.height - side) // 2, (im.width + side) // 2, (im.height + side) // 2))
        im = im.resize((1024, 1024), Image.LANCZOS)
        dest = os.path.join(OUT, f'{a.image}.webp')
        im.save(dest, 'WEBP', quality=82, method=6)
        print('copertina', dest, f'{os.path.getsize(dest) // 1024} KB')
    for i, p in enumerate(a.steps, 1):
        im = open_rgb(p)
        im.thumbnail((1280, 1280), Image.LANCZOS)
        os.makedirs(os.path.join(OUT, a.image), exist_ok=True)
        dest = os.path.join(OUT, a.image, f'step_{i}.jpg')
        im.save(dest, 'JPEG', quality=85, optimize=True, progressive=True)
        print('passaggio', i, dest, im.size, f'{os.path.getsize(dest) // 1024} KB')


if __name__ == '__main__':
    main()
