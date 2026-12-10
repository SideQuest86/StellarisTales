# 银河市场的诞生 / Birth of the Galactic Market

- 分类 Category：银河轶事 Galactic miscellany

## 如何开始 How it starts

决议 resolution_galactic_market_form 通过（common/resolutions/00_resolutions.txt:13216）后对提议国触发 action.96（events/on_action_events_2.txt:13-69）。
Passing the founding resolution fires action.96 on the proposer.

## 剧情脉络 Story outline

1. action.96 “银河市场的诞生”：开启全局提名期（ongoing_market_nomination）和事件链“创建银河市场”；向其余成员触发 action.97 “银河市场的诞生”；选项按是否商业联合体（a “让贸易流动！”/ b “明白了”）。解锁决定“提名银河市场主办地”。
   action.96 opens the nomination period and the chain "Founding the Galactic Market", informs the others with action.97, and unlocks the nomination decision.
2. 提名期结束（@galactic_market_nomination_period）后全局隐藏 action.98：有被提名的合格星球 → 选出主办星球 → action.99 → action.104 “银河市场：设立于…”→ action.101 通知所有成员；无合格提名 → 提议国 action.1000、其他成员 action.1005 “银河市场未能建立”。（这几页属于故事“银河共同体·重新安置/建立市场”）
   After the period, hidden action.98 either picks the host (-> 99 -> 104 -> 101) or announces failure (1000 / 1005); those pages belong to the Galactic Community market story.

## 分支与结局 Branches and outcomes

- 提名结果互斥：设立 / 无人提名失败。 Founding and failure are exclusive.

## 条件与文明差异 Conditions and variants

- 正文按是否排外、是否商业联合体而变。 Text varies with xenophobia and megacorp status.

## 泛星系贸易市场：已迁址 / Galactic Market: Station Moved

### 如何开始 How it starts

on_system_lost（common/on_actions/00_on_actions.txt:4231）触发隐藏事件 action.102（events/on_action_events_2.txt:447-616）：丢失的系统里有银河市场站。
Hidden action.102 runs when a system containing the Galactic Market station is lost.

### 剧情脉络 Story outline

- 若原主办国仍在、新主人是共同体成员的非灭绝者：市场站迁入新主人的首都星系并给 action.103 “银河市场：站点搬迁”（唯一选项“确定”）；新主人获得“银河市场主办”修正和市场领导权。
- 新主人没有市场权限时，直接授予（不弹窗）；其他情况新主人接手市场主办修正，各自发出“失去市场站”提示消息。
  The station moves to the new owner's capital system (103), or the new owner simply takes over the host status with a message.

### 分支与结局 Branches and outcomes

- 无选择。 No choices.

### 条件与文明差异 Conditions and variants

- 灭绝者或非成员新主人走不同分支，不收到 103。 Homicidal or non-member owners take other branches without 103.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/on_action_events_2.txt, common/on_actions/00_on_actions.txt
- 已核对 Checked：action.102 的三个分支与 action.103。

## 泛星系贸易市场 / Galactic Market

### 如何开始 How it starts

两条入口：galcom.60（市场通道事件）与每年的隐藏事件 action.105（events/on_action_events_2.txt:640-668）：市场成立后，非灭绝者的玩家国家若尚无市场权限，且与有权限的国家有通讯，则（0–40 天随机后）收到 action.115。
Yearly hidden action.105 (and galcom.60) give non-homicidal empires in contact with market members action.115.

### 剧情脉络 Story outline

action.115 “银河市场”：为国家启用银河市场（enable_galactic_market）并设置 has_market_access；正文按是否排外而不同；唯一选项“确定”。
action.115 enables the market and sets has_market_access; one text for xenophobes.

### 分支与结局 Branches and outcomes

- 无分支。  
  No branches.

### 条件与文明差异 Conditions and variants

- 仅尚无市场权限的国家。 Only empires without access.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/on_action_events_2.txt
- 已核对 Checked：action.105 与 action.115；galcom.60 在故事 event-galcom-60（另一审阅者）中。

## 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/on_action_events_2.txt, common/resolutions/00_resolutions.txt, common/event_chains/00_event_chains_3.txt
- 已核对 Checked：action.96-99、104、1000、1005、101 的触发与分派；市场搬迁 action.102/103 与接入 action.105/115 见相邻故事。
- 说明 Note：设立/失败的页面由故事 event-galcom-62（另一审阅者）持有，这里只保留提议阶段。 The establishment/failure pages belong to event-galcom-62.
- 2026-12-09 并入「泛星系贸易市场：已迁址」（原 `event-action-102`）。
  2026-12-09 merged in "Galactic Market: Station Moved" (formerly `event-action-102`).
- 2026-12-09 并入「泛星系贸易市场」（原 `event-action-105`）。
  2026-12-09 merged in "Galactic Market" (formerly `event-action-105`).
