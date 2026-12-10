# 间谍网已建立 / Spy Network Established

- 分类 Category：文明纪事 Society (C7)

## 如何开始 How it starts

- 隐藏事件 espionage.20：非AI，目标为前超光速（primitive）国家（非 fotd 分离者），且玩家没有 first_preftl_spynetwork 标志；设置该标志。
  Hidden event espionage.20: non-AI empire, target a primitive (pre-FTL) country (not a fotd separatist), no first_preftl_spynetwork flag; sets the flag.

## 剧情脉络 Story outline

- 5天后六个窗口之一：同族 21；蜂巢 22；机器 23；排外 24；亲外 25；其余 26。
  Five days later one of six windows: same species 21; hive 22; machine 23; xenophobe 24; xenophile 25; else 26.

## 分支与结局 Branches and outcomes

- 六个窗口互斥，故事到此结束。
  The six windows are exclusive and the story ends there.

## 条件与文明差异 Conditions and variants

- 窗口按帝国类型而异。
  The window varies by empire type.

## 间谍网已建立 / Spy Network Established

### 如何开始 How it starts

- 隐藏事件 espionage.1 在 on_spynetwork_formed 时触发：非AI、目标为普通帝国，且该国此前没有 first_spynetwork 标志；之后设置该标志（每个帝国一次）。
  Hidden event espionage.1 fires on on_spynetwork_formed: non-AI empire, target a normal empire, no first_spynetwork flag yet; the flag is then set (once per empire).

### 剧情脉络 Story outline

- 5天后出现六个窗口之一（if/else-if 链）：同族目标 18；蜂巢帝国 10；机器帝国 11；排外 16；威权 17；其余 15。每个只有一个确认选项。
  Five days later one of six windows appears (if/else-if chain): same species 18; hive 10; machine 11; xenophobe 16; authoritarian 17; everything else 15. Each has a single acknowledgement option.

### 分支与结局 Branches and outcomes

- 六个窗口互斥，故事到此结束。
  The six windows are exclusive and the story ends there.

### 条件与文明差异 Conditions and variants

- 窗口按帝国类型而异。
  The window varies by empire type.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/nemesis_espionage_events.txt:12-160`
- 已核对：espionage.1 的链顺序与各窗口触发。
  Checked: the chain order of espionage.1 and each window's trigger.

## 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：`events/nemesis_espionage_events.txt:163-398`
- 已核对：espionage.20 链与窗口触发。
  Checked: the espionage.20 chain and window triggers.
- 2026-12-09 并入「间谍网已建立」（原 `event-espionage-1`）。
  2026-12-09 merged in "Spy Network Established" (formerly `event-espionage-1`).
