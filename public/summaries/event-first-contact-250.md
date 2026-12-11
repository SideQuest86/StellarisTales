# 外星舰船被俘！ / Alien Ship Captured!
- 分类 Category：文明纪事 Society (C7) · 首次接触阶段链 first-contact stage chain（首个事件 first_contact.250）· 敌对首次接触 hostile first contact

## 如何开始 How it starts

当“允许攻击”政策的本方在第一阶段事件（5/10/20/25）选择攻击，阶段设为 default_hostile_ship_stage（难度2）；在 15（已知有人居住的系统）选择攻击则进入 default_hostile_systems_stage（绑架）。/ With the attack-allowed policy, the attack option of the stage-1 events (5/10/20/25) enters the hostile-ship stage; in 15 (inhabited systems known) it enters the hostile-systems (abduction) stage.

- 反向入口：当被攻击/被俘者的帝国先完成与我方的首次接触时，finish_first_contact_effect 检查我方这边仍在进行的“反向首次接触”（`first_contact_effects.txt:167–215`）；30（+0–5）天后，按其阶段发出收尾事件的“对方先通话”版本：default_end_stage_hostile_with_crew（含 easy / hard）→ 外星俘虏研究（1110，对应 285）；…with_vivisection → 外星研究完成（1105，对应 290）；…no_crew → 研究外星材料（1100，对应 295）。/ Reverse entry: when the victim's empire finishes its own first contact first, finish_first_contact_effect checks our still-running reverse site (`first_contact_effects.txt:167–215`); 30 (+0–5) days later the matching "other side talked first" version of the end event arrives by stage: default_end_stage_hostile_with_crew (also easy / hard) → Study of Captured Aliens (1110, for 285); …with_vivisection → Alien Study Complete (1105, for 290); …no_crew → Alien Materials Studied (1100, for 295).

## 剧情脉络 Story outline

1. **夺船**（敌对飞船阶段）按权重得到一个结果：**250 外星飞船被俘获！**（带船员）/ **260** 俘获但无幸存者 / **270 空壳**（飞船自毁）/ **280 失败**（对方逃脱）。/ One outcome of the ship capture.
2. **250** 选项：审问、活体解剖、灭口/吞食；对方分别收到 252/253/254。**260** → 无船员收尾，对方收到 262。**270**、**280** 的“再试一次”→ 绑架阶段；对方可收到 272 / 282。/ Captors choose; failures can retry via abduction.
3. **绑架**（敌对系统阶段）：**320 外星人被俘获**（成功，选项同 250）、**330 绑架失败**、**321 一次不幸的失误**；对方收到 322 / 332。/ Abduction outcomes 320 / 330 / 321.
4. 收尾：**285 审讯完成**、**290 外星研究完成**（活体解剖）、**295 外星材料研究**（无活口）；对方先通话时的对应版本见下文。/ End events 285 / 290 / 295; the "other side talked first" versions follow below.

## 分支与结局 Branches and outcomes

- 夺船结果 250/260/270/280 互斥；绑架结果 320/330/321 互斥；处置俘虏 285/290/295 互斥。/ Exclusive sets.
- 285/290/295 之后调用 finish_first_contact_effect；若对方也有反向接触，30 天后会收到 1110/1105/1100（见下文）。/ 285/290/295 finish first contact; the victim receives 1110/1105/1100 30 days later via reverse first contact.

## 条件与文明差异 Conditions and variants

250/252–254 有多物种、机械受害者、蜂巢受害者、荒野受害者等文本；选项C仅灭绝倾向可见，吞噬蜂群有专门选项。/ Many text variants by victim type; option C needs homicidal ethics, devouring swarms get a dedicated option.

## 外星俘虏研究 / Study of Captured Aliens（1110，对应 285）

**审讯完成（1110）**：俘虏在通话建立后配合度提升。 / Interrogations complete: captives cooperate better once communications exist.

单选项。效果：对其情报 +25（格式塔）/ +35（虚弱）/ +25（强壮）/ +30，并按强弱给 30%/10%/20% 科技进度。文本取决于对方是否格式塔及俘虏强弱标记。/ Single option. Effect: intel +25 (gestalt) / +35 (weak) / +25 (strong) / +30 and 30% / 10% / 20% tech progress. Text depends on gestalt status and the interrogee-strength flags.

## 外星研究完成 / Alien Study Complete（1105，对应 290）

**外星研究完成（1105）**：解剖研究结束；对方通话后可更好地理解解剖结果。 / Alien study complete: vivisection results interpreted once they open communications.

单选项。效果：设置成就标记 they_come_in_pieces；机械对手 → 复制其计算机科技 50% 进度（否则工程研究加成）；有机对手 → 复制生物科技 50% 进度（否则社会研究加成）。三个文本变体取决于对方是否为普通、蜂巢、机械帝国。/ Single option. Effect: sets the they_come_in_pieces flag; machine contact → copies a computing tech to 50% (else an engineering-research bonus); organic → copies a biology tech to 50% (else a society-research bonus). Three text variants depend on whether the contact is ordinary, hive or machine.

## 研究外星材料 / Alien Materials Studied（1100，对应 295）

**外星材料研究完毕（1100）**：缴获的设备在对方通话后更快得出了结论。 / Alien materials studied: the captured equipment is understood faster once communications opened.

单选项。效果：随机科技选项进度 10%，对其情报 +25。无文明差异。/ Single option. Effect: random tech option progress 10% and +25 intel on the contact. No variants.

## 审阅记录 Review notes

- 审阅 Reviewed：2026-10-13（c7b-society）
- 来源 Sources：`events/first_contact_events.txt:2379–5410` · `common/first_contact/00_first_contact.txt:1134–1545`；反向版本 `events/first_contact_events.txt:8070-8095`（1100）· `8096-8193`（1105）· `8194-8286`（1110）；`common/scripted_effects/first_contact_effects.txt:167-215` · `common/first_contact/00_first_contact.txt:1325-1425`
- 已核对 Checked：250–332 脚本、敌对飞船/系统阶段、五个“敌对收尾”阶段；finish_first_contact_effect 的反向分支与对应的敌对收尾阶段。/ 250–332 script, hostile ship/system stages, the five hostile end stages; the reverse branch of finish_first_contact_effect and the matching hostile end stage.
- 审阅改动 Changes：原 250（夺船）与 320（绑架）两篇并为一棵树（270/280 的“再试一次”本来就通向绑架），并把共享收尾 285/290/295 收为章节；1100/1105/1110 是对应的“对方先通话”版本，并入本故事的收尾。/ The separate ship-capture and abduction stories (250 and 320) are now one tree because the retry options lead from one to the other; the shared end events 285/290/295 are chapters; 1100/1105/1110 are the matching "other side talked first" versions, merged in as the end of this story.
- 2026-12-09 并入「研究外星材料」（原 `event-first-contact-1100`）。
  2026-12-09 merged in "Alien Materials Studied" (formerly `event-first-contact-1100`).
- 2026-12-09 并入「外星研究完成」（原 `event-first-contact-1105`）。
  2026-12-09 merged in "Alien Study Complete" (formerly `event-first-contact-1105`).
- 2026-12-10 并入「外星俘虏研究」（原 `event-first-contact-1110`）。
  2026-12-10 merged in "Study of Captured Aliens" (formerly `event-first-contact-1110`).
