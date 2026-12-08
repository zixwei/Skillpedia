---
name: douyin-interest-card-studio
description: >-
  End-to-end production playbook for designing, building, verifying, and
  publishing high-craft Douyin Interest Cards (抖音兴趣卡) with interest-card-cli.
  Covers anti-AI-slop 1:1 physical-material visual design, multi-page landing
  architecture, algorithm-verified puzzle/content banks, MySQL persistence and
  anonymized leaderboards, physically synthesized tactile SFX, cultural lore
  cards, browser screenshot QA, and 11/11 publish-check readiness. Activate when
  building, redesigning, debugging, or shipping a Douyin Interest Card
  (抖音兴趣卡、兴趣卡落地页、interest-card-cli、棋牌残局卡、互动挑战卡、国学益智卡).
license: MIT
metadata:
  author: monster-echo
  version: 1.1.0
compatibility: >-
  Works with Antigravity, Claude Code, Cursor, Windsurf, Codex CLI, Gemini CLI,
  and all agents supporting the Agent Skills Open Standard (SKILL.md).
---

# /douyin-interest-card-studio — 抖音兴趣卡全流程实战工坊

将抖音兴趣卡从「立项选题 → 视觉定调 → 算法题库与音效 → 全栈研发 → 实机截图验收 → 11/11 全绿上架」沉淀为标准化、可复用的生产流水线。

> 沉淀自 10 张高质感抖音兴趣卡实战（反应力复古掌机、宣纸水墨汉字、黄花梨象棋残局、日本榧木围棋死活、宣纸竹简诗词飞花令，以及多 Agent 并发生产的麻将听牌大师、三国华容道、舒尔特专注力、绝对音感听音、紫檀老算盘）。

---

## 一、沟通与术语铁律

- 对创作者沟通时，统一只使用 **「兴趣卡」**、**「兴趣卡落地页」**，不暴露内部工程技术栈名词。
- 涉及正式提交审核（`publish submit`）前，必须先通过 `publish check` 全部检查项，并向创作者明示「版本号 + 名称 + 简介」，获得明确确认后再提交。

---

## 二、七阶段标准生产流水线

### Stage 1：环境与配额预检
1. **CLI 版本必查**：每次开工前执行 `interest-card-cli upgrade --check --json`，有新版先升级。
2. **Node 路径防 EPERM**：macOS 若默认命中只读 IDE 内置 Node，命令前统一前置 nvm Node 路径。
3. **创作者配额意识**：新账号默认上限 5 个活跃项目（成功发布 3 个到抖音 Feed 后自动提升至 9 个）。批量立项前先执行 `interest-card-cli list --json` 核查剩余配额，避免并发创建触发 `CARD_CREATE_NOT_ALLOWED` 或 `小程序创建数量达到上限`。
4. **坏沙箱止损**：`create --blank` 若出现初始化失败或 `AppID` / `CardAppID` 为空，立即止损，绝不在坏沙箱继续编码。

### Stage 2：视觉选型与去 AI 味（先画廊、后动工）
- 严禁默认使用「深蓝底 + 荧光青/紫发光」的廉价赛博 AI 味配色。
- 新卡立项前，先制作 **3~6 套实体材质对比画廊（HTML）** 让创作者直观选型。
- **实物题材 1:1 真实还原**：象棋（9×10 黄花梨实木盘 + 楚河汉界 + 立体车床木子）、围棋（榧木盘 + 云子）、掌机（暖琥珀机械键）、算盘、麻将等，核心交互区必须 1:1 还原真实比例与材质细节。
- 详细视觉与交互规范见 [references/visual-and-ux-rules.md](references/visual-and-ux-rules.md)。

### Stage 3：素材生成与平台资产准备
1. 生成 **16:9 横版主视觉图**（无文字、无水印、画面中心留白克制，适配竖屏羽化拼接）与 **1:1 方形图标**（高对比度单主体，无多余小字）。
2. 使用 Node DSP + `ffmpeg` 离线物理声学合成 **4~6 组逼真短交互音效 MP3**（2~17 KB，如选子、落子、吃子、错按、将军、胜利），参考 [references/sfx-synthesis-guide.md](references/sfx-synthesis-guide.md) 与 [scripts/synth_sfx_demo.mjs](scripts/synth_sfx_demo.mjs)。
3. 将 `16:9 主图`、`1:1 图标` 与 `sfx/*.mp3` 放入 `upload-assets/` 并 `push`，通过一次平台 `reply` 并行完成：
   - 查询实际 `DATABASE_TYPE` 并开通 MySQL（`rds_mysql`）；
   - 按 9:16 背景图流程提取 `PrimaryColor` → 拼接 1440×2560 竖屏背景 → 上传获取 `CardBackgroundUrl`；
   - 上传 `appIcon` 与所有 `sfx/*.mp3` 获取永久 CDN 地址。
4. 写回永久 CDN 地址后，**立即删除 `upload-assets/`**。

### Stage 4：算法校验题库 + 持久化与排行榜
- **题库必须算法自检，拒绝白给题与雷同干扰项**：
  - 棋类/益智题库：必须用本地规则引擎 + 极小极大/BFS 搜索验证（拦截非法开局、剔除白给一步杀、锁定唯一解/窄解与明确步数）；**若上游已提供预校验题库 JSON，自检脚本只做 O(1) 几何与规则抽检，禁止在 Node 脚本中重跑指数级 BFS 导致超时卡死**。
  - 文字/诗词题库：自动剔除视觉雷同干扰项（如 `囗/口`、`日/曰`、`土/士`、`王/玉`），确保字符不重叠。
- **紧凑题库 + MySQL 状态分离架构**：
  - 百级残局库或千级字库以紧凑静态 TS 模块随服务端编译（几十至百余 KB，零大 SQL 迁库风险）。
  - MySQL 专注持久化用户档案、已解集合与排行榜联合索引，使用匿名化称号（如 `棋士·A3F2` / `墨客·8C19`）规避 UGC 昵称合规风险；**严禁在 SQL 中使用 `LIMIT ?` 占位符**（必须强校验为安全正整数后拼字面量 `LIMIT ${safeLimit}`）。
  - **音效播放规范**：`createInnerAudioContext` 只认公网 HTTPS URL 或临时路径，**严禁传入 `data:audio/...;base64,...`**（本地阶段可走后端音频路由并预留 CDN 覆盖位，上云后切换永久 CDN）。
- 详细数据与架构规范见 [references/data-and-leaderboard.md](references/data-and-leaderboard.md)。

### Stage 5：兴趣卡面 + 多页落地页开发
- **兴趣卡面（3 秒开玩 + 无限复玩闭环）**：
  - 首屏即可直接互动，包含干扰项/生命值/倒计时、连击加分、段位印章、一键「再来一轮」，结算自动静默上报云端。
  - CSS 严守 Lynx 规范：写完整三值 `flex: 1 1 0;`，避免不受支持的 `aspect-ratio` 与复杂阴影；仅保留唯一 FMP 标记。
- **兴趣卡落地页（多页架构，拒绝单页堆砌）**：
  - `pages/index/index`（大厅）：生涯段位印鉴面板 + 3 张模式入口卡 + 底部三栏切换（**全服排行榜 / 谱库图鉴 / 近期战绩**）。
  - `pages/play/index`（独立全屏实战页）：通过 `navigateTo` 进入，**严禁自绘第二枚返回键**（依赖原生左上角 `<`），深色页面必设 `navigationBarTextStyle: 'white'`。
  - **底部消灭留白**：在核心交互区下方增加**「文化典故 / 棋诀 / 科学原理」**卷轴卡片，拉高停留与分享欲。
  - **防挤压铁律**：头部左侧标题加 `min-w-0 flex-1` + `truncate`，右侧所有胶囊按钮加 `shrink-0 whitespace-nowrap`。
  - **校验避坑**：页面不写 `text-[10px]` 等任意字号（统一 `text-xs` 起步）；输入框封装到 `@/components/ui/input`；底栏主按钮文案 ≤ 6 字；`feed/feed-card.json` 必配 `BgmConfig`（游戏类默认 `auto_play: true / landing_behavior: "continue" / bgm_ducking_volume: 0.2`，听音/音感类例外设 `auto_play: false / landing_behavior: "pause"`）。

### Stage 6：校验、实机截图目检与审美评审
1. 新增落地页路由后，必执行 `interest-card-cli dev restart --json` 加载新路由。
2. 执行 `node scripts/audit-card.mjs <project-dir>`（本地 15 项红线一键总控自检）与 `interest-card-cli verify --json`，确保零错误、数据库迁库成功、前后端路由一致。
3. 使用 `interest-card-cli browser snap` 采集 **整卡（`card`）、卡面（`face`）、落地页大厅（`landing`）、独立实战页（`pages/play/index`）** 截图并逐张肉眼检查：
   - 无文字截断、无按钮换行裂开、无双返回键、无大面积空白、无错误干扰项。

### Stage 7：基础信息补齐与 11/11 发布前检查
1. 补齐 `appName`、`summary`、`appIcon`、`scenes`（`sidebar,feed,search`）、**5 个纯中文搜索别名**、**5 个动宾结构搜索标签**并回读确认。
2. 执行 `interest-card-cli publish check --json`，确认 **11/11 全绿（`canSubmit: true`）**。
3. 向创作者汇报预览链接、版本号、名称简介与实机验收结论，确认后再执行送审。
4. 完整排障与命令速查见 [references/publish-and-troubleshooting.md](references/publish-and-troubleshooting.md)。

---

## 三、参考资料导航

- [references/visual-and-ux-rules.md](references/visual-and-ux-rules.md) — 视觉质感、多页架构、BGM/SFX 与移动端防挤压规范
- [references/data-and-leaderboard.md](references/data-and-leaderboard.md) — MySQL 表结构模板、算法题库自检与匿名排行榜设计
- [references/sfx-synthesis-guide.md](references/sfx-synthesis-guide.md) — 物理声学合成逼真短音效与预缓存播放方案
- [references/publish-and-troubleshooting.md](references/publish-and-troubleshooting.md) — CLI 常用命令、配额管理与高频报错排障清单
- [references/multi-agent-orchestration.md](references/multi-agent-orchestration.md) — 多 Agent（如 DeepSeek Harness）并发批量生产编排、`feed-card.json` / `basic-info.json` 标准模板与 v1.1 防踩坑铁律
- [scripts/audit-card.mjs](scripts/audit-card.mjs) — 15 项红线一键自动化总控审计脚本（支持单卡与批量目录）
- [scripts/synth_sfx_demo.mjs](scripts/synth_sfx_demo.mjs) — 可直接运行的实木/机械/古琴短音效合成脚本
