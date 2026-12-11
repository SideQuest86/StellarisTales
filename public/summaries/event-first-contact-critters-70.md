# 未知舰船 / Unknown Vessels
- 分类 Category：文明纪事 Society (C7) · 首次接触阶段链 first-contact stage chain（caravaneers_stage_1/2）

## 如何开始 How it starts

与商队（caravaneer_fleet / caravaneer_home）首次相遇，启动 caravaneers_stage_1（难度3）；同时按是哪一支商队安排 cara.1020 / 2020 / 3020 在 720（+0–360）天后触发。 / Meeting a caravaneer fleet or home starts caravaneers_stage_1 (difficulty 3); depending on the fleet, cara.1020 / 2020 / 3020 is also scheduled 720 (+0–360) days later.

本篇合并了七种首次接触对象各自的阶段链（商队、中立势力、游牧民、飞地、提亚奇、休眠掠夺者、海盗）。它们是同一套首次接触系统下的并列入口：每次只启动遇到的那一类对象的链，各链线性推进，结尾都调用 finish_first_contact_effect；下文各节按入口分开，不是同一条链的前后段。

This guide merges the first-contact stage chains of seven kinds of contact (caravaneers, neutral faction, nomads, enclaves, Tiyanki, dormant marauders, pirates). They are parallel entry points of one first-contact system, not successive parts of one chain: meeting each kind starts only its own chain, each linear chain ends with finish_first_contact_effect, and the sections below are grouped by entry.

## 剧情脉络 Story outline

1. **不明舰船（70）：看似远征队，反复广播；游牧与非游牧选项不同。→ 第二阶段（难度5）。 / Unknown Vessels.**
2. **商队（75）：解码出的信息竟是商业广告；若该国为商队母星则选项为“明白了”。 / The Caravaneers.**

## 分支与结局 Branches and outcomes

线性，无分叉。结尾选项调用 finish_first_contact_effect（建立通讯/结束首次接触）。 阶段检定失败时：每次失败有 1/20 的概率触发该阶段指定的随机事件池（同一站点 125 天内最多一次）。 / Linear. The ending options call finish_first_contact_effect (first contact ends). When a stage roll fails there is a 1-in-20 chance to draw from the stage’s random-event pool (at most once per 125 days per site). (pool: early_fc_random_events / late_fc_random_events)

## 条件与文明差异 Conditions and variants

70、75 的描述与选项随本方是否游牧、是否敌对而变。 / Text and options of 70 and 75 vary with nomadic status and attitude.

## 中立舰队的未知舰船 / Unknown Vessels (neutral faction)

### 如何开始 How it starts

与中立势力（neutral_faction）首次相遇，启动 neutrals_stage_1（难度2）。 / Meeting a neutral faction starts neutrals_stage_1 (difficulty 2).

### 剧情脉络 Story outline

1. **不明舰船（100）：不具攻击性的陌生舰队；→ 第二阶段（难度4）。 / Unknown Vessels.**
2. **中立舰队（105）：对方无视大部分外交示好，表明自己是超然于银河文明的中立实体；结束首次接触。 / Neutral Fleet.**

### 分支与结局 Branches and outcomes

线性，无分叉。结尾选项调用 finish_first_contact_effect（建立通讯/结束首次接触）。 阶段检定失败时：每次失败有 1/20 的概率触发该阶段指定的随机事件池（同一站点 125 天内最多一次）。 / Linear. The ending options call finish_first_contact_effect (first contact ends). When a stage roll fails there is a 1-in-20 chance to draw from the stage’s random-event pool (at most once per 125 days per site). (pool: enigmatic_fc_random_events)

### 条件与文明差异 Conditions and variants

无文明差异。 / No variants.

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-13（c7b-society）
- 来源 Sources：`events/first_contact_NPC_country_types_events.txt:1252-1307` · `common/first_contact/01_first_contact_space_fauna_and_NPCs.txt:291-329`
- 已核对 Checked：100、105与两个阶段定义。/ Both events and stage definitions.
- 审阅改动 Changes：并 105 入本篇。/ 105 merged into this story.

## 游牧民的未知舰船 / Unknown Vessels (nomads)

### 如何开始 How it starts

与游牧民（nomad）国家首次相遇，启动 nomad_stage_1（难度3）。 / Meeting a nomad country starts nomad_stage_1 (difficulty 3).

### 剧情脉络 Story outline

1. **不明舰船（90）：看似远征队，不具敌意；→ 第二阶段（难度7）。 / Unknown Vessels.**
2. **游牧民（95）：译出对方的欢迎讯息；结束首次接触。 / The Nomads.**

### 分支与结局 Branches and outcomes

线性，无分叉。结尾选项调用 finish_first_contact_effect（建立通讯/结束首次接触）。 阶段检定失败时：每次失败有 1/20 的概率触发该阶段指定的随机事件池（同一站点 125 天内最多一次）。 / Linear. The ending options call finish_first_contact_effect (first contact ends). When a stage roll fails there is a 1-in-20 chance to draw from the stage’s random-event pool (at most once per 125 days per site). (pool: early_fc_random_events / late_fc_random_events)

### 条件与文明差异 Conditions and variants

无文明差异。 / No variants.

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-13（c7b-society）
- 来源 Sources：`events/first_contact_NPC_country_types_events.txt:1164-1251` · `common/first_contact/01_first_contact_space_fauna_and_NPCs.txt:415-452`
- 已核对 Checked：90、95与两个阶段定义。/ Both events and stage definitions.
- 审阅改动 Changes：并 95 入本篇。/ 95 merged into this story.

## 有规律的信号 / Structured Signals

### 如何开始 How it starts

与飞地（enclave / mindwarden_enclave / enclave_mercenary）类国家首次相遇，setup_first_contact_path 开始 enclave_stage_1；同时安排 leviathans.97 在 720（+0–360）天后作为兜底（`first_contact_effects.txt:70–85`）。/ Meeting an enclave-type country starts enclave_stage_1 and schedules leviathans.97 in 720 (+0–360) days as a fallback.

### 剧情脉络 Story outline

1. **结构化信号（1）**：信号聚集在一个空间站（或一艘大船，视是否冠军），第一阶段（难度3）。/ Structured signals around one station; stage 1 (difficulty 3).
2. **通讯建立（5）**：第二阶段（难度5）后，与独立空间站通讯；选项随 civic（狂热净化者/吞噬蜂群/终结者）变化。/ Communications established with the independent station.

### 分支与结局 Branches and outcomes

线性，无分叉。结尾选项调用 finish_first_contact_effect（建立通讯/结束首次接触）。 / Linear. The ending options call finish_first_contact_effect (first contact ends).

### 条件与文明差异 Conditions and variants

5 的选项文字随 civic 变化。/ 5’s option text depends on civic.

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-13（c7b-society）
- 来源 Sources：`events/first_contact_NPC_country_types_events.txt:14–114` · `common/first_contact/01_first_contact_space_fauna_and_NPCs.txt:4–42` · `common/scripted_effects/first_contact_effects.txt:9–160`
- 已核对 Checked：飞地首次接触事件 1、5，阶段定义，set_first_contact_starting_stage 中的飞地分支。/ Events 1 and 5, both stages, the enclave branch of the starting-stage effect.
- 审阅改动 Changes：把 5 并入 1（原 event-first-contact-critters-5 不再单列）。/ 5 merged into 1.

## 怪异热源 / Weird Heat Blobs

### 如何开始 How it starts

与提亚奇（tiyanki / tiyanki_garrison）类国家首次相遇时，setup_first_contact_path 启动 tiyanki_stage_1（难度3）。/ Meeting a Tiyanki-type country starts tiyanki_stage_1 (difficulty 3).

### 剧情脉络 Story outline

1. **怪异热源（10）**：远程扫描发现巨大“热团”，值得调查；唯一选项 A 设为第二阶段 tiyanki_stage_2（难度3，第134行）。/ Weird heat blobs; the only option sets stage 2 (line 134).
2. **提亚奇（15）**：第二阶段的阶段事件（`01_first_contact_space_fauna_and_NPCs.txt:77`）。正文随本方类型有格式塔、唯灵、其余三版，“原始呼唤”起源追加一段。/ Stage 2's event; gestalt, spiritualist and default texts, plus an extra Primal Calling passage.
3. 之后（after）：`finish_first_contact_effect` 结束首次接触，并隐藏触发 `grand_archive.200`（原始呼唤起源在此接入）。/ First contact ends and the hidden `grand_archive.200` fires (where the Primal Calling origin hooks in).

### 分支与结局 Branches and outcomes

线性两阶段；15 的选项按本方类型互斥出现（唯灵 / 唯物或无机械探索协议的格式塔 / 机械探索协议 / 其余），全部给予“太空鲸武器”科技选项或进度，并都结束首次接触。/ Two linear stages; 15's options are exclusive by empire type and all grant the space-whale weapon tech option or progress, then end first contact.

### 条件与文明差异 Conditions and variants

唯灵进度 0.2/0.6，其余 0.1/0.3（视是否已有该科技选项）；“其余”一组中排外、军国或杀戮帝国另增猎杀数，`is_homicidal` 改变措辞。/ Spiritualists get 0.2/0.6 progress, others 0.1/0.3; in the default group xenophobes, militarists and homicidal empires also raise the hunted-fauna count.

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-13（c7b-society 第一阶段；r2-society 第二阶段；协调合并 coordinator merge）
- 来源 Sources：`events/first_contact_NPC_country_types_events.txt:114–338` · `common/first_contact/01_first_contact_space_fauna_and_NPCs.txt:45–83` · `common/scripted_effects/first_contact_effects.txt:89–656`
- 已核对 Checked：事件 10 与 15、两个阶段定义、15 的四类选项、共享的 finish_first_contact_effect。/ Events 10 and 15, both stage definitions, 15's option groups, the shared finish effect.
- 更正 Corrections：编译器从共享的 finish_first_contact_effect 画出的九个外链（商队、掠夺者、纳玛里安、first_contact.11xx、galactic_features.387）不是本故事的后续，已移除。/ Nine external links drawn from the shared finish effect were suppressed.
- 合并 Merge（2026-10-13）：15 原为单独故事 event-first-contact-critters-15，现作为第二阶段并入；旧注释“15 属于原始呼唤篇”已过时（grand_archive.200 已作为共享节点处理）。/ 15 was a separate story and is now stage 2 here; the old note placing it in the Primal Calling story was stale.

## 野蛮迹象 / Signs of Barbarism

### 如何开始 How it starts

与休眠掠夺者（dormant_marauders）国家首次相遇，启动 marauders_stage_1（难度3）。 / Meeting a dormant-marauders country starts marauders_stage_1 (difficulty 3).

### 剧情脉络 Story outline

1. **野蛮的迹象（50）：大使怀疑对方是否具有智慧；→ 第二阶段（难度5）。 / Signs of Barbarism; stage 2 follows (difficulty 5).**
2. **被遇到的掠夺者（55）：译出语言，确认对方是游牧文明“掠夺者”，唯一选项为 marauder.1.a 的“尝试联系”并结束首次接触。 / The marauders identified; the option leads on to the marauder story.**

### 分支与结局 Branches and outcomes

线性，无分叉。结尾选项调用 finish_first_contact_effect（建立通讯/结束首次接触）。 阶段检定失败时：每次失败有 1/20 的概率触发该阶段指定的随机事件池（同一站点 125 天内最多一次）。 / Linear. The ending options call finish_first_contact_effect (first contact ends). When a stage roll fails there is a 1-in-20 chance to draw from the stage’s random-event pool (at most once per 125 days per site). (pool: early_fc_random_events (stage 1) / late_fc_random_events (stage 2))

### 条件与文明差异 Conditions and variants

无文明差异。 / No variants.

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-13（c7b-society）
- 来源 Sources：`events/first_contact_NPC_country_types_events.txt:743-839` · `common/first_contact/01_first_contact_space_fauna_and_NPCs.txt:209-247`
- 已核对 Checked：50、55与两个阶段定义。/ Both events and stage definitions.
- 审阅改动 Changes：并 55 入本篇。/ 55 merged into this story.

## 敌对舰船 / Hostile Vessels

### 如何开始 How it starts

与海盗（pirate）国家首次相遇，启动 pirates_stage_1（难度3）。 / Meeting a pirate country starts pirates_stage_1 (difficulty 3).

### 剧情脉络 Story outline

1. **敌对舰船（60）：过时但武装到牙齿的舰船；→ 第二阶段（难度5）。 / Hostile Vessels.**
2. **遇到海盗（65）：无法通讯，但可识别为海盗；唯一选项 pirate.5.a 并结束首次接触。 / Pirates identified; pirate.5.a.**

### 分支与结局 Branches and outcomes

线性，无分叉。结尾选项调用 finish_first_contact_effect（建立通讯/结束首次接触）。 阶段检定失败时：每次失败有 1/20 的概率触发该阶段指定的随机事件池（同一站点 125 天内最多一次）。 / Linear. The ending options call finish_first_contact_effect (first contact ends). When a stage roll fails there is a 1-in-20 chance to draw from the stage’s random-event pool (at most once per 125 days per site). (pool: early_fc_random_events / late_fc_random_events)

### 条件与文明差异 Conditions and variants

无文明差异。 / No variants.

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-13（c7b-society）
- 来源 Sources：`events/first_contact_NPC_country_types_events.txt:840-889` · `common/first_contact/01_first_contact_space_fauna_and_NPCs.txt:250-288`
- 已核对 Checked：60、65与两个阶段定义。/ Both events and stage definitions.
- 审阅改动 Changes：并 65 入本篇。/ 65 merged into this story.

## 审阅记录 Review notes

- 审阅 Reviewed：2026-10-13（c7b-society）
- 来源 Sources：`events/first_contact_NPC_country_types_events.txt:890-1069` · `common/first_contact/01_first_contact_space_fauna_and_NPCs.txt:332-370`
- 已核对 Checked：70、75与两个阶段定义。/ Both events and stage definitions.
- 审阅改动 Changes：并 75 入本篇。/ 75 merged into this story.
- 2026-12-09 并入「未知舰船」（原 `event-first-contact-critters-100`）。
  2026-12-09 merged in "Unknown Vessels" (formerly `event-first-contact-critters-100`).
- 2026-12-09 并入「未知舰船」（原 `event-first-contact-critters-90`）。
  2026-12-09 merged in "Unknown Vessels" (formerly `event-first-contact-critters-90`).
- 2026-12-09 并入「有规律的信号」（原 `event-first-contact-critters-1`）。
  2026-12-09 merged in "Structured Signals" (formerly `event-first-contact-critters-1`).
- 2026-12-09 并入「怪异热源」（原 `event-first-contact-critters-10`）。
  2026-12-09 merged in "Weird Heat Blobs" (formerly `event-first-contact-critters-10`).
- 2026-12-09 并入「野蛮迹象」（原 `event-first-contact-critters-50`）。
  2026-12-09 merged in "Signs of Barbarism" (formerly `event-first-contact-critters-50`).
- 2026-12-09 并入「敌对舰船」（原 `event-first-contact-critters-60`）。
  2026-12-09 merged in "Hostile Vessels" (formerly `event-first-contact-critters-60`).
