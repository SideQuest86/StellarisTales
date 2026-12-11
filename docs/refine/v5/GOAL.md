# Stellaris Tales v5 — goal prompt

Send this with `/goal` after the onboarding.

---

v5 is the last full review of the stories and the UI before release, followed by a thorough local redeploy and test
pass. At the end the site is ready to publish. Background and rules are in `docs/refine/v5/ONBOARDING.md`. Write all
records in `docs/refine/v5/`.

## 1. Redeploy locally from scratch

- Recompile the stories and confirm that the output matches the repository (`git diff` is empty).
- Check the font subsets with `scripts/fonts/build-subsets.py --check`.
- Run a full build of `dist`, including the search index, and serve it with `serve.mjs --dist`.
- Dependencies are already installed. If anything must be reinstalled or downloaded, ask the user first.

## 2. Review the stories (all 8 shelves, the 802 stories on them)

- **More compression.**
  - Keep looking for fragments too small to stand alone; retire them.
  - Merge stories that really tell one event. Use `scripts/merge-stories.py` and the format of
    `docs/refine/compress/decisions.json`.
  - Origins and crises are not merged.
- **Merged stories.** Each must read as one story:
  - the title, shelf, opening, guide and chapter order agree;
  - the guide does not mention removed ids or repeat sections.
- **Raw script keys.** Find every one that shows through, such as `[GetXxx]`, `$xxx$` or `£`. Fix it with project
  wording where you can; list the rest.
- **Links and chapters.** Find broken links between stories and chapters that cannot be reached.
- **Titles and summaries.** Every story has a good title and summary in both languages.
- **Who does what.** Story-detail work follows the subagent rules in the onboarding: Haiku agents in parallel, each in a
  private copy. You spot-check their output against the game files and merge it.
- **The game's own text stays untouched.**

## 3. Sample names for placeholders (the user's immersion request)

The reader now shows engine-filled references as neutral phrases. For example, Horizon Signal reads 前一位科学家
("the previous scientist"). Replace these with sample names wherever a placeholder stands for one specific person,
ship, planet, star system, species or empire.

- **Where names come from.** Take every name from the game's own name lists:
  - `common/name_lists/*.txt`, together with `localisation/<lang>/name_lists/` for Chinese and English pairs;
  - `common/random_names` for planets, systems and empires.
  - Never invent a name.
  - Match the list to the referent where the source tells you what it is: for example a machine name for a machine
    character, or a ship name for a ship.
- **Stable and consistent.**
  - The same referent gets the same name in every chapter of a story, in both languages, on every visit. Seed the
    choice from the story id and the placeholder key, never from chance at runtime.
  - Things that belong to the reader's own empire use one archive-wide sample, the same in every story: the empire, its
    capital, its species and its ruler. If it fits, make that sample part of the existing empire profile.
- **Marked as samples.**
  - Show each sample name with the existing quiet underline.
  - Its tooltip says, in both languages, that the name is an example and that in the game it is decided by your game
    (your scientist, your capital and so on).
  - Add an option to switch back to the neutral phrases. A setting is enough.
- **Kept as they are.**
  - Generic or plural roles stay as their reviewed phrases.
  - Where the reviewed wording deliberately avoids a name, keep it.
  - The stored game text and its tokens do not change: names are applied at display time, like today's placeholder
    wording.
  - Search and share cards must not index or show sample names as if they were game text.
- **Done means:**
  - the feature is covered by unit tests;
  - the compiler or reader changes are documented in `docs/refine/README.md`;
  - you have spot-checked about 20 stories of different kinds in both languages.

## 4. Smooth out reading (the user's reading request)

The user wants this release to fix the friction they hit while reading.

### The known bug: the story map loses the reader

When the reader picks a choice and moves to the next chapter, the story map card on the left often jumps somewhere the
current chapter is no longer visible. The user then has to drag the map back by hand.

- **Required behaviour.** After every chapter change, the current node is in view, with a little of the path that led
  there and the next options where they fit. Chapter changes include:
  - choosing an option;
  - following a continuation;
  - Back;
  - "another way in";
  - clicking a node on the map;
  - opening a story or switching to another one;
  - restoring saved progress.
- **Panning.** The map pans there smoothly (instantly with reduced motion). It never moves the node off screen, and it
  never jumps when the node is already well in view.
- **The reader's own panning.** If the reader has just dragged or zoomed the map themselves, respect that until the
  next chapter change.
- **Where to look.**
  - `centerOn` in `src/flow-surface.js` and the code that calls it after updates;
  - how the view is computed when the layout changes size: a new story, folded groups that open, the expanded
    overlay, the phone layout.
- **Proof.**
  - Reproduce the bug first, in a script.
  - Fix it.
  - Add a browser check that walks a long branching story, for example an origin or a large precursor chain, through
    many choices. After each step, assert that the current node's box lies inside the visible map area. Do this at
    desktop and phone sizes, and with the expanded map.

### Then the rest of the reading journey

Read like a user through about 15 long stories of different kinds, in both languages, on desktop and phone. Fix
anything that breaks the flow, for example:
- focus or scroll position lost after a choice;
- text jumping;
- slow chapter changes;
- unclear or missing ways back or onward;
- conditions that read like system text;
- the map and the text disagreeing about where you are.

Record what you found and fixed in `REPORT.md`.

## 5. Review the UI (every surface and state)

You may open browsers in this release: Playwright screenshots and the built-in browser are both fine.

- **Surfaces to check:**
  - the archive rows and catalogue on the home page;
  - opening a card, the reader, choices and Back;
  - the story map;
  - endings and "another way in";
  - search;
  - the Grand Archive (museum), including 3D;
  - the soundtrack player;
  - the language switch and the empire profile;
  - loading, error and offline states.
- **Sizes and modes to try:**
  - a 390 px phone;
  - an 844×390 landscape phone;
  - a tablet;
  - 1366 and 1920 px;
  - large-screen zoom;
  - reduced motion;
  - keyboard only;
  - accessibility.
- **What to fix:** anything that looks wrong, reads badly, feels system-like or breaks. Every change to interface text
  updates both languages.

## 6. Test thoroughly (the user asked for this; light testing does not apply here)

- **Unit tests and audits:**
  - Node and Python tests;
  - the three audits with `--strict`.
- **Browser suites in local Chrome**, against the local build:
  - smoke, 15/15;
  - every V4 `verify-*` suite listed in HANDOFF:
    - prewarm, progress, search;
    - museum, museum-viewer, effects;
    - a11y;
    - refine-reader, refine-chrome, refine-audio;
    - reader-v4, reading-walk, all-docs;
    - layout, layout-sweep;
    - ui-perf on the discrete GPU.
- **Other engine:** run smoke once in WebKit.
- **Results:**
  - Update tests that went stale with the v4.18.0 compression so they test today's data.
  - Fix real failures.
  - For any check that cannot run, record the reason.

## 7. Wrap up

- Update the "Current status" section of HANDOFF for v5: version, story count, test counts and limits.
- In `docs/refine/v5/REPORT.md`, record:
  - what changed;
  - the actual result of every check (the command and its pass count);
  - the remaining risks.
- Draft the v5.0.0 release notes in `docs/refine/v5/RELEASE-DRAFT.md`. Do not edit `RELEASE` itself.
- Commit and push everything to `main`, and confirm that Archive CI passes.

## Done when

- Steps 1–7 are complete, with evidence in `REPORT.md`.
- CI is green on `main`.
- Every local check passes, or the reason it cannot run is recorded.
- You have reported to the user and asked whether to publish.

**Until the user says "publish", do not edit `RELEASE` and do not deploy.**
