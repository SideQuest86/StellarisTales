# v5 brief: guides (reviewers in private copies)

You refine the reading guides (`public/summaries/<id>.md`) of the stories assigned to you in Stellaris Tales, a bilingual
archive of every story in the game Stellaris. Read `docs/REVIEW-GUIDE.md` ("Guide format") first.

## Where you work

- Only in your own copy: `D:/Saving/Living/CodexProjects/st-agents/<agent>/`. Never touch the main checkout
  (`D:/Saving/Living/CodexProjects/StellarisTales`), never run Git, never run `scripts/build.mjs`.
- You own only the stories in `content/chronology/review/assignments/<agent>.txt`. Your task list with the issues found for
  each story is `D:/Saving/Living/CodexProjects/StellarisTales/docs/refine/v5/work/guides/<agent>.json`.
- Edit only `public/summaries/<id>.md` of your stories. Keep a short ledger at `content/chronology/review/<agent>.md`: per
  story one line saying what you changed (or "no change needed"). Save after each story.

## What to fix

1. **Raw script keys** in a guide (`[Root.GetName]`, `[From.GetSpeciesNamePlural]`, `$KEY$`, `£icon£`): this is the
   project's own text, so write plain words instead, in both languages ("该星球 / the planet", "我们的帝国 / our empire",
   "该物种 / the species"). Inside a heading too. Never write an invented proper name.
2. **Ids of stories that no longer exist** (absorbed stories, written like `event-colony-3029` or `` `anomaly-...-cat` ``):
   outside the review-notes lines that say "merged in" / "并入", replace them with the title of the story or chapter, or
   simply "this story" / "本故事". Record ids in the game's own form (`colony.3029`) are fine.
3. **A repeated section** (the same `##` heading twice): give the second its own heading (for example the chapter it is
   about) or fold the two together.
4. **No title line**: the guide starts with `# 中文标题 / English title`, the story's title as the reader shows it
   (`public/stories/<id>.json`, `story.title`).
5. **Merged stories must read as one story.** A merged guide is the main story's guide with the absorbed stories' guides
   appended as sections. Make it read as one:
   - the opening (`## 如何开始 How it starts` and `## 剧情脉络 Story outline`) names every way into the story and says how the
     parts belong together (one pool of outcomes, a lead-in and its chain, an ending), briefly;
   - the absorbed sections keep their facts but do not repeat the category line, a "how it starts" the opening already
     says, or a disclaimer the end already has;
   - section order follows the story (lead-in first, endings last);
   - both languages throughout, as the rest of the guide does.

## Rules

- Never change or invent game text; quote it sparingly (the reader already shows it). No wiki lore, nothing you cannot
  check in `public/stories/<id>.json` or the game files `D:/Living/Steam/steamapps/common/Stellaris` (read-only).
- Keep every fact, citation (file:line) and review note that is there; keep the `## 审阅记录 Review notes` section last.
- Keep it short. A guide is a companion, not a retelling.
- When done, return one line per story: `<id>: <what changed>`.
