# 失落帝国的要求 / Demands of the Fallen Empire

- 分类 Category：C8 银河轶事 / C8 Galactic miscellany · DLC: BioGenesis

## 如何开始 How it starts

本故事与并入的十个“碎片要求”是同一组事件：蜂巢失落帝国的三个碎片（战争、生长、控制）各自提出要求。共用一个入口：五年随机脉冲（on_five_year_random_pulse_country_fe_list，权重 30 / 980）抽中其中一个，弹出对应窗口；每次触发后设置 2560 天的蜂巢失落帝国事件冷却（hive_fallen_empire_event_cooldown），期间其他碎片要求不再出现。“深思熟虑”则不走脉冲，而是舰队进入“最后思绪”星系时触发。
This story and the ten merged fragment demands are one family: the hive Fallen Empire's three fragments (War, Growth, Control) each make demands. They share one entry, the five-year random pulse (on_five_year_random_pulse_country_fe_list, weight 30 of 980), which picks one and shows its window. Each firing sets a 2560-day cooldown (hive_fallen_empire_event_cooldown) shared by the fragment demands, so no other demand appears during it. "Think Carefully" does not use the pulse; it fires when a fleet enters the Last Thought system.

- **战争碎片的要求（本故事，bio.3100 → 3105）**：失落帝国战争碎片存在（舰队实力>60000、未交战、与我方有通讯）且我方不在战争中。
- **War fragment demand (this story, bio.3100 -> 3105)**: the War fragment exists (fleet power > 60000, at peace, in contact) and we are not at war.
- **深思熟虑（并入，bio.3000）**：舰队进入“最后思绪”星系（last_thought_system）时，若战争、生长、控制三个碎片都存在且我方未与战争碎片交战，首次触发（on_entering_system_fleet；biogenesis_events.txt:7087-7110）。
- **Think Carefully (merged in, bio.3000)**: a fleet enters the Last Thought system (last_thought_system) while the War, Growth and Control fragments all exist and we are not at war with the War fragment; fires the first time (on_entering_system_fleet; biogenesis_events.txt:7087-7110).
- **过于平静（并入，bio.3125 → 3130）**：战争碎片存在、我方和平且有可选的邻国（无防御条约、联邦、互不侵犯条约、附庸或分公司关系）。
- **Too Quiet (merged in, bio.3125 -> 3130)**: the War fragment exists, we are at peace and there is an eligible neighbour (no defensive pact, federation, non-aggression pact, subject or branch-office ties).
- **给和平一个机会（并入，bio.3145 → 3150）**：战争碎片存在、我方近期没有被指派和平或战争任务。
- **Give Peace a Chance (merged in, bio.3145 -> 3150)**: the War fragment exists and we have no recent peace or war task.
- **生态系统升级（并入，bio.3200 → 3205）**：生长碎片存在、我方和平且拥有两个以上人口超过1000的非城市宜居星球。
- **Ecosystem Upgrade (merged in, bio.3200 -> 3205)**: the Growth fragment exists, we are at peace, and we have more than two non-urban habitable worlds with over 1000 pops.
- **基因取乐（并入，bio.3215 → 3220）**：生长碎片存在、我方和平、有有机人口且不是荒野帝国。
- **Genetic Entertainment (merged in, bio.3215 -> 3220)**: the Growth fragment exists, we are at peace, with organic pops and not a Wilderness empire.
- **罕见特质（并入，bio.3225 → 3230）**：生长碎片存在、我方和平且有带“有趣特质”的有机人口。
- **Rare Trait (merged in, bio.3225 -> 3230)**: the Growth fragment exists, we are at peace, and we have organic pops with an "interesting" trait.
- **完整收藏（并入，bio.3300 → 3305）**：控制碎片存在、我方和平且有该碎片尚未拥有的有机物种人口。
- **A Complete Collection (merged in, bio.3300 -> 3305)**: the Control fragment exists, we are at peace, and we have organic pops of a species it does not yet own.
- **重要议程（并入，bio.3320 → 3330）**：两步触发。我方为星海共同体成员且排名前五、控制碎片存在时，脉冲抽中 bio.3320 设置待定标记；此后任一决议提交表决时（on_resolution_put_to_vote），bio.3325 对所有带此标记的成员弹出 bio.3330。
- **Vital Agenda (merged in, bio.3320 -> 3330)**: a two-step trigger. The pulse picks bio.3320 when we are a Galactic Community member ranked in the top five and the Control fragment exists; it sets a pending flag. The next resolution put to vote (on_resolution_put_to_vote) shows bio.3330 to every member with that flag (via bio.3325).
- **星河赘瘤（并入，bio.3345 → 3350）**：开局20年后，控制碎片存在、我方和平且有一个“碍眼”的边境星系（无己方殖民地、外凸于边界），并且近期未清理过边界。
- **Galactic Excrescence (merged in, bio.3345 -> 3350)**: after year 20, the Control fragment exists, we are at peace, there is an "eyesore" border system (no colony of ours, jutting out of our borders), and no recent border clean-up.
- **不和谐音（并入，bio.3405）**：我方否决一项决议、而提案者是带“控制”碎片标记的失落帝国（不是银河皇帝、未交战）时，on_resolution_vetoed 触发。控制碎片只有在觉醒后才会加入星海共同体（fallen_empires_awakening.10，L463-469）。
- **Wrong Note (merged in, bio.3405)**: we veto a resolution proposed by a Fallen Empire carrying the Control-fragment flag (not Galactic Emperor, at peace); on_resolution_vetoed fires it. The Control fragment only joins the Galactic Community after awakening (fallen_empires_awakening.10, L463-469).

## 剧情脉络 Story outline

战争碎片的要求（本故事）：战争碎片宣布要用一种新培育的生物舰检验我方，并把它投放到我方最强舰队所在的星系（或最近的我方星系）。无论选择哪个回答，都会生成敌对的“新品种”势力及其实验舰；再次触发时若曾击败过，会换成更强的舰种。
The War fragment's demand (this story): it announces a newly bred bioship to test us and drops it where our strongest fleet is (or the nearest system we own). Whatever we answer, a hostile "New Breed" faction with the experimental ship is created; if we beat one before, a stronger design is used.

深思熟虑（并入）：三个碎片异口同声发出警告。选择紧急跃迁则舰队撤回本土；拒绝离开则立即接到“二次思考”bio.3005。之后每次再进入该星系（相隔至少180天，且没有未决要求）都会再次触发 bio.3005，是重复出现的警告。
Think Carefully (merged in): the three fragments speak in unison with a warning. Emergency FTL sends the fleet home; refusing to leave brings Second Thought (bio.3005) at once. Afterwards bio.3005 fires again on later entries (at least 180 days apart, with no pending demand): a repeating warning.

过于平静（并入）：战争碎片指定一个邻国作为我方的对手，要求十年内击败它；若与对方有停战协议，该协议立即作废。
Too Quiet (merged in): the War fragment picks a neighbour as our opponent and demands we defeat it within a decade; any truce with it is ended at once.

给和平一个机会（并入）：战争碎片要求我方休战十年、反思所得。
Give Peace a Chance (merged in): the War fragment tells us to keep the peace for a decade and reflect on our gains.

生态系统升级（并入）：生长碎片把我方误认作送生物质的竞争者，随即宣布要在我方一颗殖民地上释放封存千年的基因样式。接受（或改指另一颗星球）后，360–720天后该星球触发“生物圈已改造”bio.3210。
Ecosystem Upgrade (merged in): the Growth fragment first mistakes us for a rival late with a biomass delivery, then announces it will release a long-stored genome on one of our colonies. If we accept (or offer another planet), Biosphere Modified (bio.3210) fires on that planet 360–720 days later.

基因取乐（并入）：生长碎片嫌我方境内某个物种“乏味”，提出三种改造方式供选。
Genetic Entertainment (merged in): the Growth fragment finds one of our species "boring" and offers three ways to modify it.

罕见特质（并入）：生长碎片要求一份带有该罕见特质的活体样本。
Rare Trait (merged in): the Growth fragment demands a living sample carrying the rare trait.

完整收藏（并入）：控制碎片的预录信息要求交出一名该物种成员供其“同化”。服从后，该物种一个人口迁往碎片首都，碎片还以该物种生成新人口和一名官员。360–720天后可能收到来自那名被带走者的“信号传输接入”。
A Complete Collection (merged in): a pre-recorded message from the Control fragment demands one member of that species for "assimilation". Complying moves one pop to the fragment's capital, where it also grows new pops and an official of that species. 360–720 days later a transmission from the taken individual may arrive.

重要议程（并入）：控制碎片要求我方让当前决议通过或失败（随机各半），并提供“论据”。接受会得到支持或反对该决议的政治修正。
Vital Agenda (merged in): the Control fragment demands that the current resolution pass or fail (random 50/50) and supplies "arguments". Accepting gives a political modifier for supporting or opposing it.

星河赘瘤（并入）：控制碎片斥责我方边界难看，要求拆除该星系的恒星基地。两个回答效果相同，都开启任务。
Galactic Excrescence (merged in): the Control fragment scolds our ugly borders and demands we disband the starbase in that system. Both replies have the same effect and start the task.

不和谐音（并入）：控制碎片斥责我方是“星河合唱中的不和谐音”。唯一的回答之后，它以“驳回否决”为名、以统治为战争目标向我方宣战。
Wrong Note (merged in): the Control fragment calls us a dissonant note in the galactic chorus. After the only reply it declares war on us ("Appeal the Veto", domination war goal).

## 分支与结局 Branches and outcomes

- 战争碎片的要求：若在期限内击毁实验舰，得到“汲取教训”bio.3120（战争碎片好感与影响力提升）；若360–720天后实验舰仍在，得到“令人失望”bio.3110（失败，实验舰被收回）。两者互斥。成功结局 bio.3120 由舰队被毁的 on_action 触发（00_on_actions.txt:1597），属于同一挑战。
- War fragment demand: destroying the ship in time gives Lesson Learned (bio.3120; the War fragment's opinion and influence rise); if it survives 360–720 days, Disappointing (bio.3110) fires (failure; the ship is removed). The two are exclusive. The success outcome bio.3120 is fired by the fleet-destroyed on_action (00_on_actions.txt:1597), part of the same challenge.
- 深思熟虑：bio.3005 再次紧急跃迁则无事；坚持“要得到你们的秘密”会令三个碎片对我方产生敌意修正，并使“被遗忘”的碎片舰队与我方敌对（L7193-7208）。
- Think Carefully: jumping away again ends bio.3005 with nothing; insisting "We will have your secrets" gives all three fragments a hostile opinion and turns the forgotten fragment's fleets hostile (L7193-7208).
- 过于平静：三个回答效果相同。之后没有新窗口：十年内赢得对该国的战争时，隐藏事件 bio.3140（on_war_won）给出“满意”消息；3600天后若未击败且不在交战中，bio.3135 给出“不满”消息，若仍在交战则每年复查（L7682-7730）。
- Too Quiet: all replies have the same effect; no further window. Winning a war against that country within ten years triggers hidden bio.3140 (on_war_won) with a "pleased" message; after 3600 days, if not beaten and not at war, bio.3135 sends a "displeased" message, re-checking yearly while the war continues (L7682-7730).
- 给和平一个机会：回答效果相同。十年内若开战，隐藏事件 bio.3160（on_war_beginning）给出“不满”消息；坚持十年则 bio.3155 给出“满意”消息。之后20年内不再指派此任务。
- Give Peace a Chance: replies have the same effect. Starting a war within ten years makes hidden bio.3160 (on_war_beginning) send a "displeased" message; keeping the peace for ten years makes bio.3155 send a "pleased" message. The task is not repeated for 20 years.
- 生态系统升级：bio.3210 随机得到三种结果之一：昆虫用无线电频率交流（接受或清除）、动物获得智慧（新增500人口）、整个世界发光嗡鸣（接受或砍伐覆盖）。拒绝 bio.3205 则只降低该碎片好感，没有后续。
- Ecosystem Upgrade: bio.3210 gives one of three random results: insects talking on radio frequencies (accept or purge), animals gaining sapience (500 new pops), or a glowing, humming world (accept or cover it up). Refusing bio.3205 only lowers the fragment's opinion, with no sequel.
- 基因取乐：随机生成三种表型改造选项（共14类），接受任一会给该物种一个对应表型的随机特质并取悦碎片；拒绝则使其不满。进化掠食者起源若目标为本物种，另有推进“适应性进化”情势50%的选项。无后续窗口。
- Genetic Entertainment: three of fourteen phenotype modifications are offered at random; any of them gives that species a random trait of the phenotype and pleases the fragment; refusing displeases it. Evolutionary Predators targeting their own species get an option adding 50% to the Adaptive Evolution situation. No follow-up window.
- 罕见特质：同意则碎片物种获得该特质并对我方满意；拒绝则不满。无后续窗口。
- Rare Trait: agreeing gives the fragment's species that trait and pleases it; refusing displeases it. No follow-up window.
- 完整收藏：bio.3310：被同化者宣告我方物种基因已被收录。bio.3315：被同化者冒险传出数据包，接受时50%为真的失落帝国建筑，50%为试探并惹怒碎片。拒绝 bio.3305 则碎片不满，无后续。
- A Complete Collection: bio.3310: the assimilated one announces our genome has been secured. bio.3315: they risk sending a data packet; accepting gives a 50% chance of a genuine Fallen Empire building, otherwise it was a test and angers the fragment. Refusing bio.3305 only displeases the fragment.
- 重要议程：决议通过或失败时，隐藏事件 bio.3335 / bio.3340 清除要求标记（on_resolution_passed / on_resolution_failed）；没有后续窗口。采纳过“政治”传统的帝国有额外回答。
- Vital Agenda: when the resolution passes or fails, hidden bio.3335 / bio.3340 clear the demand flags (on_resolution_passed / on_resolution_failed); no further window. Empires with the Politics tradition get an extra reply.
- 星河赘瘤：放弃该星系时得到“明智”bio.3360（碎片满意，10年内不再提此要求）；若360–720天后仍持有，得到“头疼”bio.3355（碎片愤怒）。完成后五年内若重新取得该星系，也会得到 bio.3355。完成结局 bio.3360 与重新取得路径 bio.3355 都检查本事件设置的 tasked_with_removing 标记，属于同一任务（00_on_actions.txt:4239,4261）。
- Galactic Excrescence: giving the system up gives Clarity (bio.3360; the fragment is pleased; no repeat for 10 years); still holding it after 360–720 days gives Headache (bio.3355; the fragment is angry). Regaining the system within five years of completing also gives bio.3355. Clarity (bio.3365) and the regain path (bio.3370) both check the tasked_with_removing flag set here, so they are one task (00_on_actions.txt:4239,4261).
- 不和谐音：单一结局：开战。Wrong Note: single outcome, war.

## 条件与文明差异 Conditions and variants

- 黩武主义帝国在过去的要求中多一个回答“值得一战！”（A worthy challenge!），三个回答效果相同。
- Militarist empires get an extra reply, "A worthy challenge!", in the War fragment demand; all replies have the same effect.
- 和平主义与黩武主义（或杀戮型）帝国在过于平静与给和平一个机会中各有专属回答；正文按是否有停战协议分两版。
- Pacifist and militarist (or homicidal) empires get their own replies in Too Quiet and Give Peace a Chance; Too Quiet has truce and no-truce texts.
- 生态系统升级：环保主义帝国不能接受改造，只能愤怒拒绝；地貌改造者帝国有专属的接受选项；空中更新机械帝国清除昆虫的选项不同；杀戮型帝国面对新智慧生物的回答不同。
- Ecosystem Upgrade: environmentalist empires cannot accept and only refuse angrily; Planetscaper empires get their own accept options; Over-the-Air-update machines purge the bugs differently; homicidal empires answer the new sapients differently.
- 星河赘瘤：热衷探索、硕果累累或星际弹弓起源的帝国有专属回答“我们就喜欢这样！”（But we like it like this!）。
- Galactic Excrescence: Eager Explorer, Fruitful Partnership or Star Slingshot empires get the reply "But we like it like this!".
- 完整收藏：“熟悉面孔”公民性的蜂巢有另外的回答（bio.3310）。
- A Complete Collection: Familiar Face hives get their own reply (bio.3310).
- 重要议程：采纳“政治”传统的帝国有额外回答。
- Vital Agenda: Politics-tradition empires get an extra reply.
- 深思熟虑中的“最后思绪”星系原文英文称为“Final Thought”，星系名本地化为“最后思绪 / Last Thought”。
- In Think Carefully the English text calls the system "Final Thought"; it is localised as "Last Thought".

## 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 战争碎片的要求 来源 Sources：common/on_actions/00_on_actions.txt:595-614 on_five_year_random_pulse_country_fe_list (weight 30 of 980); events/biogenesis_events.txt:7232-7532; common/on_actions/00_on_actions.txt:1597。草稿中的成功结局 bio.3120（event-bio-3115）现以条件连接并入同一挑战。
- 深思熟虑 来源 Sources：common/on_actions/00_on_actions.txt:1068-1069; events/biogenesis_events.txt:7071-7210。重复出现用回到自身的连接表示。
- 过于平静 来源 Sources：events/biogenesis_events.txt:7534-7734; common/on_actions/00_on_actions.txt:3144。结果只以消息呈现，不是事件窗口。
- 给和平一个机会 来源 Sources：events/biogenesis_events.txt:7736-7842; common/on_actions/00_on_actions.txt:2619。
- 生态系统升级 来源 Sources：events/biogenesis_events.txt:7844-8179。
- 基因取乐 来源 Sources：events/biogenesis_events.txt:8181-8482。
- 罕见特质 来源 Sources：events/biogenesis_events.txt:8484-8922。
- 完整收藏 来源 Sources：events/biogenesis_events.txt:8924-9129。已核对 bio.3305.a 的 random_list 权重（L9032-9044）与两种通讯的效果。
- 重要议程 来源 Sources：events/biogenesis_events.txt:9131-9314; common/on_actions/00_on_actions.txt:4327-4385。草稿入口 bio.3330 正确，触发说明已补全。
- 星河赘瘤 来源 Sources：events/biogenesis_events.txt:9316-9607; common/on_actions/00_on_actions.txt:4239,4261。草稿把完成结局 bio.3360（event-bio-3365）和经由重新取得星系触发的 bio.3355（event-bio-3370）列为两个独立故事；现并入同一任务。
- 不和谐音 来源 Sources：common/on_actions/00_on_actions.txt:4335-4341; events/biogenesis_events.txt:9642-9676; events/fallen_empire_awakening_events.txt:456-475。已核对 on_action 的作用域说明（root=否决者，from=提案者）与宣战效果。控制碎片觉醒的“合一”公告 bio.3400 属于天灾类故事，此处不重复。
- 已核对 Checked：各窗口的触发条件、选项与结果；两步触发与表决结果的处理；选项筛选与随机结果权重。Triggers, options and outcomes of each window; the two-step trigger and vote handling; option filters and random weights.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)
- 2026-12-09 并入「深思熟虑」（原 `event-bio-3000`）。
  2026-12-09 merged in "Think Carefully" (formerly `event-bio-3000`).
- 2026-12-09 并入「过于平静」（原 `event-bio-3125`）。
  2026-12-09 merged in "Too Quiet" (formerly `event-bio-3125`).
- 2026-12-09 并入「给和平一个机会」（原 `event-bio-3145`）。
  2026-12-09 merged in "Give Peace a Chance" (formerly `event-bio-3145`).
- 2026-12-09 并入「生态系统升级」（原 `event-bio-3200`）。
  2026-12-09 merged in "Ecosystem Upgrade" (formerly `event-bio-3200`).
- 2026-12-09 并入「基因取乐」（原 `event-bio-3215`）。
  2026-12-09 merged in "Genetic Entertainment" (formerly `event-bio-3215`).
- 2026-12-09 并入「罕见特质」（原 `event-bio-3225`）。
  2026-12-09 merged in "Rare Trait" (formerly `event-bio-3225`).
- 2026-12-09 并入「完整收藏」（原 `event-bio-3300`）。
  2026-12-09 merged in "A Complete Collection" (formerly `event-bio-3300`).
- 2026-12-09 并入「重要议程」（原 `event-bio-3325`）。
  2026-12-09 merged in "Vital Agenda" (formerly `event-bio-3325`).
- 2026-12-09 并入「星河赘瘤」（原 `event-bio-3345`）。
  2026-12-09 merged in "Galactic Excrescence" (formerly `event-bio-3345`).
- 2026-12-09 并入「不和谐音」（原 `event-bio-3405`）。
  2026-12-09 merged in "Wrong Note" (formerly `event-bio-3405`).
