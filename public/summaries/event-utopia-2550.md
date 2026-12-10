# 合成嬗变 / Synthetic Transformation

- 分类 Category：银河轶事 Galactic miscellany · DLC：乌托邦 / 机械时代 Utopia / The Machine Age

## 如何开始 How it starts

采纳“合成”传统（需飞升天赋“合成进化”与相应科技）时按 DLC 二选一（01_synthetics.txt:34–110）：有“机械时代”时隐藏事件 synth.1 开启“合成化”局势（“合成繁衍”起源另走起源故事）；无该DLC的非机械帝国才出现事件“合成嬗变”（utopia.2550）与工程项目“合成进化”。本地已安装“机械时代”，因此本地游戏实际出现的是局势版本。
Adopting the *Synthetics* traditions: with *The Machine Age* the *Synthesization* situation starts (Synthetic Fertility has its own); only without that DLC does a non-machine empire get *Synthetic Transformation* and the *Synthetic Evolution* project. The Machine Age is installed locally.

## 剧情脉络 Story outline

- 乌托邦版：项目（基础1000+2×人口）完成 →“合成人时代”（2551）：全部有机人口、领袖、军队与殖民船改为合成人；5天后其他帝国收到通知（2555），10天后收到公开宣告（2556）；若有与其通讯的狂热唯心堕落帝国（否则一个狂热唯心帝国），15天后本国收到其回应（2558）。
  Utopia version: project → *The Synthetic Age*; notices to others after 5 and 10 days; a fanatic spiritualist (Fallen) empire replies after 15 days.
- 局势版（进度0–1000，基础每月5；需要“人格复合体”建筑才推进）：
  Situation version (progress 0–1000; needs an *Identity Complex*):
  1. “启动阶段”（synth.100）→ 进度100时“优化版本”（105）选择优先转化的阶层。
     *Booting Up* → at 100 *Better Builds*.
  2. “精神哲学”（200）：选择如何应对反对声音，180–210天后且进度350时“执着过去”（205），可资助遗产或放任出现抵抗。
     *Philosophy of Mind* → *Clinging to the Past*.
  3. “大规模人格上传”（300）开始逐月转化人口；按是否出现抵抗，360–390天后且进度600时出现“合成旅游”（305，旧城区）或“抵抗”（310，生物保留地），二者互斥。
     *Mass Identity Upload* → either *Synthetic Tourism* or *The Resistance*.
  4. “完美复制体”（400）→ 180–210天后且进度850时“多样化人格”（405）选择后续科技方向。
     *A Perfect Copy* → *Diversifying Identities*.
  5. 完成：“人口合成化”（4）结束局势；若已完成合成传统，180天后按政体出现一件“数字重构”（505–525）。
     *A Synthetic Population*; 180 days later one *Digital Refactoring* event by authority.

## 分支与结局 Branches and outcomes

- 两个入口互斥；305/310 互斥；“数字重构”五件按政体只出现其一（与“合成繁衍”起源共享）。
  Entries, 305/310 and the five *Digital Refactoring* events are each exclusive.
- 局势随机事件池（synth.5 经 on_action 列表抽取：synth.120、160、220、260、320、360）收录在其他故事中。
  The random pool events are separate stories.

## 条件与文明差异 Conditions and variants

- 唯物主义、唯心主义、纪念主义、企业、平等主义、亲外帝国在多处有不同选项；“强制重置”起源的完成事件有专属正文。
  Several ethics and authorities change options; Hard Reset has its own final text.

## 无限可能性矩阵 / Infinite Possibility Matrix

### 如何开始 How it starts

- “合成冲击”事件链后段：隐藏事件 synth.1000 从 on_synthshock_chain_opportunity_events_list（1010、1020、1030，权重各5）抽取一个。
  Late part of the "Synth Shock" chain: hidden synth.1000 draws one of 1010, 1020, 1030 (weight 5 each) from on_synthshock_chain_opportunity_events_list.
- 无额外触发条件。
  No extra trigger.

### 剧情脉络 Story outline

- 「无限可能性矩阵」：synth_virtual_world_outlaw；享乐类政体有 _promote（含团结）；_regulate。
  "Infinite Possibility Matrix": synth_virtual_world_outlaw; hedonist civics get _promote (with unity); _regulate.
- 事件结束后180+随机90天由隐藏事件 synth.1500 选出最终事件 synth.1505–1525 之一（共享结局，视为枢纽）。
  After 180 days (+ random 90) hidden synth.1500 picks one of the final events synth.1505-1525 (a shared ending, treated as a hub).

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_2.txt:2089-2186`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 合成医疗 / Synthetic Medicine

### 如何开始 How it starts

- “合成冲击”事件链后段：隐藏事件 synth.1000 从 on_synthshock_chain_opportunity_events_list（1010、1020、1030，权重各5）抽取一个。
  Late part of the "Synth Shock" chain: hidden synth.1000 draws one of 1010, 1020, 1030 (weight 5 each) from on_synthshock_chain_opportunity_events_list.
- 无额外触发条件。
  No extra trigger.

### 剧情脉络 Story outline

- 「合成药物」：synth_health_physical、_virtual、_both；灵性者有团结选项；私营医疗企业有 _corporate。
  "Synthetic Medicine": synth_health_physical, _virtual, _both; spiritualists get a unity option; private-healthcare corporations get _corporate.
- 事件结束后180+随机90天由隐藏事件 synth.1500 选出最终事件 synth.1505–1525 之一（共享结局，视为枢纽）。
  After 180 days (+ random 90) hidden synth.1500 picks one of the final events synth.1505-1525 (a shared ending, treated as a hub).

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_2.txt:2189-2329`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 再生 / Respawn

### 如何开始 How it starts

- “合成冲击”事件链后段：隐藏事件 synth.1000 从 on_synthshock_chain_opportunity_events_list（1010、1020、1030，权重各5）抽取一个。
  Late part of the "Synth Shock" chain: hidden synth.1000 draws one of 1010, 1020, 1030 (weight 5 each) from on_synthshock_chain_opportunity_events_list.
- 无额外触发条件。
  No extra trigger.

### 剧情脉络 Story outline

- 「重生」：synth_respawn_push / _caution；贵族精英/反乌托邦有 _elite。
  "Respawn": synth_respawn_push / _caution; Aristocratic / Dystopian get _elite.
- 事件结束后180+随机90天由隐藏事件 synth.1500 选出最终事件 synth.1505–1525 之一（共享结局，视为枢纽）。
  After 180 days (+ random 90) hidden synth.1500 picks one of the final events synth.1505-1525 (a shared ending, treated as a hub).

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_2.txt:2332-2408`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 动觉微聚变堆 / Kinesthetic Microfusion

### 如何开始 How it starts

- 数字化局势（Digitization）每月运行隐藏事件 synth.5，从 on_digitization_situation_random_events_list 等权重抽取一个满足条件的随机事件（共6个：120、160、220、260、320、360）；事件期间设置 situation_digitization_pause。
  The Digitization situation runs hidden synth.5 monthly, which draws one valid event with equal weight from on_digitization_situation_random_events_list (six events: 120, 160, 220, 260, 320, 360); the event sets situation_digitization_pause while open.
- 触发：局势进度>0；每局至多一次（synth_120_happened）。
  Trigger: situation progress > 0; at most once (synth_120_happened).

### 剧情脉络 Story outline

- 「动觉微聚变」（机会）：选项包括工程研究奖励、中性选项，以及军国者的 synth_combat_reactors 修正。
  "Kinesthetic Microfusion" (opportunity): options include an engineering-research reward, a neutral option and, for militarists, the synth_combat_reactors modifier.

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_2.txt:146-221`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 合成化社会 / Synthesized Society

### 如何开始 How it starts

- “合成冲击”事件链的终点：机会事件结束后180+随机90天，隐藏事件 synth.1500 按政体权威分发：民主 1505、寡头 1510、独裁 1515、帝制 1520、企业 1525。
  End of the "Synth Shock" chain: 180 days (+ random 90) after the opportunity event hidden synth.1500 switches on has_authority: democratic 1505, oligarchic 1510, dictatorial 1515, imperial 1520, corporate 1525.

### 剧情脉络 Story outline

- 「帝制政体」的最终事件：国家选择实体化（synth_physical）或虚拟化（synth_virtual）的合成体取向并设置国家标志，虚拟化选项还会触发 cybernetics.5046；另有一个保留现状的选项。
  The final event for imperial governments: the country picks a physical (synth_physical) or virtual (synth_virtual) synthetic orientation and the matching country flag is set; the virtual option also fires cybernetics.5046; a third option keeps the status quo.

### 分支与结局 Branches and outcomes

- 故事终点；五个政体版本互斥（由 has_authority 决定）。
  The end of the chain; the five authority versions are exclusive (by has_authority).

### 条件与文明差异 Conditions and variants

- 仅出现给帝制权威的国家。
  Shown only to imperial (authority auth_imperial) countries.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/machine_age_situation_events_2.txt:2739-2832
- 说明：这十个最终事件（cyber/synth 1505–1525）不在任何审阅者的分配列表中，作为连带内容一并审阅。
  Note: these ten final events (cyber/synth 1505-1525) are in no reviewer's assignment list and were reviewed as part of the same chains.
- 已核对：触发条件、选项效果；编译树与脚本一致。
  Checked: trigger conditions and option effects; the compiled tree matches the script.

## 合成化社会 / Synthesized Society

### 如何开始 How it starts

- “合成冲击”事件链的终点：机会事件结束后180+随机90天，隐藏事件 synth.1500 按政体权威分发：民主 1505、寡头 1510、独裁 1515、帝制 1520、企业 1525。
  End of the "Synth Shock" chain: 180 days (+ random 90) after the opportunity event hidden synth.1500 switches on has_authority: democratic 1505, oligarchic 1510, dictatorial 1515, imperial 1520, corporate 1525.

### 剧情脉络 Story outline

- 「民主政体」的最终事件：国家选择实体化（synth_physical）或虚拟化（synth_virtual）的合成体取向并设置国家标志，虚拟化选项还会触发 cybernetics.5046；另有一个保留现状的选项。
  The final event for democratic governments: the country picks a physical (synth_physical) or virtual (synth_virtual) synthetic orientation and the matching country flag is set; the virtual option also fires cybernetics.5046; a third option keeps the status quo.

### 分支与结局 Branches and outcomes

- 故事终点；五个政体版本互斥（由 has_authority 决定）。
  The end of the chain; the five authority versions are exclusive (by has_authority).

### 条件与文明差异 Conditions and variants

- 仅出现给民主权威的国家。
  Shown only to democratic (authority auth_democratic) countries.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/machine_age_situation_events_2.txt:2456-2549
- 说明：这十个最终事件（cyber/synth 1505–1525）不在任何审阅者的分配列表中，作为连带内容一并审阅。
  Note: these ten final events (cyber/synth 1505-1525) are in no reviewer's assignment list and were reviewed as part of the same chains.
- 已核对：触发条件、选项效果；编译树与脚本一致。
  Checked: trigger conditions and option effects; the compiled tree matches the script.

## 合成化社会 / Synthesized Society

### 如何开始 How it starts

- “合成冲击”事件链的终点：机会事件结束后180+随机90天，隐藏事件 synth.1500 按政体权威分发：民主 1505、寡头 1510、独裁 1515、帝制 1520、企业 1525。
  End of the "Synth Shock" chain: 180 days (+ random 90) after the opportunity event hidden synth.1500 switches on has_authority: democratic 1505, oligarchic 1510, dictatorial 1515, imperial 1520, corporate 1525.

### 剧情脉络 Story outline

- 「寡头政体」的最终事件：国家选择实体化（synth_physical）或虚拟化（synth_virtual）的合成体取向并设置国家标志，虚拟化选项还会触发 cybernetics.5046；另有一个保留现状的选项。
  The final event for oligarchic governments: the country picks a physical (synth_physical) or virtual (synth_virtual) synthetic orientation and the matching country flag is set; the virtual option also fires cybernetics.5046; a third option keeps the status quo.

### 分支与结局 Branches and outcomes

- 故事终点；五个政体版本互斥（由 has_authority 决定）。
  The end of the chain; the five authority versions are exclusive (by has_authority).

### 条件与文明差异 Conditions and variants

- 仅出现给寡头权威的国家。
  Shown only to oligarchic (authority auth_oligarchic) countries.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/machine_age_situation_events_2.txt:2550-2643
- 说明：这十个最终事件（cyber/synth 1505–1525）不在任何审阅者的分配列表中，作为连带内容一并审阅。
  Note: these ten final events (cyber/synth 1505-1525) are in no reviewer's assignment list and were reviewed as part of the same chains.
- 已核对：触发条件、选项效果；编译树与脚本一致。
  Checked: trigger conditions and option effects; the compiled tree matches the script.

## 合成化社会 / Synthesized Society

### 如何开始 How it starts

- “合成冲击”事件链的终点：机会事件结束后180+随机90天，隐藏事件 synth.1500 按政体权威分发：民主 1505、寡头 1510、独裁 1515、帝制 1520、企业 1525。
  End of the "Synth Shock" chain: 180 days (+ random 90) after the opportunity event hidden synth.1500 switches on has_authority: democratic 1505, oligarchic 1510, dictatorial 1515, imperial 1520, corporate 1525.

### 剧情脉络 Story outline

- 「独裁政体」的最终事件：国家选择实体化（synth_physical）或虚拟化（synth_virtual）的合成体取向并设置国家标志，虚拟化选项还会触发 cybernetics.5046；另有一个保留现状的选项。
  The final event for dictatorial governments: the country picks a physical (synth_physical) or virtual (synth_virtual) synthetic orientation and the matching country flag is set; the virtual option also fires cybernetics.5046; a third option keeps the status quo.

### 分支与结局 Branches and outcomes

- 故事终点；五个政体版本互斥（由 has_authority 决定）。
  The end of the chain; the five authority versions are exclusive (by has_authority).

### 条件与文明差异 Conditions and variants

- 仅出现给独裁权威的国家。
  Shown only to dictatorial (authority auth_dictatorial) countries.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/machine_age_situation_events_2.txt:2644-2738
- 说明：这十个最终事件（cyber/synth 1505–1525）不在任何审阅者的分配列表中，作为连带内容一并审阅。
  Note: these ten final events (cyber/synth 1505-1525) are in no reviewer's assignment list and were reviewed as part of the same chains.
- 已核对：触发条件、选项效果；编译树与脚本一致。
  Checked: trigger conditions and option effects; the compiled tree matches the script.

## 合成化社会 / Synthesized Society

### 如何开始 How it starts

- “合成冲击”事件链的终点：机会事件结束后180+随机90天，隐藏事件 synth.1500 按政体权威分发：民主 1505、寡头 1510、独裁 1515、帝制 1520、企业 1525。
  End of the "Synth Shock" chain: 180 days (+ random 90) after the opportunity event hidden synth.1500 switches on has_authority: democratic 1505, oligarchic 1510, dictatorial 1515, imperial 1520, corporate 1525.

### 剧情脉络 Story outline

- 「企业政体」的最终事件：国家选择实体化（synth_physical）或虚拟化（synth_virtual）的合成体取向并设置国家标志，虚拟化选项还会触发 cybernetics.5046；另有一个保留现状的选项。
  The final event for corporate governments: the country picks a physical (synth_physical) or virtual (synth_virtual) synthetic orientation and the matching country flag is set; the virtual option also fires cybernetics.5046; a third option keeps the status quo.

### 分支与结局 Branches and outcomes

- 故事终点；五个政体版本互斥（由 has_authority 决定）。
  The end of the chain; the five authority versions are exclusive (by has_authority).

### 条件与文明差异 Conditions and variants

- 仅出现给企业权威的国家。
  Shown only to corporate (authority auth_corporate) countries.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/machine_age_situation_events_2.txt:2833-2940
- 说明：这十个最终事件（cyber/synth 1505–1525）不在任何审阅者的分配列表中，作为连带内容一并审阅。
  Note: these ten final events (cyber/synth 1505-1525) are in no reviewer's assignment list and were reviewed as part of the same chains.
- 已核对：触发条件、选项效果；编译树与脚本一致。
  Checked: trigger conditions and option effects; the compiled tree matches the script.

## 公关危机 / Bad Publicity

### 如何开始 How it starts

- 数字化局势（Digitization）每月运行隐藏事件 synth.5，从 on_digitization_situation_random_events_list 等权重抽取一个满足条件的随机事件（共6个：120、160、220、260、320、360）；事件期间设置 situation_digitization_pause。
  The Digitization situation runs hidden synth.5 monthly, which draws one valid event with equal weight from on_digitization_situation_random_events_list (six events: 120, 160, 220, 260, 320, 360); the event sets situation_digitization_pause while open.
- 触发：局势进度>0；每局至多一次（synth_160_happened）。
  Trigger: situation progress > 0; at most once (synth_160_happened).

### 剧情脉络 Story outline

- 「负面宣传」（挑战）：bad_publicity；researcher_media_relations；威权的 state_censorship；传媒集团的 media_blockade。
  "Bad Publicity" (challenge): bad_publicity; researcher_media_relations; authoritarian state_censorship; media-conglomerate media_blockade.

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_2.txt:224-305`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 第二次生命 / Second Life

### 如何开始 How it starts

- 数字化局势（Digitization）每月运行隐藏事件 synth.5，从 on_digitization_situation_random_events_list 等权重抽取一个满足条件的随机事件（共6个：120、160、220、260、320、360）；事件期间设置 situation_digitization_pause。
  The Digitization situation runs hidden synth.5 monthly, which draws one valid event with equal weight from on_digitization_situation_random_events_list (six events: 120, 160, 220, 260, 320, 360); the event sets situation_digitization_pause while open.
- 触发：局势进度>250；每局至多一次。
  Trigger: situation progress > 250; at most once.

### 剧情脉络 Story outline

- 「第二次生命」（机会）：局势暂停标志选项；犯罪遗产/公关/影子议会政体有 synth_AI_actor 修正。
  "Second Life" (opportunity): situation-pause flag options; Criminal Heritage / Public Relations / Shadow Council civics get the synth_AI_actor modifier.

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_2.txt:478-557`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 失神 / Lost Minds

### 如何开始 How it starts

- 数字化局势（Digitization）每月运行隐藏事件 synth.5，从 on_digitization_situation_random_events_list 等权重抽取一个满足条件的随机事件（共6个：120、160、220、260、320、360）；事件期间设置 situation_digitization_pause。
  The Digitization situation runs hidden synth.5 monthly, which draws one valid event with equal weight from on_digitization_situation_random_events_list (six events: 120, 160, 220, 260, 320, 360); the event sets situation_digitization_pause while open.
- 触发：局势进度>250；每局至多一次。
  Trigger: situation progress > 250; at most once.

### 剧情脉络 Story outline

- 「迷失的心智」（挑战）：付能量；局势暂停；威权的 synth_mandatory_volunteers 修正。
  "Lost Minds" (challenge): pay energy; pause the situation; authoritarian synth_mandatory_volunteers modifier.

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_2.txt:560-633`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 21,386,732,184个存储单元 / 21,386,732,184 Memory Units

### 如何开始 How it starts

- 数字化局势（Digitization）每月运行隐藏事件 synth.5，从 on_digitization_situation_random_events_list 等权重抽取一个满足条件的随机事件（共6个：120、160、220、260、320、360）；事件期间设置 situation_digitization_pause。
  The Digitization situation runs hidden synth.5 monthly, which draws one valid event with equal weight from on_digitization_situation_random_events_list (six events: 120, 160, 220, 260, 320, 360); the event sets situation_digitization_pause while open.
- 触发：局势进度>500；每局至多一次。
  Trigger: situation progress > 500; at most once.

### 剧情脉络 Story outline

- 「21,386,732,184 个记忆单元」（机会）：平等主义团结；synth_tinkering_with_minds + 社会研究；synth_brightest_minds；警察国家/威权的 synth_reprogram_minds。
  "21,386,732,184 Memory Units" (opportunity): egalitarian unity; synth_tinkering_with_minds with society research; synth_brightest_minds; Police State / authoritarian synth_reprogram_minds.

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_2.txt:896-990`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 无线恶意软件 / Over-the-Air Malware

### 如何开始 How it starts

- 数字化局势（Digitization）每月运行隐藏事件 synth.5，从 on_digitization_situation_random_events_list 等权重抽取一个满足条件的随机事件（共6个：120、160、220、260、320、360）；事件期间设置 situation_digitization_pause。
  The Digitization situation runs hidden synth.5 monthly, which draws one valid event with equal weight from on_digitization_situation_random_events_list (six events: 120, 160, 220, 260, 320, 360); the event sets situation_digitization_pause while open.
- 触发：局势进度>500；每局至多一次。
  Trigger: situation progress > 500; at most once.

### 剧情脉络 Story outline

- 「无线恶意软件」（挑战）：两个选项设置国家标志 synth_unscheduled_updates 或 synth_safe_updates。
  "Over-the-Air Malware" (challenge): two options set the country flag synth_unscheduled_updates or synth_safe_updates.

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_2.txt:993-1044`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 合成出身 / Synth Provenance

### 如何开始 How it starts

- “合成冲击”事件链中段：隐藏事件 synth.600 在 505–525 之一的选项后180+随机90天，从 on_synthshock_chain_identity_events_list（610、620、630，权重各5）抽取一个。
  Middle of the "Synth Shock" chain: hidden synth.600 fires 180 days (+ random 90) after an option of 505-525 and draws one of 610, 620, 630 (weight 5 each) from on_synthshock_chain_identity_events_list.
- 无额外触发条件。
  No extra trigger.

### 剧情脉络 Story outline

- 「合成体出身」：选项 synth_character_force / synth_character_customize；精英政体 _elite、巨型企业 _corpo。
  "Synth Provenance": options synth_character_force / synth_character_customize; elite civics _elite, megacorps _corpo.
- 选项后由 synth.1000 衔接。
  Followed by synth.1000.

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_2.txt:1788-1899`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 有机欲望 / Organic Cravings

### 如何开始 How it starts

- “合成冲击”事件链中段：隐藏事件 synth.600 在 505–525 之一的选项后180+随机90天，从 on_synthshock_chain_identity_events_list（610、620、630，权重各5）抽取一个。
  Middle of the "Synth Shock" chain: hidden synth.600 fires 180 days (+ random 90) after an option of 505-525 and draws one of 610, 620, 630 (weight 5 each) from on_synthshock_chain_identity_events_list.
- 无额外触发条件。
  No extra trigger.

### 剧情脉络 Story outline

- 「有机渴望」：选项 synth_cravings_imperfections / _simulation / _stop；野蛮/武士文化有 _pain（军国加成）。
  "Organic Cravings": options synth_cravings_imperfections / _simulation / _stop; barbaric / warrior cultures get _pain (militarist bonus).
- 选项后由 synth.1000 衔接。
  Followed by synth.1000.

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_2.txt:1902-1993`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 家庭服务器建筑 / Home Server Architecture

### 如何开始 How it starts

- “合成冲击”事件链中段：隐藏事件 synth.600 在 505–525 之一的选项后180+随机90天，从 on_synthshock_chain_identity_events_list（610、620、630，权重各5）抽取一个。
  Middle of the "Synth Shock" chain: hidden synth.600 fires 180 days (+ random 90) after an option of 505-525 and draws one of 610, 620, 630 (weight 5 each) from on_synthshock_chain_identity_events_list.
- 无额外触发条件。
  No extra trigger.

### 剧情脉络 Story outline

- 「家庭服务器架构」：synth_home_centralized / _distributed；巨型企业 synth_digital_homes。
  "Home Server Architecture": synth_home_centralized / _distributed; megacorps synth_digital_homes.
- 选项后由 synth.1000 衔接。
  Followed by synth.1000.

### 分支与结局 Branches and outcomes

- 单个窗口（无后续或只通向共享结局）；选项互斥，只能选一个。
  A single window (no follow-up, or only into the shared ending); options are exclusive, only one is chosen.

### 条件与文明差异 Conditions and variants

- 选项集合随帝国的伦理、权威、政体特质而变，见条件。
  The available options vary with ethics, authority and civics, see the conditions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/machine_age_situation_events_2.txt:1996-2070`；`common/on_actions/00_on_actions.txt`
- 已核对：来源池与权重、触发条件、选项分支与目标事件。
  Checked: source pool and weights, trigger conditions, option branches and target events.
- 未逐行核对选项的数值收益，只记录其性质（修正名、资源、标志）。
  Option numbers were not checked line by line; only their nature (modifier names, resources, flags) is recorded.

## 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：common/traditions/01_synthetics.txt:1–129、events/utopia_on_action_events.txt:882–1286、common/special_projects/00_projects_utopia.txt:34–64、common/situations/08_machine_age_situations.txt:1543–1775、events/machine_age_situation_events_2.txt:13–1768
- 已核对 Checked：传统 on_enabled 与 tradition_swap、utopia.2550–2558、SYNTHETIC_EVOLUTION_PROJECT、局势定义、synth.1–5、100–405、2、4、500–525 的触发与调度。
- 更正 Corrections：月度事件原本全部挂在局势根部，现按调度与进度门槛移到对应阶段之后；完成事件移到第四阶段之后；入口与互斥结果分组。
  Monthly events re-parented; completion moved after stage 4; exclusive groups added.
- 不确定 Uncertain：局势时长依方针、传统与事件标记而变；“数字重构”与“合成繁衍”起源共享，只核对了本线如何到达。
- 2026-12-09 并入「无限可能性矩阵」（原 `event-synth-1010`）。
  2026-12-09 merged in "Infinite Possibility Matrix" (formerly `event-synth-1010`).
- 2026-12-09 并入「合成医疗」（原 `event-synth-1020`）。
  2026-12-09 merged in "Synthetic Medicine" (formerly `event-synth-1020`).
- 2026-12-09 并入「再生」（原 `event-synth-1030`）。
  2026-12-09 merged in "Respawn" (formerly `event-synth-1030`).
- 2026-12-09 并入「动觉微聚变堆」（原 `event-synth-120`）。
  2026-12-09 merged in "Kinesthetic Microfusion" (formerly `event-synth-120`).
- 2026-12-09 并入「合成化社会」（原 `event-synth-1520`）。
  2026-12-09 merged in "Synthesized Society" (formerly `event-synth-1520`).
- 2026-12-09 并入「合成化社会」（原 `event-synth-1505`）。
  2026-12-09 merged in "Synthesized Society" (formerly `event-synth-1505`).
- 2026-12-09 并入「合成化社会」（原 `event-synth-1510`）。
  2026-12-09 merged in "Synthesized Society" (formerly `event-synth-1510`).
- 2026-12-09 并入「合成化社会」（原 `event-synth-1515`）。
  2026-12-09 merged in "Synthesized Society" (formerly `event-synth-1515`).
- 2026-12-09 并入「合成化社会」（原 `event-synth-1525`）。
  2026-12-09 merged in "Synthesized Society" (formerly `event-synth-1525`).
- 2026-12-09 并入「公关危机」（原 `event-synth-160`）。
  2026-12-09 merged in "Bad Publicity" (formerly `event-synth-160`).
- 2026-12-09 并入「第二次生命」（原 `event-synth-220`）。
  2026-12-09 merged in "Second Life" (formerly `event-synth-220`).
- 2026-12-09 并入「失神」（原 `event-synth-260`）。
  2026-12-09 merged in "Lost Minds" (formerly `event-synth-260`).
- 2026-12-09 并入「21,386,732,184个存储单元」（原 `event-synth-320`）。
  2026-12-09 merged in "21,386,732,184 Memory Units" (formerly `event-synth-320`).
- 2026-12-09 并入「无线恶意软件」（原 `event-synth-360`）。
  2026-12-09 merged in "Over-the-Air Malware" (formerly `event-synth-360`).
- 2026-12-09 并入「合成出身」（原 `event-synth-610`）。
  2026-12-09 merged in "Synth Provenance" (formerly `event-synth-610`).
- 2026-12-09 并入「有机欲望」（原 `event-synth-620`）。
  2026-12-09 merged in "Organic Cravings" (formerly `event-synth-620`).
- 2026-12-09 并入「家庭服务器建筑」（原 `event-synth-630`）。
  2026-12-09 merged in "Home Server Architecture" (formerly `event-synth-630`).
