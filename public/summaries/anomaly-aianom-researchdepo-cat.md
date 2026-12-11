# 地表读数 / Surface Pings

- 分类 Category：深空异闻 Exploration

## 如何开始 How it starts

同一标题下有两个 AI 向的异常类别，共用一个触发条件，只是等级不同：
Two AI-oriented anomaly categories share this title and the same trigger, at different levels:

- 采矿站版 Mining-station version：AIANOM_MININGDEPO_CAT“地表读数”（1级）：权重1（所在星球已有采矿站矿藏时）加2（不可殖民且既无采矿站也无研究站矿藏时）。
  AIANOM_MININGDEPO_CAT "Surface Pings" (level 1): weight 1 (if the planet already has a mining-station deposit) plus 2 (if it is not colonisable and has neither a mining- nor a research-station deposit).
- 研究站版 Research-station version：AIANOM_RESEARCHDEPO_CAT“地表读数”（2级）：权重1（所在星球已有研究站矿藏时）加2（不可殖民且既无采矿站也无研究站矿藏时）。
  AIANOM_RESEARCHDEPO_CAT "Surface Pings" (level 2): weight 1 (if the planet already has a research-station deposit) plus 2 (if it is not colonisable and has neither a mining- nor a research-station deposit).

## 剧情脉络 Story outline

采矿站版（1级）：两个结果各占50%：aianom.6“矿藏”（隐藏效果按 6:3:1 给 d_minerals_2/3/4）、aianom.7“能源储备”（按 6:3:1 给 d_energy_2/3/4）。
Mining version (level 1): two results, 50% each: aianom.6 "Mineral Deposit" (a hidden 6:3:1 roll for d_minerals_2/3/4) and aianom.7 "Energy Deposit" (6:3:1 for d_energy_2/3/4).

研究站版（2级）：三个结果各占约1/3：aianom.8“物理学研究储备”、aianom.9“社会学研究储备”、aianom.10“工程学研究储备”。每个事件在隐藏效果里按 6:3:1 随机给星球添加二级、三级或四级对应研究矿藏（物理 d_physics_2-4，社会 d_society_2-4，工程 d_engineering_2-4）。
Research version (level 2): three results of about 1/3 each: aianom.8 "Physics Research Deposit", aianom.9 "Society Research Deposit", aianom.10 "Engineering Research Deposit". Each event rolls 6:3:1 in a hidden effect to add a tier 2, 3 or 4 research deposit of that kind (d_physics_2-4, d_society_2-4, d_engineering_2-4).

## 分支与结局 Branches and outcomes

每个类别内部的结果互斥；采矿站版两个，研究站版三个。矿藏档位在事件内部随机。
Within each category the results are exclusive: two for the mining version, three for the research version. The deposit tier is rolled inside the event.

## 条件与文明差异 Conditions and variants

无文明差异。两个版本只差在矿藏类型与等级。
No empire differences. The two versions differ only in deposit type and level.

## 审阅记录 Review notes

- 审阅 Reviewed：2026-10-13（已审阅 reviewed）
- 来源 Sources：common/anomalies/99_anomaly_categories_ai.txt:40 (采矿站版 mining); events/anomaly_events_AI.txt:302 (aianom.6); events/anomaly_events_AI.txt:327 (aianom.7); common/anomalies/99_anomaly_categories_ai.txt:74 (研究站版 research); events/anomaly_events_AI.txt:351 (aianom.8); events/anomaly_events_AI.txt:376 (aianom.9); events/anomaly_events_AI.txt:401 (aianom.10)
- 已核对异常定义与全部结果事件；编译树正确，无需改动。奖励等级的随机抽取发生在隐藏效果中，不是文档。
  Checked the anomaly definitions and every outcome event; the compiled tree is correct, no change needed. The reward-tier roll happens in a hidden effect, not in a doc.
- 2026-12-09 并入「地表读数」（原 `anomaly-aianom-miningdepo-cat`）。
  2026-12-09 merged in "Surface Pings" (formerly `anomaly-aianom-miningdepo-cat`).
