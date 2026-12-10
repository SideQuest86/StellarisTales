# 行动失手 / Operation Mishaps

- 分类 Category：银河轶事 Galactic miscellany · DLC：Nemesis

## 如何开始 How it starts

行动失手随机事件：间谍行动某一阶段的检定失败时，on_roll_failed 调用 standard_espionage_operation_on_roll_failed（common/scripted_effects/espionage_event_effects.txt:2331-2386）：每次失败有 1/40 的几率（39:1）从该行动类型指定的事件池中抽一件，且同一行动 90 天内只触发一次。事件池按双方帝国类型（普通/集体意识）选择（:2390-2821）。
Mishap: when an operation stage roll fails, on_roll_failed calls standard_espionage_operation_on_roll_failed, which has a 1-in-40 chance to draw one event from the pool named by the operation type (at most one per 90 days per operation); pools are chosen by empire kinds.
本事件进入的事件池：
- 普通对普通/集体意识（目标不能是灭绝者，EF:2476、2531）；深度潜伏池。 regular -> any (not homicidal targets); deep-cover pool.
Pools containing it:
regular -> any (not homicidal targets).

## 剧情脉络 Story outline

5045：特工叛逃至目标国。a 听之任之 / b 整顿纪律（目标有间谍网络时可能被警告，若目标的破译优于我们的加密还会识别出我们）→ espionage.1070 “发现敌对渗透”或 1081/1082 “发现阴谋”；c 撇清。
5045: an operative defects; the target may be warned and may identify us (espionage.1070 / 1081 / 1082).

## 分支与结局 Branches and outcomes

- 侦测链为共享文档，结果取决于对方的间谍网络与破译/加密对比。  
  The detection chain is a shared document; the result depends on the target's spy network and on how its decryption compares with our encryption.

## 条件与文明差异 Conditions and variants

- 灭绝者目标不会触发此事件。  
  Homicidal targets do not trigger this event.

## 失去联络 / Contact Lost

### 如何开始 How it starts

行动失手随机事件：间谍行动某一阶段的检定失败时，on_roll_failed 调用 standard_espionage_operation_on_roll_failed（common/scripted_effects/espionage_event_effects.txt:2331-2386）：每次失败有 1/40 的几率（39:1）从该行动类型指定的事件池中抽一件，且同一行动 90 天内只触发一次。事件池按双方帝国类型（普通/集体意识）选择（:2390-2821）。
Mishap: when an operation stage roll fails, on_roll_failed calls standard_espionage_operation_on_roll_failed, which has a 1-in-40 chance to draw one event from the pool named by the operation type (at most one per 90 days per operation); pools are chosen by empire kinds.
本事件进入的事件池：
- 普通对普通（权重2，最高）、普通对集体意识（权重1），行动 5000。 regular->regular (weight 2) and regular->gestalt (1); recent timer x0.1 (EF:2427, 2501).
Pools containing it:
regular -> regular (weight 2), regular -> gestalt (weight 1).

### 剧情脉络 Story outline

5000 “失去联络”：间谍首脑与在目标国的行动人员失联，是否寻找。选项：a 寻找（暂停行动约一个月，成功率取决于目标的加密等级）→ 重新联系 5001 或确认失踪 5002，也可能“意外收获”espionage.1040（获得新线人）；b 弃权（静默取消行动，不消耗线人）；c 动用本地线人 → 5001。
5000 Contact Lost: (a) search (pauses the operation about a month; odds depend on the target's Encryption) -> 5001 re-established / 5002 confirmed lost, or the lucky catch espionage.1040; (b) disavow (silently cancel); (c) use the local Asset -> 5001.

### 分支与结局 Branches and outcomes

- 5001 与 5002 互斥（找回 / 确认失踪）。 5001 and 5002 are exclusive.

### 条件与文明差异 Conditions and variants

- 选项 c 需要有本地线人。 Option c needs an Asset.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/nemesis_operations_events_1.txt, common/scripted_effects/espionage_event_effects.txt, common/espionage_operation_types/operations.txt
- 已核对 Checked：5000-5002、espionage.1040 的触发与事件池权重。

## 特工受惊 / Operative Spooked

### 如何开始 How it starts

行动失手随机事件：间谍行动某一阶段的检定失败时，on_roll_failed 调用 standard_espionage_operation_on_roll_failed（common/scripted_effects/espionage_event_effects.txt:2331-2386）：每次失败有 1/40 的几率（39:1）从该行动类型指定的事件池中抽一件，且同一行动 90 天内只触发一次。事件池按双方帝国类型（普通/集体意识）选择（:2390-2821）。
Mishap: when an operation stage roll fails, on_roll_failed calls standard_espionage_operation_on_roll_failed, which has a 1-in-40 chance to draw one event from the pool named by the operation type (at most one per 90 days per operation); pools are chosen by empire kinds.
本事件进入的事件池：
- 普通对普通（权重1），行动 5005。 regular -> regular (weight 1; EF:2434).
Pools containing it:
regular -> regular.

### 剧情脉络 Story outline

5005 “特工受惊”：特工担心暴露，间谍首脑请求更多资源。选项：a 驳回 / b 追加资源 → 两者都可能进入 5035“扼杀”（特工失联，选择“照办”或“撇清”；之后 5036 潜伏成功 / 5037 行动暴露，或被目标发现 espionage.1070…）；c 贿赂（按条件三种）；d 使用线人（行动继续）。
5005: the spymaster asks for more resources. (a) deny / (b) pay -> both can lead to 5035 Snuffed Out (-> 5036 cover-up, 5037 exposed, or the target's detection chain espionage.1070 ...); (c) bribery; (d) use the Asset.

### 分支与结局 Branches and outcomes

- 5035 之后的结果取决于加密/破译对比，见该事件。 After 5035 the result depends on Encryption vs Codebreaking.

### 条件与文明差异 Conditions and variants

- c 选项有三种版本（按资源/条件）。 Option c has three conditional versions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/nemesis_operations_events_1.txt, common/scripted_effects/espionage_event_effects.txt, common/espionage_operation_types/operations.txt
- 已核对 Checked：5005 的选项与 5035-5037 的衔接；5035 及 espionage.1070-1073 是共享文档（属于侦测链）。 5035-5037 and espionage.1070-1073 are shared docs of the detection chain.

## 被[patrol_drone.GetNamePlural]拘押 / Apprehended by [patrol_drone.GetNamePlural]

### 如何开始 How it starts

行动失手随机事件：间谍行动某一阶段的检定失败时，on_roll_failed 调用 standard_espionage_operation_on_roll_failed（common/scripted_effects/espionage_event_effects.txt:2331-2386）：每次失败有 1/40 的几率（39:1）从该行动类型指定的事件池中抽一件，且同一行动 90 天内只触发一次。事件池按双方帝国类型（普通/集体意识）选择（:2390-2821）。
Mishap: when an operation stage roll fails, on_roll_failed calls standard_espionage_operation_on_roll_failed, which has a 1-in-40 chance to draw one event from the pool named by the operation type (at most one per 90 days per operation); pools are chosen by empire kinds.
本事件进入的事件池：
- 普通对集体意识（权重1，行动 5010，EF:2508）；集体对集体意识（机械帝国除外，EF:2577）；低风险池中“普通对集体意识”（EF:2717）。
Pools containing it:
regular -> gestalt; gestalt -> gestalt (not for machine owners); low-stakes pool.

### 剧情脉络 Story outline

5010：特工被目标的巡逻无人机盯上。选项：a 寄望外交（友好程度越高越安全；可能引出 5035“扼杀”或 5011“外交解决”）；b 使用线人（行动恢复，直接 5011）。5035 之后同“特工受惊”。
5010: the operatives are noticed by patrol drones; (a) trust in diplomacy -> 5011 or the Snuffed Out chain, (b) use the Asset -> 5011.

### 分支与结局 Branches and outcomes

- a 选项三个版本按目标是否友好、是否有间谍网络等条件出现。  
  Option a has three versions, shown by conditions such as whether the target is friendly and whether it has a spy network.

### 条件与文明差异 Conditions and variants

- 友好度越高越不容易出事。 The friendlier the target, the smaller the risk.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/nemesis_operations_events_1.txt, common/scripted_effects/espionage_event_effects.txt, common/espionage_operation_types/operations.txt
- 已核对 Checked：5010、5011 与事件池条件。

## 多相力场 / Multi-Phasic Force Fields

### 如何开始 How it starts

行动失手随机事件：间谍行动某一阶段的检定失败时，on_roll_failed 调用 standard_espionage_operation_on_roll_failed（common/scripted_effects/espionage_event_effects.txt:2331-2386）：每次失败有 1/40 的几率（39:1）从该行动类型指定的事件池中抽一件，且同一行动 90 天内只触发一次。事件池按双方帝国类型（普通/集体意识）选择（:2390-2821）。
Mishap: when an operation stage roll fails, on_roll_failed calls standard_espionage_operation_on_roll_failed, which has a 1-in-40 chance to draw one event from the pool named by the operation type (at most one per 90 days per operation); pools are chosen by empire kinds.
本事件进入的事件池：
- 集体对普通（权重1，EF:2556）；低风险池。 gestalt -> regular; low-stakes pool.
Pools containing it:
gestalt -> regular.

### 剧情脉络 Story outline

5015：无人机进入目标国高安全区域时受力场干扰，可能失去据点。a 适应（成败取决于相对科技等级）→ 5016“多相力场”（完全失联），或成功；b 反向利用对方硬件（耗线人，行动继续）。5016 可能给出“意外收获”espionage.1040。
5015: (a) adapt -> 5016 contact lost (or success by relative tech), (b) use the Asset to turn their hardware against them.

### 分支与结局 Branches and outcomes

- 5016 与 a 成功互斥。  
  5016 and a success are mutually exclusive.

### 条件与文明差异 Conditions and variants

- b 选项需要线人。  
  Option b needs an informant.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/nemesis_operations_events_1.txt, common/scripted_effects/espionage_event_effects.txt, common/espionage_operation_types/operations.txt
- 已核对 Checked：5015、5016。

## 误作美食 / Mistaken for Food

### 如何开始 How it starts

行动失手随机事件：间谍行动某一阶段的检定失败时，on_roll_failed 调用 standard_espionage_operation_on_roll_failed（common/scripted_effects/espionage_event_effects.txt:2331-2386）：每次失败有 1/40 的几率（39:1）从该行动类型指定的事件池中抽一件，且同一行动 90 天内只触发一次。事件池按双方帝国类型（普通/集体意识）选择（:2390-2821）。
Mishap: when an operation stage roll fails, on_roll_failed calls standard_espionage_operation_on_roll_failed, which has a 1-in-40 chance to draw one event from the pool named by the operation type (at most one per 90 days per operation); pools are chosen by empire kinds.
本事件进入的事件池：
- 集体对集体意识（目标不能是机械帝国，权重1，EF:2588）。低风险池中该项错误地调用了 5030 而不是 5020（EF:2765-2780）——脚本疑似笔误。 gestalt -> gestalt (target not machine). The low-stakes pool calls 5030 for it instead of 5020 (EF:2765-2780): a probable script slip.
Pools containing it:
gestalt -> gestalt (not machine targets).

### 剧情脉络 Story outline

5020：目标的原始本能把无人机当成食物。选项：a 引开它（有两种版本）/ b 继续前进，适应生存 / c 猎杀猎手，部署战士无人机（耗线人，行动继续）。单页事件，没有后续事件。
5020: a primal target fixates on the drones; lure it away, keep moving, or use the Asset. No follow-up events.

### 分支与结局 Branches and outcomes

- 无后续。  
  No follow-ups.

### 条件与文明差异 Conditions and variants

- 目标须为有机体集体意识，且出手方为集体意识。 Hive target, gestalt owner.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/nemesis_operations_events_1.txt, common/scripted_effects/espionage_event_effects.txt, common/espionage_operation_types/operations.txt
- 已核对 Checked：5020 与池权重；“低风险池调用 5030”记为不确定。

## 有毒的现场作业 / Toxic Field Work

### 如何开始 How it starts

行动失手随机事件：间谍行动某一阶段的检定失败时，on_roll_failed 调用 standard_espionage_operation_on_roll_failed（common/scripted_effects/espionage_event_effects.txt:2331-2386）：每次失败有 1/40 的几率（39:1）从该行动类型指定的事件池中抽一件，且同一行动 90 天内只触发一次。事件池按双方帝国类型（普通/集体意识）选择（:2390-2821）。
Mishap: when an operation stage roll fails, on_roll_failed calls standard_espionage_operation_on_roll_failed, which has a 1-in-40 chance to draw one event from the pool named by the operation type (at most one per 90 days per operation); pools are chosen by empire kinds.
本事件进入的事件池：
- 集体对集体且双方都是蜂巢（权重1，EF:2599）；低风险池（蜂巢对蜂巢）。 hive -> hive.
Pools containing it:
hive -> hive.

### 剧情脉络 Story outline

5025：目标栖息地对无人机轻度有毒。a 研究解决办法 → 特殊项目 TOXIC_OPERATION_PROJECT：成功 5026“缓解”（行动继续）或超时失败 5027“有毒的现场作业继续”（该国行动更困难一段时间）；b 加速前进（风险：对该国的所有行动一段时间更难）。
5025: research a remedy (project -> 5026 remedy / 5027 persists) or press on (operations against that empire harder for a while).

### 分支与结局 Branches and outcomes

- 5026 与 5027 互斥（项目成功 / 失败）。  
  5026 and 5027 are mutually exclusive (project success / failure).

### 条件与文明差异 Conditions and variants

- 仅蜂巢对蜂巢。  
  Hive against hive only.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/nemesis_operations_events_1.txt, common/scripted_effects/espionage_event_effects.txt, common/espionage_operation_types/operations.txt
- 已核对 Checked：5025-5027、项目 TOXIC_OPERATION_PROJECT（00_projects_nemesis.txt:4-30）。

## 多余的噪声 / Excess Noise

### 如何开始 How it starts

行动失手随机事件：间谍行动某一阶段的检定失败时，on_roll_failed 调用 standard_espionage_operation_on_roll_failed（common/scripted_effects/espionage_event_effects.txt:2331-2386）：每次失败有 1/40 的几率（39:1）从该行动类型指定的事件池中抽一件，且同一行动 90 天内只触发一次。事件池按双方帝国类型（普通/集体意识）选择（:2390-2821）。
Mishap: when an operation stage roll fails, on_roll_failed calls standard_espionage_operation_on_roll_failed, which has a 1-in-40 chance to draw one event from the pool named by the operation type (at most one per 90 days per operation); pools are chosen by empire kinds.
本事件进入的事件池：
- 机械对机械（权重1，EF:2613）；低风险池。 machine -> machine.
Pools containing it:
machine -> machine.

### 剧情脉络 Story outline

5030：目标国的电磁噪声让伪装无人机数据丢失。a 研究 → 项目 NOISE_OPERATION_PROJECT：成功 5031 / 失败 5032；b 加速前进。
5030: research (project -> 5031 solved / 5032 persists) or press on.

### 分支与结局 Branches and outcomes

- 5031 与 5032 互斥。  
  5031 and 5032 are mutually exclusive.

### 条件与文明差异 Conditions and variants

- 仅机械对机械。  
  Machine versus machine only.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/nemesis_operations_events_1.txt, common/scripted_effects/espionage_event_effects.txt, common/espionage_operation_types/operations.txt
- 已核对 Checked：5030-5032、项目 NOISE_OPERATION_PROJECT（00_projects_nemesis.txt:34-60）。

## 资源耗尽 / Drain on Resources

### 如何开始 How it starts

行动失手随机事件：间谍行动某一阶段的检定失败时，on_roll_failed 调用 standard_espionage_operation_on_roll_failed（common/scripted_effects/espionage_event_effects.txt:2331-2386）：每次失败有 1/40 的几率（39:1）从该行动类型指定的事件池中抽一件，且同一行动 90 天内只触发一次。事件池按双方帝国类型（普通/集体意识）选择（:2390-2821）。
Mishap: when an operation stage roll fails, on_roll_failed calls standard_espionage_operation_on_roll_failed, which has a 1-in-40 chance to draw one event from the pool named by the operation type (at most one per 90 days per operation); pools are chosen by empire kinds.
本事件进入的事件池：
- 普通对普通（权重1，EF:2457）；低风险池。 regular -> regular.
Pools containing it:
regular -> regular.

### 剧情脉络 Story outline

5040：间谍首脑发现手下人员在贪污资源。a 严厉申斥 → 5041“特工尽了本分”或 5042“特工断绝关系”；b 处理掉这些特工；c 利用这点作优势。
5040: operatives are skimming resources; reprimand (-> 5041 toe the line / 5042 cut ties), dispose of them, or exploit it.

### 分支与结局 Branches and outcomes

- 5041 与 5042 互斥。  
  5041 and 5042 are mutually exclusive.

### 条件与文明差异 Conditions and variants

- 有犯罪类线人时的权重衰减不同（EF:2457-2475）。  
  The weight decay differs when a criminal-type informant is present (EF:2457-2475).

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/nemesis_operations_events_1.txt, common/scripted_effects/espionage_event_effects.txt, common/espionage_operation_types/operations.txt
- 已核对 Checked：5040-5042。

## 令人讨厌的反制措施 / Grisly Countermeasures

### 如何开始 How it starts

行动失手随机事件：间谍行动某一阶段的检定失败时，on_roll_failed 调用 standard_espionage_operation_on_roll_failed（common/scripted_effects/espionage_event_effects.txt:2331-2386）：每次失败有 1/40 的几率（39:1）从该行动类型指定的事件池中抽一件，且同一行动 90 天内只触发一次。事件池按双方帝国类型（普通/集体意识）选择（:2390-2821）。
Mishap: when an operation stage roll fails, on_roll_failed calls standard_espionage_operation_on_roll_failed, which has a 1-in-40 chance to draw one event from the pool named by the operation type (at most one per 90 days per operation); pools are chosen by empire kinds.
本事件进入的事件池：
- 针对恒星基地的破坏行动（sabotage targeted，EF:2677-2694，权重1）。 sabotage targeted pool.
Pools containing it:
targeted sabotage operations.

### 剧情脉络 Story outline

5050：特工被基地内的防篡改装置重伤，但仍完成任务。a 安排撤离（有条件）/ b 没有他们也要继续 / c 撇清（取消行动，有很大几率不被发现；有破坏线人则必定不被发现；被发现时 → espionage.1070）。
5050: an operative is hurt by an anti-tampering device; extract, continue without, or disavow (-> espionage.1070).

### 分支与结局 Branches and outcomes

- c 之后进入侦测链。  
  After c, the detection chain begins.

### 条件与文明差异 Conditions and variants

- 仅针对恒星基地设施的破坏。  
  Only sabotage against starbase facilities.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/nemesis_operations_events_1.txt, common/scripted_effects/espionage_event_effects.txt, common/espionage_operation_types/operations.txt
- 已核对 Checked：5050 与池。

## 信任危机 / Confidence Wavers

### 如何开始 How it starts

行动失手随机事件：间谍行动某一阶段的检定失败时，on_roll_failed 调用 standard_espionage_operation_on_roll_failed（common/scripted_effects/espionage_event_effects.txt:2331-2386）：每次失败有 1/40 的几率（39:1）从该行动类型指定的事件池中抽一件，且同一行动 90 天内只触发一次。事件池按双方帝国类型（普通/集体意识）选择（:2390-2821）。
Mishap: when an operation stage roll fails, on_roll_failed calls standard_espionage_operation_on_roll_failed, which has a 1-in-40 chance to draw one event from the pool named by the operation type (at most one per 90 days per operation); pools are chosen by empire kinds.
本事件进入的事件池：
- 几乎所有行动池都含有此事件（EF:2487、2542、2563、2633、2665、2686、2813），权重1。 present in almost every pool.
Pools containing it:
present in almost every pool.

### 剧情脉络 Story outline

5055：辅助特工对任务信心动摇。a 割舍他们（有条件）/ b 听听这些“洞见”→ 5056“打破砂锅问到底”（真相使辅助特工格外卖力，奖励）或 5057“惊慌失措的特工”（惊恐破坏补给线，惩罚）。
5055: auxiliaries lose confidence; cut them loose, or listen -> 5056 (they redouble effort) or 5057 (they panic).

### 分支与结局 Branches and outcomes

- 5056 与 5057 互斥。  
  5056 and 5057 are mutually exclusive.

### 条件与文明差异 Conditions and variants

- 目标可能是国家或恒星基地（文本两种）。  
  The target may be an empire or a starbase (two text versions).

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/nemesis_operations_events_1.txt, common/scripted_effects/espionage_event_effects.txt, common/espionage_operation_types/operations.txt
- 已核对 Checked：5055-5057。

## 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/nemesis_operations_events_1.txt, common/scripted_effects/espionage_event_effects.txt, common/espionage_operation_types/operations.txt
- 已核对 Checked：5045 与池条件；后续属“侦测”链。
- 2026-12-09 并入「失去联络」（原 `event-operation-5000`）。
  2026-12-09 merged in "Contact Lost" (formerly `event-operation-5000`).
- 2026-12-09 并入「特工受惊」（原 `event-operation-5005`）。
  2026-12-09 merged in "Operative Spooked" (formerly `event-operation-5005`).
- 2026-12-09 并入「被[patrol_drone.GetNamePlural]拘押」（原 `event-operation-5010`）。
  2026-12-09 merged in "Apprehended by [patrol_drone.GetNamePlural]" (formerly `event-operation-5010`).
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
