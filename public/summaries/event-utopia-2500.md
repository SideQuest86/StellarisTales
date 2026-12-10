# 血肉苦弱 / The Flesh is Weak

- 分类 Category：银河轶事 Galactic miscellany · DLC：乌托邦 / 机械时代 Utopia / The Machine Age

## 如何开始 How it starts

采纳“义体”传统（需飞升天赋“血肉苦弱”与相应科技；蜂巢需“有机-机械接口”天赋；“义体信条”起源另走起源故事）时，按 DLC 与帝国类型三选一（01_cybernetics.txt:56–140）：
Adopting the *Cybernetics* traditions picks one of three versions by DLC and empire type:

1. 无“机械时代”，或“强制重置”起源：事件“血肉苦弱”（utopia.2500）开启同名工程项目（基础500+人口）。
   Without *The Machine Age*, or with the *Hard Reset* origin: *The Flesh is Weak* project.
2. 有“机械时代”的普通帝国：隐藏事件 cyber.1 开启“义体化”局势。
   With *The Machine Age*: the *Cyberization* situation.
3. 有“机械时代”的蜂巢：蜂巢版“义体化”局势。
   With *The Machine Age*, hive minds: the hive version.

本地已安装“机械时代”，因此本地游戏中普通帝国实际出现的是局势版本。
*The Machine Age* is installed locally, so the situation is what this install plays.

## 剧情脉络 Story outline

- 乌托邦版：项目完成 → “义体革命”（2501）：主物种及其他人口改造为义体人，领袖获得义体特质；5天后其他帝国收到通知（2505），观察者见 observer.55。
  Utopia version: project → *A Cybernetic Revolution*; other empires are notified after 5 days.
- 局势版（进度0–1000，基础每月5，约14年；第二阶段起需要“强化改造中心”才会推进）：
  Situation version (progress 0–1000, base 5/month, needs an *Augmentation Center* from stage 2):
  1. 第一阶段：“控制未来”（cyber.100）选择由政府或企业主导；进度100时“取之于民，用之于民”（105）可让独立方取而代之——由此确定一名“对手”（政府/企业/独立方）。
     Stage 1: *Controlling the Future* (government or corporate control); at 100, *By the People, For the People* may hand control to independents — this fixes one rival.
  2. 第二阶段：“强化改造中心”（200）；进度300时“示范项目”（205）选择改造重点。
     Stage 2: *Augmentation Centers*; at 300 *Pilot Projects* picks the focus.
  3. 第三阶段：“首秀”（300）开始每月改造人口；主物种全部改造后且进度600时“义体化反对者”（305）决定如何对待唯心主义者。
     Stage 3: *Rollout* starts monthly conversion; once the main species is converted and progress is 600, *Cybernetic Objectors*.
  4. 第四阶段：只出现与对手对应的一件——“植入体税”（政府，405）、“无保障”（企业，415）或“控制软件攻击”（独立方，425）；进度850时对应的升级事件“司法之战”（410）、“危险设计”（420）或“不自主的强化件”（430）。
     Stage 4: only the current rival's event (405 / 415 / 425), then at 850 its escalation (410 / 420 / 430).
  5. 完成：“强化人口”（21）结束局势；若已完成义体传统，180天后按政体出现“未来震撼”系列之一（505 民主、510 寡头、515 独裁、520 帝制、525 企业）。
     Completion: *An Augmented Population*; 180 days later (with the traditions finished) one *Future Shock* event by authority.
- 蜂巢版：“躯体万千，意志独一。”（2100）→“独一目标：强化改造”（2200）→ 进度300“原型万千，唯选其一。”（2205）→“工蜂万千，计划独一。”（2300）→“思绪万千，大脑独一。”（2400）→ 完成“工蜂万千，意志独一？”（2004）：按累积倾向选择自主或整合蜂巢。
  Hive version: five stage events and a final choice between a volitional or integrated hive.

## 分支与结局 Branches and outcomes

- 三个入口互斥；局势中对手事件与“未来震撼”各只出现一件。405/415/425 现在是第三阶段（首秀）之后的并列互斥分支（08_machine_age_situations.txt:850-857）。
  The three entries are exclusive; rival events and Future Shock show only one each. 405/415/425 now hang as exclusive siblings after stage 3.
- 局势期间另有随机事件池（cyber.5 / cyber.2005 经 on_action 列表抽取，如 cyber.120、160、210、220、260、320、360 与蜂巢 22xx），收录在其他故事中，现以外链连接（cyber.5 每月七选一、蜂巢 2005 六选一，等权，各有进度门槛：00_on_actions.txt:5183-5204）。
  Random situation events from the on_action pools are separate stories, now linked externally (cyber.5 one of seven, hive 2005 one of six; equal weight, own progress gates; 00_on_actions.txt:5183-5204).

## 条件与文明差异 Conditions and variants

- 企业帝国与“强制重置”起源在多处有专属正文和选项；唯心/唯物主义影响“义体化反对者”的选项；和平主义影响“危险设计”。
  Megacorps and *Hard Reset* get their own texts; spiritualist/materialist and pacifist ethics change options.
- 局势推进速度受方针（谨慎/流程化/超载）、传统与事件标记影响，文中的数值是进度门槛，不是日期。
  Progress speed depends on approach, traditions and flags; the numbers are progress gates.

## 精神减负 / Mental Offload

### 如何开始 How it starts

- 网络化局势（Cyberization）每月运行隐藏事件 cyber.5，从 on_cyberization_situation_random_events_list 中等权重（各1）抽取一个满足条件的随机事件（共7个：120、160、210、220、260、320、360）；事件期间设置 situation_cyberization_pause 暂停局势，结束后移除。
  The Cyberization situation runs hidden cyber.5 monthly, which draws one valid event with equal weight (1 each) from on_cyberization_situation_random_events_list (seven events: 120, 160, 210, 220, 260, 320, 360); the event sets situation_cyberization_pause while open and removes it afterwards.
- 触发：局势进度>450；每局至多一次（cyber_120_happened）。
  Trigger: situation progress > 450; at most once (cyber_120_happened).

### 剧情脉络 Story outline

- 「精神外包」（机会）：研究员提议把AI监督者集成进设备和植入物。选项（非灵性与灵性各一对）：优先生产力 → AI_control 修正（灵性者需付500团结）；拒绝自主性损失；附开关则每月团结；唯物主义者得工程研究并取得 moderate_AI_control；威权者得工程研究并取得 AI_forced_control。
  "Mental Offload" (opportunity): researchers propose AI supervisors in devices and implants. Options (spiritualist and non-spiritualist pairs): productivity first -> AI_control modifier (spiritualists pay 500 unity); refuse the loss of autonomy; with an on/off switch, monthly unity; materialists gain engineering research and moderate_AI_control; authoritarians gain engineering research and AI_forced_control.

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:328-475`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 义体解离化 / Cybernetic Dissociation

### 如何开始 How it starts

- 网络化局势（Cyberization）每月运行隐藏事件 cyber.5，从 on_cyberization_situation_random_events_list 中等权重（各1）抽取一个满足条件的随机事件（共7个：120、160、210、220、260、320、360）；事件期间设置 situation_cyberization_pause 暂停局势，结束后移除。
  The Cyberization situation runs hidden cyber.5 monthly, which draws one valid event with equal weight (1 each) from on_cyberization_situation_random_events_list (seven events: 120, 160, 210, 220, 260, 320, 360); the event sets situation_cyberization_pause while open and removes it afterwards.
- 触发：局势进度>450；每局至多一次（cyber_160_happened）。
  Trigger: situation progress > 450; at most once (cyber_160_happened).

### 剧情脉络 Story outline

- 「义体解离」（挑战）：一部热门剧集引发公众对植入体的恐惧。选项：公关活动（researcher_media_relations 180天）；收紧法规（局势进度速度-50%，6个月）；置之不理（bad_publicity 360天）；审查剧集（威权，cyber_state_censorship）；封锁新闻（传媒集团，付1000能量，media_blockade）。
  "Cybernetic Dissociation" (challenge): a hit drama stirs public fear of implants. Options: PR campaign (researcher_media_relations 180 days); tighten regulation (situation progress speed -50% for 6 months); let it blow over (bad_publicity 360 days); censor the drama (authoritarian, cyber_state_censorship); block the news (media conglomerate, 1000 energy, media_blockade).

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:478-579`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 平行发展 / Parallel Development

### 如何开始 How it starts

- 网络化局势（Cyberization）每月运行隐藏事件 cyber.5，从 on_cyberization_situation_random_events_list 中等权重（各1）抽取一个满足条件的随机事件（共7个：120、160、210、220、260、320、360）；事件期间设置 situation_cyberization_pause 暂停局势，结束后移除。
  The Cyberization situation runs hidden cyber.5 monthly, which draws one valid event with equal weight (1 each) from on_cyberization_situation_random_events_list (seven events: 120, 160, 210, 220, 260, 320, 360); the event sets situation_cyberization_pause while open and removes it afterwards.
- 触发：局势进度≥450；每局至多一次（cyber_210_happened，局势标志）。
  Trigger: situation progress >= 450; at most once (cyber_210_happened, a situation flag).

### 剧情脉络 Story outline

- 「并行开发」：两个选项——借用研究（borrowed_research 修正，1年）或让研究被毁（cyber_research_destroyed 标志，12个月）。
  "Parallel Development": two options, borrow the research (borrowed_research modifier, 1 year) or let it be destroyed (cyber_research_destroyed flag, 12 months).

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:758-822`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 多肢体协作 / Multi-Limb Coordination

### 如何开始 How it starts

- 网络化局势（Cyberization）每月运行隐藏事件 cyber.5，从 on_cyberization_situation_random_events_list 中等权重（各1）抽取一个满足条件的随机事件（共7个：120、160、210、220、260、320、360）；事件期间设置 situation_cyberization_pause 暂停局势，结束后移除。
  The Cyberization situation runs hidden cyber.5 monthly, which draws one valid event with equal weight (1 each) from on_cyberization_situation_random_events_list (seven events: 120, 160, 210, 220, 260, 320, 360); the event sets situation_cyberization_pause while open and removes it afterwards.
- 触发：局势进度>250；每局至多一次（cyber_220_happened）。
  Trigger: situation progress > 250; at most once (cyber_220_happened).

### 剧情脉络 Story outline

- 「多肢协调」（机会）：六个选项各给一个720天修正——helping_hand、armed_forces；平等主义者 state_handouts；巨型企业 branching_out；共担/工人合作社 handy_workers；反乌托邦/贵族精英 luxury_limbs。
  "Multi-Limb Coordination" (opportunity): six options each granting a 720-day modifier: helping_hand, armed_forces; egalitarian state_handouts; megacorp branching_out; Shared Burden / Worker Co-op handy_workers; Dystopian / Aristocratic luxury_limbs.

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:825-939`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 这也能是我们的一员吗？ / One Of Us?

### 如何开始 How it starts

- 蜂巢版网络化局势（Cyberization）每月从 on_cyberization_hive_situation_random_events_list 等权重抽取一个满足条件的随机事件（共6个：2220、2260、2320、2360、2420、2460）；事件期间设置 situation_cyberization_pause。
  The hive version of the Cyberization situation draws one valid event with equal weight monthly from on_cyberization_hive_situation_random_events_list (six events: 2220, 2260, 2320, 2360, 2420, 2460); the event sets situation_cyberization_pause while open.
- 触发：局势进度>250；每局至多一次（cyber_2220_happened）。
  Trigger: situation progress > 250; at most once (cyber_2220_happened).

### 剧情脉络 Story outline

- 「我们中的一员？」（机会）：选项a——不完美的蜂群个体（cyber_hive_imperfect_drones 修正）；选项b——团结奖励。
  "One Of Us?" (opportunity): option a, imperfect drones (cyber_hive_imperfect_drones modifier); option b, a unity reward.

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:6371-6445`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 隐性问题 / One Invisible Issue

### 如何开始 How it starts

- 蜂巢版网络化局势（Cyberization）每月从 on_cyberization_hive_situation_random_events_list 等权重抽取一个满足条件的随机事件（共6个：2220、2260、2320、2360、2420、2460）；事件期间设置 situation_cyberization_pause。
  The hive version of the Cyberization situation draws one valid event with equal weight monthly from on_cyberization_hive_situation_random_events_list (six events: 2220, 2260, 2320, 2360, 2420, 2460); the event sets situation_cyberization_pause while open.
- 触发：局势进度>250，且拥有至少一个有蜂巢意识特质但没有“赛博”特质的人口群；每局至多一次。
  Trigger: situation progress > 250 and a pop group with the Hive Mind trait but not the Cybernetic trait; at most once.

### 剧情脉络 Story outline

- 「看不见的问题」（挑战）：选项——设标准（cyber_hive_standards，12个月暂停局势）；接受遗传缺陷（cyber_hive_genetic_defects 局势标志）；或长期（60个月）暂停。
  "One Invisible Issue" (challenge): options: set standards (cyber_hive_standards, situation paused 12 months); accept genetic defects (cyber_hive_genetic_defects situation flag); or a long (60 months) pause.

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:6448-6548`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 众惧者 / The Many Fearing One

### 如何开始 How it starts

- 蜂巢版网络化局势（Cyberization）每月从 on_cyberization_hive_situation_random_events_list 等权重抽取一个满足条件的随机事件（共6个：2220、2260、2320、2360、2420、2460）；事件期间设置 situation_cyberization_pause。
  The hive version of the Cyberization situation draws one valid event with equal weight monthly from on_cyberization_hive_situation_random_events_list (six events: 2220, 2260, 2320, 2360, 2420, 2460); the event sets situation_cyberization_pause while open.
- 触发：局势进度>500；帝国非灭绝型，且与至少一个非格式塔国家有通信；每局至多一次。
  Trigger: situation progress > 500; the empire is not homicidal and has communications with at least one non-gestalt country; at most once.

### 剧情脉络 Story outline

- 「众惧其一」（机会）：选项——团结奖励；友善使节（nice_hive_envoys 标志）；吓人使节（scary_hive_envoys 标志）。
  "The Many Fearing One" (opportunity): options: a unity reward; friendly envoys (nice_hive_envoys flag); scary envoys (scary_hive_envoys flag).

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:6600-6689`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 一种人口，两个群体 / One Population, Two Groups

### 如何开始 How it starts

- 蜂巢版网络化局势（Cyberization）每月从 on_cyberization_hive_situation_random_events_list 等权重抽取一个满足条件的随机事件（共6个：2220、2260、2320、2360、2420、2460）；事件期间设置 situation_cyberization_pause。
  The hive version of the Cyberization situation draws one valid event with equal weight monthly from on_cyberization_hive_situation_random_events_list (six events: 2220, 2260, 2320, 2360, 2420, 2460); the event sets situation_cyberization_pause while open.
- 触发：局势进度>500；每局至多一次。
  Trigger: situation progress > 500; at most once.

### 剧情脉络 Story outline

- 「一个族群，两个群体」（挑战）：三个选项各给1800天的修正——cyber_hive_individual_drones、cyber_hive_no_individual_drones、cyber_hive_individual_leader_drones。
  "One Population, Two Groups" (challenge): three options each granting a 1800-day modifier: cyber_hive_individual_drones, cyber_hive_no_individual_drones, cyber_hive_individual_leader_drones.

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:6692-6788`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 所有人的终点 / One End For Everyone

### 如何开始 How it starts

- 蜂巢版网络化局势（Cyberization）每月从 on_cyberization_hive_situation_random_events_list 等权重抽取一个满足条件的随机事件（共6个：2220、2260、2320、2360、2420、2460）；事件期间设置 situation_cyberization_pause。
  The hive version of the Cyberization situation draws one valid event with equal weight monthly from on_cyberization_hive_situation_random_events_list (six events: 2220, 2260, 2320, 2360, 2420, 2460); the event sets situation_cyberization_pause while open.
- 触发：局势进度>750；每局至多一次。
  Trigger: situation progress > 750; at most once.

### 剧情脉络 Story outline

- 「共同的终点」（机会）：回收植入体（cyber_hive_recycling_implants，3600天）、不回收，或回收一切（cyber_hive_recycling_everything，3600天）。
  "One End For Everyone" (opportunity): recycle implants (cyber_hive_recycling_implants, 3600 days), do not recycle, or recycle everything (cyber_hive_recycling_everything, 3600 days).

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:6849-6915`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 一生的植入体 / Implants For One Lifetime

### 如何开始 How it starts

- 蜂巢版网络化局势（Cyberization）每月从 on_cyberization_hive_situation_random_events_list 等权重抽取一个满足条件的随机事件（共6个：2220、2260、2320、2360、2420、2460）；事件期间设置 situation_cyberization_pause。
  The hive version of the Cyberization situation draws one valid event with equal weight monthly from on_cyberization_hive_situation_random_events_list (six events: 2220, 2260, 2320, 2360, 2420, 2460); the event sets situation_cyberization_pause while open.
- 触发：局势进度>750；每局至多一次。
  Trigger: situation progress > 750; at most once.

### 剧情脉络 Story outline

- 「一生一次的植入」（挑战）：赛博婴儿（cyber_hive_cyber_babies，1800天）或不植入婴儿（cyber_hive_no_cyber_babies）。
  "Implants For One Lifetime" (challenge): cyber babies (cyber_hive_cyber_babies, 1800 days) or no cyber babies (cyber_hive_no_cyber_babies).

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:6918-6980`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 向后扭曲 / Bending Over Backwards

### 如何开始 How it starts

- 网络化局势（Cyberization）每月运行隐藏事件 cyber.5，从 on_cyberization_situation_random_events_list 中等权重（各1）抽取一个满足条件的随机事件（共7个：120、160、210、220、260、320、360）；事件期间设置 situation_cyberization_pause 暂停局势，结束后移除。
  The Cyberization situation runs hidden cyber.5 monthly, which draws one valid event with equal weight (1 each) from on_cyberization_situation_random_events_list (seven events: 120, 160, 210, 220, 260, 320, 360); the event sets situation_cyberization_pause while open and removes it afterwards.
- 触发：局势进度>250；每局至多一次（cyber_260_happened）。
  Trigger: situation progress > 250; at most once (cyber_260_happened).

### 剧情脉络 Story outline

- 「委曲求全」（挑战）：植入试验伤及受试者。选项：暂缓（局势暂停标志6个月）；赔偿受害者（cyber_victim_compensation 360天）；威权者强制测试（按统治者/专家/工人/所有人四档修正之一，180天）。
  "Bending Over Backwards" (challenge): implant trials harm test subjects. Options: pause (timed situation flag, 6 months); compensate the victims (cyber_victim_compensation 360 days); authoritarians force testing (one of four modifiers by class: rulers / specialists / workers / everyone, 180 days).

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:942-1031`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 幼体潜力 / Infantile Potential

### 如何开始 How it starts

- 网络化局势（Cyberization）每月运行隐藏事件 cyber.5，从 on_cyberization_situation_random_events_list 中等权重（各1）抽取一个满足条件的随机事件（共7个：120、160、210、220、260、320、360）；事件期间设置 situation_cyberization_pause 暂停局势，结束后移除。
  The Cyberization situation runs hidden cyber.5 monthly, which draws one valid event with equal weight (1 each) from on_cyberization_situation_random_events_list (seven events: 120, 160, 210, 220, 260, 320, 360); the event sets situation_cyberization_pause while open and removes it afterwards.
- 触发：局势进度>500；每局至多一次（cyber_320_happened）。
  Trigger: situation progress > 500; at most once (cyber_320_happened).

### 剧情脉络 Story outline

- 「婴儿潜能」（机会）：选项a——出生即植入（cyber_birth_implants 修正与国家标志；该标志是“家长控制”cyber.805 的前提）；选项b——保留自然童年（cyber_natural_childhood）。
  "Infantile Potential" (opportunity): option a, implants from birth (cyber_birth_implants modifier and country flag; that flag is the precondition of "Parental Controls", cyber.805); option b, natural childhood (cyber_natural_childhood).

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:1257-1379`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 转化阵痛 / Conversion Pains

### 如何开始 How it starts

- 网络化局势（Cyberization）每月运行隐藏事件 cyber.5，从 on_cyberization_situation_random_events_list 中等权重（各1）抽取一个满足条件的随机事件（共7个：120、160、210、220、260、320、360）；事件期间设置 situation_cyberization_pause 暂停局势，结束后移除。
  The Cyberization situation runs hidden cyber.5 monthly, which draws one valid event with equal weight (1 each) from on_cyberization_situation_random_events_list (seven events: 120, 160, 210, 220, 260, 320, 360); the event sets situation_cyberization_pause while open and removes it afterwards.
- 触发：局势进度>500；每局至多一次（cyber_360_happened）。
  Trigger: situation progress > 500; at most once (cyber_360_happened).

### 剧情脉络 Story outline

- 「转化之痛」（挑战）：选项——暂缓6个月；死亡崇拜（murdered_martyrs）；私营医疗企业（artificial_pain_relief）；奴隶行会的锁链实验（chained_experiments，720天）；承受反对（cyber_opposition，360天）。
  "Conversion Pains" (challenge): options: pause 6 months; death cult (murdered_martyrs); private-healthcare corporation (artificial_pain_relief); slaver guilds' chained experiments (chained_experiments, 720 days); face the opposition (cyber_opposition, 360 days).

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:1382-1486`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 义体安全漏洞 / Cyber Security Breach

### 如何开始 How it starts

- “未来冲击”事件链后段：工作/家庭事件结束后隐藏事件 cyber.1000 从 on_futureshock_chain_leisure_events_list（7个事件，权重各5：休闲 1005/1010/1030/1055，社会 1205/1210/1255）抽取一个。
  Late part of the "Future Shock" event chain: after the work/family event hidden cyber.1000 draws one event from on_futureshock_chain_leisure_events_list (7 events, weight 5 each: leisure 1005/1010/1030/1055, society 1205/1210/1255).
- 无额外触发条件。
  No extra trigger.

### 剧情脉络 Story outline

- 1255「网络安全入侵」→ 180+随机60天 1260「神经操控」（leak_distrust；有赛博格/被黑客领袖会受影响）→ 360+随机60天 1265「精神劫持者」→ a/c 360+随机60天 1275「神经学防火墙」（设 firewall_built，可得研究选项）；b 90+随机5天 1270「重启，更新」。
  1255 "Cyber Security Breach" -> 1260 "Neuromancy" after 180 days (+ random 60) (leak_distrust; cyborg / hacked leaders are affected) -> 1265 "Mind Jackers" after 360 (+ random 60) -> a/c 1275 "Neurological Firewalls" after 360 (+ random 60) (sets firewall_built, may give a research option); b 1270 "Rebooted; Renewed" after 90 (+ random 5).
- 事件结束后180+随机90天由隐藏事件 cyber.1500 按政体权威选出最终事件 1505–1525 之一（跨故事的共享结局，视为枢纽）。
  After 180 days (+ random 90) hidden cyber.1500 picks one of the final events 1505-1525 by government authority (a shared ending across stories, treated as a hub).

### 分支与结局 Branches and outcomes

- 1270 与 1275 互斥（取决于1265的选项）。
  1270 and 1275 are exclusive (by the 1265 option).

### 条件与文明差异 Conditions and variants

- 领袖特质 leader_trait_cyborg / leader_trait_hacked 影响后果。
  Leader traits leader_trait_cyborg / leader_trait_hacked affect the outcome.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:5274-5535`；`common/on_actions/00_on_actions.txt`
- 已核对：链顺序与延迟、衔接到 cyber.1500。
  Checked: chain order and delays, the link to cyber.1500.

## 激进外表 / Radical Image

### 如何开始 How it starts

- “未来冲击”事件链中段：网络化局势结束后 cyber.500 选出 505–525 之一，约180+随机90天后隐藏事件 cyber.600 从 on_futureshock_chain_work_family_events_list（11个事件，权重各5：工作 610/615/625/655，家庭 805/810/815/820/830/840/855）抽取一个。
  Middle of the "Future Shock" event chain: after the Cyberization situation ends cyber.500 picks one of 505-525; about 180 days (+ random 90) later hidden cyber.600 draws one event from on_futureshock_chain_work_family_events_list (11 events, weight 5 each: work 610/615/625/655, family 805/810/815/820/830/840/855).
- 触发：不是意识集合体，起源不是网络信条/断镣/复仇/食尸者，且未掌握基因定制科技。
  Trigger: not Gestalt Consciousness, origin not Cybernetic Creed / Broken Shackles / Payback / Necrophage, and no Gene Tailoring technology.

### 剧情脉络 Story outline

- 820「激进形象」：a 团结奖励，约一半概率 20+随机20天后 821「激进抗议」；b radical_image 修正，25%概率 40+随机30天后 822「激进体质」（需 radical_image）；c radical_insights（排外者不可选）。
  820 "Radical Image": a unity reward, with about a 50% chance of 821 "Radical Protests" after 20 days (+ random 20); b radical_image modifier, with 25% chance of 822 "Radical Physiology" after 40 days (+ random 30) (needs radical_image); c radical_insights (not for fanatic xenophobes).
- 821：驳回（radical_image_denied，威权有版本）或维护（radical_image_upheld）；822：能量选项或移除 radical_image；其余路径180+随机90天后 cyber.1000。
  821: deny (radical_image_denied, authoritarian variant) or uphold (radical_image_upheld); 822: an energy option or remove radical_image; every path then reaches cyber.1000 after 180 days (+ random 90).

### 分支与结局 Branches and outcomes

- 821 与 822 来自不同选项，互斥。
  821 and 822 come from different options and are exclusive.

### 条件与文明差异 Conditions and variants

- 起源或科技不符合则本事件不出现。
  The event does not appear if origin or technology exclude it.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:3637-3890`；`common/on_actions/00_on_actions.txt`
- 已核对：触发、概率、后续事件。
  Checked: trigger, probabilities, follow-ups.

## 义体风湿 / Shivers

### 如何开始 How it starts

- “未来冲击”事件链中段：网络化局势结束后 cyber.500 选出 505–525 之一，约180+随机90天后隐藏事件 cyber.600 从 on_futureshock_chain_work_family_events_list（11个事件，权重各5：工作 610/615/625/655，家庭 805/810/815/820/830/840/855）抽取一个。
  Middle of the "Future Shock" event chain: after the Cyberization situation ends cyber.500 picks one of 505-525; about 180 days (+ random 90) later hidden cyber.600 draws one event from on_futureshock_chain_work_family_events_list (11 events, weight 5 each: work 610/615/625/655, family 805/810/815/820/830/840/855).
- 触发：拥有一颗寒冷（is_cold）且有赛博格（trait_cybernetic）物种的星球。
  Trigger: an owned cold (is_cold) planet that has a species with the Cybernetic trait.

### 剧情脉络 Story outline

- 830「寒冷金属」：a 启用“Cold Metal”特殊项目 → 835「医疗报告」（1800+随机100天后 cyber.1000）；b 无视，180+随机90天后 cyber.1000。
  830 "Shivers": a enables the "Cold Metal" project -> 835 "Medical Report" (cyber.1000 after 1800 days + random 100); b ignores it, cyber.1000 after 180 days (+ random 90).
- 835：选项给能量或团结、移除 cold_metal_chain 标志，或把人口迁离寒冷星球。
  835: options give energy or unity and remove the cold_metal_chain flag, or resettle the pops from the cold planet.

### 分支与结局 Branches and outcomes

- a、b 互斥。
  a and b are exclusive.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:3894-4096`；`common/on_actions/00_on_actions.txt`
- 已核对：触发、项目与 835 的衔接。
  Checked: trigger, project and the 835 link.

## 提高成绩 / Making the Grade

### 如何开始 How it starts

- “未来冲击”事件链中段：网络化局势结束后 cyber.500 选出 505–525 之一，约180+随机90天后隐藏事件 cyber.600 从 on_futureshock_chain_work_family_events_list（11个事件，权重各5：工作 610/615/625/655，家庭 805/810/815/820/830/840/855）抽取一个。
  Middle of the "Future Shock" event chain: after the Cyberization situation ends cyber.500 picks one of 505-525; about 180 days (+ random 90) later hidden cyber.600 draws one event from on_futureshock_chain_work_family_events_list (11 events, weight 5 each: work 610/615/625/655, family 805/810/815/820/830/840/855).
- 无额外触发条件；选项按国家标志 cyber_control_government / _corporate / _independent 出现。
  No extra trigger; options appear by country flags cyber_control_government / _corporate / _independent.

### 剧情脉络 Story outline

- 855「做个好学生」：政府控制线选项 → 865「杰出领袖」；企业/独立线选项（cyber_education，平等主义有加成）→ 860「平等的卓越」；各自180+随机90天后 cyber.1000。
  855 "Making the Grade": the government-control options lead to 865 "Exceptional Leaders"; the corporate / independent options (cyber_education; egalitarian bonus) lead to 860 "Egalitarian Excellence"; each then reaches cyber.1000 after 180 days (+ random 90).

### 分支与结局 Branches and outcomes

- 860 与 865 互斥（取决于控制权标志）。
  860 and 865 are exclusive (decided by the control flag).

### 条件与文明差异 Conditions and variants

- 控制权标志来自网络化局势阶段事件（见起源故事）。
  The control flags come from the Cyberization stage events (see that story).

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:4222-4388`；`common/on_actions/00_on_actions.txt`
- 已核对：选项条件与去向。
  Checked: option conditions and destinations.

## 售卖天空 / For Sale: The Sky

### 如何开始 How it starts

- “未来冲击”事件链后段：工作/家庭事件结束后隐藏事件 cyber.1000 从 on_futureshock_chain_leisure_events_list（7个事件，权重各5：休闲 1005/1010/1030/1055，社会 1205/1210/1255）抽取一个。
  Late part of the "Future Shock" event chain: after the work/family event hidden cyber.1000 draws one event from on_futureshock_chain_leisure_events_list (7 events, weight 5 each: leisure 1005/1010/1030/1055, society 1205/1210/1255).
- 触发：与某巨型企业有商业协定，且自己不是地下帝国。
  Trigger: a commercial pact with a megacorp, and the empire is not a subterranean empire.

### 剧情脉络 Story outline

- 1010「出售天空」：a/b 签约（sold_sky_1 / 巨型企业版）→ 180+随机90天后 1015；c 团结奖励；d 拒绝；b/d 路径随后进入 cyber.1500。
  1010 "For Sale: The Sky": a/b sign (sold_sky_1 / megacorp variant) -> 1015 after 180 days (+ random 90); c unity reward; d refuse; b/d paths continue to cyber.1500.
- 1015：升级为 sold_sky_2 并置天空广告牌，或撤回；之后 cyber.1500。
  1015: upgrade to sold_sky_2 with sky billboards, or withdraw; then cyber.1500.
- 事件结束后180+随机90天由隐藏事件 cyber.1500 按政体权威选出最终事件 1505–1525 之一（跨故事的共享结局，视为枢纽）。
  After 180 days (+ random 90) hidden cyber.1500 picks one of the final events 1505-1525 by government authority (a shared ending across stories, treated as a hub).

### 分支与结局 Branches and outcomes

- 1015 只在签约后出现。
  1015 appears only after signing.

### 条件与文明差异 Conditions and variants

- 巨型企业与商会政体有专属选项。
  Megacorps and Merchant Guilds civic have their own options.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:4474-4734`；`common/on_actions/00_on_actions.txt`
- 已核对：触发、选项与1015衔接。
  Checked: trigger, options and the 1015 link.

## 彰显意图 / Manifest Purpose

### 如何开始 How it starts

- Assimilator 网络传统 tr_cybernetics_assimilator_adopt 启用且有机器同化者政体、已具备机器时代DLC时，延迟2天触发（common/traditions/01_cybernetics_assimilator.txt）。
  Fires 2 days after the Assimilator cybernetics tradition (tr_cybernetics_assimilator_adopt) is enabled for a Machine Assimilator empire with the Machine Age DLC (common/traditions/01_cybernetics_assimilator.txt).

### 剧情脉络 Story outline

- 「明确的目的」：设 driven_cybernetics 标志，选项给团结；若已有 driven_memory_aggregator 或 driven_neural_chorus 标志则 2 天后 2015「先进同化者」，那里在记忆聚合器与神经合唱两种选择中二选一。
  "Manifest Purpose": sets driven_cybernetics and gives unity; if driven_memory_aggregator or driven_neural_chorus is set 2015 "Advanced Assimilators" follows 2 days later, where the choice is between the memory aggregator and the neural chorus.

### 分支与结局 Branches and outcomes

- 单个窗口，选项只带来效果，无后续事件。
  One window; the options only apply effects, no follow-up events.

### 条件与文明差异 Conditions and variants

- 除触发条件所列外无额外文明差异。
  No further empire variants beyond the trigger conditions listed.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/machine_age_situation_events_1.txt:7092-7179
- 已核对：触发条件、选项效果；编译树与脚本一致。
  Checked: trigger conditions and option effects; the compiled tree matches the script.

## 难以预料的机械故障 / Unforeseeable Mechanical Failure

### 如何开始 How it starts

- “未来冲击”事件链中段：网络化局势结束后 cyber.500 选出 505–525 之一，约180+随机90天后隐藏事件 cyber.600 从 on_futureshock_chain_work_family_events_list（11个事件，权重各5：工作 610/615/625/655，家庭 805/810/815/820/830/840/855）抽取一个。
  Middle of the "Future Shock" event chain: after the Cyberization situation ends cyber.500 picks one of 505-525; about 180 days (+ random 90) later hidden cyber.600 draws one event from on_futureshock_chain_work_family_events_list (11 events, weight 5 each: work 610/615/625/655, family 805/810/815/820/830/840/855).
- 触发：帝国没有国家标志 cyber_control_independent，没有“共担”政体，也不是工人合作社。
  Trigger: the empire has no cyber_control_independent flag, no Shared Burden civic and is not a worker co-op.

### 剧情脉络 Story outline

- 655「不可预见的机械故障」：a 每月团结（无风险）；b 获得 worse_parts，5% 概率 90+随机90天后 660「不可预见的社会故障」；c 获得能量与 worse_parts，30% 概率进入 660；d 采用 optimized_parts。无660时180+随机90天后 cyber.1000。
  655 "Unforeseeable Mechanical Failure": a monthly unity (no risk); b worse_parts with a 5% chance of 660 "Unforeseeable Societal Failure" after 90 days (+ random 90); c energy and worse_parts with a 30% chance of 660; d optimized_parts. Without 660, cyber.1000 follows after 180 days (+ random 90).
- 660：移除 worse_parts，或 discontent 修正（巨型企业付500团结，警察国家/反乌托邦有版本）；之后90+随机90天由 cyber.1000 衔接。
  660: removes worse_parts, or a discontent modifier (megacorps pay 500 unity; Police State / Dystopian have variants); cyber.1000 follows after 90 days (+ random 90).

### 分支与结局 Branches and outcomes

- 660 只在选项 b/c 的随机分支中出现。
  660 appears only in the random branches of options b and c.

### 条件与文明差异 Conditions and variants

- 巨型企业与警察国家等政体在660有专属选项。
  Megacorps and Police State / Dystopian civics get their own options in 660.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:3178-3360`；`common/on_actions/00_on_actions.txt`
- 已核对：触发、概率（5/95、30/70）、660 的选项与衔接。
  Checked: trigger, probabilities (5/95, 30/70), options of 660 and the link-up.

## 再创新高 / Limit Breaker

### 如何开始 How it starts

- “未来冲击”事件链后段：工作/家庭事件结束后隐藏事件 cyber.1000 从 on_futureshock_chain_leisure_events_list（7个事件，权重各5：休闲 1005/1010/1030/1055，社会 1205/1210/1255）抽取一个。
  Late part of the "Future Shock" event chain: after the work/family event hidden cyber.1000 draws one event from on_futureshock_chain_leisure_events_list (7 events, weight 5 each: leisure 1005/1010/1030/1055, society 1205/1210/1255).
- 无额外触发条件。
  No extra trigger.

### 剧情脉络 Story outline

- 「极限突破」：选项——cyber_athletes（唯物主义有加成）、cyber_athlete_leagues、limited_cyber_athletes。
  "Limit Breaker": options: cyber_athletes (materialist bonus), cyber_athlete_leagues, limited_cyber_athletes.
- 事件结束后180+随机90天由隐藏事件 cyber.1500 按政体权威选出最终事件 1505–1525 之一（跨故事的共享结局，视为枢纽）。
  After 180 days (+ random 90) hidden cyber.1500 picks one of the final events 1505-1525 by government authority (a shared ending across stories, treated as a hub).

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:4398-4471`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 病态记忆 / Illicit Memories

### 如何开始 How it starts

- “未来冲击”事件链后段：工作/家庭事件结束后隐藏事件 cyber.1000 从 on_futureshock_chain_leisure_events_list（7个事件，权重各5：休闲 1005/1010/1030/1055，社会 1205/1210/1255）抽取一个。
  Late part of the "Future Shock" event chain: after the work/family event hidden cyber.1000 draws one event from on_futureshock_chain_leisure_events_list (7 events, weight 5 each: leisure 1005/1010/1030/1055, society 1205/1210/1255).
- 无额外触发条件。
  No extra trigger.

### 剧情脉络 Story outline

- 「非法记忆」：选项——entertainment_crackdown、endorsed_entertainment、illicit_entertainment、decadent_entertainment，死亡崇拜者有 deadly_entertainment。
  "Illicit Memories": options: entertainment_crackdown, endorsed_entertainment, illicit_entertainment, decadent_entertainment; death cults get deadly_entertainment.
- 事件结束后180+随机90天由隐藏事件 cyber.1500 按政体权威选出最终事件 1505–1525 之一（跨故事的共享结局，视为枢纽）。
  After 180 days (+ random 90) hidden cyber.1500 picks one of the final events 1505-1525 by government authority (a shared ending across stories, treated as a hub).

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:4820-4925`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 间谍游戏 / Spy Games

### 如何开始 How it starts

- “未来冲击”事件链后段：工作/家庭事件结束后隐藏事件 cyber.1000 从 on_futureshock_chain_leisure_events_list（7个事件，权重各5：休闲 1005/1010/1030/1055，社会 1205/1210/1255）抽取一个。
  Late part of the "Future Shock" event chain: after the work/family event hidden cyber.1000 draws one event from on_futureshock_chain_leisure_events_list (7 events, weight 5 each: leisure 1005/1010/1030/1055, society 1205/1210/1255).
- 触发：银河社群已成立且自己是成员，且没有“神秘工程学”飞升天赋。
  Trigger: the Galactic Community exists and the empire is a member, without the Enigmatic Engineering ascension perk.

### 剧情脉络 Story outline

- 「间谍游戏」：入侵事件的应对——cyber_breach_overcome（军国加成）、cyber_breach_forgive、cyber_breach_ban，或花影响力。
  "Spy Games": responses to a breach: cyber_breach_overcome (militarist bonus), cyber_breach_forgive, cyber_breach_ban, or spend influence.
- 事件结束后180+随机90天由隐藏事件 cyber.1500 按政体权威选出最终事件 1505–1525 之一（跨故事的共享结局，视为枢纽）。
  After 180 days (+ random 90) hidden cyber.1500 picks one of the final events 1505-1525 by government authority (a shared ending across stories, treated as a hub).

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:4930-5088`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 感官审查 / Sensory Censorship

### 如何开始 How it starts

- “未来冲击”事件链后段：工作/家庭事件结束后隐藏事件 cyber.1000 从 on_futureshock_chain_leisure_events_list（7个事件，权重各5：休闲 1005/1010/1030/1055，社会 1205/1210/1255）抽取一个。
  Late part of the "Future Shock" event chain: after the work/family event hidden cyber.1000 draws one event from on_futureshock_chain_leisure_events_list (7 events, weight 5 each: leisure 1005/1010/1030/1055, society 1205/1210/1255).
- 无额外触发条件。
  No extra trigger.

### 剧情脉络 Story outline

- 「感官审查」：选项——cyber_censure_truth、_total、_partial；威权有 cyber_censure_authoritarian。
  "Sensory Censorship": options: cyber_censure_truth, _total, _partial; authoritarians get cyber_censure_authoritarian.
- 事件结束后180+随机90天由隐藏事件 cyber.1500 按政体权威选出最终事件 1505–1525 之一（跨故事的共享结局，视为枢纽）。
  After 180 days (+ random 90) hidden cyber.1500 picks one of the final events 1505-1525 by government authority (a shared ending across stories, treated as a hub).

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:5099-5181`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 潜意识骇入传讯 / Subliminhack Messaging

### 如何开始 How it starts

- “未来冲击”事件链后段：工作/家庭事件结束后隐藏事件 cyber.1000 从 on_futureshock_chain_leisure_events_list（7个事件，权重各5：休闲 1005/1010/1030/1055，社会 1205/1210/1255）抽取一个。
  Late part of the "Future Shock" event chain: after the work/family event hidden cyber.1000 draws one event from on_futureshock_chain_leisure_events_list (7 events, weight 5 each: leisure 1005/1010/1030/1055, society 1205/1210/1255).
- 无额外触发条件。
  No extra trigger.

### 剧情脉络 Story outline

- 「潜意识黑客信息」：禁止、允许、许可（巨型企业加成），灵性者另有 hallowed 版本。
  "Subliminhack Messaging": ban, allow, license (megacorp bonus); spiritualists get a hallowed variant.
- 事件结束后180+随机90天由隐藏事件 cyber.1500 按政体权威选出最终事件 1505–1525 之一（跨故事的共享结局，视为枢纽）。
  After 180 days (+ random 90) hidden cyber.1500 picks one of the final events 1505-1525 by government authority (a shared ending across stories, treated as a hub).

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:5184-5267`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 帝国万岁 / Long Live the Empire

### 如何开始 How it starts

- “未来冲击”事件链的终点：休闲/社会事件结束后180+随机90天，隐藏事件 cyber.1500 按政体权威（switch has_authority）分发：民主 1505、寡头 1510、独裁 1515、帝制 1520、企业 1525。
  End of the "Future Shock" chain: 180 days (+ random 90) after the leisure/society event hidden cyber.1500 switches on has_authority: democratic 1505, oligarchic 1510, dictatorial 1515, imperial 1520, corporate 1525.

### 剧情脉络 Story outline

- 「帝制政体」的最终事件：国家选择个人主义（cyber_individualist）或集体主义（cyber_collectivist）的网络化取向，设置相应国家标志；另有一个保留现状的选项。
  The final event for imperial governments: the country picks an individualist (cyber_individualist) or collectivist (cyber_collectivist) orientation of cyberization and the matching country flag is set; a third option keeps the status quo.

### 分支与结局 Branches and outcomes

- 故事终点；五个政体版本互斥（由 has_authority 决定）。
  The end of the chain; the five authority versions are exclusive (by has_authority).

### 条件与文明差异 Conditions and variants

- 仅出现给帝制权威的国家。
  Shown only to imperial (authority auth_imperial) countries.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/machine_age_situation_events_1.txt:5932-6094
- 说明：这十个最终事件（cyber/synth 1505–1525）不在任何审阅者的分配列表中，作为连带内容一并审阅。
  Note: these ten final events (cyber/synth 1505-1525) are in no reviewer's assignment list and were reviewed as part of the same chains.
- 已核对：触发条件、选项效果；编译树与脚本一致。
  Checked: trigger conditions and option effects; the compiled tree matches the script.

## 社会2.0 / Society 2.0

### 如何开始 How it starts

- “未来冲击”事件链的终点：休闲/社会事件结束后180+随机90天，隐藏事件 cyber.1500 按政体权威（switch has_authority）分发：民主 1505、寡头 1510、独裁 1515、帝制 1520、企业 1525。
  End of the "Future Shock" chain: 180 days (+ random 90) after the leisure/society event hidden cyber.1500 switches on has_authority: democratic 1505, oligarchic 1510, dictatorial 1515, imperial 1520, corporate 1525.

### 剧情脉络 Story outline

- 「民主政体」的最终事件：国家选择个人主义（cyber_individualist）或集体主义（cyber_collectivist）的网络化取向，设置相应国家标志；另有一个保留现状的选项。
  The final event for democratic governments: the country picks an individualist (cyber_individualist) or collectivist (cyber_collectivist) orientation of cyberization and the matching country flag is set; a third option keeps the status quo.

### 分支与结局 Branches and outcomes

- 故事终点；五个政体版本互斥（由 has_authority 决定）。
  The end of the chain; the five authority versions are exclusive (by has_authority).

### 条件与文明差异 Conditions and variants

- 仅出现给民主权威的国家。
  Shown only to democratic (authority auth_democratic) countries.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/machine_age_situation_events_1.txt:5576-5664
- 说明：这十个最终事件（cyber/synth 1505–1525）不在任何审阅者的分配列表中，作为连带内容一并审阅。
  Note: these ten final events (cyber/synth 1505-1525) are in no reviewer's assignment list and were reviewed as part of the same chains.
- 已核对：触发条件、选项效果；编译树与脚本一致。
  Checked: trigger conditions and option effects; the compiled tree matches the script.

## 权力结构重构 / Power Restructured

### 如何开始 How it starts

- “未来冲击”事件链的终点：休闲/社会事件结束后180+随机90天，隐藏事件 cyber.1500 按政体权威（switch has_authority）分发：民主 1505、寡头 1510、独裁 1515、帝制 1520、企业 1525。
  End of the "Future Shock" chain: 180 days (+ random 90) after the leisure/society event hidden cyber.1500 switches on has_authority: democratic 1505, oligarchic 1510, dictatorial 1515, imperial 1520, corporate 1525.

### 剧情脉络 Story outline

- 「寡头政体」的最终事件：国家选择个人主义（cyber_individualist）或集体主义（cyber_collectivist）的网络化取向，设置相应国家标志；另有一个保留现状的选项。
  The final event for oligarchic governments: the country picks an individualist (cyber_individualist) or collectivist (cyber_collectivist) orientation of cyberization and the matching country flag is set; a third option keeps the status quo.

### 分支与结局 Branches and outcomes

- 故事终点；五个政体版本互斥（由 has_authority 决定）。
  The end of the chain; the five authority versions are exclusive (by has_authority).

### 条件与文明差异 Conditions and variants

- 仅出现给寡头权威的国家。
  Shown only to oligarchic (authority auth_oligarchic) countries.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/machine_age_situation_events_1.txt:5665-5760
- 说明：这十个最终事件（cyber/synth 1505–1525）不在任何审阅者的分配列表中，作为连带内容一并审阅。
  Note: these ten final events (cyber/synth 1505-1525) are in no reviewer's assignment list and were reviewed as part of the same chains.
- 已核对：触发条件、选项效果；编译树与脚本一致。
  Checked: trigger conditions and option effects; the compiled tree matches the script.

## 人群控制 / Crowd Controlled

### 如何开始 How it starts

- “未来冲击”事件链的终点：休闲/社会事件结束后180+随机90天，隐藏事件 cyber.1500 按政体权威（switch has_authority）分发：民主 1505、寡头 1510、独裁 1515、帝制 1520、企业 1525。
  End of the "Future Shock" chain: 180 days (+ random 90) after the leisure/society event hidden cyber.1500 switches on has_authority: democratic 1505, oligarchic 1510, dictatorial 1515, imperial 1520, corporate 1525.

### 剧情脉络 Story outline

- 「独裁政体」的最终事件：国家选择个人主义（cyber_individualist）或集体主义（cyber_collectivist）的网络化取向，设置相应国家标志；独裁者按统治者类型（官员/指挥官/科学家/空缺）出现不同的集体主义选项；另有一个保留现状的选项。
  The final event for dictatorial governments: the country picks an individualist (cyber_individualist) or collectivist (cyber_collectivist) orientation of cyberization and the matching country flag is set; dictatorships get different collectivist options by ruler type (official / commander / scientist / vacant); a third option keeps the status quo.

### 分支与结局 Branches and outcomes

- 故事终点；五个政体版本互斥（由 has_authority 决定）。
  The end of the chain; the five authority versions are exclusive (by has_authority).

### 条件与文明差异 Conditions and variants

- 仅出现给独裁权威的国家。
  Shown only to dictatorial (authority auth_dictatorial) countries.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/machine_age_situation_events_1.txt:5761-5931
- 说明：这十个最终事件（cyber/synth 1505–1525）不在任何审阅者的分配列表中，作为连带内容一并审阅。
  Note: these ten final events (cyber/synth 1505-1525) are in no reviewer's assignment list and were reviewed as part of the same chains.
- 已核对：触发条件、选项效果；编译树与脚本一致。
  Checked: trigger conditions and option effects; the compiled tree matches the script.

## 植入体入股 / Implants Incorporated

### 如何开始 How it starts

- “未来冲击”事件链的终点：休闲/社会事件结束后180+随机90天，隐藏事件 cyber.1500 按政体权威（switch has_authority）分发：民主 1505、寡头 1510、独裁 1515、帝制 1520、企业 1525。
  End of the "Future Shock" chain: 180 days (+ random 90) after the leisure/society event hidden cyber.1500 switches on has_authority: democratic 1505, oligarchic 1510, dictatorial 1515, imperial 1520, corporate 1525.

### 剧情脉络 Story outline

- 「企业政体」的最终事件：国家选择个人主义（cyber_individualist）或集体主义（cyber_collectivist）的网络化取向，设置相应国家标志；另有一个保留现状的选项。
  The final event for corporate governments: the country picks an individualist (cyber_individualist) or collectivist (cyber_collectivist) orientation of cyberization and the matching country flag is set; a third option keeps the status quo.

### 分支与结局 Branches and outcomes

- 故事终点；五个政体版本互斥（由 has_authority 决定）。
  The end of the chain; the five authority versions are exclusive (by has_authority).

### 条件与文明差异 Conditions and variants

- 仅出现给企业权威的国家。
  Shown only to corporate (authority auth_corporate) countries.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/machine_age_situation_events_1.txt:6095-6200
- 说明：这十个最终事件（cyber/synth 1505–1525）不在任何审阅者的分配列表中，作为连带内容一并审阅。
  Note: these ten final events (cyber/synth 1505-1525) are in no reviewer's assignment list and were reviewed as part of the same chains.
- 已核对：触发条件、选项效果；编译树与脚本一致。
  Checked: trigger conditions and option effects; the compiled tree matches the script.

## 方便极乐 / Instant Bliss

### 如何开始 How it starts

- “未来冲击”事件链中段：网络化局势结束后 cyber.500 选出 505–525 之一，约180+随机90天后隐藏事件 cyber.600 从 on_futureshock_chain_work_family_events_list（11个事件，权重各5：工作 610/615/625/655，家庭 805/810/815/820/830/840/855）抽取一个。
  Middle of the "Future Shock" event chain: after the Cyberization situation ends cyber.500 picks one of 505-525; about 180 days (+ random 90) later hidden cyber.600 draws one event from on_futureshock_chain_work_family_events_list (11 events, weight 5 each: work 610/615/625/655, family 805/810/815/820/830/840/855).
- 无额外触发条件（仅池抽取）。
  No extra trigger (pool draw only).

### 剧情脉络 Story outline

- 「即时幸福」：虚拟世界的诱惑使工人偷懒。选项——商业化、地下化（均改变能量与变量）或监管（cyber_event_bliss_regulate）。
  "Instant Bliss": virtual-world temptation makes workers slack. Options: commercialize or let it go underground (both change energy and a variable) or regulate it (cyber_event_bliss_regulate).
- 选项后180+随机90天由 cyber.1000 抽取休闲/社会事件。
  After the option, cyber.1000 draws a leisure/society event 180 days (+ random 90) later.

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:2916-3002`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 工作生活分离 / Work-Life Divide

### 如何开始 How it starts

- “未来冲击”事件链中段：网络化局势结束后 cyber.500 选出 505–525 之一，约180+随机90天后隐藏事件 cyber.600 从 on_futureshock_chain_work_family_events_list（11个事件，权重各5：工作 610/615/625/655，家庭 805/810/815/820/830/840/855）抽取一个。
  Middle of the "Future Shock" event chain: after the Cyberization situation ends cyber.500 picks one of 505-525; about 180 days (+ random 90) later hidden cyber.600 draws one event from on_futureshock_chain_work_family_events_list (11 events, weight 5 each: work 610/615/625/655, family 805/810/815/820/830/840/855).
- 无额外触发条件。
  No extra trigger.

### 剧情脉络 Story outline

- 「工作与生活分离」：选项——自行安排（cyber_event_worklife_own，平等主义/巨型企业有加成）；休假（_leave）；隔离（_isolate）。
  "Work-Life Divide": options: workers manage themselves (cyber_event_worklife_own; bonus for egalitarian / megacorp); leave (_leave); isolate (_isolate).
- 选项后由 cyber.1000 衔接。
  Followed by cyber.1000.

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:3005-3078`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 付费订阅 / Subscription Based Monetization

### 如何开始 How it starts

- “未来冲击”事件链中段：网络化局势结束后 cyber.500 选出 505–525 之一，约180+随机90天后隐藏事件 cyber.600 从 on_futureshock_chain_work_family_events_list（11个事件，权重各5：工作 610/615/625/655，家庭 805/810/815/820/830/840/855）抽取一个。
  Middle of the "Future Shock" event chain: after the Cyberization situation ends cyber.500 picks one of 505-525; about 180 days (+ random 90) later hidden cyber.600 draws one event from on_futureshock_chain_work_family_events_list (11 events, weight 5 each: work 610/615/625/655, family 805/810/815/820/830/840/855).
- 无额外触发条件。
  No extra trigger.

### 剧情脉络 Story outline

- 「订阅制变现」：选项——禁止（cyber_subscription_ban）；允许订阅模式（巨型企业另有版本）；限制（cyber_subscription_limited）。
  "Subscription Based Monetization": options: ban it (cyber_subscription_ban); allow the subscription model (a megacorp variant exists); limit it (cyber_subscription_limited).
- 选项后由 cyber.1000 衔接。
  Followed by cyber.1000.

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:3083-3173`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 家长控制 / Parental Controls

### 如何开始 How it starts

- “未来冲击”事件链中段：网络化局势结束后 cyber.500 选出 505–525 之一，约180+随机90天后隐藏事件 cyber.600 从 on_futureshock_chain_work_family_events_list（11个事件，权重各5：工作 610/615/625/655，家庭 805/810/815/820/830/840/855）抽取一个。
  Middle of the "Future Shock" event chain: after the Cyberization situation ends cyber.500 picks one of 505-525; about 180 days (+ random 90) later hidden cyber.600 draws one event from on_futureshock_chain_work_family_events_list (11 events, weight 5 each: work 610/615/625/655, family 805/810/815/820/830/840/855).
- 触发：已设置国家标志 cyber_birth_implants（来自 cyber.320 选项a）。
  Trigger: country flag cyber_birth_implants set (from cyber.320 option a).

### 剧情脉络 Story outline

- 「家长控制」：选项——cyber_event_parental_control（灵性者另有加成）；cyber_event_parental_limited；cyber_event_parental_enforcers（威权加成）。
  "Parental Controls": options: cyber_event_parental_control (extra for spiritualists); cyber_event_parental_limited; cyber_event_parental_enforcers (authoritarian bonus).
- 选项后由 cyber.1000 衔接。
  Followed by cyber.1000.

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:3369-3438`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 知识传输 / Knowledge Transfer

### 如何开始 How it starts

- “未来冲击”事件链中段：网络化局势结束后 cyber.500 选出 505–525 之一，约180+随机90天后隐藏事件 cyber.600 从 on_futureshock_chain_work_family_events_list（11个事件，权重各5：工作 610/615/625/655，家庭 805/810/815/820/830/840/855）抽取一个。
  Middle of the "Future Shock" event chain: after the Cyberization situation ends cyber.500 picks one of 505-525; about 180 days (+ random 90) later hidden cyber.600 draws one event from on_futureshock_chain_work_family_events_list (11 events, weight 5 each: work 610/615/625/655, family 805/810/815/820/830/840/855).
- 无额外触发条件。
  No extra trigger.

### 剧情脉络 Story outline

- 「知识传输」：选项——工程/物理/社会三类知识修正之一，或团结奖励。
  "Knowledge Transfer": options: an engineering, physics or society knowledge modifier, or a unity reward.
- 选项后由 cyber.1000 衔接。
  Followed by cyber.1000.

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:3441-3529`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 离散化的爱 / Decentralized Love

### 如何开始 How it starts

- “未来冲击”事件链中段：网络化局势结束后 cyber.500 选出 505–525 之一，约180+随机90天后隐藏事件 cyber.600 从 on_futureshock_chain_work_family_events_list（11个事件，权重各5：工作 610/615/625/655，家庭 805/810/815/820/830/840/855）抽取一个。
  Middle of the "Future Shock" event chain: after the Cyberization situation ends cyber.500 picks one of 505-525; about 180 days (+ random 90) later hidden cyber.600 draws one event from on_futureshock_chain_work_family_events_list (11 events, weight 5 each: work 610/615/625/655, family 805/810/815/820/830/840/855).
- 触发：不是意识集合体，也不是狂热威权或狂热平等主义。
  Trigger: not Gestalt Consciousness, and neither fanatic authoritarian nor fanatic egalitarian.

### 剧情脉络 Story outline

- 「去中心化的爱」：选项——decentralized_families（平等主义加成）或 centralized_families（威权/巨型企业加成）。
  "Decentralized Love": options: decentralized_families (egalitarian bonus) or centralized_families (authoritarian / megacorp bonus).
- 选项后由 cyber.1000 衔接。
  Followed by cyber.1000.

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:3533-3629`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 我心何向 / Where Our Hearts Will Take Us

### 如何开始 How it starts

- “未来冲击”事件链中段：网络化局势结束后 cyber.500 选出 505–525 之一，约180+随机90天后隐藏事件 cyber.600 从 on_futureshock_chain_work_family_events_list（11个事件，权重各5：工作 610/615/625/655，家庭 805/810/815/820/830/840/855）抽取一个。
  Middle of the "Future Shock" event chain: after the Cyberization situation ends cyber.500 picks one of 505-525; about 180 days (+ random 90) later hidden cyber.600 draws one event from on_futureshock_chain_work_family_events_list (11 events, weight 5 each: work 610/615/625/655, family 805/810/815/820/830/840/855).
- 触发：拥有同时带“赛博格”与“游牧”特质的物种。
  Trigger: an owned species with both the Cybernetic and Nomadic traits.

### 剧情脉络 Story outline

- 「心之所向」：选项——cyber_wanderers 修正（巨型企业另有）；中性选项；追踪游民（cyber_wanderers_tracked，威权加成）。
  "Where Our Hearts Will Take Us": options: cyber_wanderers modifier (megacorp variant); a neutral option; tracking the wanderers (cyber_wanderers_tracked, authoritarian bonus).
- 选项后180+随机100天由 cyber.1000 衔接。
  Followed by cyber.1000 after 180 days (+ random 100).

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_1.txt:4100-4216`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13（r2-mixed）
- 来源 Sources：common/traditions/01_cybernetics.txt:1–141、events/utopia_on_action_events.txt:322–726、common/special_projects/00_projects_utopia.txt:1–32、common/situations/08_machine_age_situations.txt:806–1455、events/machine_age_situation_events_1.txt
- 已核对 Checked：传统 on_enabled 分派、utopia.2500–2510、FLESH_IS_WEAK_PROJECT、两个局势定义（阶段、on_monthly、完成、阻塞条件）、cyber.1–6/20–22/100–430/500–525、cyber.2002–2400。
- 更正 Corrections：月度剧情事件原本全部挂在局势根部，现按进度门槛移到对应阶段之后；完成事件移到第四阶段之后；三个入口与对手事件标为互斥。
  Monthly story events were re-parented after their stages; completion moved after stage 4; exclusive groups added.
- 补审 Completion (2026-10-13)：第四阶段互斥事件用桥接挂到 cyber.300 之后并抑制局势根的直连；月度随机事件池以外链连到 c7a 的各单文档故事。仍有的不确定：进度速度随方针、传统与标记变化。
  Completion: stage-4 rival events bridged after cyber.300 with the direct situation edges suppressed; the monthly random pools are linked externally to c7a's one-doc stories. Remaining uncertainty: progress speed varies with approach, traditions and flags.
- 2026-12-09 并入「精神减负」（原 `event-cyber-120`）。
  2026-12-09 merged in "Mental Offload" (formerly `event-cyber-120`).
- 2026-12-09 并入「义体解离化」（原 `event-cyber-160`）。
  2026-12-09 merged in "Cybernetic Dissociation" (formerly `event-cyber-160`).
- 2026-12-09 并入「平行发展」（原 `event-cyber-210`）。
  2026-12-09 merged in "Parallel Development" (formerly `event-cyber-210`).
- 2026-12-09 并入「多肢体协作」（原 `event-cyber-220`）。
  2026-12-09 merged in "Multi-Limb Coordination" (formerly `event-cyber-220`).
- 2026-12-09 并入「这也能是我们的一员吗？」（原 `event-cyber-2220`）。
  2026-12-09 merged in "One Of Us?" (formerly `event-cyber-2220`).
- 2026-12-09 并入「隐性问题」（原 `event-cyber-2260`）。
  2026-12-09 merged in "One Invisible Issue" (formerly `event-cyber-2260`).
- 2026-12-09 并入「众惧者」（原 `event-cyber-2320`）。
  2026-12-09 merged in "The Many Fearing One" (formerly `event-cyber-2320`).
- 2026-12-09 并入「一种人口，两个群体」（原 `event-cyber-2360`）。
  2026-12-09 merged in "One Population, Two Groups" (formerly `event-cyber-2360`).
- 2026-12-09 并入「所有人的终点」（原 `event-cyber-2420`）。
  2026-12-09 merged in "One End For Everyone" (formerly `event-cyber-2420`).
- 2026-12-09 并入「一生的植入体」（原 `event-cyber-2460`）。
  2026-12-09 merged in "Implants For One Lifetime" (formerly `event-cyber-2460`).
- 2026-12-09 并入「向后扭曲」（原 `event-cyber-260`）。
  2026-12-09 merged in "Bending Over Backwards" (formerly `event-cyber-260`).
- 2026-12-09 并入「幼体潜力」（原 `event-cyber-320`）。
  2026-12-09 merged in "Infantile Potential" (formerly `event-cyber-320`).
- 2026-12-09 并入「转化阵痛」（原 `event-cyber-360`）。
  2026-12-09 merged in "Conversion Pains" (formerly `event-cyber-360`).
- 2026-12-09 并入「义体安全漏洞」（原 `event-cyber-1255`）。
  2026-12-09 merged in "Cyber Security Breach" (formerly `event-cyber-1255`).
- 2026-12-09 并入「激进外表」（原 `event-cyber-820`）。
  2026-12-09 merged in "Radical Image" (formerly `event-cyber-820`).
- 2026-12-09 并入「义体风湿」（原 `event-cyber-830`）。
  2026-12-09 merged in "Shivers" (formerly `event-cyber-830`).
- 2026-12-09 并入「提高成绩」（原 `event-cyber-855`）。
  2026-12-09 merged in "Making the Grade" (formerly `event-cyber-855`).
- 2026-12-09 并入「售卖天空」（原 `event-cyber-1010`）。
  2026-12-09 merged in "For Sale: The Sky" (formerly `event-cyber-1010`).
- 2026-12-09 并入「彰显意图」（原 `event-cyber-2010`）。
  2026-12-09 merged in "Manifest Purpose" (formerly `event-cyber-2010`).
- 2026-12-09 并入「难以预料的机械故障」（原 `event-cyber-655`）。
  2026-12-09 merged in "Unforeseeable Mechanical Failure" (formerly `event-cyber-655`).
- 2026-12-09 并入「再创新高」（原 `event-cyber-1005`）。
  2026-12-09 merged in "Limit Breaker" (formerly `event-cyber-1005`).
- 2026-12-09 并入「病态记忆」（原 `event-cyber-1030`）。
  2026-12-09 merged in "Illicit Memories" (formerly `event-cyber-1030`).
- 2026-12-09 并入「间谍游戏」（原 `event-cyber-1055`）。
  2026-12-09 merged in "Spy Games" (formerly `event-cyber-1055`).
- 2026-12-09 并入「感官审查」（原 `event-cyber-1205`）。
  2026-12-09 merged in "Sensory Censorship" (formerly `event-cyber-1205`).
- 2026-12-09 并入「潜意识骇入传讯」（原 `event-cyber-1210`）。
  2026-12-09 merged in "Subliminhack Messaging" (formerly `event-cyber-1210`).
- 2026-12-09 并入「帝国万岁」（原 `event-cyber-1520`）。
  2026-12-09 merged in "Long Live the Empire" (formerly `event-cyber-1520`).
- 2026-12-09 并入「社会2.0」（原 `event-cyber-1505`）。
  2026-12-09 merged in "Society 2.0" (formerly `event-cyber-1505`).
- 2026-12-09 并入「权力结构重构」（原 `event-cyber-1510`）。
  2026-12-09 merged in "Power Restructured" (formerly `event-cyber-1510`).
- 2026-12-09 并入「人群控制」（原 `event-cyber-1515`）。
  2026-12-09 merged in "Crowd Controlled" (formerly `event-cyber-1515`).
- 2026-12-09 并入「植入体入股」（原 `event-cyber-1525`）。
  2026-12-09 merged in "Implants Incorporated" (formerly `event-cyber-1525`).
- 2026-12-09 并入「方便极乐」（原 `event-cyber-610`）。
  2026-12-09 merged in "Instant Bliss" (formerly `event-cyber-610`).
- 2026-12-09 并入「工作生活分离」（原 `event-cyber-615`）。
  2026-12-09 merged in "Work-Life Divide" (formerly `event-cyber-615`).
- 2026-12-09 并入「付费订阅」（原 `event-cyber-625`）。
  2026-12-09 merged in "Subscription Based Monetization" (formerly `event-cyber-625`).
- 2026-12-09 并入「家长控制」（原 `event-cyber-805`）。
  2026-12-09 merged in "Parental Controls" (formerly `event-cyber-805`).
- 2026-12-09 并入「知识传输」（原 `event-cyber-810`）。
  2026-12-09 merged in "Knowledge Transfer" (formerly `event-cyber-810`).
- 2026-12-09 并入「离散化的爱」（原 `event-cyber-815`）。
  2026-12-09 merged in "Decentralized Love" (formerly `event-cyber-815`).
- 2026-12-09 并入「我心何向」（原 `event-cyber-840`）。
  2026-12-09 merged in "Where Our Hearts Will Take Us" (formerly `event-cyber-840`).
