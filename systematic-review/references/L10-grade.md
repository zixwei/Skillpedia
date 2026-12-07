---
ref_id: L10-grade
phase: L10 GRADE 证据等级
upstream_section: SKILL.md §4.2.9 L10 GRADE 证据等级
downstream_returns: 主 Agent 派发 grade-assessment-agent → L11 写作（含 SoF 表呈现）+ L12 自评
loaded_when: 当主 Agent 进入 L10 GRADE 评估时；当 L9 综合完成需要为关键 outcome 评 GRADE（5 降 + 3 升）时；当走质性路径需要切换 GRADE-CERQual 时
upstream_dependencies:
  - decisions/08_rob_tool_decision.md（L8 RoB 评估 → GRADE Risk of Bias 降级输入）
  - decisions/09_synthesis_decision.md（L9 综合方法 → GRADE Inconsistency / Imprecision 输入）
  - review-methodology-foundations/references/SSOT-GRADE-FRAMEWORK.md（完整 GRADE 框架 + 操作判定流程）
focus: SR L10 阶段的执行操作 — 起始等级判定（RCT High / NRSI Low）+ 5 降级因素（RoB / Inconsistency / Indirectness / Imprecision / Publication Bias）+ 3 升级因素（仅 NRSI）+ Summary of Findings 表（9 字段）+ GRADE-CERQual（质性路径）。学习模式跳过 GRADE 但必须按 references/L3-mode-disclosures.md §3 披露。
---

# L10: GRADE 证据等级（5 降 + 3 升 + SoF 表）

## 我是哪一步

L10 GRADE 证据等级评估（在 L8 + L9 完成之后）。

## 读完回到哪

主 Agent 派发 grade-assessment-agent（严格模式可叠加双 SubAgent + 仲裁），完成后回到 SKILL.md §4.2.10 L11 写作（references/L11-prisma-reporting.md，SoF 表作为核心交付物）。

参见 review-methodology-foundations/SSOT-GRADE-FRAMEWORK.md（完整 GRADE 框架 + 操作判定流程）。

本文件聚焦 systematic-review 在 L10 阶段的执行操作。

---

## 1. GRADE 框架核心

GRADE（Grades of Recommendation, Assessment, Development and Evaluation）是评估**每个关键 outcome** 证据等级的标准框架。

### 1.1 4 个等级

| 等级 | 含义 | 起始 |
|---|---|---|
| **High** ⨁⨁⨁⨁ | 我们对效应估计非常有信心 | RCT 起始 |
| **Moderate** ⨁⨁⨁○ | 我们对效应估计有中等信心 | NRSI（with ROBINS-I）的最高起始 |
| **Low** ⨁⨁○○ | 我们对效应估计的信心有限 | NRSI 起始 |
| **Very Low** ⨁○○○ | 我们对效应估计几乎没有信心 | — |

### 1.2 起始等级判定

参见 SSOT-GRADE-FRAMEWORK §1.2。
- RCT 起始：High
- NRSI 起始：Low（如使用 ROBINS-I 评估，可"不降两级"豁免到 Moderate；详见 SSOT-GRADE-FRAMEWORK §1.3）
- 单观察研究（无对照）起始：Very Low

---

## 2. 5 个降级因素

参见 SSOT-GRADE-FRAMEWORK §2。每个降级 1 级或 2 级。

### 2.1 Risk of Bias

直接来自 L8 RoB 评估的综合：
- **Not serious** (0 级降级)：研究多为 Low RoB 或个别 Some Concerns
- **Serious** (-1 级)：多数研究 Some Concerns 或部分 High RoB
- **Very serious** (-2 级)：多数研究 High RoB

判定流程参见 SSOT-GRADE-FRAMEWORK §2.1。

### 2.2 Inconsistency

多研究间的异质性：
- 4 类指标（视觉重叠 / I² / Q 检验 / 95% PI）
- 阈值参见 SSOT-GRADE-FRAMEWORK §2.2
- 单研究情境特殊规则（k = 1 时不降级，但需在 Imprecision 体现）

### 2.3 Indirectness

参见 SSOT-GRADE-FRAMEWORK §2.3。
- 5 维 Indirectness 判定表（Cochrane v6.5 Table 14.2.b）：Population / Intervention / Comparator / Outcome / Setting
- 每维评估"间接程度" → 综合判定

### 2.4 Imprecision

CI 宽度与最小重要差异（MID）的关系：
- 两阶段判定（Cochrane v6.5 Ch.14 §14.2.2 (4)）
- Schünemann 2016 简化阈值（参见 SSOT-GRADE-FRAMEWORK §2.4）

### 2.5 Publication Bias

- 评估方法（Egger / Begg / funnel plot / trim-and-fill / selection models）
- 详见 SSOT-GRADE-FRAMEWORK §2.5

---

## 3. 3 个升级因素（仅 NRSI 适用）

参见 SSOT-GRADE-FRAMEWORK §3。

### 3.1 升级前置门槛

GRADE 升级**仅在 NRSI 且 RoB Not serious 时**适用。RCT 不升级（已起始 High）。

### 3.2 Large Magnitude of Effect

阈值（Cochrane v6.5 Ch.14 §14.2.3 (1)）：
- RR ≥ 2.0 或 ≤ 0.5（点估计）→ 升 1 级
- RR ≥ 5.0 或 ≤ 0.2（点估计）→ 升 2 级

### 3.3 Dose-Response Gradient

清晰的剂量-反应关系（多剂量水平 + 趋势检验显著）→ 升 1 级。

### 3.4 Plausible Confounders Reduce Effect

可信混杂因素若降低观察到的效应，则真实效应更大 → 升 1 级。

---

## 4. Summary of Findings 表（核心交付物）

### 4.1 SoF 表 9 字段

参见 SSOT-GRADE-FRAMEWORK §4。每个关键 outcome 一行，9 字段：

| # | 字段 | 内容 |
|---|---|---|
| 1 | Outcomes | outcome 名称 + 时间点 + 测量工具 |
| 2 | Anticipated absolute effects: Risk with [comparator] | 对照组绝对风险（基线）|
| 3 | Anticipated absolute effects: Risk with [intervention] | 干预组绝对风险（基于综合估计）|
| 4 | Relative effect (95% CI) | 相对效应 + CI |
| 5 | № of participants (studies) | 总参与者数（研究数）|
| 6 | Certainty of the evidence (GRADE) | GRADE 等级 + 降级理由 |
| 7 | Comments | 解读（如临床意义）|

### 4.2 GRADEpro 工具

GRADEpro GDT（https://www.gradepro.org/）是制作 SoF 表的标准工具：
- 支持互动评估（自动生成等级）
- 输出标准 SoF 表（PDF / Word / 互动式 HTML）
- LLM 流程中可不直接使用 GRADEpro，但 SoF 表格式应一致

### 4.3 SoF 表呈现位置

主稿：
- Results 节末尾或 Discussion 节开头
- 推荐附件式呈现（如表 1 或附录表）

---

## 5. GRADE-CERQual（质性证据综合）

如 L9 走质性证据综合路径（主题综合 / 元民族志），GRADE 切换到 GRADE-CERQual：

### 5.1 4 个维度

| 维度 | 含义 |
|---|---|
| Methodological Limitations | 方法学局限（来自 L8 质性 RoB）|
| Coherence | 连贯性（综合的内部一致性）|
| Adequacy | 充分性（数据量与丰富度）|
| Relevance | 相关性（综合与综述问题的契合度）|

### 5.2 4 级等级

- High confidence
- Moderate confidence
- Low confidence
- Very Low confidence

详见 SSOT-GRADE-FRAMEWORK 相关章节。

---

## 6. SubAgent 编排（GRADE 评估）

### 6.1 SubAgent 设计

派 1 个 grade_assessment_agent：
- 输入：L8 RoB 评估 + L9 综合结果 + 关键 outcome 列表
- 加载：SSOT-GRADE-FRAMEWORK.md + 本文件
- 输出：每个关键 outcome 的 GRADE 表 + SoF 表

### 6.2 严格模式推荐双 SubAgent

派 2 个独立 grade_assessment_agent + 1 个仲裁 SubAgent：
- 评估一致性 → κ 报告
- 不一致项仲裁

### 6.3 SubAgent 输出契约

- `grade_assessment.csv`：每行 1 个 outcome，每列 1 个评估维度
- `grade_rationale.md`：每个降级 / 升级的判断理由
- `summary_of_findings.md`：完整 SoF 表（按 §4.1 的 9 字段）

---

## 7. AI 失败防御（L10 阶段）

详见 SSOT-AI-FAILURE-DEFENSES。

### 7.1 GRADE 评分的置信度

GRADE SubAgent 必须为每个降级 / 升级判断标注置信度：
- High：原文 / RoB / 综合提供清晰依据
- Medium：依据需推断
- Low：依据不充分（避免使用 Low 置信度做"重要"判断）

### 7.2 不允许"按需调整"等级

GRADE 评级必须基于客观判定流程，不允许：
- 为了"显得有结论"提升等级
- 为了"保守"降级
- 不依据降级 / 升级因素直接给等级

每个等级都要有"哪个因素降 / 升 X 级"的清晰记录。

---

## 8. GRADE 与综述类型的对应

| 综述类型 | GRADE 适用 |
|---|---|
| systematic-review（量化）| ✓ 标准 GRADE（5 降 + 3 升）|
| systematic-review（质性）| ✓ GRADE-CERQual |
| meta-analysis | ✓ 标准 GRADE（依赖 systematic-review L8 RoB）|
| field-overview-review（整合）| 推荐但不强制 |
| field-evolution-review | 一般不适用（叙述综述）|
| theoretical-review | 不适用 |

---

## 9. 严格 vs 学习模式差异

| 维度 | 严格模式 | 学习模式 |
|---|---|---|
| GRADE 评估 | 每关键 outcome 评估 | 跳过（披露中声明）|
| 5 降级 + 3 升级 | 完整应用 | — |
| SoF 表 | 完整 9 字段 | — |
| 双 SubAgent | 推荐 | — |
| GRADEpro 工具 | 推荐 | — |

学习模式跳过 GRADE 但必须在 Limitations 中说明"未做证据等级评估"。

---

## 10. 自检（L10 落盘前）

主 Agent 进入 L11 前自检：

- [ ] 关键 outcome 列表已确定（与 L2 PICO 的 Outcome 对应）
- [ ] 每个关键 outcome 的起始等级已判定（RCT/NRSI/质性）
- [ ] 5 降级因素已逐项评估（Not serious / Serious / Very serious）
- [ ] 3 升级因素已评估（仅 NRSI 适用）
- [ ] 最终 GRADE 等级有清晰理由记录
- [ ] SoF 表已生成（9 字段）
- [ ] 质性路径已切换 GRADE-CERQual（如适用）
- [ ] AI 失败防御（不"按需调整"等级）已遵守
- [ ] SoF 表已为 L11 主稿呈现准备

---

## 11. 与下游对接

### 11.1 L11 主稿写作

- SoF 表作为主稿核心交付物之一
- Results 节呈现各 outcome 的 GRADE 等级
- Discussion 节解读证据等级对结论的影响

### 11.2 L12 自评对接

GRADE 评估的存在 + 完整性影响 AMSTAR 2 项 14（异质性讨论）+ 项 13（RoB 解读）的自评。
