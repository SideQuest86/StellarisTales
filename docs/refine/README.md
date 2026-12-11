# Refinement 2026-10 — what changed, where, evidence, limits

Goal (user, 2026-10-14): refine the site without losing its strengths — Markdown guides, map dragging, natural
placeholder wording for every story and specimen, typography, navigation, "less is more", full-catalogue audit, and a
soundtrack default. Budget ledger: [BUDGET.md](BUDGET.md). Shared agent rules: [RULES.md](RULES.md); agent briefs in
[briefs/](briefs/).

## Work split (subagents, separate file ownership, integrated by the coordinator)

| Area | Agent | Files |
| --- | --- | --- |
| Markdown guides, map drag, substitution tooltips | Sonnet (low) | `src/markdown.js`, `src/name-tooltip.js`, `src/reader-extras.css`, `src/flow-surface.js`, parts of `src/app.js` |
| Typography, brand, navigation, less-is-more | Sonnet (low) | `index.html`, `src/style.css`, `src/museum.css`, `src/i18n.js`, `docs/FONTS.md` |
| Soundtrack default / autoplay | Sonnet (low) | `src/audio-player.js` |
| Placeholder review, 26 story groups + specimens + fallback pass | 12 × Haiku (low) | `docs/refine/placeholders/out/*.json` only |
| Compiler, merge, museum wiring, central clean-up rules, audit | coordinator | `scripts/story_tree.py`, `scripts/extract*.py`, `scripts/refine/*`, `src/app.js` (fill), `src/museum.js` |

## Placeholders (items 3 and 7)

- Original text is untouched: tokens such as `[Root.GetName]` stay in the data; wording is applied at display time.
- Compiler (`scripts/story_tree.py`): every engine-filled key gets a neutral, scope-aware default phrase and a natural
  hover note (`name_note`); reviewed wording from the story fragment (`placeholders`, per-document
  `placeholderDocs`, case-insensitive like the game's scopes) overrides it.
- Review: worksheets (`scripts/refine/placeholder_worksheets.py`) list every key with its complete sentences, tagged
  by document; 1,159 of 1,159 stories with placeholders and 121 of 121 specimens with placeholders were reviewed;
  merged by `scripts/refine/merge_placeholders.py` (validation: no brackets/markup, length, no CJK in English,
  capitalised words flagged as possible invented names) — ledger [placeholders/LEDGER.md](placeholders/LEDGER.md).
- Central rules in the reader (`fill()` in `src/app.js`): doubled articles, sentence-initial capitals, a title
  before a name ("Science Officer [name]") carries the note itself, adjacent title+name pairs merge, repeated nouns
  (`帝国帝国`, "species species"), possessives ("our's"), "they has" → "they have".
- `$KEY$` references are expanded from the game's own localisation (`scripts/extract.py` now keeps the referenced
  keys); remaining ones are runtime values (`$COUNT$`, `$REQUIRED$`) or keys without localisation.
- Tooltip: one shared, accessible element (hover, keyboard focus, tap; Esc closes) for the reader and the museum.
- Audit: [AUDIT.md](AUDIT.md) (`scripts/refine/audit.py`) — per category coverage, reviewed entries, open issues,
  remaining generic fallbacks, unresolved references, guide checks.

## Sample names (v5)

User request (v5 goal, step 3): where a placeholder stands for one specific empire, planet, star system, species, person or
ship, the reader shows a sample name from the game's own name lists instead of the neutral phrase ("前一位科学家" in Horizon
Signal now reads as a name, such as 伯爵·埃利奥特 / Earl Elliott).

- **Names.** `python scripts/sample_names.py` (needs the game; CI does not run it) writes `public/data/sample-names.json`:
  the game's ready-made empires (`prescripted_countries/`: empire, species and plural, capital, home system, ruler, name list),
  the character and ship names of their name lists (`common/name_lists/`), and star names (`common/random_names/base`), each with
  its Chinese and English text from the game's localisation. Planets are named after a star with a Roman numeral, in the game's
  own `PLANET_NAME_FORMAT` ("Vega II", "织女一II"). Nothing is invented; entries without both texts are dropped.
- **What gets a name** (`src/sample-names.js` `sampleKind`): the getter (`GetName`, `GetLeaderName`, `GetRulerName`,
  `GetStarName`, `GetSpeciesName(Plural)`, `GetHomeWorldName`…) together with the reviewed phrase: "our empire" / "our capital" /
  "our people" / "our ruler" are the reader's own; "this planet", "this system", "the other empire", "the scientist", "our science
  ship" are one referent each. Kept as phrases: plural or generic roles ("natives", "these ships", "they"), adjectives and titles
  (`GetAdj`, `GetRulerTitle`), pronouns, enclaves, fallen empires, pre-FTL peoples, asteroids, phrases a reviewer left out
  (`omit`, also per position) and default "this name" wording. 5,683 of 9,666 placeholder uses on the shelves get a name.
- **Stable and consistent** (`storySampler`): the sampler reads the whole story once and assigns every name in a fixed order,
  seeded by FNV-1a of the story id and what is named (never chance, never the reading order): a person, ship, empire or species
  by its reviewed phrase (one phrase is one referent in a story, whatever key the game reaches it by), a planet or system by its
  key. Names do not repeat within a story. One pick gives both languages. "our [X]" before a person or ruler makes them ours; "unit
  [X]" or a machine word in the phrase gives a machine name. The reader's own empire, capital, home system, species and ruler are
  one archive-wide sample: the ready-made empire chosen under **Empire profile → Sample names** (default: the United Nations of
  Earth). The same setting's last option, "No sample names", switches back to the neutral phrases (`st-samples` = `off`).
- **Display** (`src/name-fill.js`): a sample goes into the game's sentence as a name (no neutral-phrase grammar: "a scientist by
  the name of Greg Milton" keeps its frame; an article goes before a person's name, stays before an empire, a ship or a name
  followed by its noun). It is opaque to the clean-up passes (a private token until the end) and carries the same quiet underline
  with its own note: "An example name. In the game this is the name of the scientist, decided by your game." / "示例名称。游戏里
  这里是这位科学家的名字，由你的这局游戏决定。" The reader's text, chapter titles, continuation cards and story map use the open
  story's samples; search (index and snippets), share cards, other stories' titles and the archive keep the reviewed phrases.
- **Checks:** `tests/sample-names.test.mjs` (pools, kinds, stability, order independence on real stories, own empire, notes,
  fill, the setting, search); `scripts/probe/sample-names.mjs story:chapter …` prints the names and notes of chapters in both
  languages (`SAMPLES=off` for the phrases). Spot check of 21 stories on every shelf: `verification/v5/samples-spotcheck.txt`.


One referent, one name: a story's reviewed phrase ("this planet") names one planet whatever key the game reaches it by, within
each opening's routes (story.tree, n0's children); two keys with one phrase in one chapter are two. Where the phrase is not
enough, a placeholderDocs entry links keys by hand: `"placeholderDocs": {"graygoo.405": {"gray_homeworld.GetName":
{"referent": "the anomaly planet"}}}`; every entry of the story with that label is one referent (a referent-only entry keeps
the story's wording). `scripts/refine/apply_referents.py` writes them from a reviewed answers file.
## Evidence

Unit tests (`node --test tests/*.test.mjs`, Python unittest), browser checks `scripts/verify-refine-reader.mjs`
(real mouse/touch drags, node click, text selection, guide rendering, tooltip), `scripts/verify-refine-chrome.mjs`
(title/brand, nav entry, fonts, CLS < 0.02, 1600×1000 and 390×844 in both languages; screenshots in
`verification/refine/`, kept local), `scripts/verify-refine-audio.mjs` (autoplay allowed / blocked / saved pause /
saved track), `scripts/refine/sample-render.mjs` (rendered sentences with substitutions), and the existing suites
(`verify-reader-v4`, `verify-ui-capture`, `verify-museum`, `verify-gpu`).

## Known limits

- Reviewer issues stay open where a sentence cannot read perfectly without rewriting game text (e.g. operation code
  names, kill counts, "[X] system" frames); listed per story in the ledger. Reviews were done by Haiku and checked by
  validation, rendered samples and spot checks — not every sentence was re-read by the coordinator.
- Anthropic Serif: no public licence for third-party web use found; Newsreader (OFL) is used instead (docs/FONTS.md).
- Relic descriptions are not shown on the site; relic text that appears inside stories is covered by the story review.
