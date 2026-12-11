"""Apply reviewed referents for sample names (v5): which placeholders of a story name the same object in the game.

Input: a JSON file {"cases": [{"case", "clusters": [{"members": ["<chapter> <key>"], "what"}], "sure", "evidence"}]} and the
cases file it answers (docs/refine/v5/work/referent-cases.json: case -> story, opening, members). For each sure case, every
member gets `referent` in its story's placeholderDocs (content/stories/<story>.json): one label per cluster, unique to the
case, so two openings never share a label unless a member joins them: a placeholder answered in two cases (a chapter two
openings reach) makes its two clusters one referent. Several answer files apply in order; --strip removes every referent first.

    python scripts/refine/apply_referents.py [--strip] <answers.json> <cases.json> [...] [--fixes=<fixes.json> ...]

A fixes file, {"fixes": [{"story", "members": ["<chapter> <key>"], "what", "sample"?}]}, comes from a review of the names in
context: members of one fix are one referent (applied last, over the answers), and `sample` ("own", "other", "none") says
whose name each member is.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


def slug(s):
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')[:40] or 'referent'


def strip(root=ROOT):
    """Remove every `referent` from content/stories (before applying all answer files again, in order)."""
    for path in sorted((root / 'content/stories').glob('*.json')):
        frag = json.loads(path.read_text(encoding='utf-8'))
        docs = frag.get('placeholderDocs')
        text = path.read_text(encoding='utf-8')
        if not docs or ('"referent"' not in text and '"sample"' not in text):
            continue
        for chapter in list(docs):
            for key in list(docs[chapter]):
                docs[chapter][key].pop('referent', None)
                docs[chapter][key].pop('sample', None)
                if not docs[chapter][key]:
                    del docs[chapter][key]
            if not docs[chapter]:
                del docs[chapter]
        if not docs:
            del frag['placeholderDocs']
        path.write_text(json.dumps(frag, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')


def main(*pairs, fixes=()):
    """pairs: answers.json cases.json [answers.json cases.json ...]. Within one answers file, clusters of different cases that
    share a placeholder are one referent; a later file's answer about a placeholder replaces an earlier one."""
    up, names, assign, skipped = {}, {}, {}, []

    def find(x):
        while up[x] != x:
            x = up[x]
        return x

    for n, (answers_path, cases_path) in enumerate(zip(pairs[::2], pairs[1::2])):
        answers = json.loads(Path(answers_path).read_text(encoding='utf-8'))['cases']
        cases = {c['case']: c for c in json.loads(Path(cases_path).read_text(encoding='utf-8'))}
        here = {}  # (story, member) -> a node of this file
        for a in sorted(answers, key=lambda a: a['case']):
            case = cases.get(a['case'])
            if not case or not a.get('sure'):
                skipped.append((a['case'], 'not sure' if case else 'unknown case'))
                continue
            given = {f"{m['chapter']} {m['key']}" for m in case['members']}
            answered = [m for cl in a['clusters'] for m in cl['members']]
            if set(answered) != given or len(answered) != len(given):
                skipped.append((a['case'], 'members do not match the case'))
                continue
            for i, cl in enumerate(a['clusters']):
                node = (n, a['case'], i)
                up[node] = node
                names[node] = f"c{a['case']}-{i + 1}-{slug(cl['what'])}"
                for m in cl['members']:
                    k = (case['story'], m)
                    if k in here:
                        x, y = sorted([find(here[k]), find(node)])
                        up[y] = x
                    else:
                        here[k] = node
        assign.update(here)
    stories = {}
    samples = {}  # (story, member) -> own | other | none, from fixes files
    compiled = {}
    dropped = []
    for path in fixes:
        for n, f in enumerate(json.loads(Path(path).read_text(encoding='utf-8'))['fixes']):
            sid = f['story']
            if sid not in compiled:
                p = ROOT / 'public/stories' / f'{sid}.json'
                compiled[sid] = {c['id']: c.get('names') or {} for c in json.loads(p.read_text(encoding='utf-8'))['chapters']} if p.exists() else {}
            members = []
            for m in f['members']:
                chapter, _, key = m.rpartition(' ')
                (members if key in compiled[sid].get(chapter, {}) else dropped).append(m if key in compiled[sid].get(chapter, {}) else (sid, m))
            f['members'] = members
            # One thing named several ways (an empire's name, adjective, species): one label per way, joined by `~`
            # (the sampler keeps their family together; each way gets its own word).
            ways = {}
            for m in members:
                tail = m.rsplit('.', 1)[-1]
                way = 'adj' if tail.endswith('Adj') else 'plural' if tail.endswith('Plural') else 'species' if tail == 'GetSpeciesName' else ''
                ways.setdefault(way, []).append(m)
            if len(members) > 1:
                base = f"f{n}-{slug(f.get('what') or 'referent')}"
                for way, group in ways.items():
                    node = ('fix', path, n, way)
                    up[node] = node
                    names[node] = base + (f'~{way}' if way else '')
                    for m in group:
                        assign[(sid, m)] = node
            if f.get('sample') in ('own', 'other', 'none'):
                for m in f['members']:
                    samples[(sid, m)] = f['sample']
                if len(members) == 1:
                    # (judged on its own, in its context: it leaves any earlier group)
                    assign.pop((sid, members[0]), None)
    for (sid, m), value in sorted(samples.items()):
        frag = stories.setdefault(sid, json.loads((ROOT / 'content/stories' / f'{sid}.json').read_text(encoding='utf-8')))
        chapter, key = m.rsplit(' ', 1)
        frag.setdefault('placeholderDocs', {}).setdefault(chapter, {}).setdefault(key, {})['sample'] = value
    for (sid, m), node in sorted(assign.items()):
        frag = stories.setdefault(sid, json.loads((ROOT / 'content/stories' / f'{sid}.json').read_text(encoding='utf-8')))
        chapter, key = m.rsplit(' ', 1)
        frag.setdefault('placeholderDocs', {}).setdefault(chapter, {}).setdefault(key, {})['referent'] = names[find(node)]
    for sid, frag in stories.items():
        (ROOT / 'content/stories' / f'{sid}.json').write_text(json.dumps(frag, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    print(f'{len(assign)} placeholders labelled in {len(stories)} stories')
    for sid, m in dropped:
        print(f'  dropped {sid}: {m} (no such chapter or key)')
    for case, why in skipped:
        print(f'  skipped case {case}: {why}')


if __name__ == '__main__':
    args = sys.argv[1:]
    if args[:1] == ['--strip']:
        strip()
        args = args[1:]
    fixes = [a.split('=', 1)[1] for a in args if a.startswith('--fixes=')]
    main(*[a for a in args if not a.startswith('--fixes=')], fixes=fixes)
