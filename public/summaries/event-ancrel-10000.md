# 奥术解密 / Arcane Deciphering

- 分类 Category：先驱者与考古 Precursors · DLC：《远古遗物》Ancient Relics

## 如何开始 How it starts

三个稀有文物行动都需要科技 tech_arcane_deciphering，它们是同一条线的三个入口：
Three minor-artifact actions all need the tech tech_arcane_deciphering; they are three entries to one line:

- 奥术解密 Arcane Deciphering（artifact_arcane_deciphering，common/artifact_actions/artifact_actions.txt:5）：花费500稀有文物，之后有720天冷却（修正 arcane_deciphering_cooldown）。执行时隐藏事件 ancrel.10000 掷骰，得到下面四个结果之一。
  (artifact_arcane_deciphering, common/artifact_actions/artifact_actions.txt:5): costs 500 minor artifacts, then a 720-day cooldown (modifier arcane_deciphering_cooldown). Running it fires hidden ancrel.10000, which rolls one of the four results below.
- 研究军事方面的应用 Find Military Applications（artifact_find_military_applications，:352）：花费150稀有文物，之后有900天冷却；触发 ancrel.10010（见下文）。
  (artifact_find_military_applications, :352): costs 150 minor artifacts, then a 900-day cooldown; fires ancrel.10010 (below).
- 研究民用方面的应用 Find Peaceful Applications（artifact_find_peaceful_applications，:408）：花费150稀有文物，之后有900天冷却（与军用版共用）；触发 ancrel.10020（见下文）。
  (artifact_find_peaceful_applications, :408): costs 150 minor artifacts, then the 900-day cooldown shared with the military version; fires ancrel.10020 (below).

## 剧情脉络 Story outline

奥术解密的随机结果（权重30/25/25/20）：10001（30）一次性获得三类研究奖励；10002（25）获得持续1800天的修正“奥术洞见”（arcane_insight，加快研究）；10003（25）意外突破——在工程、物理、社会学中随机一项得到一个科技选项并推进20%（失败则给研究点）；其余结果（权重20）为隐藏结果，授予一座随机的堕落帝国建筑（grant_random_fe_building）。行动还会给玩家设置成就标志 arcana_achievement。
Arcane Deciphering's random results (weights 30/25/25/20): 10001 (30) gives research rewards in all three fields; 10002 (25) grants the 1800-day modifier arcane_insight (faster research); 10003 (25) an unexpected breakthrough, a tech option in a random one of engineering, physics or society with 20% progress (research points as the fallback); the remaining 20 is a hidden result that grants a random Fallen-Empire building (grant_random_fe_building). The action also sets the achievement flag arcana_achievement.

“研究军事方面的应用”与“研究民用方面的应用”各自给出一次选择，分别为 ancrel.10010 与 ancrel.10020：
The military and peaceful applications each give one choice, ancrel.10010 and ancrel.10020:

- 军事 Military（ancrel.10010）“我们该聚焦哪一方面？”四个互斥的选择，各自给一个持续1800天的修正：战斗药物（陆军，非机械帝国）、修改安全阈值（机器人陆军，机械帝国）、谐波隔离（盾伤害）、弱点分析（装甲伤害）；“算了”则退还50稀有文物并移除冷却。
  "What aspect shall we focus on?" Four exclusive choices, each a 1800-day modifier: Combat Drugs (armies, non-machine empires), Modified Safety Thresholds (machine armies, machine empires), Harmonic Isolation (shield damage), Weak Point Analysis (armor damage); "Actually, never mind" refunds 50 minor artifacts and removes the cooldown.
- 民用 Peaceful（ancrel.10020）“我们该聚焦哪一方面？”按帝国类型给出的互斥选择，各自带一个持续1800天的修正：古代风潮（愉悦生物）、高效制造（消费品）、电池小型化（舒适度）/ 高效维护（蜂群）/ 电池小型化（机器）、管理见解 / 信息素增强（蜂群）/ 算法精炼（机器）（领袖改良）；“算了”则退还50稀有文物并移除冷却。
  "What aspect shall we focus on?" Exclusive choices shown by empire type, each a 1800-day modifier: Ancient Fad (happy organics), Efficient Manufacturing (consumer goods), Battery Miniaturization (amenities) / Efficient Maintenance (hive) / Battery Miniaturization (machine), Management Insights / Pheromone Enhancement (hive) / Algorithm Refinement (machine) (leader improvements); "Actually, never mind" refunds 50 minor artifacts and removes the cooldown.

## 分支与结局 Branches and outcomes

- 奥术解密的四个结果互斥，由 ancrel.10000 的 random_list 抽取。 / The four results are exclusive, drawn by the random_list of ancrel.10000.
- 军事与民用两条线各自内部互斥。民用版每类有三个版本（普通、蜂群、机器），同时只显示适合者。 / Each of the two application lines is exclusive within itself; the peaceful one has three versions per category (regular, hive, machine), and only the one that fits is shown.
- 军事版中，护盾/装甲伤害两项的 AI 选择权重取决于偏好武器类型和是否正遭遇入侵危机。 / In the military version, the AI weights of the shield and armor options depend on the preferred weapon type and on whether an invasion crisis is under way.

## 条件与文明差异 Conditions and variants

- 奥术解密：只有第四个结果的权重随考古工程师飞升天赋变化（×2）。 / Arcane Deciphering: only the fourth result's weight changes, doubled with the Archaeo-Engineers ascension perk.
- 军事版：第一个选项仅非机械帝国可见，第二个仅机械帝国可见。 / Military: the first option is shown to non-machine empires only, the second to machine empires only.
- 民用版：各选项的显示条件按文明类型而异。 / Peaceful: option visibility depends on empire type.

## 审阅记录 Review notes

- 奥术解密 Arcane Deciphering：审阅 Reviewed 2026-10-13；来源 Sources：common/artifact_actions/artifact_actions.txt:5–58（artifact_arcane_deciphering）；events/ancient_relics_arcsite_events_2.txt:6106–6200（ancrel.10000–10003）。
  编辑备注 Editor note：第四个没有可读文本。 / The fourth result has no readable text.
  已核对：行动定义与 ancrel.10000–10003 的脚本；中英文正文已读。 / Checked: the action definition and the scripts of ancrel.10000-10003; both languages read.
  修正：原先 10001/10002/10003 被当成三个互不相关的入口；现标明它们是同一次掷骰的互斥结果。 / Fix: the three results were shown as unrelated entries; they are now marked as exclusive outcomes of one roll.
- 军事 Military（ancrel.10010）：审阅 Reviewed 2026-10-13；来源 Sources：common/artifact_actions/artifact_actions.txt:352–406；events/ancient_relics_arcsite_events_2.txt:6371。已核对：行动定义与 ancrel.10010 的脚本；中英文正文已读。 / Checked: the action definition and the script of ancrel.10010; both languages read.
- 民用 Peaceful（ancrel.10020）：审阅 Reviewed 2026-10-13；来源 Sources：common/artifact_actions/artifact_actions.txt:408–460；events/ancient_relics_arcsite_events_2.txt:6448。已核对：行动定义与 ancrel.10020 的脚本；中英文正文已读。 / Checked: the action definition and the script of ancrel.10020; both languages read.
- 2026-12-09 并入「研究军事方面的应用」（原 `event-ancrel-10010`）。
  2026-12-09 merged in "Find Military Applications" (formerly `event-ancrel-10010`).
- 2026-12-09 并入「研究民用方面的应用」（原 `event-ancrel-10020`）。
  2026-12-09 merged in "Find Peaceful Applications" (formerly `event-ancrel-10020`).
