"""Sample names for the reader's placeholders (v5), taken from the game's own name lists. Needs the game; CI does not run it.

The reader shows a name the game fills in from a save ([Root.GetName] …) as a sample name when the placeholder stands for one
specific empire, planet, star system, species, person or ship (src/sample-names.js decides which, from the getter and the
reviewed wording). Every name here is the game's own, in both languages, from:

  prescripted_countries/*.txt   the game's ready-made empires: empire name and adjective, species (name, plural), capital,
                                home system, ruler and the name list their people use
  common/name_lists/*.txt        per name list: character names (full names, else first + second names) and ship names
  common/random_names/base       star names (systems; planets are named after their star with a Roman numeral, in the
                                game's own PLANET_NAME_FORMAT)
  localisation/{english,simp_chinese}/**   the Chinese and English text of every key

Only entries with both a Chinese and an English text are kept; the order is the game's. Output: public/data/sample-names.json
(committed; the reader loads it on demand). Usage:
  python scripts/sample_names.py [--game D:/Living/Steam/steamapps/common/Stellaris]
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from extract import parse, first, unquote  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'public' / 'data' / 'sample-names.json'
CHARACTERS_PER_LIST = 48
SHIPS_PER_LIST = 24
STARS = 240
# Ready-made empires whose name lists or people are not ordinary empires (the game's crises, test designs) are left out.
SKIP_EMPIRES = re.compile(r'test|debug|dummy|crisis|placeholder|^xt489', re.I)  # (XT-489's capital and system read as codes: XT-489.00, st.XT-489)
MACHINE = re.compile(r'^(?:MACHINE|AI$|ROBOT|SYNTH|MAC\d)', re.I)


def read_text(p: Path) -> str:
    return p.read_text(encoding='utf-8-sig', errors='replace')


def load_loc(game: Path) -> dict:
    loc = {'zh': {}, 'en': {}}
    for lang, folder in (('zh', 'simp_chinese'), ('en', 'english')):
        for p in sorted((game / 'localisation' / folder).rglob('*.yml')):
            for line in read_text(p).splitlines():
                m = re.match(r'^\s*([^\s:#]+):\d*\s*"(.*)"\s*(?:#.*)?$', line)
                if m:
                    loc[lang][m[1]] = m[2].replace('\\n', ' ').replace('\\"', '"')
    return loc


def text(loc, key):
    """A key's Chinese and English text ($REF$ expanded once), or None unless both exist and are plain names."""
    if not isinstance(key, str) or not key:
        return None
    out = {}
    for lang in ('zh', 'en'):
        s = loc[lang].get(key)
        if s is None:
            return None
        s = re.sub(r'\$([^$|]+)(?:\|[^$]*)?\$', lambda m: loc[lang].get(m[1], m[0]), s)
        s = re.sub(r'§.', '', s).strip()
        if not s or re.search(r'[\[\]$£]', s) or len(s) > 40:
            return None
        out[lang] = s
    if out['zh'] == out['en'] and re.search(r'[A-Za-z]', out['zh']) and not re.search(r'[\u3400-\u9fff]', out['zh']):
        # (a Chinese text that only repeats the English key, e.g. an untranslated star: kept, the game shows it so)
        pass
    return out


def names_in(block):
    """Name keys of a name-list block: bare words and quoted strings, in order."""
    if not isinstance(block, list):
        return []
    return [n['v'] for n in block if n['k'] == '' and isinstance(n['v'], str)]


def find(nodes, *path):
    for step in path:
        if not isinstance(nodes, list):
            return None
        nodes = first(nodes, step, None)
    return nodes


def name_lists(game: Path, loc):
    lists = {}
    for p in sorted((game / 'common' / 'name_lists').glob('*.txt')):
        try:
            tree = parse(read_text(p))
        except ValueError:
            continue
        for top in tree:
            if not isinstance(top['v'], list):
                continue
            key = top['k']
            # (names under `default`, else the first group that has any: HUMAN1 keeps its names in weighted groups)
            groups = find(top['v'], 'character_names') or []
            blocks = [g['v'] for g in groups if isinstance(g['v'], list)]
            chars = find(top['v'], 'character_names', 'default') or next(
                (b for b in blocks if any(names_in(find(b, part)) for part in ('full_names_male', 'full_names', 'first_names_male', 'first_names'))), [])
            people = []
            for part in ('full_names_male', 'full_names_female', 'full_names'):
                people += [t for k in names_in(find(chars, part)) if (t := text(loc, k))]
            if not people:
                firsts = [t for part in ('first_names_male', 'first_names_female', 'first_names') for k in names_in(find(chars, part)) if (t := text(loc, k))]
                seconds = [t for k in names_in(find(chars, 'second_names')) if (t := text(loc, k))]
                for i, f in enumerate(firsts):
                    if seconds:
                        s = seconds[(i * 7) % len(seconds)]
                        people.append({'zh': f"{f['zh']}·{s['zh']}", 'en': f"{f['en']} {s['en']}"})
                    else:
                        people.append(f)
            ships = [t for k in names_in(find(top['v'], 'ship_names', 'generic')) if (t := text(loc, k))]
            if not ships:
                # (no generic names, as HUMAN1: the ship classes' own, corvettes first)
                for g in find(top['v'], 'ship_names') or []:
                    if isinstance(g['v'], list) and g['k'] in ('corvette', 'destroyer', 'cruiser', 'battleship', 'science', 'constructor', 'colonizer'):
                        ships += [t for k in names_in(g['v']) if (t := text(loc, k))]
            # Interleave the two genders' lists so a short slice holds both.
            if people:
                lists[key] = {'characters': dedupe(people)[:CHARACTERS_PER_LIST], 'ships': dedupe(ships)[:SHIPS_PER_LIST],
                              'machine': bool(MACHINE.match(key))}
    return lists


def dedupe(items):
    seen, out = set(), []
    for t in items:
        k = (t['zh'], t['en'])
        if k not in seen:
            seen.add(k)
            out.append(t)
    return out


def empires(game: Path, loc, lists):
    out = []
    for p in sorted((game / 'prescripted_countries').glob('*.txt')):
        try:
            tree = parse(read_text(p))
        except ValueError:
            continue
        for top in tree:
            v = top['v']
            if not isinstance(v, list) or SKIP_EMPIRES.search(top['k']):
                continue
            species = first(v, 'species', [])
            ruler = first(v, 'ruler', [])
            entry = {
                'key': top['k'],
                'empire': text(loc, first(v, 'name')),
                'adjective': text(loc, first(v, 'adjective')),
                'species': text(loc, first(species, 'name')) if isinstance(species, list) else None,
                'plural': text(loc, first(species, 'plural')) if isinstance(species, list) else None,
                'capital': text(loc, first(v, 'planet_name')),
                'system': text(loc, first(v, 'system_name')),
                'ruler': text(loc, first(ruler, 'name')) if isinstance(ruler, list) else None,
                'list': first(species, 'name_list') if isinstance(species, list) else None,
                'machine': first(v, 'authority') == 'auth_machine_intelligence',
                'source': p.relative_to(game).as_posix(),
            }
            if all(entry[k] for k in ('empire', 'species', 'plural', 'capital', 'system')) and entry['list'] in lists:
                out.append(entry)
    # One entry per empire name (stubs kept for old mods repeat the playable designs).
    seen, unique = set(), []
    for e in out:
        if e['empire']['en'] not in seen:
            seen.add(e['empire']['en'])
            unique.append(e)
    return unique


def stars(game: Path, loc):
    tree = parse(read_text(game / 'common' / 'random_names' / 'base' / '00_random_names.txt'))
    keys = names_in(first(tree, 'star_names', []))
    out = [t for k in keys if (t := text(loc, k)) and re.search(r'[\u3400-\u9fff]', t['zh'])]
    return dedupe(out)[:STARS]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--game', default='D:/Living/Steam/steamapps/common/Stellaris')
    args = ap.parse_args()
    game = Path(args.game)
    loc = load_loc(game)
    lists = name_lists(game, loc)
    emp = empires(game, loc, lists)
    used = {e['list'] for e in emp} | {k for k, l in lists.items() if l['machine']}
    data = {
        'about': 'Sample names from the game files (scripts/sample_names.py). Shown by the reader as examples, never as game text.',
        'empires': emp,
        'lists': {k: lists[k] for k in sorted(used)},
        'stars': stars(game, loc),
        # How the game names a planet after its star ("$PARENT$ $NUMERAL$"; Chinese without the space). Numerals are the
        # engine's Roman numerals.
        'planetFormat': {lang: loc[lang].get('PLANET_NAME_FORMAT', '$PARENT$ $NUMERAL$') for lang in ('zh', 'en')},
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    print(f"{len(emp)} empires, {len(data['lists'])} name lists, {len(data['stars'])} stars -> {OUT.relative_to(ROOT)} "
          f"({OUT.stat().st_size // 1024} KB)")


if __name__ == '__main__':
    main()
