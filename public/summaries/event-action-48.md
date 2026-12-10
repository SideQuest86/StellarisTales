# 战争结局 / Endings of War
- 分类 Category：C8 银河轶事 / C8 Galactic miscellany

## 如何开始 How it starts

赢得战争时（on_war_won，00_on_actions.txt:3123），败者所有系统都已被宣称/国家将被毁灭时弹出（与 action.37 互斥）。

Fires on a won war (on_war_won, 00_on_actions.txt:3123) when all of the loser's systems are claimed and the country is to be destroyed (exclusive with action.37).

## 剧情脉络 Story outline

一个窗口，正文三段随败者政府（通用、灵性、军国、和平、唯物……）与是否银河皇帝而变。

One window with a three-part text that varies with the loser's government (generic, spiritualist, militarist, pacifist, materialist ...) and whether it is the galactic emperor.

## 条件与文明差异 Conditions and variants

## 战胜[From.GetName] / Victory against the [From.GetName]

### 如何开始 How it starts

赢得战争时（on_war_won，00_on_actions.txt:3122）弹出，仅限人类玩家；战争目标为征服、反击、独立或代理战争，且败者仍有未被宣称的殖民地。

Fires when a war is won (on_war_won, 00_on_actions.txt:3122); human players only; the war goal is conquest, counterattack, independence or proxy war and the loser still holds colonies not claimed.

### 剧情脉络 Story outline

一个外交窗口，正文随败者的AI性格（荣誉战士、贸易者、堕落帝国……）、是否公司、是否 ketlings 而变。

A diplomatic window; the text varies with the loser's AI personality (honorbound warriors, traders, fallen empires ...), megacorp status and ketlings.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/on_action_events_1.txt:5342-5510; common/on_actions/00_on_actions.txt:3122 on_war_won
- 已核对入口、触发、选项与结果。
  Checked the entry, trigger, options and outcomes.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 败给[From.GetName] / Defeated by the [From.GetName]

### 如何开始 How it starts

输掉战争时（on_war_lost，00_on_actions.txt:3157）弹出。

Fires when a war is lost (on_war_lost, 00_on_actions.txt:3157).

### 剧情脉络 Story outline

一个外交窗口，正文随胜者AI性格而变，描述失败后的条款。

A diplomatic window whose text varies with the winner's AI personality and describes the terms of defeat.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/on_action_events_1.txt:5508-5640; common/on_actions/00_on_actions.txt:3157 on_war_lost
- 已核对入口、触发、选项与结果。
  Checked the entry, trigger, options and outcomes.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 与[From.GetName]通过维持现状结束战争 / Status Quo Peace with the [From.GetName]

### 如何开始 How it starts

战争以维持现状结束时（on_status_quo 或 on_status_quo_forced，00_on_actions.txt:3179,3197）弹出。

Fires when a war ends in a status quo (on_status_quo or on_status_quo_forced, 00_on_actions.txt:3179,3197).

### 剧情脉络 Story outline

单窗口，正文随对手AI性格而变。

A single window whose text varies with the opponent's AI personality.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/on_action_events_1.txt:5640-5760; common/on_actions/00_on_actions.txt:3179,3197 on_status_quo, on_status_quo_forced
- 已核对入口、触发、选项与结果。
  Checked the entry, trigger, options and outcomes.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/on_action_events_1.txt:6228-6420; common/on_actions/00_on_actions.txt:3123 on_war_won
- 已核对入口、触发、选项与结果。
  Checked the entry, trigger, options and outcomes.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)
- 2026-12-09 并入「战胜[From.GetName]」（原 `event-action-37`）。
  2026-12-09 merged in "Victory against the [From.GetName]" (formerly `event-action-37`).
- 2026-12-09 并入「败给[From.GetName]」（原 `event-action-38`）。
  2026-12-09 merged in "Defeated by the [From.GetName]" (formerly `event-action-38`).
- 2026-12-09 并入「与[From.GetName]通过维持现状结束战争」（原 `event-action-39`）。
  2026-12-09 merged in "Status Quo Peace with the [From.GetName]" (formerly `event-action-39`).
