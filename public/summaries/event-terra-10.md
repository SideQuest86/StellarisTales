# 环境改造 / Terraforming

- 分类 Category：银河轶事 Galactic miscellany

## 如何开始 How it starts

一颗星球环境改造完成时（on_terraforming_complete），隐藏事件 terra.10 检查：星球位于非荒野帝国的领域内、此前没改造过（terraformed_once）、不是遗迹/城市世界、可以拥有宜居矿藏。随后从一个随机池中最多抽一件事，权重30为什么都不发生。每颗星球只会抽一次。
When a planet finishes terraforming, hidden terra.10 (once per planet, not relic/city worlds, not wilderness empires) draws at most one event from a weighted pool; weight 30 means nothing happens.

## 剧情脉络 Story outline

随机池中的结果（权重与条件）/ Pool entries (weight, condition):

- 过剩的环境改造设备（3，殖民地且有空余区划）、改造的美景（3，非死寂世界）、环境改造难题（3，空余区划少于4）。
- ［母星］二号（2，改造成本国理想星球类别，非母星，每国一次）、行星策略（2，非殖民地且非由荒芜/死寂改造而来）、成功过头（3，非荒芜起源、非盖亚）。
- 真一（0.5，蜂巢）、完美的组织（2，格式塔），二者均排除荒芜/死寂改造。
- 出土［前超光速文明］（2，荒芜改造且有霸主DLC）、有所帮助的瑕疵（3，荒芜改造）。
- 未曾预料的突变（2，盖亚殖民地、使用消费品、非生命播种/进化掠食者起源）、［星球］此处便是天堂（2，盖亚、非格式塔、非母星、每国一次）。
- 辐射植物（2，死寂世界改造，植物人物种包，尚未取得辐射营养基因）：可保护、启蒙（项目“启蒙辐合植物”→“辐光四溢的招待会”，新物种加入）、采集基因或继续改造。
- 武器贮藏室（2，死寂世界改造，远古遗物，每国一次；地球为50倍）：创建考古遗址，三个阶段“揭开尘封的过去”→“军械库”→“翻译错误”。
- 生物起源的奇异世界（各5，每国一次，按改造前后的星球类别）：矿化熔岩隧道、遇水即活的卵、冰封异种（狩猎/研究/保护后3600天出现“休眠介质”）、钢之山、可燃大气（需已发现易爆微粒）、蓝色熔岩、永恒闪电、天空墓穴。

## 分支与结局 Branches and outcomes

- 池中各项互斥，一次改造最多一件；不同星球的改造可以各自抽到不同事件，标为“每国一次”的不会重复。
  Entries are exclusive per terraforming; "once per empire" entries never repeat.
- 有后续的只有：辐射植物的启蒙项目、武器贮藏室遗址、冰封异种的休眠介质。
  Only the Radiotrophic project, the Weapons Cache site and the Hibernators have follow-ups.

## 条件与文明差异 Conditions and variants

- 多个事件的选项按蜂巢/机械/格式塔、排外、进化掠食者等改变；“天空墓穴”的排除条件写法特殊（见审阅说明）。
  Options vary by empire type and ethics; Sky Burials has an unusual exclusion clause.

## 轨道残骸 / Orbital Debris

### 如何开始 How it starts

星球环境改造进行到25%时（on_terraforming_progress_25，common/on_actions/00_on_actions.txt:2105，随机30/180），若星系里有被毁巨型建筑、该星球首次改造且国家尚未触发过，隐藏事件 strange_worlds.1045 记下该星球，30+150天后 strange_worlds.1050。

When a planet's terraforming reaches 25% (on_terraforming_progress_25, common/on_actions/00_on_actions.txt:2105, random 30/180), if the system has a ruined megastructure, it is the planet's first terraformation and the country has not had the chain, hidden strange_worlds.1045 records the planet and strange_worlds.1050 follows after 30+150 days.

### 剧情脉络 Story outline

strange_worlds.1050“轨道残骸”：a“给我们造一个卫星”——改造总时间+25%，并在改造完成时（on_terraforming_complete，common/on_actions/00_on_actions.txt:2125）由隐藏事件 strange_worlds.1055 触发 strange_worlds.1060“垃圾之月”（生成一颗含矿物与合金矿点的垃圾卫星）；b“它自己会烧掉的”——星球获得 d_space_junk_hazards 矿点。两者都给工程研究。

strange_worlds.1050 "Orbital Debris": a "Make us a moon" - terraforming takes 25% longer and, when it completes (on_terraforming_complete, common/on_actions/00_on_actions.txt:2125), hidden strange_worlds.1055 fires strange_worlds.1060 "Junk Moon" (a junk moon with mineral and alloy deposits is spawned); b "It will burn up on its own" - the planet gets the d_space_junk_hazards deposit. Both give engineering research.

### 分支与结局 Branches and outcomes

a（垃圾之月）与 b（碎片危害）互斥。

a (junk moon) and b (debris hazards) are exclusive.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/strange_worlds_terraforming_events.txt:573-723; common/on_actions/00_on_actions.txt:2105,2125 on_terraforming_progress_25 / on_terraforming_complete
- 已核对入口、触发、选项与结果。
  Checked the entry, trigger, options and outcomes.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 以错为鉴 / Learning From Mistakes

### 如何开始 How it starts

清除一个障碍矿藏时（on_blocker_cleared），若该星球带有 terraform_blocker_flag 且已没有其他“环境改造障碍”矿藏，就出现本事件，并移除该标记。
Fires when a blocker is cleared on a planet flagged terraform_blocker_flag that has no other terraforming-blocker deposit left.

### 剧情脉络 Story outline

单篇事件：图片随星球类别变化。唯一选项按已有科技推进下一项改造科技：已有生态适应 → 气候修复20%；已有地表塑形 → 生态适应40%；否则地表塑形80%。
A single event; the reward advances the next terraforming tech (20% / 40% / 80%).

### 分支与结局 Branches and outcomes

- 无分支，无后续。No branches or follow-ups.

### 条件与文明差异 Conditions and variants

- 只有图片随星球类别不同。Only the picture varies by planet class.

### 审阅记录 Review notes

- 来源 Sources：events/terraforming_events.txt:688–797、common/on_actions/00_on_actions.txt:2507（on_blocker_cleared）· 审阅 Reviewed 2026-10-12
- 已核对 Checked：触发条件、选项效果、调用它的 on_action。与“环境改造”完成随机池（terra.10）无调用关系，保持独立。

## 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：events/terraforming_events.txt:133–518（隐藏随机池 terra.10）、520–1640、events/strange_worlds_terraforming_events.txt、common/on_actions/00_on_actions.txt:2118（on_terraforming_complete）· 部分结果需要 DLC：霸主、植物人物种包、远古遗物、生物起源
- 已核对 Checked：terra.10 的全部权重与排除条件、各结果事件、ENLIGHTEN_RADIO 项目、site_tombworld_weapon_cache（权重0，只由 terra.90 创建）、strange_worlds.1010 → 1035（3600天）。
- 更正 Corrections：故事原以第一项“过剩的环境改造设备”为题，实为整个改造完成随机池；改为游戏原文“环境改造”，并把全部结果标为互斥组。
  The story was titled after its first outcome; it is the whole pool, now titled "Terraforming" (game text) with an exclusive group.
- 覆盖范围 Coverage：本故事全部文档已核对；“以错为鉴”（清除改造障碍时触发）是独立故事。
- 2026-12-09 并入「轨道残骸」（原 `event-strange-worlds-1045`）。
  2026-12-09 merged in "Orbital Debris" (formerly `event-strange-worlds-1045`).
- 2026-12-09 并入「以错为鉴」（原 `event-terra-30`）。
  2026-12-09 merged in "Learning From Mistakes" (formerly `event-terra-30`).
