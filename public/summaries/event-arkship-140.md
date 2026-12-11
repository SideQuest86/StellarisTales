# 永恒合唱 / The Eternal Chorus

- 分类 Category：银河轶事 Galactic miscellany

## 如何开始 How it starts

游牧帝国的方舟随机事件池 mobile_arkship_random_events（00_on_actions.txt:3979-4006，总权重460）；由隐藏事件 arkship.1（nomads_arkship_events.txt:7-49）定期调用：游戏前5年不会触发，之后每次约三分之一概率（无事则3–5年后再试；近期参战、或所有方舟都在战斗时概率为0），再从方舟殖民地中抽取一个触发该事件池（nomads_effects.txt:96-117）。
The nomad arkship random pool mobile_arkship_random_events (00_on_actions.txt:3979-4006, total weight 460) is drawn by hidden arkship.1 (nomads_arkship_events.txt:7-49): never in the first 5 years, afterwards about one try in three (retry in 3-5 years otherwise; zero during a recent war or while every arkship is fighting), then a random arkship colony fires the pool (nomads_effects.txt:96-117).
arkship.140（lines 1878-1972，池中权重 20/460）：全局尚无“永恒合唱”进行中（eternal_chorus_active）、非格式塔、本国未发生过、拥有科学家。它选一位科学家作为监督者（并防止其被其他事件杀死），在另一个黑洞星系设置目标，并签发自接合同 contract_eternal_chorus。
arkship.140 needs: no Eternal Chorus running anywhere, non-gestalt owner, not done before, a scientist. It picks the lead scientist, marks another black-hole system as target and issues the self-issued contract.

## 剧情脉络 Story outline

1. arkship.140 “遥远的信号”：唯一选项接受合同（同时开启事件链“永恒合唱”；若之前发生过“黑洞现象”正文不同）。
   A Distant Signal: the single option accepts the contract and opens the event chain.
2. 前往目标星系：方舟进入目标黑洞星系时触发 arkship.141 “晶体晶格”（on_entering_system，00_on_actions.txt:964）；合同接受时启用项目“永恒合唱”（02_contracts.txt:4972-4985），项目完成触发 arkship.145（在项目故事“永恒合唱”中：完成合同或取消合同）。
   Entering the target system fires arkship.141 Crystal Lattice; accepting the contract starts the project that fires arkship.145 (see the project story).
3. 合同成功后：方舟首次进入另一个黑洞星系时触发 arkship.150 “回答”，获得团结与社会研究加成并结束事件链。
   After the contract succeeds, the arkship's first entry into another black-hole system fires arkship.150 An Answer (unity and society research), ending the chain.

## 分支与结局 Branches and outcomes

- arkship.142 “条款变更”：监督科学家被解雇或死亡时（on_leader_fired / on_leader_death，00_on_actions.txt:2403、2430）改派另一名科学家；没有其他科学家则结束事件链。
  A Change in Terms: if the lead scientist is fired or dies the chain moves to another scientist or ends.
- arkship.145 的选项 a 履行合同（领袖得到经验和特质，合同进度 +1）、b 取消合同（团结加成，事件链结束）。
  arkship.145 (in the project story): fulfil the contract, or cancel it for unity.

## 条件与文明差异 Conditions and variants

- 全局同时只能进行一条“永恒合唱”（eternal_chorus_active，合同停止时清除）。
  Only one Eternal Chorus can run in the whole galaxy at a time.

## 永恒合唱 / The Eternal Chorus

### 如何开始 How it starts

- 方舟项目ARKSHIP_ETERNAL_CHORUS_PROJECT完成时触发arkship.145（common/special_projects/06_projects_nomads.txt:3294）。  
  Completion of ARKSHIP_ETERNAL_CHORUS_PROJECT fires arkship.145 (common/special_projects/06_projects_nomads.txt:3294).

### 剧情脉络 Story outline

- arkship.145“永恒合唱”：a铭刻我们的记述；b风险太大。之后（延迟）进入arkship.1的方舟事件序列。  
  arkship.145 "The Eternal Chorus": a inscribe our account; b the risk is too great. After a delay the arkship event sequence (arkship.1) continues.

### 分支与结局 Branches and outcomes

- a/b互斥。  
  a/b are exclusive.

### 条件与文明差异 Conditions and variants

- 无特别差异。  
  No notable variants.

### 审阅记录 Review notes

- 审阅 Review：2026-10-13（c3b-exploration）· 已审阅 Reviewed
- 来源 Sources：`common/special_projects/06_projects_nomads.txt:3294` · `events/nomads_arkship_events.txt:2099-2240`
- 已对照事件与项目；后续arkship.1属方舟故事。  
  Compared the event and the project; arkship.1 onward belongs to the arkship story.
- 覆盖 Coverage：全部1个文档。 / All 1 docs.

## 黑洞现象 / Black Hole Phenomenon

### 如何开始 How it starts

游牧帝国的方舟随机事件：隐藏事件 arkship.1（nomads_arkship_events.txt:7-49）定期检查，游戏前5年不会发生，每次约三分之一几率（中期前×1.5；近期参战或所有方舟都在战斗时为0）调用 generate_arkship_event 从 mobile_arkship_random_events 池（00_on_actions.txt:3979-4006，24项，总权重460）中抽取一件，否则3–5年后再试。多数事件设置一次性标记（个别如“出发！”可发生两次）；结束后约10–15年再重新开始检查。（池中权重 20/460，00_on_actions.txt:3996）
Nomad arkship random event: hidden arkship.1 (nomads_arkship_events.txt:7-49) checks periodically — never in the first 5 years, about one in three (×1.5 before mid game, 0 during recent war or when every arkship is fighting) — and draws one episode from mobile_arkship_random_events (00_on_actions.txt:3979-4006, 24 entries, total weight 460); otherwise it retries in 3–5 years. Most episodes set a once-only flag (Start Your Engines can happen twice); after it ends the loop resumes roughly 10–15 years later. (pool weight 20/460, 00_on_actions.txt:3996)

条件：方舟所在星系有黑洞；未经历“永恒合唱”；只发生一次。
Conditions: a black hole in the system; not after The Eternal Chorus; once.

### 剧情脉络 Story outline

- 黑洞发出异常辐射，远程扫描瞥见一个不明物体：继续观测，或收集能收集的。单篇事件。
  Anomalous emissions from the black hole: look further, or gather what we can. Single event.

### 分支与结局 Branches and outcomes

- 无后续；若之后发生“遥远回声”，其正文会提到此事。
  No follow-ups; A Distant Signal later references it.

### 条件与文明差异 Conditions and variants

- 无特殊差异。
  No notable variants.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/nomads_arkship_events.txt、common/on_actions/00_on_actions.txt、common/special_projects/06_projects_nomads.txt、common/event_chains/00_event_chains_nomads.txt · 游牧帝国内容 nomad content
- 已核对 Checked：方舟事件循环 arkship.1 与随机池权重、本事件的触发条件与一次性标记、各选项的后续事件/项目与随机权重、延迟（@extremely_short_arkship_event_delay_days = 180 天，10_scripted_variables_nomads.txt:457）。
  Checked the arkship loop and pool weights, this episode's trigger and once-flag, options, projects, random weights and delays (180 days base).
- 说明 Note：地图上的延迟显示为未解析的脚本变量名，实际值见上（编译器请求）。
  Map delays show unresolved script variables; values are given above.

## 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/nomads_arkship_events.txt, common/missions/missions/02_contracts.txt, common/special_projects/06_projects_nomads.txt, common/on_actions/00_on_actions.txt
- 已核对 Checked：arkship.140-150、合同 contract_eternal_chorus（02_contracts.txt:4938-5038）、项目 ARKSHIP_ETERNAL_CHORUS_PROJECT（06_projects_nomads.txt:1793-1819）与 on_action 调用。
- 更正 Corrections：原先 140、141、142、150 是四个互不相连的单页故事；它们是同一条合同链的四个时刻，现合并为一个故事。
  Four unconnected one-card stories were the moments of one contract chain and are merged.
- 请求 Request：中间的 arkship.145 位于另一审阅者的项目故事（project-arkship-eternal-chorus-project）中，建议协调员把它并入本故事。
  arkship.145 sits in another reviewer's project story; the coordinator may merge it here.
- 2026-12-09 并入「永恒合唱」（原 `project-arkship-eternal-chorus-project`）。
  2026-12-09 merged in "The Eternal Chorus" (formerly `project-arkship-eternal-chorus-project`).
- 2026-12-10 并入「黑洞现象」（原 `event-arkship-1160`）。
  2026-12-10 merged in "Black Hole Phenomenon" (formerly `event-arkship-1160`).
