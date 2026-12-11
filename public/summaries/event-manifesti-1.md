# 狂欢的反对派 / Carnival Protestors
- 分类 Category：文明纪事 Society (C7) · 派系事件 faction event

## 如何开始 How it starts

两条入口，属于同一个马尼斐斯蒂派系故事：
Two entries, one Manifesti faction story:

- 本篇（狂欢的反对派，1）：每五年殖民地脉冲（on_colony_5_year_pulse，权重 10/100，`00_on_actions.txt:3952`）：游戏已过 10 年；本国非 AI 的常规帝国，至少 2 个通讯，打过“故事7”（首次接触叙事）标志，不在战争中，不是灭绝/狂热/战士文化/反乌托邦/传奇领袖等；星球上有娱乐/纪念碑/商业建筑；本国尚未生成过马尼斐斯蒂。/ Five-year colony pulse: after 10 years, a non-AI regular empire in contact with others that has the Story7 flag, not at war, not homicidal, fanatic, warrior-culture, dystopian or legendary-leader, with an entertainment / monument / commercial building on the planet, and no previous Manifesti.
- 噤声消散（30，下文）：马尼斐斯蒂派系创立（on_create）时安排 940 天后触发；派系消失（on_destroy）也会触发。条件：当前没有马尼斐斯蒂派系，或其支持度<0.35，且尚未发生过衰落（manifesti_decline）。/ Scheduled 940 days after the Manifesti faction is created (or when it is destroyed); needs no Manifesti faction, or approval below 0.35, and no earlier decline. It follows the faction that step 1 creates.

## 剧情脉络 Story outline

1. **嘉年华抗议者（1）**：对首次接触的焦虑引发抗议。**A 不予理会**（3 年“马尼斐斯蒂两极化”）或 **B 鼓励参与**（团结度，2 年“欢乐”）→ 开始事件链“马尼斐斯蒂的崛起”，59 天后 **5**；C–H 为按伦理的“镇压/安抚”选项（威权花 1000 矿物、军国 1000 能量、亲异族 1 帝国规模团结+100 消费品、平等 1 规模团结+50 影响力、和平 2 规模团结、唯物/灵性花合金能量/影响力），不开启事件链。/ A (ignore) or B (encourage) starts the Manifesti chain; C–H are ethic-specific suppression options paying resources and not starting it.
2. **马尼斐斯蒂（5）**：六个选项——放任（A）→ 245 天后 **15 千言万语，皆非官方**（人造语言流行）；其余五个镇压选项（军管、销毁作品、称其为虚空使者、干扰通讯、扣押家属）→ 93 天后 **10 防患于未然**。/ Let them (A) → 15 after 245 days; the five crackdown options → 10 after 93 days.
3. **15**（五个选项，A 买通沉默…）→ 145 天后 **20 镜子，明亮地**（互动展览）；**20** A 大胆表态 → 156 天后 **25 马尼斐斯蒂主义者的崛起**（新派系：顺理成章 / 拥抱 / 取缔）；20.B 关停 → 93 天后 10。/ 15 → 20 after 145 days; 20.A → 25 (a new faction) after 156 days, 20.B shuts it down (10).
4. **噤声消散（30）**：派系的后续（见下文）。它是这条链的尾声，不接在上面的步骤之后。/ The aftermath of the faction (below); it is a separate follow-up, not a step after the chain above.

## 分支与结局 Branches and outcomes

5 的“放任”与“镇压”互斥；15 的五个选项都通向 20；20 的两个选项分别通向 25 与 10。噤声消散的 A / B 互斥。/ Exclusive by option at each step; the two options of A Hush Descends are also exclusive.

## 条件与文明差异 Conditions and variants

大量选项依伦理出现，并消耗相应资源。噤声消散的选项 B 只对威权、军国或排外开放。/ Many options depend on ethics and cost resources. Option B of A Hush Descends needs authoritarian, militarist or xenophobe ethics.

## 噤声消散 / A Hush Descends

（入口见上文 How it starts。）/ (Entry: see How it starts above.)

**一片寂静降临（30）**：给平等/亲异族/和平的人口群打上“厌倦”标志；A 获得 2880 天“马尼斐斯蒂美梦”修正与 1800 社会研究，结束事件链；B（仅威权/军国/排外）获得 1440 天修正与同样的研究，结束事件链。/ A: 2880-day Sweet Dreams modifier + 1800 society research, chain ends; B (authoritarian / militarist / xenophobe only): 1440 days + the same research, chain ends.

## 审阅记录 Review notes

- 狂欢的反对派 Carnival Protestors（1）：审阅 Reviewed：2026-10-13（c7b-society）；来源 Sources：`events/faction_events.txt:975-1860` · `common/on_actions/00_on_actions.txt:3952`。已核对：1、5、10、15、20、25 的主要脚本与触发。 / Main scripts and triggers. 审阅改动：结构与草稿一致（含事件链卡片）。 / Matches the draft including the chain card.
- 噤声消散 A Hush Descends（30）：审阅 Reviewed：2026-10-13（c7b-society）；来源 Sources：`events/faction_events.txt:1859-1925` · `common/pop_faction_types/00_manifesti.txt:409-421`。已核对：脚本与调用。 / Script and callers. 审阅改动：结构无改动。 / No structural change.
- 2026-12-09 并入「噤声消散」（原 `event-manifesti-30`）。
  2026-12-09 merged in "A Hush Descends" (formerly `event-manifesti-30`).
