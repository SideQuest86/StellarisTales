# 通讯建立 / Communications Established
- 分类 Category：文明纪事 Society (C7) · 首次接触收尾页 shared first-contact ending

## 如何开始 How it starts

通用收尾阶段（proactive / cautious）的并列事件，权重 50，仅当对方是机械智能时才可能。/ A weight-50 sibling of 100 in both generic end stages, possible only when the contact is a machine intelligence.

## 剧情脉络 Story outline

**机械文明（104）**：对方是机械。非格式塔、非灭绝倾向、未遇过机械且不是灵性者可“研究它们，升级自动化”（获得工程研究加成）；灵性者、狂热净化者、吞噬蜂群有各自的“恐怖”选项；其他情况只有“正式通话”。/ The contact is machine-run; non-spiritualist ordinary empires gain an engineering-research bonus; spiritualists, purifiers and devouring swarms get their own reactions.

## 分支与结局 Branches and outcomes

选项由本方伦理/格式塔/met_machine_empire 标记互斥。/ Options exclusive by ethics, gestalt status and the met_machine_empire flag.

## 条件与文明差异 Conditions and variants

正文有是否存在“第二物种”的变体。/ Text varies by the presence of a secondary species.

## 通讯建立 / Communications Established

### 如何开始 How it starts

由通用收尾阶段触发：default_end_stage_proactive（难度5）与 default_end_stage_cautious（难度7）在对方为普通帝国时（“蜂巢”“机械”两个变体另有权重50，仅在对方是蜂巢/机械时才出现，见 103/104）。许多故事线（50、60、入侵、诗歌 E、怪声 C 等）以这两个阶段收尾。/ Fired by the generic end stages (proactive difficulty 5, cautious difficulty 7) that many storylines fall back on.

### 剧情脉络 Story outline

**通讯建立（100）**：语言学家突破；根据本方是否排外/灭绝倾向使用不同正文，单选项“正式通话”→ finish_first_contact_effect + first_contact_inform_intel。/ Linguists break through; the only option opens the channel and ends first contact.

### 分支与结局 Branches and outcomes

无分叉。/ No branches.

### 条件与文明差异 Conditions and variants

正文分排外/灭绝倾向两种；图片随军国/排外/机械变化。/ Two text variants (xenophobe/homicidal or not); picture varies with ethics.

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-13（c7b-society）
- 来源 Sources：`events/first_contact_events.txt:1467-1556` · `common/first_contact/00_first_contact.txt:1039-1133`
- 已核对 Checked：脚本与两个通用收尾阶段（含 103/104 的并列权重）。/ Script and both generic end stages including the weight-50 siblings 103/104.
- 审阅改动 Changes：无结构改动（共享收尾页，作为独立篇保留）。/ No structural change; kept as a shared closing page.

## 一种集体智慧 / A Collective Intelligence

### 如何开始 How it starts

通用收尾阶段（proactive / cautious）的并列事件，权重 50，仅当对方是蜂巢且本方不是机械时才可能（对方非蜂巢或本方机械 → 权重0）。/ A weight-50 sibling of 100 in both generic end stages, possible only when the contact is a hive mind and the owner is not a machine.

### 剧情脉络 Story outline

**集体智慧（103）**：发现对方是蜂巢。选项：研究其工蜂并应用到己方（非排外、非平等主义；获得5400天修正）；对此感到好奇（获得社会研究加成）；排外者“消灭他们”或厌恶；已遇过蜂巢时只有“正式通话”。/ The aliens are a hive mind. Options: study them (modifier), find them fascinating (research bonus), xenophobes vow to wipe them out, repeat meetings only get the plain option.

### 分支与结局 Branches and outcomes

各选项互斥，由本方伦理与 met_hive_mind 标记决定。/ Options are mutually exclusive by ethics and the met_hive_mind flag.

### 条件与文明差异 Conditions and variants

选项全部取决于排外/平等主义/灭绝倾向。/ All options depend on ethics.

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-13（c7b-society）
- 来源 Sources：`events/first_contact_events.txt:1700-1784` · `common/first_contact/00_first_contact.txt:1039-1133`
- 已核对 Checked：脚本、通用收尾阶段、选项条件。/ Script, generic end stages, option conditions.
- 审阅改动 Changes：无结构改动。/ No structural change.

## 审阅记录 Review notes

- 审阅 Reviewed：2026-10-13（c7b-society）
- 来源 Sources：`events/first_contact_events.txt:1785-1954` · `common/first_contact/00_first_contact.txt:1039-1133`
- 已核对 Checked：脚本与阶段。/ Script and stages.
- 审阅改动 Changes：无结构改动。/ No structural change.
- 2026-12-09 并入「通讯建立」（原 `event-first-contact-100`）。
  2026-12-09 merged in "Communications Established" (formerly `event-first-contact-100`).
- 2026-12-09 并入「一种集体智慧」（原 `event-first-contact-103`）。
  2026-12-09 merged in "A Collective Intelligence" (formerly `event-first-contact-103`).
