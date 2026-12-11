# 恒星异常现象 / Unusual Star Stuff

- 分类 Category：探索 Exploration

## 如何开始 How it starts

- 唯一入口是前置异常“令人疑惑的宇宙射线”（5级，每个帝国最多一次；在沙漠或干旱行星上权重3）的 anomaly.4035“炉中之火”选项a：在该恒星3-8跳内（和2-7跳内）选出两个无主、无敌对、非海盗的候选星系（标志 some_system_1 / some_system_2），并各创建一个兴趣点。  
  The only way in is the prerequisite anomaly "Confounding Cosmic Rays" (level 5, once per empire; spawn weight 3 on desert or arid planets): option a of anomaly.4035 "Fire of the Furnace" picks two unowned, non-hostile, non-pirate candidate systems 3-8 and 2-7 jumps away (flags some_system_1 / some_system_2), each with a point of interest.

## 剧情脉络 Story outline

1. 前置异常“令人疑惑的宇宙射线”：两个结果各权重1（已有零点能源时 4035 权重0）。  
   The prerequisite anomaly has two outcomes, weight 1 each (4035 has weight 0 with Zero Point Power).
   - **炉中之火**（4035）：远处恒星能无剥裂地聚变铍，开始本事件链；或无暇理会（链结束）。  
     **Fire of the Furnace** (4035): a distant star fuses beryllium impossibly; this starts the chain, or the player ignores it (chain ends).
   - **恒星之罪**（4040）：行星被强烈电离辐射，获“辐照荒原”修正与6个放射性荒原障碍（物理研究+10%）。它不开启本链。  
     **Sins of a Sun** (4040): the planet gets Irradiated Wasteland and six radioactive blockers (+10% physics jobs). It does not start this chain.
2. 寻星：舰队进入候选系统（on_entering_system_fleet → 隐藏的 anomaly.4036）：每个系统40%直接找到那颗恒星 → anomaly.4037（启用项目 ODD_STAR_PROJECT“炉中之火”，科学船+科学家，60天；另一个候选系统被取消）；60%落空——第一次落空会显示 anomaly_failure.4037，第二次落空使计数器完成，同样触发 anomaly.4037。  
   Search: a fleet entering a candidate system (on_entering_system_fleet → hidden anomaly.4036): each system has a 40% chance to be the right star → anomaly.4037 (enables project ODD_STAR_PROJECT "Fire of the Furnace", science ship and scientist, 60 days; the other candidate is cancelled); 60% is a miss: the first miss shows anomaly_failure.4037, the second miss completes the counter and also fires anomaly.4037.
3. 项目完成 → anomaly.4038：根据已有能源科技推进下一级科技，已有零点能则获得每月影响力，事件链结束。  
   Project complete → anomaly.4038: advances the next power tech by the current one, or gives monthly influence with zero-point power; the chain ends.

## 分支与结局 Branches and outcomes

- 每个候选系统的 40/60 是独立判定，但两次落空后一定会找到（计数器完成）；因此最终必有且仅有一次 anomaly.4037。  
  Each candidate system rolls 40/60 independently, but after two misses the star is found anyway (the counter completes); so anomaly.4037 always happens exactly once.
- 4038 为链的结局；4040“恒星之罪”是前置异常的另一结果，与本链分开。  
  4038 is the chain's ending; 4040 "Sins of a Sun" is the prerequisite anomaly's other outcome, separate from this chain.

## 条件与文明差异 Conditions and variants

- anomaly.4038 的选项按当前能源科技（裂变/聚变/冷聚变/反物质/零点）互斥。  
  anomaly.4038's options are exclusive by the current power tech (fission / fusion / cold fusion / antimatter / zero point).

## 审阅记录 Review notes

- 审阅 Review：2026-10-13（c3b-exploration）· 已审阅 Reviewed
- 来源 Sources：`common/anomalies/02_anomaly_categories.txt:168-197` · `events/anomaly_events_3.txt:815-1322`（4035-4040）· `common/special_projects/00_projects_3.txt:94-114` · `events/failures.txt:456-473` · `common/event_chains/00_event_chains_3.txt:1-11` · `common/on_actions/00_on_actions.txt:1023`
- 已核对 Checked：类别、4035/4040、隐藏4036的40/60与计数逻辑、4037/4038、项目与失败事件，以及 on_action 钩子（1023）。
- 更正 Corrections：补上从4035到寻星结果的状态连接。草稿把成功与落空拆成两个起点（anomaly.4037 的 p=0.40、anomaly_failure.4037 的 p=0.60）；实际是两个候选系统各自独立的判定，必定会找到一次。现合为一个以事件链“恒星异常现象”为起点的故事。  
  Added the state-triggered links from 4035 to the search results. The draft showed success and miss as two entries (anomaly.4037 p=0.40, anomaly_failure.4037 p=0.60); in fact the two candidate systems roll independently and the star is always found once. They are now one story starting from the chain "Unusual Star Stuff".
- 更正 Corrections（前次）：这些文档同时出现在由4036触发的故事 event-anomaly-4036（C3a）中。  
  Added the state-triggered links from 4035 to the search results; these docs also appear in the 4036-rooted story event-anomaly-4036 (C3a).
- r3-integrate（2026-10-13）：把指向 4037/anomaly_failure.4037 的内部桥接与分组改为一个外链（4035.a → 事件链 star_power_chain，故事 event-anomaly-4036）；这些文档不在本故事内，覆盖现为本故事的3个文档。  
  r3-integrate (2026-10-13): Replaced the internal bridges and the group naming 4037/anomaly_failure.4037 with one external link (4035.a -> chain star_power_chain, story event-anomaly-4036); those docs are not in this story, coverage is now this story's 3 docs.
- 覆盖 Coverage：8 个文档全部核对 / all 8 docs checked.
- 2026-12-09 并入「令人疑惑的宇宙射线」（原 `anomaly-sun-rays-cat`）。  
  2026-12-09 merged in "Confounding Cosmic Rays" (formerly `anomaly-sun-rays-cat`).
