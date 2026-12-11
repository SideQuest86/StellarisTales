# 佣兵城邦 / Mercenary Enclave

- 分类 Category：巨兽与城邦 · DLC：霸主 Overlord

## 如何开始 How it starts
这是一个可重复使用的联络菜单，不是线性剧情。菜单 enclave.205 在三种情况下打开：
This is a repeatable contact menu, not a linear story. Menu enclave.205 opens:
- 首次接触完成或“通讯已建立”之后（enclave.204）；After first contact completes or 'Communications Established' (enclave.204);
- 之后每次向城邦发起外交联络（enclave.200，on_custom_diplomacy）；On every later diplomatic contact (enclave.200);
- 玩家亲手建立佣兵城邦时（见“佣兵城邦基金会”）。Right after the player founds one (see "Mercenary Enclave Foundation").

## 剧情脉络 Story outline（菜单与服务 Menu and services）
每项服务窗口都可“讨论别的事”返回菜单（图中 ↺）。Every service window can return to the menu (↺ in the map).
- 租用舰队 Rent a fleet（210 → 211 致谢）：租期10年，附带佣兵指挥官。到期见独立故事“舰队合约到期”。10-year lease with a mercenary commander; expiry is the separate story "Fleet Contract Ended".
- 管理租用舰队 Manage the fleet（215）：续约或解约。Extend or terminate.
- 佣兵驻军 Garrisons（220 → 225）：信任≥30可见、≥40可买；购买恒星基地建筑许可。
- 战术评估 Tactical appraisal（240 → 245–266）：仅在与天灾或强敌有通讯时出现，分别介绍大可汗、灰色风暴、索林原虫、异次元入侵者、肃正协议、塞塔娜；首次付费，之后免费重看。Only when a crisis/great foe is in contact; first reading is paid, later ones free.
- 雇佣地面部队 Ground troops（270）：五种规模/机械化部队。
- 后勤支援 Logistic support（2030）：按海军容量收费；3600天后“后勤支援合约即将到期”（2035）询问续费。Renewal notice 2035 after 3600 days.
- 资助者事务 Patron panel（280，仅资助者可见 patron only）：扩充城邦舰队（235，五级）、召回已出租舰队（285）、共享科技（2040，每10年一次）。
  - 召回 Recall（285）：当前租用方立即收到“终止通知”（294–299，按城邦等级六个版本，3个月预告并退款）；资助者在90或180天后再加90天收到“征用舰队抵达”（290）。The current client gets a Termination Notice at once; the patron gets "Commandeered Fleet Arrives" after 90/180 + 90 days.
- 敌对时：只显示“支付2500能量和解”。While hostile: only a 2500-energy truce.

## 分支与结局 Branches and outcomes
菜单本身没有结局；城邦被毁见“佣兵城邦被摧毁”。若城邦遭攻击，租用方收到“舰队紧急召回”。相关一次性故事：“不应拒绝的交易”（大可汗）。
The menu has no ending; destruction is the separate story "Mercenary Enclave Destroyed"; an attack on the enclave triggers "Emergency Fleet Recall"; see also "A Deal We Should Not Refuse".

## 条件与文明差异 Conditions and variants
多数服务受信任度门槛（10–50）、冷却与已购买标记限制；游牧帝国不可买驻军，生物舰船帝国以食物替代能量支付扩建。
Most services require trust thresholds (10-50), cooldowns or not-yet-bought flags; nomads cannot buy garrisons; bio-ship empires pay food instead of energy for upgrades.

## 佣兵城邦基金会 / Mercenary Enclave Foundation

### 如何开始 How it starts
帝国下令让一支舰队独立为佣兵城邦时（on_establish_mercenary_enclave）出现本窗口，说明需投入能量（生物舰船为食物）、合金与影响力，换取股份与分红。佣兵城邦只会以这种方式在开局后诞生（enclave_effects.txt:5 注释）。
Shown when an empire orders a fleet to become an independent mercenary enclave; it costs energy (food for bio-ships), alloys and influence in exchange for shares and dividends. Mercenary enclaves only come into being this way after game start.

### 剧情脉络 Story outline
1. enclave.2：“成交”或“不成交”。'Deal' or 'No deal'.
2. 成交 → 隐藏 enclave.21 建立城邦国家（初始信任30），并立即打开新城邦的联络菜单（跨故事链接“佣兵城邦”）；城邦同时开启“佣兵分红”局势。
   Deal → hidden enclave.21 creates the enclave (trust 30), immediately opens its contact menu (cross-link to "Mercenary Enclave"), and the enclave starts the "Mercenary Dividends" situation.
3. 分红局势完成时，enclave.275 向资助者（城邦所在星系的拥有者或游牧资助者）随机发放一份分红：2000/2005/2010 各32，2020/2025 各2；随后局势重新开始，形成循环。
   When the situation completes, enclave.275 pays the patron (the owner of the enclave's system or a nomad patron) one dividend: 2000/2005/2010 weight 32 each, 2020/2025 weight 2 each; the situation then restarts, so dividends recur.

### 分支与结局 Branches and outcomes
- 2000/2005/2010：常规分红（研究发现、追回资产、创纪录利润）；奖励随城邦扩建等级。Regular dividends; rewards scale with the enclave's upgrade tier.
- 2020：清剿海盗所得的丰厚分红（罕见）。Rare windfall from pirate busts.
- 2025：经营困难——可接受、解雇董事会，或出资援助。Hard times: accept, fire the Board, or pay to help.
- 不成交：无事发生。No deal: nothing happens.

### 条件与文明差异 Conditions and variants
分红局势进度受城邦等级、银河议会决议、“战争之王”飞升等影响（03_AI_empire_situations.txt 注释与阶段定义）。“灵督”起源下 enclave.2 被中止（abort_trigger）。
Situation progress depends on enclave rank, Galactic Community resolutions and Lord of War; enclave.2 is aborted for the Mindwardens origin.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12（C6）
- 来源 Sources：events/overlord_enclaves_events.txt:76（enclave.2）, :203（enclave.21）, :2179（enclave.275）, :2817–3325（enclave.2000–2025）; common/situations/03_AI_empire_situations.txt:275; common/scripted_effects/enclave_effects.txt:8; common/on_actions/00_on_actions.txt:4806
- 已核对 enclave.2 选项与费用、enclave.21/22、create_mercenary_enclave_country、分红局势定义与 enclave.275 权重。
- 注意：分红发给“资助者”，通常是建立者（城邦建在其领土内），但若星系易主则随之改变。Dividends go to the patron, usually the founder, but follow the system's owner.
- 覆盖完整。Coverage complete.

## 佣兵城邦被摧毁 / Mercenary Enclave Destroyed

### 如何开始 How it starts
佣兵城邦的空间站被击毁时（on_ship_destroyed_victim → 隐藏 enclave.23）。
When a mercenary enclave's station is destroyed (on_ship_destroyed_victim → hidden enclave.23).

### 剧情脉络 Story outline
按视角收到一种通知（互斥）：
One notice per viewpoint (exclusive):
- 摧毁者：enclave.25，获得2000合金与2000能量。The destroyer: enclave.25, +2000 alloys and energy.
- 其他与城邦有通讯的帝国：enclave.26（增加城邦容量修正）；城邦建立者的回复为“他们会为此付出代价”。Others in contact: enclave.26; the founder answers "They will pay for this."
随后城邦国家被解散，两天后各帝国的城邦容量修正被重新计算（enclave.24）。The enclave country is then dissolved; enclave capacity is recalculated two days later.

### 分支与结局 Branches and outcomes

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12（C6）
- 来源 Sources：events/overlord_enclaves_events.txt:239（enclave.23）, :297（enclave.25）, :320（enclave.26）, :284（enclave.24）; common/on_actions/00_on_actions.txt:1423
已核对 enclave.23 的接收者筛选、两份通知及选项条件。覆盖完整。Checked recipients, both notices and option conditions. Coverage complete.

## 舰队紧急召回 / Emergency Fleet Recall

### 如何开始 How it starts
佣兵城邦的空间站卷入战斗时（on_entering_battle → 隐藏 enclave.27），城邦收回已出租的军舰；若租用方本身不是攻击者，1天后向其发送本通知。
When a mercenary enclave's station enters battle, hidden enclave.27 recalls its leased warfleet; if the client is not itself the attacker, it receives this notice one day later.

### 剧情脉络 Story outline
单窗口：合约按“285b.15条款”终止，舰队返回城邦星系，费用退还。两个选项（祝福对方 / 抱怨没读细则）效果相同。灵督城邦使用专门文本与画面。
One window: the contract is ended under "clause 285b.15", the fleet returns home and the fee is refunded. Both replies have the same effect. Mindwarden enclaves use their own text and art.

### 分支与结局 Branches and outcomes

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12（C6）
- 来源 Sources：events/overlord_enclaves_events.txt:352（enclave.27）, :400（enclave.29）; common/on_actions/00_on_actions.txt:1378
已核对触发条件、退款效果与变体文本。覆盖完整。Checked trigger, refund and text variants. Coverage complete.

## 不应拒绝的交易 / A Deal We Should Not Refuse

### 如何开始 How it starts
每两年检查一次：大可汗（觉醒掠夺者）存在且未死，并有某个佣兵城邦的舰队未出租。若该城邦所在星系属于 AI，可汗直接雇走舰队，不出现窗口；若属于玩家，则该玩家收到本通知。
Bi-yearly check: the Great Khan exists and lives, and some mercenary enclave has no leased fleet. If the enclave's system belongs to an AI the Khan simply hires the fleet; if it belongs to a player, that player gets this notice.

### 剧情脉络 Story outline
城邦告知：可汗提出了“无法拒绝”的报价，除非两个月内另有雇主。
The enclave reports the Khan's offer and asks for a counter-hire within two months.

### 分支与结局 Branches and outcomes
- 联络该城邦：打开“佣兵城邦”联络菜单（跨故事链接），可抢先租下舰队；60天后检查。Contact them: opens the Mercenary Enclave menu to hire the fleet first; checked after 60 days.
- 暂时负担不起：60天后检查。Cannot afford it: checked after 60 days.
- 斥为叛徒：7天后检查。Call them traitors: checked after 7 days.
- 检查（隐藏 enclave.2051）：若舰队仍未被租用，主力舰队交给可汗1510天并跟随可汗舰队。The hidden check gives the still-unleased main fleet to the Khan for 1510 days.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12（C6）
- 来源 Sources：events/overlord_enclaves_events.txt:3667（enclave.2045）, :3776（enclave.2050）, :3816（enclave.2051）; common/on_actions/00_on_actions.txt:273
已核对触发条件、AI/玩家分支、三个选项的延迟与 enclave.2051 效果。覆盖完整。
Checked trigger, AI/player split, the three options' delays and enclave.2051. Coverage complete.

## 舰队合约到期 / Fleet Contract Ended

### 如何开始 How it starts
从佣兵城邦租用的舰队合约到期时（on_fleet_contract_expired），隐藏事件 enclave.2059 检查租用方为玩家、出租方为佣兵城邦后，向租用方发出通知。
When a fleet leased from a mercenary enclave reaches the end of its contract (on_fleet_contract_expired), hidden enclave.2059 checks that the client is a player and the owner a mercenary enclave, then notifies the client.

### 剧情脉络 Story outline
单窗口通知，按出租城邦类型二选一（互斥）：
One notice, chosen by enclave type (exclusive):
- 普通佣兵城邦 → enclave.2060“舰队合约到期”。Ordinary mercenary enclave → enclave.2060.
- 灵督城邦 → shroud.6878（同标题，灵督画面）。Mindwarden enclave → shroud.6878 (same title, Mindwarden art).

### 分支与结局 Branches and outcomes
- “是的，打开通信频道”：普通城邦打开“佣兵城邦”联络菜单（跨故事链接，可在那里续约）；灵督城邦打开其自身菜单（灵督起源内容，此处未展开）。
  'Yes, open communications' opens the Mercenary Enclave contact menu (cross-story link, where the lease can be renewed); for a Mindwarden enclave it opens that enclave's own menu (Mindwardens origin content, not expanded here).
- “这次就不了”：舰队离开，结束。'Not at this time': the fleet departs.

### 条件与文明差异 Conditions and variants
仅玩家租用方会收到；AI 无通知。Only player clients receive it.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12（C6）
- 来源 Sources：events/overlord_enclaves_events.txt:3937（enclave.2059）, :3979（enclave.2060）; events/shroud_events.txt:19269（shroud.6878）; common/on_actions/00_on_actions.txt:1837
- 已核对 enclave.2059 的 if/else、两份通知的选项，以及 on_action 位置。Checked the if/else in enclave.2059, both notices' options and the on_action.
- 更正：草稿把灵督城邦的整套联络菜单（约40个窗口）嵌入本故事；已用 suppress 断开，并在台账中请求为该菜单建立独立故事族，届时应删除这些 suppress 以恢复跨故事链接。
  Correction: the draft embedded the whole Mindwarden contact menu (~40 windows); those edges are suppressed pending a Mindwarden-menu family (ledger request 3), after which the suppressions should be removed.
- 覆盖完整。Coverage complete.

## 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12（C6）
- 来源 Sources：events/overlord_enclaves_events.txt:514（enclave.200）, :561（enclave.204）, :586（enclave.205 菜单 menu）, :1009–2358（服务 services 210–285）, :2629–2794（290–299）, :3325–3619（2030–2040）; common/on_actions/00_on_actions.txt:740; common/scripted_effects/first_contact_effects.txt:544; events/leviathans_events_1.txt:265
- 已逐项核对 205 的全部选项、各服务窗口的选项与后续调用、290–299 的接收者。Checked every 205 option, each service's options and follow-ups, recipients of 290–299.
- 更正：草稿中同一菜单出现在五个故事（200、204、建立、可汗交易、合约到期）里；现合并为本故事族，其他故事改为跨故事链接。
  Correction: the draft copied this menu into five stories; it is now one family and the others cross-link to it.
- 覆盖完整。Coverage complete.
- 2026-10-13 r3-inherit：事件继承修复（base = 其他事件）后复查：对照游戏文件核对了现在可见的继承标题、选项与分支，结构无需改动。
  2026-10-13 r3-inherit: re-checked after the event-inheritance fix (base = other event): the inherited titles, options and branches now visible in the tree were compared with the game files; no structural change needed.
- 2026-12-09 并入「佣兵城邦基金会」（原 `event-enclave-2`）。
  2026-12-09 merged in "Mercenary Enclave Foundation" (formerly `event-enclave-2`).
- 2026-12-09 并入「佣兵城邦被摧毁」（原 `event-enclave-23`）。
  2026-12-09 merged in "Mercenary Enclave Destroyed" (formerly `event-enclave-23`).
- 2026-12-09 并入「舰队紧急召回」（原 `event-enclave-27`）。
  2026-12-09 merged in "Emergency Fleet Recall" (formerly `event-enclave-27`).
- 2026-12-10 并入「不应拒绝的交易」（原 `event-enclave-2045`）。
  2026-12-10 merged in "A Deal We Should Not Refuse" (formerly `event-enclave-2045`).
- 2026-12-10 并入「舰队合约到期」（原 `event-enclave-2059`）。
  2026-12-10 merged in "Fleet Contract Ended" (formerly `event-enclave-2059`).
