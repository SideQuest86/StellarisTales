# 灵潜失手 / Failed Delves

- 分类 Category：C8 银河轶事 / Galactic miscellany
- DLC：Shadows of the Shroud

## 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。本遭遇只给处于世界之喰煞领域、未与其立约、也未背叛它的帝国，每个帝国一次；若该赞助者的协约已全部解锁，抽中权重×0.1。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. Only for empires in the domain of the Eater of Worlds, without a covenant with it and without having betrayed it; once per empire; weight ×0.1 once all of that patron's accords are unlocked.

## 剧情脉络 Story outline

黑暗中一个存在问我们看到了什么。

In the darkness a presence asks what we see.

## 分支与结局 Branches and outcomes

“燃烧的世界”→3001：喰煞契合度+100；“盛典”→3002：喰煞契合度−200；“不确定”→3003：下次潜入冷却减半。三者都给一级泽珞奖励。

"A world that burns" → 3001: Eater attunement +100; "a celebration" → 3002: Eater attunement −200; "unsure" → 3003: next delve cooldown halved. All three give a tier-1 zro reward.

## 条件与文明差异 Conditions and variants

## 垂涎之饥 / Salivating Hunger

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。本遭遇只给处于世界之喰煞领域、未与其立约、也未背叛它的帝国，每个帝国一次；若该赞助者的协约已全部解锁，抽中权重×0.1。另需我们对某个舰队实力弱于我们的帝国拥有宣称。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. Only for empires in the domain of the Eater of Worlds, without a covenant with it and without having betrayed it; once per empire; weight ×0.1 once all of that patron's accords are unlocked. Also requires a claim on territory of an empire whose fleet power is below ours.

### 剧情脉络 Story outline

饥饿的幻象吞噬心智，声音催促我们撕碎猎物。

Visions of ravenous hunger overwhelm us; a voice urges us to rend the prey.

### 分支与结局 Branches and outcomes

“斩断锁链”→3006：对一个有宣称且较弱的帝国发动征服战争，喰煞契合度+100，并随机获得一项持续1800天的军事加成（护盾/武器/射速/闪避/修复/士气）；“抵抗饥饿”→3007：一级泽珞，喰煞契合度−200。

"Break the chains" → 3006: declares a conquest war on a weaker empire we have claims on, Eater attunement +100 and one random 1,800-day military boon (shields/weapons/fire rate/evasion/repair/morale); "resist" → 3007: tier-1 zro, Eater attunement −200.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:4284-4446`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

## 献祭之宴 / Sacrificial Feast

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。本遭遇只给处于世界之喰煞领域、未与其立约、也未背叛它的帝国，每个帝国一次；若该赞助者的协约已全部解锁，抽中权重×0.1。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. Only for empires in the domain of the Eater of Worlds, without a covenant with it and without having betrayed it; once per empire; weight ×0.1 once all of that patron's accords are unlocked.

### 剧情脉络 Story outline

粗粝的声音要求献上我们的子民。

A coarse voice demands our people as an offering.

### 分支与结局 Branches and outcomes

“吞噬”：献祭1个人口（人口≥2000时献祭2个），→3011（高概率恩赐）：二级泽珞，喰煞契合度+50；“团结”→3012（低概率恩赐）：一级团结，喰煞契合度−100。

"Consume": sacrifices 1 pop (2 if we have ≥ 2,000 pops) → 3011 (high boon chance): tier-2 zro, Eater attunement +50; "Unite" → 3012 (low boon chance): tier-1 unity, Eater attunement −100.

### 条件与文明差异 Conditions and variants

正文按石头/机械与有机帝国不同。

Text differs for lithoid/machine and organic empires.

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:4450-4588`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

## 转瞬幻视 / Transient Visions

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。本遭遇只给处于生命之织缕领域、未与其立约、也未背叛它的帝国，每个帝国一次；若该赞助者的协约已全部解锁，抽中权重×0.1。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. Only for empires in the domain of the Composer of Strands, without a covenant with it and without having betrayed it; once per empire; weight ×0.1 once all of that patron's accords are unlocked.

### 剧情脉络 Story outline

一个奇怪的存在问我们所见何物。

A strange presence asks what we saw.

### 分支与结局 Branches and outcomes

“生机勃勃的森林”→3016：织缕契合度+100；“废土”→3017：织缕契合度−200；“不确定”→3018：下次潜入冷却减半。均有一级泽珞。

"A forest" → 3016: Composer attunement +100; "a wasteland" → 3017: Composer attunement −200; "unsure" → 3018: next delve cooldown halved. All give tier-1 zro.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:4592-4721`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

## 诱人的保护 / Tempting Conservation

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。本遭遇只给处于生命之织缕领域、未与其立约、也未背叛它的帝国，每个帝国一次；若该赞助者的协约已全部解锁，抽中权重×0.1。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. Only for empires in the domain of the Composer of Strands, without a covenant with it and without having betrayed it; once per empire; weight ×0.1 once all of that patron's accords are unlocked.

### 剧情脉络 Story outline

被雾气缠住的未知生物，命运的绳索让我们选择一头。

An unknown creature is strangled by mist; we must choose which end of fate's rope to pull.

### 分支与结局 Branches and outcomes

“放出生物”（非嗜杀）→3021：一颗星球获得温顺动物修正，织缕契合度+50；“抓住它”→3022：二级泽珞，器具契合度+100；“吞噬它”（仅嗜杀）→3023：二级泽珞，喰煞契合度+50。

"Release" (not homicidal) → 3021: a planet gains Docile Fauna, Composer attunement +50; "capture" → 3022: tier-2 zro, Instrument attunement +100; "consume" (homicidal only) → 3023: tier-2 zro, Eater attunement +50.

### 条件与文明差异 Conditions and variants

吞噬虫群的“吞噬”选项文字不同。

The consume option has different wording for Devouring Swarms.

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:4725-4877`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

## 变化地景 / Morphing Landscapes

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。本遭遇只给处于生命之织缕领域、未与其立约、也未背叛它的帝国，每个帝国一次；若该赞助者的协约已全部解锁，抽中权重×0.1。另需正在进行星球改造。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. Only for empires in the domain of the Composer of Strands, without a covenant with it and without having betrayed it; once per empire; weight ×0.1 once all of that patron's accords are unlocked. Also requires an ongoing terraforming.

### 剧情脉络 Story outline

风景无序地变幻，声音嘲笑这种混乱。

Landscapes writhe chaotically; a voice mocks the disorder.

### 分支与结局 Branches and outcomes

“让自然低头”→3026：一级泽珞，织缕契合度−200；“任由无序繁盛”→3027：正在改造的星球随机获得一项正面修正和一项负面修正，织缕契合度+100。

"Bend nature to our will" → 3026: tier-1 zro, Composer attunement −200; "let disorder flourish" → 3027: the terraforming planet gains one random positive and one random negative modifier, Composer attunement +100.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:4881-5148`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

## 黑暗中的棱镜 / Prism in the Darkness

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。本遭遇只给处于魂灵之月窠领域、未与其立约、也未背叛它的帝国，每个帝国一次；若该赞助者的协约已全部解锁，抽中权重×0.1。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. Only for empires in the domain of the Cradle of Souls, without a covenant with it and without having betrayed it; once per empire; weight ×0.1 once all of that patron's accords are unlocked.

### 剧情脉络 Story outline

棱镜折射出模糊的影像，存在问我们看到了什么。

A prism refracts a murky image; the presence asks what we saw.

### 分支与结局 Branches and outcomes

“众声汇聚”→3031：月窠契合度+100；“战斗屠戮”→3032：月窠契合度−200；“不确定”→3033：下次潜入冷却减半。均有一级泽珞。

"A conference of voices" → 3031: Cradle attunement +100; "the carnage of battle" → 3032: Cradle attunement −200; "unsure" → 3033: next delve cooldown halved. All give tier-1 zro.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:5152-5281`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

## 影争暗斗 / Shadow Brawl

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。本遭遇只给处于魂灵之月窠领域、未与其立约、也未背叛它的帝国，每个帝国一次；若该赞助者的协约已全部解锁，抽中权重×0.1。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. Only for empires in the domain of the Cradle of Souls, without a covenant with it and without having betrayed it; once per empire; weight ×0.1 once all of that patron's accords are unlocked.

### 剧情脉络 Story outline

两个实体在虚境中缠斗，一个意识要求我们给出良方。

Two entities clash; a consciousness demands a remedy.

### 分支与结局 Branches and outcomes

“对话铸就理解”（非嗜杀）→3036：三级团结，月窠契合度+100；“妥协即软弱”→3037：一级泽珞，月窠契合度−200（嗜杀与非嗜杀帝国各有一个同名选项）。

"Dialogue fosters understanding" (not homicidal) → 3036: tier-3 unity, Cradle attunement +100; "compromise is weakness" → 3037: tier-1 zro, Cradle attunement −200 (two same-key options exist, one for homicidal and one for other empires).

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:5285-5399`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

## 未见之景 / Sights Unseen

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。本遭遇只给处于渴求之器具领域、未与其立约、也未背叛它的帝国，每个帝国一次；若该赞助者的协约已全部解锁，抽中权重×0.1。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. Only for empires in the domain of the Instrument of Desire, without a covenant with it and without having betrayed it; once per empire; weight ×0.1 once all of that patron's accords are unlocked.

### 剧情脉络 Story outline

黑色液面上闪过一座金色山峰。

A golden peak flickers across a black pool.

### 分支与结局 Branches and outcomes

“等待开采的采石场”→3041：器具契合度+100；“应当保护的自然”→3042：器具契合度−200；“不确定”→3043：下次潜入冷却减半。均有一级泽珞。

"A quarry" → 3041: Instrument attunement +100; "nature to be preserved" → 3042: Instrument attunement −200; "unsure" → 3043: next delve cooldown halved. All give tier-1 zro.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:5403-5532`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

## 发光内核 / Luminous Kernel

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。本遭遇只给处于渴求之器具领域、未与其立约、也未背叛它的帝国，每个帝国一次；若该赞助者的协约已全部解锁，抽中权重×0.1。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. Only for empires in the domain of the Instrument of Desire, without a covenant with it and without having betrayed it; once per empire; weight ×0.1 once all of that patron's accords are unlocked.

### 剧情脉络 Story outline

一棵奇异之树底部有发光的内核，声音催促我们夺取。

A strange tree holds a luminous kernel; a voice urges us to take it.

### 分支与结局 Branches and outcomes

“取出来”→3046：境内一颗星球（游牧帝国为驿站星系中的星球）获得10矿物矿藏，器具契合度+100；“保持原样”→3047：一级泽珞，器具契合度−200。

"Extract it" → 3046: a planet in our borders (for nomads, at a waystation system) gains a 10-mineral deposit, Instrument attunement +100; "leave it" → 3047: tier-1 zro, Instrument attunement −200.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:5536-5668`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

## 分裂刺耳 / Fractious Cacophonies

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。本遭遇随当前所在的主要赞助者领域（喰煞/织缕/月窠/器具）改变文本；不能与该赞助者已立约；对每位赞助者各可发生一次，且触发后30年内不会再次出现。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. The text follows the current major-patron domain (Eater/Composer/Cradle/Instrument); not with a covenant with that patron; it can occur once per patron and not again within 30 years.

### 剧情脉络 Story outline

刺耳的喧嚣要求我们的注意，内容随所在领域而变（痛苦、野性、众声、工厂）。

A roaring cacophony demands attention; its content follows the domain (pain, wilderness, voices, factories).

### 分支与结局 Branches and outcomes

“陪伴其畔”→3051（中概率恩赐）：所在领域赞助者契合度+100；“转身拒绝”→3052：一级泽珞，下次潜入冷却减半。

"Stay with it" → 3051 (medium boon chance): +100 attunement to the domain patron; "turn away" → 3052: tier-1 zro, next delve cooldown halved.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:5672-5856`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

## 预知幻景 / Prophetic Visions

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。本遭遇随当前所在的主要赞助者领域（喰煞/织缕/月窠/器具）改变文本；不能与该赞助者已立约；对每位赞助者各可发生一次，且触发后30年内不会再次出现。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. The text follows the current major-patron domain (Eater/Composer/Cradle/Instrument); not with a covenant with that patron; it can occur once per patron and not again within 30 years.

### 剧情脉络 Story outline

阴郁中浮现带着我们旗帜的预言景象。

In the gloom a prophetic vista bearing our flag appears.

### 分支与结局 Branches and outcomes

“稳住幻景”→3056（中概率恩赐）：领域赞助者契合度+100；拒绝（机械/有机文字不同）→3057：一级泽珞，下次潜入冷却减半。

"Hold the vision" → 3056 (medium boon chance): +100 attunement to the domain patron; reject (machine/organic wording) → 3057: tier-1 zro, next delve cooldown halved.

### 条件与文明差异 Conditions and variants

器具领域对“无情实业家”帝国另有文本。

The Instrument domain has a separate text for relentless industrialist empires.

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:5860-6060`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

## 虚空之间 / Betwixt the Void

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。本遭遇随当前所在的主要赞助者领域（喰煞/织缕/月窠/器具）改变文本；不能与该赞助者已立约；对每位赞助者各可发生一次，且触发后30年内不会再次出现。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. The text follows the current major-patron domain (Eater/Composer/Cradle/Instrument); not with a covenant with that patron; it can occur once per patron and not again within 30 years.

### 剧情脉络 Story outline

意识被困在递归的潮汐中，一个声音要我们屈从。

Our consciousness is trapped in a recursive tide; a voice bids us submit.

### 分支与结局 Branches and outcomes

“服从”→3061（高概率恩赐）：一位非统治者领袖被卷入虚境而离开，领域赞助者契合度+100；5年后 3063 该领袖带着“虚境扭曲”特质归来。“抵抗”→3062（低概率恩赐）：领域赞助者契合度−200。

"Submit" → 3061 (high boon chance): a non-ruler leader is taken into the Shroud and leaves, +100 attunement to the domain patron; 5 years later 3063 returns that leader with the Shroud-Warped trait. "Resist" → 3062 (low boon chance): −200 attunement.

### 条件与文明差异 Conditions and variants

机械帝国开场文字不同。

Machine empires get a different opening paragraph.

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:6064-6394`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

## 获赐圣杯 / A Bidden Chalice

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。本遭遇随当前所在的主要赞助者领域（喰煞/织缕/月窠/器具）改变文本；不能与该赞助者已立约；对每位赞助者各可发生一次，且触发后30年内不会再次出现。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. The text follows the current major-patron domain (Eater/Composer/Cradle/Instrument); not with a covenant with that patron; it can occur once per patron and not again within 30 years.

### 剧情脉络 Story outline

一盏圣杯诱使我们饮下，随后要求我们屈服。

A chalice compels us to drink, then to submit.

### 分支与结局 Branches and outcomes

饮下/处理→3066（高概率恩赐）：一级泽珞、二级三系研究，领域赞助者契合度+100；“清除”→3067（低概率恩赐）：四级团结，契合度−200。

"Drink/process" → 3066 (high boon chance): tier-1 zro and tier-2 research in all three fields, +100 attunement; "expunge" → 3067 (low boon chance): tier-4 unity, −200 attunement.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:6433-6738`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

## 变化的画布 / Canvas of Changes

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。本遭遇随当前所在的主要赞助者领域（喰煞/织缕/月窠/器具）改变文本；不能与该赞助者已立约；对每位赞助者各可发生一次，且触发后30年内不会再次出现。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. The text follows the current major-patron domain (Eater/Composer/Cradle/Instrument); not with a covenant with that patron; it can occur once per patron and not again within 30 years.

### 剧情脉络 Story outline

一个存在展示领域幻景，要我们为吸引我们的力量命名。

A presence shows visions of its domain and asks us to name the force that grips us.

### 分支与结局 Branches and outcomes

选项文字随领域变化。接受→3071（高概率恩赐）：一级泽珞，契合度+100；另一选项→3072（低概率恩赐）：一级泽珞，下次潜入冷却减半，契合度−100。

Option wording follows the domain. Accept → 3071 (high boon chance): tier-1 zro, +100 attunement; the other → 3072 (low boon chance): tier-1 zro, next delve cooldown halved, −100 attunement.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:6742-7065`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

## 灵能冲突 / Psionic Conflict

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。要求尚未拥有或可研究“泽珞发射器”，且处于某位尚未立约的主要赞助者领域；此前非组件类潜入越多、或最近一次组件潜入失败，抽中权重越高。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. Requires not having (or having as an option) the Zro Launcher technology, and being in the domain of a major patron without a covenant; its weight grows with previous non-component delves and after a recent failed component delve.

### 剧情脉络 Story outline

我们处在一场灵能冲突的边缘。

We are on the edge of a psionic conflict.

### 分支与结局 Branches and outcomes

“忍耐并观察”：60（+灵能光环/光环增强科技加成）→3101 成功，获得泽珞发射器研究选项；40（持有泽珞水晶遗珍时×0.5）→3102 失败：两座随机建筑被毁，30年内不再出现。“离开虚境”：下次潜入冷却减半。

"Endure and observe": 60 (+ bonus from Psionic Aura / Aura Intensification) → 3101 success, Zro Launcher becomes a research option; 40 (×0.5 with the Zro Crystal relic) → 3102 failure: two random buildings are wrecked and it cannot recur for 30 years. "Exit the Shroud": next delve cooldown halved.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:7069-7215`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`; `common/script_values (delve_success_chance_from_techs, non_component_delve_roll)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

## 灵能之路 / Psychic Pathways

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。要求尚未拥有或可研究“灵能闪电”，且处于某位尚未立约的主要赞助者领域；此前非组件类潜入越多、或最近一次组件潜入失败，抽中权重越高。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. Requires not having (or having as an option) Psionic Lightning, and being in the domain of a major patron without a covenant; its weight grows with previous non-component delves and after a recent failed component delve.

### 剧情脉络 Story outline

燃烧的迷宫在虚境中闪现，每条路都诱人探索。

A burning labyrinth of pathways flashes into being.

### 分支与结局 Branches and outcomes

“接受挑战”：60→3106 成功，获得灵能闪电研究选项；40→3107 失败：1800天团结减益，30年内不再出现。“离开虚境”：下次潜入冷却减半。

"Run the gauntlet": 60 → 3106 success, Psionic Lightning becomes a research option; 40 → 3107 failure: an 1,800-day unity penalty, no recurrence for 30 years. "Exit": next delve cooldown halved.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:7219-7386`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

## 精神光矛 / Psychic Lance

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。要求尚未拥有或可研究“灵能干扰器”，且处于某位尚未立约的主要赞助者领域；此前非组件类潜入越多、或最近一次组件潜入失败，抽中权重越高。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. Requires not having (or having as an option) the Psionic Disruptor, and being in the domain of a major patron without a covenant; its weight grows with previous non-component delves and after a recent failed component delve.

### 剧情脉络 Story outline

一道异常稳定的灵能光束延伸入虚空。

A uniquely stable beam of psionic energy stretches into the void.

### 分支与结局 Branches and outcomes

“逗留片刻”：60→3111 成功，获得灵能干扰器研究选项；40→3112 失败：灵能者恢复期修正（机械/蜂巢/其他三版）1800天，30年内不再出现。“离开虚境”：冷却减半。

"Stay a while": 60 → 3111 success, Psionic Disruptor becomes a research option; 40 → 3112 failure: a recovering-telepaths modifier (machine/hive/other) for 1,800 days, no recurrence for 30 years. "Exit": cooldown halved.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:7557-7714`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

## 灵能轰炸 / Psionic Bombardment

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。要求尚未拥有或可研究“灵能轰炸机”，且处于某位尚未立约的主要赞助者领域；此前非组件类潜入越多、或最近一次组件潜入失败，抽中权重越高。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. Requires not having (or having as an option) Psionic Bombers, and being in the domain of a major patron without a covenant; its weight grows with previous non-component delves and after a recent failed component delve.

### 剧情脉络 Story outline

强烈的痉挛穿过虚境，威胁着我们的灵能者。

Powerful convulsions threaten to overwhelm our telepaths.

### 分支与结局 Branches and outcomes

“弄明白”：60→3116 成功，获得灵能轰炸机研究选项；40→3117 失败：灵能冲击修正1800天（机械/蜂巢/其他），30年内不再出现。“离开虚境”：冷却减半。

"We must find out": 60 → 3116 success, Psionic Bombers become a research option; 40 → 3117 failure: a psionic-shock modifier for 1,800 days (machine/hive/other), no recurrence for 30 years. "Exit": cooldown halved.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:7389-7553`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

## 遥远回声 / A Distant Echo

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。要求曾潜入虚境、尚未与四位主要赞助者中任何一位建立接触，并持有至少2000能量与500泽珞；20年内不重复。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. Requires earlier delves, no contact yet with any of the four major patrons, and at least 2,000 energy and 500 zro; not again within 20 years.

### 剧情脉络 Story outline

我们感到庞大力量的共鸣，可用泽珞直接接触其中一位。

We feel the resonance of vast powers; zro would let our telepaths reach one of them directly.

### 分支与结局 Branches and outcomes

四个选项分别对应织缕、喰煞、器具、月窠（尚未接触者才显示）：各花费2000能量与500泽珞，对该赞助者契合度+400，然后 3125“遥远回声”（共享结局窗口）。也可直接离开。

Four options for the Composer, Eater, Instrument and Cradle (shown only if not yet contacted): each costs 2,000 energy and 500 zro, gives +400 attunement to that patron, then 3125 (shared closing window). Or leave.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:7716-7850`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

## 新的活力 / Animatus

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。要求与小赞助者“抟土之塑师”已完成接触、未在“自寻出路”、处于月窠或织缕领域之一，每个帝国一次。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. Requires completed contact with the minor patron Animator of Clay, not forging its own path, and being in the domain of the Cradle or the Composer; once per empire.

### 剧情脉络 Story outline

抟土之塑师让舰队中的“幽灵”苏醒。

The Animator of Clay stirs the ghosts within our fleets.

### 分支与结局 Branches and outcomes

唯一选项：解锁法令“新的活力”。

Only option: unlocks the edict Animatus.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:7854-7886`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

## 禁制之意 / Will of Temperance

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。要求与小赞助者“位面之外客”已完成接触、未在“自寻出路”、处于月窠或织缕领域之一，每个帝国一次。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. Requires completed contact with the minor patron the Outsider, not forging its own path, and being in the domain of the Cradle or the Composer; once per empire.

### 剧情脉络 Story outline

位面之外客发出警告——它自称第一个来到这里的人，被认出可能是泽珞族的“先知”。

The Outsider warns us; it may be recognised as the Zroni "Prophet".

### 分支与结局 Branches and outcomes

唯一选项：解锁法令“禁制之意”。

Only option: unlocks the edict Will of Temperance.

### 条件与文明差异 Conditions and variants

正文按是否见过泽珞族、是否曾放任他们而不同。

Text varies by whether we met the Zroni or left them to their fate.

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:7889-7935`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

## 思想游戏 / Thoughtplay

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。要求与小赞助者“黄金之幻梦”已完成接触、未在“自寻出路”、处于月窠或器具领域之一，每个帝国一次。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. Requires completed contact with the minor patron the Golden Dream, not forging its own path, and being in the domain of the Cradle or the Instrument; once per empire.

### 剧情脉络 Story outline

我们发现自己身处黄金之幻梦的一局游戏。

We find ourselves inside a game of the Golden Dream.

### 分支与结局 Branches and outcomes

唯一选项：解锁法令“闲适之意”。

Only option: unlocks the edict Will of Distraction.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:7938-7970`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

## 时之沙 / Sands of Time

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。要求与小赞助者“无尽之潮汐”已完成接触、未在“自寻出路”、处于喰煞或织缕领域之一，每个帝国一次。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. Requires completed contact with the minor patron the Endless Tide, not forging its own path, and being in the domain of the Eater or the Composer; once per empire.

### 剧情脉络 Story outline

无尽之潮汐侵蚀一切又重新沉积。

The Endless Tide erodes all and redeposits it anew.

### 分支与结局 Branches and outcomes

唯一选项：解锁法令“无崖之意”。

Only option: unlocks the edict Will of Endless.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:7973-8005`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

## 重塑 / Reformed

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。要求与小赞助者“苍茫之层峦”已完成接触、未在“自寻出路”、处于喰煞或织缕领域之一，每个帝国一次。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. Requires completed contact with the minor patron the Pale Mountain, not forging its own path, and being in the domain of the Eater or the Composer; once per empire.

### 剧情脉络 Story outline

苍茫之层峦让我们看到一艘受损舰船被修复。

The Pale Mountain shows a damaged vessel being restored.

### 分支与结局 Branches and outcomes

唯一选项：解锁法令“重生之意”。

Only option: unlocks the edict Will of Rebirth.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:8008-8040`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

## 节制之力 / The Strength of Abstention

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。要求与小赞助者“空洞之点尖”已完成接触、未在“自寻出路”、处于月窠或器具领域之一，每个帝国一次。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. Requires completed contact with the minor patron the Hollow Point, not forging its own path, and being in the domain of the Cradle or the Instrument; once per empire.

### 剧情脉络 Story outline

空洞之点尖展示无为的力量。

The Hollow Point reveals the quiet strength of abstention.

### 分支与结局 Branches and outcomes

唯一选项：提示称所有领袖获得延长寿命特质（+40年）；脚本实际只给带灵能特质的领袖。

Only option: the tooltip says all leaders gain the Increased Lifespan trait (+40 years); the script only gives it to leaders with a psionic trait.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:8043-8086`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

不确定 / Uncertain:

- Tooltip says all leaders; the effect is limited to has_psionic_leader_trait = yes (events/shroud_events.txt:8074-8083).

## 由乱到治 / Chaos into Order

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。要求与小赞助者“空置之御座”已完成接触、未在“自寻出路”、处于喰煞或器具领域之一，每个帝国一次。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. Requires completed contact with the minor patron the Vacant Throne, not forging its own path, and being in the domain of the Eater or the Instrument; once per empire.

### 剧情脉络 Story outline

空置之御座驯服了混乱的灵能。

The Vacant Throne tames chaotic psionic energy.

### 分支与结局 Branches and outcomes

唯一选项：解锁法令“秩序之意”。

Only option: unlocks the edict Will of Order.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:8089-8121`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

## 无限加速 / Infinite Acceleration

- DLC：Shadows of the Shroud

### 如何开始 How it starts

潜入虚境但没有找到其他事件（on_patron_delve_failed）时，从28个权重各为100的遭遇（另有权重1的 utopia.3002 兜底）中随机抽取一个满足条件的；每次潜入失败只出现一个遭遇，不会依次经历全部。要求与小赞助者“幽黑之长河”已完成接触、未在“自寻出路”、处于喰煞或器具领域之一，每个帝国一次。

When a Shroud delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random from 28 candidates of weight 100 each (plus utopia.3002 at weight 1 as fallback); each failed delve shows one encounter, never all of them in sequence. Requires completed contact with the minor patron the Black River, not forging its own path, and being in the domain of the Eater or the Instrument; once per empire.

### 剧情脉络 Story outline

幽黑之长河让我们以不可理解的速度奔向终局。

The Black River hurls us towards a finality we cannot grasp.

### 分支与结局 Branches and outcomes

唯一选项：解锁法令“永动之意”。

Only option: unlocks the edict Will of Motion.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:8124-8156`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.

## 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:4151-4280`; `common/on_actions/00_on_actions.txt:5819-5854 (on_patron_delve_failed: 28 events × 100, utopia.3002 × 1)`; `common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114 (attunement ±50/100/200; 30-year retrigger 10800 days)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
对照原文核实了触发、选项与回复事件；草稿结构正确（选项→各自的回复窗口，互斥）。本遭遇与同池其他遭遇相互独立，不应串成一条故事。

Trigger, options and reply events were checked against the source; the draft structure is right (each option → its own reply window, mutually exclusive). This encounter is independent of the others in the pool and must not be chained with them.
- 2026-12-10 并入「垂涎之饥」（原 `event-shroud-3005`）。
  2026-12-10 merged in "Salivating Hunger" (formerly `event-shroud-3005`).
- 2026-12-10 并入「献祭之宴」（原 `event-shroud-3010`）。
  2026-12-10 merged in "Sacrificial Feast" (formerly `event-shroud-3010`).
- 2026-12-10 并入「转瞬幻视」（原 `event-shroud-3015`）。
  2026-12-10 merged in "Transient Visions" (formerly `event-shroud-3015`).
- 2026-12-10 并入「诱人的保护」（原 `event-shroud-3020`）。
  2026-12-10 merged in "Tempting Conservation" (formerly `event-shroud-3020`).
- 2026-12-10 并入「变化地景」（原 `event-shroud-3025`）。
  2026-12-10 merged in "Morphing Landscapes" (formerly `event-shroud-3025`).
- 2026-12-10 并入「黑暗中的棱镜」（原 `event-shroud-3030`）。
  2026-12-10 merged in "Prism in the Darkness" (formerly `event-shroud-3030`).
- 2026-12-10 并入「影争暗斗」（原 `event-shroud-3035`）。
  2026-12-10 merged in "Shadow Brawl" (formerly `event-shroud-3035`).
- 2026-12-10 并入「未见之景」（原 `event-shroud-3040`）。
  2026-12-10 merged in "Sights Unseen" (formerly `event-shroud-3040`).
- 2026-12-10 并入「发光内核」（原 `event-shroud-3045`）。
  2026-12-10 merged in "Luminous Kernel" (formerly `event-shroud-3045`).
- 2026-12-10 并入「分裂刺耳」（原 `event-shroud-3050`）。
  2026-12-10 merged in "Fractious Cacophonies" (formerly `event-shroud-3050`).
- 2026-12-10 并入「预知幻景」（原 `event-shroud-3055`）。
  2026-12-10 merged in "Prophetic Visions" (formerly `event-shroud-3055`).
- 2026-12-10 并入「虚空之间」（原 `event-shroud-3060`）。
  2026-12-10 merged in "Betwixt the Void" (formerly `event-shroud-3060`).
- 2026-12-10 并入「获赐圣杯」（原 `event-shroud-3065`）。
  2026-12-10 merged in "A Bidden Chalice" (formerly `event-shroud-3065`).
- 2026-12-10 并入「变化的画布」（原 `event-shroud-3070`）。
  2026-12-10 merged in "Canvas of Changes" (formerly `event-shroud-3070`).
- 2026-12-10 并入「灵能冲突」（原 `event-shroud-3100`）。
  2026-12-10 merged in "Psionic Conflict" (formerly `event-shroud-3100`).
- 2026-12-10 并入「灵能之路」（原 `event-shroud-3105`）。
  2026-12-10 merged in "Psychic Pathways" (formerly `event-shroud-3105`).
- 2026-12-10 并入「精神光矛」（原 `event-shroud-3110`）。
  2026-12-10 merged in "Psychic Lance" (formerly `event-shroud-3110`).
- 2026-12-10 并入「灵能轰炸」（原 `event-shroud-3115`）。
  2026-12-10 merged in "Psionic Bombardment" (formerly `event-shroud-3115`).
- 2026-12-10 并入「遥远回声」（原 `event-shroud-3120`）。
  2026-12-10 merged in "A Distant Echo" (formerly `event-shroud-3120`).
- 2026-12-10 并入「新的活力」（原 `event-shroud-3200`）。
  2026-12-10 merged in "Animatus" (formerly `event-shroud-3200`).
- 2026-12-10 并入「禁制之意」（原 `event-shroud-3210`）。
  2026-12-10 merged in "Will of Temperance" (formerly `event-shroud-3210`).
- 2026-12-10 并入「思想游戏」（原 `event-shroud-3220`）。
  2026-12-10 merged in "Thoughtplay" (formerly `event-shroud-3220`).
- 2026-12-10 并入「时之沙」（原 `event-shroud-3230`）。
  2026-12-10 merged in "Sands of Time" (formerly `event-shroud-3230`).
- 2026-12-10 并入「重塑」（原 `event-shroud-3240`）。
  2026-12-10 merged in "Reformed" (formerly `event-shroud-3240`).
- 2026-12-10 并入「节制之力」（原 `event-shroud-3250`）。
  2026-12-10 merged in "The Strength of Abstention" (formerly `event-shroud-3250`).
- 2026-12-10 并入「由乱到治」（原 `event-shroud-3260`）。
  2026-12-10 merged in "Chaos into Order" (formerly `event-shroud-3260`).
- 2026-12-10 并入「无限加速」（原 `event-shroud-3270`）。
  2026-12-10 merged in "Infinite Acceleration" (formerly `event-shroud-3270`).
