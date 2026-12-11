# 政府改革 / Government Reformation

- 分类 Category：C8 银河轶事 / C8 Galactic miscellany · DLC: BioGenesis

## 如何开始 How it starts

本故事有三个入口，各对应蜂巢意识完成的一条传统树：“纯净”（bio.185，本节）、“克隆”（bio.190，见下文）、“变异”（bio.195，见下文）。每个入口都是同一类单页询问：完成该传统树后，是否让政体随之改变。

蜂巢意识完成“纯净”传统树时，tr_purity_finish 的 on_enabled 触发 bio.185（common/traditions/01_purity.txt:20-33）。非蜂巢帝国在同一时刻触发的是 bio.170/175/180（另一故事）。

Three entries, one per hive tradition tree: Purity (bio.185, here), Cloning (bio.190, below) and Mutation (bio.195, below). Each is the same single window: once that tree is finished, the hive is asked whether to reform its government.

When a hive mind finishes the Purity tradition tree, the on_enabled of tr_purity_finish fires bio.185 (common/traditions/01_purity.txt:20-33). Non-hive empires get bio.170/175/180 instead (another story).

## 剧情脉络 Story outline

单页事件：完成纯净传统后，询问是否让政体随之改变。

One window: after finishing the Purity tree, the hive is asked whether to reform its government accordingly.

## 分支与结局 Branches and outcomes

选择 a 设置 bio_purity 标记并把权力机构改为纯净类型（工具提示 GetPurityAuthority）；b 维持原状。

Option a sets bio_purity and changes the authority to the Purity type (tooltip GetPurityAuthority); b keeps the government.

## 条件与文明差异 Conditions and variants

三条传统树通常经由“基因重塑”情势的完成事件 bio.40 采纳；三个事件都没有后续窗口。

The three trees are normally adopted through the Biomorphosis completion event bio.40; none of the three events has a follow-up window.

## 克隆：政府改革？ / Cloning: Government Reformation?

### 触发 Trigger

蜂巢意识完成“克隆”传统树时，tr_cloning_finish 的 on_enabled 触发 bio.190（common/traditions/01_cloning.txt:50-93）。

When a hive mind finishes the Cloning tradition tree, the on_enabled of tr_cloning_finish fires bio.190 (common/traditions/01_cloning.txt:50-93).

### 剧情脉络 Story outline

单页事件：完成克隆传统后，询问是否让政体随之改变。

One window: after finishing the Cloning tree, the hive is asked whether to reform its government accordingly.

### 分支与结局 Branches and outcomes

选择 a 设置 bio_cloning，改为克隆权力机构，符合条件的领袖获得“备份克隆体”特质，并替换相关传统效果；b 维持原状。传统的克隆大军版本（tr_cloning_finish_clone_army）同样触发此事件。

Option a sets bio_cloning, changes to the Cloning authority, gives eligible leaders the Backup Clone trait and swaps a tradition effect; b keeps the government. The Clone Army swap of the finisher (tr_cloning_finish_clone_army) fires the same event.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：common/traditions/01_cloning.txt:50-93; events/biogenesis_events.txt:3432
- 已核对传统 on_enabled 的蜂巢分支与 bio.190 的选项效果。
  Checked the hive branch of the tradition on_enabled and the option effects of bio.190.

## 突变：政府改革？ / Mutation: Government Reformation?

### 触发 Trigger

蜂巢意识完成“变异”传统树时，tr_mutation_finish 的 on_enabled 触发 bio.195（common/traditions/01_mutation.txt:49-62）。

When a hive mind finishes the Mutation tradition tree, the on_enabled of tr_mutation_finish fires bio.195 (common/traditions/01_mutation.txt:49-62).

### 剧情脉络 Story outline

单页事件：完成变异传统后，询问是否让政体随之改变。

One window: after finishing the Mutation tree, the hive is asked whether to reform its government accordingly.

### 分支与结局 Branches and outcomes

选择 a 设置 bio_mutation，改为变异权力机构并升级“环境整合”传统；进化掠食者起源另调用隐藏事件 bio.1105；b 维持原状。

Option a sets bio_mutation, changes to the Mutation authority and upgrades the Environmental Integration tradition; Evolutionary Predators also run hidden bio.1105; b keeps the government.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：common/traditions/01_mutation.txt:49-62; events/biogenesis_events.txt:3466
- 已核对传统 on_enabled 的蜂巢分支与 bio.195 的选项效果。
  Checked the hive branch of the tradition on_enabled and the option effects of bio.195.

## 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：common/traditions/01_purity.txt:20-33; events/biogenesis_events.txt:3406
- 已核对传统 on_enabled 的蜂巢分支与 bio.185 的选项效果。
  Checked the hive branch of the tradition on_enabled and the option effects of bio.185.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)
- 2026-12-09 并入「克隆：政府改革？」（原 `event-bio-190`）。
  2026-12-09 merged in "Cloning: Government Reformation?" (formerly `event-bio-190`).
- 2026-12-09 并入「突变：政府改革？」（原 `event-bio-195`）。
  2026-12-09 merged in "Mutation: Government Reformation?" (formerly `event-bio-195`).
