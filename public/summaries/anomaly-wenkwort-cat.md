# 行星花园 / Planetscape Garden

- 分类 Category：深空异闻 Exploration (C3)

## 如何开始 How it starts

- 4级异常，全局一次（max_once_global）。  
  Level-4 anomaly, once per galaxy (max_once_global).

## 剧情脉络 Story outline

- 单一结局federations3.115“解读信号”（研究）：选项同时开启事件链wenkwort_chain“看守的园地”并启用项目WENKWORT_PROJECT→federations3.135。  
  Single outcome federations3.115 (research): the option both starts the event chain wenkwort_chain and enables WENKWORT_PROJECT → federations3.135.

## 分支与结局 Branches and outcomes

- 线性。  
  Linear.

## 条件与文明差异 Conditions and variants

- 无特别差异。  
  No notable variants.

## 请勿践踏 / Keep Off the Grass

### 如何开始 How it starts

- 开始殖民时（on_colonization_started，00_on_actions.txt:1275）隐藏 federations3.120：目标星球是特殊目标 wenkwort_artem，且殖民者尚未触发 wenkwort_visited；8天后 121。
  When colonization starts (on_colonization_started, 00_on_actions.txt:1275) hidden federations3.120: the target is the special planet wenkwort_artem and the colonizer has not set wenkwort_visited; 121 follows after 8 days.

### 剧情脉络 Story outline

- 121「请勿践踏草坪」：选项b → 130「请勿践踏草坪」→ 131「强调这一点」（20天）→ 125；选项c → 125。
  121 "Keep Off the Grass": option b -> 130 "Keep Off the Grass" -> 131 "Pressing the Point" (20 days) -> 125; option c -> 125.

### 分支与结局 Branches and outcomes

- 125 为汇合窗口（两条路径都能到达）。
  125 is the convergence window (both paths reach it).

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/federations_events_3.txt:212-453`；`common/on_actions/00_on_actions.txt:1275`
- 已核对：触发与链。
  Checked: trigger and chain.
- 不确定：wenkwort_artem 的来源脚本未追踪。
  Uncertain: the script that creates wenkwort_artem was not traced.

## 审阅记录 Review notes

- 审阅 Review：2026-10-13（c3b-exploration）· 已审阅 Reviewed
- 来源 Sources：`common/anomalies/92_anomaly_categories_federations.txt:50-60` · `events/federations_events_3.txt:95` · `common/special_projects/00_projects_federations.txt:397-420` · `common/event_chains/`
- 已对照项目与启用处；事件链本身是另一故事。  
  Compared the project and its enabler; the event chain itself is another story.
- 覆盖 Coverage：全部5个文档。 / All 5 docs.
- 2026-12-09 并入「请勿践踏」（原 `event-federations3-120`）。
  2026-12-09 merged in "Keep Off the Grass" (formerly `event-federations3-120`).
