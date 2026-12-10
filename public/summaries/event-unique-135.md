# 孤独守卫者 / Lone Defender

- 分类 Category：银河轶事 Galactic miscellany

## 如何开始 How it starts

on_fleet_destroyed_perp（common/on_actions/00_on_actions.txt:1671）触发 unique.135（events/unique_system_events.txt:1160-1268）：被毁的是带 lone_defender_fleet 标记的舰队。

The on_fleet_destroyed_perp on_action (common/on_actions/00_on_actions.txt:1671) fires unique.135 (events/unique_system_events.txt:1160-1268) when the destroyed fleet carries the lone_defender_fleet flag.

## 剧情脉络 Story outline

a 研究残骸（工程研究）；b 改名为“Lone Defender”（获得团结；任何纪念者政体可连恒星系一并改名，团结更多）。获得标本“孤独守卫者导弹”。

a: study the wreck (engineering research); b: rename it Lone Defender (gain unity; any Memorialist government may also rename the star system with it, for more unity). Gain a specimen, the lone defender missile.

## 分支与结局 Branches and outcomes

- a / b 互斥，b 的两版本由政体决定。  
  a and b are mutually exclusive; b has two versions, depending on the government.

## 条件与文明差异 Conditions and variants

- 纪念者政体有专属选项。  
  Memorialist governments have an exclusive option.

## 相互确保毁灭 / Mutual Assured Destruction

### 如何开始 How it starts

on_entering_system_first_time（common/on_actions/00_on_actions.txt:939）触发 unique.130（events/unique_system_events.txt:1133-1154）：星系带标记 lone_defender_system 且仍有孤独守卫者舰队。

Fires unique.130 (events/unique_system_events.txt:1133-1154) through on_entering_system_first_time (common/on_actions/00_on_actions.txt:939) when the system carries the lone_defender_system flag and still holds a Lone Defender fleet.

### 剧情脉络 Story outline

单页：扫描发现行星 Baloryz 被核武器摧毁，唯一线索是一艘巡逻舰。后续见“孤独守卫者”。

A single page: a scan reveals that the planet Baloryz was destroyed by nuclear weapons; the only clue is a patrol ship. Follow-up: see "Lone Defender".

### 分支与结局 Branches and outcomes

### 条件与文明差异 Conditions and variants

- 每个国家首次进入。  
  Each empire on its first entry.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/unique_system_events.txt, common/on_actions/00_on_actions.txt
- 已核对 Checked：unique.130。

## 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/unique_system_events.txt, common/on_actions/00_on_actions.txt
- 已核对 Checked：unique.135。
- 2026-12-09 并入「相互确保毁灭」（原 `event-unique-130`）。
  2026-12-09 merged in "Mutual Assured Destruction" (formerly `event-unique-130`).
