# 大可汗 / The Great Khan

- 分类 Category：C8 银河轶事 / C8 Galactic miscellany

## 如何开始 How it starts

本故事串起一位大可汗的一生，有三条入口：大可汗的自然觉醒或被激发（本节）、第一次战败（下文「大可汗战败」：旗舰被毁后他逃脱，并可能归来）、死亡（下文「大可汗之死」：三个入口汇入同一通知 marauder.513）。它们按觉醒→征服→死亡→继承排列，是同一条以大可汗为中心的脉络。

This story follows one Great Khan's life through three entries: natural awakening or provocation (here), the first defeat (below, "Great Khan Meets Defeat": his flagship is destroyed, he escapes and may return), and death (below, "The Death of the Great Khan", where three entries lead to one notice, marauder.513). They run in the order awakening → conquest → death → succession, as one story centred on the Khan.

- 自然觉醒：中期开始3年后（且未到末期），休眠掠夺者按平均100年 MTTH（中期50年后×0.66，多个氏族时变慢；有玩家可汗后裔起源时×0.02）触发隐藏事件 marauder.500（L7204-7268）。
  Natural awakening: from 3 years into the mid game (before the end game) a dormant marauder clan fires hidden marauder.500 with a 100-year MTTH (×0.66 after 50 mid-game years, slower with several clans, ×0.02 if a player has Heirs of the Khan) (L7204-7268).
- 被激发：在非可汗后裔局中，有人摧毁掠夺者的虚空居所且其仍有至少3座时，marauder.525 设置 horde_triggered 并立即调用 marauder.500（on_ship_destroyed_victim；L8320-8345）。
  Provoked: without a player Heirs of the Khan, destroying a marauder void dwelling while the clan still has at least 3 makes marauder.525 set horde_triggered and call marauder.500 at once (on_ship_destroyed_victim; L8320-8345).

## 剧情脉络 Story outline

- marauder.500 立起大可汗：自然觉醒时所有帝国收到“战争之鼓”marauder.501，被激发时收到“睡狮苏醒”marauder.526；随后大可汗的宣言 marauder.502。若玩家是可汗后裔，则先出现一个“可汗竞争者”，玩家收到“宣称者”nomads.600（起源支线），十年内无人称汗才由 AI 氏族称汗（L7270-7400）。
  marauder.500 raises the Great Khan: every empire gets The Drums of War marauder.501 (natural) or The Sleeper Awakes marauder.526 (provoked), then the Khan's proclamation marauder.502. With a player Heirs of the Khan, an aspiring Khan appears first and the player gets The Claimant nomads.600 (origin branch); an AI clan only takes the title if nobody does within ten years (L7270-7400).
- 征服期：汗国攻占星球时原主收到 marauder.504；之后夺回该星球时，解放者按情况收到 516/517/518。联络大可汗（550）可谈投降——接受后成为“辖地”（551→552 公告与10天后的驻军基地 553），已是辖地者可要求独立（554）。AI 帝国被夺走足够多星球后也会按 MTTH 归顺（555）。
  Conquest: when the Horde takes a planet its former owner gets marauder.504; when it is retaken, the liberator gets 516/517/518. Contacting the Khan (550) allows surrender - accepting makes us a Satrapy (551 -> announcement 552 and a garrison base 553 ten days later); a Satrapy can demand independence (554). AI empires that lose enough planets also submit by MTTH (555).
- 大可汗之死：第一次旗舰被毁时他逃脱并在180–360天后回归（见下文「大可汗战败」）；第二次被毁则身亡，所有帝国收到 marauder.510，击杀者两天后收到“寻回大可汗的王座”710。若他寿终或死于他因，则走下文「大可汗之死」的 marauder.513。两种死亡都在200–300天后进入继承。
  Death of the Khan: the first time his flagship is destroyed he escapes and returns after 180-360 days (see Great Khan Meets Defeat below); the second time he dies, everyone gets marauder.510 and the killer gets Great Khan's Throne Recovered 710 two days later. Death by age or other causes runs through marauder.513 (see The Death of the Great Khan below). Either way the succession follows after 200-300 days.
- 继承 marauder.600 随机其一：分崩离析（620，原辖地4天后收到670）、新汗国（640，10天后拆除驻军671）、新星帐汗国（660/661）、归于旧道（630，10天后670）。此后联络汗国得到 marauder.665。
  Succession marauder.600 picks one: the Horde splinters (620; former satrapies get 670 four days later), a new Khanate (640; garrisons scuttled 671 after 10 days), the New Galactic Horde (660/661), or a return to the old ways (630; 670 after 10 days). Contacting the Horde afterwards gives marauder.665.

## 分支与结局 Branches and outcomes

觉醒方式（501/526）互斥；继承四结局互斥；解放三视角互斥。550 中关于语言与信仰的提问只是对话，不改变走向。

The awakening windows (501/526) are exclusive; the four succession outcomes are exclusive; the three liberation views are exclusive. The language and faith questions in 550 are dialogue only.

## 条件与文明差异 Conditions and variants

550 正文按我方是否辖地、是否反叛、是否灭绝型帝国等分为20余段；502 对机械帝国有另一回答。observer.* 窗口是观察者模式下的同一事件。

550 has over twenty passages by whether we are a Satrapy, rebelling or genocidal; 502 has a separate reply for machines. The observer.* windows are the observer-mode versions of the same events.

## 大可汗之死 / The Death of the Great Khan

### 触发 Trigger

三个入口都汇入同一条通知 marauder.513：
Three entries lead to the same notice 513:
- marauder.511（on_monthly_pulse，common/on_actions/00_on_actions.txt:88；events/marauder_events.txt:7841-7868）：劫掠危机已开始、可汗未死亡、可汗国家由AI控制时，每月 2% 几率触发 512（98% 无事）→ 随机设置死因（中毒 / 疾病 / 暗杀 / 情人，各10）→ 513。 Monthly 2% natural death (poison, disease, assassination, concubine).
- marauder.514（marauder_scripted_effects.txt:1405）：可汗在 10800–15800 天后“死于年老”→ 513。 Old age after 10800-15800 days.
- marauder.711（on_leader_death，common/on_actions/00_on_actions.txt:2386；events/marauder_events.txt:10254-10281）：任何带 great_khan 标记的领袖死亡时补设全局标记，10 天后 712（若还没处理过）→ 当作年老死亡 → 513。 Failsafe on leader death -> 712 -> 513.

### 剧情脉络 Story outline

1. marauder.513 “大可汗之死”：向玩家国（非“可汗后裔”扮演者）通知，正文按死因标记（毒 / 病 / 刺 / 情 / 老）而变。 Notice with five cause texts.
2. 同时 200–300 天后隐藏 marauder.600 “部落的未来”（events/marauder_events.txt:9082-9142），随机一种：60 分裂为继业者（需 ≥6 个星球 → 601）、10 新汗国（需 ≥1 个星球 → 602，640 “新汗国”）、10 民主联邦（需 ≥2 个卫星国 → 603，660/661 “新银河部落”）、10 回归旧俗（仅当没有星球 → 604，630 “部落回归旧俗”）。 Aftermath notices 620 (Horde splinters), 640 (New Khanate), 660/661 (New Galactic Horde), 630 (old ways), 670/671 (satrapies end, garrisons withdrawn) belong to the second-defeat story.
   200-300 days later hidden 600 picks one fate: Diadochi (60), New Khanate (10), Democratic Federation (10), Old Ways (10, only without planets).

### 分支与结局 Branches and outcomes

- 部落未来的四种结局互斥（权重 60 / 10 / 10 / 10，有星球数门槛）。 Four exclusive fates with planet gates.
- 这些结局事件（620-671）是同一事件链，与第二次战败（marauder.509，见「大可汗之死」）共享，不在此重复。 The aftermath events are shared with the second-defeat story.

### 条件与文明差异 Conditions and variants

- 已死亡（全局标记 great_khan_dead）后不再触发 511。 Once great_khan_dead is set, 511 stops.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/marauder_events.txt, common/on_actions/00_on_actions.txt, common/scripted_effects/marauder_scripted_effects.txt
- 已核对 Checked：511、512、513、514、600、711、712 的触发与分派。
- 更正 Corrections：marauder.711（领袖死亡补漏）原是独立故事，其后果与 511 相同，现并入。
  The 711 failsafe story is merged because it ends in the same 513.
- r3-integrate（2026-10-13）：并入原 event-marauder-711（补漏路径）：on_leader_death（00_on_actions.txt:2386）触发隐藏 marauder.711（events/marauder_events.txt:10254-10281），死者带 great_khan 领袖标记时补设全局标记 great_khan_dead、清理可汗领袖，10天后 marauder.712（若尚未处理死亡：按年老死亡处理）→ 玩家通知 marauder.513，200–300天后 marauder.600 决定部落未来；与 511/514 的自然死亡路径互斥（khan_dead_event_fine 标记）。
  r3-integrate (2026-10-13): Folded in the former event-marauder-711 (failsafe path): on_leader_death (00_on_actions.txt:2386) fires hidden marauder.711 (events/marauder_events.txt:10254-10281); for a great_khan leader it sets the global flag great_khan_dead and clears the Khan leader, 10 days later marauder.712 (treats the death as old age if not yet handled) -> player notice marauder.513, 200-300 days later marauder.600 decides the horde's future; exclusive with the natural-death path of 511/514 (khan_dead_event_fine flag).

## 大可汗战败 / Great Khan Meets Defeat

### 触发 Trigger

on_ship_destroyed_victim（common/on_actions/00_on_actions.txt:1413）触发隐藏事件 marauder.505（events/marauder_events.txt:7618-7655）：觉醒的劫掠者（awakened_marauders）的大可汗旗舰所在舰队被全歼，且全局标记 great_khan_defeated_once 尚未设置。
Hidden marauder.505 runs when the Great Khan's fleet is wiped out for the first time.

### 剧情脉络 Story outline

1. 505 设标记并流放可汗，向所有玩家国发 marauder.506 “大可汗战败”（可汗并非不可战胜）。 Players are told in 506.
2. 180–360 天后全局事件国家触发隐藏 marauder.523：如果发送者仍存在 → marauder.507（创建可汗的第二支舰队和陆军）→ 玩家收到 marauder.508 “大可汗归来”（可汗的外交消息，按是否为附庸/灭绝者而三种正文）；否则玩家收到 marauder.524 “大可汗被视为已死”。
   180-360 days later hidden 523 either revives the Khan (507 -> player notice 508) or announces 524.
3. 第二次战败走 marauder.509（见“大可汗之死”的后续故事）。 The second defeat is hidden 509 (death story).

### 分支与结局 Branches and outcomes

- 508 与 524 互斥（归来 / 被视为已死）。 508 and 524 are exclusive.
- 524 的两个选项按玩家身份（普通 / 其他）出现。 524's options depend on the player.

### 条件与文明差异 Conditions and variants

- 508 的三种正文：卫星国/反叛卫星国、普通国家、灭绝类政体。 508 has three texts (satrapy, ordinary, genocidal).

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/marauder_events.txt, common/on_actions/00_on_actions.txt
- 已核对 Checked：marauder.505-508、523、524 的触发与分派。
- 不确定 Uncertain：523 中 exists = from 的 from 在脚本里是 505 的发起国；未能从文件独立证实 524 的具体出现条件（when 'from' no longer exists）。
  The exact scope of 'from' in marauder.523 was not verified.

## 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：events/marauder_events.txt:7204-9792; events/marauder_events.txt:10239-10306; events/observer_events.txt:279-460; events/nomads_events_1.txt:6127; common/on_actions/00_on_actions.txt:824-825,1412-1414
- 修正：草稿把觉醒（marauder.525）、战死与继承（509）、攻占（503）、归顺（555）、解放（515）分成五个故事，并把大可汗通讯混在掠夺者通讯菜单里；现合并为一条以大可汗为中心的故事，按觉醒→征服→死亡→继承排列。
  Correction: the draft split the awakening (marauder.525), death in battle and succession (509), conquest (503), submission (555) and liberation (515) into five stories and mixed the Khan's contact into the marauder menu; they are now one Great Khan story ordered awakening -> conquest -> death -> succession.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)
- 不确定之处：第一次战败（505/506/508/524）与寿终（511–514）属于他人负责的故事，本故事只以说明连接；建议并入本家族。
  Open questions: The first defeat (505/506/508/524) and death by age (511-514) belong to stories owned by another reviewer and are only referenced here; merging them into this family is suggested.
- 2026-12-09 并入「大可汗之死」（原 `event-marauder-511`）。
  2026-12-09 merged in "The Death of the Great Khan" (formerly `event-marauder-511`).
- 2026-12-10 并入「大可汗战败」（原 `event-marauder-505`）。
  2026-12-10 merged in "Great Khan Meets Defeat" (formerly `event-marauder-505`).
