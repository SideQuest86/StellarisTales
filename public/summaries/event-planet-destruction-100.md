# 行星毁灭 / Planet Destruction

- 分类 Category：C8 银河轶事 / C8 Galactic miscellany

## 如何开始 How it starts

玩家用巨像的“地爆天星”武器毁掉/改造一颗行星时（common/on_actions/01_planet_destruction.txt:14-25），隐藏事件触发；若星球有所有者且不是自己，所有者的对手即玩家获得叙事窗口 planet_destruction.101 / .102。冰冻星球触发 planet_destruction.102（“炸个球助兴”），其余非机械世界触发 .101（“星球被击碎”）。

When the player's Colossus fires "World Cracker (and the arkship planet reprocess / stellar ignition)" at a planet (common/on_actions/01_planet_destruction.txt:14-25) the hidden dispatcher fires; if the planet has an owner that is not the firing country, a narrative window planet_destruction.101 / .102 is shown to the firing player. Frozen planets show planet_destruction.102 ("Cracking Open a Cold One"), other non-machine worlds planet_destruction.101 ("World Cracked").

## 剧情脉络 Story outline

单窗口 planet_destruction.101 / .102，每个国家只显示一次（国家旗标 fired_cracker）。若星球上有观测前哨，一天后另有 planet_destruction.1000 通知；若是机械意识（Contingency）的世界则触发 crisis.2040/2046（属危机故事）。

A single window planet_destruction.101 / .102, shown once per country (country flag fired_cracker). If the planet had an observation outpost, planet_destruction.1000 follows one day later; Contingency machine worlds trigger crisis.2040/2046 (crisis stories).

## 条件与文明差异 Conditions and variants

需要巨像武器；狂热净化者与终结者机械有专属选项（获得团结）。

Needs a Colossus weapon; Fanatic Purifiers and Terminator machines have their own option (unity).

## [From.GetName]被屏蔽 / [From.GetName] Shielded

### 如何开始 How it starts

玩家用巨像的“安乐天使”武器毁掉/改造一颗行星时（common/on_actions/01_planet_destruction.txt:36-45），隐藏事件触发；若星球有所有者且不是自己，所有者的对手即玩家获得叙事窗口 planet_destruction.210。选项随帝国是否和平主义/平等主义而变，同时触发成就 achievement.3。

When the player's Colossus fires "Global Pacifier" at a planet (common/on_actions/01_planet_destruction.txt:36-45) the hidden dispatcher fires; if the planet has an owner that is not the firing country, a narrative window planet_destruction.210 is shown to the firing player. The option varies with pacifist or egalitarian ethics; achievement.3 is also triggered.

### 剧情脉络 Story outline

单窗口 planet_destruction.210，每个国家只显示一次（国家旗标 fired_pacifier）。若星球上有观测前哨，一天后另有 planet_destruction.1000 通知；若是机械意识（Contingency）的世界则触发 crisis.2040/2046（属危机故事）。

A single window planet_destruction.210, shown once per country (country flag fired_pacifier). If the planet had an observation outpost, planet_destruction.1000 follows one day later; Contingency machine worlds trigger crisis.2040/2046 (crisis stories).

### 条件与文明差异 Conditions and variants

无条件差异。

No variants.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/planet_destruction_events.txt:522-784; common/on_actions/01_planet_destruction.txt:36-45
- 已核对入口、触发、选项与结果。
  Checked the entry, trigger, options and outcomes.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 中子灭杀 / Neutron Swept

### 如何开始 How it starts

玩家用巨像的“中子灭杀”武器毁掉/改造一颗行星时（common/on_actions/01_planet_destruction.txt:56-58），隐藏事件触发；若星球有所有者且不是自己，所有者的对手即玩家获得叙事窗口 planet_destruction.301。正文随星球是否有人口、是否为荒芜/感染类而变（无人、有人、感染三种）。

When the player's Colossus fires "Neutron Sweep" at a planet (common/on_actions/01_planet_destruction.txt:56-58) the hidden dispatcher fires; if the planet has an owner that is not the firing country, a narrative window planet_destruction.301 is shown to the firing player. The text varies with the planet being unpopulated, populated or infested/barren.

### 剧情脉络 Story outline

单窗口 planet_destruction.301，每个国家只显示一次（国家旗标 fired_neutron）。若星球上有观测前哨，一天后另有 planet_destruction.1000 通知；若是机械意识（Contingency）的世界则触发 crisis.2040/2046（属危机故事）。

A single window planet_destruction.301, shown once per country (country flag fired_neutron). If the planet had an observation outpost, planet_destruction.1000 follows one day later; Contingency machine worlds trigger crisis.2040/2046 (crisis stories).

### 条件与文明差异 Conditions and variants

需要巨像武器；狂热净化者与终结者机械有专属选项（获得团结）。

Needs a Colossus weapon; Fanatic Purifiers and Terminator machines have their own option (unity).

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/planet_destruction_events.txt:784-1110; common/on_actions/01_planet_destruction.txt:56-58
- 已核对入口、触发、选项与结果。
  Checked the entry, trigger, options and outcomes.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 强制改信 / Faith Enforced

### 如何开始 How it starts

玩家用巨像的“天神裁决”武器毁掉/改造一颗行星时（common/on_actions/01_planet_destruction.txt:73-75），隐藏事件触发；若星球有所有者且不是自己，所有者的对手即玩家获得叙事窗口 planet_destruction.401。

When the player's Colossus fires "Divine Enforcer" at a planet (common/on_actions/01_planet_destruction.txt:73-75) the hidden dispatcher fires; if the planet has an owner that is not the firing country, a narrative window planet_destruction.401 is shown to the firing player. 

### 剧情脉络 Story outline

单窗口 planet_destruction.401，每个国家只显示一次（国家旗标 fired_godray）。若星球上有观测前哨，一天后另有 planet_destruction.1000 通知；若是机械意识（Contingency）的世界则触发 crisis.2040/2046（属危机故事）。

A single window planet_destruction.401, shown once per country (country flag fired_godray). If the planet had an observation outpost, planet_destruction.1000 follows one day later; Contingency machine worlds trigger crisis.2040/2046 (crisis stories).

### 条件与文明差异 Conditions and variants

无条件差异。

No variants.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/planet_destruction_events.txt:1112-1377; common/on_actions/01_planet_destruction.txt:73-75
- 已核对入口、触发、选项与结果。
  Checked the entry, trigger, options and outcomes.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 纳米灾疫散播 / Nanobots Dispersed

### 如何开始 How it starts

玩家用巨像的“纳米灾疫”武器毁掉/改造一颗行星时（common/on_actions/01_planet_destruction.txt:90-93），隐藏事件触发；若星球有所有者且不是自己，所有者的对手即玩家获得叙事窗口 planet_destruction.501。星球不能是栖息地或环世界。

When the player's Colossus fires "Nanobot Diffuser" at a planet (common/on_actions/01_planet_destruction.txt:90-93) the hidden dispatcher fires; if the planet has an owner that is not the firing country, a narrative window planet_destruction.501 is shown to the firing player. The planet may not be a habitat or ringworld.

### 剧情脉络 Story outline

单窗口 planet_destruction.501，每个国家只显示一次（国家旗标 fired_nanobots）。若星球上有观测前哨，一天后另有 planet_destruction.1000 通知；若是机械意识（Contingency）的世界则触发 crisis.2040/2046（属危机故事）。

A single window planet_destruction.501, shown once per country (country flag fired_nanobots). If the planet had an observation outpost, planet_destruction.1000 follows one day later; Contingency machine worlds trigger crisis.2040/2046 (crisis stories).

### 条件与文明差异 Conditions and variants

无条件差异。

No variants.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/planet_destruction_events.txt:1379-1633; common/on_actions/01_planet_destruction.txt:90-93
- 已核对入口、触发、选项与结果。
  Checked the entry, trigger, options and outcomes.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 行星已被淹没 / Planet Drenched

### 如何开始 How it starts

玩家用巨像的“天洪浩荡”武器毁掉/改造一颗行星时（common/on_actions/01_planet_destruction.txt:124-127），隐藏事件触发；若星球有所有者且不是自己，所有者的对手即玩家获得叙事窗口 planet_destruction.701。圣地另走 planet_destruction.607/615 一线。

When the player's Colossus fires "Deluge Machine" at a planet (common/on_actions/01_planet_destruction.txt:124-127) the hidden dispatcher fires; if the planet has an owner that is not the firing country, a narrative window planet_destruction.701 is shown to the firing player. Holy worlds take the planet_destruction.607/615 route instead (see the holy-world story).

### 剧情脉络 Story outline

单窗口 planet_destruction.701，每个国家只显示一次（国家旗标 fired_deluge）。若星球上有观测前哨，一天后另有 planet_destruction.1000 通知；若是机械意识（Contingency）的世界则触发 crisis.2040/2046（属危机故事）。

A single window planet_destruction.701, shown once per country (country flag fired_deluge). If the planet had an observation outpost, planet_destruction.1000 follows one day later; Contingency machine worlds trigger crisis.2040/2046 (crisis stories).

### 条件与文明差异 Conditions and variants

无条件差异。

No variants.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/planet_destruction_events.txt:1877-2215; common/on_actions/01_planet_destruction.txt:124-127
- 已核对入口、触发、选项与结果。
  Checked the entry, trigger, options and outcomes.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 行星被毒化 / Planet Toxified

### 如何开始 How it starts

玩家用巨像的“毒流天降”武器毁掉/改造一颗行星时（common/on_actions/01_planet_destruction.txt:146-150），隐藏事件触发；若星球有所有者且不是自己，所有者的对手即玩家获得叙事窗口 planet_destruction.801。星球不能是栖息地或环世界。

When the player's Colossus fires "Toxifier" at a planet (common/on_actions/01_planet_destruction.txt:146-150) the hidden dispatcher fires; if the planet has an owner that is not the firing country, a narrative window planet_destruction.801 is shown to the firing player. The planet may not be a habitat or ringworld.

### 剧情脉络 Story outline

单窗口 planet_destruction.801，每个国家只显示一次（国家旗标 fired_toxifier）。若星球上有观测前哨，一天后另有 planet_destruction.1000 通知；若是机械意识（Contingency）的世界则触发 crisis.2040/2046（属危机故事）。

A single window planet_destruction.801, shown once per country (country flag fired_toxifier). If the planet had an observation outpost, planet_destruction.1000 follows one day later; Contingency machine worlds trigger crisis.2040/2046 (crisis stories).

### 条件与文明差异 Conditions and variants

需要巨像武器；狂热净化者与终结者机械有专属选项（获得团结）。

Needs a Colossus weapon; Fanatic Purifiers and Terminator machines have their own option (unity).

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/planet_destruction_events.txt:2267-2578; common/on_actions/01_planet_destruction.txt:146-150
- 已核对入口、触发、选项与结果。
  Checked the entry, trigger, options and outcomes.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 行星被退化 / Planet Devolved

### 如何开始 How it starts

玩家用巨像的“降智光束”武器毁掉/改造一颗行星时（common/on_actions/01_planet_destruction.txt:165-167），隐藏事件触发；若星球有所有者且不是自己，所有者的对手即玩家获得叙事窗口 planet_destruction.901。

When the player's Colossus fires "Devolving Beam" at a planet (common/on_actions/01_planet_destruction.txt:165-167) the hidden dispatcher fires; if the planet has an owner that is not the firing country, a narrative window planet_destruction.901 is shown to the firing player. 

### 剧情脉络 Story outline

单窗口 planet_destruction.901，每个国家只显示一次（国家旗标 fired_devolving_beam）。若星球上有观测前哨，一天后另有 planet_destruction.1000 通知；若是机械意识（Contingency）的世界则触发 crisis.2040/2046（属危机故事）。

A single window planet_destruction.901, shown once per country (country flag fired_devolving_beam). If the planet had an observation outpost, planet_destruction.1000 follows one day later; Contingency machine worlds trigger crisis.2040/2046 (crisis stories).

### 条件与文明差异 Conditions and variants

无条件差异。

No variants.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/planet_destruction_events.txt:2580-2965; common/on_actions/01_planet_destruction.txt:165-167
- 已核对入口、触发、选项与结果。
  Checked the entry, trigger, options and outcomes.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 对[From.GetName]的观测终止 / Observation of [From.GetName] Ceases

### 如何开始 How it starts

任何巨像武器毁灭一颗带观测前哨的行星后一天（planet_destruction.100/200/300/700/800/1005 的“拆除观测站”分支），前哨所有者收到 planet_destruction.1000。

One day after any Colossus weapon destroys or changes a planet with an observation outpost (the "dismantle observation post" branch of planet_destruction.100/200/300/700/800/1005) the outpost owner receives planet_destruction.1000.

### 剧情脉络 Story outline

正文随情形而变：自己毁掉了前哨所在的行星、行星被粉碎、被屏蔽、或被中子扫荡等；选项A拆除前哨；选项B仅限偏执/排外者在行星被粉碎时，拆除并每月获得团结。planet_destruction.1005（“被吞噬”）是巨像“巨胃”（Oversized Maw）吞噬行星的调度事件，同样触发此窗口。

The text varies: you destroyed the world yourself, it was shattered, shielded or swept; option A dismantles the outpost; option B (homicidal/xenophobe empires, planet shattered) dismantles it and grants monthly unity. planet_destruction.1005 ("Eaten") is the dispatcher of the Oversized Maw weapon and triggers the same window.

### 条件与文明差异 Conditions and variants

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/planet_destruction_events.txt:2967-3140; common/on_actions/01_planet_destruction.txt:182 on_destroy_planet_with_PLANET_KILLER_MAW; events/planet_destruction_events.txt:49-57
- 已核对入口、触发、选项与结果。
  Checked the entry, trigger, options and outcomes.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 对[From.GetName]的观测终止 / Observation of [From.GetName] Ceases

### 如何开始 How it starts

玩家用巨像的“行星熔炉”（Planet Smelter）毁掉一颗行星时（common/on_actions/01_planet_destruction.txt:194-199），隐藏事件 infernals.36 运行：若星球有观测前哨，一天后给前哨所有者 planet_destruction.1000；机械意识（Contingency）世界则触发 crisis.2040/2046。行星熔炉另外还触发“超空间捷径”彩蛋（planet_destruction.110）和圣地检查（planet_destruction.600）。

When the player's Colossus fires the Planet Smelter at a planet (common/on_actions/01_planet_destruction.txt:194-199) hidden infernals.36 runs: with an observation outpost on the planet planet_destruction.1000 is shown to the outpost owner one day later; Contingency machine worlds trigger crisis.2040/2046. The Planet Smelter also triggers the Hyperspace Bypass easter egg (planet_destruction.110) and the holy-world check (planet_destruction.600).

### 剧情脉络 Story outline

窗口 planet_destruction.1000 与其他巨像共用，见“观测终止”故事（event-planet-destruction-1005）。

The window planet_destruction.1000 is shared with the other Colossus weapons; see the "Observation Ceases" story (event-planet-destruction-1005).

### 条件与文明差异 Conditions and variants

需要 Infernals DLC 的行星熔炉巨像。

Needs the Infernals DLC Planet Smelter Colossus.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/infernals_1_events.txt:468-520; common/on_actions/01_planet_destruction.txt:194-199 on_destroy_planet_with_PLANET_KILLER_SMELTER; events/planet_destruction_events.txt:2967-3093
- 已核对入口、触发、选项与结果。
  Checked the entry, trigger, options and outcomes.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)

## 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/planet_destruction_events.txt:20-440; common/on_actions/01_planet_destruction.txt:14-25
- 已核对入口、触发、选项与结果。
  Checked the entry, trigger, options and outcomes.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）
  (Commentary written by the reviewer, not game text; the original text is in the reader.)
- 2026-12-09 并入「[From.GetName]被屏蔽」（原 `event-planet-destruction-200`）。
  2026-12-09 merged in "[From.GetName] Shielded" (formerly `event-planet-destruction-200`).
- 2026-12-09 并入「中子灭杀」（原 `event-planet-destruction-300`）。
  2026-12-09 merged in "Neutron Swept" (formerly `event-planet-destruction-300`).
- 2026-12-09 并入「强制改信」（原 `event-planet-destruction-400`）。
  2026-12-09 merged in "Faith Enforced" (formerly `event-planet-destruction-400`).
- 2026-12-09 并入「纳米灾疫散播」（原 `event-planet-destruction-500`）。
  2026-12-09 merged in "Nanobots Dispersed" (formerly `event-planet-destruction-500`).
- 2026-12-09 并入「行星已被淹没」（原 `event-planet-destruction-700`）。
  2026-12-09 merged in "Planet Drenched" (formerly `event-planet-destruction-700`).
- 2026-12-09 并入「行星被毒化」（原 `event-planet-destruction-800`）。
  2026-12-09 merged in "Planet Toxified" (formerly `event-planet-destruction-800`).
- 2026-12-09 并入「行星被退化」（原 `event-planet-destruction-900`）。
  2026-12-09 merged in "Planet Devolved" (formerly `event-planet-destruction-900`).
- 2026-12-09 并入「对[From.GetName]的观测终止」（原 `event-planet-destruction-1005`）。
  2026-12-09 merged in "Observation of [From.GetName] Ceases" (formerly `event-planet-destruction-1005`).
- 2026-12-09 并入「对[From.GetName]的观测终止」（原 `event-infernals-36`）。
  2026-12-09 merged in "Observation of [From.GetName] Ceases" (formerly `event-infernals-36`).
