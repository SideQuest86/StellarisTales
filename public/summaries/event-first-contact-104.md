# 通讯建立 / Communications Established
- 分类 Category：文明纪事 Society (C7) · 首次接触收尾页 shared first-contact ending

## 如何开始 How it starts

三个并列的收尾事件共用通用收尾阶段（default_end_stage_proactive，难度5；default_end_stage_cautious，难度7）：普通接触走「通讯建立」（100）；对方是蜂巢且本方不是机械时，「一种集体智慧」（103，权重50）与之并列；对方是机械时，「机械文明」（本篇正文，104，权重50）并列。许多故事线（50、60、入侵、诗歌 E、怪声 C 等）以这两个阶段收尾。
Three sibling closings share the generic end stages (proactive, difficulty 5; cautious, difficulty 7): an ordinary contact gets Communications Established (100); a hive-mind contact (when the owner is not a machine) adds A Collective Intelligence (103, weight 50) as a sibling; a machine contact adds the machine closing (this story, 104, weight 50). Many storylines (50, 60, invasion, poetry E, strange noise C, etc.) fall back on these stages.

## 剧情脉络 Story outline

**机械文明（104，本篇）The machine closing**：对方是机械。非格式塔、非灭绝倾向、未遇过机械且不是灵性者可“研究它们，升级自动化”（获得工程研究加成）；灵性者、狂热净化者、吞噬蜂群有各自的“恐怖”选项；其他情况只有“正式通话”。
The contact is machine-run. Non-gestalt, non-homicidal owners who have not met machines and are not spiritualist can "study them and upgrade automation" (engineering research bonus); spiritualists, purifiers and devouring swarms each get their own reaction; otherwise only "formal call".

**通讯建立（100）**：语言学家突破；根据本方是否排外/灭绝倾向使用不同正文，单选项“正式通话”→ finish_first_contact_effect + first_contact_inform_intel。
Linguists break through; the text depends on whether the owner is xenophobic or homicidal. The only option, "formal call", runs finish_first_contact_effect and first_contact_inform_intel.

**一种集体智慧（103）**：发现对方是蜂巢。选项：研究其工蜂并应用到己方（非排外、非平等主义；获得5400天修正）；对此感到好奇（获得社会研究加成）；排外者“消灭他们”或厌恶；已遇过蜂巢时只有“正式通话”。
The aliens are a hive mind. Options: study their workers and apply the findings (non-xenophobe, non-egalitarian; 5400-day modifier); find them fascinating (society research bonus); xenophobes vow to wipe them out or are disgusted; repeat meetings only get the plain formal call.

## 分支与结局 Branches and outcomes

选项由本方伦理、格式塔状态与 met_machine_empire / met_hive_mind 标记互斥。104 和 103 的选项各自互斥；100 无分叉。
Options are exclusive by the owner's ethics, gestalt status and the met_machine_empire / met_hive_mind flags. Within 104 and within 103 the options are exclusive; 100 has no branches.

## 条件与文明差异 Conditions and variants

正文有是否存在“第二物种”的变体（104）；100 分排外/灭绝倾向两种正文，图片随军国/排外/机械变化；103 的选项全部取决于排外/平等主义/灭绝倾向。
104's text varies by the presence of a secondary species. 100 has two text variants (xenophobe/homicidal or not), with the picture varying by militarist, xenophobe and machine ethics. All 103 options depend on xenophobe, egalitarian and homicidal ethics.

## 审阅记录 Review notes

- 机械文明 Machine closing（本篇 this story）：审阅 Reviewed 2026-10-13（c7b-society）；来源 Sources：`events/first_contact_events.txt:1785-1954` · `common/first_contact/00_first_contact.txt:1039-1133`。已核对 Checked：脚本与两个通用收尾阶段（含 103/104 的并列权重）。 / Script and both generic end stages including the weight-50 siblings. 审阅改动 Changes：无结构改动（共享收尾页，作为独立篇保留）。 / No structural change; kept as a shared closing page.
- 通讯建立 Communications Established（100）：审阅 Reviewed 2026-10-13（c7b-society）；来源 Sources：`events/first_contact_events.txt:1467-1556` · `common/first_contact/00_first_contact.txt:1039-1133`。已核对 Checked：脚本与两个通用收尾阶段。 / Script and both generic end stages. 审阅改动 Changes：无结构改动。 / No structural change.
- 一种集体智慧 A Collective Intelligence（103）：审阅 Reviewed 2026-10-13（c7b-society）；来源 Sources：`events/first_contact_events.txt:1700-1784` · `common/first_contact/00_first_contact.txt:1039-1133`。已核对 Checked：脚本、通用收尾阶段、选项条件。 / Script, generic end stages, option conditions. 审阅改动 Changes：无结构改动。 / No structural change.
- 2026-12-09 并入「通讯建立」（原 `event-first-contact-100`）。
  2026-12-09 merged in "Communications Established" (formerly `event-first-contact-100`).
- 2026-12-09 并入「一种集体智慧」（原 `event-first-contact-103`）。
  2026-12-09 merged in "A Collective Intelligence" (formerly `event-first-contact-103`).
