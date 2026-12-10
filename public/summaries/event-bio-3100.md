# 失落帝国的要求 / Demands of the Fallen Empire

- 分类 Category：C8 银河轶事 / C8 Galactic miscellany · DLC: BioGenesis

## 如何开始 How it starts

蜂巢失落帝国的“战争”碎片（舰队实力>60000、未交战、与我方有通讯）存在且我方不在战争中时，五年随机脉冲可能抽中隐藏事件 bio.3100，立即弹出 bio.3105。触发后设置2560天的蜂巢失落帝国事件冷却（hive_fallen_empire_event_cooldown），期间其他碎片要求不再出现。

With the hive Fallen Empire's War fragment present (fleet power > 60000, at peace, in contact) and our empire at peace, the five-year random pulse can pick hidden bio.3100, which shows bio.3105 at once. Firing sets a 2560-day cooldown (hive_fallen_empire_event_cooldown) shared by the fragment demands.

## 剧情脉络 Story outline

战争碎片宣布要用一种新培育的生物舰检验我方，并把它投放到我方最强舰队所在的星系（或最近的我方星系）。无论选择哪个回答，都会生成敌对的“新品种”势力及其实验舰；再次触发时若曾击败过，会换成更强的舰种。

The War fragment announces a newly bred bioship to test us and drops it where our strongest fleet is (or the nearest system we own). Whatever we answer, a hostile "New Breed" faction with the experimental ship is created; if we beat one before, a stronger design is used.

## 分支与结局 Branches and outcomes

若在期限内击毁实验舰，得到“汲取教训”bio.3120（战争碎片好感与影响力提升）；若360–720天后实验舰仍在，得到“令人失望”bio.3110（失败，实验舰被收回）。两者互斥。

Destroying the ship in time gives Lesson Learned bio.3120 (the War fragment's opinion and influence rise); if it survives 360-720 days, Disappointing bio.3110 fires (failure; the ship is removed). The two are exclusive.

## 条件与文明差异 Conditions and variants

黩武主义帝国多一个回答选项“值得一战！”，三个回答效果相同。

Militarist empires get an extra reply, "A worthy challenge!"; all replies have the same effect.

## 深思熟虑 / Think Carefully

### 如何开始 How it starts

舰队进入蜂巢失落帝国的“最后思绪”星系（last_thought_system）时，若战争、生长、控制三个碎片都存在且我方未与战争碎片交战，首次触发 bio.3000（on_entering_system_fleet；biogenesis_events.txt:7087-7110）。

When a fleet enters the hive Fallen Empire's Last Thought system while the War, Growth and Control fragments all exist and we are not at war with the War fragment, bio.3000 fires the first time (on_entering_system_fleet; biogenesis_events.txt:7087-7110).

### 剧情脉络 Story outline

三个碎片异口同声发出警告。选择紧急跃迁则舰队撤回本土；拒绝离开则立即接到“二次思考”bio.3005。之后每次再进入该星系（相隔至少180天，且没有未决要求）都会再次触发 bio.3005，是重复出现的警告。

The three fragments speak in unison with a warning. Emergency FTL sends the fleet home; refusing to leave brings Second Thought bio.3005 at once. Afterwards bio.3005 fires again on later entries (at least 180 days apart, with no pending demand): a repeating warning.

### 分支与结局 Branches and outcomes

bio.3005：再次紧急跃迁则无事；坚持“要得到你们的秘密”会令三个碎片对我方产生敌意修正，并使“被遗忘”的碎片舰队与我方敌对（L7193-7208）。

bio.3005: jumping away again ends it; insisting "We will have your secrets" gives all three fragments a hostile opinion and turns the forgotten fragment's fleets hostile (L7193-7208).

### 条件与文明差异 Conditions and variants

原文英文称该星系为“Final Thought”，星系名本地化为“最后思绪 / Last Thought”。

The English text calls it the "Final Thought system"; the system name is localised as Last Thought.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：common/on_actions/00_on_actions.txt:1068-1069; events/biogenesis_events.txt:7071-7210
- 已核对两事件的触发、标记与选项效果；重复出现用回到自身的连接表示。
  Checked triggers, flags and options of both events; the repetition is shown as a link back to bio.3005.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 过于平静 / Too Quiet

### 如何开始 How it starts

战争碎片存在、我方和平且有可选的邻国（无防御条约、联邦、互不侵犯条约、附庸或分公司关系）时，五年随机脉冲可能抽中 bio.3125，立即弹出 bio.3130。触发后设置2560天的蜂巢失落帝国事件冷却（hive_fallen_empire_event_cooldown），期间其他碎片要求不再出现。

With the War fragment present, our empire at peace and an eligible neighbour (no defensive pact, federation, non-aggression pact, subject or branch-office ties), the five-year pulse can pick bio.3125, which shows bio.3130 at once. Firing sets a 2560-day cooldown (hive_fallen_empire_event_cooldown) shared by the fragment demands.

### 剧情脉络 Story outline

战争碎片指定一个邻国作为我方的对手，要求十年内击败它；若与对方有停战协议，该协议立即作废。

The War fragment picks a neighbour as our opponent and demands we defeat it within a decade; any truce with it is ended at once.

### 分支与结局 Branches and outcomes

三个回答效果相同。之后没有新窗口：十年内赢得对该国的战争时，隐藏事件 bio.3140（on_war_won）给出“满意”消息；3600天后若未击败且不在交战中，bio.3135 给出“不满”消息，若仍在交战则每年复查（L7682-7730）。

All replies have the same effect. No further window follows: winning a war against that country triggers hidden bio.3140 (on_war_won) with a "pleased" message; after 3600 days, if not beaten and not at war, bio.3135 sends a "displeased" message, re-checking yearly while the war continues (L7682-7730).

### 条件与文明差异 Conditions and variants

和平主义与黩武主义（或杀戮型）帝国各有专属回答；正文按是否有停战协议分两版。

Pacifist and militarist (or homicidal) empires get their own replies; the text has truce and no-truce versions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：common/on_actions/00_on_actions.txt:595-614 on_five_year_random_pulse_country_fe_list (weight 30 of 980); events/biogenesis_events.txt:7534-7734; common/on_actions/00_on_actions.txt:3144
- 已核对触发条件、对手选择、计时与结果消息；结果只以消息呈现，不是事件窗口。
  Checked trigger, opponent selection, timer and outcome messages; outcomes are messages, not event windows.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 给和平一个机会 / Give Peace a Chance

### 如何开始 How it starts

战争碎片存在、我方近期没有被指派和平或战争任务时，五年随机脉冲可能抽中 bio.3145，立即弹出 bio.3150。触发后设置2560天的蜂巢失落帝国事件冷却（hive_fallen_empire_event_cooldown），期间其他碎片要求不再出现。

With the War fragment present and no recent peace or war task, the five-year pulse can pick bio.3145, which shows bio.3150 at once. Firing sets a 2560-day cooldown (hive_fallen_empire_event_cooldown) shared by the fragment demands.

### 剧情脉络 Story outline

战争碎片要求我方休战十年、反思所得。

The War fragment tells us to keep the peace for a decade and reflect on our gains.

### 分支与结局 Branches and outcomes

回答效果相同。十年内若开战，隐藏事件 bio.3160（on_war_beginning）给出“不满”消息；坚持十年则 bio.3155 给出“满意”消息。之后20年内不再指派此任务。

Replies have the same effect. Starting a war within ten years makes hidden bio.3160 (on_war_beginning) send a "displeased" message; keeping the peace for ten years makes bio.3155 send a "pleased" message. The task is then not repeated for 20 years.

### 条件与文明差异 Conditions and variants

黩武主义或不友善帝国、和平主义帝国各有专属回答。

Militarist or unfriendly empires and pacifist empires get their own replies.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：common/on_actions/00_on_actions.txt:595-614 on_five_year_random_pulse_country_fe_list (weight 30 of 980); events/biogenesis_events.txt:7736-7842; common/on_actions/00_on_actions.txt:2619
- 已核对触发、十年计时与两种结果消息。
  Checked trigger, ten-year timer and the two outcome messages.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 生态系统升级 / Ecosystem Upgrade

### 如何开始 How it starts

“生长”碎片存在、我方和平且拥有两个以上人口超过1000的非城市宜居星球时，五年随机脉冲可能抽中 bio.3200，立即弹出 bio.3205。触发后设置2560天的蜂巢失落帝国事件冷却（hive_fallen_empire_event_cooldown），期间其他碎片要求不再出现。

With the Growth fragment present, our empire at peace and more than two non-urban habitable worlds with over 1000 pops, the five-year pulse can pick bio.3200, which shows bio.3205 at once. Firing sets a 2560-day cooldown (hive_fallen_empire_event_cooldown) shared by the fragment demands.

### 剧情脉络 Story outline

生长碎片把我方误认作送生物质的竞争者，随即宣布要在我方一颗殖民地上释放封存千年的基因样式。接受（或改指另一颗星球）后，360–720天后该星球触发“生物圈已改造”bio.3210。

The Growth fragment first mistakes us for a rival late with a biomass delivery, then announces it will release a long-stored genome on one of our colonies. If we accept (or offer another planet), Biosphere Modified bio.3210 fires on that planet 360-720 days later.

### 分支与结局 Branches and outcomes

bio.3210 随机得到三种结果之一：昆虫用无线电频率交流（接受或清除）、动物获得智慧（新增500人口）、整个世界发光嗡鸣（接受或砍伐覆盖）。拒绝 bio.3205 则只降低该碎片好感，没有后续。

bio.3210 gives one of three random results: insects talking on radio frequencies (accept or purge), animals gaining sapience (500 new pops), or a glowing, humming world (accept or cover it up). Refusing in bio.3205 only lowers the fragment's opinion, with no sequel.

### 条件与文明差异 Conditions and variants

环保主义帝国不能接受改造，只能愤怒拒绝；地貌改造者帝国有专属的接受选项；空中更新机械帝国清除昆虫的选项不同；杀戮型帝国面对新智慧生物的回答不同。

Environmentalist empires cannot accept and only refuse angrily; Planetscaper empires get their own accept options; Over-the-Air-update machines purge the bugs differently; homicidal empires answer the new sapients differently.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：common/on_actions/00_on_actions.txt:595-614 on_five_year_random_pulse_country_fe_list (weight 30 of 980); events/biogenesis_events.txt:7844-8179
- 已核对两窗口的条件选项与随机结果权重。
  Checked conditional options of both windows and the random result weights.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 基因取乐 / Genetic Entertainment

### 如何开始 How it starts

“生长”碎片存在、我方和平、有有机人口且不是荒野帝国时，五年随机脉冲可能抽中 bio.3215，立即弹出 bio.3220。触发后设置2560天的蜂巢失落帝国事件冷却（hive_fallen_empire_event_cooldown），期间其他碎片要求不再出现。

With the Growth fragment present, our empire at peace, with organic pops and not a Wilderness empire, the five-year pulse can pick bio.3215, which shows bio.3220 at once. Firing sets a 2560-day cooldown (hive_fallen_empire_event_cooldown) shared by the fragment demands.

### 剧情脉络 Story outline

生长碎片嫌我方境内某个物种“乏味”，提出三种改造方式供选。

The Growth fragment finds one of our species "boring" and offers three ways to modify it.

### 分支与结局 Branches and outcomes

随机生成三种表型改造选项（共14类），接受任一会给该物种一个对应表型的随机特质并取悦碎片；拒绝则使其不满。进化掠食者起源若目标为本物种，另有推进“适应性进化”情势50%的选项。

Three of fourteen phenotype modifications are offered at random; any of them gives that species a random trait of the phenotype and pleases the fragment; refusing displeases it. Evolutionary Predators targeting their own species get an option adding 50% to the Adaptive Evolution situation.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：common/on_actions/00_on_actions.txt:595-614 on_five_year_random_pulse_country_fe_list (weight 30 of 980); events/biogenesis_events.txt:8181-8482
- 已核对候选选项的生成与各选项效果；无后续窗口。
  Checked how choices are generated and each option's effect; no follow-up window.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 罕见特质 / Rare Trait

### 如何开始 How it starts

“生长”碎片存在、我方和平且有带“有趣特质”的有机人口时，五年随机脉冲可能抽中 bio.3225，立即弹出 bio.3230。触发后设置2560天的蜂巢失落帝国事件冷却（hive_fallen_empire_event_cooldown），期间其他碎片要求不再出现。

With the Growth fragment present, our empire at peace and organic pops with an "interesting" trait, the five-year pulse can pick bio.3225, which shows bio.3230 at once. Firing sets a 2560-day cooldown (hive_fallen_empire_event_cooldown) shared by the fragment demands.

### 剧情脉络 Story outline

生长碎片要求一份带有该罕见特质的活体样本。

The Growth fragment demands a living sample carrying the rare trait.

### 分支与结局 Branches and outcomes

同意则碎片物种获得该特质并对我方满意；拒绝则不满。无后续窗口。

Agreeing gives the fragment's species that trait and pleases it; refusing displeases it. No follow-up window.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：common/on_actions/00_on_actions.txt:595-614 on_five_year_random_pulse_country_fe_list (weight 30 of 980); events/biogenesis_events.txt:8484-8922
- 已核对特质筛选、两选项效果与清理。
  Checked trait selection, both options and the clean-up.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 完整收藏 / A Complete Collection

### 如何开始 How it starts

“控制”碎片存在、我方和平且有该碎片尚未拥有的有机物种人口时，五年随机脉冲可能抽中 bio.3300，立即弹出 bio.3305。触发后设置2560天的蜂巢失落帝国事件冷却（hive_fallen_empire_event_cooldown），期间其他碎片要求不再出现。

With the Control fragment present, our empire at peace and organic pops of a species it does not yet own, the five-year pulse can pick bio.3300, which shows bio.3305 at once. Firing sets a 2560-day cooldown (hive_fallen_empire_event_cooldown) shared by the fragment demands.

### 剧情脉络 Story outline

控制碎片的预录信息要求交出一名该物种成员供其“同化”。服从后，该物种一个人口迁往碎片首都，碎片还以该物种生成新人口和一名官员。360–720天后可能收到来自那名被带走者的“信号传输接入”。

A pre-recorded message from the Control fragment demands one member of that species for "assimilation". Complying moves one pop to the fragment's capital, where it also grows new pops and an official of that species. 360-720 days later a transmission from the taken individual may arrive.

### 分支与结局 Branches and outcomes

bio.3310：被同化者宣告我方物种基因已被收录（“熟悉面孔”公民性另有回答）。bio.3315：被同化者冒险传出数据包，接受时50%为真的失落帝国建筑，50%为试探并惹怒碎片。拒绝 bio.3305 则碎片不满，无后续。

bio.3310: the assimilated one announces our genome has been secured (Familiar Face hives get their own reply). bio.3315: they risk sending a data packet; accepting gives a 50% chance of a genuine Fallen Empire building, otherwise it was a test and angers the fragment. Refusing bio.3305 only displeases the fragment.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：common/on_actions/00_on_actions.txt:595-614 on_five_year_random_pulse_country_fe_list (weight 30 of 980); events/biogenesis_events.txt:8924-9129
- 已核对 bio.3305.a 的 random_list 权重（L9032-9044）与两种通讯的效果。
  Checked the random_list weights of bio.3305.a (L9032-9044) and both transmissions.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 重要议程 / Vital Agenda

### 如何开始 How it starts

两步触发：五年随机脉冲抽中 bio.3320（我方为星海共同体成员且排名前五、控制碎片存在）后设置待定标记；此后任一决议提交表决时（on_resolution_put_to_vote），bio.3325 对所有带此标记的成员弹出 bio.3330。

Two steps: the five-year pulse picks bio.3320 (we are a Galactic Community member ranked in the top five and the Control fragment exists), which sets a pending flag; the next time any resolution is put to vote (on_resolution_put_to_vote), bio.3325 shows bio.3330 to every member with that flag.

### 剧情脉络 Story outline

控制碎片要求我方让当前决议通过或失败（随机各半），并提供“论据”。接受会得到支持或反对该决议的政治修正。

The Control fragment demands that the current resolution pass or fail (random 50/50) and supplies "arguments". Accepting gives a political modifier for supporting or opposing it.

### 分支与结局 Branches and outcomes

决议通过或失败时，隐藏事件 bio.3335 / bio.3340 清除要求标记（on_resolution_passed / on_resolution_failed）；没有后续窗口。采纳过“政治”传统的帝国有额外回答。

When the resolution passes or fails, hidden bio.3335 / bio.3340 clear the demand flags (on_resolution_passed / on_resolution_failed); no further window. Empires with the Politics tradition get an extra reply.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：common/on_actions/00_on_actions.txt:595-614 on_five_year_random_pulse_country_fe_list (weight 30 of 980); events/biogenesis_events.txt:9131-9314; common/on_actions/00_on_actions.txt:4327-4385
- 已核对两步触发与表决结果的处理；草稿入口 bio.3330 正确，触发说明已补全。
  Checked the two-step trigger and the vote handling; the draft entry bio.3330 is correct, its trigger is now explained.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 星河赘瘤 / Galactic Excrescence

### 如何开始 How it starts

开局20年后，控制碎片存在、我方和平且有一个“碍眼”的边境星系（无己方殖民地、外凸于边界），并且近期未清理过边界时，五年随机脉冲可能抽中 bio.3345，立即弹出 bio.3350。触发后设置2560天的蜂巢失落帝国事件冷却（hive_fallen_empire_event_cooldown），期间其他碎片要求不再出现。

After year 20, with the Control fragment present, our empire at peace, an "eyesore" border system (no colony of ours, jutting out of our borders) and no recent border clean-up, the five-year pulse can pick bio.3345, which shows bio.3350 at once. Firing sets a 2560-day cooldown (hive_fallen_empire_event_cooldown) shared by the fragment demands.

### 剧情脉络 Story outline

控制碎片斥责我方边界难看，要求拆除该星系的恒星基地。两个回答效果相同，都开启任务。

The Control fragment scolds our ugly borders and demands we disband the starbase in that system. Both replies have the same effect and start the task.

### 分支与结局 Branches and outcomes

放弃该星系时得到“明智”bio.3360（碎片满意，10年内不再提此要求）；若360–720天后仍持有，得到“头疼”bio.3355（碎片愤怒）。完成后五年内若重新取得该星系，也会得到 bio.3355。

Giving the system up gives Clarity bio.3360 (the fragment is pleased; no repeat for 10 years); still holding it after 360-720 days gives Headache bio.3355 (the fragment is angry). Regaining the system within five years of completing also gives bio.3355.

### 条件与文明差异 Conditions and variants

热衷探索、硕果累累或星际弹弓起源的帝国有专属回答“我们就喜欢这样！”。

Eager Explorer, Fruitful Partnership or Star Slingshot empires get the reply "But we like it like this!".

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：common/on_actions/00_on_actions.txt:595-614 on_five_year_random_pulse_country_fe_list (weight 30 of 980); events/biogenesis_events.txt:9316-9607; common/on_actions/00_on_actions.txt:4239,4261
- 修正：草稿把完成结局 bio.3360（event-bio-3365）和经由重新取得星系触发的 bio.3355（event-bio-3370）列为两个独立故事；它们都检查本事件设置的 tasked_with_removing 标记，现并入同一任务。
  Correction: the draft listed Clarity bio.3360 (event-bio-3365) and the regain path to Headache bio.3355 (event-bio-3370) as separate stories; both check the tasked_with_removing flag set here and are now part of this task.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 不和谐音 / Wrong Note

### 如何开始 How it starts

我方否决一项决议、而提案者是带“控制”碎片标记的失落帝国（不是银河皇帝、未交战）时，on_resolution_vetoed 触发 bio.3405。控制碎片只有在觉醒后才会加入星海共同体（fallen_empires_awakening.10，L463-469）。

When we veto a resolution proposed by the Fallen Empire carrying the Control-fragment flag (not Galactic Emperor, at peace), on_resolution_vetoed fires bio.3405. The Control fragment only joins the Galactic Community after awakening (fallen_empires_awakening.10, L463-469).

### 剧情脉络 Story outline

控制碎片斥责我方是“星河合唱中的不和谐音”。唯一的回答之后，它以“驳回否决”为名、以统治为战争目标向我方宣战。

The Control fragment calls us a dissonant note in the galactic chorus. After the only reply it declares war on us ("Appeal the Veto", domination war goal).

### 分支与结局 Branches and outcomes

单一结局：开战。

Single outcome: war.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：common/on_actions/00_on_actions.txt:4335-4341; events/biogenesis_events.txt:9642-9676; events/fallen_empire_awakening_events.txt:456-475
- 已核对 on_action 的作用域说明（root=否决者，from=提案者）与宣战效果。控制碎片觉醒的“合一”公告 bio.3400 属于天灾类故事，此处不重复。
  Checked the on_action scope comment (root = vetoer, from = proposer) and the war declaration. The Control fragment's awakening announcement Unity bio.3400 belongs to a crisis-category story and is not repeated here.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：common/on_actions/00_on_actions.txt:595-614 on_five_year_random_pulse_country_fe_list (weight 30 of 980); events/biogenesis_events.txt:7232-7532; common/on_actions/00_on_actions.txt:1597
- 修正：草稿把成功结局 bio.3120 作为独立故事 event-bio-3115；它由舰队被毁的 on_action 触发，属于同一挑战，现以条件连接并入。
  Correction: the draft made the success outcome bio.3120 a separate story (event-bio-3115); it is fired by the fleet-destroyed on_action for this same challenge and is now a conditional branch here.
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
