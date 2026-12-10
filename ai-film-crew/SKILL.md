---
name: ai-film-crew
version: "2.2.0"
description: AI 影视多智能体剧组总控路由入口（MAGI-2 & Seedance 2.5 双引擎）。当用户发起剧本讲戏策划、影视分镜拆解、资产实图看片验收、MAGI-2 或 Seedance 2.5 提示词编译、双引擎 A/B 横评或首组成片复盘时自动启用，确保严格执行三层闭环与零报错硬门禁。
---

# AI 影视多智能体剧组总控入口（`ai-film-crew`）

> 本技能为跨客户端（Antigravity / Claude Code / GPT-Codex / WorkBuddy / DeepSeek Harness）通用总控入口；仅在影视策划、分镜、资产验收、视频提示词编译或成片复盘任务时生效。

## 一、三步铁律（严禁跳步）

1. **先定目标引擎**：若用户未指定视频引擎，先用一句话请其三选一：
   - **A. `MAGI-2`**（眼平 1.5m 空场景、4–30s 严格整数秒、双语 / 参考视频 / 已有视频局部编辑）
   - **B. `Seedance 2.5`**（45° 半空俯视空场景、4–30s 支持小数秒、图 30 / 音 10 高容量、原生 `{}`/`<>`）
   - **C. 先出通用《导演视听分镜案.md》**（定稿后再选单引擎或双引擎 A/B 横评）
2. **全量必走三层闭环（严禁跳过上游与中游）**：
   - **阶段 1 · 上游审计（`jiangxi-meishu-canmou`）**：长剧（≥2 集或 ≥4 场）走完整讲戏；单场或 ≤3 场短片自动走其「短片极简审计模式」；无论长短均必附**「剧组下游交接硬约束台账」**。
   - **阶段 2 · 中游分镜（`director-beat-designer`）**：承接硬约束台账产出《导演视听分镜案.md》（视框即世界律、空间物理守恒、原稿台词一字不改）；资产实图生成后执行模式 2「5 项看图闸门」，首组成片后执行模式 3 最小必要复盘。
   - **阶段 3 · 下游编译（`magi2-m2v-director` 或 `seedance25-m2v-director`）**：编写 `plan.json`（>12 组改用 `plan.base.json` + `groups/*.json` 无锁分片，长剧建议单轮只写 1 片 4–6 组以防长流超时），运行对应技能 `scripts/build.py` 校验并渲染交付。
3. **交付硬门禁**：
   - 严禁先下游后补上游；有台词必须附精确 `source_lines`（漏填 `build.py` 直接报 `ERROR`）。
   - 对照上游硬约束台账复核人物换装/伤势变体、道具归属、场景状态、轴线左右自洽，且 `build.py` **0 报错**后方可交付。

## 二、子技能与作战指南索引

- 上游讲戏审计：`jiangxi-meishu-canmou`（原作者：**ikoo**）
- 中游通用导演：`director-beat-designer`（审校方法参考：**Sensei斯基** `storyboard-analysis`）
- 下游引擎 A：`magi2-m2v-director`（编译脚本：`skills/magi2-m2v-director/scripts/build.py`）
- 下游引擎 B：`seedance25-m2v-director`（编译脚本：`skills/seedance25-m2v-director/scripts/build.py`）
- 完整多智能体派工与 A/B 横评流程见套件根目录 `WORKFLOW.md`。
