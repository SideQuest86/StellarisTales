# 方舟舰乘客登船 / Passengers Boarding the Arkship

- 分类 Category：C8 银河轶事 / C8 Galactic miscellany · DLC: Nomads

## 如何开始 How it starts

游牧帝国承接合约 contract_prisoner_disposal（common/missions/missions/02_contracts.txt），方舟舰到达指定星系时触发。

A nomadic empire accepts the contract_prisoner_disposal contract (common/missions/missions/02_contracts.txt); events fire when its arkship reaches the flagged systems.

## 剧情脉络 Story outline

游牧方承接“囚犯处置”合约：在接人星球收到3050，决定如何处置囚犯；在别处放下囚犯时（on_arkship_drop_off_prisoners → 3051）收到“囚犯离舰”3052，一天后“离舰报告”3053。

The nomad takes a prisoner disposal contract: at the pickup world it gets 3050 and decides how to handle the prisoners; dropping them off elsewhere (on_arkship_drop_off_prisoners -> 3051) gives Prisoners Disembarked 3052, and a day later the Disembarkment Report 3053.

## 分支与结局 Branches and outcomes

3050 的选项取决于是否奴隶制；3053 按是否被合约方或他国察觉分三种结果。

3050's options depend on slavery; 3053 has three results by whether the issuer or others detected it.

## 条件与文明差异 Conditions and variants

## 搭载代表团 / Delegates on Board

### 如何开始 How it starts

游牧帝国承接合约 contract_diplomatic_support（common/missions/missions/02_contracts.txt），方舟舰到达指定星系时触发。

A nomadic empire accepts the contract_diplomatic_support contract (common/missions/missions/02_contracts.txt); events fire when its arkship reaches the flagged systems.

### 剧情脉络 Story outline

游牧方承接“外交护送”合约：方舟舰抵达接人星球时收到3036，代表团登舰并开启前往目的地的旅行项目；抵达目的地后“代表团已到达”3045（均由 on_entering_system_fleet 检查）。

The nomad takes a diplomatic escort contract: when its arkship reaches the pickup world it gets 3036, the delegates board and a travel project starts; at the destination Delegates Have Arrived 3045 follows (both checked on on_entering_system_fleet).

### 分支与结局 Branches and outcomes

3045 的正文按合约方与目的地关系变化；合约本身的成败由合约系统结算。

3045's text varies with the issuer and destination; the contract result is settled by the contract system.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：events/nomads_events_1.txt:11557-11755; common/missions/missions/02_contracts.txt; common/on_actions/00_on_actions.txt:1086-1092
- 修正：草稿把同一份合约的两站拆成两个故事；现按合约顺序连接。
  Correction: the draft split the two legs of one contract into two stories; they are now linked in contract order.
- 注：本文件的行号取自游戏文件本身；编译数据中该文件记录的行号有偏移（见账本请求）。
  Note: line numbers are from the game file itself; the compiled records for this file carry shifted line numbers (see ledger requests).
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 游客登船 / Tourists Boarding

### 如何开始 How it starts

游牧帝国承接合约 contract_sightseeing_tour（common/missions/missions/02_contracts.txt），方舟舰到达指定星系时触发。

A nomadic empire accepts the contract_sightseeing_tour contract (common/missions/missions/02_contracts.txt); events fire when its arkship reaches the flagged systems.

### 剧情脉络 Story outline

游牧方承接“观光旅行”合约：在起点星系游客登船3060并开启旅行项目；抵达观光地点“观光旅行”3065，再前往终点。

The nomad takes a sightseeing tour contract: tourists board at the start system (3060) and a travel project begins; at the sight they go Sightseeing (3065), then on to the end system.

### 分支与结局 Branches and outcomes

无分支结局；合约完成由合约系统结算。

No branching ending; completion is settled by the contract system.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：events/nomads_events_1.txt:12284-12480; common/missions/missions/02_contracts.txt; common/on_actions/00_on_actions.txt:1086-1092
- 修正：草稿把同一份合约的两站拆成两个故事；现按合约顺序连接。
  Correction: the draft split the two legs of one contract into two stories; they are now linked in contract order.
- 注：本文件的行号取自游戏文件本身；编译数据中该文件记录的行号有偏移（见账本请求）。
  Note: line numbers are from the game file itself; the compiled records for this file carry shifted line numbers (see ledger requests).
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：events/nomads_events_1.txt:11756-12218; common/missions/missions/02_contracts.txt; common/on_actions/00_on_actions.txt:1086-1092
- 修正：草稿把同一份合约的两站拆成两个故事；现按合约顺序连接。
  Correction: the draft split the two legs of one contract into two stories; they are now linked in contract order.
- 注：本文件的行号取自游戏文件本身；编译数据中该文件记录的行号有偏移（见账本请求）。
  Note: line numbers are from the game file itself; the compiled records for this file carry shifted line numbers (see ledger requests).
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)
- 2026-12-09 并入「搭载代表团」（原 `event-nomads-3036`）。
  2026-12-09 merged in "Delegates on Board" (formerly `event-nomads-3036`).
- 2026-12-09 并入「游客登船」（原 `event-nomads-3060`）。
  2026-12-09 merged in "Tourists Boarding" (formerly `event-nomads-3060`).
