# 荒芜平原 / On the Barren Plains

- 分类 Category：深空异闻 Exploration (C3)

## 如何开始 How it starts

- 贫瘠行星上的5级异常，全局只出现一次（max_once_global），权重3；群体意识帝国生成权重为0。  
  Level-5 anomaly on barren planets, once per galaxy (max_once_global), weight 3; weight 0 for gestalt-consciousness owners.

## 剧情脉络 Story outline

- 单一结局185“边缘地带”（研究）→LIMBO_1项目→186“冥界”：a放弃；b/d下载神经图谱；c上传→LIMBO_2项目（成本1000，设旗标limbo_uploaded_robots）。  
  Single outcome 185 → LIMBO_1 project → 186: a leaves it, b/d download the neural patterns, c uploads them → LIMBO_2 project (cost 1000, sets limbo_uploaded_robots).
- LIMBO_2完成后按if/else顺序选一个：189（边境内外都有可殖民行星）、1198（只有边境内）、1200（游牧：驻地附近）、1199（只有边境外且有机械工人科技）、1190（没有可殖民行星，“电线中的幽灵”）。  
  On LIMBO_2 completion the first matching if/else applies: 189 (colonisable planets inside and outside borders), 1198 (inside only), 1200 (nomad with a waystation), 1199 (outside only, needs droid workers), 1190 (none: Spirits in the Wires).
- 189/1198选项b“分道扬镳”：10天后1196“觉醒者”或40天后1195“离去”（随条件互斥）。  
  Options b of 189/1198 split ways: 1196 (the Awoken, after 10 days) or 1195 (gone, after 40 days) depending on the condition.

## 分支与结局 Branches and outcomes

- 结局：1196觉醒者、1195离去、1190幽灵；或放弃/拆除。  
  Endings: 1196 the Awoken, 1195 Gone, 1190 Spirits in the Wires; or decline/dismantle.

## 条件与文明差异 Conditions and variants

- LIMBO_2的分支取决于殖民行星、AI政策（ai_outlawed）与科技。  
  The LIMBO_2 branch depends on colonisable planets, the AI policy (ai_outlawed) and technology.

## 生死弥留：科技进步 / Limbo: Technological Advances

### 如何开始 How it starts

on_tech_increased：国家研究了 tech_synthetic_workers，带有 limbo_downloaded 标志（当初在“生死弥留”异常的 anomaly.186 选了“只下载脑扫描”，见 anomaly-barr-base-cat），且未禁止人工智能（ai_outlawed）。隐藏事件 anomaly.1193 在20-40天后触发 anomaly.1194。

on_tech_increased: the country researched tech_synthetic_workers, has the limbo_downloaded flag (it chose "only download the brain scans" in anomaly.186 of the Limbo anomaly, see anomaly-barr-base-cat) and does not outlaw AI (ai_outlawed). The hidden event anomaly.1193 fires anomaly.1194 20-40 days later.

### 剧情脉络 Story outline

1. anomaly.1194“生死弥留：科技进步”：选项a在首都启用项目 LIMBO_2_PROJECT“重获生机”（费用1000工程，无科学船要求）；选项b放弃，获得每月工程研究并清除 limbo 标志，事件链结束。
2. 项目完成（设置 limbo_uploaded_robots），按殖民条件的 if/else 链选出一个结果：有边境内外可殖民星球 → anomaly.189“生死弥留：新的开始”；仅边境内 → anomaly.1198；游牧国家 → anomaly.1200；仅境外且有 tech_droid_workers → anomaly.1199“生死弥留：觉醒”；都没有 → anomaly.1190“生死弥留：线缆中的灵魂”。
3. 189/1198/1200/1199 给出“荣幸接纳 / 分道扬镳 / 拆解”的选择：分道扬镳时 10 天后 anomaly.1196“生死弥留：觉醒者”（他们建立殖民地）或 40 天后 anomaly.1195“生死弥留：离去”。

1. anomaly.1194 "Limbo: Technological Advances": option a enables project LIMBO_2_PROJECT "A Second Chance" at the capital (cost 1000 engineering, no science ship needed); option b gives it up for monthly engineering research and clears the limbo flags, ending the chain.
2. When the project completes (sets limbo_uploaded_robots), an if/else chain on colonisable planets picks one result: colonisable planets inside and outside borders → anomaly.189 "Limbo: a New Beginning"; inside only → anomaly.1198; nomads → anomaly.1200; outside only and tech_droid_workers → anomaly.1199 "Limbo: Awakening"; none → anomaly.1190 "Limbo: Spirits in the Wires".
3. 189 / 1198 / 1200 / 1199 offer "be honoured / part ways / dismantle": parting ways leads 10 days later to anomaly.1196 "Limbo: the Awoken" (they found a colony) or 40 days later to anomaly.1195 "Limbo: Gone".

### 分支与结局 Branches and outcomes

项目完成后的五个结果互斥（if/else 链，按可殖民星球的位置）；189 的“分道扬镳”再分为 1196 / 1195（取决于是否有边境外的可殖民星球）。

The five results after the project are exclusive (an if/else chain on where colonisable planets are); parting ways in 189 then splits into 1196 / 1195 (depending on colonisable planets outside the borders).

### 条件与文明差异 Conditions and variants

anomaly.1194 的选项a在 ai_outlawed 下不可用；游牧国家走单独分支（1200）。

anomaly.1194's option a is unavailable under ai_outlawed; nomad empires take their own branch (1200).

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-13（已审阅 reviewed）
- 来源 Sources：events/anomaly_events_1.txt:5435 (anomaly.1193); events/anomaly_events_1.txt:5452 (anomaly.1194); common/special_projects/00_projects_3.txt:939 (LIMBO_2_PROJECT); events/anomaly_events_1.txt:5406 (anomaly.1190); common/on_actions/00_on_actions.txt:2693 (on_tech_increased → anomaly.1193); events/anomaly_events_1.txt:4991 (anomaly.186 option b sets limbo_downloaded)
已核对 anomaly.1193/1194、LIMBO_2_PROJECT 的 if/else 结果链与编译树；树正确。这是“生死弥留”故事（c3b 的 anomaly-barr-base-cat）的另一入口：同一个项目与同样的结果文档也出现在那个故事里。

Checked anomaly.1193/1194, the if/else result chain of LIMBO_2_PROJECT and the compiled tree; the tree is correct. This is an alternative entry to the Limbo story (c3b's anomaly-barr-base-cat): the same project and result docs also appear in that story.

## 审阅记录 Review notes

- 审阅 Review：2026-10-13（c3b-exploration）· 已审阅 Reviewed
- 来源 Sources：`common/anomalies/01_anomaly_categories.txt:468-488` · `events/anomaly_events_1.txt` · `common/special_projects/00_projects_3.txt`
- 已对照LIMBO_2_PROJECT脚本（00_projects_3.txt）的if/else顺序。  
  Checked the if/else order of LIMBO_2_PROJECT (00_projects_3.txt).
- 覆盖 Coverage：全部12个文档。 / All 12 docs.
- 2026-12-09 并入「生死弥留：科技进步」（原 `event-anomaly-1193`）。
  2026-12-09 merged in "Limbo: Technological Advances" (formerly `event-anomaly-1193`).
