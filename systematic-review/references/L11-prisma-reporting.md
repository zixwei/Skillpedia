---
ref_id: L11-prisma-reporting
phase: L11 写作 + 报告
upstream_section: SKILL.md §4.2.10 L11 写作 + 报告（PRISMA 2020 27 条）
downstream_returns: 主 Agent 派发 writing-agent + reporting-agent + prisma-flow-agent + writing-process-archive-agent → L12 自评
loaded_when: 当主 Agent 进入 L11 写作 + PRISMA 2020 27 项报告时；当主 Agent 处理学习模式 5 简化点披露时（联合 references/L3-mode-disclosures.md）；当心理学场景需要叠加 APA JARS-Quant Table 9 / Qual Table 2 / MM Table 1 时
upstream_dependencies:
  - **decisions/01-11_*.md 全部 6 个 L11 必读**（应用 references/decision-provenance.md §3 + §4 二次验证）
  - review-methodology-foundations/references/SSOT-REPORTING-STANDARDS.md（PRISMA 2020 完整 27 条）
  - review-methodology-foundations/references/SSOT-PRISMA-FLOW-DIAGRAM.md（流程图模板）
focus: SR L11 阶段的主稿写作 + PRISMA 2020 27 条对接 + 4 阶段 PRISMA 流程图（Identification → Screening → Eligibility → Included）+ APA MARS（心理学场景，12 处差异）+ GB/T 7714-2015（中文场景）+ 4 写作 SubAgent 编排。学习模式简化披露见 references/L3-mode-disclosures.md。
---

# L11: 写作 + 报告（PRISMA 2020 27 条 + 流程图）

## 我是哪一步

L11 写作与报告（前置 L9 综合 + L10 GRADE 完成）。本阶段是综述交付的最终产出阶段。

## 读完回到哪

主 Agent **二次验证**报告标准（应用 references/decision-provenance.md §4），派发 writing-agent + reporting-agent + **prisma-flow-agent + writing-process-archive-agent**（W5_FIX_PLAN E.P1.5 新增），完成后回到 SKILL.md §4.2.11 L12 自评（references/L12-amstar2-self-assessment.md）。

参见 review-methodology-foundations/SSOT-REPORTING-STANDARDS.md（PRISMA 2020 完整 27 条）+ SSOT-PRISMA-FLOW-DIAGRAM.md（流程图模板）。

本文件聚焦 systematic-review 在 L11 阶段的主稿写作与 PRISMA 2020 对接。

---

## 1. PRISMA 2020 27 条对接（强制）

systematic-review 严格模式必须 100% 覆盖 PRISMA 2020 27 条。学习模式可降到核心 8-10 条，但必须显式披露简化点。

### 1.1 27 条全集（按章节）

参见 SSOT-REPORTING-STANDARDS §1.1。简化清单：

| Section | Items |
|---|---|
| **Title** | Item 1 |
| **Abstract** | Item 2（含 PRISMA 摘要 12 项）|
| **Introduction** | Item 3 (Rationale), Item 4 (Objectives) |
| **Methods** | Items 5-15（Eligibility / Information Sources / Search Strategy / Selection Process / Data Collection / Data Items / Study Risk of Bias / Effect Measures / Synthesis Methods / Reporting Bias / Certainty Assessment）|
| **Results** | Items 16-22（Study Selection / Characteristics / RoB / Individual Studies / Synthesis Results / Reporting Biases / Certainty）|
| **Discussion** | Items 23-26（Discussion / Limitations of Evidence / Limitations of Review / Conclusions）|
| **Other Information** | Item 27（Registration / Protocol / Support / Conflicts / Data Availability）|

### 1.2 27 条逐条核查清单

参见 SSOT-REPORTING-STANDARDS §1.1 完整逐条规范。主 Agent 在 L11 完成主稿前必须用此清单核查。

---

## 2. 主稿结构（推荐章节）

### 2.1 标准 IMRaD 结构

```
1. Title
2. Abstract（结构化，包含 PRISMA 摘要 12 项）
3. Introduction
   3.1 Rationale
   3.2 Objectives
4. Methods
   4.1 Eligibility Criteria（PICO 三层）
   4.2 Information Sources
   4.3 Search Strategy
   4.4 Selection Process（双盲披露）
   4.5 Data Collection Process（双人提取披露）
   4.6 Data Items
   4.7 Study Risk of Bias Assessment
   4.8 Effect Measures
   4.9 Synthesis Methods
   4.10 Reporting Bias Assessment
   4.11 Certainty Assessment（GRADE）
5. Results
   5.1 Study Selection（PRISMA 流程图）
   5.2 Study Characteristics
   5.3 Risk of Bias in Individual Studies
   5.4 Results of Individual Studies
   5.5 Results of Syntheses
   5.6 Reporting Biases
   5.7 Certainty of Evidence（SoF 表）
6. Discussion
   6.1 General Interpretation
   6.2 Limitations of Evidence
   6.3 Limitations of Review Processes
   6.4 Implications for Practice / Research / Policy
7. Other Information
   7.1 Registration and Protocol
   7.2 Support
   7.3 Competing Interests
   7.4 Data, Code, and Other Materials Availability
References
Appendices
```

### 2.2 章节字数分配

systematic-review 严格模式（10,000-12,000 字）的字数分配建议：

| 章节 | 占比 | 字数 |
|---|---|---|
| Abstract | 3% | 300-400 |
| Introduction | 10% | 1,000-1,200 |
| Methods | 25% | 2,500-3,000 |
| Results | 35% | 3,500-4,200 |
| Discussion | 22% | 2,200-2,600 |
| Other + References | 5% | 500-600 |

字数纪律详见 SSOT-WORDCOUNT-RULES §4。

---

## 3. PRISMA 流程图（强制）

参见 review-methodology-foundations/SSOT-PRISMA-FLOW-DIAGRAM.md。

### 3.1 4 阶段强制

```
1. Identification
   - Records identified from databases (n=X)
   - Records identified from registers (n=X)
   - Duplicate records removed before screening (n=X)

2. Screening
   - Records screened (n=X)
   - Records excluded after title/abstract (n=X)
   - Reports sought for retrieval (n=X)
   - Reports not retrieved (n=X)

3. Eligibility
   - Reports assessed for eligibility (n=X)
   - Reports excluded with reasons (n=X)
     - Reason 1 (n=X)
     - Reason 2 (n=X)
     - ...

4. Included
   - Studies included in review (n=X)
   - Reports of included studies (n=X)
```

### 3.2 模板格式

参见 SSOT-PRISMA-FLOW-DIAGRAM §3-§5：
- Markdown 表格模板（推荐文字版本）
- Mermaid 模板（推荐可视化）
- ASCII 模板（fallback）

发表级流程图 = ma-plots 固定命令渲染：装配 `prisma_counts.yaml`（契约 `meta-analysis/references/prisma-flow-contract.md`）→ `python3 <meta-analysis>/scripts/plots/prisma_flow.py --counts prisma_counts.yaml --out L11_prisma_flow`（QC exit≠0 不落盘；**不现场写渲染代码**，SR SKILL §13.4）。

### 3.3 排除研究列表

L6 阶段已生成 `excluded_studies_with_reasons.csv`。L11 主稿应：
- 在主文件 Results 节呈现汇总（按理由类别统计数量）
- 在 Supplementary Material（附录）呈现完整列表（含 study_id + 排除理由 + 来源）
- AMSTAR 2 项 7（Critical Domain 3）要求完整列表

---

## 4. 心理学场景：APA JARS-Quant Table 9（MARS）12 处差异

参见 SSOT-REPORTING-STANDARDS §3。心理学综述（投稿 Psychological Bulletin / Journal of Consulting and Clinical Psychology / Journal of Counseling Psychology / 心理学报）必须叠加 APA MARS 12 处差异。

### 4.1 12 处关键差异（节选）

参见 SSOT-REPORTING-STANDARDS §3.1 完整对比。重点 5 处：

| # | PRISMA 2020 项 | APA MARS 差异 |
|---|---|---|
| 1 | Item 6（Eligibility）| MARS 强调心理学构念定义清晰 + 测量工具明示 |
| 2 | Item 9（Search Strategy）| MARS 强调 PsycINFO 必含 + APA Thesaurus |
| 3 | Item 11（Data Collection）| MARS 强调心理学专属字段（参与者特征、研究情境）|
| 4 | Item 13（Synthesis Methods）| MARS 强调心理学元分析 8 议题（如适用）|
| 5 | Item 24（Limitations of Evidence）| MARS 强调心理学测量误差、文化适应性 |

### 4.2 投稿期刊政策

参见 SSOT-REPORTING-STANDARDS §4.2 主要期刊强制度矩阵：
- Psychological Bulletin：MARS 强制 + Open Science 强烈推荐
- Psychological Methods：MARS 强制
- Psychological Review：JARS-Quant（如有实证组件）+ APA 7
- 心理学报（系统综述栏目）：MARS 强制 + 中文格式

---

## 5. 中文场景：GB/T 7714-2015 + 中文期刊格式

参见 review-methodology-foundations/SSOT-CHINESE-CONTEXT.md。

中文 systematic-review：
- 引用格式 GB/T 7714-2015（默认）或 APA 7（投稿英文期刊或中英双语）
- 中文核心期刊（《心理学报》《心理科学进展》《管理世界》《中华流行病学杂志》）的具体投稿要求差异
- 摘要：中文摘要（300-400 字）+ 英文摘要（200-300 词）双语

---

## 6. SubAgent 编排（写作阶段）

### 6.1 SubAgent 设计

systematic-review 写作可派多个 SubAgent 并行：

```
派 5-6 个并行 writing_agent（按章节）：
  - intro_writing_agent: Introduction
  - methods_writing_agent: Methods（含双盲 / 双人提取披露）
  - results_writing_agent: Results（含 PRISMA 流程图、RoB 表、SoF 表）
  - discussion_writing_agent: Discussion
  - abstract_writing_agent: Abstract（最后写，整合全文）
  - other_information_agent: Registration / Conflicts / Data Availability

或采用 2-2-1 备份写作法（保留项 PRES-001）：
  - 2 主写 + 2 备份 + 1 整合
```

### 6.2 写作 SubAgent 必读

- review-methodology-foundations/SSOT-REPORTING-STANDARDS.md（PRISMA 2020 27 条）
- review-methodology-foundations/SSOT-PRISMA-FLOW-DIAGRAM.md
- review-methodology-foundations/SSOT-AI-FAILURE-DEFENSES.md（防 4 类失败）
- 本文件
- L1-L10 的全部产出（PICO / 检索 / 筛选 / 提取 / RoB / 综合 / GRADE）

### 6.3 写作 SubAgent 输出契约

- 每个章节独立 markdown 文件（如 `intro.md`、`methods.md`）
- 主 Agent 整合为完整主稿 `manuscript.md`
- PRISMA 流程图作为附件 `prisma_flow_diagram.md`
- 排除研究列表 `excluded_studies.md`
- SoF 表 `summary_of_findings.md`
- 双盲 / 双人提取披露段已写入 Methods 节

### 6.4 reporting_agent（独立校核 SubAgent）

派独立的 reporting_agent 对照 PRISMA 2020 27 条逐条核查：
- 输入：主稿全文
- 输出：27 条核查表 + 缺失项列表 + 修订建议
- 不通过的项 → Fix-Agent 修订

---

## 7. AI 失败防御（L11 阶段）

### 7.1 引用真实性

详见 SSOT-AI-FAILURE-DEFENSES §1.5.3 全量 grep 真实性。

L11 完成主稿后必须运行：
- 提取主稿全部引用 → DOI / paperId 列表
- MCP 二次验证（Semantic Scholar paper_details）
- 任何不一致 → 删除该引用 + Fix-Agent 修订相应论述段落

### 7.2 效应表述

主稿结果与讨论必须遵守 SSOT-AI-FAILURE-DEFENSES §2 效应量解读：
- r、d、OR、RR 的形容词必须严格对应数值范围
- 95% CI 必须报告（如原文有）
- 统计意义 vs 实质意义必须区分

### 7.3 限定语强制

数据稀疏 / 异质性高 / RoB 高时必须使用限定语：
- "limited evidence suggests"
- "preliminary support for"
- "with low certainty"
- "in this small body of evidence"

详见 SSOT-AI-FAILURE-DEFENSES §3.5。

---

## 8. 严格 vs 学习模式差异

| 维度 | 严格模式 | 学习模式 |
|---|---|---|
| PRISMA 2020 27 条 | 100% 覆盖 | 核心 8-10 条 |
| PRISMA 流程图 | 完整 4 阶段 | 简化 4 阶段 |
| 排除研究列表 | 完整（附录）| 汇总（按理由类别）|
| APA MARS（心理学）| 12 处全部覆盖 | 核心差异 |
| Discussion 节限制条件 | 完整（§3 子节）| 简化 |
| Other Information | 完整 | 核心 |

---

## 9. 自检（L11 落盘前）

主 Agent 进入 L12 前自检：

- [ ] PRISMA 2020 27 条已逐条核查（严格 100%；学习核心 8-10 条）
- [ ] PRISMA 流程图已完整生成（4 阶段全部字段）
- [ ] 排除研究列表已附（严格完整；学习汇总）
- [ ] 双盲 / 双人提取披露段在 Methods 节
- [ ] RoB 综合表 + Traffic Light Plot 在 Results 节
- [ ] SoF 表（GRADE）在 Results / Discussion 节
- [ ] 心理学场景已对接 APA MARS 12 处差异
- [ ] 中文场景已对接 GB/T 7714-2015 + 中文期刊格式
- [ ] 引用真实性已 MCP 验证（无 SUSPECT）
- [ ] 字数对应公式（SSOT-WORDCOUNT-RULES）
- [ ] AI 失败防御（限定语 / 效应表述）已实施
- [ ] reporting_agent 已独立校核 27 条
