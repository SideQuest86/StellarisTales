# 纳米机器人残骸 / Nanite Remains

- 分类 Category：深空异闻 Exploration · DLC：《遥远繁星》Distant Stars（has_distar）

## 如何开始 How it starts

需要《遥远繁星》。三种纳米机器人异闻各自独立地出现，每个帝国每种各一次，都会向“L星团”线索计数（集齐 7 条时触发 distar.10904“L星门见解汇集”，另一故事）：
Requires Distant Stars. Three nanite anomalies appear independently, each once per empire, and each adds a clue to the L-Cluster count (at 7 clues, distar.10904 "L-Gate Insights Gathered" fires, a separate story):

- **灰蛊（distar.40，本故事）**：冷荒芜或冰冻星球可能生成（4级，权重1）。
- **Gray Goo (distar.40, this story)**: can spawn on cold barren or frozen planets (level 4, weight 1).
- **纳米机器人晶体格子（distar.275，并入）**：冷荒芜或冰冻星球可能生成（2级，权重1）。
- **Nanite Crystal Lattices (distar.275, merged in)**: can spawn on cold barren or frozen planets (level 2, weight 1).
- **纳米沙子（distar.280，并入）**：沙漠、盖亚或无战略资源的荒芜星球可能生成（2级，权重1）。
- **Nanosand (distar.280, merged in)**: can spawn on desert, Gaia or (without strategic resources) barren planets (level 2, weight 1).

三者都在同一异闻类别（95_anomaly_categories_distant_stars.txt）内，按星球类型分开出现，不互相接续。
All three sit in one anomaly category (95_anomaly_categories_distant_stars.txt), split by planet type; none follows from another.

## 剧情脉络 Story outline

- **灰蛊（distar.40）**：星球表面的灰色物质由数十亿纳米机器人构成，它们曾失控复制并吞没了整颗星球。依次给予未拥有的科技：装配模式 → 建造模板 → 可重复的建造时间缩减；记录标本 nanite_sludge。若帝国正在进行“L星团”事件链（l_cluster_chain），结果增加一条线索。
- **Gray Goo (distar.40)**: the grey coating is billions of nanites that once replicated out of control and engulfed the planet. Grants the first missing tech of assembly pattern -> construction templates -> repeatable building-time reduction; specimen nanite_sludge. If the empire is running the L-Cluster event chain (l_cluster_chain), the result adds one clue.
- **纳米机器人晶体格子（distar.275）**：形似摩天楼的巨大晶体由无数失活的纳米机器人组成，来源不明。奖励工程学研究和200纳米机器人。同样可能增加一条 L 星团线索。
- **Nanite Crystal Lattices (distar.275)**: the skyscraper-like crystals are trillions of deactivated nanites of unknown origin. Rewards engineering research and 200 nanites. It may also add an L-Cluster clue.
- **纳米沙子（distar.280）**：沙丘几乎全由数百万年前的破碎纳米机器人构成，科学官推测它们曾用于改造这颗星球。宜居星球获得纳米沙矿藏，否则获得矿物矿藏；奖励工程学研究和200纳米机器人。同样可能增加一条 L 星团线索。
- **Nanosand (distar.280)**: the dunes are almost entirely broken nanites millions of years old, perhaps once used to terraform the planet. Habitable planets gain a nanosands deposit, others a minerals deposit; rewards engineering research and 200 nanites. It may also add an L-Cluster clue.
- 纳米机器人晶体格子与纳米沙子之后 30 天的通用接触报告 story.5 是共享事件，不属于本故事。
- The generic contact report story.5, 30 days after the Nanite Crystal Lattices and Nanosand finds, is a shared helper and not part of this story.

## 分支与结局 Branches and outcomes

三种异闻各自只有唯一结果，无随机分支。
Each of the three anomalies has a single outcome; no random branch.

## 条件与文明差异 Conditions and variants

- 灰蛊：正文按帝国是否已有通讯对象分两种（有：对比已知帝国的纳米技术；无：说明星球从未有过大气）。排外帝国只有“令人不安”选项：多得社会学研究，但没有纳米机器人。
- Gray Goo: two texts depending on whether the empire has any communications (compares with known empires' nanotech / notes the planet never had an atmosphere). Xenophobes only get "Disconcerting": extra society research but no nanites.
- 纳米沙子：排外帝国同样只有“令人不安”选项，没有纳米机器人奖励。事件图片随星球类型（沙漠/盖亚/荒芜）变化。
- Nanosand: xenophobes again only get "Disconcerting" without the nanite reward. The picture changes with planet class (desert/Gaia/barren).

## 审阅记录 Review notes

- 审阅 Reviewed：2026-10-12（已审阅 reviewed）
- 灰蛊 来源 Sources：common/anomalies/95_anomaly_categories_distant_stars.txt:98-122; events/distant_stars_events_1.txt:1171 (distar.40); common/scripted_effects/00_scripted_effects.txt:3243-3278 (generate_lcluster_clue)。已核对异常定义与 distar.40。
- 纳米机器人晶体格子 来源 Sources：common/anomalies/95_anomaly_categories_distant_stars.txt:944-968; events/distant_stars_events_1.txt:10152 (distar.275)。已核对异常定义与 distar.275。
- 纳米沙子 来源 Sources：common/anomalies/95_anomaly_categories_distant_stars.txt:970-998; events/distant_stars_events_1.txt:10221 (distar.280)。已核对异常定义与 distar.280。
- Checked the anomaly definitions and distar.40, distar.275, distar.280.
- 2026-12-09 并入「金属晶体结构」（原 `anomaly-distar-nanocity-cat`）。
  2026-12-09 merged in "Metallic Crystal Formations" (formerly `anomaly-distar-nanocity-cat`).
- 2026-12-09 并入「金属沙子」（原 `anomaly-distar-nanosand-cat`）。
  2026-12-09 merged in "Metallic Sands" (formerly `anomaly-distar-nanosand-cat`).
