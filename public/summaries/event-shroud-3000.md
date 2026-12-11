# 灵潜失手 / Failed Delves

- 分类 Category：C8 银河轶事 / Galactic miscellany
- DLC：Shadows of the Shroud

## 如何开始 How it starts

这是一个遭遇池：28 个遭遇（本故事“黑暗中一个存在”及并入的 27 个遭遇），每个权重 100，另有权重 1 的 utopia.3002 兜底。潜入虚境但没有找到其他事件（on_patron_delve_failed）时，随机抽取一个满足条件的遭遇；每次潜入失败只出现一个，不会依次经历全部。每个遭遇都只给特定条件的帝国，多数每个帝国一次；若该赞助者的协约已全部解锁，抽中权重×0.1。各遭遇的条件见下文。所有遭遇彼此独立，不应串成一条故事。
This is one encounter pool: 28 encounters (this story, "A presence in the darkness", plus the 27 merged ones), each weight 100, with utopia.3002 at weight 1 as fallback. When a delve finds nothing else (on_patron_delve_failed), one eligible encounter is drawn at random; each failed delve shows one, never all in sequence. Each encounter is limited to empires meeting its own conditions, mostly once per empire; once all of a patron's accords are unlocked its weight is ×0.1. Each encounter's conditions are listed below. The encounters are independent and must not be chained.

## 剧情脉络 Story outline

按所需的领域或赞助者分组。每个遭遇的选项与结果见下文“分支与结局”。
Grouped by the domain or patron each encounter needs. Options and results are under "Branches and outcomes".

- **喰煞领域（世界之喰煞 Eater of Worlds）**：
- **Eater of Worlds domain**:
  - **黑暗中一个存在（3000，本故事）**：一个存在问我们看到了什么。
  - **A presence in the darkness (3000, this story)**: a presence asks what we saw.
  - **垂涎之饥（3005，Salivating Hunger）**：饥饿的幻象吞噬心智，声音催促我们撕碎猎物。需对某个舰队实力弱于我们的帝国拥有宣称。
  - **Salivating Hunger (3005)**: visions of ravenous hunger; a voice urges us to rend the prey. Needs a claim on an empire with weaker fleet power.
  - **献祭之宴（3010，Sacrificial Feast）**：粗粝的声音要求献上我们的子民。
  - **Sacrificial Feast (3010)**: a coarse voice demands our people as an offering.
- **织缕领域（生命之织缕 Composer of Strands）**：
- **Composer of Strands domain**:
  - **转瞬幻视（3015，Transient Visions）**：一个奇怪的存在问我们所见何物。
  - **Transient Visions (3015)**: a strange presence asks what we saw.
  - **诱人的保护（3020，Tempting Conservation）**：被雾气缠住的未知生物，命运的绳索让我们选择一头。
  - **Tempting Conservation (3020)**: an unknown creature strangled by mist; we choose which end of fate's rope to pull.
  - **变化地景（3025，Morphing Landscapes）**：风景无序地变幻，声音嘲笑这种混乱。需正在进行星球改造。
  - **Morphing Landscapes (3025)**: landscapes writhe chaotically; a voice mocks the disorder. Needs an ongoing terraforming.
- **月窠领域（魂灵之月窠 Cradle of Souls）**：
- **Cradle of Souls domain**:
  - **黑暗中的棱镜（3030，Prism in the Darkness）**：棱镜折射出模糊的影像，存在问我们看到了什么。
  - **Prism in the Darkness (3030)**: a prism refracts a murky image; the presence asks what we saw.
  - **影争暗斗（3035，Shadow Brawl）**：两个实体在虚境中缠斗，一个意识要求我们给出良方。
  - **Shadow Brawl (3035)**: two entities clash; a consciousness demands a remedy.
- **器具领域（渴求之器具 Instrument of Desire）**：
- **Instrument of Desire domain**:
  - **未见之景（3040，Sights Unseen）**：黑色液面上闪过一座金色山峰。
  - **Sights Unseen (3040)**: a golden peak flickers across a black pool.
  - **发光内核（3045，Luminous Kernel）**：一棵奇异之树底部有发光的内核，声音催促我们夺取。
  - **Luminous Kernel (3045)**: a strange tree holds a luminous kernel; a voice urges us to take it.
- **任一主要赞助者领域（文本随当前领域改变；不能与该赞助者已立约；每位赞助者各一次，30年内不再出现）**：
- **Any major patron's domain (text follows the current domain; not with a covenant with that patron; once per patron, not again within 30 years)**:
  - **分裂刺耳（3050，Fractious Cacophonies）**：刺耳的喧嚣要求我们的注意，内容随领域变（痛苦、野性、众声、工厂）。
  - **Fractious Cacophonies (3050)**: a roaring cacophony demands attention; its content follows the domain (pain, wilderness, voices, factories).
  - **预知幻景（3055，Prophetic Visions）**：阴郁中浮现带着我们旗帜的预言景象。
  - **Prophetic Visions (3055)**: in the gloom a prophetic vista bearing our flag appears.
  - **虚空之间（3060，Betwixt the Void）**：意识被困在递归的潮汐中，一个声音要我们屈从。
  - **Betwixt the Void (3060)**: our consciousness is trapped in a recursive tide; a voice bids us submit.
  - **获赐圣杯（3065，A Bidden Chalice）**：一盏圣杯诱使我们饮下，随后要求我们屈服。
  - **A Bidden Chalice (3065)**: a chalice compels us to drink, then to submit.
  - **变化的画布（3070，Canvas of Changes）**：一个存在展示领域幻景，要我们为吸引我们的力量命名。
  - **Canvas of Changes (3070)**: a presence shows visions of its domain and asks us to name the force that grips us.
- **灵能系（尚未拥有对应技术，且处于某位尚未立约的主要赞助者领域；此前非组件类潜入越多，或最近一次组件潜入失败，权重越高）**：
- **Psionic series (the matching technology not yet held; in the domain of a major patron without a covenant; weight rises with earlier non-component delves and after a recent failed component delve)**:
  - **灵能冲突（3100，Psionic Conflict）**：需尚未拥有或可研究“泽珞发射器”。我们处在一场灵能冲突的边缘。
  - **Psionic Conflict (3100)**: needs the Zro Launcher not yet held (or as an option). We are on the edge of a psionic conflict.
  - **灵能之路（3105，Psychic Pathways）**：需尚未拥有或可研究“灵能闪电”。燃烧的迷宫在虚境中闪现。
  - **Psychic Pathways (3105)**: needs Psionic Lightning not yet held (or as an option). A burning labyrinth of pathways flashes into being.
  - **精神光矛（3110，Psychic Lance）**：需尚未拥有或可研究“灵能干扰器”。一道异常稳定的灵能光束延伸入虚空。
  - **Psychic Lance (3110)**: needs the Psionic Disruptor not yet held (or as an option). A uniquely stable beam of psionic energy stretches into the void.
  - **灵能轰炸（3115，Psionic Bombardment）**：需尚未拥有或可研究“灵能轰炸机”。强烈的痉挛穿过虚境，威胁着我们的灵能者。
  - **Psionic Bombardment (3115)**: needs Psionic Bombers not yet held (or as an option). Powerful convulsions threaten our telepaths.
- **遥远回声（3120，A Distant Echo）**：要求曾潜入虚境、尚未与四位主要赞助者中任何一位建立接触，并持有至少2000能量与500泽珞；20年内不重复。我们感到庞大力量的共鸣，可用泽珞直接接触其中一位。
- **A Distant Echo (3120)**: requires earlier delves, no contact yet with any of the four major patrons, and at least 2,000 energy and 500 zro; not again within 20 years. We feel the resonance of vast powers.
- **小赞助者的接触（须已完成对该小赞助者的接触、未在“自寻出路”、处于所列领域之一；每个帝国一次）**：
- **Minor patron contacts (the minor patron already contacted, not forging its own path, in one of the listed domains; once per empire)**:
  - **新的活力（3200，Animatus）**：抟土之塑师让舰队中的“幽灵”苏醒。月窠或织缕领域。
  - **Animatus (3200)**: the Animator of Clay stirs the ghosts within our fleets. Cradle or Composer.
  - **禁制之意（3210，Will of Temperance）**：位面之外客发出警告，它自称第一个来到这里的人，被认出可能是泽珞族的“先知”。月窠或织缕领域。
  - **Will of Temperance (3210)**: the Outsider warns us; it may be recognised as the Zroni "Prophet". Cradle or Composer.
  - **思想游戏（3220，Thoughtplay）**：我们发现自己身处黄金之幻梦的一局游戏。月窠或器具领域。
  - **Thoughtplay (3220)**: we find ourselves inside a game of the Golden Dream. Cradle or Instrument.
  - **时之沙（3230，Sands of Time）**：无尽之潮汐侵蚀一切又重新沉积。喰煞或织缕领域。
  - **Sands of Time (3230)**: the Endless Tide erodes all and redeposits it anew. Eater or Composer.
  - **重塑（3240，Reformed）**：苍茫之层峦让我们看到一艘受损舰船被修复。喰煞或织缕领域。
  - **Reformed (3240)**: the Pale Mountain shows a damaged vessel being restored. Eater or Composer.
  - **节制之力（3250，The Strength of Abstention）**：空洞之点尖展示无为的力量。月窠或器具领域。
  - **The Strength of Abstention (3250)**: the Hollow Point reveals the quiet strength of abstention. Cradle or Instrument.
  - **由乱到治（3260，Chaos into Order）**：空置之御座驯服了混乱的灵能。喰煞或器具领域。
  - **Chaos into Order (3260)**: the Vacant Throne tames chaotic psionic energy. Eater or Instrument.
  - **无限加速（3270，Infinite Acceleration）**：幽黑之长河让我们以不可理解的速度奔向终局。喰煞或器具领域。
  - **Infinite Acceleration (3270)**: the Black River hurls us towards a finality we cannot grasp. Eater or Instrument.

## 分支与结局 Branches and outcomes

- 喰煞领域：3000 “燃烧的世界”→3001：喰煞契合度+100；“盛典”→3002：喰煞契合度−200；“不确定”→3003：下次潜入冷却减半。三者都给一级泽珞奖励。
- Eater domain: 3000 "A world that burns" -> 3001 Eater attunement +100; "a celebration" -> 3002 Eater attunement −200; "unsure" -> 3003 next delve cooldown halved. All give a tier-1 zro reward.
- 垂涎之饥：“斩断锁链”→3006：对一个有宣称且较弱的帝国发动征服战争，喰煞契合度+100，并随机获得一项持续1800天的军事加成（护盾/武器/射速/闪避/修复/士气）；“抵抗饥饿”→3007：一级泽珞，喰煞契合度−200。
- Salivating Hunger: "Break the chains" -> 3006 declares a conquest war on the weaker claimed empire, Eater attunement +100 and one random 1,800-day military boon (shields/weapons/fire rate/evasion/repair/morale); "resist" -> 3007 tier-1 zro, Eater attunement −200.
- 献祭之宴：“吞噬”：献祭1个人口（人口≥2000时献祭2个），→3011（高概率恩赐）：二级泽珞，喰煞契合度+50；“团结”→3012（低概率恩赐）：一级团结，喰煞契合度−100。
- Sacrificial Feast: "Consume" sacrifices 1 pop (2 if we have 2,000 or more) -> 3011 (high boon chance) tier-2 zro, Eater attunement +50; "Unite" -> 3012 (low boon chance) tier-1 unity, Eater attunement −100.
- 转瞬幻视：“生机勃勃的森林”→3016：织缕契合度+100；“废土”→3017：织缕契合度−200；“不确定”→3018：下次潜入冷却减半。均有一级泽珞。
- Transient Visions: "A forest" -> 3016 Composer attunement +100; "a wasteland" -> 3017 Composer attunement −200; "unsure" -> 3018 next delve cooldown halved. All give tier-1 zro.
- 诱人的保护：“放出生物”（非嗜杀）→3021：一颗星球获得温顺动物修正，织缕契合度+50；“抓住它”→3022：二级泽珞，器具契合度+100；“吞噬它”（仅嗜杀）→3023：二级泽珞，喰煞契合度+50。
- Tempting Conservation: "Release" (not homicidal) -> 3021 a planet gains Docile Fauna, Composer attunement +50; "capture" -> 3022 tier-2 zro, Instrument attunement +100; "consume" (homicidal only) -> 3023 tier-2 zro, Eater attunement +50.
- 变化地景：“让自然低头”→3026：一级泽珞，织缕契合度−200；“任由无序繁盛”→3027：正在改造的星球随机获得一项正面修正和一项负面修正，织缕契合度+100。
- Morphing Landscapes: "Bend nature to our will" -> 3026 tier-1 zro, Composer attunement −200; "let disorder flourish" -> 3027 the terraforming planet gains one random positive and one random negative modifier, Composer attunement +100.
- 黑暗中的棱镜：“众声汇聚”→3031：月窠契合度+100；“战斗屠戮”→3032：月窠契合度−200；“不确定”→3033：下次潜入冷却减半。均有一级泽珞。
- Prism in the Darkness: "A conference of voices" -> 3031 Cradle attunement +100; "the carnage of battle" -> 3032 Cradle attunement −200; "unsure" -> 3033 next delve cooldown halved. All give tier-1 zro.
- 影争暗斗：“对话铸就理解”（非嗜杀）→3036：三级团结，月窠契合度+100；“妥协即软弱”→3037：一级泽珞，月窠契合度−200（嗜杀与非嗜杀帝国各有一个同名选项）。
- Shadow Brawl: "Dialogue fosters understanding" (not homicidal) -> 3036 tier-3 unity, Cradle attunement +100; "compromise is weakness" -> 3037 tier-1 zro, Cradle attunement −200 (one same-named option for homicidal empires, one for others).
- 未见之景：“等待开采的采石场”→3041：器具契合度+100；“应当保护的自然”→3042：器具契合度−200；“不确定”→3043：下次潜入冷却减半。均有一级泽珞。
- Sights Unseen: "A quarry" -> 3041 Instrument attunement +100; "nature to be preserved" -> 3042 Instrument attunement −200; "unsure" -> 3043 next delve cooldown halved. All give tier-1 zro.
- 发光内核：“取出来”→3046：境内一颗星球（游牧帝国为驿站星系中的星球）获得10矿物矿藏，器具契合度+100；“保持原样”→3047：一级泽珞，器具契合度−200。
- Luminous Kernel: "Extract it" -> 3046 a planet in our borders (for nomads, at a waystation system) gains a 10-mineral deposit, Instrument attunement +100; "leave it" -> 3047 tier-1 zro, Instrument attunement −200.
- 分裂刺耳：“陪伴其畔”→3051（中概率恩赐）：所在领域赞助者契合度+100；“转身拒绝”→3052：一级泽珞，下次潜入冷却减半。
- Fractious Cacophonies: "Stay with it" -> 3051 (medium boon chance) +100 attunement to the domain patron; "turn away" -> 3052 tier-1 zro, next delve cooldown halved.
- 预知幻景：“稳住幻景”→3056（中概率恩赐）：领域赞助者契合度+100；拒绝（机械/有机文字不同）→3057：一级泽珞，下次潜入冷却减半。
- Prophetic Visions: "Hold the vision" -> 3056 (medium boon chance) +100 attunement to the domain patron; reject (machine and organic wording differ) -> 3057 tier-1 zro, next delve cooldown halved.
- 虚空之间：“服从”→3061（高概率恩赐）：一位非统治者领袖被卷入虚境而离开，领域赞助者契合度+100；5年后 3063 该领袖带着“虚境扭曲”特质归来。“抵抗”→3062（低概率恩赐）：领域赞助者契合度−200。
- Betwixt the Void: "Submit" -> 3061 (high boon chance) a non-ruler leader is taken into the Shroud and leaves, +100 attunement to the domain patron; 5 years later 3063 returns that leader with the Shroud-Warped trait. "Resist" -> 3062 (low boon chance) −200 attunement.
- 获赐圣杯：饮下/处理→3066（高概率恩赐）：一级泽珞、二级三系研究，领域赞助者契合度+100；“清除”→3067（低概率恩赐）：四级团结，契合度−200。
- A Bidden Chalice: "Drink" or "process" -> 3066 (high boon chance) tier-1 zro and tier-2 research in all three fields, +100 attunement; "expunge" -> 3067 (low boon chance) tier-4 unity, −200 attunement.
- 变化的画布：接受→3071（高概率恩赐）：一级泽珞，契合度+100；另一选项→3072（低概率恩赐）：一级泽珞，下次潜入冷却减半，契合度−100。
- Canvas of Changes: accept -> 3071 (high boon chance) tier-1 zro, +100 attunement; the other option -> 3072 (low boon chance) tier-1 zro, next delve cooldown halved, −100 attunement.
- 灵能冲突：“忍耐并观察”：60（+灵能光环/光环增强科技加成）→3101 成功，获得泽珞发射器研究选项；40（持有泽珞水晶遗珍时×0.5）→3102 失败：两座随机建筑被毁，30年内不再出现。“离开虚境”：下次潜入冷却减半。
- Psionic Conflict: "Endure and observe": 60 (plus the Psionic Aura / Aura Intensification bonus) -> 3101 success, the Zro Launcher becomes a research option; 40 (x0.5 with the Zro Crystal relic) -> 3102 failure: two random buildings wrecked, no recurrence for 30 years. "Exit the Shroud": next delve cooldown halved.
- 灵能之路：“接受挑战”：60→3106 成功，获得灵能闪电研究选项；40→3107 失败：1800天团结减益，30年内不再出现。“离开虚境”：下次潜入冷却减半。
- Psychic Pathways: "Run the gauntlet": 60 -> 3106 success, Psionic Lightning becomes a research option; 40 -> 3107 failure: an 1,800-day unity penalty, no recurrence for 30 years. "Exit": next delve cooldown halved.
- 精神光矛：“逗留片刻”：60→3111 成功，获得灵能干扰器研究选项；40→3112 失败：灵能者恢复期修正（机械/蜂巢/其他三版）1800天，30年内不再出现。“离开虚境”：冷却减半。
- Psychic Lance: "Stay a while": 60 -> 3111 success, the Psionic Disruptor becomes a research option; 40 -> 3112 failure: a recovering-telepaths modifier for 1,800 days (machine, hive or other versions), no recurrence for 30 years. "Exit": cooldown halved.
- 灵能轰炸：“弄明白”：60→3116 成功，获得灵能轰炸机研究选项；40→3117 失败：灵能冲击修正1800天（机械/蜂巢/其他），30年内不再出现。“离开虚境”：冷却减半。
- Psionic Bombardment: "We must find out": 60 -> 3116 success, Psionic Bombers become a research option; 40 -> 3117 failure: a psionic-shock modifier for 1,800 days (machine, hive or other), no recurrence for 30 years. "Exit": cooldown halved.
- 遥远回声：四个选项分别对应织缕、喰煞、器具、月窠（尚未接触者才显示）：各花费2000能量与500泽珞，对该赞助者契合度+400，然后 3125“遥远回声”（共享结局窗口）。也可直接离开。
- A Distant Echo: four options for the Composer, Eater, Instrument and Cradle (shown only if not yet contacted): each costs 2,000 energy and 500 zro and gives +400 attunement to that patron, then 3125 (shared closing window). Or leave.
- 新的活力：唯一选项：解锁法令“新的活力”。Animatus: the only option unlocks the edict Animatus.
- 禁制之意：唯一选项：解锁法令“禁制之意”。Will of Temperance: the only option unlocks the edict Will of Temperance.
- 思想游戏：唯一选项：解锁法令“闲适之意”。Thoughtplay: the only option unlocks the edict Will of Distraction.
- 时之沙：唯一选项：解锁法令“无崖之意”。Sands of Time: the only option unlocks the edict Will of Endless.
- 重塑：唯一选项：解锁法令“重生之意”。Reformed: the only option unlocks the edict Will of Rebirth.
- 节制之力：唯一选项：提示称所有领袖获得延长寿命特质（+40年）；脚本实际只给带灵能特质的领袖。The Strength of Abstention: the only option's tooltip says all leaders gain Increased Lifespan (+40 years); the script gives it only to leaders with a psionic trait.
- 由乱到治：唯一选项：解锁法令“秩序之意”。Chaos into Order: the only option unlocks the edict Will of Order.
- 无限加速：唯一选项：解锁法令“永动之意”。Infinite Acceleration: the only option unlocks the edict Will of Motion.

## 条件与文明差异 Conditions and variants

- 文本随领域或文明类型变化：石头/机械与有机帝国（献祭之宴）；机械帝国开场不同（虚空之间）；器具领域对“无情实业家”帝国另有文本（预知幻景）；吞噬虫群的“吞噬”选项文字不同（诱人的保护）；灵能失败的修正按机械/蜂巢/其他分版。
- Text varies by domain or type: stone/machine vs organic empires (Sacrificial Feast); machine empires open differently (Betwixt the Void); the Instrument domain has a separate text for relentless industrialist empires (Prophetic Visions); the consume option differs for Devouring Swarms (Tempting Conservation); psionic failure modifiers come in machine, hive and other versions.
- 精神光矛与灵能系的失败修正分机械/蜂巢/其他三版。
- The psionic failure modifiers differ for machine, hive and other empires.
- 节制之力：提示与脚本不一致，效果限于 has_psionic_leader_trait = yes（events/shroud_events.txt:8074-8083）。
- The Strength of Abstention: the tooltip and the script disagree; the effect is limited to has_psionic_leader_trait = yes (events/shroud_events.txt:8074-8083).

## 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 遭遇池来源 Pool source：`common/on_actions/00_on_actions.txt:5819-5854`（on_patron_delve_failed：28 个事件各权重 100，utopia.3002 权重 1）；`common/scripted_variables/09_scripted_variables_shroud.txt:8,109-114`（协约契合度 ±50/100/200；30 年再触发 10800 天）。
- 各遭遇原文 Event sources：`events/shroud_events.txt` 的 4151–4280（3000）、4284–4446（3005）、4450–4588（3010）、4592–4721（3015）、4725–4877（3020）、4881–5148（3025）、5152–5281（3030）、5285–5399（3035）、5403–5532（3040）、5536–5668（3045）、5672–5856（3050）、5860–6060（3055）、6064–6394（3060）、6433–6738（3065）、6742–7065（3070）、7069–7215（3100）、7219–7386（3105）、7557–7714（3110）、7389–7553（3115）、7716–7850（3120）、7854–7886（3200）、7889–7935（3210）、7938–7970（3220）、7973–8005（3230）、8008–8040（3240）、8043–8086（3250）、8089–8121（3260）、8124–8156（3270）。
- 已核对 Checked：每个遭遇的触发、选项、回复事件与属性变化；选项互斥。Each encounter's trigger, options, reply events and attunement changes; options are mutually exclusive. The reviewer notes marked this encounter pool as independent per encounter.
- 不确定 Uncertain：节制之力的提示与脚本范围不一致（见上）。The Strength of Abstention tooltip and script scope disagree (see above).
- 更正 Correction：各遭遇是同一池内互不相连的遭遇；原先作为 28 个独立故事，现合并为本遭遇池的一个族。Each absorbed encounter is an independent entry in one pool; the 28 drafts are now one family.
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
