# 荒芜平原 / On the Barren Plains

- 分类 Category：深空异闻 Exploration (C3)

## 如何开始 How it starts

有两个入口，属于同一个“生死弥留”故事 / Two ways in, one Limbo story:

- 贫瘠行星上的5级异常，全局只出现一次（max_once_global），权重3；群体意识帝国生成权重为0。  
  Level-5 anomaly on barren planets, once per galaxy (max_once_global), weight 3; weight 0 for gestalt-consciousness owners.
- 研究了 tech_synthetic_workers 的国家，且在本异常中选过“只下载脑扫描”（limbo_downloaded 标志）、未禁止人工智能（ai_outlawed）：20-40天后隐藏事件 anomaly.1193 触发 anomaly.1194（见下文“科技进步”）。  
  A country that researched tech_synthetic_workers, chose "only download the brain scans" in this anomaly (limbo_downloaded flag) and does not outlaw AI (ai_outlawed): the hidden event anomaly.1193 fires anomaly.1194 20-40 days later (see the technology step below).

## 剧情脉络 Story outline

1. 异常本体：单一结局185“边缘地带”（研究）→ LIMBO_1 项目 → 186“冥界”：a 放弃；b/d 下载神经图谱；c 上传 → LIMBO_2 项目（成本1000，设旗标 limbo_uploaded_robots）。  
   The anomaly itself: a single outcome 185 "Edge of the Void" (research) → LIMBO_1 project → 186 "Limbo": a leaves it; b/d download the neural patterns; c uploads them → LIMBO_2 project (cost 1000, sets limbo_uploaded_robots).
2. 科技进步（接续 b/d 下载的国家）：anomaly.1194“生死弥留：科技进步”中，a 在首都启用 LIMBO_2_PROJECT“重获生机”（费用1000工程，无需科学船）；b 放弃，每月获得工程研究并清除 limbo 标志，链结束。  
   Technological advances (for countries that downloaded): in anomaly.1194 "Limbo: Technological Advances", a enables LIMBO_2_PROJECT "A Second Chance" at the capital (cost 1000 engineering, no science ship needed); b gives it up for monthly engineering research and clears the limbo flags, ending the chain.
3. 两条路都汇入 LIMBO_2 项目完成后的结果（设 limbo_uploaded_robots），按殖民条件的 if/else 顺序选出一个：边境内外都有可殖民行星 → 189“生死弥留：新的开始”；只有边境内 → 1198；游牧国家 → 1200“游牧”（驻地附近）；只有边境外且有 tech_droid_workers → 1199“生死弥留：觉醒”；都没有 → 1190“生死弥留：线缆中的灵魂”。  
   Both routes meet at the result of the completed LIMBO_2 project, picked by an if/else chain on colonisable planets: inside and outside borders → 189 "Limbo: a New Beginning"; inside only → 1198; nomads → 1200 (with a waystation nearby); outside only and tech_droid_workers → 1199 "Limbo: Awakening"; none → 1190 "Limbo: Spirits in the Wires".
4. 189 / 1198 / 1200 / 1199 给出“荣幸接纳 / 分道扬镳 / 拆解”的选择：分道扬镳时，10 天后 1196“生死弥留：觉醒者”（他们建立殖民地）或 40 天后 1195“生死弥留：离去”。  
   189 / 1198 / 1200 / 1199 offer "be honoured / part ways / dismantle": parting ways leads 10 days later to 1196 "Limbo: the Awoken" (they found a colony) or 40 days later to 1195 "Limbo: Gone".

## 分支与结局 Branches and outcomes

项目完成后的五个结果互斥（if/else 链，按可殖民星球的位置）；分道扬镳再分为 1196 / 1195（取决于是否有边境外的可殖民星球）。结局：1196 觉醒者、1195 离去、1190 幽灵；或放弃/拆除。  
The five results after the project are exclusive (an if/else chain on where colonisable planets are); parting ways then splits into 1196 / 1195 (depending on colonisable planets outside the borders). Endings: 1196 the Awoken, 1195 Gone, 1190 Spirits in the Wires; or decline/dismantle.

## 条件与文明差异 Conditions and variants

LIMBO_2 的分支取决于殖民行星、AI 政策（ai_outlawed）与科技。anomaly.1194 的选项 a 在 ai_outlawed 下不可用；游牧国家走单独分支（1200）。  
The LIMBO_2 branch depends on colonisable planets, the AI policy (ai_outlawed) and technology. Option a of anomaly.1194 is unavailable under ai_outlawed; nomad empires take their own branch (1200).

## 审阅记录 Review notes

- 审阅 Review：2026-10-13（c3b-exploration）· 已审阅 Reviewed
- 来源 Sources：`common/anomalies/01_anomaly_categories.txt:468-488` · `events/anomaly_events_1.txt` · `common/special_projects/00_projects_3.txt` · `events/anomaly_events_1.txt:5435` (anomaly.1193) · `events/anomaly_events_1.txt:5452` (anomaly.1194) · `common/special_projects/00_projects_3.txt:939` (LIMBO_2_PROJECT) · `events/anomaly_events_1.txt:5406` (anomaly.1190) · `common/on_actions/00_on_actions.txt:2693` (on_tech_increased → anomaly.1193) · `events/anomaly_events_1.txt:4991` (anomaly.186 option b sets limbo_downloaded)
- 已对照 LIMBO_2_PROJECT 脚本（00_projects_3.txt）的 if/else 顺序；已核对 anomaly.1193/1194、结果链与编译树，树正确。  
  Checked the if/else order of LIMBO_2_PROJECT (00_projects_3.txt); checked anomaly.1193/1194, the result chain and the compiled tree; the tree is correct.
- 覆盖 Coverage：全部12个文档。 / All 12 docs.
- 2026-12-09 并入「生死弥留：科技进步」（原 `event-anomaly-1193`）。  
  2026-12-09 merged in "Limbo: Technological Advances" (formerly `event-anomaly-1193`).
