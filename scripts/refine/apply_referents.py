"""Apply reviewed referents for sample names (v5): which placeholders of a story name the same object in the game.

Input: a JSON file {"cases": [{"case", "clusters": [{"members": ["<chapter> <key>"], "what"}], "sure", "evidence"}]} and the
cases file it answers (docs/refine/v5/work/referent-cases.json: case -> story, opening, members). For each sure case, every
member gets `referent` in its story's placeholderDocs (content/stories/<story>.json): one label per cluster, unique to the
case, so two openings never share a label. A member answered in two cases (a chapter two openings reach) keeps the first.

    python scripts/refine/apply_referents.py <answers.json> <cases.json>
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


def slug(s):
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')[:40] or 'referent'


def main(answers_path, cases_path):
    answers = json.loads(Path(answers_path).read_text(encoding='utf-8'))['cases']
    cases = {c['case']: c for c in json.loads(Path(cases_path).read_text(encoding='utf-8'))}
    stories, done, skipped = {}, {}, []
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
        sid = case['story']
        path = ROOT / 'content/stories' / f'{sid}.json'
        frag = stories.setdefault(sid, json.loads(path.read_text(encoding='utf-8')))
        docs = frag.setdefault('placeholderDocs', {})
        for i, cl in enumerate(a['clusters']):
            label = f"c{a['case']}-{i + 1}-{slug(cl['what'])}"
            for m in cl['members']:
                chapter, key = m.rsplit(' ', 1)
                if (sid, m) in done:
                    skipped.append((a['case'], f'{m} already labelled in case {done[(sid, m)]}'))
                    continue
                done[(sid, m)] = a['case']
                docs.setdefault(chapter, {}).setdefault(key, {})['referent'] = label
    for sid, frag in stories.items():
        (ROOT / 'content/stories' / f'{sid}.json').write_text(json.dumps(frag, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    print(f'{len(done)} placeholders labelled in {len(stories)} stories')
    for case, why in skipped:
        print(f'  skipped case {case}: {why}')


if __name__ == '__main__':
    main(*sys.argv[1:3])
