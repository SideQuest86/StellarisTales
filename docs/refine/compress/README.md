# Archive compression (2026-12-09)

User request (2026-12-09): review the whole archive without the browser; drop small fragmentary stories and merge stories
that tell one event, starting with 文明纪事 (Civilizations).

## Result

| | before | after |
| --- | ---: | ---: |
| Stories on the shelves | 1,388 | 802 |
| Compiled stories | 1,388 | 1,179 (377 retired, kept only for links into them) |
| Readable documents | 8,668 | 8,668 (all still assigned to a story) |

Visible stories per shelf, before → after:

| Shelf | Before | After |
| --- | ---: | ---: |
| 文明纪事 Civilizations (society) | 356 | 157 |
| 银河轶事 Chronicles (stories) | 493 | 230 |
| 深空异闻 Exploration | 307 | 200 |
| 先驱者与遗迹 Precursors | 86 | 80 |
| 星神与巨兽 Leviathans | 33 | 25 |
| 星界裂隙 Rifts | 41 | 38 |
| Origins | 61 | 61 |
| Crises | 11 | 11 |

Origins and crises were not touched.

## How

1. A catalogue of every story, with these fields per story:
   - its size;
   - its choices;
   - its source files;
   - how it starts;
   - an excerpt;
   - its cross-story links (inbound, outbound and shared documents).

   It was reviewed in 29 batches, grouped by source file, by parallel reviewers following a written brief.
2. A second pass covered the 216 stories of one or two chapters that the first pass had kept. This time each reviewer saw
   the full text and choices, plus the larger stories from the same file.
3. Coordinator review. These proposals were rejected or changed:
   - Collections of unrelated anomalies are not one event. They were retired instead of merged.
   - Where a short story is the lead-in to a larger one, the merged story opens on the lead-in.
   - Where the game already gives a title, that title is kept.
   - The nomad contract cards are objective cards, several of which show only script keys. They were retired instead of
     merged.

   These clusters were added. Each fires from one game hook (named in the guides' "How it starts"):
   - the cybernetic and synthetic ascension incidents, merged into 血肉苦弱 and 合成嬗变;
   - the pre-FTL agreement event pool, action.620;
   - the espionage operation mishap pool, on_roll_failed;
   - the five federation leadership challenge types;
   - the fallen hive empire's demands, bio.3000–3405;
   - the two-window first contacts with spacefaring non-empires.
4. The decisions are in `decisions.json`: 63 merges absorbing 209 stories, and 377 retirements, each with a one-line reason.
   They were applied with `python scripts/merge-stories.py docs/refine/compress/decisions.json 2026-12-09`.

## Mechanism

- **Merge.**
  - The target fragment becomes a curated `family`. Its `members` are the records every merged story was built from: its
    family members, or its automatic root entries. The compiler builds one tree, and the other stories' openings become
    further entries ("Another way in" on the story map).
  - The absorbed fragments' reviewed facts move into the target fragment: bridges, suppressions, notes, groups, endings,
    dialogues, readings and reviewed names. A story's story-wide placeholder wording becomes per-document wording for its
    own documents.
  - Their guides become sections of the target's guide, and their review notes gain a "merged in" line.
  - Their ids are listed in the fragment's `absorbed`. `index.json` then publishes `aliases`, so old addresses and saved
    reading trails still open.
- **Retire.**
  - A fragment's `retired: {date, reason}` compiles the story with `visible: false`.
  - The story leaves the shelves and search.
  - It stays readable from any link into it, so no cross-story link breaks.
- **Reader.** At the end of a route, a story with several openings offers its next unread opening before the next story
  of the shelf. Openings that are alternatives of the one just read are left out.

## Checks

- Compile: every readable document is still assigned.
- Every merged story holds the union of its parts' documents.
  - Four merged stories have fewer documents than the sum of their parts, only because those parts shared documents.
  - Three stories outside the merges lost a document to a merged one and link to it instead: marauder.501/502 now live in
    the Great Khan story.
- The content, guide and category audits pass in strict mode.
- Tests: Node 149, Python 45.
- One guide named an absorbed story id and was updated.
