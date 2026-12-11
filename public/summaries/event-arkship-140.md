# 永恒合唱 / The Eternal Chorus

- 分类 Category：银河轶事 Galactic miscellany

## 如何开始 How it starts

有两个入口，都来自游牧帝国的方舟随机事件池 / Two ways in, both from the nomad arkship random pool:

- 黑洞现象（arkship.1160）：方舟所在星系有黑洞时可以抽中，只发生一次，且不能在“永恒合唱”之后。池中权重 20/460（00_on_actions.txt:3996）。  
  Black Hole Phenomenon (arkship.1160): can be drawn when the arkship's system has a black hole; once only; not after The Eternal Chorus. Weight 20/460 in the pool (00_on_actions.txt:3996).
- 永恒合唱链（arkship.140，lines 1878-1972，池中权重 20/460）：全局尚无“永恒合唱”进行中（eternal_chorus_active）、非格式塔、本国未发生过、拥有科学家；若之前发生过“黑洞现象”，正文不同。它选一位科学家作为监督者（并防止其被其他事件杀死），在另一个黑洞星系设置目标，并签发自接合同 contract_eternal_chorus。  
  The Eternal Chorus chain (arkship.140, lines 1878-1972, weight 20/460): no Eternal Chorus running anywhere (eternal_chorus_active), non-gestalt, not done before, a scientist; if Black Hole Phenomenon came first, the text differs. It picks a lead scientist as supervisor (and keeps that scientist from being killed by other events), marks another black-hole system as the target and issues the self-issued contract contract_eternal_chorus.

共同的随机池 / The shared pool: mobile_arkship_random_events（00_on_actions.txt:3979-4006，24项，总权重460）由隐藏事件 arkship.1（nomads_arkship_events.txt:7-49）定期调用：游戏前5年不会触发，之后每次约三分之一概率（中期前×1.5；近期参战或所有方舟都在战斗时为0），否则3–5年后再试；再从方舟殖民地中抽取一个触发该池（nomads_effects.txt:96-117）。多数事件设置一次性标记（“出发！”可发生两次）；一件结束后约10–15年再重新开始检查。  
The pool mobile_arkship_random_events (00_on_actions.txt:3979-4006, 24 entries, total weight 460) is drawn by hidden arkship.1 (nomads_arkship_events.txt:7-49): never in the first 5 years, afterwards about one try in three (×1.5 before mid game; zero during a recent war or while every arkship is fighting), otherwise retry in 3-5 years; then a random arkship colony fires the pool (nomads_effects.txt:96-117). Most episodes set a once-only flag ("Start Your Engines" can happen twice); after one ends the loop resumes roughly 10–15 years later.

## 剧情脉络 Story outline

1. 黑洞现象（1160）：黑洞发出异常辐射，远程扫描瞥见一个不明物体：继续观测，或收集能收集的。单篇事件，无后续；若之后发生“遥远回声”，其正文会提到此事。  
   Black Hole Phenomenon (1160): anomalous emissions from the black hole; a distant scan glimpses an unidentified object: look further, or gather what we can. A single event with no follow-ups; a later “遥远回声” refers back to it.
2. arkship.140“遥远的信号”（A Distant Signal）：唯一选项接受合同（同时开启事件链“永恒合唱”）。  
   A Distant Signal (arkship.140): the single option accepts the contract and opens the event chain.
3. 前往目标星系：方舟进入目标黑洞星系时触发 arkship.141“晶体晶格”（Crystal Lattice）（on_entering_system，00_on_actions.txt:964）；合同接受时启用项目“永恒合唱”（02_contracts.txt:4972-4985）。  
   Entering the target system fires arkship.141 Crystal Lattice (on_entering_system, 00_on_actions.txt:964); accepting the contract starts the project (02_contracts.txt:4972-4985).
4. 项目完成触发 arkship.145“永恒合唱”（common/special_projects/06_projects_nomads.txt:3294）：a 铭刻我们的记述，履行合同（领袖得到经验和特质，合同进度 +1）；b 风险太大，取消合同（团结加成，事件链结束）。之后（延迟）进入 arkship.1 的方舟事件序列。  
   Completing the project fires arkship.145 "The Eternal Chorus" (06_projects_nomads.txt:3294): a inscribe our account and fulfil the contract (the leader gains experience and a trait; contract progress +1); b the risk is too great, cancel the contract (unity bonus; the chain ends). After a delay the arkship event sequence (arkship.1) continues.
5. 合同成功后：方舟首次进入另一个黑洞星系时触发 arkship.150“回答”（An Answer），获得团结与社会研究加成并结束事件链。  
   After the contract succeeds, the arkship's first entry into another black-hole system fires arkship.150 "An Answer" (unity and society research), ending the chain.

## 分支与结局 Branches and outcomes

- arkship.142“条款变更”（A Change in Terms）：监督科学家被解雇或死亡时（on_leader_fired / on_leader_death，00_on_actions.txt:2403、2430）改派另一名科学家；没有其他科学家则结束事件链。  
  A Change in Terms (arkship.142): if the lead scientist is fired or dies (on_leader_fired / on_leader_death, 00_on_actions.txt:2403, 2430), the chain moves to another scientist; with none left, the chain ends.
- arkship.145 的 a / b 互斥（见第4步）。 The a / b choices of arkship.145 are exclusive (step 4).
- 结束：arkship.150 与 arkship.145 的 b 都结束事件链。 Endings: arkship.150, and choice b of arkship.145.

## 条件与文明差异 Conditions and variants

- 全局同时只能进行一条“永恒合唱”（eternal_chorus_active，合同停止时清除）。  
  Only one Eternal Chorus can run in the whole galaxy at a time (eternal_chorus_active, cleared when the contract stops).
- 除上文提到的“黑洞现象”正文差异外，无特别差异。 Apart from the Black Hole Phenomenon text noted above, no notable variants.

## 审阅记录 Review notes

- 审阅 Reviewed：2026-10-13（c3b-exploration）· 已审阅 Reviewed
- 来源 Sources：`common/special_projects/06_projects_nomads.txt:3294` · `events/nomads_arkship_events.txt:2099-2240` · `events/nomads_arkship_events.txt` · `common/missions/missions/02_contracts.txt` · `common/special_projects/06_projects_nomads.txt` · `common/on_actions/00_on_actions.txt` · `common/event_chains/00_event_chains_nomads.txt` · 游牧帝国内容 nomad content
- 已对照事件与项目；后续arkship.1属方舟故事。 / Compared the event and the project; arkship.1 onward belongs to the arkship story.
- 已核对 Checked：arkship.140-150、合同 contract_eternal_chorus（02_contracts.txt:4938-5038）、项目 ARKSHIP_ETERNAL_CHORUS_PROJECT（06_projects_nomads.txt:1793-1819）与 on_action 调用；方舟事件循环 arkship.1 与随机池权重、黑洞现象的触发条件与一次性标记、各选项的后续事件/项目与随机权重、延迟（@extremely_short_arkship_event_delay_days = 180 天，10_scripted_variables_nomads.txt:457）。  
  Checked arkship.140-150, the contract contract_eternal_chorus (02_contracts.txt:4938-5038), the project ARKSHIP_ETERNAL_CHORUS_PROJECT (06_projects_nomads.txt:1793-1819) and the on_action calls; the arkship.1 loop and pool weights, the Black Hole Phenomenon trigger and once-flag, the options' follow-ups and random weights, and delays (@extremely_short_arkship_event_delay_days = 180 days, 10_scripted_variables_nomads.txt:457).
- 说明 Note：地图上的延迟显示为未解析的脚本变量名，实际值见上（编译器请求）。 / Map delays show unresolved script variables; values are given above (compiler request).
- 更正 Corrections：原先 140、141、142、150 是四个互不相连的单页故事；它们是同一条合同链的四个时刻，现合并为一个故事。  
  Four unconnected one-card stories were the moments of one contract chain and are merged.
- 请求 Request：arkship.145 原位于另一个项目故事中，现已并入本故事（见上）。 / arkship.145 was in a separate project story; it is now part of this story (above).
- 2026-12-09 并入「永恒合唱」（原 `project-arkship-eternal-chorus-project`）。  
  2026-12-09 merged in "The Eternal Chorus" (formerly `project-arkship-eternal-chorus-project`).
- 2026-12-10 并入「黑洞现象」（原 `event-arkship-1160`）。  
  2026-12-10 merged in "Black Hole Phenomenon" (formerly `event-arkship-1160`).
