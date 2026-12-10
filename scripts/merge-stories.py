"""Compress the archive: merge stories that tell one event and retire small fragments (user request 2026-12-09).

  python scripts/merge-stories.py <decisions.json> <date>

decisions.json: {"merges": [{"target", "absorb": [ids], "title"?: {zh, en}, "lead"?: id, "reason"}],
                 "drops": [{"id", "reason"}]}

A merge turns the target into a curated family (content/stories/<target>.json `family`) whose members are the records
every merged story was built from (its family members or its automatic root entries), so the compiler builds one tree
with the other stories' openings as further entries. The absorbed fragments' reviewed facts move into the target's
fragment, their guides become sections of the target's guide, their ids are listed in `absorbed` (index.json `aliases`
keeps old addresses working) and their files are removed. `lead` names the story whose opening starts the merged one
(a lead-in anomaly before the chain it opens). A drop marks the fragment `retired`: the story leaves the shelves and
search, but stays readable from links into it.
"""
from __future__ import annotations
import copy, json, re, sys
from pathlib import Path
from story_tree import Compiler, ROOT

STORIES = ROOT / 'content/stories'
GUIDES = ROOT / 'public/summaries'
FAMILIES = ROOT / 'content/story-families.json'
LISTS = ('bridges', 'suppress', 'notes', 'groups', 'hubs', 'notHubs', 'noStageSequence', 'include', 'exclude')
DICTS = ('dialogues', 'readings', 'endings', 'unreachable', 'nodeLabels')


def read(path):
    return json.loads(path.read_text(encoding='utf-8-sig'))


def write(path, data, indent=1):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=indent) + '\n', encoding='utf-8', newline='\r\n')


def unique(items):
    out = []
    for x in items:
        if x not in out:
            out.append(x)
    return out


def guide_section(md, title, sid):
    """The absorbed story's guide as one section of the target's guide: its title as the heading, its own headings a
    level lower; the category line (the target's category applies) is left out."""
    lines = md.replace('\r\n', '\n').strip('\n').split('\n')
    if lines and lines[0].startswith('# '):
        lines = lines[1:]
    body = []
    for line in lines:
        if re.match(r'^-\s*分类\s*Category', line):
            continue
        body.append('#' + line if re.match(r'^#{2,5}\s', line) else line)
    text = '\n'.join(body).strip('\n')
    return f"## {title['zh']} / {title['en']}\n\n{text}\n"


def merge_guide(target_md, sections, notes):
    """Sections go before the target's review notes; one line per merged story joins those notes."""
    md = target_md.replace('\r\n', '\n').rstrip('\n') + '\n'
    m = re.search(r'^## (审阅记录|审阅|Review notes?)\b.*$', md, re.M)
    head, review = (md[:m.start()], md[m.start():]) if m else (md, '## 审阅记录 Review notes\n')
    return head.rstrip('\n') + '\n\n' + '\n'.join(sections) + '\n' + review.rstrip('\n') + '\n' + ''.join(notes)


def main(path, date):
    decisions = read(Path(path))
    compiler = Compiler()
    own = {p['id']: unique(p['entries'] + p['pending']) for p in compiler.plan()}
    index = {s['id']: s for s in read(ROOT / 'public/stories/index.json')['stories']}
    families = read(FAMILIES)
    legacy = {f['id'] for f in families}
    gone = set()
    for merge in decisions['merges']:
        sid = merge['target']
        frag = read(STORIES / f'{sid}.json')
        if sid in compiler.origin_ids or index[sid]['category'] in ('origins', 'crisis'):
            raise SystemExit(f'{sid}: origins and crises are not merged')
        family = copy.deepcopy(frag.get('family') or {k: v for k, v in compiler.family_conf.get(sid, {}).items() if k != 'id'})
        if not family:
            family = {'title': frag.get('title') or index[sid]['title'], 'category': frag.get('category') or index[sid]['category'],
                      'start': index[sid]['start']}
        family['members'] = unique(family.get('members', []) + own[sid])
        family['category'] = frag.get('category', family.get('category', index[sid]['category']))
        sections, notes = [], []
        for aid in merge['absorb']:
            if aid in compiler.origin_ids or index[aid]['category'] in ('origins', 'crisis'):
                raise SystemExit(f'{aid}: origins and crises are not merged')
            other = read(STORIES / f'{aid}.json')
            family['members'] = unique(family['members'] + own[aid])
            for key in LISTS:
                if other.get(key):
                    frag[key] = unique(frag.get(key, []) + other[key])
            for key in DICTS:
                for k, v in other.get(key, {}).items():
                    frag.setdefault(key, {}).setdefault(k, v)
            # Reviewed wording: per-document entries move as they are; the absorbed story's own story-wide wording
            # becomes per-document wording for its documents, so the target's story-wide wording does not replace it.
            docs = frag.setdefault('placeholderDocs', {})
            for doc, names in other.get('placeholderDocs', {}).items():
                for k, v in names.items():
                    docs.setdefault(doc, {}).setdefault(k, v)
            story_wide = {k.lower(): (k, v) for k, v in other.get('placeholders', {}).items()}
            if story_wide:
                compiled = read(ROOT / 'public/stories' / f'{aid}.json')
                for chapter in compiled['chapters']:
                    for key in chapter.get('names') or {}:
                        if key.lower() in story_wide:
                            docs.setdefault(chapter['id'], {}).setdefault(key, story_wide[key.lower()][1])
            if not docs:
                frag.pop('placeholderDocs')
            review, theirs = frag.setdefault('review', {}), other.get('review', {})
            review['sources'] = unique(review.get('sources', []) + theirs.get('sources', []))
            if theirs.get('uncertain'):
                review['uncertain'] = review.get('uncertain', []) + theirs['uncertain']
            frag['absorbed'] = unique(frag.get('absorbed', []) + [aid] + other.get('absorbed', []))
            title = index[aid]['title']
            guide = GUIDES / f'{aid}.md'
            if guide.is_file():
                sections.append(guide_section(guide.read_text(encoding='utf-8-sig'), title, aid))
                guide.unlink()
            notes.append(f"- {date} 并入「{title['zh']}」（原 `{aid}`）。\n  {date} merged in \"{title['en']}\" (formerly `{aid}`).\n")
            (STORIES / f'{aid}.json').unlink()
            gone.add(aid)
        if merge.get('lead'):
            family['start'] = index[merge['lead']]['start']
        if merge.get('title'):
            family['title'] = merge['title']
            frag.pop('titleFrom', None)
            if 'title' in frag:
                frag['title'] = merge['title']
        frag['family'] = family
        frag.setdefault('notes', [])
        if not frag['notes']:
            frag.pop('notes')
        write(STORIES / f'{sid}.json', frag)
        guide = GUIDES / f'{sid}.md'
        if guide.is_file():
            md = merge_guide(guide.read_text(encoding='utf-8-sig'), sections, notes)
            if merge.get('title'):  # the guide is named like the story it now describes
                md = re.sub(r'^# .*$', f"# {merge['title']['zh']} / {merge['title']['en']}", md, count=1, flags=re.M)
            guide.write_text(md, encoding='utf-8', newline='\r\n')
        gone.add(sid)  # (a target's legacy family is replaced by its fragment family)
    kept = [f for f in families if f['id'] not in gone]
    if len(kept) != len(families):
        write(FAMILIES, kept, indent=2)
    for drop in decisions['drops']:
        path = STORIES / f"{drop['id']}.json"
        frag = read(path)
        frag['retired'] = {'date': date, 'reason': drop['reason']}
        write(path, frag)
    print(f"{len(decisions['merges'])} merges absorbing {sum(len(m['absorb']) for m in decisions['merges'])} stories; "
          f"{len(decisions['drops'])} retired; legacy families removed: {len(families) - len(kept)} of {len(legacy)}")


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
