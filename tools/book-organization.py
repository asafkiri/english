"""Regenerate the original schematic and title-free A4 cutting sheet.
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
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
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

def sheet():
    c = canvas.Canvas(str(DIR/'bookmarks-a4.pdf'), pagesize=A4, invariant=1)
    c.setTitle('סימניות לספר תקנות החשמל')
    c.translate(0, A4[1])
    c.scale(mm, mm)
    c.setLineWidth(.18)
    border = '#78838f'
    # Seven top tabs. White tails attach to pages.
    for i,t in enumerate(data['top']):
        x, y, w, h = 168-21*i, 26, 17.5, 18
        rect(c, x, y, w, h+14, '#FFFFFF', border)
        tab(c, x, y, w, h, t, border)
    # Seven side tabs, with horizontal white tails on the right.
    for i,t in enumerate(data['side']):
        x,y,w,h = 147-42*(i%4), 76+25*(i//4), 19, 18
        rect(c,x,y,w+15,h,'#FFFFFF',border)
        tab(c,x,y,w,h,t,border)
    # Seven flat notes, in the same color groups as the mockup.
    positions = [(23,149),(23,174),(117,149),(117,174),(23,209),(23,234),(23,259)]
    for card,(x,y) in zip(data['cover'],positions):
        pair(c,x,y,70,18,card,border)
    c.save()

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
        for i,t in enumerate(data['top']):
            x=bx+bw-18-100-109*i
            tab(c,x,by-98,100,101,t)
        for i,t in enumerate(data['side']):
            tab(c,bx-116,by+60+i*150,119,105,t)
        rect(c,bx,by,bw,bh,'#f8f4ec','#b7bdc4',7)
        rect(c,bx+bw-21,by,bw*.026,bh,'#243e55')
        rect(c,bx+1,by+1,8,bh-2,'#e7ded0')
        # Green on the left near earthing tabs; pink below the top breaker tabs.
        positions=[(183,178),(183,288),(562,178),(562,288),
                   (183,775),(183,885),(183,995)]
        for card,(x,y) in zip(data['cover'],positions):
            rect(c,x+3,y+4,350,90,'#d8d5ce',radius=2)
            pair(c,x,y,350,90,card)
        label(c,bx+bw/2,515,'חוק ותקנות בנושא',37,660,color='#334e63')
        label(c,bx+bw/2,619,'חשמל',105,680,color='#203e57')
        line(c,bx+170,655,bx+bw-170,655,'#aab9c0',2)
        c.save()
        with fitz.open(source) as doc:
            doc[0].get_pixmap(matrix=fitz.Matrix(1.5,1.5),alpha=False).save(DIR/'book-layout.png')

def main():
    pages=[row[0] for row in data['top']+data['side']]+[n for card in data['cover'] for n,_ in card['rows']]
    assert len(pages)==len(set(pages))==28
    sheet()
    diagram()

if __name__=='__main__':
    main()
