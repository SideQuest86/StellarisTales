# 先进可控变异 / Advanced Controlled Mutations

- 分类 Category：银河轶事 Galactic miscellany · DLC：Grand Archive

## 如何开始 How it starts

本系列有三条入口，前两条是同一个变异计划系列，第三条是独立的“人工繁育”：
This series has three ways in; the first two are one mutation-project series, the third is a separate "Artificial Breeding" line:

- **独特变异计划（本故事主线）**：隐藏事件 grand_archive.10000 挂在 on_ship_built（common/on_actions/00_on_actions.txt:2559）。国家拥有“先进可控变异”科技时，每建成一艘该国的太空生物船，就按船型大小累计该种类（太空变形虫/缇扬奇/虚空虫/岩居兽/晶体生物）的总产量；累计达 250（@unique_mutation_space_fauna_special_project_clone_threshold，07_scripted_variables_grand_archive.txt:179）且尚无同类项目时，设置标记并触发对应事件（10005–10009）。
- **Unique mutation projects (main line)**: hidden grand_archive.10000 sits on on_ship_built (00_on_actions.txt:2559). Once the country has Advanced Controlled Mutations, each built space-fauna ship adds its size to the total for its kind (space amoeba, tiyanki, void worm, lithoid, crystal fauna); at 250 (@unique_mutation_space_fauna_special_project_clone_threshold, 07_scripted_variables_grand_archive.txt:179), with no project of that kind yet, it sets a flag and fires the matching event (10005-10009).
- **击杀线（同一系列）**：on_ship_destroyed_perp（common/on_actions/00_on_actions.txt:1475）在击毁长者缇扬奇（leviathan_01_elder_tiyanki）或虚空之子（leviathan_01_voidspawn）后触发 10055 / 10075（需大档案馆DLC、同一科技，且尚未掌握该变异）。
- **Kill lines (same series)**: destroying an Elder Tiyanki or a Voidspawn fires 10055 / 10075 (on_ship_destroyed_perp, 00_on_actions.txt:1475), with the Grand Archive DLC, the same tech, and the mutation not yet held.
- **人工繁育（并入，独立线）**：on_fauna_captured（common/on_actions/00_on_actions.txt:5461-5466）触发隐藏事件 grand_archive.9955（events/grand_archive_events.txt:8232-8251）：原始召唤起源的国家首次俘获太空生物（primal_calling_first_capture_insight）时，进入 9960。
- **Artificial Breeding (merged in, separate line)**: on_fauna_captured (00_on_actions.txt:5461-5466) fires the hidden grand_archive.9955 (events/grand_archive_events.txt:8232-8251); a Primal Calling empire's first fauna capture (primal_calling_first_capture_insight) leads to 9960.

## 剧情脉络 Story outline

变异计划系列（七条线，互不依赖）：
The mutation series (seven lines, none needed for another):

- 每条线：触发事件（唯一选项“好极了”）→ 启动特殊项目 <种类>_UNIQUE_MUTATION_PROJECT → 项目完成后完成事件（10010 太空变形虫、10015 缇扬奇、10020 虚空虫、10025 岩居兽、10030 晶体生物）→ 授予科技 tech_unique_mutation_<种类>。
- Each line: trigger event (single option "Excellent") -> special project <kind>_UNIQUE_MUTATION_PROJECT -> completion event (10010 space amoeba, 10015 tiyanki, 10020 void worm, 10025 lithoid, 10030 crystal fauna) grants tech_unique_mutation_<kind>.
- 10055 → 项目 tiyanki_matriarch_UNIQUE_MUTATION_PROJECT → 10060 授予“恢复酶”变异；10075 → 项目 voidspawn_UNIQUE_MUTATION_PROJECT → 10080 授予“星生生物学”变异。
- 10055 -> project tiyanki_matriarch_UNIQUE_MUTATION_PROJECT -> 10060 gives Restorative Enzymes; 10075 -> project voidspawn_UNIQUE_MUTATION_PROJECT -> 10080 gives Starborne Biology.

人工繁育（独立，与变异系列无先后关系）：9960“人工繁育”唯一选项，获得“异种克隆”科技选项或 25% 进度（tech_alien_cloning，社会研究）。
Artificial Breeding (separate; no order relative to the mutation series): 9960 has a single option that gives the "alien cloning" tech option or a 25% push (tech_alien_cloning, Social Research).

## 分支与结局 Branches and outcomes

- 变异系列的七条线相互独立（可全部发生），不是互斥分支。The seven lines are independent, not alternatives.
- 每种类只会触发一次（项目进行中或已达阈值标记则不再触发）。Each kind triggers once (project running or threshold flag set).
- 人工繁育无分支；首次克隆、首次接触太空生物各有类似的科技启示（9970、9950，隐藏或属原始召唤故事）。Artificial Breeding has no branches; its sibling insights 9950 (first contact) and 9970 (first cloning) are hidden or part of the Primal Calling story.

## 条件与文明差异 Conditions and variants

- 变异系列必须拥有大档案馆DLC与“先进可控变异”（tech_controlled_mutations_2）。Requires the Grand Archive DLC and Advanced Controlled Mutations.
- 人工繁育仅原始召唤起源。Primal Calling only.

## 审阅记录 Review notes

- 审阅 Reviewed 2026-10-13
- 来源 Sources：events/grand_archive_events.txt, common/on_actions/00_on_actions.txt, common/inline_scripts/grand_archive/mutations/unique_mutation_trigger_check_case.txt
- 已核对 Checked：grand_archive.10000-10080 的触发、阈值与调用的 on_action；inline_script unique_mutation_trigger_check_case；9955、9960、9970。
- 更正 Corrections：原先 10000、10055、10075 分成三个故事，现并为同一系列；结构（触发→项目→科技）本就正确。
  The three stories are merged into one series; the compiled trigger->project->tech structure was already right.
- 2026-12-09 并入「人工繁育」（原 `event-grand-archive-9955`）。
  2026-12-09 merged in "Artificial Breeding" (formerly `event-grand-archive-9955`).
