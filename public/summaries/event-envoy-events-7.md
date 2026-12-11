# 亡命鸳鸯 / Star-Crossed Lovers

- 分类 Category：C8 银河轶事 / Galactic miscellany

## 如何开始 How it starts

这些都是 Galactic Community 特使的随机事件，来自五年脉冲（action.2211）的同一份负面列表 on_five_year_random_pulse_country_negative_list，权重见分支栏（common/on_actions/00_on_actions.txt:610-624）。on_action 会先检查每个事件的触发条件，不满足的从列表中剔除，所以只要有一个能触发就必有一个触发；多数共用5400天的 recent_envoy_event 冷却。本页的九个事件（主事件与下列各节）是这份列表中的九个独立入口，各自的条件决定能否触发，彼此不衔接。  
All of these are random Galactic Community envoy events from the same negative list of the five-year pulse (action.2211), on_five_year_random_pulse_country_negative_list, with weights in the branches (common/on_actions/00_on_actions.txt:610-624). on_actions check each event's trigger first and drop the failing ones, so as long as any can fire one always does; most share a 5400-day recent_envoy_event cooldown. The nine events on this page are nine independent entries into that list; each one's own conditions decide whether it can fire, and none leads into another.

- 本事件（主事件）：排外且不嗜杀的帝国，或亲外、战争外、允许难民的非集群帝国；无 recent_envoy_event；权重20/180。  
  This event (main): a non-homicidal xenophobe empire, or a non-gestalt xenophile at peace with the refugees policy; no recent_envoy_event; weight 20 of 180.

## 剧情脉络 Story outline

特使爱上了第三方物种：选择向对方施压 / 以理服人 / 不管。选“以理服人”则15天后收到对方通牒 envoy_events.8，可交出或拒绝；拒绝后对方派出特种部队：63天后 11（67%）成功带走特使或 13（33%）失败被俘，再分别接 12 / 14。  
The envoy falls for a third-party species: pressure them / appeal to reason / let it be. "Appeal to reason" brings the other party's transmission envoy_events.8 after 15 days, where one can hand the envoy over or refuse; after a refusal their special forces come: after 63 days 11 (67%) succeeds in taking the envoy or 13 (33%) fails and is captured, followed by 12 / 14.

## 分支与结局 Branches and outcomes

三选一；交出 / 拒绝；特种行动成功 / 失败（67/33，带修正）互斥。  
One of three; hand over / refuse; special-ops success / failure (67/33, modified) are exclusive.

## 条件与文明差异 Conditions and variants

部分选项按伦理出现。  
Some options appear by ethic.

## 无礼的特使 / Insulting Envoy

- 入口：五年脉冲负面列表（权重10/180；也兼容“引爆外交事故”行动）；隐藏事件 envoy_events.1001 立即发出 envoy_events.1。  
  Entry: the five-year negative list (weight 10 of 180; also safe for the "Stage a Diplomatic Incident" operation); hidden envoy_events.1001 immediately fires envoy_events.1.
- 剧情：envoy_events.1：第三方入侵了某国特使的翻译软件，让特使口出秽言（选项“真无礼”/“好笑”）；随后 envoy_events.2 告知对方也有同样的事发生在本国特使身上。  
  Outline: envoy_events.1: a mischievous third party hacked the translation software of a foreign envoy to say insulting things (options "How rude." / "Well, that was funny!"); envoy_events.2 then tells that the same happened to our envoy.

## 说客 / Lobbyists

- 入口：非集群，特使任职于共同体，无 recent_envoy_event；权重20/180。  
  Entry: non-gestalt, an envoy assigned to the Community, no recent_envoy_event; weight 20 of 180.
- 剧情：特使被游说者收买。选项一：每月获得能量加成（tier1），但10年内受 beholden_to_special_interests 修正拖累；选项二：召回重训，特使被撤职并获得“腐败”特质。二选一。  
  Outline: the envoy is courted by lobbyists. Option one: a monthly energy bonus (tier 1) but ten years of the beholden_to_special_interests modifier; option two: recall for retraining, the envoy is unassigned and gains the Corrupt trait. One of two.

## 大使的失足 / Missteps from an Ambassador

- 入口：非集群（或对方为非原始文明），特使不是“受尊敬使节”，驻在某国，无 recent_envoy_event；权重10/180。  
  Entry: non-gestalt (or the host is non-primitive), the envoy is not a "respected" envoy and is posted to a country; no recent_envoy_event; weight 10 of 180.
- 剧情：被驻在国投诉特使冒犯其规范。选项一：保留特使（驻在国观感 opinion_envoy_insult_taken；排外/嗜杀者获得每月凝聚力加成）；选项二：召回重训（特使进入惩罚冷却）。AI 只对排外/嗜杀者倾向保留；选项文本分排外/集群与其他。  
  Outline: the host country complains that the envoy violated its norms. Option one: keep the envoy (the host's opinion modifier opinion_envoy_insult_taken; xenophobes or homicidal empires also gain a monthly unity bonus); option two: recall for retraining (the envoy enters a punishment cooldown). The AI favours keeping only for xenophobes or homicidal empires; option text differs for xenophobe / gestalt and others.

## 入乡随俗 / Gone Native

- 入口：特使驻在某国，无 recent_envoy_event；权重20/180。  
  Entry: an envoy posted to a country, no recent_envoy_event; weight 20 of 180.
- 剧情：特使“入乡随俗”。选项：保留职位，或召回重训（特使进入惩罚冷却）。二选一。  
  Outline: the envoy "goes native". Options: keep the post or recall for retraining (the envoy enters a punishment cooldown). One of two.

## 药物滥用 / Substance Abuse

- 入口：特使驻在某国，无 recent_envoy_event；权重20/180。  
  Entry: an envoy posted to a country, no recent_envoy_event; weight 20 of 180.
- 剧情：特使滥用药物。选项一：解雇（特使死亡/被清除，获得3600天的 diplo_corps_lost_control 修正）；选项二：召回重训，特使获得“药物滥用者”特质。二选一。  
  Outline: the envoy abuses substances. Option one: fire (the envoy is removed, with the 3600-day modifier diplo_corps_lost_control); option two: recall for retraining, the envoy gains the Substance Abuser trait. One of two.

## 受到冒犯 / Offense Taken

- 入口：特使驻在某国，一段私下谈话泄露冒犯了某方，无 recent_envoy_event；权重10/180。  
  Entry: an envoy whose leaked private conversation offended a party; no recent_envoy_event; weight 10 of 180.
- 剧情：选项一：保留特使（对方观感 opinion_envoy_insult_taken；排外/嗜杀者获得每月凝聚力）；选项二：召回重训（惩罚冷却）。二选一；选项文本分排外/集群与其他。  
  Outline: option one: keep the envoy (the offended party's opinion modifier opinion_envoy_insult_taken; xenophobes / homicidal empires also gain monthly unity); option two: recall for retraining (punishment cooldown). One of two; option text differs for xenophobe / gestalt and others.

## 色事孽务 / A Salacious Affair

- 入口：特使涉入某国的丑闻（scandal_empire），无 recent_envoy_event；权重20/180。  
  Entry: an envoy implicated in a scandal in some country (scandal_empire); no recent_envoy_event; weight 20 of 180.
- 剧情：选项一：解除豁免（特使被清除；花30影响力，否则3600天的“外交使团是个笑话”修正）；选项二：为其安全召回（特使成逃亡者 fugitive_envoy，对方获得 opinion_envoy_murder_scandal）。二选一。  
  Outline: option one: lift the immunity (the envoy is removed; costs 30 influence, otherwise the 3600-day "diplomatic corps is a joke" modifier); option two: recall for his own protection (the envoy becomes a fugitive_envoy and the scandal country gets opinion_envoy_murder_scandal). One of two.

## 星海段子手 / A Contribution to Galactic Comedy

- 入口：帝国是共同体成员，且其特使在理事会（或不在理事会）任职，无 recent_envoy_event；权重20/180。  
  Entry: the empire is a Community member and its envoy sits on (or off) the Council; no recent_envoy_event; weight 20 of 180.
- 剧情：特使闹出外交笑话。选项：不予理睬（军国/排外/威权/集群，且非和平）或召回（其余；获得3600天的 galactic_community_diplo_corps_is_a_joke 修正）；选“召回重训”则特使被撤职并获得“忧郁”特质。选项按伦理限制；正文分蜂巢/机械/其他。  
  Outline: the envoy commits a diplomatic gaffe. Options: ignore it (militarist / xenophobe / authoritarian / gestalt, non-pacifist) or recall (others; the 3600-day modifier galactic_community_diplo_corps_is_a_joke); retraining unassigns the envoy and gives the Melancholic trait. Options are gated by ethic; the text differs for hive / machine / others.

## 审阅记录 Review notes

- 审阅 Reviewed：2026-10-13（已审阅 reviewed）
- 来源 Sources：主事件 `events/envoy_events.txt:747-1426`；各并入事件 `events/envoy_events.txt:15-285`（无礼的特使）、`2365-2423`（说客）、`2425-2556`（大使的失足）、`2558-2962`（入乡随俗）、`2963-3110`（药物滥用）、`3112-3258`（受到冒犯）、`3262-3378`（色事孽务）、`286-478`（星海段子手）；均与 `common/on_actions/00_on_actions.txt:610-624` 对照。
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
- 核对了脚本触发和选项；同一列表中的各事件互相独立。  
  Trigger and options were checked against the script; the events in the same list are independent of each other.
- 2026-12-09 并入「无礼的特使」（原 `event-envoy-events-1001`）。
  2026-12-09 merged in "Insulting Envoy" (formerly `event-envoy-events-1001`).
- 2026-12-09 并入「说客」（原 `event-envoy-events-200`）。
  2026-12-09 merged in "Lobbyists" (formerly `event-envoy-events-200`).
- 2026-12-09 并入「大使的失足」（原 `event-envoy-events-205`）。
  2026-12-09 merged in "Missteps from an Ambassador" (formerly `event-envoy-events-205`).
- 2026-12-09 并入「入乡随俗」（原 `event-envoy-events-210`）。
  2026-12-09 merged in "Gone Native" (formerly `event-envoy-events-210`).
- 2026-12-09 并入「药物滥用」（原 `event-envoy-events-215`）。
  2026-12-09 merged in "Substance Abuse" (formerly `event-envoy-events-215`).
- 2026-12-09 并入「受到冒犯」（原 `event-envoy-events-220`）。
  2026-12-09 merged in "Offense Taken" (formerly `event-envoy-events-220`).
- 2026-12-09 并入「色事孽务」（原 `event-envoy-events-225`）。
  2026-12-09 merged in "A Salacious Affair" (formerly `event-envoy-events-225`).
- 2026-12-09 并入「星海段子手」（原 `event-envoy-events-3`）。
  2026-12-09 merged in "A Contribution to Galactic Comedy" (formerly `event-envoy-events-3`).
