# 行星花园 / Planetscape Garden

- 分类 Category：深空异闻 Exploration (C3)

## 如何开始 How it starts

- 两条入口：4级异常，全局一次（max_once_global）；或开始殖民时（on_colonization_started，00_on_actions.txt:1275）隐藏事件 federations3.120，前提是目标为特殊星球 wenkwort_artem 且殖民者尚未触发 wenkwort_visited，8天后进入 121。  
  Two ways in: a level-4 anomaly, once per galaxy (max_once_global); or, when colonization starts (on_colonization_started, 00_on_actions.txt:1275), the hidden event federations3.120, provided the target is the special planet wenkwort_artem and the colonizer has not set wenkwort_visited; 121 follows after 8 days.

## 剧情脉络 Story outline

- 两部分同属这座花园：信号线（异常入口）与殖民线（请勿践踏，121 起）。殖民线在 125 汇合。  
  Two parts of the same garden: the signal line (the anomaly entry) and the colonization line ("Keep Off the Grass", from 121). The colonization line converges at 125.
- 信号线：单一结局 federations3.115「解读信号」（研究）：选项同时开启事件链 wenkwort_chain「看守的园地」并启用项目 WENKWORT_PROJECT → federations3.135。  
  Signal line: single outcome federations3.115 "Decipher the Signal" (research): the option both starts the event chain wenkwort_chain "The Guarded Garden" and enables WENKWORT_PROJECT → federations3.135.
- 殖民线：121「请勿践踏草坪」：选项b → 130「请勿践踏草坪」→ 131「强调这一点」（20天）→ 125；选项c → 125。  
  Colonization line: 121 "Keep Off the Grass": option b → 130 "Keep Off the Grass" → 131 "Pressing the Point" (20 days) → 125; option c → 125.

## 分支与结局 Branches and outcomes

- 信号线线性。殖民线的两个选项都到达 125（汇合窗口）。  
  The signal line is linear. Both colonization options reach 125 (the convergence window).

## 条件与文明差异 Conditions and variants

- 无特别差异。  
  No notable variants.

## 审阅记录 Review notes

- 审阅 Review：2026-10-13（c3b-exploration）· 已审阅 Reviewed
- 来源 Sources：`common/anomalies/92_anomaly_categories_federations.txt:50-60` · `events/federations_events_3.txt:95` · `events/federations_events_3.txt:212-453` · `common/special_projects/00_projects_federations.txt:397-420` · `common/on_actions/00_on_actions.txt:1275` · `common/event_chains/`
- 已对照项目与启用处；事件链本身是另一故事。  
  Compared the project and its enabler; the event chain itself is another story.
- 已核对：殖民线的触发与链。  
  Checked: the colonization trigger and chain.
- 覆盖 Coverage：全部5个文档。 / All 5 docs.
- 不确定：wenkwort_artem 的来源脚本未追踪。  
  Uncertain: the script that creates wenkwort_artem was not traced.
- 2026-12-09 并入「请勿践踏」（原 `event-federations3-120`）。  
  2026-12-09 merged in "Keep Off the Grass" (formerly `event-federations3-120`).
