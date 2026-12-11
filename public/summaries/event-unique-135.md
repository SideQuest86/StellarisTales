# 孤独守望者 / Lone Defender

- 分类 Category：银河轶事 Galactic miscellany

## 如何开始 How it starts

两条入口 / Two ways in:

- 带 lone_defender_fleet 标记的舰队被毁：on_fleet_destroyed_perp（common/on_actions/00_on_actions.txt:1671）触发 unique.135（events/unique_system_events.txt:1160-1268）。 / The on_fleet_destroyed_perp on_action (common/on_actions/00_on_actions.txt:1671) fires unique.135 (events/unique_system_events.txt:1160-1268) when the destroyed fleet carries the lone_defender_fleet flag.
- 首次进入带 lone_defender_system 标记且仍有孤独守卫者舰队的星系：on_entering_system_first_time（00_on_actions.txt:939）触发 unique.130（events/unique_system_events.txt:1133-1154）。它只是一页扫描，线索指向本故事。 / On first entry to a system carrying lone_defender_system that still holds a Lone Defender fleet, on_entering_system_first_time (00_on_actions.txt:939) fires unique.130 (events/unique_system_events.txt:1133-1154): a single scan page whose follow-up is this story.

## 剧情脉络 Story outline

1. 相互确保毁灭（unique.130）：扫描发现行星 Baloryz 被核武器摧毁，唯一线索是一艘巡逻舰；后续见本故事。 / Mutual Assured Destruction (unique.130): a scan reveals that the planet Baloryz was destroyed by nuclear weapons; the only clue is a patrol ship. Follow-up: this story.
2. 孤独守望者（unique.135）：a 研究残骸（工程研究）；b 改名为“Lone Defender”（获得团结；任何纪念者政体可连恒星系一并改名，团结更多）。获得标本“孤独守望者导弹”。 / Lone Defender (unique.135): a: study the wreck (engineering research); b: rename it Lone Defender (gain unity; any Memorialist government may also rename the star system with it, for more unity). Gain a specimen, the lone defender missile.

## 分支与结局 Branches and outcomes

- a / b 互斥，b 的两版本由政体决定。 / a and b are mutually exclusive; b has two versions, depending on the government.

## 条件与文明差异 Conditions and variants

- 纪念者政体有专属选项。 / Memorialist governments have an exclusive option.
- unique.130 每个国家首次进入时出现一次。 / unique.130 fires once per empire, on its first entry.

## 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/unique_system_events.txt（unique.130 1133-1154；unique.135 1160-1268）· common/on_actions/00_on_actions.txt:939, :1671
- 已核对 Checked：unique.130 与 unique.135。
- 2026-12-09 并入「相互确保毁灭」（原 `event-unique-130`）。  
  2026-12-09 merged in "Mutual Assured Destruction" (formerly `event-unique-130`).
