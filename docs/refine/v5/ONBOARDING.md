# Stellaris Tales v5 — onboarding prompt

（把下面整段作为新 session 的第一条消息。新 session 最好以 `D:/Saving/Living/CodexProjects/StellarisTales`
为工作目录启动；如果它在别的目录启动，那个目录的 CLAUDE.md 与本项目无关，忽略即可。）

---

你接手 Stellaris Tales：一个沉浸式的中英双语《群星》故事档案网站，所有正文、选项、美术和原声都来自本地游戏文件。

- 仓库：`D:/Saving/Living/CodexProjects/StellarisTales`（GitHub `SideQuest86/StellarisTales`，只用 `main` 分支）
- 线上：https://sidequest86.github.io/StellarisTales/ （当前 v4.18.0）
- 游戏源文件（只读，权威来源）：`D:/Living/Steam/steamapps/common/Stellaris`

这一版叫 **v5**：发布前最后一轮完整 review（故事 + UI），然后彻底地重新本地部署和测试，做到可以发布。具体目标会单独给你。

## 先读（按顺序，不要通读全部历史）

1. `HANDOFF.md`：开头的产品契约和 "Current status" 一节。注意里面的测试数字是旧的，现在是 Node 149、Python 45。
2. `docs/RUNBOOK.md`：构建、内容流水线、验证、发布。
3. `docs/STORY-MODEL-V4.md` 和 `docs/REVIEW-GUIDE.md`：故事树怎么从片段编译出来、"reviewed" 是什么意思。
4. `docs/refine/RULES.md`、`docs/refine/UI-COPY.md`：多 agent 协作规则和界面文案约定。
5. `docs/refine/compress/README.md` 和 `RELEASE` 顶部几条：v4.18.0 刚把书架从 1,388 个故事压到 802 个。
6. 之前几轮 review 的记录在 `docs/refine/round4` 到 `round7`，按需查，不必全读。

## 工具（不在 PATH 上）

- node：`C:/Users/wangp/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node.exe`
- python：`C:/Users/wangp/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe`
- git：`C:/Users/wangp/.cache/codex-runtimes/codex-primary-runtime/dependencies/native/git/cmd/git.exe`（仓库内已配好身份）
- Playwright：环境变量 `STELLARIS_PLAYWRIGHT_PATH=C:/Users/wangp/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs`，再加 `STELLARIS_BROWSER_CHANNEL=chrome`
- 有界面的浏览器窗口开在用户的左屏（`STELLARIS_WINDOW_POSITION=-1900,20`），否则用 headless。

## 流水线要点

- 故事的权威数据是 `content/stories/<id>.json`（一个故事一个片段）和 `public/summaries/<id>.md`（导读）。
  `public/stories/*.json`、`index.json`、`records.json` 由 `python scripts/compile-stories.py` 生成，**不要手改**。
  CI 会重新编译，生成结果与提交的不一致就失败。
- 构建：`node scripts/build.mjs`；预览：`node scripts/serve.mjs --dist`（默认 4173 端口，占用就加 `--port <n>`）。
- 审计：`node scripts/audit-content.mjs --strict`、`audit-guides.mjs --strict`、`audit-categories.mjs`。审计会改写
  `verification/` 下的报告；不打算提交这些报告时，跑完 `git restore verification`。
- 测试：`node --test tests/*.test.mjs`，`python -m unittest discover -s tests`。
- 浏览器检查：`scripts/smoke.mjs`（15 项，也是发布闸门），以及 `scripts/verify-*.mjs`（清单见 HANDOFF）。
- v4.18.0 的机制：片段上的 `retired` 让故事下架（不进书架和搜索，但链接仍能打开）；`absorbed` 编译成
  `index.json` 的 `aliases`，让被合并故事的旧地址和旧阅读进度仍然有效；一条路线读完时，先提示"另一个入口"，
  再提示书架上的下一个故事。合并工具：`scripts/merge-stories.py`。

## 用户长期的决定和偏好（一直有效）

- 沉浸式阅读，尽量少系统味的文字。界面中英双语，改动文案时两种语言都要改。
- **游戏原文一个字都不改**，原文里的错误也照原样保留。项目自己写的文字（导读、衔接文字、审定的名称、合并后故事的标题）可以改。
- 只用原版游戏的文字、美术和原声；不用生成式美术；不把游戏资源上传到第三方服务；不编造 Wiki 内容。
- 下载任何东西前要先问用户；不用付费服务。
- 时间用美国太平洋时间报告（12 月是 PST，UTC-8）。
- subagent：精修故事细节（片段、导读、双语文字、出处）用 Haiku，effort 设 low，分批并行，每个故事只归一个 agent，
  走 `scripts/review-copies.py` 的私有副本；其余 subagent 一律 Sonnet，effort 设 low。Haiku 的产出由你抽查后再合并。
  用户开了 ultracode，大任务用 Workflow 编排。
- 用量：5 小时窗口用到 95% 就停下等重置；每周额度到 95% 就停。
- 提交：小步提交到 `main` 并立即 push；提交信息结尾加 `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`。
  不要 `git clean`/`reset` 掉工作区。
- 发布：GitHub Pages 只在 push 到 `main` 时 `RELEASE` 文件有变化才部署。**v5 期间不要改 `RELEASE`**，
  等用户明确说"发布"再改。平时的 push 只跑 Archive CI，不会部署。
  发布后的核对方式：线上内容里能看到新版本的标记、对线上跑 smoke、看 CI 徽章；不要轮询 GitHub API。
- 测试平时"敏捷、轻量"；但 v5 是例外，用户这次明确要充分的重新部署和测试（见目标）。

## 已知的限制和遗留

- Firefox 的 Playwright 版本在这台机器上起不来；WebKit 只是近似 Safari；没有真机、没有低端 GPU；没有母语者校对。
- `scripts/verify-gpu.mjs` 在 GPU 提示收成小标签以后点击会超时（测试本身的问题）。
- `scripts/verify-reader-v4.mjs` 还在用一个已经下架的故事 `anomaly-crystal-lava-lakes-category`（仍能编译和打开）。
- 工作区里有 4 个 2026-10-19 的未跟踪文件，在 `verification/museum/` 下，是旧的检查产物，不要提交。
