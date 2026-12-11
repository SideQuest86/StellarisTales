"""Contact sheets of the v5 surface sweep (scripts/probe/surfaces.mjs): one sheet per surface, a row per size, zh and en
side by side, each shot scaled to a common height.
  python scripts/probe/sheet.py [dir] [--height 420]
"""
import json
import sys
from pathlib import Path
from PIL import Image, ImageDraw

d = Path(sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith('--') else 'docs/refine/v5/work/surfaces')
H = int(sys.argv[sys.argv.index('--height') + 1]) if '--height' in sys.argv else 420
shots = json.loads((d / 'surfaces.json').read_text(encoding='utf-8'))
names = sorted({s['name'] for s in shots})
sizes = list(dict.fromkeys(s['size'] for s in shots))
for name in names:
    rows = []
    for size in sizes:
        row = []
        for lang in ('zh', 'en'):
            f = d / f'{size}-{lang}-{name}.png'
            if f.exists():
                im = Image.open(f).convert('RGB')
                im = im.resize((max(1, round(im.width * H / im.height)), H))
                row.append(im)
        if row:
            rows.append((size, row))
    width = max(sum(i.width for i in r) + 12 * len(r) for _, r in rows) + 90
    sheet = Image.new('RGB', (width, len(rows) * (H + 12)), (20, 20, 20))
    draw = ImageDraw.Draw(sheet)
    y = 0
    for size, row in rows:
        draw.text((6, y + 6), size, fill=(230, 200, 120))
        x = 90
        for im in row:
            sheet.paste(im, (x, y))
            x += im.width + 12
        y += H + 12
    sheet.save(d / f'sheet-{name}.jpg', quality=82)
    print(d / f'sheet-{name}.jpg', sheet.size)
