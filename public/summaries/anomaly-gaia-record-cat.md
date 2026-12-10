# 破釜沉舟 / Rubiconian Shores

- 分类 Category：深空异闻 Exploration (C3)

## 如何开始 How it starts

- 7级异常，权重3；仅在盖亚/大陆行星上。  
  Level-7 anomaly, weight 3; only on Gaia/continental planets.

## 剧情脉络 Story outline

- 单一结局3110“往昔的传输”（研究）：a→WRECKED_FLEET_1项目→3113：b进入“漂流战场”事件链（wrecked_fleet_chain）；c摧毁纪念碑，50/50为3111（无用）或3112（有收益）。  
  Single outcome 3110 (research): a → WRECKED_FLEET_1 project → 3113, whose option b starts the Drifting Battlefield chain (wrecked_fleet_chain); c razes the monument for 50/50 3111 (useless) or 3112 (reward).

## 分支与结局 Branches and outcomes

- 结局：事件链；3111；3112；b不处理。  
  Endings: the chain, 3111, 3112, or declining.

## 条件与文明差异 Conditions and variants

- 无特别差异。  
  No notable variants.

## 漂流的战场 / Drifting Battlefield

### 如何开始 How it starts

事件链“漂流的战场”由异常 GAIA_RECORD_CAT（“破釜沉舟”，另一故事 anomaly-gaia-record-cat）经项目 WRECKED_FLEET_1 后的 anomaly.3113 选项b开启：它掷骰（60%/40%）决定走“废弃舰队”还是“海盗”路线，在远处（至少20跳、无主、情报等级为零、有小行星）的系统设置 wrecked_fleet_system 并创建兴趣点。

The event chain "Drifting Battlefield" is started by option b of anomaly.3113, after project WRECKED_FLEET_1, from the anomaly GAIA_RECORD_CAT ("Rubiconian Shores", another story, anomaly-gaia-record-cat): it rolls 60%/40% between a "wrecked fleet" and a "pirates" route, and marks a far-away system (at least 20 jumps, unowned, no intel, with an asteroid) as wrecked_fleet_system with a point of interest.

### 剧情脉络 Story outline

舰队进入该系统，走哪条取决于开链时的掷骰：
- 60%：anomaly.3115“漂流的舰队”：创建古战场环境物体，选项启用项目 WRECKED_FLEET_2“古老联盟舰队” → anomaly.3116“征用舰队”（事件链计数 +1，获得“主力舰队”）。
- 40%：anomaly.3114“海盗暗涌”：在小行星上创建“拾荒者”海盗国家、基地与舰队；击毁基地 → anomaly.3120“剿灭海盗”（奖励；隐藏的 anomaly.3121 做清理）。

The fleet enters the system and the route depends on the roll made when the chain started:
- 60%: anomaly.3115 "Of Fleets Drifting": creates an ancient battlefield ambient object and the option enables project WRECKED_FLEET_2 "Ancient Alliance Armada" → anomaly.3116 "Of Fleets Commandeered" (chain counter +1, gives the 'Main Forces' fleet).
- 40%: anomaly.3114 "Of Pirates Current": creates the Wreckers pirate country, base and fleets on the asteroid; destroying the base → anomaly.3120 "Of Pirates Destroyed" (reward; the hidden anomaly.3121 cleans up).

### 分支与结局 Branches and outcomes

两条路线互斥（开链时已决定，60/40）；海盗路线可以不击毁基地。

The two routes are exclusive (decided at the chain start, 60/40); on the pirate route destroying the base is optional.

### 条件与文明差异 Conditions and variants

anomaly.3120 的奖励按是否已有 tech_cruisers 变化。

anomaly.3120's reward depends on whether tech_cruisers is already known.

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-13（已审阅 reviewed）
- 来源 Sources：events/anomaly_events_2.txt:3016-3085 (anomaly.3113, chain start; story anomaly-gaia-record-cat); events/anomaly_events_2.txt:3086 (anomaly.3114); events/anomaly_events_2.txt:3255 (anomaly.3115); common/special_projects/00_projects_2.txt:709 (WRECKED_FLEET_2); events/anomaly_events_2.txt:3306 (anomaly.3116); events/anomaly_events_2.txt:3388 (anomaly.3120); events/anomaly_events_2.txt:3470 (anomaly.3121); common/on_actions/00_on_actions.txt:991-992 (on_entering_system_fleet); common/on_actions/00_on_actions.txt:1631 (on_fleet_destroyed_perp)
已核对 anomaly.3113–3121、WRECKED_FLEET_2 与 on_action 钩子（991、992、1631）。修正：草稿把“海盗暗涌”“剿灭海盗”“漂流的舰队”作为三个互不相连的故事；现合为一个以事件链“漂流的战场”为起点的故事，用审阅连接还原两条路线与击毁海盗基地。前半段（信号、项目、链开启）属于 c3b 的 anomaly-gaia-record-cat。

Checked anomaly.3113-3121, WRECKED_FLEET_2 and the on_action hooks (991, 992, 1631). Correction: the draft treated 'Of Pirates Current', 'Of Pirates Destroyed' and 'Of Fleets Drifting' as three unconnected stories; they are now one story starting from the chain "Drifting Battlefield" with reviewed links restoring the two routes and the base destruction. The first half (signal, project, chain start) belongs to c3b's anomaly-gaia-record-cat.

## 审阅记录 Review notes

- 审阅 Review：2026-10-13（c3b-exploration）· 已审阅 Reviewed
- 来源 Sources：`common/anomalies/01_anomaly_categories.txt:1098-1114` · `events/anomaly_events_2.txt` · `common/special_projects/` · `common/event_chains/`
- 已对照类别脚本与树；漂流战场事件链属另一故事。  
  Compared category script and tree; the Drifting Battlefield chain is a separate story.
- 覆盖 Coverage：全部7个文档。 / All 7 docs.
- 2026-12-09 并入「漂流的战场」（原 `event-anomaly-3115`）。
  2026-12-09 merged in "Drifting Battlefield" (formerly `event-anomaly-3115`).
