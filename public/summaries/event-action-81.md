# 星球被轰炸 / Planet Bombarded
- 分类 Category：C8 银河轶事 / C8 Galactic miscellany

## 如何开始 How it starts

两条途径都始于轨道轰炸，但触发点不同，彼此独立：
Two routes start from orbital bombardment, on separate triggers:

- **星球被轰炸（本故事）**：星球遭轨道轰炸且人口清空时（on_colony_zero_pops，00_on_actions.txt:2198），action.81 检查：轰炸姿态为“末日”或“天花”、轰炸者不是觉醒掠夺者、星球宜居且总人口不超过50时，星球变为核战废土（tomb world）。
- **Planet Bombarded (this story)**: when bombardment empties the planet (on_colony_zero_pops, 00_on_actions.txt:2198), action.81 checks: Armageddon or pox stance, the bombarder is not an awakened marauder, the planet is habitable and holds at most 50 pops; then it becomes a tomb world.
- **死亡当空（隐藏的 action.601，并入）**：每次轰炸都会检查 on_planet_bombarded（00_on_actions.txt:2169），对符合条件的人类玩家，仅在其首次轰炸时触发一次隐藏的 action.601（events/on_action_events_2.txt:3039-3071）。
- **Death From Above (hidden action.601, merged in)**: each bombardment checks on_planet_bombarded (00_on_actions.txt:2169); for a suitable human player the hidden action.601 fires once, on the first bombardment (events/on_action_events_2.txt:3039-3071).

## 剧情脉络 Story outline

本故事：前主人收到 action.82（原始版）；若起源为“祖蜂巢”且为首都，则改为 origin.3265；轰炸者收到 action.83（若有“成为危机”飞升则完成毁灭世界目标）。星球变为 pc_nuked、拆除建筑、重掷矿点。
This story: the former owner receives action.82 (or origin.3265 for a Progenitor Hive capital); the bombarder gets action.83 (completing the destroy-worlds objective with Become the Crisis). The planet becomes pc_nuked, loses its buildings and rerolls its deposits.

死亡当空：议会讨论“假设投降”的处理（action.600“从天而降的死亡”）。选项 a 禁止投降（政策 orbital_bombardment_surrender_forbidden）/ b 允许投降（orbital_bombardment_surrender_allowed）；设政策冷却。它与本故事是两条独立的触发链，本故事的结果不影响它。
Death From Above: the council asks how to handle a hypothetical surrender (action.600, "Death From Above"). Option a forbids surrender (policy orbital_bombardment_surrender_forbidden), option b allows it (orbital_bombardment_surrender_allowed); a policy cooldown is set. It is a separate trigger chain; this story's outcome does not change it.

## 分支与结局 Branches and outcomes

- 本故事：82 与 83 是同一事件的两方视角，同时发生。
- This story: action.82 and action.83 are the two perspectives of the same event and appear together.
- 死亡当空：a / b 互斥，选择后设置标记 picked_orbital_bombardment_policy_flag，之后不再出现。
- Death From Above: a and b are exclusive; the choice sets picked_orbital_bombardment_policy_flag and the event does not return.

## 条件与文明差异 Conditions and variants

- 死亡当空：灭绝者的政策被锁定为“禁止”，因此不会触发。
- Death From Above: homicidal empires are locked to 'forbidden', so it does not fire for them.

## 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 本故事 Planet Bombarded 来源 Sources：events/on_action_events_1.txt:7280-7400; common/on_actions/00_on_actions.txt:2185,2198 on_colony_zero_pops。已核对入口、触发、选项与结果。Checked the entry, trigger, options and outcomes.
- 死亡当空 Death From Above 来源 Sources：events/on_action_events_2.txt, common/on_actions/00_on_actions.txt。已核对 Checked：action.601 触发条件与 action.600 的政策效果。
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)
- 2026-12-09 并入「死亡当空」（原 `event-action-601`）。
  2026-12-09 merged in "Death From Above" (formerly `event-action-601`).
