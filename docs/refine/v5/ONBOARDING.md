# Stellaris Tales v5 — onboarding prompt

Paste this as the first message of the new session. Start that session with
`D:/Saving/Living/CodexProjects/StellarisTales` as its working directory. If it starts somewhere else, the CLAUDE.md of
that folder belongs to another project; ignore it.

---

You are taking over Stellaris Tales. It is an immersive bilingual (Chinese / English) archive of every story in the
game Stellaris. All game text, choices, art and soundtrack come from the local game files.

- Repository: `D:/Saving/Living/CodexProjects/StellarisTales` (GitHub `SideQuest86/StellarisTales`, branch `main` only)
- Live site: https://sidequest86.github.io/StellarisTales/ (currently v4.18.0)
- Game files: `D:/Living/Steam/steamapps/common/Stellaris`. They are read-only and they are the authority.

This release is **v5**: the last full review of the stories and the UI before release, then a thorough local redeploy
and test pass that leaves the site ready to publish. Your goal will be given separately.

## Read first, in this order (do not load the whole history)

1. `HANDOFF.md`: the product contract and the "Current status" section. Its test counts are stale: today there are
   149 Node and 45 Python tests.
2. `docs/RUNBOOK.md`: building, the content pipeline, verification and release.
3. `docs/STORY-MODEL-V4.md` and `docs/REVIEW-GUIDE.md`: how story trees are compiled from fragments, and what "reviewed"
   means.
4. `docs/refine/RULES.md` and `docs/refine/UI-COPY.md`: rules for agents working in parallel, and the interface wording.
5. `docs/refine/README.md`, section "Placeholders": how engine-filled names (`[Root.GetName]` and the like) are shown
   today.
6. `docs/refine/compress/README.md` and the top entries of `RELEASE`. v4.18.0 cut the shelves from 1,388 stories to 802.
7. Earlier review rounds are in `docs/refine/round4` to `round7`. Consult them as needed; don't read them all.

## Tools

Node, Python and Git are not on PATH:

| Tool | Path |
| --- | --- |
| node | `C:/Users/wangp/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node.exe` |
| python | `C:/Users/wangp/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe` |
| git | `C:/Users/wangp/.cache/codex-runtimes/codex-primary-runtime/dependencies/native/git/cmd/git.exe` |

The git identity is already configured in the repository.

For Playwright, set these environment variables:
- `STELLARIS_PLAYWRIGHT_PATH=C:/Users/wangp/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs`
- `STELLARIS_BROWSER_CHANNEL=chrome`

Open headed browser windows on the user's left monitor (`STELLARIS_WINDOW_POSITION=-1900,20`), or run headless.

## Pipeline essentials

- **Source data.** Stories come from `content/stories/<id>.json` (one fragment per story) and `public/summaries/<id>.md`
  (the guide). `python scripts/compile-stories.py` generates `public/stories/*.json`, `index.json` and `records.json`.
  **Never hand-edit generated files.** CI recompiles and fails if the output differs from what is committed.
- **Build and preview.** Build with `node scripts/build.mjs`. Preview with `node scripts/serve.mjs --dist`, which uses
  port 4173; add `--port <n>` if that port is taken.
- **Audits.**
  - Run `node scripts/audit-content.mjs --strict`, `audit-guides.mjs --strict` and `audit-categories.mjs`.
  - The audits rewrite reports under `verification/`. If you don't mean to commit them, run `git restore verification`
    afterwards.
- **Tests.**
  - `node --test tests/*.test.mjs`
  - `python -m unittest discover -s tests`
- **Browser checks.**
  - `scripts/smoke.mjs`: 15 checks, and also the release gate.
  - The `scripts/verify-*.mjs` suites listed in HANDOFF.
- **How v4.18.0 works.**
  - `retired` on a fragment takes a story off the shelves and out of search; links to it still open.
  - `absorbed` compiles into `aliases` in `index.json`, so old addresses and saved progress of merged stories still work.
  - When a route ends, the reader first offers "another way in" (另一个入口), then the next story on the shelf.
  - The merge tool is `scripts/merge-stories.py`.

## Standing decisions and preferences of the user (always in force)

### Content and wording

- Reading should feel immersive, with as little system-like text as possible.
- The interface is bilingual. Every wording change updates both languages, including `src/i18n.js`.
- **Never change a word of the game's own text.** Errors in the game's text are kept as shipped.
- The project's own wording can change: guides, glue text, reviewed names and the titles of merged stories.
- Use only the game's original text, art and soundtrack. No generated art, no invented wiki content, and no uploading of
  game assets to third-party services.

### Working rules

- Ask before downloading anything. No paid services.
- Report times of day in US Pacific time (PST, UTC-8, in December).
- **Subagents:**
  - Story-detail refinement (fragments, guides, bilingual text, sources) uses Haiku at low effort.
    - Split stories into disjoint parallel batches: each story belongs to exactly one agent.
    - Each agent works in a private copy made with `scripts/review-copies.py`.
    - You spot-check their output against the game files before merging.
  - Every other subagent uses Sonnet at low effort.
  - The user has ultracode on: use Workflow to orchestrate large tasks.
- **Usage:** pause when the 5-hour window reaches 95% and wait for it to reset. Stop when the weekly limit reaches 95%.
- **Commits:**
  - Make small commits on `main` and push them at once.
  - End each commit message with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
  - Never `git clean` or `git reset` the working tree.

### Publishing and testing

- **Publishing:**
  - GitHub Pages deploys only when a push to `main` changes the `RELEASE` file. An ordinary push only runs Archive CI.
  - **Do not edit `RELEASE` during v5** until the user says to publish.
  - After a publish, verify three things:
    - the new version's marker in the live content;
    - smoke run against the live site;
    - the CI badges.
  - Do not poll the GitHub API.
- **Testing:** testing is normally agile and light. v5 is the exception: the user explicitly asked for a thorough
  redeploy and test pass (see the goal).

## Known limits and leftovers

- **Browsers:**
  - Playwright's Firefox does not start on this machine.
  - WebKit only approximates Safari.
  - Nothing has been tested on a physical phone or a low-end GPU.
- **Proofreading:** no native speaker has proofread the text.
- **verify-gpu:** `scripts/verify-gpu.mjs` times out clicking the GPU notice once it has collapsed to its chip. The
  problem is in the test, not the site.
- **verify-reader-v4:** `scripts/verify-reader-v4.mjs` still uses the retired story
  `anomaly-crystal-lava-lakes-category`, which still compiles and opens.
- **Stray files:** four untracked files from 2026-10-19 in `verification/museum/` are old check output. Do not commit
  them.
