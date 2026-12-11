# 行星毁灭 / Planet Destruction

- 分类 Category：C8 银河轶事 / C8 Galactic miscellany

## 如何开始 How it starts

所有入口都是对一颗行星的巨像武器攻击（或一次圣地、吞噬世界事件）。玩家用巨像武器毁掉/改造一颗行星时，隐藏事件触发；若星球有所有者且不是自己，所有者的对手即玩家获得叙事窗口（每个国家只显示一次，国家旗标 fired_*）。 / Every way in is a Colossus weapon hitting a planet (or a holy-world or Terravore event). When the player's Colossus changes or destroys a planet, a hidden dispatcher fires; if the planet has an owner that is not the firing country, the firing player gets a narrative window, shown once per country (country flag fired_*).

按武器（窗口 / 文件行）/ By weapon (window / file line):

- 世界破碎者 World Cracker（common/on_actions/01_planet_destruction.txt:14-25）：冰冻星球为 planet_destruction.102“炸个球助兴” / Cracking Open a Cold One；其余非机械世界为 .101“星球被击碎” / World Cracked（fired_cracker）。
- 安乐天使 Global Pacifier（:36-45）：planet_destruction.210（fired_pacifier）；选项随帝国是否和平主义/平等主义而变，同时触发成就 achievement.3。
- 中子灭杀 Neutron Sweep（:56-58）：planet_destruction.301（fired_neutron）；正文随星球无人、有人、感染/荒芜三种而变。
- 天神裁决 Divine Enforcer（:73-75）：planet_destruction.401（fired_godray）。
- 纳米灾疫 Nanobot Diffuser（:90-93）：planet_destruction.501（fired_nanobots）；星球不能是栖息地或环世界。
- 天洪浩荡 Deluge Machine（:124-127）：planet_destruction.701“行星已被淹没”（fired_deluge）；圣地另走 607/615 一线（见“圣地”）。
- 毒流天降 Toxifier（:146-150）：planet_destruction.801（fired_toxifier）；星球不能是栖息地或环世界。
- 降智光束 Devolving Beam（:165-167）：planet_destruction.901（fired_devolving_beam）。
- 巨胃 Oversized Maw（on_destroy_planet_with_PLANET_KILLER_MAW，:182）：planet_destruction.1005“被吞噬”（见“观测终止”）。
- 行星熔炉 Planet Smelter（on_destroy_planet_with_PLANET_KILLER_SMELTER，:194-199）：隐藏事件 infernals.36（见“行星熔炉”）。
- 圣地 holy world（holy_planet 修正，或改成墓地世界 toxoids.50）：planet_destruction.600/605/607（见“圣地”）。
- 吞噬世界情境 Terravore consume（见“吞噬该星球”）。

The windows are one pool: each weapon has its own single window, and the rules in the outline apply to all of them.

## 剧情脉络 Story outline

- 共同规则：每个窗口只显示一次。若星球上有观测前哨，一天后另有 planet_destruction.1000 通知；若是机械意识（Contingency）的世界则触发 crisis.2040/2046（属危机故事）。  
  Shared rule: each window is shown once. If the planet had an observation outpost, planet_destruction.1000 follows one day later; Contingency machine worlds trigger crisis.2040/2046 (crisis stories).
- 所有武器窗口都是单窗口，只有“观测终止”与“圣地”“吞噬该星球”有后续选择。  
  Every weapon window is a single window; only the observation, holy-world and consume parts have follow-up choices.

### 对该星球的观测终止 / Observation of the Planet Ceases

- 如何开始：任何巨像武器毁灭一颗带观测前哨的行星后一天（planet_destruction.100/200/300/700/800/1005 的“拆除观测站”分支），前哨所有者收到 planet_destruction.1000。 / Starts one day after any Colossus weapon destroys or changes a planet with an observation outpost (the "dismantle observation post" branch of planet_destruction.100/200/300/700/800/1005); the outpost owner receives planet_destruction.1000.
- 正文随情形而变：自己毁掉了前哨所在的行星、行星被粉碎、被屏蔽、或被中子扫荡等；选项A拆除前哨；选项B仅限偏执/排外者在行星被粉碎时，拆除并每月获得团结。planet_destruction.1005（“被吞噬”）是巨像“巨胃”（Oversized Maw）吞噬行星的调度事件，同样触发此窗口。 / The text varies: you destroyed the world yourself, it was shattered, shielded or swept; option A dismantles the outpost; option B (homicidal/xenophobe empires, planet shattered) dismantles it and grants monthly unity. planet_destruction.1005 ("Eaten") is the dispatcher of the Oversized Maw weapon and triggers the same window.

### 行星熔炉 / Planet Smelter

- 如何开始：玩家用巨像的“行星熔炉”（Planet Smelter）毁掉一颗行星时（common/on_actions/01_planet_destruction.txt:194-199），隐藏事件 infernals.36 运行：若星球有观测前哨，一天后给前哨所有者 planet_destruction.1000；机械意识（Contingency）世界则触发 crisis.2040/2046。行星熔炉另外还触发“超空间捷径”彩蛋（planet_destruction.110）和圣地检查（planet_destruction.600）。 / The player's Planet Smelter Colossus destroys a planet (common/on_actions/01_planet_destruction.txt:194-199): hidden infernals.36 runs; with an observation outpost, planet_destruction.1000 is shown to the outpost owner one day later; Contingency machine worlds trigger crisis.2040/2046. It also triggers the Hyperspace Bypass easter egg (planet_destruction.110) and the holy-world check (planet_destruction.600).
- 窗口 planet_destruction.1000 与其他巨像共用，见上文“观测终止”。需要 Infernals DLC 的行星熔炉巨像。 / Window planet_destruction.1000 is shared with the other Colossus weapons (see "Observation" above). Needs the Infernals DLC Planet Smelter Colossus.

### 圣地 / Holy World

- 如何开始：毁坏、屏蔽或淹没一颗“圣地”（holy_planet 修正），或把圣地改成墓地世界（toxoids.50），而某个信仰圣地的堕落帝国（AI 性格 holy_planets，未觉醒）与施放者没有交战时，隐藏事件 planet_destruction.600/605/607（或 toxoids.50）选一个“被激怒的堕落帝国”，5天后给施放者 planet_destruction.610（淹没则 .615）。 / Fragging, shielding or flooding a holy world (holy_planet modifier), or terraforming one into a tomb world (toxoids.50), while a holy-world fallen empire (AI personality holy_planets, not awakened) is not at war with the perpetrator: hidden planet_destruction.600/605/607 (or toxoids.50) pick an outraged fallen empire and, 5 days later, show planet_destruction.610 (planet_destruction.615 for a flood) to the perpetrator.
- 窗口 610/615 按施放者的伦理/文明显示不同选项（灵性、唯物、军国……、集群、吞噬蜂群、终结者、净化者），选项本身无效果；其 after 块设置 holy_world_killed 并向该堕落帝国触发 fallen_empires_awakening.1，使其苏醒（fallen_empires_awakening.1 令所有玩家收到“睡狮的苏醒”fallen_empires_awakening.2，并在5天后由 planet_destruction.611 宣战，战争名为“…圣地之战”，战争目标为征服，events/fallen_empire_awakening_events.txt:138-144）。后续见“睡狮的苏醒”等堕落帝国觉醒故事。 / Windows 610/615 offer options by the perpetrator's ethic or civic (spiritualist, materialist, militarist ... gestalt, devouring swarm, terminator, purifier); the options themselves have no effect. Its after block sets holy_world_killed and fires fallen_empires_awakening.1 at that fallen empire, which awakens (every player gets fallen_empires_awakening.2 "Sleepers Awake" and 5 days later planet_destruction.611 declares the "... Holy World War" with a subjugation war goal, events/fallen_empire_awakening_events.txt:138-144). Continues in the fallen-empire awakening stories.

### 吞噬该星球 / Consume the Planet

- 如何开始：岩石蜂群（Terravore）帝国执行决定“吞噬世界”(decision_lithoid_swarm_consume_world)（`02_special_decisions.txt:1763`），对本国一颗行星开始情境。目标行星不再属于本国时情境中止。 / A Terravore lithoid empire executes the Consume World decision on one of its planets (`02_special_decisions.txt:1763`); the situation aborts if the planet leaves the empire.
- 1. **吞噬世界**：进度每月按 terravore_progress 增长，总需 1000，只有一个阶段；路线：**吞噬**（默认）/ **克制**（花费 1000 团结度并终止）。每月 colony.190 添加地块阻挡物并给予奖励。 / Progress grows to 1000; approach Devour (default) or Restraint (cost 1000 unity, aborts). Monthly colony.190 adds blockers and rewards.
- 2. **进度满 → colony.185 世界被吞噬**：行星被毁；若行星曾属于或联系着一个堕落帝国，5 天后 **planet_destruction.610**（被激怒的堕落帝国）→ 视条件触发 **fallen_empires_awakening.11 「某堕落帝国的终结」**（被同化）、**fallen_empires_awakening.2 「沉睡者觉醒」**，以及 **bio.3400 「团结」**。 / On completion colony.185 destroys the planet; 5 days later planet_destruction.610 (an outraged Fallen Empire) can lead to fallen_empires_awakening.11, fallen_empires_awakening.2 and bio.3400.
- 吞噬与克制互斥；610 之后的堕落帝国反应按条件分支。只对岩石蜂群起源。 / Devour and Restraint are exclusive; the Fallen Empire reaction depends on conditions. Terravore lithoid empires only.

## 分支与结局 Branches and outcomes

- 各武器窗口为单一结局；“观测终止”中选项A与B互斥。 / Each weapon window is a single outcome; in the observation window options A and B are exclusive.
- 圣地的610/615选项无效果，结果是觉醒；吞噬世界的吞噬与克制互斥。 / The holy-world options have no effect; the result is the awakening. Devour and Restraint are exclusive.

## 条件与文明差异 Conditions and variants

- 世界破碎者、中子灭杀、毒流天降需要巨像武器；狂热净化者与终结者机械有专属选项（获得团结）。 / World Cracker, Neutron Sweep and Toxifier need a Colossus weapon; Fanatic Purifiers and Terminator machines have their own option (unity).
- 其余武器无条件差异。 / The other weapons have no variants.

## 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/planet_destruction_events.txt:20-440（世界破碎者）; :522-784（安乐天使）; :784-1110（中子灭杀）; :1112-1377（天神裁决）; :1379-1633（纳米灾疫）; :1635-1873（圣地）; :1877-2215（天洪浩荡）; :2267-2578（毒流天降）; :2580-2965（降智光束）; :2967-3140（巨胃、观测终止）; :2967-3093（行星熔炉）; :49-57; common/on_actions/01_planet_destruction.txt（14-25、20、36-45、41、56-58、73-75、90-93、124-127、126、146-150、149、165-167、182、194-199、198）; events/infernals_1_events.txt:468-520; events/toxoids_events.txt:380-413; events/colony_events_1.txt:4598; events/fallen_empire_awakening_events.txt:138-144, 143; common/situations/02_strategic_situations.txt:833-900; common/decisions/02_special_decisions.txt:1763; events/colony_events_3.txt（colony.185 / colony.190）
- 已核对入口、触发、选项与结果，各武器窗口的 ID 与国家旗标。  
  Checked the entry, trigger, options and outcomes of each weapon window, its ID and country flag.
- 已核对 Checked：情境定义、决定、colony.185/190、610 及后续事件的触发。 / Situation, decision and the triggers of 185/190/610 and follow-ups.
- 不确定 Uncertain：610 之后的堕落帝国分支条件只按调用图读取。 / The Fallen Empire branches after 610 were read from the call graph.
- （以上为审阅者撰写的说明，不是游戏原文；原文见阅读页。）  
  (Commentary written by the reviewer, not game text; the original text is in the reader.)
- 2026-10-13 r3-inherit：事件继承修复（base = 其他事件）后复查：对照游戏文件核对了现在可见的继承标题、选项与分支，结构无需改动。  
  2026-10-13 r3-inherit: re-checked after the event-inheritance fix (base = other event): the inherited titles, options and branches now visible in the tree were compared with the game files; no structural change needed.
- 审阅改动 Changes：结构与草稿一致。 / Matches the draft.
- 2026-12-09 并入「该星球被屏蔽」（原 `event-planet-destruction-200`）。  
  2026-12-09 merged in "The Planet Shielded" (formerly `event-planet-destruction-200`).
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
- 2026-12-09 并入「对该星球的观测终止」（原 `event-planet-destruction-1005`）。  
  2026-12-09 merged in "Observation of the Planet Ceases" (formerly `event-planet-destruction-1005`).
- 2026-12-09 并入「对该星球的观测终止」（原 `event-infernals-36`）。  
  2026-12-09 merged in "Observation of the Planet Ceases" (formerly `event-infernals-36`).
- 2026-12-10 并入「圣地」（原 `event-planet-destruction-600`）。  
  2026-12-10 merged in "Holy World" (formerly `event-planet-destruction-600`).
- 2026-12-09 并入「吞噬该星球」（原 `situation-situation-terravore-consume-planet`）。  
  2026-12-09 merged in "Consume the Planet" (formerly `situation-situation-terravore-consume-planet`).
