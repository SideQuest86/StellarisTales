# 行动失手 / Operation Mishaps

- 分类 Category：银河轶事 Galactic miscellany · DLC：Nemesis

## 如何开始 How it starts

十一个“行动失手”事件（5045 与下面各节）都由同一机制触发：间谍行动某一阶段的检定失败时，on_roll_failed 调用 standard_espionage_operation_on_roll_failed（common/scripted_effects/espionage_event_effects.txt:2331-2386）：每次失败有 1/40 的几率（39:1）从该行动类型指定的事件池中抽一件，且同一行动 90 天内只触发一次。事件池按双方帝国类型（普通/集体意识）选择（:2390-2821）。各事件的池与权重列在各节中。
Eleven "Operation Mishaps" events (5045 and the sections below) share one trigger: when an operation stage roll fails, on_roll_failed calls standard_espionage_operation_on_roll_failed (common/scripted_effects/espionage_event_effects.txt:2331-2386), which has a 1-in-40 chance (39:1) to draw one event from the pool named by the operation type, at most once per 90 days per operation. Pools are chosen by the two empires' kinds (regular / gestalt) (:2390-2821). Each section lists its own pool and weight.

Most of them are single pages. The chains that continue are: 5000 → 5001 / 5002 (or espionage.1040); 5005 and 5010 → 5035 "Snuffed Out" (the shared detection chain, espionage.1070-1073); 5015 → 5016; 5025 → 5026 / 5027 (project TOXIC_OPERATION_PROJECT); 5030 → 5031 / 5032 (project NOISE_OPERATION_PROJECT); 5040 → 5041 / 5042; 5050 → the detection chain (espionage.1070); 5055 → 5056 / 5057.

## 剧情脉络 Story outline

**特工叛逃（5045，本篇）**：特工叛逃至目标国。a 听之任之 / b 整顿纪律（目标有间谍网络时可能被警告，若目标的破译优于我们的加密还会识别出我们）→ espionage.1070 “发现敌对渗透”或 1081/1082 “发现阴谋”；c 撇清。
An operative defects to the target. (a) let it be, (b) tighten discipline (the target may be warned if it has a spy network, and may identify us if its codebreaking beats our encryption) -> espionage.1070 1081 / 1082; (c) disavow.

- 池 Pool：普通对普通/集体意识（目标不能是灭绝者，EF:2476、2531）；深度潜伏池。
  Regular to regular or gestalt (target not homicidal; EF:2476, 2531); deep-cover pool.
- 分支 Branches：侦测链为共享文档，结果取决于对方的间谍网络与破译/加密对比。
  The detection chain is a shared document; the result depends on the target's spy network and on how its decryption compares with our encryption.
- 条件 Conditions：灭绝者目标不会触发此事件。
  Homicidal targets do not trigger this event.

## 失去联络 / Contact Lost

间谍首脑与在目标国的行动人员失联，是否寻找。选项：a 寻找（暂停行动约一个月，成功率取决于目标的加密等级）→ 重新联系 5001 或确认失踪 5002，也可能“意外收获”espionage.1040（获得新线人）；b 弃权（静默取消行动，不消耗线人）；c 动用本地线人 → 5001。5001 与 5002 互斥（找回 / 确认失踪）。
The spymaster loses contact with the operative in the target empire and must decide whether to search. (a) search (pauses the operation about a month; odds depend on the target's Encryption) -> 5001 re-established or 5002 confirmed lost, or a lucky catch espionage.1040 (a new informant); (b) disavow (silently cancel; no Asset spent); (c) use the local Asset -> 5001. 5001 and 5002 are exclusive. Option c needs an Asset.

- 池 Pool：普通对普通（权重2，最高）、普通对集体意识（权重1），行动 5000；近期计时器 ×0.1（EF:2427、2501）。
  Regular to regular (weight 2, the highest) and regular to gestalt (weight 1); recent timer x0.1 (EF:2427, 2501).

## 特工受惊 / Operative Spooked

特工担心暴露，间谍首脑请求更多资源。选项：a 驳回 / b 追加资源 → 两者都可能进入 5035“扼杀”（特工失联，选择“照办”或“撇清”；之后 5036 潜伏成功 / 5037 行动暴露，或被目标发现 espionage.1070…）；c 贿赂（按条件三种）；d 使用线人（行动继续）。5035 之后的结果取决于加密/破译对比，见该事件。
The operative fears exposure and the spymaster asks for more resources. (a) deny / (b) pay -> both can lead to 5035 "Snuffed Out" (the operative is lost; choose "comply" or "disavow"; then 5036 cover holds / 5037 operation exposed, or the target's detection chain espionage.1070 ...); (c) bribery, in three conditional versions; (d) use the Asset and the operation goes on. After 5035 the result depends on Encryption vs Codebreaking. 5035–5037 and espionage.1070–1073 are shared docs of the detection chain.

- 池 Pool：普通对普通（权重1），行动 5005（EF:2434）。
  Regular to regular (weight 1; EF:2434).

## 被巡逻无人机拘押 / Apprehended by Patrol Drones

特工被目标的巡逻无人机盯上。选项：a 寄望外交（友好程度越高越安全；可能引出 5035“扼杀”或 5011“外交解决”）；b 使用线人（行动恢复，直接 5011）。a 选项三个版本按目标是否友好、是否有间谍网络等条件出现。友好度越高越不容易出事。
Patrol drones of the target spot the operatives. (a) trust in diplomacy (the friendlier the target, the safer; can lead to 5035 "Snuffed Out" or 5011“外交解决”); (b) use the Asset (operation resumes, straight to 5011). Option a has three versions, shown by conditions such as whether the target is friendly and whether it has a spy network. The friendlier the target, the smaller the risk.

- 池 Pool：普通对集体意识（权重1，行动 5010，EF:2508）；集体对集体意识（机械帝国除外，EF:2577）；低风险池中“普通对集体意识”（EF:2717）。
  Regular to gestalt (weight 1, operation 5010, EF:2508); gestalt to gestalt (not for machine owners, EF:2577); regular to gestalt in the low-stakes pool (EF:2717).

## 多相力场 / Multi-Phasic Force Fields

无人机进入目标国高安全区域时受力场干扰，可能失去据点。a 适应（成败取决于相对科技等级）→ 5016“多相力场”（完全失联），或成功；b 反向利用对方硬件（耗线人，行动继续）。5016 可能给出“意外收获”espionage.1040。5016 与 a 成功互斥；b 需要线人。
Drones entering high-security space are hit by a force field and may lose the base. (a) adapt (success depends on relative tech level) -> 5016 "Multi-Phasic Force Fields" (contact fully lost), or success; (b) use the Asset to turn their hardware back on them (operation continues). 5016 may give the lucky catch espionage.1040. 5016 and success under (a) are exclusive; option b needs an Asset.

- 池 Pool：集体对普通（权重1，EF:2556）；低风险池。
  Gestalt to regular (weight 1, EF:2556); low-stakes pool.

## 误作美食 / Mistaken for Food

目标的原始本能把无人机当成食物。选项：a 引开它（有两种版本）/ b 继续前进，适应生存 / c 猎杀猎手，部署战士无人机（耗线人，行动继续）。单页事件，没有后续事件。目标须为有机体集体意识，且出手方为集体意识。
A primal target treats the drones as food. (a) lure it away (two versions); (b) keep moving and adapt; (c) hunt the hunter with warrior drones (Asset spent, operation continues). A single page with no follow-up events. The target must be an organic hive, and the acting empire a gestalt.

- 池 Pool：集体对集体意识（目标不能是机械帝国，权重1，EF:2588）。低风险池中该项错误地调用了 5030 而不是 5020（EF:2765-2780）——脚本疑似笔误。
  Gestalt to gestalt (target not machine; weight 1; EF:2588). The low-stakes pool calls 5030 for it instead of 5020 (EF:2765-2780): a probable script slip.

## 有毒的现场作业 / Toxic Field Work

目标栖息地对无人机轻度有毒。a 研究解决办法 → 特殊项目 TOXIC_OPERATION_PROJECT：成功 5026“缓解”（行动继续）或超时失败 5027“有毒的现场作业继续”（该国行动更困难一段时间）；b 加速前进（风险：对该国的所有行动一段时间更难）。5026 与 5027 互斥（项目成功 / 失败）。仅蜂巢对蜂巢。
The target's habitat is mildly toxic to drones. (a) research a remedy -> project TOXIC_OPERATION_PROJECT: success 5026“缓解”（行动继续）, or timeout failure 5027“有毒的现场作业继续” (operations against that empire are harder for a while); (b) press on (all operations against that empire harder for a while). 5026 and 5027 are exclusive. Hive against hive only.

- 池 Pool：集体对集体且双方都是蜂巢（权重1，EF:2599）；低风险池（蜂巢对蜂巢）。
  Gestalt to gestalt, both hive (weight 1, EF:2599); low-stakes pool (hive to hive).

## 多余的噪声 / Excess Noise

目标国的电磁噪声让伪装无人机数据丢失。a 研究 → 项目 NOISE_OPERATION_PROJECT：成功 5031 / 失败 5032；b 加速前进。5031 与 5032 互斥。仅机械对机械。
Electromagnetic noise in the target empire corrupts the disguised drones' data. (a) research -> project NOISE_OPERATION_PROJECT: success 5031 / failure 5032; (b) press on. 5031 and 5032 are exclusive. Machine against machine only.

- 池 Pool：机械对机械（权重1，EF:2613）；低风险池。
  Machine to machine (weight 1, EF:2613); low-stakes pool.

## 资源耗尽 / Drain on Resources

间谍首脑发现手下人员在贪污资源。a 严厉申斥 → 5041“特工尽了本分”或 5042“特工断绝关系”；b 处理掉这些特工；c 利用这点作优势。5041 与 5042 互斥。有犯罪类线人时的权重衰减不同（EF:2457-2475）。
The spymaster finds operatives skimming resources. (a) reprimand -> 5041“特工尽了本分”或 5042“特工断绝关系”; (b) dispose of them; (c) exploit it. 5041 and 5042 are exclusive. The weight decay differs when a criminal-type informant is present (EF:2457-2475).

- 池 Pool：普通对普通（权重1，EF:2457）；低风险池。
  Regular to regular (weight 1, EF:2457); low-stakes pool.

## 令人讨厌的反制措施 / Grisly Countermeasures

特工被基地内的防篡改装置重伤，但仍完成任务。a 安排撤离（有条件）/ b 没有他们也要继续 / c 撇清（取消行动，有很大几率不被发现；有破坏线人则必定不被发现；被发现时 → espionage.1070）。c 之后进入侦测链。仅针对恒星基地设施的破坏。
An operative is badly hurt by an anti-tampering device in the base but still completes the job. (a) arrange extraction (conditional); (b) continue without them; (c) disavow (the operation is cancelled, with a high chance of not being noticed; with a sabotage Asset it is certainly unnoticed; if noticed -> espionage.1070). After c the detection chain begins. Only sabotage against starbase facilities.

- 池 Pool：针对恒星基地的破坏行动（sabotage targeted，EF:2677-2694，权重1）。
  Targeted sabotage of starbases (EF:2677-2694, weight 1).

## 信任危机 / Confidence Wavers

辅助特工对任务信心动摇。a 割舍他们（有条件）/ b 听听这些“洞见”→ 5056“打破砂锅问到底”（真相使辅助特工格外卖力，奖励）或 5057“惊慌失措的特工”（惊恐破坏补给线，惩罚）。5056 与 5057 互斥。目标可能是国家或恒星基地（文本两种）。
The auxiliaries lose confidence. (a) cut them loose (conditional); (b) listen to their "insights" -> 5056“打破砂锅问到底” (the truth makes them work harder; a reward) or 5057“惊慌失措的特工” (panic sabotages supply lines; a penalty). 5056 and 5057 are exclusive. The target may be an empire or a starbase (two text versions).

- 池 Pool：几乎所有行动池都含有此事件（EF:2487、2542、2563、2633、2665、2686、2813），权重1。
  Present in almost every pool (EF:2487, 2542, 2563, 2633, 2665, 2686, 2813), weight 1.

## 审阅记录 Review notes

- 5045 特工叛逃 / 行动失手（本篇）：审阅 Reviewed 2026-10-13；来源 Sources：events/nemesis_operations_events_1.txt, common/scripted_effects/espionage_event_effects.txt, common/espionage_operation_types/operations.txt。已核对 Checked：5045 与池条件；后续属“侦测”链。
- 5000 失去联络 Contact Lost：审阅 Reviewed 2026-10-13；来源同上。已核对 Checked：5000-5002、espionage.1040 的触发与事件池权重。
- 5005 特工受惊 Operative Spooked：审阅 Reviewed 2026-10-13；来源同上。已核对 Checked：5005 的选项与 5035-5037 的衔接；5035 及 espionage.1070-1073 是共享文档（属于侦测链）。
- 5010 被巡逻无人机拘押：审阅 Reviewed 2026-10-13；来源同上。已核对 Checked：5010、5011 与事件池条件。
- 5015 多相力场：审阅 Reviewed 2026-10-13；来源同上。已核对 Checked：5015、5016。
- 5020 误作美食：审阅 Reviewed 2026-10-13；来源同上。已核对 Checked：5020 与池权重；“低风险池调用 5030”记为不确定。
- 5025 有毒的现场作业：审阅 Reviewed 2026-10-13；来源同上。已核对 Checked：5025-5027、项目 TOXIC_OPERATION_PROJECT（00_projects_nemesis.txt:4-30）。
- 5030 多余的噪声：审阅 Reviewed 2026-10-13；来源同上。已核对 Checked：5030-5032、项目 NOISE_OPERATION_PROJECT（00_projects_nemesis.txt:34-60）。
- 5040 资源耗尽：审阅 Reviewed 2026-10-13；来源同上。已核对 Checked：5040-5042。
- 5050 令人讨厌的反制措施：审阅 Reviewed 2026-10-13；来源同上。已核对 Checked：5050 与池。
- 5055 信任危机：审阅 Reviewed 2026-10-13；来源同上。已核对 Checked：5055-5057。
- 2026-12-09 并入「失去联络」（原 `event-operation-5000`）。
  2026-12-09 merged in "Contact Lost" (formerly `event-operation-5000`).
- 2026-12-09 并入「特工受惊」（原 `event-operation-5005`）。
  2026-12-09 merged in "Operative Spooked" (formerly `event-operation-5005`).
- 2026-12-09 并入「被巡逻无人机拘押」（原 `event-operation-5010`）。
  2026-12-09 merged in "Apprehended by Patrol Drones" (formerly `event-operation-5010`).
- 2026-12-09 并入「多相力场」（原 `event-operation-5015`）。
  2026-12-09 merged in "Multi-Phasic Force Fields" (formerly `event-operation-5015`).
- 2026-12-09 并入「误作美食」（原 `event-operation-5020`）。
  2026-12-09 merged in "Mistaken for Food" (formerly `event-operation-5020`).
- 2026-12-09 并入「有毒的现场作业」（原 `event-operation-5025`）。
  2026-12-09 merged in "Toxic Field Work" (formerly `event-operation-5025`).
- 2026-12-09 并入「多余的噪声」（原 `event-operation-5030`）。
  2026-12-09 merged in "Excess Noise" (formerly `event-operation-5030`).
- 2026-12-09 并入「资源耗尽」（原 `event-operation-5040`）。
  2026-12-09 merged in "Drain on Resources" (formerly `event-operation-5040`).
- 2026-12-09 并入「令人讨厌的反制措施」（原 `event-operation-5050`）。
  2026-12-09 merged in "Grisly Countermeasures" (formerly `event-operation-5050`).
- 2026-12-09 并入「信任危机」（原 `event-operation-5055`）。
  2026-12-09 merged in "Confidence Wavers" (formerly `event-operation-5055`).
