# 原始星球上的思潮变化 / Ethical changes on a Pre-FTL Planet
- 分类 Category：文明纪事 Society (C7) · 观察站（前FTL观察）事件 pre-FTL observation event

## 如何开始 How it starts

五年一次的“前FTL科技事件”池（on_five_year_random_pulse_pre_ftl_tech_events，由 action.630 触发，`00_on_actions.txt:563–575`；池内 200 为无事件，7 个事件各 10）。其中 **observation.2029**（权重 10）是“伦理考量”的守门员：只在存在被我方“社会启蒙”或被间谍行动盯上的前FTL国家时才通过（`observation_events.txt:4671–4690`）。/ Part of the five-year pre-FTL tech pool; 2029 is a hidden gatekeeper that only passes when a pre-FTL country is under societal enlightenment or targeted by espionage.

## 剧情脉络 Story outline

守门员 2029 随机选一个目标国，然后在 14 个子事件里等概率抽一个（已有对应伦理的国家权重 ×0.5）：/ It picks a target country and draws one of 14 sub-events (×0.5 if the target already holds the relevant ethic):
- **2030–2037 伦理变化**：排外→亲异族（2030，直接转变）；绽放的亲异族 / 和平主义 / 军国主义 / 威权 / 平等 / 唯物 / 灵性（2031–2037，75% 普通 / 25% 狂热）。/ Ethic shifts.
- **2038–2043 科技发展：挫折**：对立伦理冲突（和平主义者启蒙军国主义者等），使其科技进度 −384，需要“开放科技启蒙”且情境进度>400。/ Opposing-ethics clashes setting tech progress back.

## 分支与结局 Branches and outcomes

14 个子事件互斥；每个国家每种变化一次（development 标志）。/ The 14 sub-events are mutually exclusive; each change is once per country (development flags).

## 条件与文明差异 Conditions and variants

各子事件有自己的触发条件（目标国的伦理与启蒙状态）。/ Each sub-event checks the target’s ethics and enlightenment status.

## [pre_ftl_planet.GetName]：思潮更迭 / [pre_ftl_planet.GetName]: Ethic Changes

### 如何开始 How it starts

所有观察事件共用的入口：前FTL文明的“科技进度”情境事件 preftl.50 每次检查时（该情境 1800 天内没有观察事件、也没有正在进行的观察事件链），触发 on_monthly_pulse_pre_ftl_observation 随机池（`00_on_actions.txt:140–200`，池内总权重 2860）；“破碎枷锁”起源观察自己的原文明时改用较小的池（`:205–220`，总权重 830）。进入各事件前，各事件自身的隐藏根事件还要检验条件（观察站任务、时代、AI/格式塔等）。本事件权重 25（破碎枷锁池同样 25）。根事件条件：常规前FTL文明；观察站在首都，任务为“标本采集”（激进观察）；每个国家 20 年内一次。 / Shared entry: each time the pre-FTL country’s tech-progress situation runs preftl.50 (no observation event in the last 1800 days and none ongoing), it fires the on_monthly_pulse_pre_ftl_observation pool (00_on_actions.txt:140–200, total weight 2860; Broken Shackles empires watching their old civilisation use a smaller pool, :205–220, total 830). Each hidden root event then checks its own conditions (outpost mission, era, AI / gestalt). Weight 25 (same in the Broken Shackles pool). Root conditions: Regular pre-FTL country, outpost on the capital with the specimen-collection mission; once per 20 years.

### 剧情脉络 Story outline

隐藏根 1300 在 4 个方向中随机选择（各 25%；若对方已具备该伦理则该方向为 0）：排外 / 亲异族 / 灵性 / 唯物（机械主义者起源不会得到灵性）。**1301 伦理变化**按所选方向显示正文，唯一选项使该国转向该伦理，觉醒度 +10，并构成违反不干涉的行为。/ The hidden root picks one of four directions; 1301 shows the matching text and shifts the country’s ethics (+10 awareness, non-interference breach).

### 分支与结局 Branches and outcomes

单事件，四个文本方向互斥。/ One event with four exclusive text directions.

### 条件与文明差异 Conditions and variants

正文四种；机械主义者起源不会变灵性。/ Four text variants; Mechanists never turn spiritualist.

### 审阅记录 Review notes

- 审阅 Reviewed：2026-10-13（c7b-society）
- 来源 Sources：`events/observation_events.txt:3432-3642` · `common/on_actions/00_on_actions.txt:140-200`
- 已核对 Checked：根 1300 的随机、1301 的 switch。/ The root’s random list and 1301’s switch.
- 审阅改动 Changes：无结构改动。/ No change.

## 审阅记录 Review notes

- 审阅 Reviewed：2026-10-13（c7b-society）
- 来源 Sources：`events/observation_events.txt:4671-5761` · `common/on_actions/00_on_actions.txt:563-575`
- 已核对 Checked：守门员 2029 与 2030–2043 的触发、效果与池。/ Gatekeeper and all sub-events.
- 审阅改动 Changes：将 14 个并列入口标为互斥组，并写明守门员。/ The 14 parallel entries are annotated as one exclusive group behind the gatekeeper.
- 2026-12-09 并入「[pre_ftl_planet.GetName]：思潮更迭」（原 `event-observation-1300`）。
  2026-12-09 merged in "[pre_ftl_planet.GetName]: Ethic Changes" (formerly `event-observation-1300`).
