---
ref_id: L12-amstar2-self-assessment
phase: L12 综述自评（最终阶段）
upstream_section: SKILL.md §4.2.11 L12 综述自评（AMSTAR 2 + ROBIS）
downstream_returns: 主 Agent 整理交付物给用户审视 → 进入 Wave 4 部署或继续修缮
loaded_when: 当主 Agent 进入 L12 自评（AMSTAR 2 16 项 + 报告标准合规）时；当严格模式需要 Tier 2 ROBIS 评估时；当学习模式按 references/L3-mode-disclosures.md §4 披露 AMSTAR 2 跳过原因时
upstream_dependencies:
  - **decisions/01-11_*.md 全部 11 个必读**（应用 references/decision-provenance.md §3 — L12 是消费 11 类决策档案的终极阶段）
  - 主稿 manuscript.md（L11 输出）
  - review-methodology-foundations/references/SSOT-AMSTAR-2-CHECKLIST.md（完整 16 项 + 7 关键域 + 4 级评分逻辑）
focus: SR L12 阶段的执行操作 — AMSTAR 2 16 项 + 7 关键域逐条自评 + 4 级置信度（High/Moderate/Low/Critically Low；严格模式目标 ≥ Moderate）+ ROBIS 21 项 4 域（Tier 2）+ 关键弱点修缮路径 + 自评 SubAgent 必为新 SubAgent（避免确认偏差）。
---

# L12: AMSTAR 2 自评 + ROBIS

## 我是哪一步

L12 综述自评（L11 完成后的最终阶段）。这是 SR 全流程的终点 — 主 Agent 在此阶段确认综述方法学质量是否达到目标置信度。

## 读完回到哪

主 Agent 派发 amstar-self-assessment-agent（严格模式可叠加 robis-agent）。**关键约束**：自评 SubAgent 必为新 SubAgent（非 L11 写作 SubAgent，避免确认偏差，应用 W0B7 PRES-004 多角度验证）。完成后整理 SKILL.md §12 文件命名清单的全部交付物给用户审视，进入 Wave 4 部署或返回修缮。

参见 review-methodology-foundations/SSOT-AMSTAR-2-CHECKLIST.md（完整 16 项 + 7 关键域 + 4 级评分逻辑）。

本文件聚焦 systematic-review 在 L12 阶段的执行操作。

---

## 1. AMSTAR 2 自评（强制）

systematic-review 严格模式必须做完整 AMSTAR 2 自评（16 项 7 关键域）。学习模式不强制但鼓励。

### 1.1 16 项一览

参见 SSOT-AMSTAR-2-CHECKLIST §1 完整条目。简化清单：

| # | 项 | Critical Domain | 来自 |
|---|---|---|---|
| 1 | PICO 包含？ | — | L2 |
| 2 | 协议预先建立 + 偏离说明？ | **CD 1** | L3 |
| 3 | 研究设计选择有解释？ | — | L1 |
| 4 | 综合检索策略？ | **CD 2** | L4 |
| 5 | 双盲筛选？ | — | L6 |
| 6 | 双人提取？ | — | L7 |
| 7 | 排除研究列表 + 理由？ | **CD 3** | L6 |
| 8 | 纳入研究详细描述？ | — | L7 |
| 9 | RoB 评估技术令人满意？ | **CD 4** | L8 |
| 10 | 报告资助来源？ | — | L7（资金字段）|
| 11 | 元分析方法适当？（如做元分析）| **CD 5** | L9（如适用）|
| 12 | RoB 对结果的影响评估？（如元分析）| — | L9 |
| 13 | RoB 在结果解读中体现？ | **CD 6** | L9 + L10 + L11 Discussion |
| 14 | 异质性的解释 + 讨论？ | — | L9 + L11 Discussion |
| 15 | 出版偏倚（如做量化合成）？ | **CD 7** | L9（如适用）|
| 16 | 利益冲突 + 资助披露？ | — | L11 Other Information |

### 1.2 7 关键域

参见 SSOT-AMSTAR-2-CHECKLIST §2。任一关键域失败都会显著降低综述置信度等级。

### 1.3 4 级置信度评分

参见 SSOT-AMSTAR-2-CHECKLIST §3。

| 等级 | 标准 |
|---|---|
| **High** | 0 个关键弱点 + 0-1 个非关键弱点 |
| **Moderate** | 0 个关键弱点 + ≥ 2 个非关键弱点 |
| **Low** | 1 个关键弱点（含或不含非关键弱点）|
| **Critically Low** | ≥ 2 个关键弱点（含或不含非关键弱点）|

systematic-review 严格模式目标：**Moderate** 或 **High**。

---

## 2. ROBIS（综述自身偏倚风险）

ROBIS（Risk of Bias in Systematic Reviews，Whiting et al. 2016 *J Clin Epidemiol*）评估综述本身的偏倚风险。

### 2.1 3 个评估阶段

| 阶段 | 评估对象 |
|---|---|
| Phase 1 | Assessing relevance（综述与综述问题的契合度）|
| Phase 2 | Identifying concerns about the review process（4 个域评估综述过程偏倚）|
| Phase 3 | Judging risk of bias in the review |

### 2.2 Phase 2 的 4 个域

| 域 | 内容 |
|---|---|
| 1 | Study eligibility criteria |
| 2 | Identification and selection of studies |
| 3 | Data collection and study appraisal |
| 4 | Synthesis and findings |

### 2.3 ROBIS vs AMSTAR 2

| 维度 | AMSTAR 2 | ROBIS |
|---|---|---|
| 用途 | 综述方法学质量 | 综述自身偏倚风险 |
| 输出 | 4 级置信度 | 3 级偏倚风险（Low/High/Unclear）|
| 项数 | 16 项 7 关键域 | 21 个 signaling questions（4 域）|
| 适用 | 一般 | 高度严谨场景 |

systematic-review 严格模式：AMSTAR 2 强制 + ROBIS 推荐（Tier 2）。

---

## 3. SubAgent 编排（自评阶段）

### 3.1 SubAgent 设计

派 1 个 amstar_self_assessment_agent：
- 输入：完整主稿 + 全部 L1-L11 产出文件
- 加载：SSOT-AMSTAR-2-CHECKLIST.md + 本文件
- 输出：16 项逐条自评 + 4 级置信度

严格模式可叠加 robis_assessment_agent（评估综述自身偏倚）。

### 3.2 自评 SubAgent 必读

- review-methodology-foundations/SSOT-AMSTAR-2-CHECKLIST.md
- 本文件
- 主稿全文 `manuscript.md`
- L1-L11 全部产出（特别 PICO / 协议 / 检索 / 筛选 / 提取 / RoB / 综合 / GRADE）

### 3.3 自评 SubAgent 输出契约

- `amstar2_self_assessment.md`：16 项逐条评估 + 4 级置信度 + 弱点清单
- `robis_assessment.md`（如严格模式）：4 域评估 + 总体偏倚等级
- 弱点清单 → Fix-Agent 修订（如时间允许）

### 3.4 自评 SubAgent 不能是 L11 写作的同一 SubAgent

避免确认偏差。自评 SubAgent 必须是新的 SubAgent，以"外部审计者"视角评估。

---

## 4. 关键弱点（Critical Domain）的常见失败模式

### 4.1 项 2（CD 1）：协议未预先建立或偏离未说明

最常见失败。修缮路径：
- 即使未注册，也必须在主稿 Methods 节"Protocol and Registration"声明状态（参见 references/L2-protocol-registration.md §1）
- 注册后修订必须显式记录

### 4.2 项 4（CD 2）：检索策略不够综合

修缮路径：
- 增加数据库（≥ 4 学科核心）
- 添加灰色文献检索
- 添加引文追踪
- 详见 references/L4-search-protocol.md

### 4.3 项 7（CD 3）：排除研究列表 + 理由

修缮路径：
- 全文排除阶段必须记录每篇研究的排除理由（按 §7.1 分类）
- 主稿 Supplementary Material 必含完整列表

### 4.4 项 9（CD 4）：RoB 评估工具不当

修缮路径：
- 工具按设计选（参见 references/L8-rob-assessment.md §1 决策表）
- 完整域评估（如 RoB 2 全 5 域）
- 不能用单一工具（如 NOS）评估所有设计

### 4.5 项 11（CD 5）：元分析方法不当（如做）

修缮路径：
- 切换 meta-analysis Skill
- 不在 systematic-review 内部做元分析

### 4.6 项 13（CD 6）：RoB 在结果解读中未体现

修缮路径：
- 主稿 Discussion 节必须明示 RoB 对结论的影响
- GRADE 评估的 Risk of Bias 降级理由必须详述

### 4.7 项 15（CD 7）：出版偏倚（如做量化）

修缮路径：
- meta-analysis Skill 必含至少 3 种出版偏倚检验（funnel plot / Egger / trim-and-fill / selection models / p-curve / PET-PEESE）
- systematic-review 走质性时必须在 Discussion 中评估出版偏倚的可能性

---

## 5. 自评结果的应用

### 5.1 主稿呈现

systematic-review 严格模式主稿应在 Discussion 节"Limitations of Review Processes"或独立"Quality of the Review (AMSTAR 2 Self-Assessment)"小节呈现：

```
**Quality of the Review (AMSTAR 2 Self-Assessment).** This systematic review was self-assessed
using AMSTAR 2 (Shea et al. 2017). The overall confidence rating is [High / Moderate / Low /
Critically Low], based on [N] critical weakness(es) and [M] non-critical weakness(es). The
critical weakness(es) [if any] are: [list]. We acknowledge these weakness(es) and discuss their
implications below: [discussion].
```

### 5.2 修缮决策

如自评结果不达标（< Moderate）：
- 选项 A：修缮短板 → 重跑相应阶段（如重做 L4 检索 / L8 RoB 评估）
- 选项 B：接受当前等级，在 Discussion 节充分披露（适合时间不允许大规模修缮的情况）
- 选项 C：降级到学习模式（不再追求严格模式 Moderate+）

### 5.3 与用户的沟通

主 Agent 必须向用户报告自评结果：
- 当前等级（High/Moderate/Low/Critically Low）
- 各关键域的状态
- 修缮建议（如不达标）

由用户决定是否进入 Wave 4 部署。

---

## 6. 严格 vs 学习模式差异

| 维度 | 严格模式 | 学习模式 |
|---|---|---|
| AMSTAR 2 自评 | 强制 | 鼓励但不强制 |
| AMSTAR 2 目标 | ≥ Moderate（最好 High）| — |
| ROBIS 评估 | 推荐（Tier 2）| 跳过 |
| 关键域达标 | 7 个全部通过 | — |
| 修缮回到 L4-L9 | 必须 | 可选 |

---

## 7. AMSTAR 2 自评的诚实性（关键）

AMSTAR 2 自评必须诚实：
- 不允许"美化"评估（如把"Some Concerns"写成"Low risk"）
- 不允许跳过未完成项（必须明示"Not satisfied"）
- 不允许伪装关键域（如用单 SubAgent 筛选写为"双盲"）

LLM 实现的诚实披露贯穿始终（L6 双盲披露 + L7 双人提取披露 + L12 自评诚实）。

---

## 8. 自检（L12 落盘前 + 综述完成）

主 Agent 完成 L12 后自检：

- [ ] AMSTAR 2 16 项已逐条评估
- [ ] 4 级置信度已确定
- [ ] 关键域（7 个）状态已记录
- [ ] 弱点清单已生成
- [ ] ROBIS 评估已做（如严格模式 Tier 2）
- [ ] 自评结果已写入主稿（Discussion 节）
- [ ] 修缮决策已与用户沟通
- [ ] 自评 SubAgent 是新 SubAgent（非 L11 写作 SubAgent，避免确认偏差）
- [ ] 自评诚实性（不美化、不跳过、不伪装）已遵守

完成 L12 后，systematic-review 整个 12 阶段流程结束。主 Agent 整理交付物给用户审视。

---

## 9. 交付物清单（L12 完成后）

systematic-review 严格模式的最终交付：

| 类别 | 文件 |
|---|---|
| 主稿 | manuscript.md（含 PRISMA 2020 27 条 + APA MARS 心理学场景 + 中文场景适配）|
| PRISMA 流程图 | prisma_flow_diagram.md（Mermaid / Markdown）|
| PRISMA-S 文档 | prisma_s_documentation.yaml（16 项）|
| 协议 / 注册 | protocol.md（PRISMA-P 17 项核查）+ registration_statement.md |
| 纳入研究列表 | included_studies.csv |
| 排除研究列表 | excluded_studies_with_reasons.csv |
| 提取数据 | extraction_final.csv |
| RoB 评估 | rob_assessment.csv + rob_summary_table.md + traffic_light_plot.md |
| 综合结果 | synthesis_results.md（SWiM 9 项 + Popay 4 元素）|
| GRADE 评估 | grade_assessment.csv + summary_of_findings.md |
| 自评 | amstar2_self_assessment.md + robis_assessment.md（如严格）|
| 双盲披露 | dual_blind_disclosure.md |
| SubAgent 日志 | subagent_logs/（全部 SubAgent 的产出与日志）|
