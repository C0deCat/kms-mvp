"""Place new phone boards on the canvas (ADR 0053).

Usage: python tools/design/phone/place.py DS-Database-Phone [more prefixes] < board-files.txt

stdin lists the generated board files in the order the screen source writes them, one per line,
for example DS-Database-Phone.dc.html. Boards not yet in canvas.json go into one row on the page
of their desktop family (DS-Database-* -> screen-04) on the phone canvas: after the existing phone
row, or 120 px below the page's lowest board. Boards are 80 px apart; the height comes from the board's $preview.
"""
import json, os, re, sys

ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
# Phone boards are placed on the phone canvas (ADR 0055).
canvas = os.path.join(ROOT, 'design', 'canvas-phone', 'project', 'canvas.json')
prefixes = sys.argv[1:]
if not prefixes:
    sys.exit(__doc__)
order = [line.strip() for line in sys.stdin if line.strip()]
proj = os.path.dirname(canvas)
d = json.load(open(canvas, encoding='utf-8'))
boards = d['boards']
added = []
for prefix in prefixes:
    new = [f for f in order if (f.startswith(prefix + '.') or f.startswith(prefix + '-')) and f not in boards]
    if not new:
        continue
    family = prefix.rsplit('-Phone', 1)[0]
    page = next((b['page'] for f, b in boards.items() if f.startswith(family) and b['page'].startswith('screen-')), None)
    if not page:
        # A family's first phone boards take the page of its desktop boards.
        desktop = json.load(open(os.path.join(ROOT, 'design', 'canvas', 'project', 'canvas.json'), encoding='utf-8'))['boards']
        page = next((b['page'] for f, b in desktop.items() if f.startswith(family) and b['page'].startswith('screen-')), None)
        if page and not any(p['id'] == page for p in d.get('pages', [])):
            d.setdefault('pages', []).append(next(p for p in json.load(open(os.path.join(ROOT, 'design', 'canvas', 'project', 'canvas.json'), encoding='utf-8'))['pages'] if p['id'] == page))
    if not page:
        sys.exit('no page for ' + prefix)
    existing = [b for b in boards.values() if b['page'] == page]
    phone_row = [b for b in existing if b.get('w') == 390]
    if phone_row:
        y = phone_row[0]['y']
        x = max(b['x'] + b['w'] for b in phone_row) + 80
    else:
        y = max(b['y'] + b['h'] for b in existing) + 120 if existing else 0
        x = 0
    for f in new:
        html = open(os.path.join(proj, f), encoding='utf-8').read()
        title = re.search(r'<title>(.*?)</title>', html).group(1)
        h = int(re.search(r'"\$preview":\{"width":390,"height":(\d+)\}', html).group(1))
        boards[f] = {'h': h, 'page': page, 'title': title, 'w': 390, 'x': x, 'y': y}
        d['order'].append(f)
        added.append((f, page, x, y, h))
        x += 390 + 80
json.dump(d, open(canvas, 'w', encoding='utf-8', newline=''), ensure_ascii=False, indent=2)
open(canvas, 'a', encoding='utf-8').write('\n')
for a in added:
    print(*a)
