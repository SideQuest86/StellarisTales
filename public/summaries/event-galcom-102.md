# 银河空间中的蒂亚尼基 / Tiyanki In the Species' Space

- 分类 Category：文明纪事 Society (C7)

## 如何开始 How it starts

本故事有两条线：一是“蒂亚尼基害虫防治”决议下的违规通知（下列三路，本节），二是击毁缇扬奇舰队的另一条入口（见下文「违反缇扬奇保护法」）。两者都与《缇扬奇保护法》的违规情境有关，但各自触发，互不替代。

Two lines: the breach notices under the "Tiyanki Pest Control" resolution (the three routes below), and a separate entry for destroying a Tiyanki fleet (see "Tiyanki Conservation Act Violation" below). Both concern breaches of the Conservation Act, but each fires on its own.

- 决议“蒂亚尼基害虫防治”（resolution_tiyanki_pest_control）生效后，社群成员境内出现蒂亚尼基即违规：玩家可经三种途径收到通知——蒂亚尼基舰队进入系统（on_entering_system_fleet → galcom.102 → 106）、决议刚通过时已有（resolution effect → 103 → 104）、每月检查（on_monthly_pulse → galcom.108 → 109）。
  Once the resolution "Tiyanki Pest Control" is active, Tiyanki inside a member's borders is a breach, and the player is told in one of three ways: a Tiyanki fleet enters a system (on_entering_system_fleet -> galcom.102 -> 106), Tiyanki are already inside when the resolution passes (resolution effect -> 103 -> 104), or the monthly check (on_monthly_pulse -> galcom.108 -> 109).

## 剧情脉络 Story outline

- 三个窗口文字相似，选项按伦理分三种（中立 / 亲外 / 排外），都只确认情况。
  The three windows read alike and offer three ethic-based options (neutral / xenophile / xenophobe) that only acknowledge the situation.
- 每月清理事件 galcom.105 在蒂亚尼基离开后清除违规标志。
  The monthly clean-up event galcom.105 clears the breach flag once the Tiyanki leave.
- 另有 galcom.107 / 110（杀死蒂亚尼基违反法案：扣能量1000/5000）属于同一决议的惩罚线，未单列为故事。
  Galcom.107 / 110 (killing Tiyanki in violation: -1000 / -5000 energy) belong to the same resolutions' penalty line and are not separate stories.

## 分支与结局 Branches and outcomes

- 三种触发并行，视情形而定。
  The three triggers are parallel, by circumstance.

## 条件与文明差异 Conditions and variants

- 选项按伦理而异。
  Options vary by ethics.

## 违反缇扬奇保护法 / Tiyanki Conservation Act Violation

### 触发 Trigger

on_fleet_destroyed_perp（common/on_actions/00_on_actions.txt:1664）触发 galactic_features.381（galactic_features_events.txt:3378-3424）：击毁缇扬奇国家的舰队，且击毁者没有重力陷阱船、战斗中无其他舰队。

on_fleet_destroyed_perp (common/on_actions/00_on_actions.txt:1664) triggers galactic_features.381 (galactic_features_events.txt:3378-3424): a fleet of a Tiyanki nation is destroyed, and the destroyer has no gravity-trap ship and no other fleet in the battle.

### 剧情脉络 Story outline

若击杀国是银河共同体成员且《缇扬奇保护法》生效 → galcom.107 “违反保护法”（十年内违反银河法）；否则（事件未在显示中）1天后 galactic_features.385 “缇扬奇被猎杀”：收获资源并按各国伦理改变好感。

If the killer's nation is a Galactic Community member and the Tiyanki Conservation Act is in effect → galcom.107 "Tiyanki Conservation Act Violation" (violating galactic law for ten years); otherwise (the event is not shown) 1 day later galactic_features.385 (Tiyanki hunted): resources are harvested and opinions change according to each nation's ethics.

### 分支与结局 Branches and outcomes

- 107 / 385 互斥。  
  107 and 385 are mutually exclusive.

### 条件与文明差异 Conditions and variants

- 决议《缇扬奇害虫控制》生效时没有好感变化。  
  No opinion change when the Tiyanki pest control resolution is in effect.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/galactic_features_events.txt, events/galactic_community_events.txt, common/on_actions/00_on_actions.txt
- 已核对 Checked：381、385、galcom.107。

## 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/galactic_community_events.txt:847-1159`；`common/resolutions/00_resolutions.txt:12809`；`common/on_actions/00_on_actions.txt:115-116,1034`
- 已核对：三条触发路径与清理事件。
  Checked: the three trigger paths and the clean-up event.
- 更正：103 和 108 原为各自孤立的故事，现并入。
  Correction: 103 and 108 were isolated stories; merged.
- 2026-12-09 并入「违反缇扬奇保护法」（原 `event-galactic-features-381`）。
  2026-12-09 merged in "Tiyanki Conservation Act Violation" (formerly `event-galactic-features-381`).
