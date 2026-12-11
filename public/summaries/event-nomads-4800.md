# 侵蚀该行星 / Subsuming the Planet

- 分类 Category：银河轶事 Galactic miscellany

## 如何开始 How it starts

方舟舰队对无主行星执行“吞噬”动作时，on_action 触发隐藏 nomads.4800（events/nomads_events_1.txt）：首次抵达则标记行星并开始情境 situation_arkship_nanotech_consume_planet；若取消后返回则清除宽限标记。

When an arkship fleet performs the "Devour" action on an unowned planet, an on_action triggers the hidden nomads.4800 (events/nomads_events_1.txt): on first arrival it marks the planet and starts the situation situation_arkship_nanotech_consume_planet; if the fleet cancels and then returns, the grace flag is cleared.

本篇合并了同一情境的两个版本：纳米方舟（上）与类岩石方舟（下，“吞食该行星”一节）。两者由同一“吞噬”动作启动，结构相同（单阶段情境、月度发放资源、离开超过6个月则中止、进度满则摧毁行星），各自的情境与摧毁事件不同。

This guide merges two versions of the same situation: the nanotech arkship (above) and the lithoid arkship (the "Devouring the Planet" section below). Both start with the same Devour action and have the same structure (single-stage situation, monthly resources, abort after more than six months away, destruction at full progress), but each has its own situation and destruction event.

## 剧情脉络 Story outline

情境单阶段（进度0→1000，唯一态度“吞噬”），每月隐藏事件发放资源；方舟离开超过6个月则中止并清除标记；进度满 → 隐藏 nomads.4810 摧毁行星（可能触发被毁神圣世界的反应，见 planet_destruction.610）。

Single-stage situation (progress 0→1000, sole attitude "Devour"); a monthly hidden event grants resources; if the arkship has been away for more than 6 months, the situation is aborted and the flag cleared; when progress is full → hidden nomads.4810 destroys the planet (which may trigger the reaction of a destroyed holy world, see planet_destruction.610).

## 分支与结局 Branches and outcomes

- 完成 / 中止互斥。  
  Completing and aborting are mutually exclusive.

## 条件与文明差异 Conditions and variants

- 仅游牧帝国，目标为无主行星。  
  Nomad empires only; the target is an unowned planet.

## 吞食该行星（类岩石方舟）/ Devouring the Planet (lithoid arkship)

### 如何开始 How it starts

方舟舰队对无主行星执行“吞噬”动作时，on_action 触发隐藏 nomads.4750（events/nomads_events_1.txt）：首次抵达则标记行星并开始情境 situation_arkship_lithoid_consume_planet；若取消后返回则清除宽限标记。

When an arkship fleet performs the 'devour' action on an unowned planet, an on_action fires hidden nomads.4750 (events/nomads_events_1.txt): on first arrival it marks the planet and starts the situation situation_arkship_lithoid_consume_planet; if the fleet cancels and comes back, the grace marker is cleared.

### 剧情脉络 Story outline

情境单阶段（进度0→1000，唯一态度“吞噬”），每月隐藏事件发放资源；方舟离开超过6个月则中止并清除标记；进度满 → 隐藏 nomads.4760 摧毁行星（可能触发被毁神圣世界的反应，见 planet_destruction.610）。

The situation has a single stage (progress 0 → 1000; its only attitude is 'devour'). A monthly hidden event grants resources; if the arkship is away for more than six months, the situation is aborted and the marker cleared; at full progress, hidden nomads.4760 destroys the planet (which may trigger the reaction of a destroyed holy world; see planet_destruction.610).





### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/nomads_events_1.txt, common/situations/14_nomads_situations.txt, common/on_actions/02_component_on_actions.txt
- 已核对 Checked：触发事件与情境定义（14_nomads_situations.txt）；行星被毁后的堕落帝国反应属其他故事。

## 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/nomads_events_1.txt, common/situations/14_nomads_situations.txt, common/on_actions/02_component_on_actions.txt
- 已核对 Checked：触发事件与情境定义（14_nomads_situations.txt）；行星被毁后的堕落帝国反应属其他故事。
- 2026-10-13 r3-inherit：事件继承修复（base = 其他事件）后复查：对照游戏文件核对了现在可见的继承标题、选项与分支，结构无需改动。
  2026-10-13 r3-inherit: re-checked after the event-inheritance fix (base = other event): the inherited titles, options and branches now visible in the tree were compared with the game files; no structural change needed.
- 2026-12-09 并入「吞食该行星（类岩石方舟）」（原 `event-nomads-4750`）。
  2026-12-09 merged in "Devouring the Planet (lithoid arkship)" (formerly `event-nomads-4750`).
