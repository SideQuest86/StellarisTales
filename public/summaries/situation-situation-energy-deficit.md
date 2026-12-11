# 资源短缺 / Resource Shortages
- 分类 Category：文明纪事 Society (C7) · 资源赤字情境 resource-deficit situation

## 如何开始 How it starts

本故事（能源短缺）与并入的七种资源短缺（合金、消费品、异星天然气、食物、矿物、稀有水晶、易爆微粒）是同一机制的八个情境，每种资源各一个，互不接续。当国家出现该资源的实际赤字时，引擎开始对应的情境（脚本中没有 start_situation 调用，仅在 `first_contact_dlc_effects.txt:2960–3020` 等处按类型引用）。
This story (energy) and the seven merged shortages (alloys, consumer goods, exotic gases, food, minerals, rare crystals, volatile motes) are the same mechanism in eight situations, one per resource. None follows from another. The engine starts the situation for a resource when the country has an actual deficit of it (no start_situation call exists in the shipped scripts; only type switches in first_contact_dlc_effects.txt:2960–3020).

- **能源短缺（本故事）**、**合金短缺**、**消费品短缺**、**异星天然气短缺**、**食物短缺**、**矿物短缺**、**稀有水晶短缺**、**易爆微粒短缺**：各自对应该资源的赤字。
- **Energy (this story), Alloys, Consumer Goods, Exotic Gases, Food, Minerals, Rare Crystals, Volatile Motes**: each starts on a deficit of its resource.

共同机制：初始进度 15，共四个阶段（进度 25 / 50 / 75 / 100），每个阶段的惩罚递增：民用经济外交权重 −10%…−50%、人口组装减慢、舰船伤害与航速 −20%…−80%（非生物舰船）、机械帝国的科研劳动力 −33%…−75%（`02_deficit_situations.txt:1–16, 16–300`）。每月进度：赤字时增加“赤字进度值”，收入不为负时 −5，有库存缓冲时 −1；平民难度 ×0.1、学员难度 ×0.5（对非AI）。进度满即“破产”；情境被中止时按资源给予救助金。
Shared mechanism: it begins at progress 15 with four stages (25 / 50 / 75 / 100) whose penalties escalate: diplomatic economy weight −10%…−50%, slower pop assembly, ship damage and speed −20%…−80% (non-bio ships), machine research workforce −33%…−75% (`02_deficit_situations.txt:1–16, 16–300`). Monthly progress rises with the deficit, falls by 5 when income is not negative and by 1 with a stockpile; civilian difficulty ×0.1, cadet ×0.5 for humans. Full progress is bankruptcy; aborting the situation grants a bailout for the resource.

## 剧情脉络 Story outline

每个情境的流程相同：路线选择 → 进入第四阶段（进度 ≥75）的失控赤字事件 → 进度满时的破产事件。下表列出各资源的具体路线与事件 id。
Each situation runs the same way: approach choice -> stage-4 runaway deficit event -> bankruptcy event at full progress. The resource-specific approaches and event ids are below.

- **能源短缺（本故事）**：路线（approach）：无作为（默认）/ 削减科研投入（研究员产出 −50%，建筑能量维护 −20%）。进入第四阶段 → deficit.100 失控的赤字：A 向支持者借款（仅当统治者有所属派系）/ B 从被掠夺的星球上重新分配资源（需有被掠夺星球）/ C 一切按计划进行。进度满 → deficit.110 破产：违约并大幅削减开支（意识集合则强制重新分配资源）。
- **Energy (this story)**: approaches: do nothing (default) / cut science investment (researcher output −50%, building energy upkeep −20%). Stage 4 -> deficit.100 runaway deficit: A borrow from supporters (needs a ruler faction), B reallocate resources from a looted planet (needs one), C everything goes to plan. Full progress -> deficit.110 bankruptcy: the country defaults and makes sharp cutbacks (gestalt empires are forced to reallocate).
- **合金短缺**：路线：无作为 / 削减维护 / 投资合金生产。第四阶段 → deficit.170（A/B/C 同上）；破产 → deficit.175。
- **Alloys**: approaches: do nothing / cut maintenance / invest in alloy production. Stage 4 -> deficit.170 (same A/B/C); bankruptcy -> deficit.175.
- **消费品短缺**：路线：无作为 / 削减投资。第四阶段 → deficit.155 消费主义受阻：向支持者借款、“艰难时期，实行配给”（deficit.155.A）或一切按计划进行；破产 → deficit.160。
- **Consumer Goods**: approaches: do nothing / cut investment. Stage 4 -> deficit.155 "Consumerism Blocked": borrow from supporters, "Hard Times: Rationing" (deficit.155.A), or carry on; bankruptcy -> deficit.160.
- **异星天然气短缺**：路线：无作为 / 回收利用 / 投资气体生产者。第四阶段 → deficit.215 严重的奇异气体赤字（A/B/C 同上）；破产 → deficit.220。
- **Exotic Gases**: approaches: do nothing / recycling / invest in gas producers. Stage 4 -> deficit.215 severe exotic gas deficit (A/B/C as above); bankruptcy -> deficit.220.
- **食物短缺**：路线：无作为 / 投资农业者。第四阶段 → deficit.140 严重的食物短缺：关闭克隆池（非岩石体质且有克隆池）、关闭生物反应堆（有该建筑）等具体措施，以及借款/重新分配/按计划进行；破产 → deficit.145。
- **Food**: approaches: do nothing / invest in farmers. Stage 4 -> deficit.140 severe food shortage: disable clone vats (non-lithoid empires with them), disable bio-reactors (if present), plus borrow, reallocate or carry on; bankruptcy -> deficit.145.
- **矿物短缺**：路线：无作为 / 削减投资。第四阶段 → deficit.125 失控的赤字（A/B/C 同上）；破产 → deficit.130。
- **Minerals**: approaches: do nothing / cut investment. Stage 4 -> deficit.125 runaway deficit (A/B/C as above); bankruptcy -> deficit.130.
- **稀有水晶短缺**：路线：无作为 / 回收利用 / 投资水晶生产者。第四阶段 → deficit.185 严重的稀有水晶赤字（A/B/C 同上）；破产 → deficit.190。
- **Rare Crystals**: approaches: do nothing / recycling / invest in crystal producers. Stage 4 -> deficit.185 severe rare crystal deficit (A/B/C as above); bankruptcy -> deficit.190.
- **易爆微粒短缺**：路线：无作为 / 回收利用 / 投资微粒生产者。第四阶段 → deficit.200 严重的挥发性微粒赤字（A/B/C 同上）；破产 → deficit.205。
- **Volatile Motes**: approaches: do nothing / recycling / invest in mote producers. Stage 4 -> deficit.200 severe volatile mote deficit (A/B/C as above); bankruptcy -> deficit.205.

能源短缺的开始事件另有：on_start 时向本国发出顾问事件 advisor.20（10–30 天后）与时间线事件 timeline.19；若曾把“万花筒”交给他国，则在 10–30 天后向那个国家发 situation.2025“甩掉包袱”；情境月度有 20% 概率触发 origin.4170（“偿还”起源中的 MSI 援助）。
The energy situation also fires advisor.20 (10–30 days) and timeline.19 on start; if the Kaleidoscope was given to another country, situation.2025 "Offloading The Problem" goes to that country 10–30 days later; each month there is a 20% chance of origin.4170 (Payback's MSI help).

## 分支与结局 Branches and outcomes

没有分叉结局：要么在进度满前把赤字扭转（情境失败 = 解除），要么破产。八个情境相同。
No branching ending: either the deficit is reversed before completion (the situation fails and ends) or bankruptcy follows. The same for all eight.

## 条件与文明差异 Conditions and variants

意识集合/机械帝国有不同文本与惩罚；破碎枷锁/分离主义者的相关支援（Fear of the Dark）会在阶段2–4提供少量资源。八个情境相同。
Gestalt and machine empires have different texts and penalties; separatist help (Fear of the Dark) adds small resources in stages 2–4. The same for all eight.

## 审阅记录 Review notes

- 审阅 Reviewed：2026-10-13（c7b-society）
- 能源 来源 Sources：`common/situations/02_deficit_situations.txt:16` · `events/situation_deficit_events.txt` · `common/scripted_effects/first_contact_dlc_effects.txt:2960-3020`
- 合金 来源：`02_deficit_situations.txt:1556`；消费品：`:1304`；异星天然气：`:2133`；食物：`:815`；矿物：`:316`；稀有水晶：`:1771`；易爆微粒：`:1951`（各自的情境定义所在行；其余同上）。
- Sources per situation (definition lines in 02_deficit_situations.txt): Energy `:16`; Alloys `:1556`; Consumer Goods `:1304`; Exotic Gases `:2133`; Food `:815`; Minerals `:316`; Rare Crystals `:1771`; Volatile Motes `:1951`. Shared events: situation_deficit_events.txt and first_contact_dlc_effects.txt:2960-3020.
- 已核对 Checked：每个情境的定义、阶段惩罚、进度公式、路线，以及阶段四和破产事件。Situation definitions, stage penalties, progress formula, approaches, and the stage-4 and bankruptcy events of each.
- 审阅改动 Changes：编译结构正确（情境 → 阶段四事件 → 破产事件）；补充了共同机制与本资源的路线。The compiled structure was correct (situation -> stage-4 event -> bankruptcy event); the shared mechanism and each resource's approaches are documented.
- 不确定 Uncertain：情境的开始由引擎判定，脚本里看不到。The start of each situation is engine-side and not visible in the scripts.
- 2026-12-09 并入「合金短缺」（原 `situation-situation-alloys-deficit`）。
  2026-12-09 merged in "Alloys Shortages" (formerly `situation-situation-alloys-deficit`).
- 2026-12-09 并入「消费品短缺」（原 `situation-situation-consumer-goods-deficit`）。
  2026-12-09 merged in "Consumer Goods Shortages" (formerly `situation-situation-consumer-goods-deficit`).
- 2026-12-09 并入「异星天然气短缺」（原 `situation-situation-exotic-gases-deficit`）。
  2026-12-09 merged in "Exotic Gas Shortages" (formerly `situation-situation-exotic-gases-deficit`).
- 2026-12-09 并入「食物短缺」（原 `situation-situation-food-deficit`）。
  2026-12-09 merged in "Food Shortages" (formerly `situation-situation-food-deficit`).
- 2026-12-09 并入「矿物短缺」（原 `situation-situation-mineral-deficit`）。
  2026-12-09 merged in "Mineral Shortages" (formerly `situation-situation-mineral-deficit`).
- 2026-12-09 并入「稀有水晶短缺」（原 `situation-situation-rare-crystals-deficit`）。
  2026-12-09 merged in "Rare Crystal Shortages" (formerly `situation-situation-rare-crystals-deficit`).
- 2026-12-09 并入「易爆微粒短缺」（原 `situation-situation-volatile-motes-deficit`）。
  2026-12-09 merged in "Volatile Motes Shortages" (formerly `situation-situation-volatile-motes-deficit`).
