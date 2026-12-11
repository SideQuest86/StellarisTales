# 遗弃星门 / Abandoned Gateway

- 分类 Category：C8 银河轶事 / Galactic miscellany
- DLC：Apocalypse

## 如何开始 How it starts

飞船首次进入带有 abandoned_gateway 标记、含已废弃星门（gateway_ruined）的星系，且本国尚未遇到过任何星门（flag encountered_first_gateway）时，触发 apoc.1（on_entering_system_first_time）。

A ship first entering a system flagged abandoned_gateway that holds a ruined gateway (gateway_ruined), when the empire has not met a gateway before (flag encountered_first_gateway), triggers apoc.1 (on_entering_system_first_time).
另一入口：玩家用“星门建造”科技在自己的边境内建成星门基址（gateway_0），再把它升级为星门（gateway_final）；完成时分别发出 apoc.14，以及 apoc.11 或 apoc.13（见下节“星门建设完成”）。这一入口与发现废弃星门各自独立。
A second way in: the empire builds a gateway construction site inside its borders with Gateway Construction (gateway_0), then upgrades it to a gateway (gateway_final); completion fires apoc.14, then apoc.11 or apoc.13 (see the "Gateway Constructed" section below). This entry is independent of the derelict-gateway discovery above.


## 剧情脉络 Story outline

apoc.1 发现废弃星门（唯一选项“有意思”，正文因是否已遇到L星门而异）。研究“星门激活”科技后可把星门升级为修复状态，耗时720天、花费6000能量和2500合金；完成时通知玩家：首座被激活的星门显示 apoc.10，之后的显示 apoc.12。apoc.10 的选项依是否放弃修复（did_not_repair_gateway）和是否有科技而异。

apoc.1 reports the derelict gateway (single option; the text differs if an L-gate was met). With the Gateway Activation technology the gateway can be upgraded to restored (720 days, 6000 energy + 2500 alloys); on completion the player gets apoc.10 for the first gateway activated and apoc.12 for later ones. The options of apoc.10 depend on did_not_repair_gateway and the technology.

## 分支与结局 Branches and outcomes

apoc.10 与 apoc.12 互斥；没有其他分支。

apoc.10 and apoc.12 are exclusive; there are no other branches.

## 条件与文明差异 Conditions and variants

apoc.10 的正文有四种（激活星门数量、是否未亲自修复/是否有激活科技）；未亲自修复且没有激活科技时，选项 apoc.10.a 会添加研究选项“星门激活”。

apoc.10 has four text variants (number of active gateways; did not repair / has the activation technology); when the gateway was not repaired by the empire and it lacks the activation technology, option apoc.10.a adds the research option Gateway Activation.

## 星门建设完成 / Gateway Constructed


### 如何开始 How it starts

玩家用“星门建造”科技在自己的边境内造出星门基址（gateway_0，75影响力+2500合金，1080天）完成时发 apoc.14；再把基址升级为星门（gateway_final，需“星门激活”科技才显示、“星门建造”科技才可建，6000能量+2500合金，1800天）完成时发 apoc.11（本国第一座星门）或 apoc.13（之后的星门）。

When a player completes a gateway construction site inside its borders with Gateway Construction (gateway_0, 75 influence + 2500 alloys, 1080 days) apoc.14 fires; upgrading it to a gateway (gateway_final: shown with Gateway Activation, buildable with Gateway Construction; 6000 energy + 2500 alloys, 1800 days) fires apoc.11 (the empire's first gateway) or apoc.13 (later ones).

### 剧情脉络 Story outline

三个单窗口通知，按先后：基址就绪（apoc.14）→ 星门建成（apoc.11 或 apoc.13）。若星门网络只有一座活跃星门，同一时刻还会把一座废弃星门（gateway_ruined）自动修复（05_gateways.txt:301-311）。

Three one-window notices in order: site ready (apoc.14) → gateway built (apoc.11 or apoc.13). If only one gateway is active, a ruined gateway is also auto-restored at the same moment (05_gateways.txt:301-311).

### 分支与结局 Branches and outcomes

apoc.11 与 apoc.13 互斥；无其他分支。

apoc.11 and apoc.13 are exclusive; no other branches.

### 条件与文明差异 Conditions and variants

无文明差异；银河门前起源（doorstep_gateway）使用另一套通知。

No empire variants; the Galactic Doorstep origin (doorstep_gateway) uses a different notice.

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-13（已审阅 reviewed）
- 来源 Sources：`events/apocalypse_events.txt:232-262,298-345`; `common/megastructures/05_gateways.txt:3-318`
对照 05_gateways.txt 的三个 on_build_complete 与 apoc.11/13/14 的触发；原先的 event-apoc-14 并入本条。

The three on_build_complete hooks in 05_gateways.txt and the triggers of apoc.11/13/14 were checked; the former event-apoc-14 is merged here.

## 审阅记录 Review notes

- 审阅 Reviewed：2026-10-13（已审阅 reviewed）
- 来源 Sources：`events/apocalypse_events.txt:6-51`; `events/apocalypse_events.txt:145-230,264-296`; `common/megastructures/05_gateways.txt:321-480`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
核对 events/apocalypse_events.txt 与 common/megastructures/05_gateways.txt 的触发和升级链；原先的 event-apoc-10 并入本条；paragon.3000 属斯克兰德的故事。

Triggers and upgrade chain in events/apocalypse_events.txt and common/megastructures/05_gateways.txt were checked; the former event-apoc-10 is merged here; paragon.3000 belongs to the Skrand story.
- 2026-12-09 并入「星门建设完成」（原 `event-apoc-11`）。
  2026-12-09 merged in "Gateway Constructed" (formerly `event-apoc-11`).
