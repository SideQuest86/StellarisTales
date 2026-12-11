# 微型宇宙 / The Microverse

- 分类 Category：星界裂隙 Astral rifts (C4) · DLC：星界位面 Astral Planes

## 如何开始 How it starts

两种来源：一是从探索帝国的裂隙池随机抽取（权重 0.5；帝国已发现“不稳定星界细缝”后为 0，`00_astral_rifts.txt:139–152`）；二是在“不稳定星界细缝”篇中选择“把它炸开”，事件 astral_planes.6008 用 `split_astral_scar = { ID = microverse }` 把细缝直接撕成本裂隙（`astral_planes_events.txt:4127–4135`）。每阶段结束掷 1–10 的骰子，加技能与线索、减难度，≥14 进入下一章；第一章 1200 难度为 0。

Two sources: a random draw from the explorer's pool (weight 0.5, or 0 once the empire has found an Astral Scar Instability, `00_astral_rifts.txt:139–152`), or choosing “Blow it open.” in the Astral Scar Instability story, where astral_planes.6008 uses `split_astral_scar = { ID = microverse }` to turn the scar into this rift (`astral_planes_events.txt:4127–4135`). Each phase ends with a d10 plus skill and clues minus difficulty; 14+ opens the next chapter. Chapter 1200 has difficulty 0.

## 剧情脉络 Story outline

1. 加速度（1200）：探球被巨大引力拽入一个由密集星系团构成的小宇宙；暗物质含量很高且仍在增加（获得 100 暗物质）。
2. 皱缩空间（1205）：这个宇宙正在收缩，终将坍缩；数据凭空消失，盆栽植物缩回种子——时间在倒流。
3. 时间泄露（1210）：船员开始遗忘，船外行星化为尘埃、星系反向凝结。与船外舰队同步（→ 1215 紧急情况）或花 10 星界丝缕重极化船体（→ 1220 反向诞生，难度 6）。
4. 反向诞生（1220）：船体隔绝了时间效应。靠近最近的恒星（→ 1225 星尘 → 1235）或从宇宙边缘观测（→ 1230，难度 6）。

1. Acceleration (1200): immense gravity drags the Sphere into a tiny universe made of a dense star cluster; dark matter is abundant and still increasing (100 dark matter).
2. Shrinking Space (1205): this universe is contracting toward collapse; data vanishes and a potted plant turns back into a seed — time runs backwards.
3. Temporal Leak (1210): the crew starts to forget; outside, planets disperse and systems condense in reverse. Synchronise with the fleet outside (→ 1215 Emergency) or spend 10 astral threads to repolarise the hull (→ 1220 Unbirthing, difficulty 6).
4. Unbirthing (1220): the hull is isolated from the time effects. Approach the nearest star (→ 1225 Stardust → 1235) or observe from the edge of the universe (→ 1230, difficulty 6).

## 分支与结局 Branches and outcomes

- 1215 紧急情况：保住数据但船员“返老”，紧急撤离；大量物理研究，科学家年龄 −5。
- 1230 始之终末（宇宙边缘）：目睹万物汇向一点；物理研究与星界丝缕。
- 1235 始之终末（新星诞生）：记录恒星由终至始的全过程；10 年“新星诞生”修正。
- 三者都结束探索。

- 1215 Emergency: the data is saved but the crew de-ages and retreats; major physics research, the scientist becomes 5 years younger.
- 1230 End of the Beginning (the edge): everything converges to a point; physics research and astral threads.
- 1235 End of the Beginning (a star): the star's life is recorded from end to beginning; 10 years of “A Star is Born”.
- All three end the exploration.

## 条件与文明差异 Conditions and variants

- 1210、1225 有格式塔版本文字；没有条件选项。另见“不稳定星界细缝”篇（本裂隙的另一种来源）。

- 1210 and 1225 have gestalt texts; no conditional options. See also the Astral Scar Instability story (the other source of this rift).

## 不稳定星界细缝 / Astral Scar Instability

### 如何开始 How it starts

科研船勘察一处星界细缝时，隐藏事件 astral_planes.6005 检查：帝国已掌握星界采集与裂隙探球科技、境内（游牧帝国除外）有星界细缝、尚未探索过“微型宇宙”裂隙、且以前没有发现过不稳定细缝。满足时 80% 概率给该星系加上不稳定修正并开启特殊项目“不稳定星界细缝”，20% 什么也不发生（`astral_planes_events.txt:4005–4052`）。项目需科研船与科学家，60 天，限时 1080 天。

When a science ship surveys an Astral Scar, hidden event astral_planes.6005 checks that the empire has Astral Harvesting and Rift Sphere, owns a scar within its borders (not required for nomads), has not explored the Microverse rift and has not found an instability before. If so, there is an 80% chance to mark the system unstable and open the special project “Astral Scar Instability”; 20% nothing happens (`astral_planes_events.txt:4005–4052`). The project needs a science ship with a scientist, takes 60 days and expires after 1080 days.

### 剧情脉络 Story outline

1. 项目完成 → 缝补时空（6006）：细缝极不稳定，可能继续产生引力奇点。可以用喷涌的星界丝缕把它“缝死”，或投放大量弹药把它炸开、以便探索另一侧。
2. 项目超时 → 星界坍缩（6009）：细缝自行向内坍缩消失。

1. Project completed → A Stitch in Time (and Space) (6006): the scar is dangerously unstable. Stitch it shut with the escaping astral threads, or blow it open with heavy ordnance to explore the other side.
2. Project expired → Astral Collapse (6009): the scar collapses inward on its own.

### 分支与结局 Branches and outcomes

- 把它缝死 → 6007 宇宙之戕：细缝封闭并移除，获得大量星界丝缕与物理研究。
- 把它炸开 → 6008（标题同为“宇宙之戕”）：细缝被撕成一道可探索的裂隙——即“微型宇宙”裂隙（`split_astral_scar = { ID = microverse }`），其后的探索见“微型宇宙”篇。
- 6009 星界坍缩：细缝消失，获得少量星界丝缕。

- Stitch it shut → 6007 Cosmic Wound: the scar is sealed and removed; a large astral thread reward and physics research.
- Blow it open → 6008 (also titled “Cosmic Wound”): the scar is torn into an explorable rift — the Microverse rift (`split_astral_scar = { ID = microverse }`); its exploration continues in “The Microverse”.
- 6009 Astral Collapse: the scar disappears with a small astral thread reward.

### 条件与文明差异 Conditions and variants

- 没有文明视角差异。注意：发现这种不稳定后，“微型宇宙”在随机裂隙池中的权重变为 0，只能通过 6008 获得。

- No empire-identity variants. Note: once this instability has been found, the Microverse's weight in the random rift pool becomes 0; it can then only be opened through 6008.

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（全篇 whole story）
- 来源 Sources：`events/astral_planes_events.txt:4005–4165`（6005–6009）；`common/special_projects/02_projects_astral_planes.txt:25–51`；`common/on_actions/00_on_actions.txt:1167`（on_survey_planet）
- 已核对：on_survey_planet 触发、6005 的条件与 80/20 随机、项目时长与时限、6006 两个选项、6007/6008/6009 的效果，以及微型宇宙裂隙定义中的权重修正（`00_astral_rifts.txt:139–152`）。
- 修正：编译图只显示项目分支；`spawn_astral_rift`/`split_astral_scar` 的定向生成没有进入调用图，已补 6008 → “微型宇宙”裂隙的跨故事链接，并标注项目成功/超时互斥。

- Checked: the on_survey_planet trigger, the conditions and 80/20 roll of 6005, project duration and limit, both options of 6006, the effects of 6007/6008/6009, and the weight modifier in the Microverse rift definition (`00_astral_rifts.txt:139–152`).
- Correction: the compiled graph showed only the project branches; the directed spawn (`spawn_astral_rift`/`split_astral_scar`) is not in the call graph, so a cross-story link 6008 → the Microverse rift was added, and project success/expiry were marked exclusive.

## 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（全篇 whole story）
- 来源 Sources：`common/astral_rifts/00_astral_rifts.txt:139`；`events/astral_rifts_1_events.txt:629–868`（1200–1235）；`events/astral_planes_events.txt:4118–4136`（astral_planes.6008）
- 已核对：裂隙定义及权重修正、astral_planes.6008 的定向生成、1200–1235 全部事件。没有失败分支；编译结构正确。
- 结构说明：本篇定义为故事族（成员为裂隙卡），使“不稳定星界细缝”篇中 6008 → 本裂隙的审阅链接显示为跨故事链接，而不是把本篇并入那一篇。

- Checked: rift definition and weight modifiers, the directed spawn in astral_planes.6008, every event 1200–1235. No failure branch; the compiled structure was correct.
- Structure: this story is defined as a family (member: the rift card) so the reviewed link 6008 → this rift in the Astral Scar Instability story is a cross-story link rather than merging this story into that one.
- 2026-12-10 并入「不稳定星界细缝」（原 `event-astral-planes-6005`）。
  2026-12-10 merged in "Astral Scar Instability" (formerly `event-astral-planes-6005`).
