# 联邦领袖之争 / Federation Leadership Challenges

- 分类 Category：文明纪事 Society (C7) · 联邦领袖挑战 federation leadership challenge

## 如何开始 How it starts

五种挑战，每次联邦领袖换届只会进行与联邦“挑战类型”法律相匹配的那一种 / Five challenge types; at each leadership change only the one matching the federation's challenge-type law runs (13_challenge_type.txt):

联邦领袖换届时（on_federation_leader_challenge，`00_on_actions.txt:3560–3568`）同时触发五个隐藏根事件（fedel.1、500、900、1500、1800），每个只在联邦的“挑战类型”法律与之匹配时通过（`13_challenge_type.txt`）。  
When a federation leadership challenge starts (on_federation_leader_challenge, 00_on_actions.txt:3560–3568), five hidden roots (fedel.1, 500, 900, 1500, 1800) fire; each passes only if the federation's challenge-type law matches (13_challenge_type.txt).

- fedel.900：黄金法则竞标（challenge_type_bidding_war），且无进行中的竞价；设置奖池 5000，向所有成员发 **899**。  
  fedel.900: the bidding war, Golden Rule (challenge_type_bidding_war), with no auction under way; sets the pot to 5000 and sends **899** to every member.
- fedel.1：竞技场格斗（challenge_type_arena_combat）；向所有成员发 **2**，30 天后触发隐藏结算 **5**。  
  fedel.1: arena combat (challenge_type_arena_combat); sends **2** to every member and runs the hidden resolution **5** after 30 days.
- fedel.500：灵能战斗（challenge_type_psionic_battle）；向所有成员发 **501**，60 天后触发隐藏结算 **505**。  
  fedel.500: psionic battle (challenge_type_psionic_battle); sends **501** to every member and runs the hidden resolution **505** after 60 days.
- fedel.1500：委员会论文类挑战（thesis_underway 标志）；向成员发 **1501**，之后 60 天由委员会选出论文。  
  fedel.1500: the committee-thesis challenge (thesis_underway flag); sends **1501** to members, and 60 days later the committee chooses a thesis.
- fedel.1800：议会（challenge_type_conclave）；设置标志 conclave_underway，并按权重 3 让议会“接受贿赂”（conclave_accepts_bribes）。  
  fedel.1800: the conclave (challenge_type_conclave); sets conclave_underway and, with weight 3, lets the conclave accept bribes (conclave_accepts_bribes).

## 剧情脉络 Story outline

### 黄金法则竞标 / The Bidding War（fedel.900）

1. **准备好支票簿！（899）**：几天后黄金法则竞标开始，从现任领袖起每个成员轮流出价。/ The auction opens, starting with the current leader.
2. **下注吧！（901）**：每个成员付出 2500 / 5000 / 10000 能量之一（受“便宜/正常/昂贵出价”标志限制），或弃权；出价累加到奖池（`:3079–3248`）。/ Each member pays 2500, 5000 or 10000 energy (limited by the cheap / normal / expensive flags) or forfeits; bids add to the pot (`:3079–3248`).
3. **我们有赢家了！（903）**：公布出价最高者；**胜者得到战利品（904）**：胜者支配奖池——A 投资 / B 分发（每个成员 +能量）/ C 占为己有；**906** 通知其他成员结果（欣喜 / 成交 / 懊恼）。/ The highest bidder is announced (903) and decides the pot (904): A invest / B distribute (+energy to each member) / C appropriate; **906** tells the others (delight / done deal / dismay).

### 竞技场 / The Arena（fedel.1）

1. **竞技场（2）**：每个成员派出本国统治者（意识集合或没有统治者、附庸国则不参赛）。/ Every member sends its ruler (gestalts, empires without a ruler and subjects abstain).
2. **隐藏结算（5）**：按每位统治者的特质和物种/文明加分算出“能力值”（如凶残 +10、心灵 +25、合成 +20、选召者 +500；知识分子/官僚 −10；物种强壮 +10 / 很强壮 +15；战士文化 +20 等），再按能力档位给权重加成，加权随机选出胜者。/ The hidden 5 computes a combat ability from each ruler's traits, species and civics (e.g. ruthless +10, psionic +25, synthetic +20, chosen +500; intellectual / bureaucrat −10; strong species +10 / very strong +15; warrior culture +20) and draws the winner by weighted random.
3. 胜者收到 **10 竞技场胜利**，其他参赛者收到 **15 竞技场失败**，不参赛者收到 **16 给胜利者**；胜者成为联邦领袖。/ The winner gets **10**, the other contestants **15**, abstainers **16**; the winner becomes federation leader.

### 灵能战斗 / Psionic Battle（fedel.500）

1. **灵能战斗（501）**：每个成员可献上 100 / 500 / 1000 佐罗（对应灵能 +40 / +60 / +80），或不献、或（附庸/没有灵能人口者）不参战。/ Members may offer 100 / 500 / 1000 zro (+40 / +60 / +80 psionic ability), none, or abstain (subjects and empires without psionic pops).
2. **隐藏结算（505）**：灵能能力 = 潜在灵能人口 +1/个、灵能人口 +3/个、通灵者岗位 +40/个、再加献祭；按能力档位给胜出权重（每 20 点 +40，≥400 +200），加权随机选胜者。/ Ability = latent psionic pops (+1 each), psionic pops (+3 each), telepath jobs (+40 each) plus the offering; the winner is drawn by weight (+40 per 20 points, +200 at 400 or more).
3. 胜者收到 **510 灵能战斗胜利**，其他成员收到 **515 灵能战斗失败**。/ The winner gets **510**, everyone else **515**.

### 委员会 / A Federation Committee is Formed（fedel.1500）

1. **联邦委员会成立（1501）**：一个公正的科学家与思想家委员会开始工作，成员可提交各自的论点（“为了科学！”）。/ An impartial committee forms; members may submit arguments ("For Science!").
2. **论文被选中（1506）**（60 天后）：胜出的论点所属成员成为联邦领袖；有胜者和落选者两种选项文本（“好极了”/“该死”）。/ After 60 days a winning thesis is chosen; its owner leads the federation. Winners and losers get different options ("Excellent" / "Damn").

### 教团召集 / The Conclave Convenes（fedel.1800）

1. **议会召开（1805）**：成员选择捐献（小额 / 稍多 / 最豪华的供奉，或“凭德行”），影响自己的得票。/ Members choose how generously to contribute (small / more / most lavish offering, or "on virtue alone"), which affects their votes.
2. **议会：持续审议（1815）**（45 天后）：透露领先者，可再追加另一种货币的捐献。/ 45 days later a frontrunner is revealed and more contributions in another currency are possible.
3. **最有德行者（1825）**（再 45 天后）：宣布胜者；胜者“领导好我们的羊群”，其他人“愿他们领导好我们”。/ 45 more days later the winner is announced: the winner "leads our flock well", the others "may they lead us well".

## 分支与结局 Branches and outcomes

- 黄金法则：904 的三种处置互斥；906 的三种文本对应这三种处置。/ Bidding war: the three decisions of 904 are exclusive; 906 has three matching texts.
- 竞技场：10 / 15 / 16 互斥（按是否胜出与是否参赛）。/ Arena: 10 / 15 / 16 are exclusive by outcome and participation.
- 灵能战斗：510 / 515 互斥。/ Psionic battle: 510 and 515 are exclusive.
- 委员会：胜出者与落选者看到不同选项。/ Committee: winners and losers see different options.
- 议会：线性三步；胜负由捐献与随机因子决定。/ Conclave: three linear steps; the result depends on contributions and a random factor.

## 条件与文明差异 Conditions and variants

- 黄金法则：出价按能量储备限制。/ Bidding war: bids are limited by energy stockpiles.
- 竞技场：统治者特质与文明/物种决定权重；意识集合不参赛。/ Arena: ruler traits and civics decide the weights; gestalts abstain.
- 灵能战斗：需要灵能人口；意识集合不参加此计算。/ Psionic battle: needs psionic pops; gestalts are excluded from the ability calculation.
- 委员会：成员提交的论点取决于其科研方向。/ Committee: submitted arguments depend on research.
- 议会：可能（约 3 分之几的概率）接受贿赂。/ Conclave: may accept bribes.

## 审阅记录 Review notes

- 审阅 Reviewed：2026-10-13（c7b-society）
- 来源 Sources：`events/federations_election_events.txt:2962-3600`（900）· `events/federations_election_events.txt:15-720`（1）· `events/federations_election_events.txt:1695-2280`（500）· `events/federations_election_events.txt:2281-2880`（1500）· `events/federations_election_events.txt:3536-3760`（1800）· `common/federation_laws/13_challenge_type.txt:4-106, 107-201, 202-318, 319-400` · `common/on_actions/00_on_actions.txt:3560-3568`
- 已核对 Checked：根 900、899–906 脚本；根 1、2、5 与 10/15/16；根 500、501、505、510、515；根 1500、1501、1506；根 1800、1805、1815、1825。/ Root 900 and scripts 899–906; roots 1, 2, 5 and 10/15/16; roots 500, 501, 505, 510, 515; roots 1500, 1501, 1506; roots 1800, 1805, 1815, 1825.
- 审阅改动 Changes：结构与草稿一致；补充了触发与出价规则、能力值与权重规则、灵能能力计算。/ Matches the draft; trigger and bidding rule, ability and weighting rules, and psionic ability calculation added.
- 不确定 Uncertain：论文胜出的具体计分规则未展开；各捐献档位对得票的精确加成未逐项展开。 / The thesis scoring rule and the exact vote bonus of each contribution tier were not expanded.
- 2026-12-09 并入「竞技场之战」（原 `event-fedel-1`）。  
  2026-12-09 merged in "The Arena" (formerly `event-fedel-1`).
- 2026-12-09 并入「灵能之战」（原 `event-fedel-500`）。  
  2026-12-09 merged in "Psionic Battle" (formerly `event-fedel-500`).
- 2026-12-09 并入「联邦委员会已成立」（原 `event-fedel-1500`）。  
  2026-12-09 merged in "A Federation Committee is Formed" (formerly `event-fedel-1500`).
- 2026-12-09 并入「教团召集」（原 `event-fedel-1800`）。  
  2026-12-09 merged in "The Conclave Convenes" (formerly `event-fedel-1800`).
