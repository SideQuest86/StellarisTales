# Stellaris Tales v5 — goal prompt

（读完 onboarding 后，用 `/goal` 发给新 session。）

---

v5：发布前最后一轮完整 review（故事 + UI），然后彻底地重新本地部署和测试，把网站带到"可以发布"的状态。
项目背景和规则见 `docs/refine/v5/ONBOARDING.md`。所有记录写到 `docs/refine/v5/`。

1. **从头重新部署本地。**
   - 重新编译故事，确认结果与仓库一致（`git diff` 没有变化）。
   - 检查字体子集：`scripts/fonts/build-subsets.py --check`。
   - 完整构建 `dist`（包括搜索索引），用 `serve.mjs --dist` 起本地预览。
   - 依赖已经装好；如果真的需要重装或下载，先问用户。

2. **故事 review（全部 8 个栏目、书架上的 802 个故事）。**
   - **还该压缩的：** 继续找过碎、可以下架的故事，和本来是同一个事件、应该合并的故事。用
     `scripts/merge-stories.py` 和 `docs/refine/compress/decisions.json` 的格式。起源和银河天灾不合并。
   - **合并后的故事：** 读起来要像一个故事。标题、栏目、开篇、导读和章节顺序要一致；导读里不能再提到已经删掉的
     id，也不能有重复段落。
   - **原始脚本键：** 找出所有露出来的原始键，例如 `[GetXxx]`、`$xxx$`、`£`。能用项目自己的措辞（placeholder）
     解决的就解决，不能的记下来。
   - **断链：** 查找坏掉的跨故事链接，以及不可达的章节。
   - **标题和说明：** 每个故事都要有像样的标题和简介，中英两种语言都要有。
   - **分工：** 故事细节的精修按 onboarding 的 subagent 规则来，即 Haiku 并行、各自在私有副本里改；你负责抽查、
     对照游戏源文件，再合并。
   - **底线：** 游戏原文不改。

3. **UI review（所有界面和状态）。** 这一版可以打开浏览器：可以用 Playwright 截图，也可以用内置浏览器。
   - **要看的界面：**
     - 首页的档案长列和目录
     - 打开卡片、阅读器、选项、返回
     - 流程图（剧情地图）
     - 结局和"另一个入口"
     - 搜索
     - 博物天枢（含 3D）
     - 原声播放器
     - 语言切换和帝国档案
     - 加载、出错和离线状态
   - **要试的尺寸和模式：** 390 px 手机、844×390 横屏手机、平板、1366、1920，以及大屏缩放；减少动态模式；
     纯键盘操作；无障碍。
   - **目标：** 修掉不好看、不好读、太系统味或出错的地方；每处界面文字的改动都同时更新中英两种语言。

4. **充分测试（这一版用户明确要求，不用"轻量"）。**
   - **基础测试和审计：**
     - Node 测试和 Python 测试
     - 三个审计（`--strict`）
   - **本地 Chrome 浏览器检查：** 对本地构建跑 smoke 15/15，以及 HANDOFF 里列出的全部 V4 `verify-*` 套件：
     - prewarm、progress、search
     - museum、museum-viewer、effects
     - a11y
     - refine-reader、refine-chrome、refine-audio
     - reader-v4、reading-walk、all-docs
     - layout、layout-sweep
     - 在独立 GPU 上跑 ui-perf
   - **其他浏览器引擎：** 用 WebKit 跑一遍 smoke。
   - **处理结果：** 因为 v4.18.0 的压缩而过时的测试，改成测当前的数据。真正的失败就修掉。跑不了的检查写明原因。

5. **收尾。**
   - **文档：** 把 HANDOFF 的 "Current status" 更新为 v5（版本、故事数、测试数、限制）。
   - **记录：** 在 `docs/refine/v5/REPORT.md` 写清改了什么、每项检查的实际结果（命令和通过数）、还剩什么风险。
   - **发布说明：** 把 v5.0.0 的发布说明草稿写进 `docs/refine/v5/RELEASE-DRAFT.md`，不要改 `RELEASE` 文件本身。
   - **提交：** 全部提交并 push 到 `main`，确认 Archive CI 通过。

**完成条件：**
- 1 到 5 都做完，并有证据记在 `REPORT.md`。
- `main` 上 CI 通过。
- 本地完整测试全部通过；跑不了的检查已写明原因。
- 向用户报告，并问用户是否发布。

**用户说"发布"之前，不要改 `RELEASE`，不要部署。**
