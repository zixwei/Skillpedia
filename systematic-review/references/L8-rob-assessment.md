---
ref_id: L8-rob-assessment
phase: L8 风险偏倚评估
upstream_section: SKILL.md §4.2.7 L8 风险偏倚评估（按研究设计选工具）+ §10.3 默认 RoB 工具选择披露
downstream_returns: 主 Agent 派发 RoB SubAgent → L9 综合（RoB 概况进入 L9 SWiM 论述 + L10 GRADE 降级）
loaded_when: 当 L7 提取完成、主 Agent 需要按研究设计选用 RoB 工具时；当主 Agent 处理单被试设计需要明确 SCED Scale 或 RoBiNT Scale（不是 SCRIBE）时
upstream_dependencies:
  - decisions/07_data_types.md（含 study_design 字段，决定 RoB 工具）
  - decisions/03_mode_decision.md（严格 vs 学习模式决定 5 域完整 vs 简化 3-4 项）
  - review-methodology-foundations/references/SSOT-ROB-TOOL-MAPPING.md
focus: SR L8 阶段 RoB 工具选择决策树（10 类设计）+ SubAgent 编排（单 / 双盲 / 分组并行）+ AI 失败防御 + RoB 工具选择诚实披露原文（C4 三段，应用 SKILL.md §10.3）。**关键修缮：单被试设计用 SCED Scale 或 RoBiNT Scale（不是 SCRIBE — SCRIBE 是单被试报告指南）**。
---

# L8: 风险偏倚评估（按研究设计选工具，SCED/RoBiNT 而非 SCRIBE）

## 我是哪一步

L8 RoB 评估（在 L7 提取完成之后）。本阶段按 L7 提取的 study_design 字段自动路由 RoB 工具，每篇研究按对应工具完整域评分。

## 读完回到哪

读完后主 Agent 派发 1 个或多个 rob-assessment-agent（按设计分组并行可选）。完成后回到 SKILL.md §4.2.8 L9 综合（RoB 概况影响 SWiM 论述 + L10 GRADE 降级）。

参见 review-methodology-foundations/SSOT-ROB-TOOL-MAPPING.md（完整工具映射 + 各工具操作规范）。

本文件聚焦 systematic-review 在 L8 阶段的工具选择决策与 SubAgent 执行规范，含 W5_FIX_PLAN E.P0.7 SCED/RoBiNT 修复 + W5_FIX_PLAN E.P1.4 RoB 工具选择诚实披露。

---

## 1. 工具选择决策树（首要任务）

详见 SSOT-ROB-TOOL-MAPPING §1 工具切换决策树。简化决策表：

| 研究设计 | 推荐工具 | 章节 |
|---|---|---|
| 随机对照试验（RCT，含 cluster / crossover / factorial） | **RoB 2** | SSOT-ROB-TOOL-MAPPING §3 |
| 非随机干预研究（NRSI，cohort / quasi-experimental / case-control with intervention）| **ROBINS-I** | SSOT-ROB-TOOL-MAPPING §4 |
| 队列研究（observational cohort）| **ROBINS-E** 或 NOS | SSOT-ROB-TOOL-MAPPING §5 |
| 横断面研究 | **JBI Cross-sectional** 或 NOS | SSOT-ROB-TOOL-MAPPING §6 |
| 病例对照（无干预） | **NOS Case-Control** | SSOT-ROB-TOOL-MAPPING §6 |
| 诊断准确性 | **QUADAS-2** | SSOT-ROB-TOOL-MAPPING §7 |
| 质性研究 | **CASP Qualitative** 或 JBI Qualitative | SSOT-ROB-TOOL-MAPPING §8 |
| 测量工具研究 | **COSMIN** | SSOT-ROB-TOOL-MAPPING §9 |
| 单被试设计 | **SCED Scale** 或 **RoBiNT Scale**（**不是 SCRIBE** — SCRIBE 是单被试**报告指南**，不是 RoB 工具） | SSOT-ROB-TOOL-MAPPING §11.2 / §11.3 |
| 神经影像研究 | **Neuroimaging Quality Reporting** | SSOT-ROB-TOOL-MAPPING §11 |

### 1.1 混合设计的处理

如果纳入研究包含多种设计：
- 按设计分组，各组用对应工具评估
- 主稿 Methods 节明示多工具使用 + 各工具的纳入研究列表
- 综合阶段（L9）按设计分别处理或合并报告

### 1.2 PsychOS / 心理学研究类型的特殊处理

参见 SSOT-PSYCHOLOGY-SUPPLEMENTS。心理学综述常见的设计与工具映射：

| 心理学研究类型 | 推荐工具 |
|---|---|
| 心理治疗 RCT | RoB 2 |
| 心理学纵向队列 | ROBINS-E 或 NOS |
| 心理学测量综述（Meta-analysis of Coefficients） | COSMIN + 信度概化 |
| 实验室实验（非临床） | RoB 2（ROB-2 for non-randomized 暂不可用，按 ROBINS-I）|
| 单组前后测设计（与 RCT 同池的干预效应 MA） | **ROBINS-I** uncontrolled before-after 变体（主推）；JBI Quasi-Experimental 仅学习模式轻量替代 — 收敛依据详见 SSOT-ROB-TOOL-MAPPING §4.14.2 / Cochrane Handbook Ch.25 §25.5（章作者 Sterne et al.）|

---

## 2. RoB 2 操作（systematic-review 最常用）

详见 SSOT-ROB-TOOL-MAPPING §3。简化要点：

### 2.1 5 个核心域

| Domain | 主题 |
|---|---|
| Domain 1 | Bias arising from the randomization process |
| Domain 2 | Bias due to deviations from intended interventions |
| Domain 3 | Bias due to missing outcome data |
| Domain 4 | Bias in measurement of the outcome |
| Domain 5 | Bias in selection of the reported result |

### 2.2 Effect of Interest（ITT vs Per-Protocol）

每篇研究必须先确定 effect of interest：
- **Effect of assignment to intervention**（ITT 路径）：评估"分配到该治疗"的效果
- **Effect of adhering to intervention**（Per-Protocol 路径）：评估"实际接受治疗"的效果

两者的 RoB 评估在 Domain 2 不同。

### 2.3 Signaling Questions

每个域有 4-7 个 Signaling Questions（Yes/Probably yes / No/Probably no / No information）：
- 完整列表参见 SSOT-ROB-TOOL-MAPPING §3.5-3.9
- 答案组合通过算法判定域级 RoB（Low / Some Concerns / High）
- Cochrane 提供官方算法表（参见 RoB 2 工具网站）

### 2.4 Overall Risk of Bias 整合

5 域评估完成后整合（Cochrane v6.5 Ch.8 §8.2.4 Table 8.2.b）：
- 任何域 = High → Overall = High
- 任何域 = Some Concerns（无 High）→ Overall = Some Concerns
- 全部域 = Low → Overall = Low

### 2.5 Direction of Bias（可选）

每个 RoB 判定可附 direction（在 Some Concerns 或 High 时推荐）：
- Favours experimental（偏向实验组）
- Favours comparator（偏向对照组）
- Towards null（趋零）
- Away from null（远离零）
- Unpredictable

---

## 3. ROBINS-I 操作（NRSI 主用）

详见 SSOT-ROB-TOOL-MAPPING §4。

### 3.1 7 个域

| Domain | 主题 |
|---|---|
| Domain 1 | Bias due to confounding |
| Domain 2 | Bias in selection of participants |
| Domain 3 | Bias in classification of interventions |
| Domain 4 | Bias due to deviations from intended interventions |
| Domain 5 | Bias due to missing data |
| Domain 6 | Bias in measurement of outcomes |
| Domain 7 | Bias in selection of the reported result |

### 3.2 Target Trial 概念

ROBINS-I 的核心是构造"target trial"——理想化的随机对照试验。每篇 NRSI 与 target trial 比较，识别偏倚。

### 3.3 5 级评分

ROBINS-I 比 RoB 2 多一级：
- Low risk（与 well-conducted RCT 等同）
- Moderate risk
- Serious risk
- Critical risk
- No information

---

## 4. SubAgent 编排（RoB 评估）

### 4.1 编排选项

**选项 A：单 SubAgent 处理全部研究**（适合 < 20 篇）
```
派 1 个 rob_assessment_agent
加载：纳入研究全文 + L7 提取数据 + 选定 RoB 工具规范
输出：每篇研究的 RoB 评估表（含每域评分 + 理由 + signaling questions 答案）
```

**选项 B：双人评估（严格模式推荐）**
```
派 2 个独立 rob_assessment_agent（双盲）
+ 1 个仲裁 SubAgent
（编排同 L6/L7 双盲）
计算评估一致性（Cohen's κ on overall risk）
```

**选项 C：按研究分组并行**（适合 > 20 篇，多设计混合）
```
按研究设计分组：
  - rob_2_subagent: RCT 研究
  - robins_i_subagent: NRSI 研究
  - quadas_subagent: 诊断研究
（同消息内并行）
每组内可叠加双盲
```

### 4.2 SubAgent 必读

每个 RoB SubAgent prompt 必含：
- L7 提取数据（特别 M 类方法学字段）
- 纳入研究全文（PDF/HTML）
- review-methodology-foundations/SSOT-ROB-TOOL-MAPPING.md（按选定工具的对应章节）
- 本文件 §2 / §3 工具操作要点
- 输出契约：CSV 格式（每行 1 篇研究，每列 1 个域）+ 理由文本（独立 .md）

### 4.3 SubAgent 输出契约

- `rob_assessment_<tool>.csv`：评估结果矩阵
- `rob_rationale_<tool>.md`：每篇研究每域的判断理由
- `rob_summary_table.md`：综述层面的总结表（ready for 主稿）
- `rob_traffic_light_plot.md`：可视化数据装配（发表级图 = ma-plots `rob_traffic.py` 固定命令渲染，SR SKILL §13.4）

---

## 5. RoB 综合表与可视化

### 5.1 RoB 综合表（主稿 Results 节必含）

格式示例（RoB 2）：

| Study | D1 Random | D2 Deviation | D3 Missing | D4 Measurement | D5 Reporting | Overall |
|---|---|---|---|---|---|---|
| Smith 2020 | Low | Low | Low | Some | Low | Some |
| Chen 2021 | Some | Low | High | Low | Low | High |
| Wang 2022 | Low | Low | Low | Low | Low | Low |

### 5.2 Traffic Light Plot（推荐）

可视化每域评分（绿/黄/红）。L11 写作阶段用 ma-plots `rob_traffic.py` 固定命令渲染（domains CSV 契约 = `meta-analysis/references/rob-figure-contract.md`；QC exit≠0 不落盘；SR SKILL §13.4）。

### 5.3 Summary Plot（汇总）

每域跨研究的评分分布（如"Domain 1: 60% Low, 30% Some Concerns, 10% High"）。

---

## 6. RoB 与 GRADE 的对接（L10 准备）

L8 输出直接进入 L10 GRADE 评估的"Risk of Bias"降级因素：
- 综述层面 RoB 概况：Low / Some Concerns / High 的研究数分布
- 关键 outcome 的 RoB 风险（如某 outcome 的研究多为 High）
- 敏感性分析（仅 Low RoB 研究的合并结果 vs 全部研究）

详见 references/L10-grade.md。

---

## 7. AI 失败防御（L8 阶段）

详见 SSOT-AI-FAILURE-DEFENSES。

### 7.1 RoB 评分的置信度

RoB SubAgent 必须为每个 signaling question 标注置信度：
- High：原文明确说明（如"computer-generated random sequence"）
- Medium：原文部分说明 + 推断
- Low：原文未说明，需"No information"

不允许猜测 High 置信度。

### 7.2 RoB 评估的元数据原样传递

RoB SubAgent 不允许：
- 把"未说明"自动判为 Low risk（这是常见错误）
- 把"未说明"自动判为 High risk（也是错误）
- 必须遵守工具规范的"No information"路径

---

## 8. 严格 vs 学习模式差异

| 维度 | 严格模式 | 学习模式 |
|---|---|---|
| 工具完整性 | 完整域评估（如 RoB 2 全 5 域 + signaling questions） | 简化（核心 3-4 项，按工具）|
| 双人评估 | 推荐（一致性 κ ≥ 0.70）| 单 SubAgent + 抽样复核 |
| Direction of bias | 推荐 | 跳过 |
| 综合表 | 完整 + Traffic Light Plot | 简化表格 |

---

## 9. 默认 RoB 工具选择的诚实披露（C4 三段体例，W5_FIX_PLAN E.P1.4）

主稿 Methods 节"Study Risk of Bias Assessment"必含以下完整披露原文（用户拷贝以下 markdown 代码块即可用，W5.4 R7）：

```markdown
**Study Risk of Bias Assessment.** We followed Cochrane Handbook v6.5 §8 / §25 / §28
recommendations for RoB tool selection by study design: RCT → RoB 2; non-randomized
intervention studies (NRSI) → ROBINS-I; diagnostic accuracy → QUADAS-2; cohort →
ROBINS-E or NOS; cross-sectional → JBI Cross-sectional or NOS; case-control without
intervention → NOS Case-Control; qualitative → CASP Qualitative or JBI Qualitative;
measurement instrument studies → COSMIN; **single-case experimental designs → SCED
Scale or RoBiNT Scale (NOT SCRIBE — SCRIBE is a single-case reporting guideline,
not a risk-of-bias tool)**.

In the present review, we implemented automated RoB tool selection using a SubAgent
that maps the extracted study_design field (from L7) to the corresponding RoB tool
per SSOT-ROB-TOOL-MAPPING. This implementation differs from human-led RoB tool
selection in 3 respects: (1) the SubAgent maps designs based on the extracted
study_design field rather than reading full methods sections of each study, which
may miss design nuances (e.g., quasi-RCT vs. true RCT); (2) edge cases (cluster-RCT
with crossover, factorial-with-fractional, hybrid-effectiveness-implementation
trials) may be misclassified by automated mapping and were flagged for human
arbitration; (3) hybrid mixed-methods studies were flagged for manual tool selection
review since automated mapping cannot reliably distinguish between qualitative-
dominant vs quantitative-dominant studies.

We mitigated (1) by requiring the SubAgent to flag uncertain mappings (confidence <
High) for human review; (2) by routing uncertain cases through an Arbitration
SubAgent with documented decision rationale; (3) by reporting the design-to-tool
mapping log transparently in Supplementary Material X. We acknowledge in the
Discussion (Limitations section) this LLM-mediated tool selection as a deviation
from manual RoB tool selection by trained methodologists. Note: for single-case
designs, we explicitly used SCED Scale (Tate et al. 2008) or RoBiNT Scale (Tate et
al. 2013), not SCRIBE (Single-Case Reporting guideline In BEhavioural interventions,
Tate et al. 2016), because SCRIBE is a reporting guideline analogous to PRISMA, not
a risk-of-bias tool analogous to RoB 2.
```

### 9.1 不允许的披露方式

不允许：
- "We assessed risk of bias using SCRIBE for single-case studies"（**这是错误的工具引用**）
- "RoB tool was selected by AI"（不说明依据 + 缓解）
- 跳过工具选择披露（违反 AMSTAR 2 项 9 / Critical Domain 4）

### 9.2 单被试设计的工具区分（关键）

| 工具 | 类型 | 用途 | 何时使用 |
|---|---|---|---|
| **SCED Scale**（Tate et al. 2008）| RoB 工具 | 评估单被试研究偏倚（11 项） | L8 RoB 评估 |
| **RoBiNT Scale**（Tate et al. 2013）| RoB 工具 | 评估单被试研究偏倚（15 项，更严） | L8 RoB 评估 |
| **SCRIBE**（Tate et al. 2016）| **报告指南** | 单被试报告完整性核查 | **L11 写作核查（不是 L8 RoB）** |

**Cochrane v6.5 + 单被试方法学社区共识**：单被试 RoB 用 SCED 或 RoBiNT；单被试报告完整性用 SCRIBE。两者用途不同，不可混用。

---

## 10. 自检（L8 落盘前）

主 Agent 进入 L9 前自检：

- [ ] 工具选择对齐研究设计（按 §1 决策表）
- [ ] **单被试设计使用 SCED 或 RoBiNT，不使用 SCRIBE 作为 RoB 工具**（W5_FIX_PLAN E.P0.7）
- [ ] 多设计的研究已分组评估
- [ ] 每篇研究的所有域已评分（无遗漏）
- [ ] 每域评分有理由 + 置信度
- [ ] 双人评估（如严格模式）一致性 κ ≥ 0.70
- [ ] RoB 综合表已生成（ready for L11 主稿）
- [ ] Traffic Light / Summary plot 数据已装配（domains CSV 契约就绪，`rob_traffic.py` 渲染 exit 0；SR SKILL §13.4）
- [ ] RoB 概况已为 L10 GRADE 评估准备
- [ ] AI 失败防御（"No information"路径不擅自判定）已遵守
- [ ] 主稿 Methods 节"Study Risk of Bias Assessment"已嵌入 §9 完整披露原文（含 SCED/RoBiNT 单被试工具明确区分 SCRIBE）
