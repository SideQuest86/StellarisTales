# 传送门 / The Doorway
- 分类 Category：society (colony)

## 如何开始 How it starts
- 中文：`colony.3005` 是殖民地满2年（权重 8/958）或3年（5/739）时的随机殖民地事件（on_actions:3766、3819），也可由荒原飞地事件 enclave.5170 直接触发（overlord_enclaves_events.txt:9926）。条件：非AI、非首都、非母星的原殖民地，非栖息地/环世界，该国此前没有触发过（`dportal_country`，每国一次）。唯一选项启用特殊项目 `DPORTAL_PROJECT`（1500，物理科技）并添加研究区矿藏。
- English: `colony.3005` is a random colony event at colony age 2 years (weight 8/958) or 3 years (5/739), and can also be fired directly by enclave.5170. It needs a non-AI owner, a non-capital, non-homeworld original colony that is not a habitat or ring segment, and is once per country (`dportal_country`). Its single option enables the `DPORTAL_PROJECT` special project (cost 1500, physics) and adds a research-zone deposit.

## 剧情脉络 Story outline
1. 项目完成后随机其一，延迟 10–15 天（00_projects_3.txt:811-851）：痛苦次元 3006 (10)、高能次元 3007 (10)、太虚 3008 (10)、镜面次元 3009 (10)、虚无次元 9800 (5)。9800 对AI、若干起源（合成生育、进化掠食者、有毒骑士）、母星为人造/城市等类型，或本局已出现过（`b_world_intrudes`）时权重为0。 / On project completion one of five dimensions follows after 10-15 days (weights 10/10/10/10/5). The Negative Mass branch (9800) is zeroed for AI empires, three origins, artificial/city-type home planets and once it has happened in the game.
2. **痛苦次元 3006**：按帝国提供选项——科学（非唯灵）→ DPORTAL_PROJECT_SCIENCE → 3010；灵能祈祷（唯灵且有灵能理论）→ 3011；祈祷（唯灵）→ 3011；投石（非唯灵、封建）→ 3012；保留传送门（总是）；骑士（有毒骑士起源）：创造永生指挥官“末日骑士”，随后 3600–4500 天后随机：无事 15 / 黑暗骑士 3050 (25，禁止破坏性玩法时为0) / 归自地狱 3060 (20) / 维度难民 3055 (40)（colony_events_3.txt:1261-1364）。 / Hell: options depend on the empire; project outcomes 3010/3011/3012 close the portal; the Toxic Knights route rolls 15 nothing / 25 incursion 3050 / 20 quest-complete 3060 / 40 refugees 3055 after 3600-4500 days.
3. **高能次元 3007**：给予工程研究加成（add_monthly_resource_mult），无后续事件。 / Energy: grants an engineering research bonus, no follow-up event.
4. **太虚 3008**：1825–3650 天后 3040 提供 `NULLVOID_PROJECT`（5000，工程），完成后 3041 设置 `dportal_void2` 标记（colony_events_3.txt:1641-1716；00_projects_3.txt:925-936）。 / Null Void: 3040 comes 1825-3650 days later and enables NULLVOID_PROJECT; its completion shows 3041.
5. **镜面次元 3009**：一段线性对话 3020→3021→3022→3023→3024。在 3021 可选“只做贸易”（`3021.b`）提前结束；走完全程则在 3024 选择通商。两条路都会设置 `dportal_trader` 与永久修正 `dportal_trade_normal`（1822-1834、1976-2003），其后续每五年一次的贸易检查是故事 event-colony-3029。机械帝国使用 `.robot` 选项版本，结构相同。 / Mirror: a linear conversation; at 3021 'just trade' ends it early, otherwise 3024 offers the trade. Both set the trade flag and modifier; the follow-up trade interludes are the story event-colony-3029. Machine empires use `.robot` option twins with the same structure.
6. **虚无次元 9800**（负相物质，Victor Haeggman 作）：设置全局标记 `b_world_intrudes`，选项给物理研究并在 900±100 天后触发 9805；9805 两个选项都在 150–200 天后（±30）进入 9810；9810 启动事件链 `negative_mass`，克隆一位科学家，并在 360±360 天后触发 9815（天裂之夜），传送门出现并派出“熟悉的舰队”。击毁该舰队（on_fleet_destroyed_perp，on_actions:1668）进入下半部分 event-colony-9820。 / Static: 9800 sets the global flag, then 9805 (about 900 days), 9810 (150-200 days) starts the Negative Mass chain and 9815 follows after 360-720 days; destroying the portal fleet starts the second half, event-colony-9820.

## 分支与结局 Branches and outcomes
- 五种次元互斥（见上权重）。 / The five dimensions are exclusive.
- 痛苦次元内部：项目选项互斥（取决于帝国）；骑士路线三个结果互斥。 / Within Hell: project options depend on the empire; the three knight outcomes are exclusive.
- 跨故事：3021/3024 → colony.3031（event-colony-3029）；3050 → colony.3051（on_colony_defenders_lose，on_actions:885，event-colony-3051）；9815 → colony.9820（event-colony-9820）。 / Cross-story links as listed.

## 条件与文明差异 Conditions and variants
- 3006 的正文和选项随唯灵、有毒骑士起源、封建领地而变；9810/9815 随机械/蜂巢/普通帝国而变；3020–3024 有机械版选项。 / Texts and options vary with spiritualist, Toxic Knights origin, feudal realm, and machine/hive/regular status.

## 跨次元贸易增加 / Inter-Dimensional Trade Increases

### 如何开始 How it starts

殖民地事件「传送门」（colony.3005，目前位于另一个故事）的研究项目可能打开通往镜像次元的通道；与镜像帝国通商的选项给星球与国家设置 `dportal_trader`。此后每五年（`on_five_year_pulse`）隐藏事件 3029 随机挑一个这样的帝国，由 3030 按当前贸易水平决定是否发生：

The Doorway (colony.3005, in another story) can open a portal to a mirror dimension; trading with the mirror empire sets `dportal_trader`. Every five years the hidden 3029/3030 check one such empire:

| 当前贸易 Trade level | 无事 Nothing | 上升 Up（3031） | 下降 Down（3032） |
| --- | --- | --- | --- |
| 正常 normal | 60 | 10 | 10 |
| 偏低 low | 20 | 20 | 10 |
| 偏高 high | 30 | 10 | 20 |

### 剧情脉络 Story outline

- **跨次元贸易增加（3031）**：镜像帝国经济繁荣，贸易修正升一级；已最高时给一次性消费品与稀有资源。/ Trade rises one level (one-off goods at the top).
- **跨次元贸易减少（3032）**：降一级；已在低位时危机计数加一，满 5 后再下降即陷入危机，1825–3650 天后 → **传送门紧急广播（3033）**：镜像帝国首都被吞噬。可以徒劳地呼叫几次，最后承认“他们完了”。/ Trade falls; repeated falls at the bottom trigger a crisis and, years later, the *Emergency Portal Broadcast*.

### 分支与结局 Branches and outcomes

3031/3032 可反复、任意次序出现；3033 是终章，之后检查停止。/ 3031/3032 recur in any order; 3033 ends the series.

### 条件与文明差异 Conditions and variants

机械帝国有专门的选项文字与广播文本。/ Machine empires get their own wording.

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（c7b-society）
- 来源 Sources：`events/colony_events_3.txt:2007–2420` · 前因 prior `:1825–2001` · `common/on_actions/00_on_actions.txt:282`
- 已核对 Checked：3029–3033 全部脚本、权重与危机计数。故事属于“传送门”镜像结果的后续；该前篇目前在 event-enclave-300（台账请求移回 C7）。
- 审阅改动 Changes：3033 登记为自由呼叫对话，标注终章与两条注释。/ 3033 registered as a free-call dialogue; finale and notes added.

## 恶魔入侵 / Daemonic Incursion

### 如何开始 How it starts

前因位于另一个故事（“传送门” colony.3005，目前在 event-enclave-300）：传送门研究可能通向地狱般的维度（3006）；“毒性骑士”起源可以派一位骑士进入。3600–4500 天后随机：25% 恶魔从传送门涌出（3050，开启干扰性玩法屏蔽时权重为 0），20% 骑士凯旋，40% 恶魔难民，15% 无事。若 3050 的恶魔陆军在地面战中击败守军（`on_colony_defenders_lose`），触发本事件。

Its cause is in another story (The Doorway, colony.3005): a Toxic Knights empire can send a knight into the hell dimension; years later demons may pour out (3050). If their armies win the ground battle, this event fires.

### 剧情脉络 Story outline

**恶魔入侵（3051）**：堕落的骑士率领恶魔建立“恶魔入侵”国家，夺取星球与所在星系（含殖民地与恒星基地），并获得一支舰队。/ The corrupted knight leads a new Demon Incursion country that seizes the planet and system with a fleet.

### 分支与结局 Branches and outcomes

- “我们要打败这些入侵者！”：作为敌人继续游戏。/ Fight them.
- “为了骑士的荣耀！”：玩家改为操控恶魔入侵国家。/ The player switches to the demon country.

### 条件与文明差异 Conditions and variants

只有毒性骑士起源才可能走到这里。/ Toxic Knights only.

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（c7b-society）
- 来源 Sources：`events/colony_events_3.txt:1319–1358、2423–2768` · `common/on_actions/00_on_actions.txt:877–890`
已核对 3006 的骑士选项权重、3050、3051 与 on_action。抑制了 3 条来自通用开局建筑效果的起源事件伪连接。前篇应与“传送门”一起移回 C7（台账请求）。/ Three false links from the generic start-of-game effect suppressed; prologue relocation requested.

## 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13 (r2-society)
- 来源 Sources：events/colony_events_3.txt:1175-2005, 7586-7790; common/special_projects/00_projects_3.txt:803-936; common/on_actions/00_on_actions.txt:3766, 3819, 885, 1668
- 已核对 Checked: events/colony_events_3.txt 1175-2005 (3005–3024 options, flags, delays) and 7586-7790 (9800–9815); special projects DPORTAL_*, NULLVOID_PROJECT; the callers of 3005 (two on_action pools, enclave.5170) and cross-story entries 3031, 3051, 9820.
- 更正 Corrections: this chain had been swept into the Shroudwalker story (event-enclave-300); it is now its own colony story.
- 不确定 Uncertain: rewards inside 3050/3055/3060 and NULLVOID_PROJECT were checked for structure only; the developer comment at colony_events_3.txt:7587 calls DPORTAL part of the "Rogue Moon" chain but no script call connects them.
- 2026-12-09 并入「跨次元贸易增加」（原 `event-colony-3029`）。
  2026-12-09 merged in "Inter-Dimensional Trade Increases" (formerly `event-colony-3029`).
- 2026-12-09 并入「恶魔入侵」（原 `event-colony-3051`）。
  2026-12-09 merged in "Daemonic Incursion" (formerly `event-colony-3051`).
