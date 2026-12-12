# Stellaris Tales v5 — report

The last full review of the stories and the interface before release, and a thorough local redeploy and test pass
(goal: `docs/refine/v5/GOAL.md`; onboarding: `docs/refine/v5/ONBOARDING.md`). Times are US Pacific (PST). Work ran on
2026-12-10, on `main`, with small commits pushed as they landed.

<!-- sections are filled in as each step completes -->

## 1. Redeploy locally from scratch

- `python scripts/compile-stories.py` on the v4.18.0 tree: output identical to the repository (`git diff` empty; only the
  known untracked files in `verification/museum/` and `verification/round5/`).
- `scripts/fonts/build-subsets.py --check` (st-tools venv, the only Python with fontTools): **failed** on the v4.18.0 tree —
  three characters of the site text resolved to no glyph (`•楷｜`, all in code comments and a regex in `src/`, none shown on a
  page). The subsets were rebuilt after the content changes of this release (see step 6).
- `node scripts/build.mjs`: full build of `dist/` with the search index (35 files, 5,508 KB raw / 3,806 KB gzip; 11,703
  records in 272 shards), 28 s; served with `node scripts/serve.mjs --dist` on 127.0.0.1:4173.
- First smoke against that build: `node scripts/smoke.mjs` **15 passed, 0 failed**.

## 2. Review of the stories

**Shelves: 802 → 765 stories** (1,179 → 1,138 compiled; every one of the 8,668 readable documents still assigned).

| Shelf | v4.18.0 | v5 |
| --- | ---: | ---: |
| 银河轶事 Chronicles | 230 | 204 |
| 文明纪事 Civilizations | 157 | 152 |
| 深空异闻 Exploration | 200 | 198 |
| 星神与巨兽 Leviathans | 25 | 22 |
| 星界裂隙 Rifts | 38 | 37 |
| 先驱者与遗迹 Precursors | 80 | 80 |
| Origins / Crises | 61 / 11 | 61 / 11 (not touched) |

- **Catalogue and reviewers.** `scripts/refine/catalogue.mjs` wrote all 802 stories in 14 batches grouped by source file (size,
  choices, sources, how each starts, opening, links in / out / shared chapters, absorbed stories, and the whole text of
  stories of one or two chapters). Fourteen Haiku reviewers (low effort, `docs/refine/v5/BRIEF-compress.md`) proposed 12
  merges, 3 retirements and 88 notes; they edited nothing.
- **Coordinator review against the game script.** 10 merges kept, 2 rejected (crime.1 is tied to the crime chain only by
  game state; the Dessanu Consonance is one of several L-Cluster outcomes and a 23-chapter story of its own). Three
  further merges came from the reviewers' notes: the **Shroud delve-failure pool** (`on_patron_delve_failed`, 28 outcomes ×
  100, 00_on_actions.txt:5956) as 「灵潜失手 / Failed Delves」 (the game's own word for a Delve, DELVE: 灵潜), the two **Life
  Signs** anomalies left beside the three merged in v4.18.0, and the **mercenary contract** windows. 13 merges absorbed 41
  stories; 3 retirements (Unit Lost notices, a duplicate of two Great Khan windows, trading-enclave destruction notices).
  `docs/refine/v5/decisions.json`, applied with `scripts/merge-stories.py`.
- **Merged stories read as one story.** Eight Haiku reviewers in private review copies (`docs/refine/v5/BRIEF-guides.md`,
  ledgers `content/chronology/review/v5-guides-*.md`) reworked the 74 guides of merged stories and of guides the display
  audit flagged: openings that name every way in and how the parts belong together, no repeated category lines or
  disclaimers, section order following the story. Coordinator spot checks against the game files: the delve pool's
  conditions (claim on a weaker empire, Eater of Worlds domain, ×0.1 once all accords are unlocked) and the envoy pool's
  weights (180 in all, envoy_events.7 = 20) hold; one stale line citation (00_on_actions.txt:576-592 → 610-624) corrected;
  two guides whose "Conditions" section had been dropped restored.
- **What a reader sees** — `scripts/audit-display.mjs` words every string of every story the way the reader does and looks
  for raw script keys (`[…]`, `$…$`, `£…£`, `§`, escaped newlines, LOC_KEYS, snake_case, record ids), "this name" fallbacks,
  broken links between stories and chapters, chapters the map does not hold, missing titles and guide problems.
  - Before the guide pass: 72 raw keys, 13 absorbed ids, 6 repeated sections and 2 missing title lines in guides; **0** raw
    keys in the reader's own text; **0** broken links; **0** unreachable chapters.
  - After: all guide findings 0. Left as they are (the game's own text): 10 windows the game ships without a title (shown as
    「插曲 / Interlude」; custodian.53, emperor.93, first_contact.472, paragon.202/204, grand_archive.8531), 9 "这个名字"
    phrases that are the game's own wording (e.g. "能被你们这些名字听起来如此美妙的固体家伙们拯救"), and two different
    anomalies the game names alike (「残骸场 / Debris Field」, base game and Distant Stars).
- **The game's own text was not changed**; titles of merged stories, guides and reviewed wording are the project's.

## 3. Sample names for placeholders

Documented in `docs/refine/README.md`, "Sample names (v5)". In short:
- 42 of the game's ready-made empires, 39 name lists and 240 star names, all with the game's Chinese and English text
  (`scripts/sample_names.py` → `public/data/sample-names.json`).
- What gets a name is read from the getter and the reviewed phrase: **5,767 of 9,634** placeholder uses on the shelves.
  Plurals, adjectives, titles, pronouns, enclaves and omitted phrases stay as phrases.
- Names are stable per story (FNV-1a of the story id and what is named, assigned once for the whole story in a fixed order,
  never in the order the reader happens to need them), the same in both languages, distinct within a story.
- The reader's own empire, capital, home system, species and ruler come from the sample empire chosen in **Empire profile →
  Sample names** (default the United Nations of Earth); its last option, "No sample names", brings back the phrases.
- Underlined like before, with the note "示例名称。游戏里这里是这位科学家的名字，由你的这局游戏决定。 / An example name. In the
  game this is the name of the scientist, decided by your game." Search and share cards never see them.
- Tests: `tests/sample-names.test.mjs`. Spot check of 21 stories on all eight shelves in both languages:
  `verification/v5/samples-spotcheck.txt`; four problems found there and fixed (a machine unit given a human name, "our
  ruler" reached from another scope, one knight with two names, notes without their article) plus one found in the browser
  (names depended on the reading order; now assigned for the whole story at once).
- **One referent, one name, and names that agree** (the user's review, 2026-12-11: Gray's planet read "Homam IV" in the
  anomaly and "Naos V" in Gray's call; then "make all generated names consistent"). Within each opening's routes (a merged
  story's openings are readings of their own):
  - a reviewed phrase names one referent whatever key reaches it ("this", "the" and "that planet" alike); two keys with one
    phrase in one chapter are two; a saved event target (gray_homeworld, a knight slot) is one name in every chapter and
    opening, and two saved targets are never merged by a phrase;
  - the key says what is named over a vague phrase (Root.Capital is a planet, From.Species a species, Owner.Leader a person);
  - the event's Root and its owner are the reader's own unless the phrase says another's ("rival", "their") or marks it
    special; our capital, home system, species and ruler use the reader's sample empire;
  - an empire's name, real name, species, plural, adjective, ruler, people, homeworld and ships come from one ready-made
    empire of another people (never a second human empire beside the reader's humans); a planet is named after its own
    system's star;
  - fallen, awakened, crisis, enclave and pre-FTL empires keep their phrases with all their kin, and so does every other
    empire of a story where such empires are as many as the rest (War in Heaven); a provisional "unknown" designation stays.
  Where rules cannot tell, the review decides per placeholder in placeholderDocs: `referent` (these are one thing) and
  `sample` ("own", "other" for a rival speaking of "our empire", "none"). Sonnet agents checked against the game scripts
  130 ambiguous groups (100 settled, 470 placeholders) and then read 87 stories' names in context (227 fixes; 1,052
  placeholders labelled in 115 stories; record `content/chronology/review/v5-referents.json`); the coordinator fixed in code
  what the review showed (adjectives outside their empire's family, our capital as a random planet, a scientist named as an
  empire) and spot-checked Superflare (one superflare_system, distant_stars_initializers.txt:1740-1827), the vault planet,
  the dead god and the first contact against the game. Ship names now come from every list (HUMAN1 keeps them under its
  ship classes). `scripts/audit-sample-names.mjs` (in the v5 runner) fails on an empire whose names come from two
  ready-made empires (0) and lists what still shows two names for review: 57 phrases and 41 keys, read through: distinct
  saved targets (four covenant candidates, treasure candidates), exclusive branches, and 15 groups the scripts do not settle.
  Browser check: `verification/v5/samples-consistency-probe.txt`. Tests: 15 in `tests/sample-names.test.mjs`.

## 4. Reading

**The story map bug.** Reproduced first: `scripts/verify-map-follow.mjs` walks long branching stories through choices,
continuations, Back, "another way in", map-node clicks, story switches and a restore after a reload, drags the map away
every fifth step, and after each change asserts that the current node's box lies inside the visible map area.
On v4.18.0: **163 of 335 checks failed** (`verification/v5/map-follow/before.json`), every failure after the first drag.
Cause (src/flow-surface.js `render()`): when folds changed, the code meant to keep the current node in place added the
anchor offset to the view instead of setting it, doubling it on every rebuild (486 → 966 → 1,932 px …); and a drag switched
following off for good. Fixed: the anchor is assigned; every chapter change follows the reader again (their own drag or
zoom is kept until then); the map does not move when the chapter and the row it leads to are already well in view; it pans
smoothly (instantly with reduced motion). After the fix: **1,143 passed, 0 failed** over 7 stories × 7 sizes and modes
(1440×900, 1366×768, 1920×1080, 390×844 phone, 844×390 landscape, expanded map, reduced motion), 21 of the changes through
"another way in" (`verification/v5/map-follow/after.json`).

**The reading journey.** `scripts/verify-reading-journey.mjs` reads 16 long stories (two per shelf: Cetana, Contingency, The
Shroud, Cybernetic incidents, Unplugged, Treasure Hunters, Legendary Leader, Shroudwalker divination, Curators, Horizon
Signal, Dathnak colony, Bio, Pre-FTL dealings, First League, Vultaum, Siege on Paradise) in both languages at desktop and
phone size, choosing, continuing and going back, and checks after each chapter change: focus on the chapter title, the title
on screen, no layout shift over 0.1, the change under 1.5 s, the map's current chapter = the text's, a way on or back, no
script-like words. First run: 720 chapter changes, median 36 ms, p95 65 ms, max 113 ms; no focus, scroll, layout-shift or
map disagreement problems; **one flow break**: after a choice that ends the route (Dathnak colony, "Absolutely not") the
reader showed the reply and nothing under it. Fixed: such a choice now says 「此后再无记载。/ Nothing further is recorded.」
and offers another way into the story or the next story of the shelf. Screens of the walk were read by eye as well (a short
first paragraph is balanced on purpose; nothing else stood out).

## 5. Interface review

`scripts/probe/surfaces.mjs` shot 11 surfaces (archive, reader, a choice, the story map, empire profile with sample names, a
route's end, search, Grand Archive list and exhibit with its 3D model, soundtrack playlist, a failed download) at 6 sizes
(390×844 phone, 844×390 landscape, 768×1024 tablet, 1366×768, 1920×1080, 2560×1440) in both languages: 132 shots, **0 page
errors, 0 horizontal overflow**; reviewed as contact sheets (`scripts/probe/sheet.py`). Fixed:
- search on short screens (landscape phones) showed one result under its heading and field; it now uses the height (2.5
  rows on 844×390);
- the empire profile panel, once opened, stayed open over the start of every later chapter and story (user feedback during
  the review: "it should be hidden, not block the immersion"); it now folds away when the reader moves on or presses the
  text;
- a choice ending the route (above).
Checked and left: the Grand Archive's filter chips run past the edge on phones on purpose (a scrolling row); a failed story
download shows the localised 「未能载入，请稍后重试。/ Could not load. Please try again.」; a fully offline reload shows the
browser's own page (the site has no offline cache). Keyboard, reduced motion and accessibility are covered by the suites in
step 6 (a11y, map-follow with reduced motion).

## 6. Tests

All against the local build (`node scripts/serve.mjs --dist`, 127.0.0.1:4173), local Chrome, Playwright; run in sequence by
`bash scripts/v5-checks.sh` (logs and a summary line per run in `verification/v5/checks/`). The final full build
(2026-12-10, 7:37 PM PST, after the last fixes) was checked again with the first group; the browser suites from all-docs on
ran on that same code.

| Check | Command | Result |
| --- | --- | --- |
| Node tests | `node --test tests/*.test.mjs` | **164 passed, 0 failed** (159 before the naming pass) |
| Python tests | `python -m unittest discover -s tests -p test_*.py` | **45 passed** |
| Content audit | `node scripts/audit-content.mjs --strict` | passed (exit 0) |
| Guide audit | `node scripts/audit-guides.mjs --strict` | passed (exit 0) |
| Category audit | `node scripts/audit-categories.mjs` | 0 structural failures; every visible story reviewed |
| Display audit (new) | `node scripts/audit-display.mjs` | 0 raw keys, 0 broken links, 0 unreachable chapters, 0 guide findings (see step 2 for what stays) |
| Font subsets | `build-subsets.py --check` | passed: all 4,044 characters served (after the rebuild) |
| Smoke (Chrome) | `node scripts/smoke.mjs` | **15 passed, 0 failed** |
| Smoke (WebKit) | `STELLARIS_ENGINE=webkit node scripts/smoke.mjs` | **15 passed, 0 failed** |
| Map follow (new) | `node scripts/verify-map-follow.mjs` | **505 passed, 0 failed** (desktop, phone, expanded; 60 through "another way in"); all 7 sizes and modes earlier: 1,143 / 0 |
| Reading journey (new) | `node scripts/verify-reading-journey.mjs` | **720 chapter changes, 0 problems**; median 39 ms, p95 71 ms, max 120 ms |
| Prewarm | `verify-prewarm.mjs` | all 24 openings ended correctly |
| Progress | `verify-progress.mjs` | all 12 checks passed (after a test fix, below) |
| Search | `verify-search.mjs` | 24 checks passed |
| Museum | `verify-museum.mjs` | 268 checks, 0 page errors |
| Museum viewer | `verify-museum-viewer.mjs` | 7 checks passed |
| Effects | `verify-effects.mjs` | passed, 0 page errors |
| Accessibility | `verify-a11y.mjs` | passed, 0 page errors (keyboard, reduced motion, forced colours, names, contrast) |
| Refine reader | `verify-refine-reader.mjs` | all checks passed (the name tooltip now shows the sample note) |
| Refine chrome | `verify-refine-chrome.mjs` | passed (after a fix, below) |
| Refine audio | `verify-refine-audio.mjs` | all checks passed |
| Reader V4 | `verify-reader-v4.mjs` | 13 checks passed, 0 page errors |
| Reading walk | `verify-reading-walk.mjs` | 48 stories, 253 documents, 45 reversals, 0 page errors |
| All documents | `verify-all-docs.mjs` | **765 stories, 8,282 documents in the reader, 0 failures, 0 page errors** (after a fix, below) |
| Layout | `verify-layout.mjs` | all checks passed |
| Layout sweep | `verify-layout-sweep.mjs` | passed, 0 page errors |
| GPU | `verify-gpu.mjs` | **62 passed, 0 failed**, on the RTX 5070 and on the real Intel integrated GPU (2026-12-12, after a test fix, below) |
| UI performance | `verify-ui-perf.mjs` (headed, RTX 5070 Laptop, ANGLE D3D11, 170 Hz) | every interaction p50 5.9 ms; see below |
| Sample-name audit (new) | `node scripts/audit-sample-names.mjs` | passed: 0 empires named from two ready-made empires |

**Rerun on the released v5.0.0 build** (2026-12-11/12, after the naming pass; `verification/v5/checks/summary.txt`): all 28 checks
of the runner. 27 passed with the
results above; GPU first failed the same four "integrated" checks, then passed in full once the test was fixed (below). UI performance: every interaction p50 5.6 ms; longest single frame 217 ms, on opening a story.

Failures found and what was done:
- **A real bug — `verify-all-docs`:** 35 documents showed nothing. One was real: `cyber.855` (Cybernetic incidents), a
  secondary opening of a merged story that the game fires only once a `cyber_control_*` flag is set. Read from there, the
  reader treated every story flag as absent, so both text variants and all four choices vanished. A merged story's further
  ways in no longer count as entries for that rule (src/app.js `storyEntries`); the chapter now shows its two texts and its
  choices. The other 34 were astral rift cards and a situation card the game gives no text of their own (a name and an
  event only, `common/astral_rifts/*.txt`): the reader shows their way on; the check now fails a document only when it shows
  no text, no options *and* no way on.
- **`verify-refine-chrome`:** two hover fades added in v4.12 (map card controls, volume) took 0.25 s, against the project's
  0.2 s rule; both are 0.2 s now.
- **`verify-progress`:** the test took the new "Next story" card at a route-ending choice for a step of the same reading; it
  now walks only this reading's continuations.
- **`verify-ui-perf`:** the test waited 30 s for "← Previous chapter" after opening a chapter by its address, where (since
  round 4) that button is rightly absent; it now uses the browser's Back there.
- **`verify-gpu`:** the known timeout (clicking the notice after it folded into its chip) is fixed in the test. The 4 failures
  left were the "integrated" run landing on the RTX 5070: a Windows graphics preference set for chrome.exe overrides Chrome's
  own choice. The run now uses Edge with `--force_low_power_gpu`, which does get this laptop's Intel GPU, with no system
  setting changed: the site recognises it, takes the low tier, caps breathing at 36 and motion at 60.6 frames/s, and shows
  the graphics notice. A test problem, not a site failure.
- **`verify-prewarm` and others:** the first runs failed only because `STELLARIS_PREVIEW_URL` was unset; the runner sets it.
- **Firefox:** not run — Playwright's Firefox does not start on this machine (known since round 4).

## 7. Wrap-up

- HANDOFF "Current status" updated for v5 (version state, 765 / 1,138 stories, tests, where everything is).
- Release notes drafted in `docs/refine/v5/RELEASE-DRAFT.md`; held until the user said "publish"
  (2026-12-11), then copied into `RELEASE`.
- Everything committed and pushed to `main` (last code commit `8276f9af`). **Archive CI on `main`: passing** (the workflow badge, read once at 7:55 PM PST after the push; recompile identical to the committed output, Node and Python tests, category audit, build and smoke in CI). The commit that adds this line changes only this report.
- **Published as v5.0.0 on 2026-12-11** (`4c7ca580`, tag `v5.0.0`). Rerun on that build, after the naming pass: Node 164/0;
  map-follow 505/0; reading-journey, progress, search (24) and reader-v4 passed (`verification/v5/checks/summary.txt`). Archive CI run 219 and the Pages deployment green; smoke against the live site 15/15.
- **Every other check rerun on the released build just after the release** (2026-12-11 11:56 PM to 2026-12-12 12:23 AM PST, step 6).
  Archive CI run 221 (`aaf81a2a`) green; run 220 was cancelled by that newer push.

## 8. The long stories read through (2026-12-12, v5.0.1)

Step 4's journey was a scripted walk with its screens read by eye; nobody had read the stories' text to the end. Done after the
release: `scripts/probe/reading-transcript.mjs` walks the same 16 stories in the real page along up to three routes each and
writes down what the screen shows, the same steps in both languages (about 250 chapters, 32 files). Eight Sonnet readers (low
effort) read every line; eight more checked each finding against the data and the game. 42 findings, 24 held; fixed or declined:

- **Fixed in the reader:** words in `<…>` were stripped as if they were tags (88 chapters, 34 stories); empty chapters after options
  passed over (an unchosen option's flags now count as unknown, and a chapter whose tellings are all ruled out offers them);
  ways in for another kind of empire; journal cards with a way on; merged look-alike options keep all conditions; "以下情形除外"
  for a requirement that is a negated sentence; one panel for several editor's notes; the noun of a bare title before a name.
- **Fixed in the compiler:** `clean()` dropped an opening "WARNING:" / "警告：" line, and with it whole opening paragraphs of two
  situations.
- **Fixed in the captions:** 13 project-progress links, "MTTH" in English captions, the wrecked fleet (Cetana), the Opus Sentinel,
  the agendas' names (Legendary Leader).
- **Left:** numbered tellings where the condition has no short name; a header whose list the game computes ("Pops on X:"); captions
  shortened to tell two chapters of one title apart; the space after a "Case 1" badge (it is a button on the page).
- The 12 most affected stories were recorded again after the fixes; the coordinator spot-checked them.

All 28 checks of `scripts/v5-checks.sh` passed on the fixed build (2026-12-12; Node 168, map-follow 511/0, 8,282 documents with 0
failures, GPU 62/0), then smoke in both engines and both layout suites again after the font rebuild.

**The game was updated** on this machine to v4.6.1 (the archive is built from v4.5.2). A trial extraction held 94 stories not in the
archive (91 `forceofwill`, 3 origins); it was undone and nothing of it is in this release.

## Remaining risks

- **Sample names are a new layer of wording.** 5,767 placeholder uses now read as names; 21 stories were checked by eye in
  both languages and the rules are unit-tested, but not every sentence was read. A sentence that reads oddly with a name can
  be fixed by reviewed wording (`placeholders` / `placeholderDocs` with `omit`, which keeps the phrase there) or switched off
  by the reader.
- **Guides were reworked by Haiku reviewers.** Five guides were checked against the game files; facts elsewhere rely on the
  reviewers and on the guide audit. Pool guides were condensed and cite fewer lines than before (the Failed Delves guide:
  31 citations → 3 ranges).
- **One long frame** on opening another story by address (235 ms once in ui-perf at 170 Hz, the story's first load); in-story
  chapter changes stay within a frame or two (journey max 120 ms in all).
- **Not tested:** a physical phone, a low-end GPU (the integrated one is a recent Intel), Firefox, Safari itself (WebKit
  approximates it); no native-speaker proofread.
- **Left as the game ships it:** 10 untitled windows ("Interlude"), two anomalies both called "Debris Field", the game's own
  "这个名字" phrases.
