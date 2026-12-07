---
ssot_id: SSOT-LIFECYCLE-12-PHASES
version: 1.0.0
last_updated: 2026-04-28
authority: Decisional
layer: 1.A

references:
  hard_dependencies:
    - SSOT-REVIEW-TYPES
  boundary_partners: []
  weak_references: []

cross_layer_consumers:
  - skill: field-overview-review
    stage: 全阶段
    action: 12 阶段骨架 + 阶段适用矩阵
  - skill: field-evolution-review
    stage: 全阶段
    action: 12 阶段骨架（含路径 A 叙述 / 路径 B 元叙事映射）
  - skill: literature-set-review
    stage: 全阶段
    action: 12 阶段骨架（跳过 L4-L5 检索阶段）
  - skill: systematic-review
    stage: 全阶段
    action: 12 阶段全跑（严格 PRISMA）
  - skill: meta-analysis
    stage: 全阶段
    action: 12 阶段全跑（含 L9.1 量化合并子阶段）
  - skill: theoretical-review
    stage: 全阶段
    action: 12 阶段中 L1/L4/L9/L11 主线
  - ssot: all-other-SSOTs
    section: 全文
    purpose: 阶段坐标系（其他 SSOT 用 L1-L12 定位适用范围）

purpose: 综述方法论 12 阶段（L1-L12）统一定义、综述类型 × 阶段适用矩阵、阶段间依赖图、阶段质量门槛。
boundary: |
  本 SSOT 仅定义阶段骨架与阶段间的依赖关系；不定义阶段内具体方法（如 L4 检索方法见 SSOT-SEARCH-STRATEGY、L9 综合方法见 SSOT-SYNTHESIS-METHODS）。
  作为 Layer 1.A 基础层，所有其他 SSOT 与所有 Skill 均依赖本 SSOT 提供的阶段坐标。
---

# SSOT-LIFECYCLE-12-PHASES：综述方法论 12 阶段统一定义

> **使用判定**：此 SSOT 在以下任一条件成立时由综述 Skill 主动加载（**强制必读**）：
> (1) 主 Agent 启动后立即必读（共 6 Skill 共享必读 — 应用 C1 决策档案模板）
> (2) SubAgent 在阶段切换或工作流回溯时需要确认当前阶段位置
> (3) 跨 Skill 工作流（如 SR L1-L8 → MA L9）的阶段对齐
> 不在以上任一条件时，仅作为概念背景资料引用。

> **何时该读 / 读完回到哪**：
> - **何时该读**：主 Agent 启动后立即读（无条件必读）；任何 SubAgent 派发时如不确定当前阶段位置应回读
> - **读完回到哪**：回到本 Skill SKILL.md §3 主 Agent 必读完成 → 进入 §4 工作流派发阶段 SubAgent

## 目录（TOC）

- [§0 用途与读法](#0-用途与读法)
- [§1 12 阶段总览](#1-12-阶段总览)
- [§2 各阶段详细定义（L1-L12）](#2-各阶段详细定义)
- [§3 综述类型 × 阶段适用矩阵](#3-综述类型--阶段适用矩阵)
- [§4 阶段间依赖图](#4-阶段间依赖图)
- [§5 阶段质量门槛](#5-阶段质量门槛)
- [§6 与其他 SSOT 的对接清单](#6-与其他-ssot-的对接清单)
- [§7 版本与维护](#7-版本与维护)

---

## 0. 用途与读法

### 0.1 本 SSOT 的角色

本文件是综述方法论生命周期的**单一事实来源（Single Source of Truth）**。它定义了一篇合格综述从启动到自评所必经的 12 个阶段（L1-L12），并规定每阶段的输入、输出、质量门槛、教材源、综述类型适用性。

**所有 6 类综述 Skill（field-overview-review、field-evolution-review、literature-set-review、systematic-review、meta-analysis、theoretical-review）都必须以本 SSOT 为骨架组织其工作流。** 任何 Skill 内的"阶段"命名应与 L1-L12 对齐；任何深度方法论细节通过引用 SSOT-PICO-FRAMEWORKS、SSOT-SEARCH-STRATEGY、SSOT-ROB-TOOL-MAPPING 等功能层 SSOT 获得，而不是在本文件展开。

### 0.2 与其他 SSOT 的边界

- **本 SSOT 是骨架**：12 阶段定义 + 阶段间依赖 + 综述类型适用矩阵 + 质量门槛
- **功能层 SSOT 是肌肉**：每阶段的具体方法论细节（PICO 14 框架、检索 6 步法、效应量决策树、GRADE 5 降级 3 升级等）
- **冲突解决规则**：本 SSOT 与功能层 SSOT 冲突时，本 SSOT 的"骨架定义"优先；具体执行细节以功能层 SSOT 为准

### 0.3 读法建议

新 Skill 设计者：先读 §1 总览 → §3 类型矩阵（确定本 Skill 走哪些阶段）→ §4 依赖图（确定阶段顺序）→ §6 对接清单（找到每阶段的功能层 SSOT 入口）。

Skill 评审者：用 §5 质量门槛作为审计基线。

---

## 1. 12 阶段总览

### 1.1 一图概览（阶段 → 主输入 → 主产出）

| 阶段 | 名称 | 主输入 | 主产出 |
|---|---|---|---|
| **L1** | 综述类型识别 | 用户的综述需求陈述 | 类型判定 + 方法学路径选择 |
| **L2** | 研究问题构造 | 类型 + 用户研究主题 | PICO/PCC/PIRT/SPIDER 等结构化问题 + 操作化定义 |
| **L3** | 方案预注册 | L2 结构化问题 | PROSPERO/OSF 注册 ID 或预注册披露声明 + PRISMA-P 17 项协议 |
| **L4** | 检索策略制定 | L2 PICO + L3 协议 | 数据库组合 + 检索式（含主题词+自由文本+布尔）+ PRESS 评审记录 |
| **L5** | 检索执行 | L4 检索式 | PRISMA-S 16 项检索报告 + 全部命中清单（去重前后） |
| **L6** | 筛选与纳入 | L5 命中清单 | PRISMA 流程图 + 纳入研究列表 + 排除研究及理由 |
| **L7** | 数据提取与编码 | L6 纳入研究 | 结构化提取表 + 双人一致性指标（κ/ICC） |
| **L8** | 风险偏倚评估 | L6 纳入研究 + L7 提取数据 | 按设计选用的 RoB 工具评估表（RoB 2 / ROBINS-I / QUADAS-2 / JBI 等） |
| **L9** | 综合分析 | L7 数据 + L8 RoB | 量化合成（meta-analysis）或质性合成（narrative/thematic/framework）+ 异质性 + 出版偏倚 |
| **L10** | 证据等级评估（GRADE） | L8 RoB + L9 合成 | GRADE 等级（High/Moderate/Low/Very Low）+ Summary of Findings 表 |
| **L11** | 写作与报告 | L1-L10 全部产出 | 按报告标准（PRISMA 2020 / PRISMA-ScR / APA MARS / ENTREQ）逐条对接的综述全文 |
| **L12** | 综述自评 | L11 综述 + 全程产物 | AMSTAR 2 / ROBIS 自评结果 + 报告标准核查清单 |

### 1.2 12 阶段的科学起源

12 阶段不是任意切分，而是综合教材与标准的整合产物：

- **Cooper 5e 七步法**（Cooper 2017, Ch.1 Table 1.1）= L1+L2 合并 + L4+L5 + L6+L7 + L8 + L9 + L10+L11 → 七步是粗粒度
- **Cochrane Handbook v6.5 章节结构**（Ch.2-Ch.14）≈ L2 → L3 → L4 → L5+L6 → L7 → L8 → L9 → L10
- **PRISMA 2020 27 条** + **PRISMA-P 17 项**（Page et al. 2021, Moher et al. 2015）覆盖 L3-L11
- **JARS / MARS**（APA 7th, 2020）覆盖 L1+L2+L11，叠加心理学专属字段（B-029）
- **AMSTAR 2 16 项**（Shea et al. 2017）= L12 自评工具

12 阶段的颗粒度是"既能映射到 Cooper 七步，又能逐项对接 PRISMA 27 条"的最小划分。

---

## 2. 各阶段详细定义

### L1：综述类型识别

- **目的**：在动手之前判定综述属于 7 类中哪一类（叙述/整合/范围/系统/元分析/质性证据综合/理论），并选择对应方法学路径。
- **输入**：用户综述需求 + 已有相关综述清单（用 PROSPERO/Cochrane Library 检索）。
- **输出**：类型判定 + Cooper 1988 六维度归类（Focus/Goal/Perspective/Coverage/Organization/Audience）+ 推荐方法学路径。
- **核心方法论概念**：见 SSOT-REVIEW-TYPES（7 类决策树）；Grant & Booth 2009 14 类型法。
- **教材源**：Cooper 5e Ch.1 line 686-712（综述类型分类）；Cochrane v6.5 Ch.2 §2.1（FINER 五项过滤器）；Booth 3e Ch.1 SALSA 框架。
- **6 类综述差异**：所有综述都需 L1。叙述综述 / 理论综述可在此停留较长（Cooper 1988 六维度足够）；系统综述 / 元分析在 L1 后必须立即进入 L2 + L3。
- **常见失败模式**：把 narrative review 误称 meta-analysis（APA Manual 7 严格区分）；未在 L1 检查 PROSPERO 已有同主题协议。
- **质量门槛**：明确陈述类型 + 方法学路径 + 与已有综述的差异化论证。

### L2：研究问题构造（PICO 等）

- **目的**：把粗略研究问题分解为结构化框架（PICO/PCC/PIRT/SPIDER/PEO 等），明确 P/I/C/O 的可操作定义。
- **输入**：L1 类型判定 + 用户研究主题。
- **输出**：完整 PICO（或类似框架）+ 每个组件的操作化定义 + 假设三分（primary/secondary/exploratory，心理学场景强制）。
- **核心方法论概念**：见 SSOT-PICO-FRAMEWORKS（14 框架矩阵 + 选择决策树）；Cochrane 三层 PICO（Review PICO / Synthesis PICO / Included PICO）。
- **教材源**：Cooper 5e Ch.2 line 887-1080（概念-操作对应、概念广度）；Cochrane v6.5 Ch.2 §2.3（三层 PICO）+ Ch.3 §3.1（PICO 转 eligibility）。
- **6 类综述差异**：叙述综述 PICO 可选（Tier 2）；范围综述用 PCC；质性证据综合用 PICo/SPIDER；诊断准确性用 PIRT；理论综述不强制结构化框架。
- **常见失败模式**：跳过概念-操作对应检查（Cooper Q2）；把 outcome 当 eligibility（导致选择性报告偏倚，Cochrane Ch.3 §3.1）；未做心理学三分假设。
- **质量门槛**：每个 P/I/C/O 有可操作定义；Cochrane 三层 PICO 在协议中**预设两套**（Review + Synthesis）。

### L3：方案预注册

- **目的**：在执行前把综述协议注册到公开平台，固化 PRISMA-P 17 项要点，防止事后修改。
- **输入**：L2 结构化问题 + 团队信息。
- **输出**：注册 ID（PROSPERO / OSF / Cochrane / "预见"）或显式"未注册"披露声明 + 完整协议 + 修订日志。
- **核心方法论概念**：PRISMA-P 17 项三段（管理 5 + 引言 2 + 方法 10）；偏离协议必须 documented + 敏感性分析。
- **教材源**：Moher et al. 2015 *Syst Rev* 4:1（PRISMA-P 完整 17 项）；Cochrane v6.5 Ch.2 §2.5.2（协议修订 5 问）；AMSTAR 2 项 2（关键域 1）。
- **6 类综述差异**：系统/范围/元分析强制注册（Tier 1）；叙述/整合综述 Tier 2 推荐；理论综述顶刊场景（如 *Psychological Review*）必须声明状态。
- **常见失败模式**：协议中检索式没"草稿"就声称"已规划"；未含 16 项（meta-bias）；事后把假设从 exploratory 提为 primary（HARKing）。
- **质量门槛**：协议含 PRISMA-P 17 项；至少 1 个数据库的检索式草稿；明确 GRADE/RoB 计划。

### L4：检索策略制定

- **目的**：选择数据库组合、构造同义词组、撰写主检索式（含主题词+自由文本+布尔逻辑）、PRESS 同行评审。
- **输入**：L2 PICO + L3 协议。
- **输出**：完整可逐行复制的主数据库检索式 + PRESS 评审记录 + 各数据库适配的检索式翻译。
- **核心方法论概念**：见 SSOT-SEARCH-STRATEGY（6 步同义词扩展、主题词系统 MeSH/APA Thesaurus/Emtree、PRESS 6 元素）。
- **教材源**：Cooper 5e Ch.3 line 1162-1580（4 类源 + Boolean + truncation + thesaurus）；Cochrane v6.5 Ch.4 §4.4（强制三库 CENTRAL/MEDLINE/Embase + CHSSS RCT filter）；McGowan 2016 PRESS 2015 6 元素。
- **6 类综述差异**：系统/元分析强制 ≥3 库 + PRESS（Tier 1）；范围综述强制 ≥2 库；叙述综述 Tier 2 推荐 ≥2 库；理论综述检索可针对性（无强制）。
- **常见失败模式**：单一数据库（Bramer 2017 单库召回 70-79%）；占位符 `[领域关键词]` 后无同义词扩展指引（P-006）；PubMed 用了 NEAR（不支持）。
- **质量门槛**：至少 1 个数据库的完整可执行检索式；每个 PICO 概念用主题词 + 自由文本双轨；PRESS 评审完成。

### L5：检索执行

- **目的**：执行所有数据库检索 + 灰色文献 + 引文追踪 + 检索更新；记录每个数据库的命中数、检索日期、限制条件。
- **输入**：L4 检索式。
- **输出**：PRISMA-S 16 项检索报告 + 各数据库命中清单（去重前后）+ 引文追踪结果 + 灰色文献清单。
- **核心方法论概念**：见 SSOT-PRISMA-S-TEMPLATE（16 项 YAML 模板）；Bramer EndNote 6 步去重；TARCiS 引文追踪标准。
- **教材源**：Cooper 5e Ch.3 line 1556-1580（Table 3.4 检索日志）；Cochrane v6.5 Ch.4 §4.6（CADTH "Grey Matters" 9 步）；Briscoe 2020（引文追踪 2 轮终止规则）。
- **6 类综述差异**：系统/元分析强制灰色文献（Tier 1：学位论文 + 试验注册 + 预印本）；范围综述强制；叙述综述 Tier 2；理论综述非强制。
- **常见失败模式**：未记录命中数（无法复现）；未在投稿前 6 个月内更新（AMSTAR 2 项 4 失分）；忽略 errata（Cochrane MECIR C48 Mandatory）。
- **质量门槛**：PRISMA-S 16 项全部填写；至少 6 个月内的最近一次检索；引文追踪 ≥2 轮或符合 Briscoe 终止规则。

### L6：筛选与纳入

- **目的**：去重 → 双盲标题摘要筛选 → 双盲全文筛选 → PRISMA 流程图记录每阶段数字 + 排除原因。
- **输入**：L5 命中清单 + L2 纳入排除标准。
- **输出**：PRISMA 2020 流程图 4 阶段（Identification/Screening/Eligibility/Included）+ 纳入研究列表 + 排除全文及理由表。
- **核心方法论概念**：见 SSOT-PRISMA-FLOW-DIAGRAM（4 阶段模板）；Cohen's κ 一致性指标；Rayyan/Covidence/EPPI-Reviewer 工具。
- **教材源**：PRISMA 2020 条目 16a/16b（Page 2021, *BMJ* 372:n71）；Cochrane v6.5 Ch.4 §4.6（双盲筛选）；AMSTAR 2 项 5+7。
- **6 类综述差异**：系统/范围/元分析强制双盲筛选（Tier 1）；叙述/整合综述 Tier 2 推荐；理论综述无此阶段（直接读入相关文献）。
- **常见失败模式**：单 SubAgent 筛选（违反"两位独立审稿人"原则，P-012）；未列出排除全文及理由（违反 AMSTAR 2 项 7 = Critical 3 关键域弱点）。
- **质量门槛**：PRISMA 流程图完整 + Cohen's κ 报告 + 排除全文表 + 第三方裁决记录（如有分歧）。

### L7：数据提取与编码

- **目的**：双人独立提取结构化字段（PICO + 效应量 + 信度 + moderator + 设计），含一致性指标。
- **输入**：L6 纳入研究全文。
- **输出**：完整结构化提取表（含报告/参与者/干预/结局/方法学/编码者特征 6 部分）+ Cohen's κ / ICC + 分歧解决记录。
- **核心方法论概念**：见 SSOT-EXTRACTION-FIELDS（必含字段清单 + Cooper 8 类信息 + Cochrane 5 类 outcome 元素 + TIDieR 框架）。
- **教材源**：Cooper 5e Ch.4 line 1604-2059（编码 8 类 + 双人编码 + 缺失数据处理）；Cochrane v6.5 Ch.5 §5.2（Table 5.2.a 完整字段）+ §5.4（双人 MECIR C45/C46）。
- **6 类综述差异**：系统/元分析强制双人 + 心理测量字段（Tier 1）；元分析必加效应量 + 方差 + 转换公式；范围综述强制结构化但不强制双人（Tier 2）；理论综述简化（提取理论命题）。
- **常见失败模式**：仅传递书目元数据（FO/FE 现状，P-014）；单 SubAgent 提取（P-015）；高推断字段未做信度（Cooper Ch.4 line 1909）；缺失统计未联系作者。
- **质量门槛**：8 类信息全部覆盖；双人 κ ≥ 0.7；缺失数据处理策略明示；预填表与作者沟通记录（如适用）。

### L8：风险偏倚评估

- **目的**：按研究设计选择对应工具评估每个纳入研究的方法学质量。
- **输入**：L6 纳入研究 + L7 提取的方法学字段。
- **输出**：每研究 × 每域的 RoB 评估表 + 整体判定 + 信号问题答案 + 引文证据。
- **核心方法论概念**：见 SSOT-ROB-TOOL-MAPPING（设计 × 工具映射表）：RCT→RoB 2、NRSI→ROBINS-I、诊断→QUADAS-2、横断面→JBI/AXIS、单被试→SCED/RoBiNT、量表→COSMIN 2.0。
- **教材源**：Cochrane v6.5 Ch.7-8（RoB 2 完整算法、5 域、判定流程）+ Ch.25（ROBINS-I 7 域、ITT/PP 决策）；Sterne 2016/2019；Tate 2008/2013（SCED/RoBiNT）。
- **6 类综述差异**：系统/元分析强制（Tier 1）；范围综述非强制（PRISMA-ScR Item 12 可选）；质性证据综合用 CASP/JBI Qualitative；叙述/理论综述非强制（Tier 3）。
- **常见失败模式**：用 RoB 2 评 NRSI（错配工具）；未对单被试设计用 SCED（仅 RoB 2 不适用，P-018）；只做研究层级未做 outcome 层级。
- **质量门槛**：每研究有完整域评估 + 信号问题答案 + 整体判定；与 GRADE 域 1 (Risk of Bias) 衔接的映射表完成。

### L9：综合分析

- **目的**：选择并执行综合技术（量化 / 质性 / 混合），含异质性探索 + 出版偏倚检验。
- **输入**：L7 数据 + L8 RoB。
- **输出**：综合结果（量化 forest plot + 异质性指标 / 质性 thematic themes / 混合 SWiM 9 项）+ 敏感性分析 + 亚组与 meta-regression（如适用）。
- **核心方法论概念**：见 SSOT-SYNTHESIS-METHODS（决策树 + Cochrane Table 9.5.a 7 类合成方法 + Popay 4 元素 + Thomas-Harden 3 阶段 + Whittemore 5 阶段 + SWiM 9 项 + Hunter-Schmidt 校正）；SSOT-EFFECT-SIZE-DECISION（5 决策树 + 7 SE 反算公式 + 8 unit-of-analysis）。
- **教材源**：Cochrane v6.5 Ch.9 三阶段 8 步框架 + Ch.10 元分析（FE/RE/RVE/三层）+ Ch.11 NMA + Ch.12 SWiM + Ch.13 出版偏倚；Borenstein 2e；Whittemore-Knafl 2005；Popay 2006；Thomas-Harden 2008；Campbell 2020 SWiM。
- **6 类综述差异**：元分析强制定量综合（Tier 1）；系统综述 + 量化数据时强制元分析；叙述/整合/范围综述用 SWiM 替代；质性证据综合用 thematic/meta-ethnography；理论综述用论证而非数据合成。
- **常见失败模式**：基于统计显著性的 vote count（Cochrane Ch.12 Key Point 6 明确禁令）；I² > 75% 仍 fixed effect；未报预测区间（心理学元分析必备，IntHout 2016）；未检验出版偏倚（K ≥ 10 时强制）。
- **质量门槛**：方法选择有明示理由 + 合成结果有可视化 + 异质性 4 指标全报 + 出版偏倚至少 2 种检验（K ≥ 10 时）。

### L10：证据等级评估（GRADE）

- **目的**：对每个结局的证据体（body of evidence）评定 GRADE 等级（High/Moderate/Low/Very Low），输出 Summary of Findings 表。
- **输入**：L8 RoB + L9 合成结果。
- **输出**：每结局的 GRADE 等级 + 5 降级 + 3 升级评估理由 + Summary of Findings 表（9 字段）。
- **核心方法论概念**：见 SSOT-GRADE-FRAMEWORK（5 降级因素：RoB / Inconsistency / Indirectness / Imprecision / Publication Bias；3 升级：Large effect / Dose-response / Plausible confounding；最大降 3 级；NRSI 起始 Low 或用 ROBINS-I 起始 High 后通常降 2 级）；GRADE-CERQual（质性 4 维度）。
- **教材源**：Cochrane v6.5 Ch.14 §14.2.1-§14.2.3（完整起始 + 5 降级 + 3 升级算法 + Table 14.2.b）；GRADEpro GDT；Lewin 2018（CERQual 4 维度）。
- **6 类综述差异**：系统/元分析强制（Tier 1）；范围综述非强制（Tier 3）；质性证据综合用 GRADE-CERQual 而非 GRADE；叙述/理论综述不适用。
- **常见失败模式**：升级前未先做 5 降级（P-023）；用"研究数少"作为 imprecision 理由（Ch.14 §14.1.6.10 明确禁止，应用 OIS）；NRSI 起始 High 后未降两级（除非论证三条豁免）。
- **质量门槛**：每结局完整 5 降级 + 3 升级评估表 + Summary of Findings 表 + 注脚详细解释每次降/升级。

### L11：写作与报告

- **目的**：按选定综述类型对接对应报告标准（PRISMA 2020 / PRISMA-ScR / APA MARS / ENTREQ / RAMESES 等），逐条核对。
- **输入**：L1-L10 全部产出。
- **输出**：综述全文 + 报告标准核查清单（Word/Shiny App 模板填好）+ 注册信息 + 数据/代码可获取性声明。
- **核心方法论概念**：见 SSOT-REPORTING-STANDARDS（综述类型 × 报告标准映射表 + 具体条目）；APA 7 写作规范（章节结构、bias-free language、统计符号斜体、JARS-REC 2024）。
- **教材源**：Page 2021 PRISMA 2020 27 条；Tricco 2018 PRISMA-ScR 22 条；APA 7th Manual + JARS-Quant Table 9 / JARS-Qual Table 2 / JARS-MM；Tong 2012 ENTREQ 21 项。
- **6 类综述差异**：每类对接不同标准（系统综述→PRISMA 2020；范围→PRISMA-ScR；元分析→PRISMA + APA MARS；质性证据综合→ENTREQ；叙述/理论综述→APA 7 写作规范 + 最低限度 PRISMA-S 16 项）；中文综述加 GB/T 7714 + 三大期刊自检报告。
- **常见失败模式**：未明示遵循哪个标准（P-025）；APA MARS 12 处差异未识别（P-026）；遗漏 PRISMA 24-27（注册/支持/利益冲突/数据可获取性）。
- **质量门槛**：明示报告标准 + 提交核查清单 + APA 7 / GB/T 7714 引用一致 + 完整 24-27 模块。

### L12：综述自评（AMSTAR 2 等）

- **目的**：用 AMSTAR 2（16 项 / 7 关键域）或 ROBIS（三阶段 4 域）对完成的综述做外部审计。
- **输入**：L11 综述全文 + 全程产物。
- **输出**：AMSTAR 2 16 项答案 + 整体置信度（High/Moderate/Low/Critically Low）+ 自评报告。
- **核心方法论概念**：见 SSOT-AMSTAR-2-CHECKLIST（16 项 + 7 关键域 + 4 级置信度判定）；ROBIS 三阶段（相关性/4 域评估/整体偏倚）。
- **教材源**：Shea 2017 *BMJ* 358:j4008（AMSTAR 2 完整 16 项 + 关键域）；Whiting 2016 *J Clin Epidemiol* 69:225（ROBIS 三阶段）。
- **6 类综述差异**：系统/元分析推荐 AMSTAR 2 自评（Tier 2）；ROBIS 用于综述偏倚整体审计；叙述/理论综述无强制自评工具；中文综述需填写期刊自检报告（《心理科学进展》《心理学报》）。
- **常见失败模式**：把"研究质量"误为"综述质量"（QC 集中在写作产出层而非方法学，P-029）；AMSTAR 2 7 关键域任一失分即 Critically Low（项 2/4/7/9/11/13/15）；未填写期刊自检报告。
- **质量门槛**：AMSTAR 2 16 项答案完整 + 关键域无致命弱点 + 整体置信度评定有理由 + 中文期刊自检报告（如适用）。

---

## 3. 综述类型 × 阶段适用矩阵

### 3.1 矩阵主表

每格说明：**√** = 必做（Tier 1）；**○** = 推荐（Tier 2）；**△** = 进阶（Tier 3，可选）；**—** = 不适用。

| 综述类型 | L1 类型 | L2 PICO | L3 注册 | L4 检索 | L5 执行 | L6 筛选 | L7 提取 | L8 RoB | L9 合成 | L10 GRADE | L11 报告 | L12 自评 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **叙述综述** | √ | ○ | ○ | ○ | △ | ○ | ○ | △ | ○ | △ | √ | △ |
| **整合综述** | √ | √ | ○ | √ | ○ | ○ | √ | ○ | √ | ○ | √ | ○ |
| **范围综述** | √ | √(PCC) | √ | √ | √ | √ | √ | △ | ○ | △ | √ | △ |
| **系统综述** | √ | √ | √ | √ | √ | √ | √ | √ | √ | √ | √ | ○ |
| **元分析** | √ | √ | √ | √ | √ | √ | √ | √ | √ | √ | √ | ○ |
| **质性证据综合** | √ | √(PICo/SPIDER) | ○ | √ | √ | √ | √ | √(CASP/JBI) | √(thematic/meta-ethno) | √(CERQual) | √(ENTREQ) | ○ |
| **理论综述** | √ | △ | △ | △ | — | — | △(理论命题) | — | √(论证) | — | √(APA 7) | — |

### 3.2 矩阵的使用方法

- 每个 Skill 设计时，先在矩阵中找到本 Skill 的目标综述类型 → 圈出全部 √ 阶段 → 这是 Skill 必含的工作流骨架
- 圈出全部 ○ 阶段 → 这是 Skill 推荐补充模块（在 SKILL.md 中标注"如时间/资源允许执行"）
- △ 阶段在 Skill 内通过 references/ 提供"如何做但不强制"的指引
- — 阶段在 Skill 中明确说"本 Skill 不涉及该阶段，因为类型不适用"

### 3.3 矩阵与现有 Skill 的对应

- **field-overview-review**（整合 + 范围综述双路径）→ 必含 L1+L2+L4+L7+L9+L11；推荐 L3+L5+L6+L8+L10+L12
- **field-evolution-review**（叙述 + 元叙事综述双路径）→ 必含 L1+L11；推荐 L2+L4+L5+L6+L7+L9+L12
- **literature-set-review**（整合 + 叙述，输入文献集）→ 必含 L1+L2+L7+L9+L11；跳过 L4+L5（用户已提供文献集）；推荐 L6（输入质量自审）+ L8 + L12
- **systematic-review**（严格 PRISMA 2020）→ 必含 L1-L12 全部
- **meta-analysis**（systematic-review + 元分析扩展）→ 必含 L1-L12 全部，L9 大幅扩展
- **theoretical-review**（*Psychological Review* 风格）→ 必含 L1+L9+L11；其他阶段简化或不适用

---

## 4. 阶段间依赖图

### 4.1 严格串行（不可并行）

```
L1 → L2 → L3 → L4 → L5 → L6
                            ↓
                          L7 ─┬─ 可与 L8 部分并行
                              ↓
                            L8 ─→ L9 → L10 → L11 → L12
```

### 4.2 可并行的阶段

- **L7 数据提取** 与 **L8 风险偏倚评估** 可部分并行：L7 提取一篇研究的同时 L8 可对该研究做 RoB 评估（双人独立提取者中的一人也可同时担任 RoB 评估者，但不同 outcome 的 RoB 评估需独立人）。
- **L9 内部子任务** 可并行：异质性分析 / 出版偏倚 / 亚组 / 敏感性分析在数据准备好后可同时启动（不同 SubAgent）。
- **L11 写作各章节** 可并行：Method / Results / Discussion 三章可由不同 SubAgent 并行起草，最后整合（这是现有 LS Skill 的 2-2-1 写作法适用场景）。

### 4.3 反馈循环（必要时回退）

- **L4 → L2**：检索发现需求量过大或过小时，回 L2 调整 PICO 概念广度（Cooper 5e Ch.2 line 946-948 概念收窄/拓宽规则）。
- **L6 → L4**：筛选发现关键文献被检索式漏掉，回 L4 增补检索式（Cooper 5e Ch.1 line 783）。
- **L9 → L7**：合成时发现某研究字段缺失，回 L7 补提取或联系作者。
- **L9 → L2**（罕见）：异质性极高 + 无法用预设 moderator 解释，回 L2 重审 PICO 是否过宽（Cochrane v6.5 Ch.2 §2.5.2 协议修订 5 问 + 偏倚警告）。

### 4.4 协议修订规则

任何反馈循环导致的协议偏离都必须**显式记录**（PRISMA-P 条目 4 Amendments + Cochrane v6.5 Ch.2 §2.5.2）：原协议版本 / 修订内容 / 时间 / 原因 / 是否影响 RoB 偏倚 / 敏感性分析。事后改假设从 exploratory 提升为 primary（HARKing）是严禁的。

---

## 5. 阶段质量门槛

每阶段的输出"何时算合格"——这是 Wave 3 验证的依据。

| 阶段 | 合格门槛（必满足全部） |
|---|---|
| **L1** | 类型明示 + 方法学路径 + 已有综述差异化论证 + Cooper 1988 六维度归类 |
| **L2** | 每 P/I/C/O 操作化定义 + 假设三分（心理学）+ Cochrane 三层 PICO 预设两套（Review + Synthesis）|
| **L3** | 注册 ID 或显式"未注册"声明 + PRISMA-P 17 项完整 + 检索式草稿 |
| **L4** | ≥ 1 主数据库完整可执行检索式 + 主题词 + 自由文本 + PRESS 评审记录 |
| **L5** | PRISMA-S 16 项完整 + 命中数记录 + 灰色文献覆盖（系统/元分析）+ 检索 ≤ 6 个月内 |
| **L6** | PRISMA 流程图 4 阶段 + Cohen's κ + 排除全文表 + 双盲筛选记录（系统/范围/元分析）|
| **L7** | 8 类信息全覆盖 + 双人 κ ≥ 0.7 + 缺失数据策略 + 心理测量字段（心理学场景）|
| **L8** | 每研究 × 每域评估 + 整体判定 + 与 GRADE 域 1 衔接 + 工具与设计匹配（无 RoB 2 评 NRSI）|
| **L9** | 方法选择理由 + 可视化 + 异质性 4 指标 + 出版偏倚 ≥ 2 种检验（K ≥ 10）+ 预测区间（心理学元分析）|
| **L10** | 每结局 5 降级 + 3 升级评估 + Summary of Findings 表 + 详细注脚 |
| **L11** | 明示报告标准 + 核查清单 + APA 7 / GB/T 7714 引用一致 + PRISMA 24-27 完整 |
| **L12** | AMSTAR 2 16 项 + 关键域无致命弱点 + 整体置信度评定 + 中文期刊自检报告（中文场景）|

---

## 6. 与其他 SSOT 的对接清单

每阶段引向哪个功能层 SSOT 获取具体方法论细节：

| 阶段 | 主要对接 SSOT | 次要对接 |
|---|---|---|
| **L1** | SSOT-REVIEW-TYPES（7 类决策树） | SSOT-MODE-PROFILES（严格 vs 学习模式） |
| **L2** | SSOT-PICO-FRAMEWORKS（14 框架） | SSOT-METHODOLOGY-TERMINOLOGY（PICO 等术语） |
| **L3** | SSOT-PRISMA-S-TEMPLATE（部分含协议） | SSOT-EXPERT-METHODOLOGY-INSIGHTS（开放科学） |
| **L4** | SSOT-SEARCH-STRATEGY（6 步法 + 主题词） | SSOT-PRISMA-S-TEMPLATE、SSOT-CHINESE-CONTEXT |
| **L5** | SSOT-PRISMA-S-TEMPLATE（16 项） | SSOT-SEARCH-STRATEGY（灰色文献 + 引文追踪） |
| **L6** | SSOT-PRISMA-FLOW-DIAGRAM（4 阶段模板） | SSOT-AI-FAILURE-DEFENSES（双盲机制 LLM 实现） |
| **L7** | SSOT-EXTRACTION-FIELDS（必含字段） | SSOT-EFFECT-SIZE-DECISION（元分析时） |
| **L8** | SSOT-ROB-TOOL-MAPPING（设计 × 工具） | SSOT-PSYCHOLOGY-SUPPLEMENTS（SCED/COSMIN）|
| **L9** | SSOT-SYNTHESIS-METHODS、SSOT-EFFECT-SIZE-DECISION | SSOT-PSYCHOLOGY-SUPPLEMENTS（8 议题）|
| **L10** | SSOT-GRADE-FRAMEWORK（5 降级 3 升级） | SSOT-SYNTHESIS-METHODS（SoF 字段对接）|
| **L11** | SSOT-REPORTING-STANDARDS（类型 × 标准映射） | SSOT-PSYCHOLOGY-SUPPLEMENTS、SSOT-CHINESE-CONTEXT、SSOT-WORDCOUNT-RULES |
| **L12** | SSOT-AMSTAR-2-CHECKLIST（16 项） | SSOT-CHINESE-CONTEXT（期刊自检报告）|

**跨阶段引用**：SSOT-AI-FAILURE-DEFENSES 在 L6/L7/L9/L11 都被引用（4 类失败的不同阶段防御）；SSOT-EXPERT-METHODOLOGY-INSIGHTS 在 L1/L3/L9 引用（教材冲突仲裁、LLM 框架边界、Open Science 时代审查）。

---

## 7. 版本与维护

### 7.1 版本控制

- **当前版本**：1.0.0（2026-04-26）
- **维护规则**：本 SSOT 是 Decisional 文档，任何修改需主 Agent 批准并同步更新所有引用本 SSOT 的 Skill。
- **次版本号 +1**（如 1.0.0 → 1.1.0）：新增阶段间依赖、新增综述类型、矩阵格调整。
- **主版本号 +1**（如 1.0.0 → 2.0.0）：12 阶段骨架本身调整（如合并/拆分阶段）。

### 7.2 变更日志

| 版本 | 日期 | 变更 |
|---|---|---|
| 1.0.0 | 2026-04-26 | 初始版本（基于 W0B1-W0B5 教材提取 + UNIFIED_PROBLEM_CATALOG §1）|

### 7.3 引用本 SSOT 的方式

- 在 Skill SKILL.md 中：`参见 review-methodology-foundations/SSOT-LIFECYCLE-12-PHASES.md §N`
- 在其他 SSOT 中：`见 SSOT-LIFECYCLE-12-PHASES §3.X` 或 `阶段 LX 详见 SSOT-LIFECYCLE-12-PHASES`
- 在评审报告中：`本综述对应 L4 检索（SSOT-LIFECYCLE-12-PHASES §2 L4）质量门槛`

### 7.4 反馈与修订

发现以下情况时报告给主 Agent，触发 SSOT 更新：
- 教材新版（如 Cooper 6e、Cochrane v7、PRISMA 2025）调整了阶段定义
- 实战中发现 12 阶段无法覆盖某综述类型（如 living systematic review、AI-augmented review）
- 综述类型 × 阶段矩阵与新报告标准（如 PRISMA-AI、PRISMA-LSR 2024）不一致

---

## §8 应用与回归导航

| 调用 Skill | 调用阶段 | 应集成的章节 | 读完应回到 |
|---|---|---|---|
| field-overview-review | 全阶段 | §1 总览 + §3 适用矩阵 | SKILL.md §3 派发 L1 SubAgent / 各阶段 SubAgent |
| field-evolution-review | 全阶段 | §1 总览 + §3 适用矩阵（路径 A 叙述 / 路径 B 元叙事） | SKILL.md §3 + §4 工作流 |
| literature-set-review | 全阶段（跳 L4-L5） | §3 适用矩阵 LS 列 | SKILL.md §4 8 阶段映射 12 阶段表 |
| systematic-review | 全阶段 | §1-§5 完整 | SKILL.md §3 派发各阶段 SubAgent |
| meta-analysis | 全阶段（含 L9.1） | §1-§5 + L9 子阶段 | SKILL.md §4.2 L9 拆 10 子阶段 |
| theoretical-review | L1/L4/L9/L11 | §3 TR 适用列 | SKILL.md §4 5 阶段映射 12 阶段 |
| 所有其他 SSOT | 全文 | §1 阶段坐标 | 继续在该 SSOT 阶段适用范围 |

---

**文档结束。本 SSOT 是所有 Skill 工作流的骨架。**
