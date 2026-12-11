# 彷徨海 / Haunting Sea

- 分类 Category：深空异闻 Exploration · DLC：《遥远繁星》Distant Stars（has_distar）

## 如何开始 How it starts

《遥远繁星》专属星系 living_planet_system 中的海洋星球由初始化带有5级异常“彷徨海”。

In the Distant Stars system living_planet_system an ocean planet receives the level-5 anomaly "Haunting Sea" from the initializer.

两条路径通向同一个项目 STUDY_LIVING_SEA：本异常的事件链（从 distar.190 起），或在该星系建立前哨/空间站后由隐藏事件补发（见下文「研究智慧海洋」）。项目开始后，两条路径都接入下面同一段脉络。

Two paths lead to one project, STUDY_LIVING_SEA: this anomaly's chain (from distar.190), or a hidden re-enable after an outpost or starbase is set up in the system (see "Study The Living Sea" below). Once the project runs, both follow the same outline.

## 剧情脉络 Story outline

1. distar.190“未知接触”：覆盖全球的海洋本身是活的，会以影响脑活动的频率与接触者交流。普通帝国开启“未知接触”事件链；选择研究时，若已拥有该星系则开启 STUDY_LIVING_SEA（30天，科研船+科学家），否则留下兴趣点，待在该星系建成前哨后由 distar.1999/distar.199 开启项目（该路径见下文「研究智慧海洋」）。
2. 项目完成 → distar.191：在轨道上设立研究站；随后 180–210天 distar.192“奇特的召唤”，以及10年后 distar.193“启示”。
3. distar.192：最初发现海洋的科学家声称被它日夜呼唤——允许其加入轨道研究队 → 360–420天后 distar.194“启示”（科学家留在站上）；拒绝 → 90–100天后 distar.195 他发来诀别信，10天后 distar.196 他乘登陆舱坠入海洋身亡；解职 → 科学家离开，没有后续事件。

1. distar.190 "Unknown Contact": the world-ocean is alive and communicates with frequencies that affect the brain. Regular empires begin the "Unknown Contact" chain; choosing to study it starts STUDY_LIVING_SEA (30 days, science ship + scientist) if the system is already ours, otherwise a point of interest remains until an outpost there lets distar.1999/distar.199 enable the project (that path is "Study The Living Sea" below).
2. Project → distar.191: an orbital research station is set up; then distar.192 "Strange Calling" after 180–210 days and distar.193 "Revelations" after 10 years.
3. distar.192: the scientist who found the sea says it calls to them day and night — let them join the orbital team → distar.194 "Revelations" after 360–420 days (the scientist stays on the station); refuse → distar.195 a farewell message after 90–100 days and distar.196 ten days later, when they crash a landing pod into the ocean and die; dismiss → they leave service with no further event.

## 分支与结局 Branches and outcomes

distar.190：研究 / 没时间（普通帝国）或“令人好奇”（格式塔）。distar.192 三个选项互斥；distar.193 与 192 的结果并行，都会发生。

distar.190: study / no time (regular empires) or "Curious" (gestalts). distar.192's three options are exclusive; distar.193 runs in parallel with distar.192's results.

## 条件与文明差异 Conditions and variants

distar.190 有普通、机械与蜂巢三段正文（格式塔不受其影响，也不开启事件链）；distar.191、192 有不同代词版本。

distar.190 has normal, machine and hive texts (gestalts are unaffected and do not start the chain); distar.191/192 have pronoun variants.

「研究智慧海洋」的补发入口没有额外差异。 The re-enable path has no extra variants.

## 研究智慧海洋 / Study The Living Sea

### 补发入口 Re-enable path

- “海洋活着”故事的补发机制：空间站被毁(on_starbase_destroyed)时，仅当星系带living_planet_system星旗，隐藏事件distar.1999才触发distar.199；建造前哨/空间站转让时也直接触发199。  
  Re-enable mechanism of the Haunting Sea story: when a starbase is destroyed (on_starbase_destroyed) hidden distar.1999 fires distar.199 if the system has the living_planet_system flag; building an outpost / transferring a starbase triggers 199 directly.

### 剧情脉络 Story outline

- 199（关卡）：若该国持有事件链living_planet_chain且未在进行STUDY_LIVING_SEA，则启用项目STUDY_LIVING_SEA并中止他国的同项目（改为兴趣点）。项目完成→distar.191→192（180±30天）→194（360±60天）或195（90±10天）→196；191也在3600天后触发193。  
  199 (gatekeeper): if the country holds the living_planet_chain and is not already running STUDY_LIVING_SEA it enables the project and aborts rivals' copies (turning them into a point of interest). On completion → distar.191 → 192 (180+/-30 days) → 194 (360+/-60) or 195 (90+/-10) → 196; 191 also fires 193 after 3600 days.

### 分支与结局 Branches and outcomes

- 192的a/b互斥（继续研究 / 官员叛变）。  
  Options a/b of 192 are exclusive (continue / officer defects).

### 审阅记录 Review notes

- 审阅 Review：2026-10-13（c3b-exploration）· 已审阅 Reviewed
- 来源 Sources：`events/distant_stars_events_1.txt:6324-6380` · `common/on_actions/00_on_actions.txt:1512,1933,4188` · `common/special_projects/00_projects_distant_stars.txt:1605`
- 已对照distar.1999/199/190。同一尾段也在c3a的anomaly-distar-living-cat中（见请求）。  
  Compared distar.1999/199/190. The same tail is also part of c3a's anomaly-distar-living-cat (see Requests).
- 覆盖 Coverage：全部7个文档。 / All 7 docs.

## 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：common/solar_system_initializers/distant_stars_initializers.txt:2612-2700 (living_planet_system); common/anomalies/95_anomaly_categories_distant_stars.txt:704-716; events/distant_stars_events_1.txt:5880 (distar.190); common/special_projects/00_projects_distant_stars.txt:1606 (STUDY_LIVING_SEA); events/distant_stars_events_1.txt:6004 (distar.191); events/distant_stars_events_1.txt:6045 (distar.192); events/distant_stars_events_1.txt:6128 (distar.193); events/distant_stars_events_1.txt:6196 (distar.194); events/distant_stars_events_1.txt:6255/6285 (distar.195/196); events/distant_stars_events_1.txt:6310-6379 (distar.1999/199); common/on_actions/00_on_actions.txt:1512, 1933, 4188
已核对初始化、异常、distar.190–196、项目与两个前哨守门事件。树结构正确；STUDY_LIVING_SEA 及其后续也出现在 c3b 的「研究智慧海洋」（前哨路径），见账本 Requests。

Checked the initializer, anomaly, distar.190–196, the project and the outpost gatekeepers. The tree is correct; STUDY_LIVING_SEA and its follow-ups also appear in c3b's "Study The Living Sea" (outpost path), see ledger Requests.
- 2026-12-09 并入「研究智慧海洋」（原 `event-distar-1999`）。
  2026-12-09 merged in "Study The Living Sea" (formerly `event-distar-1999`).
