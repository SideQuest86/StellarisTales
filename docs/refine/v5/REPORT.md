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
