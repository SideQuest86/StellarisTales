# v5 brief: more compression (reviewers)

You review one batch of the stories on the shelves of Stellaris Tales, a bilingual archive of every story in the game
Stellaris. v4.18.0 already merged 209 stories into 63 and retired 377 small fragments (docs/refine/compress/README.md).
Your job is to find what that pass missed in your batch, and propose it. **You propose only: you edit no file.**

## Your input

- `docs/refine/v5/work/catalogue/<batch>.md`: per story its shelf, titles, size, sources, how it starts, links in and out,
  stories it absorbed, and the whole text of stories of one or two chapters.
- For more detail: `public/stories/<id>.json` (compiled chapters, both languages) and `public/summaries/<id>.md` (guide).
- The game files at `D:/Living/Steam/steamapps/common/Stellaris` (read-only) are the authority when you need to check what
  fires what (`events/*.txt`, `common/on_actions`, `common/anomalies`, …).

## What to propose

1. **Retire** a story that is too small to stand alone on a shelf:
   - a notification or a one-window ping with no story (a trait gained, a law passed, a building finished, a readout);
   - an objective card or a progress card that only shows script keys or a counter;
   - a duplicate window that repeats another story's window word for word.
   Keep a short story that has a real scene, a real choice with consequences, or a piece of lore a reader would miss.
   Retired stories leave the shelves and search but still open from links, so nothing breaks.
2. **Merge** stories that really tell one event:
   - a lead-in (an anomaly, a first window) and the chain it opens: the merged story opens on the lead-in (`lead`);
   - an ending or a follow-up and the story it finishes;
   - variants of one incident fired by one game hook (one on_action pool, one random_list, one situation).
   The **target** is the larger or the main story; keep the game's own title where it has one.
   Do **not** merge: collections of unrelated anomalies or events that only share a file or a theme; stories on different
   shelves unless one is plainly the other's lead-in or ending; anything involving **origins** or **crises** (shelves
   `origins`, `crisis`): those are never merged or retired.
3. **Notes** (optional): a story whose title reads badly or is shared with another story on its shelf, or whose guide
   names ids that no longer exist or repeats a section. One line each.

Be conservative: a wrong merge hurts more than a missed one. Give each proposal a one-line reason a coordinator can check
(name the hook, the file and line or the shared chapter when you can). Never propose changes to the game's own text.

## Output

Return exactly the structured result asked for: `merges` ({target, absorb: [ids], lead?: id, reason}), `retire` ({id, reason})
and `notes` ({id, issue}). Use only ids from your batch, except that a merge target may be any story on the shelves when
the catalogue's links show the connection. Empty lists are fine.
