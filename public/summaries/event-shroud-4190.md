# 灵能光环 / Psionic Auras

- 分类 Category：C8 银河轶事 / Galactic miscellany
- DLC：Shadows of the Shroud

## 如何开始 How it starts

三个入口，各由不同的游戏事件触发，互不依赖 / Three ways in, each from a different game event, independent of one another:
- 灵能光环开始（本节）：任何非“终末”灵能光环开始（光环 on_start 调用 check_psionic_suppression_eligibility）时，光环所在或相邻星系的拥有者若尚未遭遇过灵能光环，就会收到 4190 / 4191（has_encountered_psionic_auras 只设一次）。
  A psionic aura starts (this section): when any non-End psionic aura starts (aura on_start → check_psionic_suppression_eligibility), owners of the aura system or neighbouring systems who have never encountered an aura get 4190 / 4191 (has_encountered_psionic_auras, once).
- 灵能光环冲突（下节）：本国灵能光环第一次与另一个光环相互冲突时。
  Aura clash (next section): the first time our aura clashes with another aura.
- 灵能压制已被拆解（第三节）：拥有灵能光环科技、且未启用（或已设为“拆除”）灵能压制政策的帝国，取得含灵能压制建筑或封印的星系时。
  Suppression dismantled (third section): an empire with the psionic aura technology whose suppression policy is not enabled, gaining or controlling systems with suppression buildings or seals.

## 剧情脉络 Story outline

非灵能帝国看到 4190：科学家描述跨星系蔓延的未知能量流；若已与灵督城邦通讯，追加一段说明城邦可能知道对策。灵能飞升帝国看到 4191：灵能者辨认出光环来自哪个帝国，并按双方关系判断其影响是有利还是有害。

Non-psionic empires see 4190: scientists describe spreading energy flows; if in contact with the Mindwarden Enclave an extra paragraph says it may know countermeasures. Psionic-ascended empires see 4191: telepaths identify the emitting empire and judge from relations whether its effects will be favourable or harmful.

## 分支与结局 Branches and outcomes

4190 的选项在存在未接触的灵督城邦时，15天后自动与它建立联系（隐藏 4195），把玩家引向灵督城邦的服务。4191 只有一个确认选项，文字按有机/非格式塔与是否敌对而不同。4190 与 4191 是同一触发的互斥版本。

4190's option establishes contact with an uncontacted Mindwarden Enclave 15 days later (hidden 4195), leading to the enclave's services. 4191 has one acknowledgement whose wording depends on organic/non-gestalt and hostility. 4190 and 4191 are exclusive variants of one trigger.

## 条件与文明差异 Conditions and variants

4191 的正文按是否已与光环来源通讯、是否知晓光环（power_of_will）以及双方关系变化。

4191 varies by communications with the emitter, knowledge of auras (power_of_will) and relations.

## 灵能光环冲突 / Psionic Aura Clashing

- 触发 Trigger：本国灵能光环第一次与另一个光环相互冲突（光环每月/开始时的冲突检查调用 trigger_aura_clashing_event）；光环拥有者收到此事件和对应教程提示；只发生一次（aura_clashing_event_triggered）。  
  The first time our psionic aura clashes with another aura (the clash checks on aura start/monthly call trigger_aura_clashing_event); the aura owner gets this event plus a tutorial hint; once only (aura_clashing_event_triggered).

### 剧情脉络 Story outline

研究者说明理论预测：更强的光环将压倒较弱的一方。单一确认选项。

Researchers explain the theory that the more potent aura will overwhelm the weaker one. One acknowledgement option.

### 分支与结局 Branches and outcomes

无分支。

No branches.

## 灵能压制已被拆解 / Psionic Suppression Dismantled

- 触发 Trigger：拥有灵能光环科技、且未启用（或已设为“拆除”）灵能压制政策的帝国，在下列情况下取得含灵能压制建筑/封印的星系：获得星系（shroud.60）、成为星系控制者（65）、终末者起源宗主得到含此类建筑的附庸（70）、整合附庸（75）。  
  An empire with the Psionic Aura technology whose psionic-suppression policy is not enabled (or set to dismantle) takes over systems with suppression buildings/seals: gaining a system (shroud.60), becoming its controller (65), an Endbringers overlord gaining such a subject (70), or integrating a subject (75).

### 剧情脉络 Story outline

隐藏事件拆除这些压制装置，并调用 shroud.80“灵能压制已被拆解”（仅一次，设置 psionic_suppression_policy_enabled）。

The hidden events remove the suppressors and call shroud.80 "Psionic Suppression Dismantled" (once; sets psionic_suppression_policy_enabled).

### 分支与结局 Branches and outcomes

80 的唯一选项把“灵能压制”政策设为“拆除”，并尝试开启“灵能光环阻碍”事件链（该链文本针对轮回之终末光环，按条件开启）。

80's only option sets the Psionic Suppression policy to "dismantle" and tries to start the "Psionic Aura Impedance" event chain (whose text concerns the Aura of the End; it starts conditionally).

### 条件与文明差异 Conditions and variants

无文本变体。

No text variants.

## 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 来源 Sources：`events/shroud_events.txt:9122-9251 (4190/4191/4195)`; `common/scripted_effects/psionic_auras_scripted_effects.txt:250-302`; `common/patrons/psionic_auras/00_auras.txt (on_start → check_psionic_suppression_eligibility)`
- 灵能光环冲突 · 来源：`events/shroud_events.txt:4029-4040`; `common/scripted_effects/psionic_auras_scripted_effects.txt:118-136 (trigger_aura_clashing_event)`；结构正确，无需修改。 / Structure correct; no change needed.
- 灵能压制已被拆解 · 来源：`events/shroud_events.txt:313-563 (shroud.60/65/70/75 → 80)`; `common/on_actions/00_on_actions.txt (on_system_gained, on_system_controller_changed, on_becoming_subject, on_subject_integrated)`
- 本文为人工审阅导读（评注），不是游戏原文；原文见阅读器。 / Reviewer guide (commentary), not original game text; the original text is in the reader.
- 修正：4190 与 4191 是同一触发的互斥版本，原草稿分为两张卡，现合并为一个故事并加互斥组；“灵能压制已被拆解”原先把同一窗口拆成四张卡，现合并为一个故事，四个入口作为互不相同的触发方式。  
  Correction: 4190 and 4191 are exclusive variants of one trigger, split into two cards in the draft; merged with an exclusive group. The suppression story was split into four cards in the draft (one per entry); now one story whose four entries are different triggers.
- 2026-12-09 并入「灵能光环冲突」（原 `event-shroud-1510`）。
  2026-12-09 merged in "Psionic Aura Clashing" (formerly `event-shroud-1510`).
- 2026-12-09 并入「灵能压制已被拆解」（原 `event-shroud-60`）。
  2026-12-09 merged in "Psionic Suppression Dismantled" (formerly `event-shroud-60`).
