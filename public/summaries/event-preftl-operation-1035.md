# 彼处可有生命？ / Is There Life Out There?

- 分类 Category：文明纪事 Society (C7) · 间谍行动结局（前FTL）/ pre-FTL espionage operation finale

## 如何开始 How it starts

两种间谍行动，各自的最后一章触发一个终结事件 / Two espionage operations; the last chapter of each fires its finale:

- “散布虚假信息”（operation_spread_disinformation，`pre_ftl_operations.txt:158-299`）完成最后一章后触发本事件（1035）。  
  The "Spread Disinformation" operation (operation_spread_disinformation) against a pre-FTL country; completing its last chapter fires this event (1035).
- “提高觉醒度”（operation_increase_awareness，`pre_ftl_operations.txt:17-156`）完成最后一章后触发“准备现身”（1025，见下）。  
  The "Increase Awareness" operation (operation_increase_awareness) fires "Ready to Reveal" (1025, below).

两种行动共用的规则 / Rules both share: 每个行动有 3–4 章；前几章触发隐藏占位事件 preftl_operation.100，最后一章触发终结事件。章节检定失败时（pre_ftl_espionage_operation_on_roll_failed，`espionage_event_effects.txt:2840–2906`），有 10/400 的概率（无“外貌改造”科技时 ×1.5；同一行动 120 天内最多一次）从随机事件池抽取插曲（3000–3105）；插曲的选项改变行动的成功度变量 pre_ftl_operation_success（±1 / ±2）；终结事件按该变量选择结果档：>2 极佳，>0 良好，=0 标准，<0 糟糕（`first_contact_dlc_effects.txt:3093–3130`）。  
Each operation has 3–4 chapters; the early ones fire the hidden placeholder preftl_operation.100, the last one fires the finale. When a chapter roll fails there is a 10-in-400 chance (×1.5 without the appearance-modding tech; at most once per 120 days per operation) to draw an interlude (3000–3105); interlude options change the success variable pre_ftl_operation_success (±1 / ±2). The finale then picks an outcome tier: >2 great, >0 good, =0 standard, <0 poor.

## 剧情脉络 Story outline

- **外面有生命吗？（1035）**（掩盖外星生命的行动报告）→ 按成功度：**1037 虚假信息大获成功**（极佳）/ **1038 虚假信息扩散**（良好）/ **1036 虚假信息扩散**（标准）/ **1039 虚假信息的失望**（糟糕，对方反而更谈论外星人）。  
  Is There Life Out There? (1035), the report covering up alien life → by tier: 1037 (great), 1038 (good), 1036 (standard), 1039 (poor: the stories become more popular).
- **准备现身（1025，“提高觉醒度”的终结）** → 按成功度：**1027 外面有生命**（极佳/良好）、**1026 外面有生命吗？**（标准）、**1028 外面什么也没有**（糟糕）。1026 / 1028 之后进入 action.2 的首次接触窗口（觉醒度已满时的文本不同），随后 progress.4/5/6 记录对方文明接触。  
  Ready to Reveal (1025), the finale of "Increase Awareness" → by tier: 1027 (great/good), 1026 (standard), 1028 (poor). 1026 and 1028 lead to the first-contact window action.2 (the text differs when awareness is full), then progress.4/5/6 record contact with the other civilization.

## 分支与结局 Branches and outcomes

- 虚假信息链：四档互斥，1037（>2）、1038（>0）、1036（=0）、1039（<0）。 / Disinformation: four exclusive tiers, 1037 (>2), 1038 (>0), 1036 (=0), 1039 (<0).
- 觉醒度链：1027（>2 或 >0）、1026（=0）、1028（<0）。 / Awareness: 1027 (>2 or >0), 1026 (=0), 1028 (<0).

## 条件与文明差异 Conditions and variants

结局文本因观察者类型（普通/蜂巢/机械）、目标是否前工业时代而异；觉醒度链上，觉醒度已满时的首次接触文本不同。  
Text varies with the owner type (normal / hive / machine) and the target's era; on the awareness chain, the first-contact text differs when awareness is full.

## 审阅记录 Review notes

- 审阅 Reviewed：2026-10-13（c7b-society）
- 来源 Sources：`events/first_contact_dlc_operations_events.txt:768-1000` · `events/first_contact_dlc_operations_events.txt:998-1328` · `common/espionage_operation_types/pre_ftl_operations.txt:17-156` · `common/espionage_operation_types/pre_ftl_operations.txt:158-299` · `common/scripted_effects/espionage_event_effects.txt:2840-2906` · `common/scripted_effects/first_contact_dlc_effects.txt:3093-3130`
- 已核对 Checked：终结事件、行动类型、成功度判定与对应章节定义。/ Finale, operation type, success rule and chapter definitions.
- 审阅改动 Changes：原编译草稿结构正确；补充了行动背景、成功度规则与各档位。/ The compiled structure was correct; operation background, the success rule and tiers added.
- 2026-10-13 r3-inherit：事件继承修复（base = 其他事件）后复查：对照游戏文件核对了现在可见的继承标题、选项与分支，结构无需改动。  
  2026-10-13 r3-inherit: re-checked after the event-inheritance fix (base = other event): the inherited titles, options and branches now visible in the tree were compared with the game files; no structural change needed.
- 2026-12-10 并入「准备现身」（原 `event-preftl-operation-1025`）。  
  2026-12-10 merged in "Ready to Reveal" (formerly `event-preftl-operation-1025`).
