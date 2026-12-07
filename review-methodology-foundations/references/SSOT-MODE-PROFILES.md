---
ssot_id: SSOT-MODE-PROFILES
version: 2.0.0
last_updated: 2026-06-23
authority: Decisional
layer: 1.C

references:
  hard_dependencies:
    - SSOT-LIFECYCLE-12-PHASES
    - SSOT-REVIEW-TYPES
  boundary_partners: []
  weak_references:
    - SSOT-EXPERT-METHODOLOGY-INSIGHTS

cross_layer_consumers:
  - skill: systematic-review
    stage: L3
    action: 严格 vs 学习 vs 监督模式选择 + 学习模式 5 简化点披露 + 监督模式 7 签核点强制门 + 监督披露
  - skill: meta-analysis
    stage: L3
    action: 严格 vs 学习 vs 监督模式选择 + 监督模式 7 签核点强制门 + 监督披露
  - skill: field-overview-review
    stage: L3
    action: 整合 vs 范围路径 + 模式选择
  - skill: field-evolution-review
    stage: L3
    action: 叙述 vs 元叙事路径 + 模式选择
  - skill: literature-set-review
    stage: L3
    action: 路径 A 整合 / 路径 B 叙述模式
  - skill: theoretical-review
    stage: 不区分模式
    action: 仅按理论形态选择
  - ssot: SSOT-EXPERT-METHODOLOGY-INSIGHTS
    section: 维度 4
    purpose: 学习模式现实约束的方法论理由

purpose: 严格模式（Strict, 发表/投稿）、学习模式（Learning, 课程/初学）、监督模式（Supervised, AI 初编 + 人在 7 签核点决策审核达发表级）三模式的完整对照：定义、适用场景、12 阶段差异矩阵、7 综述类型 × 2 质量基线 Tier 子集、监督模式 7 签核强制门、披露规则。
boundary: |
  本 SSOT 覆盖**模式选择 + 12 阶段差异矩阵 + 监督模式 7 签核门叠加规则**（L3 阶段产物）；不覆盖具体阶段执行（见对应 Layer 1.B SSOT），也不覆盖 7 签核门的**运行时操作契约**（触发时机/产物路径/preflight 命令/缺签阻断/硬检查/上限规则 → 见 `review-methodology-foundations/references/SUPERVISED-MODE-GATES.md`）。
  监督模式**继承严格模式的 Tier 子集**作为方法学基线（不新增 §4 矩阵行），额外在 7 个不可逆点叠加人审强制门。
  theoretical-review 不区分模式（按理论形态选择），本 SSOT 不需加载。
---

# SSOT-MODE-PROFILES：严格 / 学习 / 监督 三模式 完整对照

> **使用判定**：此 SSOT 在以下任一条件成立时由综述 Skill 主动加载：
> (1) 主 Agent 在 L3 阶段需要决定严格 vs 学习 vs 监督模式（SR/MA/LS/FO/FE 适用）
> (2) 学习模式简化点披露原文（应用 C4 模板）
> (3) 中途调整模式（升级 / 降级 / 切换监督）的判定规则
> (4) 监督模式下需要在 7 个不可逆签核点叠加人审强制门（门的运行时操作契约见 SUPERVISED-MODE-GATES.md）
> theoretical-review 不区分模式，本 SSOT 不需加载。

> **何时该读 / 读完回到哪**：
> - **何时该读**：主 Agent 在 L3 启动模式决策读；中途升降级模式时回读
> - **读完回到哪**：回到本 Skill SKILL.md §3 → 落盘 `decisions/03_mode_decision.md` → 派发 §4 各阶段 SubAgent

## 目录（TOC）

- [§0 用途与读法](#0-用途与读法)
- [§1 三种模式定义](#1-三种模式定义)（§1.1 严格 / §1.2 学习 / §1.3 根本区分 / §1.4 监督）
- [§2 模式切换决策](#2-模式切换决策)
- [§3 12 阶段差异矩阵](#3-12-阶段差异矩阵)（§3.4 监督模式 7 签核门叠加）
- [§4 7 类综述 × 2 质量基线 → Tier 子集（14 行）](#4-7-类综述--2-模式--tier-子集14-行)
- [§5 学习模式的"快速但合规"路径](#5-学习模式的快速但合规路径)
- [§6 模式披露规则（强制）](#6-模式披露规则强制)（§6.6 监督模式 7 签核披露）
- [§7 与 BENCHMARK_STANDARD §4 Tier 分级的对接](#7-与-benchmark_standard-4-tier-分级的对接)
- [§8 版本与维护](#8-版本与维护)

---

## 0. 用途与读法

### 0.1 本 SSOT 的角色

本文件是综述方法论"严格模式 / 学习模式 / 监督模式"三路径的**单一事实来源**。它给出：
- 每种模式的精确定义与适用场景
- 12 阶段在两种质量基线（严格 / 学习）下的具体差异（什么必做、什么简化、什么跳过）
- 7 类综述 × 2 质量基线共 14 行的 Tier 1（必做）/ Tier 2（推荐）/ Tier 3（可选）清单
- **监督模式**：严格模式 Tier 子集的方法学完整度 **+** 人在 7 个不可逆点（SP1-SP7）做结构性强制门决策审核（见 §1.4 + §3.4）
- "快速但合规"路径的边界——学习模式不等于"无规范"
- 强制披露规则——产出归口于哪种模式必须显式声明（监督模式的天然披露载体 = 7 签核记录，见 §6.6）

**所有 6 类综述 Skill** 在面对用户场景时，必须按本 SSOT 决定走严格 / 学习 / 监督哪种模式，并把对应的 Tier 子集作为该 Skill 的工作流骨架。监督模式继承严格模式的 Tier 子集作为方法学基线，额外叠加 7 签核强制门——它不改"做什么"，改"谁在关键点签核 + 怎么强制"。

### 0.2 与其他 SSOT 的边界

| SSOT | 角色 |
|---|---|
| **SSOT-LIFECYCLE-12-PHASES** | 12 阶段的阶段定义、输入输出、质量门槛——本 SSOT 不重定义阶段，只规定每阶段在严格/学习两质量基线下做哪些 + 监督模式在 5 阶段叠加 7 签核门（§3.4）|
| **SSOT-REVIEW-TYPES** | 7 类综述的内涵与决策树——本 SSOT 引用其分类，给出每类的严格/学习 Tier 子集（监督模式继承严格行）|
| **SSOT-EXPERT-METHODOLOGY-INSIGHTS** 维度 4.1+4.4 | 模式存在的**理由**（心理学研究生现实约束 + 课程截止时间紧）——本 SSOT 提供具体**清单** |
| **BENCHMARK_STANDARD** | 44 条基准 B-001~B-044 + Tier 1/2/3 分级——本 SSOT 引用具体 B 编号，把基准对接到模式与综述类型 |

**冲突解决规则**：本 SSOT 的双模式清单与 BENCHMARK_STANDARD §2.2 类型最低 Tier 1 子集冲突时，BENCHMARK_STANDARD 的"严格模式 Tier 1 子集"以 BENCHMARK_STANDARD 为准；学习模式的简化是本 SSOT 的判断（依据 Phase 4 CONSIDERATIONS §九 J9 + 折衷 1），与 BENCHMARK_STANDARD 不冲突。

### 0.3 读法建议

- **用户**：先读 §1 模式定义（§1.1 严格 / §1.2 学习 / §1.4 监督）→ §2 决策树定位自己适合哪种模式
- **Skill 设计者**：读 §3 差异矩阵 + §4 找到目标综述类型的 Tier 清单 + §6 披露规则；监督模式额外读 §1.4 + §3.4 + §6.6 + SUPERVISED-MODE-GATES.md
- **Skill 评审者**：用 §3 + §4 + §7 作为审计基线，确认 Skill 在严格 / 学习两基线都覆盖了对应 Tier 1；监督模式额外确认 7 签核门已接进工作流（§3.4）
- **教授诉求场景（AI 初编 + 人 check 达发表级）**：直接读 §1.4 监督模式 + §3.4 7 签核门 + §6.6 披露
- **首次接触本 SSOT**：跳读 §1 + §2 + §6（披露规则）即可建立基本认知

---

## 1. 三种模式定义

> 严格模式（§1.1）与学习模式（§1.2）是两条**质量基线**，区别在"做多完整的方法学"。监督模式（§1.4）不是第三条质量基线——它**继承严格模式的方法学完整度**，区别在"谁在关键点拍板 + 怎么把人审强制住"。三者的根本区分见 §1.3。

### 1.1 严格模式（Strict Mode）

**正式名称**：严格模式（Strict Mode）/ Publication-Quality Mode

**定义**：以"顶刊投稿基准 / 循证临床应用 / Cochrane 标准 / AMSTAR 2 High 置信度"为目标的综述执行模式。在 12 阶段中**全部覆盖** BENCHMARK_STANDARD §2.2 中对应综述类型的 Tier 1 强制子集，并尽可能补充 Tier 2 推荐项；只在被现实约束阻断时（如 MCP 不覆盖某数据库）显式披露并采用替代路径。

**典型适用场景**：
- 投稿 *Psychological Review* / *Psychological Bulletin* / *Journal of Clinical Epidemiology* / *Cochrane Database of Systematic Reviews* / *Annual Review of Psychology*
- 循证临床应用（指南制定、HTA 报告、临床决策）
- Cochrane 综述、JBI 综述
- 申请基金（NIH / NSFC / 国自然）需要的方法学严谨性
- 投稿《心理学报》《心理科学进展》并选择"元分析栏目"或"系统综述栏目"
- 学位论文的"文献综述章节"作为博士资格的核心审核内容

**质量目标**：
- AMSTAR 2 自评目标 ≥ Moderate（最好 High）
- ROBIS 总体偏倚判定 Low
- PRISMA 2020 27 条全部覆盖（系统/元分析）或 PRISMA-ScR 22 条（范围）
- 心理学场景：APA MARS（JARS-Quant Table 9）12 处差异全覆盖

**来源**：
- (BENCHMARK_STANDARD §1.1 Tier 1)
- (BENCHMARK_STANDARD §2.2 各综述类型 Tier 1 子集)
- (Cochrane Handbook v6.5 Ch.1-Ch.14 全部章节)
- (Phase 4 CONSIDERATIONS §1.2 决策点 OQ-2 选项 A：完整 PROSPERO 强制 / 选项 B：声明状态)

### 1.2 学习模式（Learning Mode）

**正式名称**：学习模式（Learning Mode）/ Educational-Use Mode

**定义**：以"课程作业 / 开题报告 / 学习方法论 / 时间预算 ≤ 1 周"为目标的综述执行模式。在 12 阶段中**保留科学合理性骨架**（PRISMA 流程图、纳入排除标准、引用真实性核查），但**简化或跳过**那些以人类团队、长周期、订阅多个数据库为前提的项目（GRADE / AMSTAR 2 / 完整双盲 / 6 月内更新检索 / PRESS 同行评审）。

**典型适用场景**：
- 研究生课程作业（"文献综述课"、"研究方法课"作业）
- 博士开题报告的文献综述章节
- 期末报告 / 学期论文
- 学习方法论本身（"我想知道系统综述怎么做"）
- 短期项目预研（决定是否值得做完整系统综述前的快速评估）
- 内部分享 / 读书会 / 实验室周会汇报

**质量目标**：
- 不要求达到 AMSTAR 2 Moderate
- 不要求达到 PRISMA 2020 全 27 条
- **要求**：报告标准核心子集（PRISMA 2020 8-10 条核心 + APA 7 写作规范）
- **要求**：引用真实性 100%（绝不允许编造文献）
- **要求**：方法局限性显式披露（§6 规则）

**关键边界**：学习模式 ≠ 不规范。它的简化必须满足三条硬约束：
1. **保留 L1+L2+L11**：综述类型识别、研究问题构造、按报告标准写作三个核心阶段不可降级
2. **保留 PRISMA 流程图**（系统/范围/元分析路径）：是综述与"读书笔记"的最小区分
3. **强制披露简化点**：每个简化项必须在综述末尾"Method Limitations" 部分逐条列出

**来源**：
- (Phase 4 CONSIDERATIONS §九 J9：试图一次解决所有问题——保持任务粒度的相反面，给学习模式留出 escape hatch)
- (RECONSTRUCTION_BLUEPRINT §8.3 折衷 1：完整 PRISMA 流程对学生用户可能过重，提供双路径)
- (SSOT-EXPERT-METHODOLOGY-INSIGHTS 维度 4.1 + 维度 4.4：心理学研究生现实约束 + 课程截止时间紧)

### 1.3 三模式的根本区分

> 监督模式列读法：监督模式**继承严格模式的方法学基线**（"质量基线 / 报告标准强度 / 预注册 / GRADE·AMSTAR 2"四行与严格同），它新增的是"人的角色 / 团队规模 / 披露"三行——把人从"最后验收一次"换成"7 个不可逆点各做一次结构性强制门决策审核"。

| 维度 | 严格模式 | 学习模式 | 监督模式（§1.4） |
|---|---|---|---|
| **目标** | 投稿合规 / 循证应用 / 学位审核 | 学习方法论 / 课程交付 / 短期决策 | 达发表级 + 人对每个关键判断把关、确保不出错（教授诉求"AI 初编 + 人 check"）|
| **人的角色** | 全 LLM 双编排 + LLM 仲裁，人最终验收一次 | 单 LLM + 随机/抽样人工核查 | **AI 干粗活 + 人在 7 个不可逆签核点（SP1-SP7）做决策审核**（结构性强制门，缺签阻断下游）|
| **质量基线** | BENCHMARK_STANDARD §2.2 Tier 1 全覆盖 | Tier 1 核心子集（保留科学合理性骨架） | **继承严格 Tier 子集全覆盖**（方法学完整度同严格）|
| **时间预算** | 数月（系统综述）至 1-2 年（元分析）| 1-7 天 | 同严格量级，但人的关键判断集中在 7 签核点（共情案例规模 ≈ 5-8 个工作时段，非数百小时重做）|
| **团队规模假设** | 2-4 人协作 / LLM 双 SubAgent + 仲裁 | 1 人 / 单 SubAgent + 抽样人工核查 | **AI 干粗活（LLM 双 SubAgent + 仲裁）+ 1 个人在 7 签核点拍板**|
| **数据库覆盖** | 4+ 学科核心库 + 灰色文献 | 学校订阅 + MCP 库（≥ 2 库） | 同严格（继承严格基线）|
| **报告标准强度** | PRISMA 2020 全 27 条 | PRISMA 8-10 核心 + APA 7 | 同严格（PRISMA 2020 全 27 条）|
| **预注册** | 强烈推荐（Tier 1 系统/范围/元分析）| 跳过（声明状态即可） | 同严格（强烈推荐）|
| **GRADE / AMSTAR 2** | Tier 1（系统/元分析） | 跳过 | 同严格（Tier 1）|
| **披露要求** | PRISMA-S 16 项 + 协议偏离记录 | "Method Limitations" 章节逐条列出简化点 | 严格披露 **+ 监督披露**："哪些步 AI 做、人在 7 签核点各审了什么"（7 签核记录即天然披露载体，见 §6.6）|

---

### 1.4 监督模式（Supervised Mode）

**正式名称**：监督模式（Supervised Mode）/ Human-in-the-Loop Publication Mode

**定义**：监督模式 = **严格模式对应综述类型 Tier 子集的方法学完整度**（§4 各类型"严格"行作为方法学基线，不降级）**+** 人在 **7 个不可逆签核点（SP1-SP7）**做**结构性强制门决策审核**。它把"人审"从严格模式的"最后验收一次"改为"7 个不可逆点各审一次，每次审一张为它定制的审核卡"。AI 干粗活（检索、双盲筛选、双人提取、跑 R、出图、初编），人只在机器判不了的关键判断点拍板。**本项目（元分析方法学 Skill 改造工程）的默认目标模式。**

**典型适用场景**：
- 教授诉求："AI 初编 + 人 check、确保不出错、达发表级"——既不接受顶刊场景的全自动（不放心 AI 一路跑过关键判断），也不接受课程场景的随机抽查（达不到发表级）
- 单个研究者 + AI 协作产出**可投稿**的系统综述 / 元分析，但要对每个不可逆决策亲自把关
- 实验室用 AI 加速元分析、同时保留"每个关键判断有人签字担责"的可追溯链
- 不适用场景：纯顶刊全自动流水线（用严格模式）/ 课程练手随机抽查（用学习模式）

**质量目标**：
- 达**发表级**（方法学完整度 = 严格模式同综述类型 Tier 1 全覆盖，质量目标继承 §1.1：AMSTAR 2 ≥ Moderate / PRISMA 2020 全 27 条 / 心理学 APA MARS 全覆盖）
- **7 个签核点全部留痕、可披露**——每个不可逆决策有"谁在何时审了什么、接受还是打回"的记录（§6.6）

**关键边界（监督模式之所以是"真监督"而非"假门"的两条不变量）**：

1. **签核是结构性强制门，不是 prompt 提醒**。每个签核点的裁决落进 `decisions/` 对应 gate artifact 的 `user_signoff.status`（signed/rejected）。下游阶段启动前由 **preflight 脚本读它**：缺签 / pending / rejected → **preflight 退出码 ≠ 0，下游被阻断、根本启动不了**。"有个口让人审一下"但下游不读它 = 假门——监督模式不允许假门。门的运行时操作契约（每门触发时机 / 产物路径 / preflight 命令 / 缺签阻断哪个下游阶段 / 硬检查触发器 / 上限规则）见 **`review-methodology-foundations/references/SUPERVISED-MODE-GATES.md`**。

2. **两边都不过拟合（平衡原则）**。监督模式既不"处处拦人审"（绿档字段免审、双盲一致项自动放行、κ/ICC 判 pass 且无红灯则无人审队列、可逆中间产物不设门），也不"放任 AI 自动跑过关键判断"（7 个不可逆冻结点、双提取分歧 / 低置信 / 关键数值 / 红档字段必审、统计红黄灯必审）。**能让 AI 自审一路过的就放手，关键判断点才设"真能审"的门。** 同时每个签核点的待审条目数**设上限**——超限不是把长清单甩给人，而是收紧上游过滤（提高 AI 置信阈值 / 增派 AI 预处理），防止人在长清单前变成橡皮图章（automation complacency）。

> 监督模式与严格模式的关系可一句话概括：**监督模式 = 严格模式（同样的方法学完整度）+ 人在环 7 个不可逆点的强制门**。它不新增 §4 的 Tier 子集矩阵行（继承严格行），叠加的是 §3.4 的 7 签核门。
>
> 7 签核点 × 对应阶段 × 审核产物 × 人拍板什么，详见 §3.4；门的运行时操作契约（preflight 命令 / 缺签阻断 / 硬检查）见 SUPERVISED-MODE-GATES.md。

**来源**：
- (doc 13 §4 监督模式作为第三模式嵌入 + doc 13 §2 7 签核点 × 审核产物目录)
- (项目目标 A2 监督模式 + 审核体验 7 条北极星 + 平衡原则)
- (RAISE 框架：AI 辅助综述要求人类监督 + 透明披露 + 最终责任在人——见 §6.6)
- (BENCHMARK_STANDARD §2.2 严格模式 Tier 1 子集，作为监督模式的方法学基线)

---

## 2. 模式切换决策

### 2.1 用户场景 → 推荐模式 决策表

下表给出常见用户陈述对应的推荐模式。Skill 在触发时若用户未显式声明模式，使用此表做主动询问。

| 用户陈述特征 | 推荐模式 | 备注 |
|---|---|---|
| "我要投 *Psychological Bulletin*" | 严格 | 顶刊场景 |
| "我准备投《心理学报》元分析栏目" | 严格 | 中文顶刊；附"心理学报论文自检报告" |
| "我做 Cochrane 系统综述" | 严格 | 必走 PRISMA 2020 + GRADE + AMSTAR 2 |
| "我做博士论文文献综述章节" | 严格 | 学位审核 |
| "课程作业要求做一个文献综述" | 学习 | 课程场景 |
| "开题报告需要 5000 字综述章节" | 学习 | 时间紧 + 非投稿 |
| "我想了解 [某主题] 的研究现状" | 学习 | 探索性需求 |
| "下周 deadline，需要快速综述" | 学习 | 时间约束 |
| "我想学怎么做系统综述（用真实题目练手）" | 学习 | 学习方法论 |
| "我要写 Annual Review 的章节" | 严格 | 顶刊邀稿 |
| "我做 HTA 报告 / 临床指南" | 严格 | 循证应用 |
| "我做实验室年度综述报告" | 学习 | 内部用途 |
| "要发表级，但每个关键判断我要亲自把关 / 不放心 AI 全自动" | **监督** | 教授诉求：AI 初编 + 人 check |
| "AI 帮我做，但我要在每个不可逆的点签字确认" | **监督** | 7 签核点决策审核 |
| "导师/教授要求 AI 初编、人逐点 check 后再投" | **监督** | 发表级 + 人在环强制门 |
| "我想用 AI 加速元分析，但不能让它在关键步骤自己拍板" | **监督** | 既要效率又要把关 |
| 用户未明示场景 | 询问 | Skill 必须主动问"投稿全自动（严格）/ 投稿但人逐点把关（监督）/ 学位 / 课程 / 探索？" |

### 2.2 模式判断算法（Skill 内部）

```
[Skill 启动]
   ↓
用户是否显式声明模式？
   ├── 是 → 直接采用
   └── 否 ↓
       ↓
用户陈述含 "人在/逐点 check" / "亲自把关" / "不放心 AI 全自动" / "AI 初编+人审"
        / "每个关键点签字" + 发表级目标？
   ├── 是 → 监督模式（默认）+ 询问确认
   └── 否 ↓
       ↓
用户陈述含投稿期刊名 / "学位论文" / "Cochrane" / "HTA" / "临床指南"？
   ├── 是 → 严格模式（默认）+ 询问确认
   │        （并主动提示：如希望逐点亲自把关每个不可逆决策 → 监督模式）
   └── 否 ↓
       ↓
用户陈述含 "课程" / "作业" / "开题" / "学习" / "deadline" / 时间紧暗示？
   ├── 是 → 学习模式（默认）+ 询问确认
   └── 否 ↓
       ↓
显式询问用户："这是用于 ① 投稿/学位、AI 全自动后人最终验收一次（严格模式），
              ② 投稿/学位、但人在 7 个关键点逐一把关达发表级（监督模式），
              还是 ③ 课程/学习（学习模式）？"
```

> 严格 vs 监督的区分线：两者方法学完整度相同（都达发表级）；**监督模式把"最后验收一次"换成"7 个不可逆点各做一次结构性强制门决策审核"**。当用户既要发表级、又不愿让 AI 在关键判断点自己拍板时，选监督模式。

### 2.3 模式可升级 / 不可降级

- **学习 → 严格**（升级）：允许。用户在学习模式产出后决定投稿，必须重新走严格模式（不能在学习模式产出基础上"补做"——L3 预注册必须在执行前；事后注册无效）
- **严格 → 学习**（降级）：不允许在已启动严格模式中切换。如时间预算不足，应停止严格模式，重新以学习模式启动新任务
- **严格 ↔ 监督**：两者方法学完整度相同（同为发表级），可视作**监督模式 = 严格模式 + 人在环 7 个不可逆点的强制门**。从严格切到监督，本质是在既有严格工作流上**叠加 7 签核强制门**（不降 Tier，只加门）——只要尚未越过签核点对应的不可逆阶段即可切入；越过的不可逆点（如已放量提取）无法回补该点的签核留痕。从监督切到严格（撤掉强制门）在方法学上无损，但会丢掉"逐点把关可披露"这一监督模式的核心价值。
- **学习 → 监督**（升级）：等同"学习 → 严格"（先补足严格方法学基线）再叠加 7 签核门，受同样的不可逆约束。
- **理由**：严格模式的 L3 预注册、L4 PRESS 评审、L8 双盲 RoB 等环节不可逆（事后补做无方法学价值）；混合两种模式的中间产出会导致披露困难；监督模式的 7 签核门同样设在不可逆冻结点（北极星#7：可逆性定门），越过的点无法回补签核。

### 2.4 中途调整模式的规则

如果用户在执行过程中提出"想从学习模式升级到严格模式"：

| 已完成阶段 | 升级可能性 | 操作 |
|---|---|---|
| 仅 L1+L2 | 完全可升级 | 启动 L3 预注册，按严格模式继续 |
| L1-L4 已完成 | 部分可升级 | L3 注册时声明"事后注册"（影响 AMSTAR 2 项 2）+ 重新执行 PRESS |
| L1-L7 已完成 | 难以升级 | 双盲筛选/双人提取需重做；考虑保留为学习模式产出 |
| L1-L9 已完成 | 不建议升级 | 升级成本接近重做；明确告知用户 |

---

## 3. 12 阶段差异矩阵

下表逐阶段说明严格模式与学习模式的具体差异。**列 4 "学习模式简化为"** 不等于"省略"——保留的部分是科学合理性骨架，省略的是以理想环境为前提的项目。**列 5 "学习模式跳过"** 是完全不做，但必须在最终披露中声明。

### 3.1 L1-L6（前 6 阶段）

| 阶段 | 严格模式做什么 | 学习模式简化为 | 跳过 | 引用基准 |
|---|---|---|---|---|
| **L1 类型识别** | 7 类决策树 + Cooper 1988 六维度归类 + 已有综述差异化论证 + PROSPERO/Cochrane Library 检索同主题协议 | 7 类决策树（用 SSOT-REVIEW-TYPES §2 五问完成）+ 简短差异化论证 | 跳过：已有综述穷尽检索 | (B-001 Tier 1) |
| **L2 PICO 构造** | 完整 14 框架决策 + 每 P/I/C/O 操作化定义 + 假设三分（primary/sec/exp，心理学）+ Cochrane 三层 PICO（Review + Synthesis + Included） | PICO/PCC/SPIDER 任选其一 + 每组件一句操作定义 + 假设单层（心理学场景仍需三分） | 跳过：Cochrane 三层 PICO 中的 Synthesis PICO 与 Included PICO（保留 Review PICO 即可） | (B-002 Tier 1) (B-003 心理学 Tier 1) |
| **L3 预注册** | PROSPERO / OSF Registries / "预见" 完整 PRISMA-P 17 项 + 检索式草稿 + 协议公开访问 | **跳过整个注册流程**，但**必须**在 L11 显式声明"未注册"（B-005） | 跳过：PRISMA-P 17 项填写、注册库选择、注册号获取 | (B-004 Tier 1 系统/范围/元分析) (B-005 心理学顶刊 Tier 1) |
| **L4 检索策略** | 数据库 4+ 库 + 6 步同义词扩展 + 主题词（MeSH/APA Thesaurus/Emtree）+ 自由文本 + 完整布尔逻辑 + PRESS 同行评审 + 检索更新 | 数据库 ≥ 2 库 + 自由文本同义词扩展 + 简化布尔（AND/OR + 嵌套）+ 引用追踪 1 轮 | 跳过：PRESS 同行评审、主题词系统、检索更新（B-014） | (B-006/B-007/B-008/B-009/B-014 Tier 1) |
| **L5 检索执行** | PRISMA-S 16 项全部 + 命中数记录 + 灰色文献（学位/试验注册/预印本/政府报告/专家咨询）+ 引文追踪 ≥ 2 轮 | PRISMA-S 8 项核心（信息源 1+2、检索式 8、限制 9、检索日期 13、命中数 15、去重 16）+ Google Scholar 灰色文献追加 | 跳过：试验注册、政府/HTA 报告、专家咨询、引文追踪迭代终止规则 | (B-010/B-011/B-012/B-013 Tier 1) |
| **L6 筛选** | 双盲标题摘要筛选 + 双盲全文筛选 + Cohen's κ + 第三方仲裁 SubAgent + PRISMA 流程图 + 排除全文及理由表 | 单 SubAgent 筛选 + 抽样 10-20% 人工核查 + 简化流程图（只画总数 / 去重 / 筛除 / 纳入 4 节点）+ 排除主要原因汇总（不要求逐篇） | 跳过：完整双盲、Cohen's κ 计算（用"% agreement"代替）、逐篇排除理由 | (B-016/B-017/B-018 Tier 1) |

### 3.2 L7-L12（后 6 阶段）

| 阶段 | 严格模式做什么 | 学习模式简化为 | 跳过 | 引用基准 |
|---|---|---|---|---|
| **L7 数据提取** | 双人独立提取 8 类信息（报告/参与者/干预/结局/方法学/编码者特征 + 心理测量字段 + 元分析字段）+ Cohen's κ ≥ 0.7 + 缺失数据策略 + 联系作者 | 单 SubAgent + 关键字段优先（PICO + 主结局 + 样本量 + 设计 + 效应量数值/CI）+ 抽样核查 | 跳过：双人 κ、心理测量字段、moderator/mediator、与作者沟通 | (B-019/B-020 Tier 1) |
| **L8 RoB 评估** | 按设计选完整工具（RoB 2 全 7 域 + 信号问题 / ROBINS-I 全 7 域 / QUADAS-2 / SCED / COSMIN）+ 整体判定 + 与 GRADE 域 1 衔接 | 简化为 3-4 关键项："研究设计是否合适？"、"测量是否有信效度证据？"、"主要偏倚来源是什么？"、"对结论的影响估计？"——结果用"低/中/高"三级判定 | 跳过：完整信号问题、域内子项、 outcome 层级评估 | (B-021 Tier 1 系统/元分析) |
| **L9 综合分析** | 量化：FE/RE/RVE/三层 + 异质性 4 指标（τ²/I²/Q/PI）+ 出版偏倚 ≥ 3 种检验 + 心理学 8 议题（如适用）；质性：Popay 4 元素 / Thomas-Harden 3 阶段 / SWiM 9 项 | 量化：基础元分析（RE 模型 + I² + funnel plot）；质性：叙述综合（主题归纳 + 矛盾报告） | 跳过：RVE/三层、心理学 8 议题、PRISMA-S 出版偏倚 ≥ 3 种、p-curve/RoBMA、敏感性分析 | (B-023/B-024/B-025/B-026/B-027 Tier 1 元分析) |
| **L10 GRADE** | 完整 5 降级（RoB / Inconsistency / Indirectness / Imprecision / Publication Bias）+ 3 升级（Large effect / Dose-response / Plausible confounding）+ Summary of Findings 表 9 字段 | **跳过整个 GRADE 阶段** | 跳过：GRADE 全部、CERQual、SoF 表 | (B-030 Tier 1 系统/元分析) |
| **L11 写作** | PRISMA 2020 27 条全 + APA MARS（心理学）+ 注册声明 + 数据/代码可获取性 + JARS-REC（种族民族文化）+ 完整 24-27 模块 | PRISMA 核心 8-10 条（Title 1, Abstract 2, Introduction 3-4, Method 6+8+10+14, Results 16+19, Discussion 23-24a, Funding 25-26）+ APA 7 章节结构 + 简化的 Method Limitations 章节 | 跳过：PRISMA 全 27 条逐条核查、JARS-REC 完整、协议偏离记录 | (B-032/B-033/B-034 Tier 1) |
| **L12 自评** | AMSTAR 2 16 项 + 7 关键域 + 4 级置信度 / ROBIS 三阶段 + 中文期刊自检报告（如适用） | **跳过整个 L12** | 跳过：AMSTAR 2、ROBIS、期刊自检报告 | (B-022/B-035/B-036 Tier 2 系统综述) |

### 3.3 阶段差异的关键观察

1. **L1+L2+L11 在两模式下都是 Tier 1**——综述类型识别、研究问题构造、按报告标准写作是综述的"科学合理性骨架"，学习模式不可降级
2. **L3+L10+L12 在学习模式下完全跳过**——预注册、GRADE、AMSTAR 2 自评是高成本、严格模式独占的方法学要求
3. **L6 PRISMA 流程图在两模式下都保留**——这是综述与"读书笔记"的最小区分线
4. **L8 RoB 在学习模式下简化但不跳过**——保留对偏倚的最小敏感度，避免学习模式产出"无视偏倚"
5. **L9 综合方法在两模式下都强制**——但严格模式覆盖完整决策树（量化/质性/混合 + 心理学 8 议题），学习模式只走主路径
6. **L11 报告标准对接在学习模式下用核心子集**——8-10 条 PRISMA 核心确保最关键信息可复现，跳过的条目通过披露规则补偿

### 3.4 监督模式的 7 签核门叠加（不降 Tier，只加门）

监督模式**不修改上面的 12 阶段差异矩阵**——它的方法学完整度 = 严格模式 Tier 子集全覆盖（§3.1 + §3.2 的"严格模式做什么"列逐阶段照做，不简化、不跳过）。监督模式额外做的，是在 **5 个阶段叠加 7 个不可逆签核点的人审强制门**：

| 签核点 | 叠加阶段 | 触发时机 | 审核产物（gate artifact）| 人只拍板什么 | 缺签阻断的下游 |
|---|---|---|---|---|---|
| **SP1 检索+纳排冻结** | **L4** | 检索式定稿、种子召回测试后 | `decisions/04a_search_freeze_card.md` | 召回率够不够、纳排有无歧义 → 冻结 | L5 + L6 |
| **SP2 筛选分歧/抽样** | **L6** | 双盲筛选 + κ 算完 | `decisions/06a_screening_signoff.md`（+ 队列 `L6_human_review_queue.csv`）| 分歧项维持/改判、标准要不要细化 | L7 |
| **SP3 提取放量前校准** | **L7** | 正式提取前 | `decisions/07a_calibration_report.md` | 字段级一致率达标放量 vs 改 prompt 重校 | L7 放量 |
| **SP4 提取低置信全审** | **L7** | 放量后每批 | `decisions/07b_extraction_signoff.md`（+ 队列 `L7_human_review_queue.csv` + 数值核对卡 `L7_numeric_verify_*.md`）| 每条低置信/关键数值/分歧 ✓/✗改/?存疑 | L9.1 |
| **SP5 模型+异质性+依赖** | **L9** | L9.4/9.5/9.3 跑完 | `decisions/09.4_audit.md` + `09.5_audit.md` | 接受默认 RE、接受异质性处置路径 | L9.6 + L9.8 + L9.9 |
| **SP6 解读+调节+发表偏差+敏感** | **L9 / L11** | L9.6/9.8/9.9 跑完 | `decisions/09.6_audit.md` + `09.9_audit.md` + `L11_claims_vs_data.md` | 调节是否预设、PB 校正后结论取谁、主张是否超出数据 | L11 |
| **SP7 引用终审** | **L11** | 终稿出 | `L11_ref_verify_report.md` | 红项（疑幻觉引用）逐条核实/删 | 终稿交付 |

**门的两条工程不变量（与 §1.4 关键边界一致）**：

- **结构性强制门**：签核 = `user_signoff.status`（signed/rejected）落进上表 gate artifact。下游阶段派发前由 **preflight 脚本读它**——缺签 / pending / rejected → 退出码 ≠ 0、下游被阻断。**不是 prompt 提醒人审一下；是没签就启动不了。**
- **硬约束先于软评**（hard-constraints-before-soft-evaluation）：可复现性硬检查在主观签核**之前**评——审计包缺 sessionInfo / 退出码 ≠ 0 / 红灯（`RUN_*`/`DATA_*`，红灯由 R 算，北极星#2）/ κ<0.40（筛选 block 档）/ 种子召回率 < 100% 是二元 fail，直接阻断，不看签核状态。

**平衡（两边都不过拟合，北极星#4/#6/#7）**：上表只在 **7 个不可逆冻结点**设门（北极星#7 可逆性定门）；可逆中间产物不设门。每个签核点只把"机器判不了的"挑给人——绿档字段免审、双盲一致项自动放行、κ/ICC 判 pass 且无红灯则该点无人审队列；每点待审条目数设上限，超限收紧上游过滤而非把长清单甩给人（防橡皮图章）。

> 7 门的**运行时操作契约**——每门的完整 preflight 命令、缺签阻断的精确下游阶段、硬检查触发器真值表、审核面上限值、SP2/SP4 的 CSV 队列与伴生 markdown 签核门的关系——见 **`review-methodology-foundations/references/SUPERVISED-MODE-GATES.md`**。本 SSOT 只规定"监督模式在哪 5 个阶段叠加哪 7 个门、门的两条不变量与平衡原则"；门怎么跑由该操作契约承载。

---

## 4. 7 类综述 × 2 质量基线 → Tier 子集（14 行）

> 监督模式**不在本节新增矩阵行**——它继承本节"严格"行作为方法学基线（§1.4 + §3.4），额外叠加 §3.4 的 7 签核门。下表的"严格 / 学习"是两条**质量基线**。

下列 14 行清单按 BENCHMARK_STANDARD §1（44 基准 B-001~B-044）+ §2.2（类型最低 Tier 1 子集）+ §4（Tier 浮动规则）严格对接。每行给出"必做（Tier 1）/ 推荐（Tier 2）/ 可选（Tier 3）"三栏。

**符号约定**：
- B-XXX：基准编号（参见 BENCHMARK_STANDARD 附录 A）
- 必做 = 缺失即不合格
- 推荐 = 高质量综述应有
- 可选 = 顶级期刊场景额外加分

### 4.1 叙述综述（Narrative Literature Review）

| 模式 | 必做（Tier 1） | 推荐（Tier 2） | 可选（Tier 3） |
|---|---|---|---|
| **严格** | B-001（类型识别）+ B-005（预注册状态披露，顶刊场景）+ B-023（学界综合技术 Popay/Thomas-Harden）+ B-032（报告标准对接）+ B-033（APA 7，心理学场景）+ B-034（其他信息模块）+ B-036（核查清单） | B-002（PICO）+ B-006（多数据库）+ B-007（同义词+主题词）+ B-008（布尔逻辑）+ B-011（引文追踪）+ B-015（纳入排除标准）+ B-016（双重独立筛选）+ B-017（PRISMA 流程图）+ B-019（结构化提取）+ B-022（AMSTAR 2 / ROBIS 自评） | B-003（假设三分）+ B-004（预注册）+ B-009（PRESS）+ B-010（灰色文献）+ B-012（PRISMA-S 16 项）+ B-013（命中数）+ B-021（RoB 工具）+ B-030（GRADE） |
| **学习** | B-001 + B-023 + B-033（心理学场景）+ B-036（核查清单核心 8 项） | B-002 + B-015 + B-017（简化版）+ B-019 | 其余项作为"已知未做"在披露中声明 |

### 4.2 整合综述（Integrative Review）

| 模式 | 必做（Tier 1） | 推荐（Tier 2） | 可选（Tier 3） |
|---|---|---|---|
| **严格** | B-001 + B-002 + B-005 + B-006（多数据库）+ B-007 + B-008 + B-011（引文追踪）+ B-015（纳入排除）+ B-019（结构化提取）+ B-023（Whittemore 5 阶段）+ B-032（Whittemore 5 阶段报告）+ B-033（心理学场景）+ B-034 + B-036 | B-003 + B-004 + B-016 + B-017 + B-020 + B-021 + B-022 + B-030 | B-009 + B-010 + B-012 + B-013 + B-014 |
| **学习** | B-001 + B-002 + B-019（简化字段）+ B-023（Whittemore 4 阶段，跳过 critique 子步）+ B-033（心理学场景）+ B-036（核心条目） | B-006 + B-011 + B-015 + B-017（简化版） | 其余项披露中声明 |

### 4.3 范围综述（Scoping Review）

| 模式 | 必做（Tier 1） | 推荐（Tier 2） | 可选（Tier 3） |
|---|---|---|---|
| **严格** | B-001 + B-002（PCC）+ B-004（强制注册）+ B-005 + B-006 + B-007 + B-008 + B-013（命中数）+ B-015 + B-016 + B-017（PRISMA-ScR 流程图）+ B-018（排除研究及理由）+ B-019 + B-032（PRISMA-ScR 22 条）+ B-033 + B-034 + B-036 | B-009 + B-010 + B-011 + B-012 + B-014 + B-020 + B-022 + B-031（CERQual 如纳入质性） | B-021（critical appraisal 在 PRISMA-ScR 是可选）+ B-030（GRADE 非强制） |
| **学习** | B-001 + B-002（PCC 简化）+ B-015 + B-017（简化流程图）+ B-019 + B-032（PRISMA-ScR 核心 10 条）+ B-033 + B-036（核心条目） | B-005（声明未注册即可）+ B-006 + B-013 | 其余项披露中声明 |

### 4.4 系统综述（Systematic Review）

| 模式 | 必做（Tier 1） | 推荐（Tier 2） | 可选（Tier 3） |
|---|---|---|---|
| **严格** | B-001 + B-002 + B-003（心理学）+ B-004（强制注册）+ B-005 + B-006 + B-007 + B-008 + B-010（灰色文献）+ B-011（引文追踪）+ B-012（PRISMA-S 16 项）+ B-013 + B-014（6 月内更新）+ B-015 + B-016（双盲）+ B-017（PRISMA 2020 流程图）+ B-018（排除研究及理由）+ B-019 + B-020（双重独立提取）+ B-021（RoB 完整）+ B-023 + B-028（软件+代码，量化时）+ B-030（GRADE）+ B-032（PRISMA 2020 27 条）+ B-033（心理学场景）+ B-034 + B-036 | B-009（PRESS）+ B-022（AMSTAR 2 自评）+ B-035 | B-029（心理学 8 议题，元分析时）+ B-031（CERQual） |
| **学习** | B-001 + B-002 + B-006（≥ 2 库）+ B-008（简化布尔）+ B-015 + B-017（PRISMA 流程图核心 4 阶段）+ B-019（关键字段）+ B-021（简化 3-4 项）+ B-023 + B-032（PRISMA 核心 8-10 条）+ B-033 + B-036（核心条目） | B-005（声明未注册）+ B-007 + B-011 + B-013 | 其余项披露中声明（特别是 B-009/B-010/B-014/B-020/B-030/B-022） |

### 4.5 元分析（Meta-Analysis）

| 模式 | 必做（Tier 1） | 推荐（Tier 2） | 可选（Tier 3） |
|---|---|---|---|
| **严格** | 系统综述全部 Tier 1 + B-024（效应量）+ B-025（模型选择 FE/RE/RVE/三层）+ B-026（异质性 + 预测区间）+ B-027（出版偏倚 ≥ 3 种）+ B-028（软件+代码 OSF/GitHub）+ **心理学场景额外**：B-003 + B-029a-h（视场景）+ B-042（预注册披露）+ B-043（数据/代码可获取） | B-009 + B-022 + B-035 + B-044（z-curve / 复制率，纳入经典研究时） | B-031（CERQual，如混合方法） |
| **学习** | 系统综述学习模式 Tier 1 + B-024（基础效应量 d/g/r/OR）+ B-025（仅 RE 模型）+ B-026（仅 I² + funnel plot）+ B-027（funnel plot + Egger）+ B-028（软件+代码） | B-019（添加效应量字段）+ B-029e（moderator 预设 vs 事后） | 其余 B-029 子项 + B-044 在披露中声明 |

### 4.6 质性证据综合（Qualitative Evidence Synthesis）

| 模式 | 必做（Tier 1） | 推荐（Tier 2） | 可选（Tier 3） |
|---|---|---|---|
| **严格** | B-001 + B-002（PICo/SPIDER）+ B-006 + B-007 + B-008 + B-010（灰色文献）+ B-011 + B-013 + B-015 + B-016 + B-019 + B-021（CASP/JBI Qualitative）+ B-023（meta-ethnography / thematic synthesis / meta-aggregation）+ B-031（GRADE-CERQual 4 维度）+ B-032（ENTREQ 21 项 / RAMESES）+ B-033 + B-034 + B-036 | B-004 + B-005 + B-009 + B-012 + B-014 + B-017 + B-018 + B-020 + B-022 | B-029（不适用）+ B-030（不适用） |
| **学习** | B-001 + B-002（PICo 简化）+ B-015 + B-019（关键字段）+ B-021（CASP 10 项简化为 5 项核心）+ B-023（thematic synthesis 3 阶段简化为 line-by-line + 主题归纳）+ B-032（ENTREQ 核心 10 项）+ B-033 + B-036 | B-006 + B-011 + B-031（简化为高/中/低三级判定） | 其余项披露中声明 |

### 4.7 理论综述（Theoretical Review）

| 模式 | 必做（Tier 1） | 推荐（Tier 2） | 可选（Tier 3） |
|---|---|---|---|
| **严格** | B-001 + B-005（顶刊如 *Psychological Review* 强制声明预注册状态）+ B-023（理论建构与论证）+ B-033（APA 7 心理学场景）+ B-032（APA 7 写作规范）+ B-036 | B-002（适用时；理论综述常无 PICO）+ B-011（引文追踪以确保理论谱系完整）+ B-019（理论命题提取） | B-004 + B-006 + B-021（一般不适用） |
| **学习** | B-001 + B-023 + B-033 + B-036（核心条目） | B-002 + B-011 + B-019 | 其余项披露中声明 |

### 4.8 速查表（每行只标 Tier 1 数量）

| 综述类型 | 严格 Tier 1 数量 | 学习 Tier 1 数量 | 减少幅度 |
|---|---|---|---|
| 叙述综述 | 7 | 4 | -43% |
| 整合综述 | 14 | 6 | -57% |
| 范围综述 | 17 | 7 | -59% |
| 系统综述 | 25 | 11 | -56% |
| 元分析 | 30+ | 15+ | -50% |
| 质性证据综合 | 16 | 8 | -50% |
| 理论综述 | 6 | 4 | -33% |

学习模式平均缩减 50% 左右的 Tier 1 工作量；这正是"快速但合规"的边界——保留科学合理性骨架，省略以理想环境为前提的项目。

---

## 5. 学习模式的"快速但合规"路径

### 5.1 路径的来源

学习模式 ≠ 不规范。它是 Phase 4 CONSIDERATIONS §九 J9（试图一次解决所有问题——保持任务粒度的反向应用）+ RECONSTRUCTION_BLUEPRINT §8.3 折衷 1 共同定义的"双路径"机制。每个简化点都有边界，必须显式披露。

### 5.2 五个核心简化点 + 边界

#### 简化点 1：跳过预注册（但声明）

**做法**：不在 PROSPERO / OSF / "预见" 上注册协议。

**边界**：
- **必须**在 L11 写作中包含"Preregistration Statement"段落，使用 SSOT-EXPERT-METHODOLOGY-INSIGHTS §5.2 双层披露规范的"B. Not Preregistered"模板
- 模板示例：
  > "This review was not pre-registered. We followed [PRISMA 2020 / JARS-Quant] reporting guidelines for the final report. The study questions, eligibility criteria, and synthesis approach were finalized before screening began but were not formally registered due to time constraints of the educational context."
- **不允许**事后注册（HARKing 风险——事后改假设从 exploratory 提升为 primary 是严禁的，参见 SSOT-EXPERT-METHODOLOGY-INSIGHTS 维度 5.2 + Cochrane v6.5 Ch.2 §2.5.2）
- **不允许**在投稿稿件中省略此声明（即使期刊未要求）

**引用基准**：(B-004 Tier 1 系统/范围/元分析) (B-005 心理学顶刊 Tier 1) (Phase 4 CONSIDERATIONS §J 折衷 1)

#### 简化点 2：单 LLM SubAgent 替代双盲（但披露）

**做法**：L6 筛选与 L7 提取都用单 SubAgent + 抽样人工核查，不做双 SubAgent + 仲裁。

**边界**：
- **必须**做抽样人工核查：随机抽 10-20% 纳入研究做人工二次筛选 / 提取核对
- **必须**在 Method 部分披露"Single-reviewer screening with sampled human verification (N=__)"
- **必须**报告抽样结果（如发现 X% 误纳入 / 误排除）
- **不允许**完全跳过人工核查（这就不再是"快速但合规"，而是"不合规"）
- **不允许**在投稿场景使用此简化（投稿必须严格模式）

**引用基准**：(B-016 Tier 1) (B-020 Tier 1) (SSOT-EXPERT-METHODOLOGY-INSIGHTS §1.1 LLM 双盲披露) (Phase 4 CONSIDERATIONS §J)

#### 简化点 3：简化 RoB（但保留核心）

**做法**：RoB 评估简化为 3-4 关键项，结果用"低/中/高"三级判定，不做完整工具的全部信号问题。

**边界**：
- **必须保留**的 4 关键项：
  1. 研究设计是否适合研究问题？（设计-目的匹配）
  2. 测量工具是否有信效度证据？（测量质量）
  3. 主要偏倚来源是什么？（任选 RoB 工具中最相关的 1-2 域）
  4. 偏倚对结论的影响估计？（高/中/低 → 结论限定语强度）
- **必须**按设计选用对应工具（不能用 RoB 2 评 NRSI——这是工具误配，不是简化）
- **必须**披露："Simplified RoB assessment with 4 key items per study, full RoB 2 / ROBINS-I assessment was not performed."
- **不允许**完全跳过 RoB（系统综述/元分析路径下完全跳过即不再是综述，只是文献堆砌）
- **不允许**在投稿场景使用此简化

**引用基准**：(B-021 Tier 1 系统/元分析) (Phase 4 CONSIDERATIONS §J 折衷 1) (RECONSTRUCTION_BLUEPRINT §8.3 折衷 1：简化 RoB 但保留核心)

#### 简化点 4：跳过 GRADE / AMSTAR 2

**做法**：完全不做 L10 GRADE 证据等级评估、不做 L12 AMSTAR 2 自评。

**边界**：
- **必须**在 L11 写作中以"limited evidence" / "tentative evidence" / "mixed evidence"等限定语描述结论强度，避免使用"strong evidence" / "high-certainty evidence"等需要 GRADE 支持的表述
- **必须**披露："GRADE assessment was not performed. Evidence strength is descriptively reported using qualitative descriptors (limited / mixed / consistent) rather than formal GRADE ratings."
- **必须**披露："AMSTAR 2 self-assessment was not performed."
- **不允许**自称"high-quality systematic review"或"high-certainty evidence"（这些表述需要 GRADE / AMSTAR 2 支持）
- **不允许**在投稿场景使用此简化

**引用基准**：(B-030 Tier 1 系统/元分析) (B-022/B-035 Tier 2) (Phase 4 CONSIDERATIONS §J)

#### 简化点 5：简化检索（但保留可复现核心）

**做法**：数据库 ≥ 2 库 + 简化布尔（AND/OR + 嵌套）+ Google Scholar 灰色文献 + 引文追踪 1 轮 + PRISMA-S 8 项核心。

**边界**：
- **必须保留**的 PRISMA-S 8 项核心：
  1. 信息源 1（Database name + 平台）
  2. 信息源 2（Multi-database searching）
  3. 检索策略 8（Full search strategies——至少 1 库的完整可粘贴检索式）
  4. 限制 9（Limits and restrictions）
  5. 检索日期 13
  6. 命中数 15（每数据库命中 + 去重前后）
  7. 去重 16（工具 + 字段策略）
  8. （可选）灰色文献来源
- **必须**披露："Search was conducted across 2 databases (vs. recommended 4+) due to time / subscription constraints. PRESS peer review was not performed. Search update was not performed within 6 months of final draft."
- **不允许**单一数据库（Bramer 2017 单库召回 70-79%，违反 AMSTAR 2 项 4 Partial Yes 标准）
- **不允许**完全跳过灰色文献（至少 Google Scholar / OSF 检索）

**引用基准**：(B-006/B-009/B-010/B-012/B-014 Tier 1) (Phase 4 CONSIDERATIONS §J)

### 5.3 学习模式时间预算估算

下表给出不同综述类型在学习模式下的合理时间预算（个人独立完成，每天专注 4-6 小时）。来源：SSOT-EXPERT-METHODOLOGY-INSIGHTS §4.4 + Cooper 5e Ch.1 时间预算讨论。

| 综述类型 | 学习模式时间 | 严格模式时间 | 备注 |
|---|---|---|---|
| 叙述综述 | 2-3 天 | 1-2 周 | 文献量适中（≤ 50 篇） |
| 整合综述 | 4-7 天 | 3-6 周 | 跨范式整合需要思考 |
| 范围综述 | 5-7 天 | 2-3 月 | PCC 决定文献量上限 |
| 系统综述 | 7-10 天 | 4-6 月 | 学习模式跳过 L10/L12 节省时间 |
| 元分析 | 10-14 天 | 6-12 月 | R 代码需要学习成本 |
| 质性证据综合 | 7-10 天 | 3-6 月 | 主题归纳需要迭代 |
| 理论综述 | 3-5 天 | 1-3 月 | 论证质量难度集中在 L9+L11 |

### 5.4 学习模式不适用的场景（强制升级到严格模式）

下列场景一律必须用严格模式，不允许学习模式产出对外使用：

1. **任何投稿场景**（含期刊投稿、会议论文、学位论文章节）
2. **临床指南制定 / HTA 报告 / 政策建议**
3. **Cochrane 综述 / JBI 综述**
4. **基金申请的方法学严谨性证明**
5. **学位审核的"文献综述章节"**

如用户在上述场景请求学习模式，Skill **必须**先警告：
> "本场景（投稿/临床/政策/基金/学位）属于严格模式独占。学习模式产出不能用于此目的。继续使用学习模式会带来撤稿 / 申请被拒 / 答辩失败风险。请选择严格模式重启任务。"

---

## 6. 模式披露规则（强制）

### 6.1 强制披露的科学根据

学习模式产出的"方法局限性"必须显式披露。理由：
1. **避免读者误解证据强度**——读者无法从行文判断"这是简化版还是完整版"
2. **维持综述的科学合理性最低线**——已知未做的项目必须列明，不能用沉默暗示已做
3. **支持升级路径**——未来如需投稿，披露内容直接成为"已知缺口清单"，方便补做
4. **教育价值**——学习模式本身是学习方法论的一部分，披露规则强迫学习者理解"做了什么 / 没做什么"

### 6.2 必须披露的章节模板

每个学习模式产出必须在综述末尾包含"Method Limitations" / "方法学局限"章节，按下列模板填写：

```markdown
## Method Limitations / 方法学局限

This review was completed under [educational / time-constrained] conditions
([course assignment / preliminary protocol / open-ended exploration]).
The following methodological steps were simplified or omitted relative to
publication-quality standards (BENCHMARK_STANDARD §2.2 strict mode Tier 1):

### Simplification 1: Preregistration / 预注册
- [ ] Status: Not preregistered
- [ ] Reason: [time constraint / non-publication purpose]
- [ ] Mitigation: [protocol finalized before screening / no post-hoc hypothesis reframing]

### Simplification 2: Screening / 筛选
- [ ] Status: Single-reviewer screening with N=__ (X%) sampled human verification
- [ ] Discrepancy rate: __%
- [ ] Reason: [LLM single-SubAgent / time constraint]

### Simplification 3: Extraction / 提取
- [ ] Status: Single-reviewer extraction
- [ ] Coverage: [PICO + primary outcome + sample size + design + effect size if applicable]
- [ ] Omitted: [psychometric properties / moderator / mediator / extended fields]

### Simplification 4: Risk of Bias / 偏倚风险
- [ ] Status: Simplified RoB assessment with 4 key items per study
- [ ] Tool used: [conceptual mapping to RoB 2 / ROBINS-I / CASP, but not full instrument]
- [ ] Verdict format: [Low / Moderate / High] — not formal RoB 2 algorithm output

### Simplification 5: GRADE / 证据等级
- [ ] Status: Not assessed
- [ ] Mitigation: Evidence strength described qualitatively
  (limited / mixed / consistent) rather than formally rated

### Simplification 6: Self-Assessment / 综述自评
- [ ] AMSTAR 2: Not performed
- [ ] ROBIS: Not performed
- [ ] [Chinese journals only] Self-checklist report: Not filed

### Simplification 7: Search / 检索
- [ ] Database count: 2 (vs. 4+ recommended)
- [ ] PRESS peer review: Not performed
- [ ] Search update: Not performed within 6 months
- [ ] Grey literature: [Google Scholar / OSF / PsyArXiv only — no trial registries / government reports / expert contact]

### Recommendation / 建议
For publication-quality submission to [Psychological Bulletin / Cochrane / etc.],
this review should be re-conducted under strict mode with the omitted steps
performed.
```

### 6.3 披露的质量门槛

下列条件全部满足时，披露才算合格：

- [ ] 章节标题为 "Method Limitations" / "方法学局限"（不允许藏在 "Discussion" 子节中）
- [ ] 每个简化点逐条列出（不允许笼统说 "simplified due to time constraint"）
- [ ] 每个简化点说明 Status + Reason + Mitigation 三栏
- [ ] 升级建议明确（"For publication, re-conduct under strict mode"）
- [ ] 章节出现在综述末尾、参考文献之前

### 6.4 严格模式的披露要求（也强制，但范围不同）

严格模式产出虽不做"简化点披露"，但仍有强制披露项：

| 项目 | 强制披露内容 |
|---|---|
| **L3 预注册** | 注册库 + 注册号 + 协议链接，或显式"未注册"声明 + 理由（B-005） |
| **L4 协议偏离** | 任何 L4 偏离 L3 协议的部分必须记录在 Method 中 |
| **L6 双盲实现** | 双盲是 LLM 实现还是人类实现 + Cohen's κ + 仲裁机制（参见 SSOT-EXPERT-METHODOLOGY-INSIGHTS §1.1） |
| **L7 数据缺失** | 缺失数据处理策略 + 是否联系作者 |
| **L8 工具选择** | 按设计选用的工具 + 选择理由 |
| **L9 模型选择** | FE/RE/RVE 选择理由 + 异质性 + 出版偏倚 |
| **L10 GRADE 评定** | 每结局的 5 降级 + 3 升级判断理由 |
| **L11 报告标准** | 选定的报告标准（PRISMA 2020 / PRISMA-ScR / APA MARS / ENTREQ）+ 完整核查清单（B-036） |

### 6.5 禁止行为

下列行为在任何模式下都不允许：

- [ ] **沉默简化**：做了简化但不披露
- [ ] **混合披露**：把学习模式产出包装成严格模式（例如学习模式做了简化 RoB，但在 Method 中描述为完整 RoB 2）
- [ ] **HARKing**：事后改假设、事后改纳入排除标准、事后改综合方法（不论学习模式还是严格模式都禁止）
- [ ] **引用幻觉**：编造文献——参见 SSOT-AI-FAILURE-DEFENSES（学习模式不降低引用真实性要求，反而要求 100%）
- [ ] **效应夸大**：用"strong evidence" / "robust finding" / "definitive"等表述未经 GRADE 支持的结论
- [ ] **学习模式投稿**：把学习模式产出投稿到任何同行评审期刊或学位审核

### 6.6 监督模式的披露要求（也强制）

监督模式继承 §6.4 严格模式的全部强制披露项（预注册 / 协议偏离 / 双盲实现 / GRADE 评定 / 报告标准等）。**额外**，监督模式必须披露"AI 与人的分工 + 7 签核点各审了什么"——这是 **RAISE 框架**对 AI 辅助综述的核心要求（人类监督 + 透明披露 + 最终责任在人），不是可选项。

**为什么强制**：监督模式的产出由"AI 干粗活 + 人在 7 点拍板"协作完成。读者 / 审稿人有权知道哪些步骤是 AI 做的、人在哪些不可逆决策点介入、各点的裁决是什么。沉默不披露 = 把协作产出包装成纯人工或纯自动，等同 §6.5 的"混合披露"禁止行为。

**天然披露载体 = 7 签核记录**：监督模式每个签核点的 gate artifact（§3.4 表）已记录"谁在何时审了什么、接受还是打回、理由"。把这 7 条记录汇总即构成披露，无需另写——这正是结构性强制门的副产品。

**必须披露的内容**（在 Method / Transparency 章节，或附录"AI-Human Collaboration Log"）：

| 披露项 | 内容 |
|---|---|
| **AI 承担的步骤** | 哪些阶段由 AI 初编（检索执行、双盲筛选、双人提取、跑 R、出图、初稿） |
| **人的 7 个签核点** | SP1-SP7 各点：审了什么（§3.4 表"人只拍板什么"列）、裁决（接受/打回）、关键理由 |
| **最终责任声明** | 统计结果、纳入排除、结论强度的最终判断由人做出并担责（不归 AI） |
| **AI 局限的诚实保留** | LLM 生成代码可能有"编译通过但结果错"的细微 bug——这正是 7 签核门 + 红灯由 R 算（北极星#2）+ 硬检查先于软评要防的（未洗白此局限） |

**禁止**：把监督模式产出描述为"全自动 AI 完成"（抹掉人的把关）或"纯人工完成"（抹掉 AI 初编）；隐瞒任一签核点的"打回"记录（打回本身是质量保证的证据，不是污点）。

---

## 7. 与 BENCHMARK_STANDARD §4 Tier 分级的对接

### 7.1 BENCHMARK_STANDARD §4 的 Tier 浮动规则

BENCHMARK_STANDARD §4.1-§4.3 给出三类 Tier 浮动：

1. **综述类型浮动**（§4.1）：同一基准在不同综述类型可能 Tier 不同
   - 示例：B-017（PRISMA 流程图）对系统综述是 Tier 1，对叙述综述是 Tier 2
2. **学科浮动**（§4.2）：同一基准在不同学科可能 Tier 不同
   - 示例：B-033（APA 7）对心理学是 Tier 1，对非心理学社科是 Tier 3
3. **Skill 改造关系**（§4.3）：Tier 1 必须全覆盖、Tier 2 推荐、Tier 3 可选

### 7.2 本 SSOT 的"模式浮动"是第 4 类 Tier 浮动

本 SSOT 引入第 4 类 Tier 浮动：**模式浮动**——同一基准在严格模式和学习模式下 Tier 不同。

| BENCHMARK_STANDARD §4 Tier | 本 SSOT 严格模式 | 本 SSOT 学习模式 |
|---|---|---|
| Tier 1（强制） | 必做 | 核心子集必做、非核心简化 |
| Tier 2（推荐） | 推荐 | 多数跳过 |
| Tier 3（进阶） | 可选 | 跳过 |

**互不冲突**：模式浮动是在 §4.1 综述类型浮动 + §4.2 学科浮动**之上的额外维度**。一个具体场景的最终 Tier = "类型 Tier × 学科 Tier × 模式 Tier"三维交叉。

### 7.3 三维 Tier 对接示例

#### 示例 1：B-017（PRISMA 流程图）
- 类型 Tier（系统综述）：Tier 1
- 学科 Tier（心理学）：Tier 1（无变化）
- 模式 Tier（严格模式）：必做完整 4 阶段
- 模式 Tier（学习模式）：必做简化 4 节点版（去重/筛除/纳入/排除原因汇总）
- **最终判定**：严格模式必做完整版 / 学习模式必做简化版

#### 示例 2：B-029（心理学元分析 8 议题）
- 类型 Tier（元分析）：Tier 1
- 学科 Tier（心理学）：Tier 1（强化）
- 模式 Tier（严格模式）：8 议题全覆盖
- 模式 Tier（学习模式）：仅 B-029e（moderator 预设 vs 事后）作为推荐，其余披露中声明
- **最终判定**：严格模式 8 议题全覆盖 / 学习模式只做 1 议题 + 披露

#### 示例 3：B-030（GRADE）
- 类型 Tier（系统综述）：Tier 1
- 学科 Tier（心理学）：Tier 1（无变化）
- 模式 Tier（严格模式）：完整 5 降级 3 升级
- 模式 Tier（学习模式）：跳过 + 用限定语描述结论
- **最终判定**：严格模式必做 / 学习模式跳过 + 必披露

### 7.4 Skill 设计的三维交叉算法

每个 Skill 在设计工作流时按下列算法生成 Tier 1 必做清单：

```
[Skill 启动]
   ↓
1. 用户的综述类型？（L1）→ 圈出 BENCHMARK_STANDARD §2.2 该类型 Tier 1 子集
   ↓
2. 用户的学科背景？（心理学/医学/教育/跨学科）→ 应用 §4.2 学科浮动
   - 心理学 → B-033 升级为 Tier 1，B-029 在元分析时升级
   - 中文场景 → B-037~B-041 升级为 Tier 1
   ↓
3. 用户选择的模式？（严格 / 学习）→ 应用 §7.2 模式浮动
   - 严格模式 → 全部 Tier 1 必做
   - 学习模式 → §4 中本类型对应的"学习模式核心 Tier 1 子集"必做
   ↓
4. 输出三维交叉后的最终 Tier 1 清单
   ↓
5. Skill 工作流按此清单组织阶段
```

---

## 8. 版本与维护

### 8.1 版本号

- **当前版本**：2.0.0
- **创建日期**：2026-04-26
- **最后更新**：2026-06-23
- **作者**：W1C-3 SubAgent + 主 Agent 综合（v2.0.0：S6B 监督工作流 SubAgent）

### 8.2 变更历史

| 版本 | 日期 | 变更 |
|---|---|---|
| 1.0.0 | 2026-04-26 | 初版：两模式定义 + 12 阶段差异矩阵 + 7 综述类型 × 2 模式 14 行 + 五简化点边界 + 强制披露模板 |
| **2.0.0** | **2026-06-23** | **新增第三模式·监督模式（Supervised Mode）**（S6B WP-E②，关 BK-9）。按 §8.4"模式数量变化 = 升主版本号"升 1.0.0→2.0.0。具体：§1 改"两种"→"三种"模式定义 + 新增 §1.4 监督模式（定义=严格 Tier 子集方法学完整度 + 人在 7 不可逆点 SP1-SP7 结构性强制门决策审核；适用=教授诉求"AI 初编+人 check 达发表级"；质量目标=发表级 + 7 签核留痕可披露；关键边界=① 结构性真门 preflight 缺签阻断 ② 两边都不过拟合）；§1.3 根本区分表加监督模式列；§2.1 决策表 + §2.2 算法加监督分支 + §2.3 严格↔监督升降级；§3 新增 §3.4 监督模式 7 签核门叠加（5 阶段 L4/L6/L7/L9/L11 × 7 门 × 缺签阻断下游速查 + 硬约束先于软评 + 平衡）；§6 新增 §6.6 监督模式披露（RAISE：人类监督+透明披露+最终责任；7 签核记录=天然披露载体）；§4 标注监督模式继承严格 Tier 子集不新增 14 行矩阵。门的运行时操作契约见 SUPERVISED-MODE-GATES.md。**严格/学习两模式原内容未改、未删**。 |

### 8.3 演化触发条件

下列情形触发本 SSOT 升级：

1. **BENCHMARK_STANDARD 升级**：新基准 B-XXX 加入或现有 Tier 调整 → 本 SSOT §4 + §7 同步更新
2. **新综述类型纳入 SSOT-REVIEW-TYPES**：从 7 类扩到 8+ 类 → 本 SSOT §4 增行
3. **新模式提议**：如未来引入"快速综述（Rapid Review）模式"作为新模式 → 本 SSOT §1 + §3 + §4 大改。**【已落地】监督模式（Supervised Mode）已于 v2.0.0（2026-06-23）作为第三模式落地**（见 §1.4 + §3.4 + §6.6）；其门的运行时操作契约见 SUPERVISED-MODE-GATES.md。后续若再增模式（如 Rapid Review），同样升主版本号。
4. **教材新版**：Cooper 6e / Cochrane v7 / APA Manual 8 → 检查严格模式定义是否需调整
5. **用户反馈**：某模式定义不清、某综述类型 Tier 子集与实际场景不符 → 优先纳入下一版

### 8.4 版本演进规则

- **主版本号**（1.0 → 2.0）：模式数量变化（如新增第三模式）+ 综述类型矩阵根本性重构
- **次版本号**（1.0 → 1.1）：单一综述类型的 Tier 子集调整 / 新增简化点 / 披露模板更新
- **修订号**（1.0.0 → 1.0.1）：拼写、引用格式、行号修正

### 8.5 与下游 Skill 的同步

每个引用本 SSOT 的 Skill 在 SKILL.md 顶层记录引用版本号：

```markdown
Mode profiles from SSOT-MODE-PROFILES v2.0.0 are applied throughout this skill.
- Default mode: [strict / learning / supervised / ask user]
- Mode disclosure section enforced per §6.
- Supervised mode (§1.4): inherits strict Tier subset + 7 sign-off gates (SP1-SP7),
  gate runtime contract in SUPERVISED-MODE-GATES.md.
```

主 SSOT 升级时，主 Agent 同步检查所有下游 Skill 是否需要联动更新。**v2.0.0（新增监督模式）联动**：meta-analysis SKILL §9 + systematic-review SKILL §9 已加监督模式段并指向 SUPERVISED-MODE-GATES.md（S6B WP-E②）。

### 8.6 用户反馈通道

- 用户在使用过程中发现：
  - 模式定义边界不清 / 适用场景表覆盖不全
  - 某综述类型的 Tier 子集与实际投稿要求不符
  - 简化点边界不合理（披露模板缺关键项）
- → 直接报告
- 主 Agent 评估后纳入下一版 SSOT
- 重大变化（如新增模式、调整 Tier 子集）需向所有用户披露

---

## §9 应用与回归导航

| 调用 Skill / SSOT | 调用阶段 / 章节 | 应集成的章节 | 读完应回到 |
|---|---|---|---|
| systematic-review | L3 | §1-§4（含 §1.4 监督）+ §5 5 简化点 + §6 披露（含 §6.6 监督披露）；监督模式额外 §3.4 7 签核门 + SUPERVISED-MODE-GATES.md | SKILL.md §3/§9 → `decisions/03_mode_decision.md` → L11 写作披露 |
| meta-analysis | L3 | §1-§4（含 §1.4 监督）+ §6 披露规则（含 §6.6 监督披露）；监督模式额外 §3.4 7 签核门 + SUPERVISED-MODE-GATES.md | SKILL.md §3/§9 → L3 模式 → L11 |
| field-overview-review | L3 | §4 FO 路径 A/B | SKILL.md §3 → L3 路径决策 |
| field-evolution-review | L3 | §4 FE 路径 A/B | SKILL.md §3 → L3 路径决策 |
| literature-set-review | L3 | §4 LS 路径 A/B | SKILL.md §3 → L3 模式 |
| theoretical-review | 不区分 | （TR 不适用） | — |
| SSOT-EXPERT-METHODOLOGY-INSIGHTS | 维度 4 | §6 披露规则的理由 | EXPERT 维度 4 现实约束 |

---

## 文档结束

**自检**：
- [x] 三模式定义清晰（§1.1 严格 / §1.2 学习 / §1.4 监督，各含定义 + 适用场景 + 质量目标 + 关键边界）
- [x] 监督模式 = 严格 Tier 子集方法学完整度 + 人在 7 不可逆点 SP1-SP7 结构性强制门（§1.4）；继承严格基线不新增 §4 矩阵行（§3.4 + §4 引言）
- [x] 监督模式 7 签核门叠加完整（§3.4：5 阶段 L4/L6/L7/L9/L11 × SP1-SP7 × 缺签阻断下游速查 + 两条工程不变量 + 硬约束先于软评 + 平衡；门运行时操作契约指向 SUPERVISED-MODE-GATES.md）
- [x] 12 阶段差异矩阵完整（§3.1 + §3.2 共 12 行，每行含严格做什么 / 学习简化为 / 跳过 / 引用基准）
- [x] 7 综述类型 × 2 质量基线 14 行 Tier 子集齐全（§4.1-§4.7 共 14 行，每行含必做/推荐/可选三栏 + B-XXX 引用）；监督模式继承严格行不新增矩阵
- [x] 披露规则强制（§6 章节模板 + §6.3 质量门槛 + §6.5 禁止行为 + §6.6 监督模式 RAISE 披露齐全）
- [x] 与 BENCHMARK_STANDARD §4 对接（§7 三维 Tier 浮动 + 算法 + 示例齐全）
- [x] 学习模式"快速但合规"路径具体（§5 五个简化点，每个含做法 + 边界 + 引用基准）
- [x] 模式切换决策清晰（§2 用户陈述 → 推荐模式表 + 算法含监督分支 + 升降级规则含严格↔监督齐全）
- [x] 引用格式统一：(BENCHMARK_STANDARD §4 B-XXX) + (Phase 4 CONSIDERATIONS §J) + (RECONSTRUCTION_BLUEPRINT §8.3 折衷 1)
- [x] 含 TOC（目录）+ 版本与维护（§8，version 2.0.0 + changelog 2.0.0 行）+ 应用与回归导航（§9，应用 C7）
- [x] frontmatter C7 三字段类型分层 + cross_layer_consumers（含监督模式 action）+ 使用判定块
- [x] 严格/学习两模式原内容未被破坏（仅新增 + 在对照表加列/在 §3 加 §3.4 / §6 加 §6.6）
