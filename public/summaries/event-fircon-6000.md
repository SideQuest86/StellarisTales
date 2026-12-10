# 与前超光速文明的往来 / Dealings with Pre-FTL Civilizations

- 分类 Category：文明纪事 Society (C7)

## 如何开始 How it starts

- 每五年的国家检查运行 action.620：拥有“首次接触”DLC、且与某个前超光速文明有生效协议的普通帝国，会在 0–360 天后抽取“前超光速外交事件池”（无事 200，本事件 10，条件不满足的事件被跳过）。
  The five-year country pulse runs action.620: a regular empire with the First Contact DLC and an active agreement with a pre-FTL civilization draws from the pre-FTL diplomacy pool 0-360 days later (nothing 200, this event 10; events whose conditions fail are skipped).
- 条件：境内有被观测的前超光速文明，且它不是地底文明、没有“地平说”国民理念、也不是本国“挣脱桎梏”的母族；全银河只发生一次。
  Conditions: an observed pre-FTL civilization within our borders that is not subterranean, lacks the Flat World Theory civic and is not our Broken Shackles parent; once per galaxy.
- 发生后设置“近期前超光速外交事件”冷却，其他此类事件暂不出现。
  Afterwards a "recent pre-FTL diplomatic event" cooldown blocks the other events of this pool for a while.

## 剧情脉络 Story outline

- 6000「那里有生命存在吗？」：他们拒绝相信外星生命，认为我们是从空心星球内部钻出来的地底居民。
  6000 "Is There Life In There?": they refuse to believe in aliens and think we are dwellers from inside their hollow planet.
- 三种尝试（15–30 天后）：带怀疑论者上太空 → 6005（他们认为天空是镜子穹顶）；展示计算 → 6015（他们转而认为世界是平的）；承认是地底入侵者 → 6020（他们感谢我们的坦诚）。三者都在 30–60 天后进入 6025「地底入侵防御部队」。
  Three attempts (15-30 days later): take skeptics to space → 6005 (they think the sky is a mirrored dome); show the calculations → 6015 (now they think the world is flat); admit we are subterranean invaders → 6020 (they thank us for our honesty). All lead 30-60 days later to 6025 "Subterranean Invasion Defense Force".
- 6025：配合演出，派运输舰执行 80 天项目（期限 1080 天）支援防御；或“荒唐”→ 360–1080 天后随机结果。项目完成（或超时失败）同样随机：20% 6030「突然袭击！」、30% 6032「突然爆发！」、50% 6033「异常气候」（不选项目时为 35/35/30）。
  6025: play along and send a transport on an 80-day project (1080-day limit) to support their defenses; or "this is ludicrous" → a random result 360-1080 days later. Finishing (or failing) the project rolls the same way: 20% 6030 "Sudden Attack!", 30% 6032 "Sudden Eruption!", 50% 6033 "Anticlimactic" (35/35/30 without the project).

## 分支与结局 Branches and outcomes

- 6032 与 6033 在 15 天后接 6035「观点的变动」：他们道歉，但仍对宇宙学一知半解（认为我们来自海洋、恒星中心等）。
  6032 and 6033 lead 15 days later to 6035 "A Change Of Perspective": they apologize, still misunderstanding cosmology (we come from the ocean, the center of their star, ...).
- 6030：真有地底文明涌出，发动全面入侵（生成地底国家与 3 支军队）。若守军获胜（on_colony_defenders_win → 隐藏 6034）→ 6038「滚回地下！」→ 15 天后 6035；若守军失败（on_colony_defenders_lose → 隐藏 6036）→ 6037「曾为天人，今为尘土」：原文明被消灭，星球上生成新的地底前超光速文明并已知晓我们。
  6030: a real subterranean civilization pours out and invades (a subterranean nation with 3 armies). If the defenders win (on_colony_defenders_win → hidden 6034) → 6038 "Go Back Underground!" → 15 days later 6035; if they lose (on_colony_defenders_lose → hidden 6036) → 6037 "As Above, So Below": the old civilization is annihilated and a new subterranean pre-FTL civilization, aware of us, takes the planet.
- 三种随机结果互斥；入侵战争的胜负互斥。
  The three random results are exclusive; the invasion war has exclusive win/lose outcomes.

## 条件与文明差异 Conditions and variants

- 6032 若我们派过防御部队（项目完成）则正文改为“多数人员被安全撤离”。6000 有两种正文。
  6032 uses a "most were evacuated" text if our defense force was sent (project completed). 6000 has two text versions.

## 填充[Root.GetSpeciesNamePlural]玩具 / Stuffed [Root.GetSpeciesNamePlural]

### 如何开始 How it starts

- 每五年的国家检查运行 action.620：拥有“首次接触”DLC、且与某个前超光速文明有生效协议的普通帝国，会在 0–360 天后抽取“前超光速外交事件池”（无事 200，本事件 10，条件不满足的事件被跳过）。
  The five-year country pulse runs action.620: a regular empire with the First Contact DLC and an active agreement with a pre-FTL civilization draws from the pre-FTL diplomacy pool 0-360 days later (nothing 200, this event 10; events whose conditions fail are skipped).
- 条件：拥有观测哨站，境内有已完全知晓我们的被观测前超光速文明（非蜂巢、非本国“挣脱桎梏”母族）；15 年内不重复。
  Conditions: we have an observation post and an observed pre-FTL within our borders that is fully aware of us (not a hive, not our Broken Shackles parent); not again for 15 years.
- 发生后设置“近期前超光速外交事件”冷却，其他此类事件暂不出现。
  Afterwards a "recent pre-FTL diplomatic event" cooldown blocks the other events of this pool for a while.

### 剧情脉络 Story outline

- 7500「填充（我方物种）玩具」：他们觉得我们“可爱”，市面上满是夸张的我方毛绒玩具。
  7500 "Stuffed (our species)": they find us "cute"; exaggerated plush toys of us are everywhere.
- 选项依我方特质与思潮出现：当然可爱（无“丑陋”特质）；（排外）我们不可爱；（丑陋/恐怖谷特质）结结巴巴的否认；（不重视他者）浪费时间；（非巨企且重视他者）能给我们一个吗？；（巨企）收取肖像权费。单页事件。
  Options by our traits and ethics: "of course we are" (not repugnant); (xenophobe) "we are not cute"; (repugnant / uncanny robots) a flustered denial; (does not value others) "a waste of time"; (non-megacorp valuing others) "could we have one?"; (megacorp) "royalties on our likeness". A single window.

### 分支与结局 Branches and outcomes

- 这是可重复抽取的随机外交插曲之一（各事件本身每个帝国通常一次），与同池其他事件没有固定顺序。
  One of the random diplomacy interludes of this pool (each usually once per empire), with no fixed order relative to the others.

### 条件与文明差异 Conditions and variants

- 无额外的文明差异分支。
  No further empire-specific variants.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：`events/first_contact_dlc_events.txt:8176-8308`；`common/on_actions/00_on_actions.txt:468, 538-560`（on_five_year_random_pulse_pre_ftl）；`events/on_action_events_2.txt:3146-3179`（action.620/621）
- 已核对：触发与六个选项的条件。
  Checked: trigger and the conditions of all six options.

## 万象归一 / All is One

### 如何开始 How it starts

- 每五年的国家检查运行 action.620：拥有“首次接触”DLC、且与某个前超光速文明有生效协议的普通帝国，会在 0–360 天后抽取“前超光速外交事件池”（无事 200，本事件 10，条件不满足的事件被跳过）。
  The five-year country pulse runs action.620: a regular empire with the First Contact DLC and an active agreement with a pre-FTL civilization draws from the pre-FTL diplomacy pool 0-360 days later (nothing 200, this event 10; events whose conditions fail are skipped).
- 条件：我们是格式塔帝国，拥有观测哨站；境内有完全知晓我们、且正接受我们公开科技启蒙的非蜂巢前超光速文明；15 年内不重复。
  Conditions: we are a gestalt with an observation post; a non-hive pre-FTL within our borders is fully aware of us and under our open technological enlightenment; not again for 15 years.
- 发生后设置“近期前超光速外交事件”冷却，其他此类事件暂不出现。
  Afterwards a "recent pre-FTL diplomatic event" cooldown blocks the other events of this pool for a while.

### 剧情脉络 Story outline

- 7505「万象归一」：他们以我们为唯一参照，认为宇宙中所有生命都像我们一样相互连接。
  7505 "All is One": with only us as reference, they believe all life is connected, like us.
- “是的，我们即一切”（蜂巢措辞）：他们进入下一科技时代但暂时不信任我们；“说我们自己也不确定”：他们以后的时代进步快 25%，但暂时不信任我们；“纠正他们的误解”。单页事件。
  "Yes, we are all" (hive wording): they advance to their next age but distrust us for a time; "tell them we aren't sure ourselves": their future ages progress 25% faster, but they distrust us for a time; "correct their misunderstanding". A single window.

### 分支与结局 Branches and outcomes

- 这是可重复抽取的随机外交插曲之一（各事件本身每个帝国通常一次），与同池其他事件没有固定顺序。
  One of the random diplomacy interludes of this pool (each usually once per empire), with no fixed order relative to the others.

### 条件与文明差异 Conditions and variants

- 无额外的文明差异分支。
  No further empire-specific variants.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：`events/first_contact_dlc_events.txt:8311-8466`；`common/on_actions/00_on_actions.txt:468, 538-560`（on_five_year_random_pulse_pre_ftl）；`events/on_action_events_2.txt:3146-3179`（action.620/621）
- 已核对：触发与选项效果提示。
  Checked: trigger and option effect tooltips.

## 教蜂巢去制造 / Teach a Hive How to Craft

### 如何开始 How it starts

- 每五年的国家检查运行 action.620：拥有“首次接触”DLC、且与某个前超光速文明有生效协议的普通帝国，会在 0–360 天后抽取“前超光速外交事件池”（无事 200，本事件 10，条件不满足的事件被跳过）。
  The five-year country pulse runs action.620: a regular empire with the First Contact DLC and an active agreement with a pre-FTL civilization draws from the pre-FTL diplomacy pool 0-360 days later (nothing 200, this event 10; events whose conditions fail are skipped).
- 条件：我们是格式塔帝国，拥有观测哨站；境内有完全知晓我们、正接受我们公开科技启蒙的格式塔前超光速文明；15 年内不重复。
  Conditions: we are a gestalt with an observation post; a gestalt pre-FTL within our borders is fully aware of us and under our open technological enlightenment; not again for 15 years.
- 发生后设置“近期前超光速外交事件”冷却，其他此类事件暂不出现。
  Afterwards a "recent pre-FTL diplomatic event" cooldown blocks the other events of this pool for a while.

### 剧情脉络 Story outline

- 7510「教蜂巢去制造」：教会他们基础化学后，他们立刻用它来打仗。
  7510 "Teach a Hive How to Craft": after learning basic chemistry they immediately wage war with it.
- “阻止这一切！”：他们暂时不信任我们，星球上 200 人口死亡；（不重视他者）“进步的本质”：他们进入下一科技时代，500 人口死亡。单页事件。
  "Stop this!": they distrust us for a time and 200 pops die; (does not value others) "the nature of progress": they advance to their next age and 500 pops die. A single window.

### 分支与结局 Branches and outcomes

- 这是可重复抽取的随机外交插曲之一（各事件本身每个帝国通常一次），与同池其他事件没有固定顺序。
  One of the random diplomacy interludes of this pool (each usually once per empire), with no fixed order relative to the others.

### 条件与文明差异 Conditions and variants

- 正文按我们是否为格式塔分两种（实际触发要求格式塔）。
  Two texts by whether we are a gestalt (the trigger requires gestalt).

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：`events/first_contact_dlc_events.txt:8469-8598`；`common/on_actions/00_on_actions.txt:468, 538-560`（on_five_year_random_pulse_pre_ftl）；`events/on_action_events_2.txt:3146-3179`（action.620/621）
- 已核对：触发与选项效果提示。
  Checked: trigger and option effect tooltips.

## 仇外心理 / Xenophiliacs

### 如何开始 How it starts

- 每五年的国家检查运行 action.620：拥有“首次接触”DLC、且与某个前超光速文明有生效协议的普通帝国，会在 0–360 天后抽取“前超光速外交事件池”（无事 200，本事件 10，条件不满足的事件被跳过）。
  The five-year country pulse runs action.620: a regular empire with the First Contact DLC and an active agreement with a pre-FTL civilization draws from the pre-FTL diplomacy pool 0-360 days later (nothing 200, this event 10; events whose conditions fail are skipped).
- 条件：我们不是格式塔，拥有观测哨站；境内有完全知晓我们的非蜂巢前超光速文明（非“挣脱桎梏”母族）；每个帝国一次。
  Conditions: we are not a gestalt and have an observation post; a non-hive pre-FTL within our borders is fully aware of us (not our Broken Shackles parent); once per empire.
- 发生后设置“近期前超光速外交事件”冷却，其他此类事件暂不出现。
  Afterwards a "recent pre-FTL diplomatic event" cooldown blocks the other events of this pool for a while.

### 剧情脉络 Story outline

- 8000「仇外心理」（英文标题为 Xenophiliacs）：他们的年轻人迷上了我们的一切，形成新的亚文化。
  8000 "Xenophiliacs" (the Chinese title reads "xenophobia"): their youth become obsessed with all things ours.
- “有趣”→ 360–420 天后 8001「扮装文化」：约 30% 他们的人口与 10% 我方人口转向亲外；（非亲外非排外，需 100 影响力）“我们的文化属于我们自己”→ 360–420 天后 50% 8002「重返归根之地」（各约 10% 转向排外）/ 50% 8003「再无粉丝」（他们约 30%、我们约 10% 转向排外）。
  "Interesting" → 360-420 days later 8001 "Costume Culture": about 30% of their pops and 10% of ours turn xenophile; (neither xenophile nor xenophobe, 100 influence) "our culture is our own" → 360-420 days later 50% 8002 "Roots Reclaimed" (about 10% each turn xenophobe) / 50% 8003 "Fans No More" (about 30% of theirs and 10% of ours turn xenophobe).

### 分支与结局 Branches and outcomes

- 8002 与 8003 为互斥随机结果（50/50）。
  8002 and 8003 are exclusive random results (50/50).
- 这是可重复抽取的随机外交插曲之一（各事件本身每个帝国通常一次），与同池其他事件没有固定顺序。
  One of the random diplomacy interludes of this pool (each usually once per empire), with no fixed order relative to the others.

### 条件与文明差异 Conditions and variants

- 8001 的确认选项按我们是否亲外分两份（措辞相同）。
  8001's option has two copies by whether we are xenophile (same wording).
- （评注）本事件中英文标题含义相反：英文 Xenophiliacs，中文“仇外心理”。
  (Commentary) The English title "Xenophiliacs" and the Chinese title "仇外心理" (xenophobia) disagree.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：`events/first_contact_dlc_events.txt:8604-8981`；`common/on_actions/00_on_actions.txt:468, 538-560`（on_five_year_random_pulse_pre_ftl）；`events/on_action_events_2.txt:3146-3179`（action.620/621）
- 已核对：触发、选项条件、50/50 权重与延迟。
  Checked: trigger, option conditions, 50/50 weights and delays.

## 建立自由港 / Freeport Established

### 如何开始 How it starts

- 每五年的国家检查运行 action.620：拥有“首次接触”DLC、且与某个前超光速文明有生效协议的普通帝国，会在 0–360 天后抽取“前超光速外交事件池”（无事 200，本事件 10，条件不满足的事件被跳过）。
  The five-year country pulse runs action.620: a regular empire with the First Contact DLC and an active agreement with a pre-FTL civilization draws from the pre-FTL diplomacy pool 0-360 days later (nothing 200, this event 10; events whose conditions fail are skipped).
- 条件：与某前超光速文明有贸易协议；每个帝国一次。
  Conditions: a trade agreement with a pre-FTL civilization; once per empire.
- 发生后设置“近期前超光速外交事件”冷却，其他此类事件暂不出现。
  Afterwards a "recent pre-FTL diplomatic event" cooldown blocks the other events of this pool for a while.

### 剧情脉络 Story outline

- 8025「建立自由港」：按贸易协议设立的自由港带来暴利，但走私者和帮派随之而来。
  8025 "Freeport Established": the freeport set up under the trade deal brings huge profits, and smugglers and gangs.
- 选项：要求开设更多自由港（需 50 影响力）；“我们没做错什么”；打击走私（需 1000 凝聚力）。单页事件。
  Options: ask for more freeports (needs 50 influence); "we're not doing anything wrong"; crack down on smugglers (needs 1000 unity). A single window.

### 分支与结局 Branches and outcomes

- 这是可重复抽取的随机外交插曲之一（各事件本身每个帝国通常一次），与同池其他事件没有固定顺序。
  One of the random diplomacy interludes of this pool (each usually once per empire), with no fixed order relative to the others.

### 条件与文明差异 Conditions and variants

- 无额外的文明差异分支。
  No further empire-specific variants.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：`events/first_contact_dlc_events.txt:8969-9031`；`common/on_actions/00_on_actions.txt:468, 538-560`（on_five_year_random_pulse_pre_ftl）；`events/on_action_events_2.txt:3146-3179`（action.620/621）
- 已核对：触发与选项花费条件。
  Checked: trigger and option cost conditions.

## 甜牙 / Sweet Tooth

### 如何开始 How it starts

- 每五年的国家检查运行 action.620：拥有“首次接触”DLC、且与某个前超光速文明有生效协议的普通帝国，会在 0–360 天后抽取“前超光速外交事件池”（无事 200，本事件 10，条件不满足的事件被跳过）。
  The five-year country pulse runs action.620: a regular empire with the First Contact DLC and an active agreement with a pre-FTL civilization draws from the pre-FTL diplomacy pool 0-360 days later (nothing 200, this event 10; events whose conditions fail are skipped).
- 条件：与非“挣脱桎梏”母族的前超光速文明有贸易协议；每个帝国一次。
  Conditions: a trade agreement with a pre-FTL civilization that is not our Broken Shackles parent; once per empire.
- 发生后设置“近期前超光速外交事件”冷却，其他此类事件暂不出现。
  Afterwards a "recent pre-FTL diplomatic event" cooldown blocks the other events of this pool for a while.

### 剧情脉络 Story outline

- 8030「甜牙」：我们出口的普通甜味剂对他们是极易成瘾的精神药物。
  8030 "Sweet Tooth": an ordinary sweetener we export is a dangerously addictive drug for them.
- 选项：禁止贸易并封锁；提供医疗援助；“生意就是生意”（数名当地人会死亡）。单页事件。
  Options: forbid the trade and blockade; provide medical assistance; "business is business" (several natives die). A single window.

### 分支与结局 Branches and outcomes

- 这是可重复抽取的随机外交插曲之一（各事件本身每个帝国通常一次），与同池其他事件没有固定顺序。
  One of the random diplomacy interludes of this pool (each usually once per empire), with no fixed order relative to the others.

### 条件与文明差异 Conditions and variants

- 岩石生命时商品改为矿物香料，正文不同。
  For lithoids the commodity is a mineral spice, with a different text.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：`events/first_contact_dlc_events.txt:9034-9125`；`common/on_actions/00_on_actions.txt:468, 538-560`（on_five_year_random_pulse_pre_ftl）；`events/on_action_events_2.txt:3146-3179`（action.620/621）
- 已核对：触发与正文条件。
  Checked: trigger and text conditions.

## 抢地运动 / Land Grabs

### 如何开始 How it starts

- 每五年的国家检查运行 action.620：拥有“首次接触”DLC、且与某个前超光速文明有生效协议的普通帝国，会在 0–360 天后抽取“前超光速外交事件池”（无事 200，本事件 10，条件不满足的事件被跳过）。
  The five-year country pulse runs action.620: a regular empire with the First Contact DLC and an active agreement with a pre-FTL civilization draws from the pre-FTL diplomacy pool 0-360 days later (nothing 200, this event 10; events whose conditions fail are skipped).
- 条件：与某前超光速文明有贸易协议；每个帝国一次。
  Conditions: a trade agreement with a pre-FTL civilization; once per empire.
- 发生后设置“近期前超光速外交事件”冷却，其他此类事件暂不出现。
  Afterwards a "recent pre-FTL diplomatic event" cooldown blocks the other events of this pool for a while.

### 剧情脉络 Story outline

- 8035「抢地运动」：我方商人钻法律空子，大量收购当地土地。
  8035 "Land Grabs": our merchants skirt the law to buy up vast amounts of their land.
- 选项：撤销交易并罚款（需 100 影响力）；“与我们无关”；“发财的机会……”（需 1500 能量）。单页事件。
  Options: revoke the sales and fine the culprits (needs 100 influence); "none of our business"; "an enriching opportunity..." (needs 1500 energy). A single window.

### 分支与结局 Branches and outcomes

- 这是可重复抽取的随机外交插曲之一（各事件本身每个帝国通常一次），与同池其他事件没有固定顺序。
  One of the random diplomacy interludes of this pool (each usually once per empire), with no fixed order relative to the others.

### 条件与文明差异 Conditions and variants

- 无额外的文明差异分支。
  No further empire-specific variants.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：`events/first_contact_dlc_events.txt:9128-9184`；`common/on_actions/00_on_actions.txt:468, 538-560`（on_five_year_random_pulse_pre_ftl）；`events/on_action_events_2.txt:3146-3179`（action.620/621）
- 已核对：触发与选项花费条件。
  Checked: trigger and option cost conditions.

## 成果颇丰的合作 / Fruitful Cooperation

### 如何开始 How it starts

- 每五年的国家检查运行 action.620：拥有“首次接触”DLC、且与某个前超光速文明有生效协议的普通帝国，会在 0–360 天后抽取“前超光速外交事件池”（无事 200，本事件 10，条件不满足的事件被跳过）。
  The five-year country pulse runs action.620: a regular empire with the First Contact DLC and an active agreement with a pre-FTL civilization draws from the pre-FTL diplomacy pool 0-360 days later (nothing 200, this event 10; events whose conditions fail are skipped).
- 条件：与某前超光速文明有贸易协议；每个帝国一次。
  Conditions: a trade agreement with a pre-FTL civilization; once per empire.
- 发生后设置“近期前超光速外交事件”冷却，其他此类事件暂不出现。
  Afterwards a "recent pre-FTL diplomatic event" cooldown blocks the other events of this pool for a while.

### 剧情脉络 Story outline

- 8040「成果颇丰的合作」：贸易协议运转良好，利润可观。
  8040 "Fruitful Cooperation": the trade deal works well and is very lucrative.
- 选项：“好极了”；或重新谈判（需 100 影响力）。单页事件。
  Options: "Excellent"; or renegotiate (needs 100 influence). A single window.

### 分支与结局 Branches and outcomes

- 这是可重复抽取的随机外交插曲之一（各事件本身每个帝国通常一次），与同池其他事件没有固定顺序。
  One of the random diplomacy interludes of this pool (each usually once per empire), with no fixed order relative to the others.

### 条件与文明差异 Conditions and variants

- 无额外的文明差异分支。
  No further empire-specific variants.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：`events/first_contact_dlc_events.txt:9187-9235`；`common/on_actions/00_on_actions.txt:468, 538-560`（on_five_year_random_pulse_pre_ftl）；`events/on_action_events_2.txt:3146-3179`（action.620/621）
- 已核对：触发与选项条件。
  Checked: trigger and option conditions.

## 被奴役 / Enslaved

### 如何开始 How it starts

- 每五年的国家检查运行 action.620：拥有“首次接触”DLC、且与某个前超光速文明有生效协议的普通帝国，会在 0–360 天后抽取“前超光速外交事件池”（无事 200，本事件 10，条件不满足的事件被跳过）。
  The five-year country pulse runs action.620: a regular empire with the First Contact DLC and an active agreement with a pre-FTL civilization draws from the pre-FTL diplomacy pool 0-360 days later (nothing 200, this event 10; events whose conditions fail are skipped).
- 条件：与非“挣脱桎梏”母族的前超光速文明有贸易协议；每个帝国一次。
  Conditions: a trade agreement with a pre-FTL that is not our Broken Shackles parent; once per empire.
- 发生后设置“近期前超光速外交事件”冷却，其他此类事件暂不出现。
  Afterwards a "recent pre-FTL diplomatic event" cooldown blocks the other events of this pool for a while.

### 剧情脉络 Story outline

- 8050「被奴役」：前超光速文明在偏远地区扣押并奴役了失踪的星际商人（多为走私者）。
  8050 "Enslaved": in remote regions the pre-FTL civilization has captured and enslaved vanished spacefaring merchants (mostly smugglers).
- 选项：“咎由自取”；为他们争取自由；发动惩戒打击（若干当地人口死亡）。单页事件。
  Options: "they got what they deserved"; secure their freedom; launch a punitive strike (several natives die). A single window.

### 分支与结局 Branches and outcomes

- 这是可重复抽取的随机外交插曲之一（各事件本身每个帝国通常一次），与同池其他事件没有固定顺序。
  One of the random diplomacy interludes of this pool (each usually once per empire), with no fixed order relative to the others.

### 条件与文明差异 Conditions and variants

- 与 8045 同名但方向相反。
  Same title as 8045 but the reverse situation.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：`events/first_contact_dlc_events.txt:9334-9404`；`common/on_actions/00_on_actions.txt:468, 538-560`（on_five_year_random_pulse_pre_ftl）；`events/on_action_events_2.txt:3146-3179`（action.620/621）
- 已核对：触发与选项。
  Checked: trigger and options.

## 被奴役 / Enslaved

### 如何开始 How it starts

- 每五年的国家检查运行 action.620：拥有“首次接触”DLC、且与某个前超光速文明有生效协议的普通帝国，会在 0–360 天后抽取“前超光速外交事件池”（无事 200，本事件 10，条件不满足的事件被跳过）。
  The five-year country pulse runs action.620: a regular empire with the First Contact DLC and an active agreement with a pre-FTL civilization draws from the pre-FTL diplomacy pool 0-360 days later (nothing 200, this event 10; events whose conditions fail are skipped).
- 条件：与非“挣脱桎梏”母族的前超光速文明有贸易协议；银河中存在威权的 AI 太空帝国；每个帝国一次。
  Conditions: a trade agreement with a pre-FTL that is not our Broken Shackles parent; an authoritarian AI spacefaring empire exists; once per empire.
- 发生后设置“近期前超光速外交事件”冷却，其他此类事件暂不出现。
  Afterwards a "recent pre-FTL diplomatic event" cooldown blocks the other events of this pool for a while.

### 剧情脉络 Story outline

- 8045「被奴役」：他国奴隶贩子冒充商人，利用我们的贸易协议掳走当地居民。
  8045 "Enslaved": slavers of another empire pose as merchants under our trade deal and abduct the locals.
- 选项：营救被掳者（需 100 影响力与 5000 能量）；“与我们无关”（一名当地人口被迁往奴隶贩子首都）；（允许奴隶制）向他们收税（同样迁走一人口）。单页事件。
  Options: rescue the abductees (needs 100 influence and 5000 energy); "none of our business" (one pop is moved to the slavers' capital); (slavery allowed) tax them (the same resettlement). A single window.

### 分支与结局 Branches and outcomes

- 这是可重复抽取的随机外交插曲之一（各事件本身每个帝国通常一次），与同池其他事件没有固定顺序。
  One of the random diplomacy interludes of this pool (each usually once per empire), with no fixed order relative to the others.

### 条件与文明差异 Conditions and variants

- 第三选项要求允许奴隶制。另见 8050（同名“被奴役”，奴役者是前超光速文明一方）。
  Option three needs slavery allowed. See also 8050 (same title, where the pre-FTL are the slavers).

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：`events/first_contact_dlc_events.txt:9238-9331`；`common/on_actions/00_on_actions.txt:468, 538-560`（on_five_year_random_pulse_pre_ftl）；`events/on_action_events_2.txt:3146-3179`（action.620/621）
- 已核对：触发与选项条件。
  Checked: trigger and option conditions.

## 奇迹般的争论 / Miracle Hagglers

### 如何开始 How it starts

- 每五年的国家检查运行 action.620：拥有“首次接触”DLC、且与某个前超光速文明有生效协议的普通帝国，会在 0–360 天后抽取“前超光速外交事件池”（无事 200，本事件 10，条件不满足的事件被跳过）。
  The five-year country pulse runs action.620: a regular empire with the First Contact DLC and an active agreement with a pre-FTL civilization draws from the pre-FTL diplomacy pool 0-360 days later (nothing 200, this event 10; events whose conditions fail are skipped).
- 条件：与非“挣脱桎梏”母族的前超光速文明有贸易协议；每个帝国一次。
  Conditions: a trade agreement with a pre-FTL that is not our Broken Shackles parent; once per empire.
- 发生后设置“近期前超光速外交事件”冷却，其他此类事件暂不出现。
  Afterwards a "recent pre-FTL diplomatic event" cooldown blocks the other events of this pool for a while.

### 剧情脉络 Story outline

- 8055「奇迹般的争论」：当地人是精明的谈判高手，令我方商人吃亏。
  8055 "Miracle Hagglers": the locals are savvy hagglers and our merchants suffer for it.
- 选项：资助项目（需 6000 能量）；招募一名当地人（需 100 能量，获得特殊总督）；施压争取更好的交易。单页事件。
  Options: fund the project (needs 6000 energy); recruit one of them (needs 100 energy; gain a special governor); pressure them into better deals. A single window.

### 分支与结局 Branches and outcomes

- 这是可重复抽取的随机外交插曲之一（各事件本身每个帝国通常一次），与同池其他事件没有固定顺序。
  One of the random diplomacy interludes of this pool (each usually once per empire), with no fixed order relative to the others.

### 条件与文明差异 Conditions and variants

- 无额外的文明差异分支。
  No further empire-specific variants.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：`events/first_contact_dlc_events.txt:9407-9483`；`common/on_actions/00_on_actions.txt:468, 538-560`（on_five_year_random_pulse_pre_ftl）；`events/on_action_events_2.txt:3146-3179`（action.620/621）
- 已核对：触发与选项花费条件。
  Checked: trigger and option cost conditions.

## 市场波动 / Market Fluctuations

### 如何开始 How it starts

- 每五年的国家检查运行 action.620：拥有“首次接触”DLC、且与某个前超光速文明有生效协议的普通帝国，会在 0–360 天后抽取“前超光速外交事件池”（无事 200，本事件 10，条件不满足的事件被跳过）。
  The five-year country pulse runs action.620: a regular empire with the First Contact DLC and an active agreement with a pre-FTL civilization draws from the pre-FTL diplomacy pool 0-360 days later (nothing 200, this event 10; events whose conditions fail are skipped).
- 条件：我们不是格式塔，拥有观测哨站；境内有非格式塔、非远古时代的被观测前超光速文明；本事件 5400 天内不重复（冷却 1800 天）。
  Conditions: we are not a gestalt and have an observation post; an observed non-gestalt pre-FTL past the ancient eras within our borders; not again within 5400 days (pool cooldown 1800 days).
- 发生后设置“近期前超光速外交事件”冷却，其他此类事件暂不出现。
  Afterwards a "recent pre-FTL diplomatic event" cooldown blocks the other events of this pool for a while.

### 剧情脉络 Story outline

- 8060「市场波动」：得知宇宙中并非孤独后，他们的金融体系崩跌。
  8060 "Market Fluctuations": learning they are not alone sends their financial system into free fall.
- “救助他们”→ 720–820 天后 8065「市场已稳定」；“相信市场”→ 720–820 天后 25% 8070「市场知道什么最好」/ 75% 8075「世纪大崩溃」。
  "Bail them out" → 720-820 days later 8065 "Markets Stabilized"; "trust the market" → 720-820 days later 25% 8070 "Market Knows Best" / 75% 8075 "Once in a Generation Collapse".

### 分支与结局 Branches and outcomes

- 8070 与 8075 为互斥随机结果（25/75）。
  8070 and 8075 are exclusive random results (25/75).
- 这是可重复抽取的随机外交插曲之一（各事件本身每个帝国通常一次），与同池其他事件没有固定顺序。
  One of the random diplomacy interludes of this pool (each usually once per empire), with no fixed order relative to the others.

### 条件与文明差异 Conditions and variants

- 无额外的文明差异分支。
  No further empire-specific variants.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：`events/first_contact_dlc_events.txt:9487-9787`；`common/on_actions/00_on_actions.txt:468, 538-560`（on_five_year_random_pulse_pre_ftl）；`events/on_action_events_2.txt:3146-3179`（action.620/621）
- 已核对：触发、权重与延迟。
  Checked: trigger, weights and delays.

## 科技的滥用 / Misuse of Technology

### 如何开始 How it starts

- 每五年的国家检查运行 action.620：拥有“首次接触”DLC、且与某个前超光速文明有生效协议的普通帝国，会在 0–360 天后抽取“前超光速外交事件池”（无事 200，本事件 10，条件不满足的事件被跳过）。
  The five-year country pulse runs action.620: a regular empire with the First Contact DLC and an active agreement with a pre-FTL civilization draws from the pre-FTL diplomacy pool 0-360 days later (nothing 200, this event 10; events whose conditions fail are skipped).
- 条件：与非“挣脱桎梏”母族的前超光速文明有贸易协议；每个帝国一次。
  Conditions: a trade agreement with a pre-FTL that is not our Broken Shackles parent; once per empire.
- 发生后设置“近期前超光速外交事件”冷却，其他此类事件暂不出现。
  Afterwards a "recent pre-FTL diplomatic event" cooldown blocks the other events of this pool for a while.

### 剧情脉络 Story outline

- 8500「科技的滥用」：我们分享的物质复制技术被他们改造成武器。
  8500 "Misuse of Technology": the matter replication tech we shared is being weaponized.
- “没收技术”→ 180–200 天后 8505「没收」；“与我们无关”→ 180–200 天后 8510「毁灭倾向」（手持原子分解器肆虐星球）。
  "Confiscate the tech" → 180-200 days later 8505 "Confiscation"; "not our concern" → 180-200 days later 8510 "Destructive Tendencies" (a hand-held atomic disintegrator wreaks havoc).

### 分支与结局 Branches and outcomes

- 这是可重复抽取的随机外交插曲之一（各事件本身每个帝国通常一次），与同池其他事件没有固定顺序。
  One of the random diplomacy interludes of this pool (each usually once per empire), with no fixed order relative to the others.

### 条件与文明差异 Conditions and variants

- 8500 有两种正文。
  8500 has two text versions.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：`events/first_contact_dlc_events.txt:9788-9919`；`common/on_actions/00_on_actions.txt:468, 538-560`（on_five_year_random_pulse_pre_ftl）；`events/on_action_events_2.txt:3146-3179`（action.620/621）
- 已核对：触发与延迟。
  Checked: trigger and delays.

## 孤独子个体 / The Lone Drone

### 如何开始 How it starts

- 每五年的国家检查运行 action.620：拥有“首次接触”DLC、且与某个前超光速文明有生效协议的普通帝国，会在 0–360 天后抽取“前超光速外交事件池”（无事 200，本事件 10，条件不满足的事件被跳过）。
  The five-year country pulse runs action.620: a regular empire with the First Contact DLC and an active agreement with a pre-FTL civilization draws from the pre-FTL diplomacy pool 0-360 days later (nothing 200, this event 10; events whose conditions fail are skipped).
- 条件：我们不是格式塔，且重视他者或为非排外的平等主义；与格式塔前超光速文明有贸易协议；每个帝国一次。
  Conditions: we are not a gestalt and value others (or are a non-xenophobe egalitarian); a trade agreement with a gestalt pre-FTL; once per empire.
- 发生后设置“近期前超光速外交事件”冷却，其他此类事件暂不出现。
  Afterwards a "recent pre-FTL diplomatic event" cooldown blocks the other events of this pool for a while.

### 剧情脉络 Story outline

- 8515「孤独子个体」：一名自认是个体的子个体请求庇护。
  8515 "The Lone Drone": a drone that identifies as an individual asks for asylum.
- 拒绝 → 180–200 天后 8520「再同化」；准予庇护 → 180–200 天后 8525「加入我们」（获得一名可招募的科学家）。
  Refuse → 180-200 days later 8520 "Reassimilation"; grant asylum → 180-200 days later 8525 "Added To Our Own" (a new recruitable scientist).

### 分支与结局 Branches and outcomes

- 这是可重复抽取的随机外交插曲之一（各事件本身每个帝国通常一次），与同池其他事件没有固定顺序。
  One of the random diplomacy interludes of this pool (each usually once per empire), with no fixed order relative to the others.

### 条件与文明差异 Conditions and variants

- 无额外的文明差异分支。
  No further empire-specific variants.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：`events/first_contact_dlc_events.txt:9906-10024`；`common/on_actions/00_on_actions.txt:468, 538-560`（on_five_year_random_pulse_pre_ftl）；`events/on_action_events_2.txt:3146-3179`（action.620/621）
- 已核对：触发与延迟。
  Checked: trigger and delays.

## 政府的特色 / Flavors of Government

### 如何开始 How it starts

- 每五年的国家检查运行 action.620：拥有“首次接触”DLC、且与某个前超光速文明有生效协议的普通帝国，会在 0–360 天后抽取“前超光速外交事件池”（无事 200，本事件 10，条件不满足的事件被跳过）。
  The five-year country pulse runs action.620: a regular empire with the First Contact DLC and an active agreement with a pre-FTL civilization draws from the pre-FTL diplomacy pool 0-360 days later (nothing 200, this event 10; events whose conditions fail are skipped).
- 条件：与某前超光速文明有社会启蒙协议；我们不是巨企也不是格式塔；每个帝国一次。
  Conditions: a societal enlightenment agreement with a pre-FTL; we are neither a megacorp nor a gestalt; once per empire.
- 发生后设置“近期前超光速外交事件”冷却，其他此类事件暂不出现。
  Afterwards a "recent pre-FTL diplomatic event" cooldown blocks the other events of this pool for a while.
- 8530 的 random_list 各项基础权重为 0，仅当我们的政体为民主/帝制/独裁/寡头且对方政体不同时为 1，因此实际按我们的政体确定显示 8531/8535/8540/8545 中的哪一个。
  8530's random_list has base weight 0 for every entry and 1 only when our authority is democratic / imperial / dictatorial / oligarchic and theirs differs, so our authority decides which of 8531/8535/8540/8545 is shown.

### 剧情脉络 Story outline

- 「政府的特色」：他们惊讶地得知我们的政体与他们不同。
  "Flavors of Government": they are shocked that our government differs from theirs.
- “教他们我们的方式”→ 100 天后 80% 8550「渐行渐近」（他们会变得像我们）/ 20% 8555「外交分歧」；“尊重差异”→ 100 天后 8560「友谊长存，生生不息」。
  "Teach them our ways" → 100 days later 80% 8550 "More Like Us" (they become like us) / 20% 8555 "Diplomatic Differences"; "respect their differences" → 100 days later 8560 "Live Long And Let Live".

### 分支与结局 Branches and outcomes

- 四个开场事件按政体互斥，选项与后续相同；8550/8555 为 80/20 随机结果。
  The four openings are exclusive by authority and share options and follow-ups; 8550/8555 are an 80/20 random result.
- 这是可重复抽取的随机外交插曲之一（各事件本身每个帝国通常一次），与同池其他事件没有固定顺序。
  One of the random diplomacy interludes of this pool (each usually once per empire), with no fixed order relative to the others.

### 条件与文明差异 Conditions and variants

- 无额外的文明差异分支。
  No further empire-specific variants.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：`events/first_contact_dlc_events.txt:10144-10700`；`common/on_actions/00_on_actions.txt:468, 538-560`（on_five_year_random_pulse_pre_ftl）；`events/on_action_events_2.txt:3146-3179`（action.620/621）
- 已核对：分派权重修正、四个开场、选项与延迟。
  Checked: dispatcher weight modifiers, the four openings, options and delays.

## 入侵物种 / Invasive Species

### 如何开始 How it starts

- 每五年的国家检查运行 action.620：拥有“首次接触”DLC、且与某个前超光速文明有生效协议的普通帝国，会在 0–360 天后抽取“前超光速外交事件池”（无事 200，本事件 10，条件不满足的事件被跳过）。
  The five-year country pulse runs action.620: a regular empire with the First Contact DLC and an active agreement with a pre-FTL civilization draws from the pre-FTL diplomacy pool 0-360 days later (nothing 200, this event 10; events whose conditions fail are skipped).
- 条件：我们不是蜂巢；与非“挣脱桎梏”母族的前超光速文明有贸易协议；每个帝国一次。
  Conditions: we are not a hive; a trade agreement with a pre-FTL that is not our Broken Shackles parent; once per empire.
- 发生后设置“近期前超光速外交事件”冷却，其他此类事件暂不出现。
  Afterwards a "recent pre-FTL diplomatic event" cooldown blocks the other events of this pool for a while.

### 剧情脉络 Story outline

- 8565「入侵物种」：外交访问归来，船上带回了当地的节肢类偷渡者。
  8565 "Invasive Species": a diplomatic visit brings back arthropod stowaways.
- 告知对方并消灭 → 30 天后 8570「净化」；悄悄处理 → 30 天后 8575「虫害除尽」。
  Tell their rulers and exterminate them → 30 days later 8570 "Decontamination"; deal with it quietly → 30 days later 8575 "Bugs Repelled".

### 分支与结局 Branches and outcomes

- 这是可重复抽取的随机外交插曲之一（各事件本身每个帝国通常一次），与同池其他事件没有固定顺序。
  One of the random diplomacy interludes of this pool (each usually once per empire), with no fixed order relative to the others.

### 条件与文明差异 Conditions and variants

- 无额外的文明差异分支。
  No further empire-specific variants.

### 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：`events/first_contact_dlc_events.txt:10025-10143`；`common/on_actions/00_on_actions.txt:468, 538-560`（on_five_year_random_pulse_pre_ftl）；`events/on_action_events_2.txt:3146-3179`（action.620/621）
- 已核对：触发与延迟。
  Checked: trigger and delays.

## 审阅记录 Review notes

- 审阅 Reviewed 2026-10-12
- 来源 Sources：`events/first_contact_dlc_events.txt:7595-8171`；`common/special_projects/00_projects_first_contact_dlc.txt:353-410`；`common/on_actions/00_on_actions.txt:468, 538-560`（on_five_year_random_pulse_pre_ftl）；`events/on_action_events_2.txt:3146-3179`（action.620/621）
- 已核对：6000–6038 全部事件、项目定义（80天、期限1080、成功/失败权重）、守军胜负回调与延迟。
  Checked: all events 6000-6038, the project (80 days, 1080 limit, success/failure weights), the defender win/lose callbacks and delays.
- 更正：原“滚回地下！”（6034）与“曾为天人，今为尘土”（6036）为独立卡片，实为 6030 入侵战争的两种结局，已并入并接在 6030 之后。
  Correction: "Go Back Underground!" (6034) and "As Above, So Below" (6036) were separate cards; they are the two outcomes of 6030's invasion war and now follow 6030.
- 2026-12-09 并入「填充[Root.GetSpeciesNamePlural]玩具」（原 `event-fircon-7500`）。
  2026-12-09 merged in "Stuffed [Root.GetSpeciesNamePlural]" (formerly `event-fircon-7500`).
- 2026-12-09 并入「万象归一」（原 `event-fircon-7505`）。
  2026-12-09 merged in "All is One" (formerly `event-fircon-7505`).
- 2026-12-09 并入「教蜂巢去制造」（原 `event-fircon-7510`）。
  2026-12-09 merged in "Teach a Hive How to Craft" (formerly `event-fircon-7510`).
- 2026-12-09 并入「仇外心理」（原 `event-fircon-8000`）。
  2026-12-09 merged in "Xenophiliacs" (formerly `event-fircon-8000`).
- 2026-12-09 并入「建立自由港」（原 `event-fircon-8025`）。
  2026-12-09 merged in "Freeport Established" (formerly `event-fircon-8025`).
- 2026-12-09 并入「甜牙」（原 `event-fircon-8030`）。
  2026-12-09 merged in "Sweet Tooth" (formerly `event-fircon-8030`).
- 2026-12-09 并入「抢地运动」（原 `event-fircon-8035`）。
  2026-12-09 merged in "Land Grabs" (formerly `event-fircon-8035`).
- 2026-12-09 并入「成果颇丰的合作」（原 `event-fircon-8040`）。
  2026-12-09 merged in "Fruitful Cooperation" (formerly `event-fircon-8040`).
- 2026-12-09 并入「被奴役」（原 `event-fircon-8050`）。
  2026-12-09 merged in "Enslaved" (formerly `event-fircon-8050`).
- 2026-12-09 并入「被奴役」（原 `event-fircon-8045`）。
  2026-12-09 merged in "Enslaved" (formerly `event-fircon-8045`).
- 2026-12-09 并入「奇迹般的争论」（原 `event-fircon-8055`）。
  2026-12-09 merged in "Miracle Hagglers" (formerly `event-fircon-8055`).
- 2026-12-09 并入「市场波动」（原 `event-fircon-8060`）。
  2026-12-09 merged in "Market Fluctuations" (formerly `event-fircon-8060`).
- 2026-12-09 并入「科技的滥用」（原 `event-fircon-8500`）。
  2026-12-09 merged in "Misuse of Technology" (formerly `event-fircon-8500`).
- 2026-12-09 并入「孤独子个体」（原 `event-fircon-8515`）。
  2026-12-09 merged in "The Lone Drone" (formerly `event-fircon-8515`).
- 2026-12-09 并入「政府的特色」（原 `event-fircon-8530`）。
  2026-12-09 merged in "Flavors of Government" (formerly `event-fircon-8530`).
- 2026-12-09 并入「入侵物种」（原 `event-fircon-8565`）。
  2026-12-09 merged in "Invasive Species" (formerly `event-fircon-8565`).
