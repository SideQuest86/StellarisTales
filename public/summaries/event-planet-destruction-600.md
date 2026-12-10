# 圣地 / Holy World

- 分类 Category：C8 银河轶事 / C8 Galactic miscellany

## 如何开始 How it starts

毁坏、屏蔽或淹没一颗“圣地”（holy_planet 修正），或把圣地改成墓地世界（toxoids.50），而某个信仰圣地的堕落帝国（AI 性格 holy_planets，未觉醒）与施放者没有交战时，隐藏事件 planet_destruction.600/605/607（或 toxoids.50）选一个“被激怒的堕落帝国”，5天后给施放者 planet_destruction.610（淹没则 .615）。

Fragging, shielding or flooding a holy world (holy_planet modifier), or terraforming one into a tomb world (toxoids.50), while a holy-world fallen empire (AI personality holy_planets, not awakened) is not at war with the perpetrator: hidden planet_destruction.600/605/607 (or toxoids.50) pick an outraged fallen empire and, 5 days later, show planet_destruction.610 (planet_destruction.615 for a flood) to the perpetrator.

## 剧情脉络 Story outline

窗口 610/615 按施放者的伦理/文明显示不同选项（灵性、唯物、军国……、集群、吞噬蜂群、终结者、净化者），选项本身无效果；其 after 块设置 holy_world_killed 并向该堕落帝国触发 fallen_empires_awakening.1，使其苏醒（fallen_empires_awakening.1 令所有玩家收到“睡狮的苏醒”fallen_empires_awakening.2，并在5天后由 planet_destruction.611 宣战，战争名为“…圣地之战”，战争目标为征服，events/fallen_empire_awakening_events.txt:138-144）。后续见“睡狮的苏醒”等堕落帝国觉醒故事。

Windows 610/615 offer options by the perpetrator's ethic or civic (spiritualist, materialist, militarist ... gestalt, devouring swarm, terminator, purifier); the options themselves have no effect. Its after block sets holy_world_killed and fires fallen_empires_awakening.1 at that fallen empire, which awakens (every player gets fallen_empires_awakening.2 "Sleepers Awake" and 5 days later planet_destruction.611 declares the "... Holy World War" with a subjugation war goal, events/fallen_empire_awakening_events.txt:138-144). Continues in the fallen-empire awakening stories.

## 条件与文明差异 Conditions and variants

## 吞噬[Target.GetName] / Consume [Target.GetName]

### 如何开始 How it starts

岩石蜂群（Terravore）帝国执行决定“吞噬世界”(decision_lithoid_swarm_consume_world)（`02_special_decisions.txt:1763`），对本国一颗行星开始情境。目标行星不再属于本国时情境中止。/ A Terravore lithoid empire executes the Consume World decision on one of its planets; the situation aborts if the planet leaves the empire.

### 剧情脉络 Story outline

1. **吞噬世界**：进度每月按 terravore_progress 增长，总需 1000，只有一个阶段；路线：**吞噬**（默认）/ **克制**（花费 1000 团结度并终止）。每月 colony.190 添加地块阻挡物并给予奖励。/ Progress grows to 1000; approach Devour (default) or Restraint (cost 1000 unity, aborts). Monthly colony.190 adds blockers and rewards.
2. **进度满 → colony.185 世界被吞噬**：行星被毁；若行星曾属于或联系着一个堕落帝国，5 天后 **planet_destruction.610**（被激怒的堕落帝国）→ 视条件触发 **fallen_empires_awakening.11 「某堕落帝国的终结」**（被同化）、**fallen_empires_awakening.2 「沉睡者觉醒」**，以及 **bio.3400 「团结」**。/ On completion colony.185 destroys the planet; 5 days later planet_destruction.610 (an outraged Fallen Empire) can lead to fallen_empires_awakening.11, fallen_empires_awakening.2 and bio.3400.

### 分支与结局 Branches and outcomes

吞噬 / 克制 互斥；610 之后的堕落帝国反应按条件分支。/ Devour and Restraint are exclusive; the Fallen Empire reaction depends on conditions.

### 条件与文明差异 Conditions and variants

只对岩石蜂群起源。/ Terravore lithoid empires only.

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-13（c7b-society）
- 来源 Sources：`common/situations/02_strategic_situations.txt:833-900` · `common/decisions/02_special_decisions.txt:1763` · `events/colony_events_3.txt (colony.185 / colony.190)`
- 已核对 Checked：情境定义、决定、colony.185/190、610 及后续事件的触发。/ Situation, decision and the triggers of 185/190/610 and follow-ups.
- 审阅改动 Changes：结构与草稿一致。/ Matches the draft.
- 不确定 Uncertain：610 之后的堕落帝国分支条件只按调用图读取。 / The Fallen Empire branches after 610 were read from the call graph.

## 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/planet_destruction_events.txt:1635-1873; common/on_actions/01_planet_destruction.txt:20,41,126,149,198; events/toxoids_events.txt:380-413; events/colony_events_1.txt:4598; events/fallen_empire_awakening_events.txt:143
- 已核对入口、触发、选项与结果。
  Checked the entry, trigger, options and outcomes.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)
- 2026-10-13 r3-inherit：事件继承修复（base = 其他事件）后复查：对照游戏文件核对了现在可见的继承标题、选项与分支，结构无需改动。
  2026-10-13 r3-inherit: re-checked after the event-inheritance fix (base = other event): the inherited titles, options and branches now visible in the tree were compared with the game files; no structural change needed.
- 2026-12-09 并入「吞噬[Target.GetName]」（原 `situation-situation-terravore-consume-planet`）。
  2026-12-09 merged in "Consume [Target.GetName]" (formerly `situation-situation-terravore-consume-planet`).
