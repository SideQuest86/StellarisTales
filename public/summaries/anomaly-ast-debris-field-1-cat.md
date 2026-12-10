# 残骸场 / Debris Field

- 分类 Category：深空异闻 Exploration (C3)

## 如何开始 How it starts

- 小行星上的3级异常，每帝国最多一次（max_once），权重3；需要太阳系人类痕迹（com_sol/nuked_sol/lost_colony_sol星旗或早期太空时代人类国家）且所有者没有找到先驱者/旅行者旗标。  
  Level-3 anomaly on asteroids, once per empire (max_once), weight 3; needs a human-Sol trace (com_sol / nuked_sol / lost_colony_sol star flag or an early-space-age human country) and an owner without found_pioneer / found_voyager.

## 剧情脉络 Story outline

- 四个结局：95“对别人很重要”（非人类帝国，+10）、100“追上先驱者”（人类帝国，+10）、105“老式音乐”（非人类，+10）、3040“海盗流亡者”（基础1；story7旗标与“人民冠军”统治者时+10）。  
  Four outcomes: 95 (non-human empires, +10), 100 Catching up with a Pioneer (human empires, +10), 105 Old-Timey Tunes (non-human, +10), 3040 Pirate Exiles (base 1; +10 with the story7 flag and a Champion of the People ruler).
- 95选项b、105选项b→“太阳坐标”事件链（find_sol_chain）。3040为研究型，四种处置选项。  
  95 option b and 105 option b lead into the Solar Coordinates chain (find_sol_chain). 3040 is research-type with four ways of handling the exiles.

## 分支与结局 Branches and outcomes

- 结局互斥；95/100/105根据人类与否划分。  
  Outcomes are exclusive; 95/100/105 split by whether the empire is human.

## 条件与文明差异 Conditions and variants

- 人类帝国得到旅行者/先驱者类事件，非人类得到“太阳坐标”线索。  
  Human empires get the Pioneer/Voyager variants, others the Solar Coordinates clue.

## 地球大陆 / Terra Firma

### 如何开始 How it starts

事件链“太阳坐标”由异常 AST_DEBRIS_FIELD_1_CAT（“残骸场”，另一故事 anomaly-ast-debris-field-1-cat）的 anomaly.95“对别人很重要”选项b或 anomaly.105“老式曲调”选项b开启：在“联邦人类”NPC 系统（com_sol）、核毁灭的太阳系（nuked_sol）或早期太空时代人类所在的太阳系中随机选一个为 sol_target，并设置国家标志 sol_search、创建兴趣点。

The event chain "Solar Coordinates" is started by option b of anomaly.95 "Important to Someone Else" or of anomaly.105 "Old-Timey Tunes" from the anomaly AST_DEBRIS_FIELD_1_CAT ("Debris Field", another story, anomaly-ast-debris-field-1-cat): it picks as sol_target the Commonwealth-of-Man NPC system (com_sol), the nuked Sol (nuked_sol) or the Sol of early-space-age humans, and sets country flag sol_search plus a point of interest.

### 剧情脉络 Story outline

舰队进入 sol_target 系统（on_entering_system_fleet）→ anomaly.96“地球大陆”（或几乎相同的 anomaly.106）：清除 sol_target/sol_search，事件链计数 found +1；选项按伦理（中立、排外、亲外星）三选一，都给予影响力加成并结束事件链。

A fleet entering the sol_target system (on_entering_system_fleet) → anomaly.96 "Terra Firma" (or the almost identical anomaly.106): clears sol_target / sol_search and adds 1 to the chain counter found; the options (neutral, xenophobe, xenophile) are chosen by ethics, all give an influence bonus and end the chain.

### 分支与结局 Branches and outcomes

单一路径；三个选项由伦理决定，互斥。anomaly.96 与 106 的触发条件相同，实际上只会触发其中先被检查的那个。

Single path; the three options are decided by ethics and are mutually exclusive. anomaly.96 and 106 have identical triggers, so in practice only the one checked first fires.

### 条件与文明差异 Conditions and variants

排外者在 anomaly.96 的选项中丢弃标本“铝制纪念牌”；图片随生物舰船帝国变化。

Xenophobes discard the specimen aluminium_plaque in anomaly.96's option; the picture changes for bio-ship empires.

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-13（已审阅 reviewed）
- 来源 Sources：events/anomaly_events_1.txt:1010-1075 (anomaly.95 option b, chain start; story anomaly-ast-debris-field-1-cat); events/anomaly_events_1.txt:1083 (anomaly.96); events/anomaly_events_1.txt:1301-1340 (anomaly.105 option b); events/anomaly_events_1.txt:1357 (anomaly.106); common/on_actions/00_on_actions.txt:1020-1021 (on_entering_system_fleet); common/event_chains/00_event_chains_2.txt:56 (find_sol_chain)
已核对 anomaly.95/96/105/106、事件链与两个 on_action 钩子（1020、1021）。草稿把两个版本拆成两个只含一个文档的故事；现合为一个以事件链“太阳坐标”为起点的故事，两个文档均由进入系统触发。

Checked anomaly.95/96/105/106, the chain and the two on_action hooks (1020, 1021). The draft made two one-doc stories of the two versions; they are now one story starting from the chain "Solar Coordinates", both docs triggered by entering the system.

## 审阅记录 Review notes

- 审阅 Review：2026-10-13（c3b-exploration）· 已审阅 Reviewed
- 来源 Sources：`common/anomalies/01_anomaly_categories.txt:67-185` · `events/anomaly_events_1.txt` · `events/anomaly_events_2.txt` · `common/event_chains/`
- 已对照类别脚本67-185与树；find_sol_chain另有归属。  
  Compared category script 67-185 and the tree; find_sol_chain belongs to another story.
- 覆盖 Coverage：全部6个文档。 / All 6 docs.
- 2026-12-09 并入「地球大陆」（原 `event-anomaly-96`）。
  2026-12-09 merged in "Terra Firma" (formerly `event-anomaly-96`).
