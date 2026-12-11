# 科学家失踪 / Missing Scientist
- 分类 Category：文明纪事 Society (C7) · 观察站（前FTL观察）事件 pre-FTL observation event

## 如何开始 How it starts

本故事与“该星球陷入核战争”（并入的 observation.1400）是同一个观察池里的两个结果，观察池即全部入口：
This story and "The Planet Descends Into Nuclear War" (merged in, observation.1400) are two outcomes of the same observation pool, which is the only entry to both:

- **科学家失踪（本故事，权重 50）**：根事件条件：前FTL文明处于前工业时代；观察站在首都上并处于“被动观察”任务；观察站主人是非AI、非格式塔且未进行过本事件链；每个国家一次（observation_100_fired）。
- **Missing Scientist (this story, weight 50)**: root conditions: the pre-FTL country is pre-industrial; our outpost on its capital runs the passive-observation mission; the outpost owner is non-AI, non-gestalt and has not had this chain; once per pre-FTL country (observation_100_fired).
- **该星球陷入核战争（并入，权重 5）**：根事件条件：前FTL文明处于原子或早期太空时代；本方有观察站，或全球 50 年内没有核战争标志；首都不是人造天体；每国一次。
- **The planet descends into nuclear war (merged in, weight 5)**: root conditions: the pre-FTL country is in the atomic or early space age; we have an outpost on the capital, or no nuclear-war flag exists globally; the capital is not artificial; once per country.

观察池（共用入口）：前FTL文明的“科技进度”情境事件 preftl.50 每次检查时（该情境 1800 天内没有观察事件、也没有正在进行的观察事件链），触发 on_monthly_pulse_pre_ftl_observation 随机池（`00_on_actions.txt:140–200`，池内总权重 2860）；“破碎枷锁”起源观察自己的原文明时改用较小的池（`:205–220`，总权重 830）。进入各事件前，各事件自身的隐藏根事件还要检验条件（观察站任务、时代、AI/格式塔等）。
Shared pool: each time the pre-FTL country's tech-progress situation runs preftl.50 (no observation event in the last 1800 days and none ongoing), the on_monthly_pulse_pre_ftl_observation pool fires (00_on_actions.txt:140–200, total weight 2860; Broken Shackles empires watching their old civilisation use a smaller pool, :205–220, total 830). Each hidden root event then checks its own conditions (outpost mission, era, AI / gestalt).

## 剧情脉络 Story outline

本故事（科学家失踪）：
Missing Scientist:

1. **失踪的科学家（101）**：我方一名科学家在观察站失踪；创建流放领袖，观察站被锁定。唯一选项后随机：25% **102 科学家被发现死亡**（10–15 天后，结束，获得 360 天“失踪科学家”修正）；75% **103**（900–2700 天后）。
1. **A scientist vanishes (101)**: a scientist of ours vanishes from the outpost; an exiled leader is created and the outpost is locked. After the single option, 25% **102, found dead** (10–15 days later; ends, with a 360-day "missing scientist" modifier); 75% **103** (900–2700 days later).
2. **103 前FTL世界传来怪异报告**：选项使该文明跃入工业时代并削减不干涉决议（并启用“邪教被报告”标志）→ 900–2700 天 → **104 来电**（对话型事件）→ 900–2700 天 → **105 流氓科学家巩固权力**（机器时代，觉醒度90）。
2. **103 strange reports from the pre-FTL world**: the option advances the civilisation to the industrial age and cuts the non-interference resolution (and enables the "cult reported" flag) -> 900–2700 days -> **104 incoming call** (dialogue) -> 900–2700 days -> **105 the rogue scientist consolidates power** (machine age, awakening 90).
3. **105**：A 启用特殊项目“带回失踪科学家”（需 2 艘运输舰，限时 1080 天）；B 放弃。项目成功 → **106 成功提取**；失败 → **112 导弹袭击观察站**（拆除观察站，并推动文明进入太空时代）。
3. **105**: A enables the special project "Bring back the missing scientist" (needs 2 transports, 1080 days); B gives up. Success -> **106 successful extraction**; failure -> **112 missile strike on the outpost** (outpost destroyed; the civilisation moves into the space age).
4. **106** 之后 900–2700 天，三选一（各 33%）：**3205 迫在眉睫的末日**（内战；对方变为狂热灵性；A 立刻破局 / B 100 天后 **107 宗教冲突** → 360–720 天后三种**核战争**之一）；**108 局势平息**（倒退到蒸汽或文艺复兴时代，50/50）；**109 导弹袭击观察站**（文明继续发展，进入太空时代，观察站拆除）→ 20–30 天后 **110 来电**（对话）→ C 选项 20–30 天后 **111**（开启 preftl.1099）。
4. **106**, then 900–2700 days later one of three (33% each): **3205 imminent doom** (civil war; the other side becomes fanatic spiritualist; A breaks it at once, B leads after 100 days to **107 religious conflict** -> after 360–720 days one of three **nuclear wars**); **108 the situation calms** (regresses to the steam or renaissance age, 50/50); or **109 missile strike on the outpost** (the civilisation keeps developing into the space age and the outpost is destroyed) -> 20–30 days later **110 incoming call** (dialogue) -> option C, 20–30 days later **111** (opens preftl.1099).

核战争线（并入，同一池的另一结果）：隐藏根 1400：
Nuclear war line (merged in, another outcome of the same pool): hidden root 1400:

- **没有观察站**：全球设置核战争标志 50 年；隐藏随机 500（无事，和平主义者 ×2）：5 / 5 / 200 → 1401 / 1403 / 1405（对方自行核战；1405 另可使其退回石器时代）。
- **Without an outpost**: a global nuclear-war flag is set for 50 years; a hidden random 500 (nothing happens; pacifists x2): 5 / 5 / 200 -> 1401 / 1403 / 1405 (the other side fights its own nuclear war; 1405 may also send it back to the stone age).
- **有观察站**：观察站主人收到 **3215 核升级**：A 秘密渗透并缓和（违反不干涉）；B 无需继续间谍 → 50:50:200 抽取 **1402 / 1404 / 1406 陷入核战争**（非军国者前两项 ×0.5）。
- **With an outpost**: the owner receives **3215 nuclear escalation**: A secretly infiltrates and de-escalates (breaking non-interference); B needs no more spying -> a 50:50:200 draw of **1402 / 1404 / 1406, nuclear war** (for non-militarist empires the first two are x0.5).

## 分支与结局 Branches and outcomes

- 本故事：106 之后的三个结果互斥（各 33%；终结机械主义起源时 3205 为 0；3205 的核战争三选一各约 33%，非军国使其 ×0.5）。项目失败 → 112。
- This story: the three outcomes after 106 are exclusive (33% each; 3205 is 0 for Mechanists; the three nuclear-war variants of 3205 are about 33% each, x0.5 for non-militarist). Project failure -> 112.
- 核战争线：1402 / 1404 / 1406 是同一核战争的三种强度/文本变体（约 1:1:4）。3215.A 阻止核战争。
- Nuclear war line: 1402 / 1404 / 1406 are three strength/text variants of the same war (about 1:1:4); 3215.A prevents the war.

## 条件与文明差异 Conditions and variants

- 103–111 文本随观察站主人（普通/蜂巢/机械）与前FTL文明类型变化；105 项目需要两艘运输舰。
- 103–111: texts vary with the outpost owner (standard / hive / mechanist) and the pre-FTL type; the 105 project needs two transports.
- 核战争线的正文同样分普通/蜂巢观察者与前FTL类型。
- The nuclear-war text likewise varies by observer type (standard / hive) and pre-FTL type.

## 审阅记录 Review notes

- 审阅 Reviewed：2026-10-13（c7b-society）
- 本故事来源 Sources：`events/observation_events.txt:579-1383` · `events/observation_events.txt:999-1069` · `common/special_projects/00_projects_1.txt:736-760` · `common/on_actions/00_on_actions.txt:140-200`
- 核战争线来源 Sources：`events/observation_events.txt:3644-4105` · `common/on_actions/00_on_actions.txt:140-200`
- 已核对 Checked：根事件 observation.100，101–112、3205 全部脚本，项目 EXTRACT_MISSING_SCIENTIST，观察池权重；核战争线的根 1400、1401、3215、1402。/ Root observation.100, all scripts 101–112 and 3205, the project and pool weights; for the nuclear-war line the root 1400, 1401, 3215, 1402.
- 审阅改动 Changes：隐藏根 100 折叠进入口；补充了各延时、随机权重和项目条件。结构与编译草稿一致，无需桥接。/ The hidden root is folded into the entry; delays, weights and project conditions documented. The compiled structure matched the source; no bridges needed.
- 2026-12-10 并入「该星球陷入核战争」（原 `event-observation-1400`）。
  2026-12-10 merged in "The Planet Descends Into Nuclear War" (formerly `event-observation-1400`).
