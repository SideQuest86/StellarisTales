# 来自堕落帝国的任务：阻止人工智能研究 / Task: End AI Research

- 分类 Category：C8 银河轶事 / C8 Galactic miscellany

## 如何开始 How it starts

灵性堕落帝国要求制止别国研究人工智能：五年随机脉冲（on_five_year_random_pulse_country_fe_list，common/on_actions/00_on_actions.txt:595-614）把本任务作为候选；各候选权重相对980，抽中后仍须通过其触发条件。（权重10，灵性主义者×2；对手若有机器人工人科技则×2、有合成人科技则×0.5。）条件：非AI默认国家，非机器/终结者/吞噬/净化，不在战争中，我方未赋予AI权利或奴役，没有进行中的同类任务；有一个灵性堕落帝国要求制止与我方为对手、赋予AI权利/奴役的国家。

A spiritualist fallen empire asks us to stop another empire's AI research: The five-year random pulse (on_five_year_random_pulse_country_fe_list, common/on_actions/00_on_actions.txt:595-614) lists this task among its candidates; weights are out of 980 and the event's own trigger must still pass. (weight 10; spiritualists x2; x2 if the rival has droid-worker tech, x0.5 if it has synthetic-worker tech.) Conditions: a human default country that is not machine, terminator, devouring or purifier, not at war, not itself granting AI rights or servitude, with no such task running; a spiritualist fallen empire names a rival that grants AI rights or servitude.

## 剧情脉络 Story outline

fallen_empires_tasks.15：接受（a）开始“任务：阻止人工智能研究”事件链（7200天计时器）；拒绝（b）使对方不悦。与“制止错误行为”相同，成功事件被注释，终局只有失败：.17 计时器到期，.18 对象国已禁止AI研究，.20 我方自己赋予AI权利/奴役；隐藏事件 .19 在参与国失效时终止。

fallen_empires_tasks.15: accepting (a) starts the "Task: End AI Research" chain (7200-day timer); refusing (b) displeases the empire. As in the atrocities task the success event is commented out and only failures end it: .17 timer expired, .18 the target has banned AI research, .20 we ourselves grant AI rights or servitude; hidden .19 ends it when a party becomes invalid.

## 分支与结局 Branches and outcomes

17 / 18 / 20 互斥。

17 / 18 / 20 are exclusive.

## 来自[FallenEmpireTaskOrigin.GetName]的通讯 / Communication from [FallenEmpireTaskOrigin.GetName]

### 如何开始 How it starts

堕落帝国“赠礼”：五年随机脉冲（on_five_year_random_pulse_country_fe_list，common/on_actions/00_on_actions.txt:595-614）把本任务作为候选；各候选权重相对980，抽中后仍须通过其触发条件。（本事件权重30。）条件：默认国家、舰队实力低于10万、不在战争中，且有一个与我方有通讯、对我方“庇护”或“莫测”态度的合格堕落帝国，没有近期已赠礼或被我方拒绝过的记录。

Fallen empire "gift": The five-year random pulse (on_five_year_random_pulse_country_fe_list, common/on_actions/00_on_actions.txt:595-614) lists this task among its candidates; weights are out of 980 and the event's own trigger must still pass. (this event: weight 30.) Conditions: a default country with fleet power under 100000, not at war, with a qualifying fallen empire in contact that is patronizing or enigmatic toward us and has not recently gifted or been spurned.

### 剧情脉络 Story outline

单窗口 fallen_empires_tasks.2：堕落帝国赠送一笔礼物（少量或大量资源、数据库或稀有科技，依 fe_gift_* 旗标；正文随堕落帝国的伦理而变）。选项a接受，选项b拒绝（对方不悦并记 spurned 好感修正）。

A single window fallen_empires_tasks.2: the fallen empire gives a gift (small or large resources, databanks or rare tech per the fe_gift_* flags; text varies with the fallen empire's ethics). Option a accepts, option b spurns it (the giver is displeased and an opinion modifier is recorded).

### 分支与结局 Branches and outcomes

选项a与b互斥。

Options a and b are exclusive.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/fallen_empire_tasks_events.txt:11-211; common/on_actions/00_on_actions.txt:597
- 已核对入口、触发、选项与结果。
  Checked the entry, trigger, options and outcomes.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 来自[FallenEmpireTaskOrigin.GetName]的通讯 / Communication from [FallenEmpireTaskOrigin.GetName]

### 如何开始 How it starts

唯物堕落帝国“索要科学家”：五年随机脉冲（on_five_year_random_pulse_country_fe_list，common/on_actions/00_on_actions.txt:595-614）把本任务作为候选；各候选权重相对980，抽中后仍须通过其触发条件。（权重50。）条件：非AI默认国家，人口多于1000，非集群，不在战争中，没问过（fe_materialist_asked_scientist），拥有技能高于4且不在探索星门的科学家，且有狂热唯物的堕落帝国与我方有通讯并“庇护”或“轻视”我方。

A materialist fallen empire "asks for a scientist": The five-year random pulse (on_five_year_random_pulse_country_fe_list, common/on_actions/00_on_actions.txt:595-614) lists this task among its candidates; weights are out of 980 and the event's own trigger must still pass. (weight 50.) Conditions: a human default country with over 1000 pops, non-gestalt, not at war, never asked (fe_materialist_asked_scientist), owning a scientist with base skill above 4 not exploring an astral rift, and a fanatic-materialist fallen empire in contact that is patronizing or dismissive.

### 剧情脉络 Story outline

fallen_empires_tasks.22：对方要求交出这位科学家。a 同意（科学家被带走，对方好感）；b/c/d/e 为拒绝的不同措辞（依伦理），对方不悦。

fallen_empires_tasks.22: the empire asks for that scientist. a agrees (the scientist is taken, the empire is pleased); b/c/d/e are differently worded refusals (by ethics) and displease it.

### 分支与结局 Branches and outcomes

同意与四种拒绝互斥。

Agreeing and the four refusals are exclusive.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/fallen_empire_tasks_events.txt:1847-2020; common/on_actions/00_on_actions.txt:601
- 已核对入口、触发、选项与结果。
  Checked the entry, trigger, options and outcomes.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 来自[FallenEmpireTaskOrigin.GetName]的通讯 / Communication from [FallenEmpireTaskOrigin.GetName]

### 如何开始 How it starts

异种友好的堕落帝国“索要脑扫描数据”：五年随机脉冲（on_five_year_random_pulse_country_fe_list，common/on_actions/00_on_actions.txt:595-614）把本任务作为候选；各候选权重相对980，抽中后仍须通过其触发条件。（权重200。）条件：非AI默认国家，不在战争中，已有 limbo_downloaded 旗标（在“边缘”异常中下载了灭绝物种的脑扫描）且没有上传给机器人，全局尚未问过，且有狂热亲外的堕落帝国在保护区有空余居住空间。

A xenophile fallen empire "asks for brain scans": The five-year random pulse (on_five_year_random_pulse_country_fe_list, common/on_actions/00_on_actions.txt:595-614) lists this task among its candidates; weights are out of 980 and the event's own trigger must still pass. (weight 200.) Conditions: a human default country not at war with the limbo_downloaded flag (brain scans of an extinct species downloaded in the Limbo anomaly) that has not uploaded them into robots, nobody asked yet, and a fanatic-xenophile fallen empire with free preserve housing in contact.

### 剧情脉络 Story outline

fallen_empires_tasks.24：对方请求复制这批数据以复活该物种。a 同意（物种在保护区复活，好感，我方设 limbo_revived）；b 拒绝（对方不悦）。

fallen_empires_tasks.24: the empire asks for a copy to revive the species. a agrees (the species is revived in the preserve, the empire is pleased, limbo_revived is set); b refuses (the empire is displeased).

### 分支与结局 Branches and outcomes

a 与 b 互斥。

a and b are exclusive.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/fallen_empire_tasks_events.txt:2023-2152; common/on_actions/00_on_actions.txt:602
- 已核对入口、触发、选项与结果。
  Checked the entry, trigger, options and outcomes.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 来自[FallenEmpireTaskOrigin.GetName]的通讯 / Communication from [FallenEmpireTaskOrigin.GetName]

### 如何开始 How it starts

异种友好的堕落帝国“索要一名人口”：五年随机脉冲（on_five_year_random_pulse_country_fe_list，common/on_actions/00_on_actions.txt:595-614）把本任务作为候选；各候选权重相对980，抽中后仍须通过其触发条件。（权重100。）条件：人口多于1000，非集群/机器，不在战争中，没问过（fe_xenophile_asked_pop），且有狂热亲外的堕落帝国在保护区（fe_the_preserve）星球上有空余居住空间。

A xenophile fallen empire "asks for a pop": The five-year random pulse (on_five_year_random_pulse_country_fe_list, common/on_actions/00_on_actions.txt:595-614) lists this task among its candidates; weights are out of 980 and the event's own trigger must still pass. (weight 100.) Conditions: more than 1000 pops, non-gestalt and non-machine, not at war, never asked before (fe_xenophile_asked_pop), and a fanatic-xenophile fallen empire with free housing on a preserve planet in contact.

### 剧情脉络 Story outline

fallen_empires_tasks.4：堕落帝国请求让出本国一名人口放进它的保护区。a 同意（对方好感，我方获得持续3600天的“让出人口”修正）；b/c/d/e 拒绝，分别仅限排外、平等主义、威权、其他立场，对方好感下降。

fallen_empires_tasks.4: the fallen empire asks for one of our pops to place in its preserve. a agrees (the empire is pleased, we get a 3600-day "gave up a pop" modifier); b/c/d/e refuse, each limited to xenophobes, egalitarians, authoritarians or the rest, and the empire is displeased.

### 分支与结局 Branches and outcomes

同意与四种拒绝互斥，拒绝措辞由我方伦理决定。

Agreeing and the four refusals are exclusive; the refusal wording is set by our ethics.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/fallen_empire_tasks_events.txt:704-953; common/on_actions/00_on_actions.txt:598
- 已核对入口、触发、选项与结果。
  Checked the entry, trigger, options and outcomes.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 来自堕落帝国的任务：制止错误行为 / Task: Stop Atrocities

### 如何开始 How it starts

异种友好的堕落帝国要求制止纯化：五年随机脉冲（on_five_year_random_pulse_country_fe_list，common/on_actions/00_on_actions.txt:595-614）把本任务作为候选；各候选权重相对980，抽中后仍须通过其触发条件。（权重40，平等主义/亲外×2，威权/排外×0.5。）条件：非AI默认国家，非机器/蜂巢/终结者/吞噬/净化，禁止奴役与清洗，不在战争中，没有进行中的同类任务；一个狂热亲外、对我方“庇护”或“轻视”的堕落帝国要求我方制止与我方为对手的、允许清洗且被我方视为灭绝性的国家。

A xenophile fallen empire asks us to stop another empire's purges: The five-year random pulse (on_five_year_random_pulse_country_fe_list, common/on_actions/00_on_actions.txt:595-614) lists this task among its candidates; weights are out of 980 and the event's own trigger must still pass. (weight 40; egalitarian/xenophile x2, authoritarian/xenophobe x0.5.) Conditions: a human default country that is not machine, hive, terminator, devouring or purifier, bans slavery and purging, is not at war and has no such task running; a fanatic-xenophile fallen empire patronizing or dismissive toward us names one of our rivals that allows purging and has a genocidal opinion of us.

### 剧情脉络 Story outline

fallen_empires_tasks.8：接受（a）则开始“任务：制止错误行为”事件链，并设定7200天（约20年）计时器；拒绝（b）则对方不悦。之后没有成功窗口——成功事件 fallen_empires_tasks.9 在游戏文件中被注释掉（L1135-1178）。链只有失败的几种终局：计时器到期且不在战争中的 fallen_empires_tasks.10（“失望”）；对象国不再清洗的 .11（“已不再需要”，平均10天）；任务承接国自己合法化清洗的 .13（愤怒）；以及参与国失效时静默终止的隐藏事件 .12。

fallen_empires_tasks.8: accepting (a) starts the "Task: Stop Atrocities" chain with a 7200-day (about 20 years) timer; refusing (b) displeases the empire. There is no success window - the success event fallen_empires_tasks.9 is commented out in the game files (L1135-1178). The chain has only failure endings: fallen_empires_tasks.10 (disappointed) when the timer runs out and we are not at war; .11 (no longer needed, mean 10 days) when the target stops purging; .13 (angry) when the task-taker legalises purging itself; and hidden .12 which silently ends it if a party becomes invalid.

### 分支与结局 Branches and outcomes

10 / 11 / 13 互斥（每个都清理任务旗标）。

10 / 11 / 13 are exclusive (each clears the task flags).

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/fallen_empire_tasks_events.txt:955-1390; common/on_actions/00_on_actions.txt:599
- 已核对入口、触发、选项与结果。
  Checked the entry, trigger, options and outcomes.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/fallen_empire_tasks_events.txt:1390-1845; common/on_actions/00_on_actions.txt:600
- 已核对入口、触发、选项与结果。
  Checked the entry, trigger, options and outcomes.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)
- 2026-12-09 并入「来自[FallenEmpireTaskOrigin.GetName]的通讯」（原 `event-fallen-empires-tasks-1`）。
  2026-12-09 merged in "Communication from [FallenEmpireTaskOrigin.GetName]" (formerly `event-fallen-empires-tasks-1`).
- 2026-12-09 并入「来自[FallenEmpireTaskOrigin.GetName]的通讯」（原 `event-fallen-empires-tasks-21`）。
  2026-12-09 merged in "Communication from [FallenEmpireTaskOrigin.GetName]" (formerly `event-fallen-empires-tasks-21`).
- 2026-12-09 并入「来自[FallenEmpireTaskOrigin.GetName]的通讯」（原 `event-fallen-empires-tasks-23`）。
  2026-12-09 merged in "Communication from [FallenEmpireTaskOrigin.GetName]" (formerly `event-fallen-empires-tasks-23`).
- 2026-12-09 并入「来自[FallenEmpireTaskOrigin.GetName]的通讯」（原 `event-fallen-empires-tasks-3`）。
  2026-12-09 merged in "Communication from [FallenEmpireTaskOrigin.GetName]" (formerly `event-fallen-empires-tasks-3`).
- 2026-12-10 并入「来自堕落帝国的任务：制止错误行为」（原 `event-fallen-empires-tasks-7`）。
  2026-12-10 merged in "Task: Stop Atrocities" (formerly `event-fallen-empires-tasks-7`).
