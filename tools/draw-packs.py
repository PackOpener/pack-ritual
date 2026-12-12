"""Draws the expansion booster wrappers in img/packs/ (arn, atq, leg, drk, fem, hml).

The 1993-95 expansion wrappers share one layout: a coloured foil field, a tall
oval in the middle with the Magic name, BOOSTER PACK, the set's name and the card
count, a Deckmaster banner at the foot of the oval, and silver crimps at both ends.
Colours were matched by eye to photos of sealed packs. Run: python3 -I tools/draw-packs.py
"""
import os

W, H = 640, 1155
SERIF = "Georgia, 'Times New Roman', serif"

SETS = {
    'arn': dict(bg=('#a24db8', '#6a2381'), streak='#c27ad4', oval='#8a3fa3', oval2='#6c2785', edge='#3c0f4e', rim='#e3bf62',
                logo='#f2cf6b', logo_s='#4a1a12', bp='#f2cf6b', bp_s='#3c0f4e', name='Arabian Nights', name_c='#e8c9f0',
                count='8 Tradable Game Cards', top='Must have Magic: The Gathering to play'),
    'atq': dict(bg=('#b9b2a3', '#837b6e'), streak='#d6d0c3', oval='#f3ead3', oval2='#e3d7b8', edge='#7e2219', rim='#7e2219',
                logo='#c23a2b', logo_s='#4d120c', bp='#3a2c22', bp_s=None, name='Antiquities', name_c='#a8352a',
                count='8 Tradable Game Cards', top='Must have Magic: The Gathering to play'),
    'leg': dict(bg=('#3d3f95', '#1d1f5e'), streak='#6a6fc4', oval='#f2ead6', oval2='#e2d6b9', edge='#8f2620', rim='#8f2620',
                logo='#ef9a2e', logo_s='#7a1c12', bp='#3b2a5a', bp_s=None, name='Legends', name_c='#2c4a9a',
                count='15 Tradable Game Cards', top='Must have Magic: The Gathering to play'),
    'drk': dict(bg=('#5e3163', '#2a1030'), streak='#7f4c84', oval='#dedbe1', oval2='#c7c2cd', edge='#2f1535', rim='#2f1535',
                logo='#9a68aa', logo_s='#2a1030', bp='#2a1a2e', bp_s=None, name='The Dark', name_c='#3a2a3e',
                count='8 Tradable Game Cards', top='Must have Magic: The Gathering to play'),
    'fem': dict(bg=('#bb2a30', '#7c1519'), streak='#d6555a', oval='#f3e8cd', oval2='#e4d5b2', edge='#5a0f12', rim='#5a0f12',
                logo='#d8c79b', logo_s='#5a0f12', bp='#3a2a20', bp_s=None, name='Fallen Empires', name_c='#8c8a86',
                count='8 Tradable Game Cards', top='Must have Magic: The Gathering to play', name_first=True),
    'hml': dict(bg=('#c63b1f', '#7a1b0e'), streak='#e8763f', oval='#3f7d34', oval2='#1f4a1c', edge='#111', rim='#d8dde6',
                logo='#dfe3ea', logo_s='#3a1450', bp=None, bp_s=None, name='HOMELANDS', name_c='#d9ead2',
                count='8 Tradable Game Cards', top='A Richard Garfield Game', homelands=True),
}


def crimps(y):
    out = [f'<rect x="0" y="{y}" width="{W}" height="66" fill="url(#crimp)"/>']
    out += [f'<rect x="{x}" y="{y}" width="5" height="66" fill="#000" opacity=".16"/>' for x in range(4, W, 12)]
    return ''.join(out)


def text(x, y, s, size, fill, stroke=None, sw=2, weight='700', family=SERIF, italic=False, ls=0, extra=''):
    st = f' stroke="{stroke}" stroke-width="{sw}" paint-order="stroke"' if stroke else ''
    it = ' font-style="italic"' if italic else ''
    return (f'<text x="{x}" y="{y}" text-anchor="middle" font-family="{family}" font-weight="{weight}" font-size="{size}"'
            f' letter-spacing="{ls}" fill="{fill}"{st}{it}{extra}>{s}</text>')


def count_lines(y, fill, stroke=None):
    n, rest = C_COUNT[0].split(' ', 1)
    return [text(320, y, f'{n} Tradable', 28, fill, stroke, 3, '400'), text(320, y + 34, 'Game Cards', 28, fill, stroke, 3, '400')]


C_COUNT = ['']


def draw(code, c):
    C_COUNT[0] = c['count']
    cx, cy, rx, ry = 320, 600, 244, 432
    parts = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">',
             '<defs>',
             f'<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{c["bg"][0]}"/><stop offset="1" stop-color="{c["bg"][1]}"/></linearGradient>',
             '<linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1"><stop offset=".2" stop-color="#fff" stop-opacity="0"/><stop offset=".42" stop-color="#fff" stop-opacity=".14"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#fff" stop-opacity=".07"/><stop offset=".8" stop-color="#fff" stop-opacity="0"/></linearGradient>',
             '<linearGradient id="crimp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9d4c8"/><stop offset=".5" stop-color="#f4f1ea"/><stop offset="1" stop-color="#b9b3a6"/></linearGradient>',
             f'<radialGradient id="oval" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="{c["oval"]}"/><stop offset="1" stop-color="{c["oval2"]}"/></radialGradient>',
             '<filter id="marble" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".012 .03" numOctaves="3" seed="7"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .9 -.35"/></filter>',
             '<filter id="leaf" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="4" seed="3"/><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .85  0 0 0 0 .4  0 0 0 1.1 -.45"/></filter>',
             f'<clipPath id="oc"><ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}"/></clipPath>',
             '</defs>',
             f'<rect width="{W}" height="{H}" fill="url(#bg)"/>',
             f'<rect width="{W}" height="{H}" fill="{c["streak"]}" filter="url(#marble)" opacity=".35"/>',
             f'<rect width="{W}" height="{H}" fill="url(#sheen)"/>',
             crimps(0), crimps(H - 66),
             text(320, 112, c['top'], 20, '#fff', weight='400', italic=True, extra=' opacity=".85"'),
             # the oval and its rim
             f'<ellipse cx="{cx}" cy="{cy}" rx="{rx + 9}" ry="{ry + 9}" fill="{c["rim"]}"/>',
             f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="url(#oval)" stroke="{c["edge"]}" stroke-width="5"/>']
    if c.get('homelands'):
        parts.append(f'<rect width="{W}" height="{H}" fill="#9fd07a" filter="url(#leaf)" clip-path="url(#oc)" opacity=".75"/>')
    # the Magic name
    parts.append(text(320, 330, 'MAGIC', 104, c['logo'], c['logo_s'], 6, '900', ls=2))
    parts.append(text(372, 372, 'The Gathering', 30, c['logo'], c['logo_s'], 3, '700', italic=True))
    if c.get('homelands'):
        parts.append(text(320, 560, c['name'], 70, c['name_c'], '#1b3318', 5, '900', ls=1))
        parts.append(text(320, 640, 'Booster Pack', 30, '#f1f5ee', '#1b3318', 3, '700', italic=True))
        parts += count_lines(720, '#f1f5ee', '#1b3318')
    elif c.get('name_first'):
        parts.append(text(320, 470, c['name'], 54, c['name_c'], '#3a3836', 1.5, '700', italic=True))
        parts.append(text(320, 580, 'BOOSTER PACK', 40, c['bp'], None, weight='800', ls=4))
        parts += count_lines(680, c['bp'])
    else:
        parts.append(text(320, 480, 'BOOSTER', 66, c['bp'], c['bp_s'], 4, '900', ls=3))
        parts.append(text(320, 556, 'PACK', 66, c['bp'], c['bp_s'], 4, '900', ls=3))
        parts.append(text(320, 640, c['name'], 50, c['name_c'], None, weight='700', italic=True))
        parts += count_lines(720, c['bp'] if code != 'arn' else '#f6e6b2')
    # the Deckmaster banner at the foot of the oval
    parts.append('<g transform="translate(320 880)"><path d="M-150 -26 H150 L136 0 L150 26 H-150 L-136 0 Z" fill="#1a1a1a" stroke="#c9a24a" stroke-width="4"/>'
                 + text(0, 10, 'DECKMASTER', 30, '#e6c25c', weight='800', ls=5) + '</g>')
    parts.append(text(320, 1076, 'A Richard Garfield game' if not c.get('homelands') else 'Magic: The Gathering', 22, '#fff', weight='400', italic=True, extra=' opacity=".85"'))
    parts.append('</svg>')
    return '\n'.join(parts)


here = os.path.dirname(os.path.abspath(__file__))
out = os.path.join(here, '..', 'img', 'packs')
for code, c in SETS.items():
    with open(os.path.join(out, code + '.svg'), 'w') as f:
        f.write(draw(code, c))
    print('drew', code)
