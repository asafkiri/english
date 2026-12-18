"""Regenerate the original book-organization illustration.
Requires ReportLab, PyMuPDF, Noto Sans Hebrew, Liberation Sans, and FriBidi.
All artwork is geometric; no book photograph is used.
"""
from pathlib import Path
import ctypes as C
import itertools
import json
import tempfile
import fitz
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfbase import pdfmetrics

DIR = Path(__file__).resolve().parent.parent / 'content/exams/book-organization'
data = json.loads((DIR / 'layout.json').read_text())
colors = data['colors']
ink = '#152238'
lib = C.CDLL('libfribidi.so.0')
U = C.c_uint32
for name, font in [('h', 'noto/NotoSansHebrew-Bold.ttf'),
                   ('l', 'liberation/LiberationSans-Bold.ttf')]:
    pdfmetrics.registerFont(TTFont(name, '/usr/share/fonts/truetype/' + font))

def visual(s):
    s = str(s)
    if s.isascii():
        return s
    n = len(s)
    inp, out, base = (U*n)(*map(ord, s)), (U*n)(), U(273)
    lib.fribidi_log2vis(inp, n, C.byref(base), out, None, None, None)
    return ''.join(map(chr, out))

def label(c, x, y, s, size, limit, align='c', color=ink):
    runs = [(face, ''.join(chars)) for face, chars in itertools.groupby(
        visual(s), key=lambda k: 'l' if ord(k) < 128 or k == '°' else 'h')]
    width = sum(pdfmetrics.stringWidth(t, f, 1) for f, t in runs)
    z = min(size, limit / width)
    pos = x - z * width * {'l': 0, 'c': .5, 'r': 1}[align]
    c.setFillColor(HexColor(color))
    for f, t in runs:
        c.setFont(f, z)
        c.drawString(pos, -y, t)
        pos += pdfmetrics.stringWidth(t, f, z)

def rect(c, x, y, w, h, fill, stroke=None, radius=0):
    c.setFillColor(HexColor(fill))
    if stroke:
        c.setStrokeColor(HexColor(stroke))
    c.roundRect(x, -y-h, w, h, radius, fill=1, stroke=bool(stroke))

def line(c, x, y, x2, y2, col, width):
    c.setStrokeColor(HexColor(col))
    c.setLineWidth(width)
    c.line(x, -y, x2, -y2)

def tab(c, x, y, w, h, t, edge=None):
    n, s, second, color = t
    rect(c, x, y, w, h, colors[color], edge)
    if second:
        label(c, x+w/2, y+h*.27, s, h*.23, w*.92)
        label(c, x+w/2, y+h*.51, second, h*.23, w*.92)
    else:
        label(c, x+w/2, y+h*.41, s, h*.27, w*.92)
    label(c, x+w/2, y+h*.875, n, h*.32, w*.87)

def pair(c, x, y, w, h, card, edge=None):
    rect(c, x, y, w, h, colors[card['color']], edge)
    line(c, x+w*.24, y+h*.12, x+w*.24, y+h*.88, '#71866d', max(.35, h*.008))
    line(c, x+w*.28, y+h*.5, x+w*.96, y+h*.5, '#71866d', max(.35, h*.008))
    for i, (n, s) in enumerate(card['rows']):
        label(c, x+w*.12, y+h*(.37+i*.48), n, h*.32, w*.21)
        label(c, x+w*.96, y+h*(.365+i*.48), s, h*.29, w*.68, 'r')

def diagram():
    W,H=1000,1325
    with tempfile.TemporaryDirectory() as td:
        source=Path(td)/'book.pdf'
        c=canvas.Canvas(str(source),pagesize=(W,H),invariant=1)
        c.translate(0,H)
        rect(c,0,0,W,H,'#edf1f4')
        bx,by,bw,bh=150,130,800,1150
        # Neutral original cover, page edges and binding. Tabs sit behind the cover.
        rect(c,bx+12,by+15,bw,bh,'#c4ced4',radius=8)
        rect(c,bx+5,by+6,bw,bh,'#e7dfc9','#b5bac0',5)
        # Keep the top tabs in reading order, starting on the right.
        gap = 10
        width = (bw - 36 - gap * (len(data['top']) - 1)) / len(data['top'])
        right = bx + bw - 18
        for t in data['top']:
            tab(c, right - width, by - 98, width, 101, t)
            right -= width + gap
        side_step = (bh - 250) / (len(data['side']) - 1)
        for i,t in enumerate(data['side']):
            tab(c,bx-116,by+60+i*side_step,119,105,t)
        rect(c,bx,by,bw,bh,'#f8f4ec','#b7bdc4',7)
        rect(c,bx+bw-21,by,bw*.026,bh,'#243e55')
        rect(c,bx+1,by+1,8,bh-2,'#e7ded0')
        # Reserve the top-left slot for the single breaker shortcut.
        positions = {'top-left': (183, 192), 'left': (183, 295), 'right': (562, 185), 'below-title': (562, 755)}
        for card in data['cover']:
            slot = card['position']
            x, y = positions[slot]
            positions[slot] = (x, y + 110)
            rect(c,x+3,y+4,350,90,'#d8d5ce',radius=2)
            pair(c,x,y,350,90,card)
        label(c,bx+bw/2,562,'חוק ותקנות בנושא',37,660,color='#334e63')
        label(c,bx+bw/2,666,'חשמל',105,680,color='#203e57')
        line(c,bx+170,702,bx+bw-170,702,'#aab9c0',2)
        shortcut = data['shortcut']
        n, title = shortcut['row']
        x, y = positions[shortcut['position']]
        rect(c,x+3,y+4,350,76,'#d8d5ce',radius=2)
        rect(c,x,y,350,76,colors[shortcut['color']])
        line(c,x+90,y+10,x+90,y+66,'#99546b',1)
        label(c,x+45,y+50,n,36,78)
        label(c,x+335,y+49,title,31,230,'r')
        c.save()
        with fitz.open(source) as doc:
            doc[0].get_pixmap(matrix=fitz.Matrix(1.5,1.5),alpha=False).save(DIR/'book-layout.png')

def main():
    pages=[row[0] for row in data['top']+data['side']]+[n for card in data['cover'] for n,_ in card['rows']]
    pages.append(data['shortcut']['row'][0])
    assert len(pages)==len(set(pages))==21
    diagram()

if __name__=='__main__':
    main()
