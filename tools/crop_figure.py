"""Cuts a drawing out of a lesson PDF for the site, and prints the <img> tag to paste into the lesson.

The page is rendered, the chosen part kept, the white margins trimmed, the picture scaled to at most
1400 pixels wide and saved as WebP. Crop only the drawing: no headers or footers, which may carry names.

usage:
  python3 tools/crop_figure.py <pdf> <page> <out.webp> [--box x0,y0,x1,y1] [--dpi 200] [--alt "..."]

  --box   the part of the page to keep, as fractions of its width and height from the top left corner,
          e.g. 0.05,0.30,0.95,0.62; the whole page by default
  --alt   what the picture shows, in Hebrew (the tests require it)

For technical drawing only: there the drawings come straight from the summaries; other topics draw
them anew as SVG (CLAUDE.md). <out.webp> goes under content/technical-drawing/img/lesson-NN/, and the
printed src is relative to the lesson file, as the site expects. Needs pdftoppm (poppler-utils) and
Pillow with WebP.
"""
import argparse
import html
import os
import subprocess
import sys
import tempfile

from PIL import Image, ImageChops

MAX_WIDTH = 1400
QUALITY = 80


def render(pdf, page, dpi):
    with tempfile.TemporaryDirectory() as tmp:
        prefix = os.path.join(tmp, 'p')
        subprocess.run(['pdftoppm', '-r', str(dpi), '-f', str(page), '-l', str(page), '-png', pdf, prefix], check=True)
        name = next(n for n in os.listdir(tmp) if n.endswith('.png'))
        return Image.open(os.path.join(tmp, name)).convert('RGB')


def trim(im, pad=12):
    """Drops the near-white margins around the drawing, keeping a little air."""
    bg = Image.new('RGB', im.size, (255, 255, 255))
    diff = ImageChops.difference(im, bg).convert('L').point(lambda v: 255 if v > 18 else 0)
    box = diff.getbbox()
    if not box:
        return im
    x0, y0, x1, y1 = box
    return im.crop((max(0, x0 - pad), max(0, y0 - pad), min(im.width, x1 + pad), min(im.height, y1 + pad)))


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('pdf')
    ap.add_argument('page', type=int)
    ap.add_argument('out')
    ap.add_argument('--box', default='0,0,1,1')
    ap.add_argument('--dpi', type=int, default=200)
    ap.add_argument('--alt', default='')
    a = ap.parse_args()

    im = render(a.pdf, a.page, a.dpi)
    fx0, fy0, fx1, fy1 = (float(v) for v in a.box.split(','))
    im = im.crop((int(fx0 * im.width), int(fy0 * im.height), int(fx1 * im.width), int(fy1 * im.height)))
    im = trim(im)
    if im.width > MAX_WIDTH:
        im = im.resize((MAX_WIDTH, round(im.height * MAX_WIDTH / im.width)), Image.LANCZOS)
    os.makedirs(os.path.dirname(os.path.abspath(a.out)) or '.', exist_ok=True)
    im.save(a.out, 'WEBP', quality=QUALITY, method=6)

    # the src as the lesson file sees it: relative to content/<topic>/
    out = os.path.abspath(a.out).replace(os.sep, '/')
    marker = '/content/'
    src = out.split(marker, 1)[1].split('/', 1)[1] if marker in out else a.out
    size = os.path.getsize(a.out) // 1024
    print(f'{a.out}: {im.width} × {im.height}, {size} KB', file=sys.stderr)
    if size > 400:
        print('more than 400 KB: crop tighter, or lower --dpi', file=sys.stderr)
    print(f'<img src="{html.escape(src)}" alt="{html.escape(a.alt or "…")}" width="{im.width}" height="{im.height}" loading="lazy">')


if __name__ == '__main__':
    main()
