---
ssot_id: SSOT-REPORTING-STANDARDS
version: 1.0.0
last_updated: 2026-04-28
authority: Decisional
layer: 1.B

references:
  hard_dependencies:
    - SSOT-REVIEW-TYPES
    - SSOT-LIFECYCLE-12-PHASES
  boundary_partners: []
  weak_references:
    - SSOT-METHODOLOGY-TERMINOLOGY

cross_layer_consumers:
  - skill: systematic-review
    stage: L11
    action: PRISMA 2020 27 项报告 / 心理学 + APA JARS 叠加
  - skill: meta-analysis
    stage: L11
    action: PRISMA 2020 + JARS-Quant Section 8（如心理学）
  - skill: field-overview-review
    stage: L11
    action: PRISMA-ScR（路径 B）/ APA JARS-Qual Mixed（路径 A）
  - skill: field-evolution-review
    stage: L11
    action: RAMESES（路径 B 元叙事）/ APA JARS Mixed（路径 A）
  - skill: literature-set-review
    stage: L11
    action: 按综述类型选标准（PRISMA / JARS / RAMESES）
  - skill: theoretical-review
    stage: L11
    action: APA Manual 7 Ch.1.6 Theoretical Article
  - ssot: SSOT-PSYCHOLOGY-SUPPLEMENTS
    section: §1
    purpose: APA JARS vs PRISMA 12 差异完整版
  - ssot: SSOT-PRISMA-FLOW-DIAGRAM
    section: §1
    purpose: PRISMA 2020 Item 16a 流程图
  - ssot: SSOT-CHINESE-CONTEXT
    section: §3
    purpose: 中文期刊报告标准偏好（GB/T 7714）

purpose: 综述类型 × 报告标准完整映射 + 期刊强制度评估 + APA JARS vs PRISMA 12 处差异 + 心理学专属选择。
boundary: |
  本 SSOT 覆盖**报告标准选择**（L11 阶段）；不覆盖检索文档化（见 SSOT-PRISMA-S-TEMPLATE）、流程图绘制（见 SSOT-PRISMA-FLOW-DIAGRAM）。
  心理学专属应用细节见 SSOT-PSYCHOLOGY-SUPPLEMENTS（精炼版应用）；本 SSOT §3 给完整 12 差异表格。
sources:
  - EXPERT_C_reporting_standards.md §1, §5, §6, §7
  - EXPERT_E_psychology_specifics.md §2 (12 处差异), §5, §6
  - PRISMA 2020 (BMJ 2021;372:n71)
  - APA JARS-Quant (Am Psychol 2018;73:3) Table 9
  - APA JARS-Qual (Am Psychol 2018;73:26) Table 2
---

# SSOT-REPORTING-STANDARDS：综述类型 × 报告标准映射

> **使用判定**：此 SSOT 在以下任一条件成立时由综述 Skill 主动加载：
> (1) 主 Agent 在 L11 阶段需要确定报告标准（PRISMA / PRISMA-ScR / RAMESES / APA JARS-Quant/Qual/MM）
> (2) 决策档案 11_reporting_standard.md 对应阶段的依据
> (3) 心理学场景 + 任意综述类型 → APA JARS（叠加在 PRISMA 上 — 与 SSOT-PSYCHOLOGY-SUPPLEMENTS 联合）
> L11 写作阶段必读；其他阶段不需加载。

> **何时该读 / 读完回到哪**：
> - **何时该读**：主 Agent 在 L11 启动写作前读；任何阶段中需要确认报告标准时回读
> - **读完回到哪**：回到本 Skill SKILL.md §4 L11 派发 Writer SubAgent → `decisions/11_reporting_standard.md`

本 SSOT 是 review-methodology-foundations 底座 Skill 的功能层 SSOT，回答以下问题：

> "我要写的这一类综述，应当遵循哪份报告标准？这份标准在生命周期里何时使用？目标期刊强制度如何？心理学场景与一般场景如何选择？"

文档不重复定义综述类型（参见 SSOT-REVIEW-TYPES.md），不重复定义生命周期阶段（参见 SSOT-LIFECYCLE-12-PHASES.md），仅聚焦"报告标准"这一维度。

---

## 目录（TOC）

1. [报告标准全集](#1-报告标准全集)
   - 1.1 [PRISMA 2020 主清单](#11-prisma-2020-主清单27-条)
   - 1.2 [PRISMA 系列扩展](#12-prisma-系列扩展)
   - 1.3 [APA JARS / MARS 系列](#13-apa-jars--mars-系列心理学专属)
   - 1.4 [质性证据综合标准](#14-质性证据综合标准entreq--rameses--emerge--coreq--srqr)
   - 1.5 [其他相关标准](#15-其他相关标准moose--starlite)
2. [综述类型 × 主报告标准映射矩阵](#2-综述类型--主报告标准映射矩阵)
3. [APA JARS vs PRISMA 12 处差异](#3-apa-jars-vs-prisma-12-处差异完整列出)
4. [期刊强制度评估](#4-期刊强制度评估)
5. [心理学专属选择规则](#5-心理学专属选择规则)
6. [生命周期阶段 × 报告标准](#6-生命周期阶段--报告标准每标准在-l1-l12-哪些阶段使用)
7. [快速决策表](#7-快速决策表)
8. [外部引用与官方源](#8-外部引用与官方源)

---

## 1. 报告标准全集

本节穷尽列出所有主流综述报告标准。**条目级精度**——不只列名字，还列条目数、维护机构、版本年份、官方 URL、适用范围。

### 1.1 PRISMA 2020 主清单（27 条）

**完整引文**：Page MJ, McKenzie JE, Bossuyt PM, et al. The PRISMA 2020 statement: an updated guideline for reporting systematic reviews. *BMJ* 2021;372:n71. doi:10.1136/bmj.n71. PMID: 33782057.

**Explanation & Elaboration**：BMJ 2021;372:n160. doi:10.1136/bmj.n160. PMID: 33781993.

**官方 URL**：
- 主页：https://www.prisma-statement.org/prisma-2020
- Checklist PDF：https://www.prisma-statement.org/prisma-2020-checklist
- Flow Diagram：https://www.prisma-statement.org/prisma-2020-flow-diagram

**版本与维护**：PRISMA Executive Group，2021 发布，目前是事实标准。

**结构**：27 项主清单 + 42 个子项，分 7 个章节。完整条目按 SKILL 生命周期使用阶段呈现：

| 章节 | 条目号 | 条目名 | 用途 |
|---|---|---|---|
| TITLE | 1 | Title | 标题中明示"系统综述" |
| ABSTRACT | 2 | Abstract | 按 PRISMA 2020 for Abstracts 12 项覆盖 |
| INTRODUCTION | 3 | Rationale | 描述当前知识状态和不确定性 |
| INTRODUCTION | 4 | Objectives | 用 PICO/PCC/PIRT 等框架明确陈述 |
| METHODS | 5 | Eligibility criteria | 列出所有纳入/排除标准 |
| METHODS | 6 | Information sources | 列出所有数据库、注册库、灰文献源 |
| METHODS | 7 | Search strategy | 提供完整逐行检索式 |
| METHODS | 8 | Selection process | 报告筛选人数、独立性、分歧 |
| METHODS | 9 | Data collection process | 报告数据提取流程 |
| METHODS | 10a | Data items: Outcomes | 列出并定义所有结局域 |
| METHODS | 10b | Data items: Other variables | 列出其他变量 |
| METHODS | 11 | Study risk of bias assessment | 工具名称 + 版本 + 流程 |
| METHODS | 12 | Effect measures | 每结局的效应量类型 |
| METHODS | 13a | Synthesis: Eligibility | 哪些研究纳入哪项合成 |
| METHODS | 13b | Synthesis: Preparing data | 数据准备方法 |
| METHODS | 13c | Synthesis: Tabulation/graphics | 表/图结构 |
| METHODS | 13d | Synthesis: Statistical synthesis | 软件、模型、估计、异质性 |
| METHODS | 13e | Synthesis: Heterogeneity | 异质性探索（亚组、meta-回归） |
| METHODS | 13f | Synthesis: Sensitivity analyses | 敏感性分析方法 |
| METHODS | 14 | Reporting bias assessment | 评估缺失结果偏倚 |
| METHODS | 15 | Certainty assessment | 工具与版本（如 GRADE） |
| RESULTS | 16a | Study selection: Flow | PRISMA 2020 流程图 |
| RESULTS | 16b | Study selection: Excluded | 看似合格但被排除的研究 |
| RESULTS | 17 | Study characteristics | 引用每项纳入研究 |
| RESULTS | 18 | Risk of bias in studies | traffic-light 图 + 判断理由 |
| RESULTS | 19 | Results of individual studies | 每研究每组汇总 + 效应量 + 95%CI |
| RESULTS | 20a | Synthesis results: Characteristics | 每合成纳入研究的特征 |
| RESULTS | 20b | Synthesis results: Statistical | 汇总估计、精度、异质性指标 |
| RESULTS | 20c | Synthesis results: Heterogeneity | 亚组、meta-回归结果 |
| RESULTS | 20d | Synthesis results: Sensitivity | 敏感性分析结果 |
| RESULTS | 21 | Reporting biases | 漏斗图、Egger、selection models |
| RESULTS | 22 | Certainty of evidence | 整体 GRADE 等级 + SoF 表 |
| DISCUSSION | 23a | Discussion: Interpretation | 整体解释 |
| DISCUSSION | 23b | Discussion: Limitations of evidence | 证据局限 |
| DISCUSSION | 23c | Discussion: Limitations of process | 过程局限 |
| DISCUSSION | 23d | Discussion: Implications | 实践、政策、未来研究含义 |
| OTHER INFO | 24a | Registration | PROSPERO 等注册号 |
| OTHER INFO | 24b | Protocol | 协议链接（DOI） |
| OTHER INFO | 24c | Amendments | 协议修订记录 |
| OTHER INFO | 25 | Support | 资金来源 + 资助方角色 |
| OTHER INFO | 26 | Competing interests | 利益冲突声明 |
| OTHER INFO | 27 | Availability of data, code, materials | 数据/代码/材料公开性 |

**适用范围**：系统综述（特别是干预效果）、元分析。

**期刊强制度**：BMJ、Lancet、JAMA、Annals of Internal Medicine、Cochrane Library、Systematic Reviews、PLOS Medicine 均**强制要求**。

**生命周期使用阶段**：L1（明示综述类型）+ L4-L11（方法描述）+ L9-L11（结果与讨论）+ L11（发表全条覆盖）。详见 §6。

### 1.2 PRISMA 系列扩展

PRISMA 是开放扩展生态——按综述子类型分化。下表逐一介绍每个扩展：

#### 1.2.1 PRISMA-ScR（范围综述扩展）

**引文**：Tricco AC, Lillie E, Zarin W, et al. *Ann Intern Med*. 2018;169(7):467-473. doi:10.7326/M18-0850. PMID: 30178033.

**官方 URL**：https://www.prisma-statement.org/scoping

**结构**：22 条 = 20 必备 + 2 可选（#12 critical appraisal + #16 critical appraisal within sources）

**关键差异 vs PRISMA 2020**：
- 用 **PCC**（Population, Concept, Context）替代 PICO
- 用 "**charting**" 替代 "extraction"
- 用 "**critical appraisal**" 替代 "risk of bias"
- 用 "**sources of evidence**" 替代 "studies"
- 12 与 16 可选（范围综述传统不强制评估方法学质量）
- 不要求合成统计、敏感性分析、证据等级

**适用范围**：范围综述（scoping reviews）、证据图谱（evidence maps）。

#### 1.2.2 PRISMA-P（方案预注册）

**引文**：Moher D, Shamseer L, Clarke M, et al. *Syst Rev*. 2015;4(1):1. PMID: 25554246. + Shamseer L et al., *BMJ* 2015;349:g7647 (E&E).

**官方 URL**：https://www.equator-network.org/reporting-guidelines/prisma-protocols/

**结构**：17 项 + 26 子项，分 3 节：管理信息 / 引言 / 方法。

**核心条目摘录**：
- 1a 在标题中标识"系统综述协议"
- 2 注册库名称和注册号
- 3a-b 作者联系方式 + 贡献描述
- 4 修订历史
- 5a-c 资助来源
- 6 Rationale（理由）
- 7 Objectives（PICO）
- 8 Eligibility criteria
- 9 Information sources
- 10 Search strategy 草稿
- 11a-c Study records（数据管理 / 筛选 / 提取过程）
- 12 Data items
- 13 Outcomes and prioritization
- 14 Risk of bias 计划
- 15a-d Data synthesis 计划
- 16 Meta-bias(es) 计划
- 17 Confidence in cumulative evidence 计划

**适用范围**：协议预注册（在 PROSPERO 等注册库前撰写）。

**生命周期阶段**：L3（预注册阶段）专用。

#### 1.2.3 PRISMA-NMA（网络元分析）

**引文**：Hutton B, Salanti G, Caldwell DM, et al. *Ann Intern Med*. 2015;162(11):777-784. doi:10.7326/M14-2385.

**官方 URL**：https://www.prisma-statement.org/nma

**结构**：32 条（27 PRISMA + 5 新增 NMA 专属：S1-S5）+ 11 条修改自原 PRISMA。

**5 条新增（NMA 独有）**：
- **S1** Geometry of the network：探索治疗网络几何结构
- **S2** Assessment of inconsistency：各设计/估计间不一致性评估
- **S3** 网络风险偏倚的特殊处理（结合在条目 12-14）
- **S4** 网络元分析结果表达（联盟表/league table、森林图、SUCRA 排名）
- **S5** 合成方法和生存假设

**当前状态**：PRISMA-NMA 2026 更新版正在制订（Veroniki 主持），预计 2026 发布。

**适用**：多干预/治疗的间接比较综述。

#### 1.2.4 PRISMA-IPD（个体患者数据）

**引文**：Stewart LA, Clarke M, Rovers M, et al. *JAMA*. 2015;313(16):1657-1665. doi:10.1001/jama.2015.3656. PMID: 25919529.

**官方 URL**：https://www.prisma-statement.org/ipd

**结构**：基于 PRISMA 2009 的 27 条，**新增 3 条 IPD 特有** + 修改部分条目。

**3 条新增**：
- 数据完整性检查（随机化模式、数据一致性）
- 从 IPD 重新构建效应的方法学
- IPD 与 aggregate data 整合方法

**适用**：基于个体患者原始数据的元分析（IPD-MA），元分析的"金标准"。

#### 1.2.5 PRISMA-S（检索式扩展，2021）

**引文**：Rethlefsen ML, Kirtley S, Waffenschmidt S, et al. *Syst Rev*. 2021;10(1):39. + *J Med Libr Assoc*. 2021;109(2):174-200.

**官方 URL**：https://www.prisma-statement.org/prisma-search

**结构**：16 项，4 大组：

- **INFORMATION SOURCES AND METHODS**（项 1-7）：
  1 Database name；2 Multi-database searching；3 Study registries；4 Online resources/browsing；5 Citation searching；6 Contacts；7 Other methods
- **SEARCH STRATEGIES**（项 8-13）：
  8 Full search strategies（每数据库完整检索式，复制粘贴运行版）；9 Limits and restrictions；10 Search filters；11 Prior work；12 Updates；13 Dates of searches
- **PEER REVIEW**（项 14）：
  14 Peer review（如 PRESS）
- **MANAGING RECORDS**（项 15-16）：
  15 Total records（每源命中数）；16 Deduplication（去重过程与软件）

**适用**：所有综述类型的**检索环节**。

**与 PRISMA 2020 的关系**：是 PRISMA 2020 条目 6（信息源）和 7（检索式）的扩展，但提供了**远超** PRISMA 2020 的检索方法报告细节。

#### 1.2.6 PRISMA-DTA（诊断准确性）

**引文**：McInnes MDF, Moher D, Thombs BD, et al. *JAMA*. 2018;319(4):388-396. doi:10.1001/jama.2017.19163. PMID: 29362800.

**官方 URL**：https://www.prisma-statement.org/dta

**结构**：27 项（含修改 PRISMA 项 + 新增 DTA 专属项）+ PRISMA-DTA for Abstracts。

**关键差异**：
- 用 **PIRT**（Population, Index test, Reference standard, Target condition）替代 PICO
- 报告 sensitivity, specificity, AUC, likelihood ratios, 2×2 表
- 配对 **QUADAS-2** 作为 RoB 工具

**适用**：诊断试验/筛查工具的系统综述与元分析。

#### 1.2.7 PRISMA-Equity（健康公平）

**引文**：Welch V, Petticrew M, Tugwell P, et al. *PLoS Med*. 2012;9(10):e1001333. + *Int J Equity Health* 2015 (E&E).

**结构**：在 PRISMA 2009 基础上新增 12 项与公平相关的报告项目。

**关键概念**：使用 **PROGRESS-Plus** 框架（Place of residence, Race/ethnicity, Occupation, Gender/sex, Religion, Education, Socioeconomic status, Social capital, Plus age/disability/...）。

**适用**：以健康公平为焦点的综述（公共卫生、政策研究、低中收入国家、弱势群体研究）。

#### 1.2.8 PRISMA-Harms（危害报告）

**引文**：Zorzela L, Loke YK, Ioannidis JP, et al. *BMJ*. 2016;352:i157.

**结构**：4 条新增 + 修改若干现有条目。

**适用**：综述中专门处理危害结局（不良事件）。

#### 1.2.9 PRISMA-LSR（活体综述/Living）

**引文**：Akl EA, Khabsa J, Iannizzi C, et al. *BMJ*. 2024;387:e079183. PMID: 39562017.

**结构**：在 PRISMA 2020 基础上为持续更新的活体综述添加新条目。

**适用**：随证据库扩展持续更新的活体综述（特别是 COVID-19 等高速发展领域）。

#### 1.2.10 PRISMA-COSMIN for OMIs（结局测量工具综述）

**引文**：Elsman EBM, Mokkink LB, Terwee CB, et al. *J Clin Epidemiol*. 2024:111422. PMID: 38849061.

**适用**：结局测量工具（量表、问卷、临床报告结局）的系统综述。

#### 1.2.11 PRISMA-CHM（中药综述）

**引文**：Zhang X, Tan R, Lam WC, et al. *Am J Chin Med*. 2020;48(6):1279-1313. PMID: 32907365.

**适用**：中药相关综述（中医辨证论治、中药复方）。

### 1.3 APA JARS / MARS 系列（心理学专属）

#### 1.3.1 APA JARS-Quant（定量研究，含 Table 9 = MARS 元分析）

**完整引文**：Appelbaum M, Cooper H, Kline RB, Mayo-Wilson E, Nezu AM, Rao SM. Journal Article Reporting Standards for Quantitative Research in Psychology. *American Psychologist* 2018;73(1):3-25. doi:10.1037/amp0000191. PMID: 29345485.

**配套书**：Cooper H. *Reporting Quantitative Research in Psychology: How to Meet APA Style Journal Article Reporting Standards* (2nd ed., 2018).

**官方 URL**：https://apastyle.apa.org/jars

**结构**：基础表（Table 1）+ 多张设计/分析专属表。

**Table 1 章节**（适用所有定量研究）：
- Title and Title Page
- Abstract（必含 effect size + 95% CI + preregistration 状态）
- Introduction（区分 primary / secondary / exploratory 假设）
- Method: Participant characteristics（按 JARS-REC 处理种族民族文化）
- Method: Sampling procedures
- Method: Sample size（power 分析或 stopping 规则）
- Method: Measures and covariates（含信度/效度）
- Method: Research design
- Method: Experimental manipulations
- Method: Pre-registration
- Results（含 effect size + 95% CI；预设 vs 探索分析区分）
- Discussion

**Table 9（MARS - Meta-Analysis Reporting Standards）章节**：

```
TITLE AND TITLE PAGE
├── Title: 必须明示研究问题 + 综述类型（叙述综述/元分析）
└── Author Note: 资助来源、利益冲突、注册号、通讯作者

ABSTRACT
└── Objectives, study selection criteria, methods, conclusions

INTRODUCTION
├── Problem: 历史背景、理论政策实践议题、人群和情境、设计选择理由、
│            结果与调节变量编码理由、心理测量学特征
└── Objectives: 假设要明示哪些是预先设定的（primary/secondary/exploratory）

METHOD
├── Inclusion and Exclusion Criteria
├── Information Sources（PsycINFO + ClinicalTrials.gov + 期刊手检 + 引文追踪 + 联系作者）
├── Study Selection
├── Data Collection
├── Methods for Assessing Risk to Internal Validity
├── Summary Measures（效应量度量与公式）
├── Methods of Synthesis:
│    ├── 合并方法 + 异质性模型（fixed-effect / random-effects / RVE）
│    ├── 加权方法
│    ├── 不精确性估计（CI / CrI）
│    ├── 转换/校正（小样本、不等组、聚类、缺失数据、测量误差伪迹、构念关系）
│    ├── 附加分析（亚组分析、元回归）；预先设定 vs 事后
│    ├── 贝叶斯先验分布与拟合度
│    └── 软件名称版本 + 统计代码位置
└── Publication Bias and Selective Reporting

RESULTS
├── 选研流程图
├── Study Characteristics
├── Results of Individual Studies（forest plot 强烈推荐）
├── Synthesis of Results
├── Assessment of Internal Validity of Individual Studies
├── Publication and Reporting Bias（funnel plot、trim-and-fill、selective reporting）
└── Adverse and Harmful Effects（独立小节）

DISCUSSION
├── Generalizability
└── Implications（研究、理论、政策、实践）
```

**适用**：心理学定量元分析、心理学定量综述。

#### 1.3.2 APA JARS-Qual（质性研究）

**完整引文**：Levitt HM, Bamberg M, Creswell JW, Frost DM, Josselson R, Suárez-Orozco C. Journal Article Reporting Standards for Qualitative Primary, Qualitative Meta-Analytic, and Mixed Methods Research in Psychology. *American Psychologist* 2018;73(1):26-46. doi:10.1037/amp0000151. PMID: 29345485.

**配套书**：Levitt HM. *Reporting Qualitative Research in Psychology* (2019).

**官方 URL**：https://apastyle.apa.org/jars

**结构**：3 张表：
- **Table 1**：基础质性研究报告标准
- **Table 2**：质性元分析（Qualitative Meta-Analysis / QES）报告标准
- **Table 3**：混合方法研究（即 JARS-MM 内容）

**Table 2 主要章节**：
- Title and Title Page（明确为 qualitative meta-analysis、meta-synthesis、meta-ethnography、meta-aggregation 等）
- Abstract
- Introduction（含选择质性 MA 的理由）
- Method:
  - **Methodological integrity**：研究者立场（reflexivity）
  - 样本（理论饱和、研究纳入特征）
  - 数据来源、伦理
  - **Procedures**：原始研究的搜索、纳入、数据提取
  - **Synthesis approach**：methodology（meta-ethnography / meta-aggregation / thematic synthesis / framework synthesis / critical interpretive synthesis / grounded theory synthesis）
- Findings/Results：主题/构念呈现 + 原始 quotations + 反思过程
- Discussion：核心见解、含义、研究者立场、推广性

#### 1.3.3 APA JARS-MM（混合方法研究）

**结构**：JARS-Qual Table 3。

**关键条目**：
- **Title**：必须明示 mixed methods 设计
- **Abstract**：标注混合方法类型、整合分析策略
- **Research Design Overview**：明确并定义混合方法设计类型——
  - Explanatory sequential（解释序列）
  - Exploratory sequential（探索序列）
  - Convergent（汇聚并行）
  - Embedded（嵌入式）
- **Implementation Matrix**（可选用）
- **Validity, Reliability, and Methodological Integrity**：分别报告——
  - 量化效度/信度
  - 质性方法学完整性
  - **混合方法合法性/效度**——证明整合的可信性
- **Findings/Results**：必须**分三股呈现**——量化结果 + 质性结果 + 整合结果

#### 1.3.4 APA JARS-REC（种族民族文化报告，2024）

**引文**：APA JARS-REC Working Group, 2024.

**官方 URL**：https://apastyle.apa.org/jars/race-ethnicity-culture

**适用**：所有研究（含综述）。

**关键要求**：
- 报告样本的种族、民族、文化构成
- 反思研究者立场对研究的影响
- 报告对种族/民族变量的概念化方式
- 避免将"白人样本"作为隐含的"标准"

### 1.4 质性证据综合标准（ENTREQ / RAMESES / eMERGe / COREQ / SRQR）

#### 1.4.1 ENTREQ（质性证据综合，2012）

**引文**：Tong A, Flemming K, McInnes E, Oliver S, Craig J. *BMC Med Res Methodol*. 2012;12:181.

**结构**：21 项 + 5 大领域：
1. Aim
2. Synthesis methodology（元民族志、主题合成、批判性诠释合成、扎根理论合成、现实主义合成、meta-aggregation、meta-study、framework synthesis）
3. Approach to searching（预设 vs 迭代）
4. Inclusion criteria
5. Data sources（电子数据库、灰色文献、与作者联系）
6. Electronic search strategy
7. Study screening methods
8. Study characteristics
9. Study selection results
10. Rationale for appraisal
11. Appraisal items
12. Appraisal process
13. Appraisal results
14. Data extraction
15. Software
16. Number of reviewers
17. Coding
18. Study comparison
19. Derivation of themes（归纳 vs 演绎）
20. Quotations
21. Synthesis output

**适用**：质性研究综合（QES）的所有方法学路径。

#### 1.4.2 RAMESES（Realist And Meta-narrative Evidence Syntheses，2013）

**两版引文**：
- Wong G, Greenhalgh T, Westhorp G, Buckingham J, Pawson R. RAMESES publication standards: realist syntheses. *BMC Med*. 2013;11:21. PMID: 23360677.
- Wong G, Greenhalgh T, Westhorp G, Buckingham J, Pawson R. RAMESES publication standards: meta-narrative reviews. *BMC Med*. 2013;11:20.

**官方 URL**：https://www.ramesesproject.org/

**RAMESES Realist Synthesis 结构**：19 项（Title; Abstract; Background; Review purpose; Search procedures; Article selection; Data extraction; Synthesis methods; Results: refining program theory; Implications; Limitations; Conflicts; Funding 等）。

**RAMESES Meta-Narrative Review 结构**：20 项（涵盖识别相关研究传统、传统对比、综合）。

**适用**：现实主义综述（"为什么、对谁、在何种情境下"干预起作用）和元叙事综述（追溯研究传统的演变）。

#### 1.4.3 eMERGe（Meta-ethnography Reporting Guidance，2019）

**引文**：France EF, Cunningham M, Ring N, et al. *BMC Med Res Methodol*. 2019;19(1):25.

**适用**：元民族志（meta-ethnography）—— Noblit & Hare 范式。

#### 1.4.4 COREQ（一手质性研究 - 访谈/焦点小组，2007）

**引文**：Tong A, Sainsbury P, Craig J. *Int J Qual Health Care*. 2007;19(6):349-57.

**结构**：32 项 + 3 大域（研究团队和反思、研究设计、分析与发现）。

**适用**：访谈和焦点小组研究（一手质性研究）；**综述会引用 COREQ 评估纳入的一手质性研究**。

#### 1.4.5 SRQR（Standards for Reporting Qualitative Research，2014）

**引文**：O'Brien BC, Harris IB, Beckman TR, Reed DA, Cook DA. *Acad Med*. 2014;89(9):1245-51.

**结构**：21 项。

**适用**：一手质性研究；**综述会引用 SRQR 评估纳入研究**。

### 1.5 其他相关标准（MOOSE / STARLITE）

#### 1.5.1 MOOSE（观察性研究元分析，2000）

**引文**：Stroup DF, Berlin JA, Morton SC, et al. *JAMA*. 2000;283(15):2008-2012. PMID: 10789670.

**结构**：35 项 + 6 大领域（背景、检索策略、方法、结果、讨论、结论）。

**核心条目**：
- Background：问题定义、假设、结局类型、暴露/干预、设计类型、人群
- Search strategy：检索者资质、检索策略、努力包含所有研究、数据库与注册库、检索软件、手检
- Methods：合格性标准、数据提取、研究质量评估（含偏倚、混杂）、异质性评估、统计方法
- Results：图、研究表、敏感性测试、统计不确定性指示
- Discussion：优势、缺陷、综述偏倚、排除依据、研究质量评估、其他解释
- Conclusion：广义化（appropriate）、未来研究指南、资助披露

**适用**：观察性研究（队列、病例对照、横断面）的元分析。

**关键差异 vs PRISMA**：MOOSE 早于 PRISMA，多数内容已被 PRISMA-P/PRISMA 2020 吸纳；但部分期刊在观察性研究元分析中仍要求。

#### 1.5.2 STARLITE（检索方法报告，2006）

**引文**：Booth A. Brimful of STARLITE. *J Med Libr Assoc*. 2006;94(4):421-9.

**适用**：质性证据综合（QES）的检索方法报告。STARLITE = Sampling, Type of study, Approach, Range of years, Limits, Inclusion/exclusions, Terms used, Electronic sources。

---

## 2. 综述类型 × 主报告标准映射矩阵

> **使用规则**：先识别综述类型（参见 SSOT-REVIEW-TYPES.md），然后按本表确定主报告标准。心理学场景额外覆盖 §5。

### 2.1 7 类综述 × 报告标准选择

| 综述类型 | 主报告标准 | 必加扩展 | 心理学覆盖 | 与生命周期对接 |
|---|---|---|---|---|
| **叙述综述（Narrative Review）** | 无强制 PRISMA；APA 7 体例 | — | JARS-Quant Discussion 部分体例 | L11 体例化 |
| **整合综述（Integrative Review，Whittemore & Knafl 2005）** | Whittemore 5 阶段 + 不强制 PRISMA | 检索仍可用 PRISMA-S 文档化 | JARS-MM（如混合方法）；APA 7 写作 | L4-L9 用 Whittemore 5 阶段 |
| **范围综述（Scoping Review）** | **PRISMA-ScR**（22 条） | — | 无心理学专属版 | L4-L11 全用 PRISMA-ScR |
| **系统综述（Systematic Review）** | **PRISMA 2020**（27 条） | PRISMA-P（L3）+ PRISMA-S（L4）+ PRISMA-Equity（公平焦点）+ PRISMA-Harms（危害） | APA MARS（心理学场景）+ JARS-Qual（质性 SR） | L3-L11 全部对接 |
| **元分析（Meta-Analysis）** | **PRISMA 2020** + 子类型扩展 | PRISMA-NMA（NMA）+ PRISMA-IPD（IPD）+ PRISMA-DTA（诊断）+ PRISMA-COSMIN（测量工具）+ MOOSE（观察性） | **APA MARS（JARS-Quant Table 9）** | L3-L11 + L9 元分析专属 |
| **理论综述（Theoretical Review）** | 无强制 PRISMA；APA 7 体例 | — | **APA 7 §1.6** 鼓励 systematic theoretical analysis；*Psychological Review* 风格 | L9（理论综合）+ L11（论证结构） |
| **伞形综述（Umbrella Review）/ 综述总览** | PRISMA 2020 + ROBIS（评估纳入综述） | — | — | L4-L11 |

### 2.2 质性综述子类型 × 报告标准

| 质性综述子类型 | 主报告标准 | 备选 | 心理学场景 |
|---|---|---|---|
| 元民族志（Meta-Ethnography） | **eMERGe**（2019）+ ENTREQ | — | JARS-Qual Table 2 |
| 主题合成（Thematic Synthesis） | ENTREQ | — | JARS-Qual Table 2 |
| 批判性诠释合成（Critical Interpretive Synthesis） | ENTREQ | — | JARS-Qual Table 2 |
| 扎根理论合成 | ENTREQ | — | JARS-Qual Table 2 |
| Meta-aggregation（JBI 风格） | ENTREQ + JBI Manual | — | — |
| Framework synthesis | ENTREQ | — | — |
| 现实主义综述 | **RAMESES Realist** | — | — |
| 元叙事综述 | **RAMESES Meta-Narrative** | — | — |

---

## 3. APA JARS vs PRISMA 12 处差异（完整列出）

> **关键说明**：本节是 SSOT-REPORTING-STANDARDS 的核心独有内容。基于 EXPERT_E §2 完整列出 12 处差异，每条注明差异性质（JARS 独有 / JARS 加严）、来源、对 Skill 的启示。

### 3.1 12 处关键差异（按 JARS-Quant Table 9 对 PRISMA 2020 27 条逐条比对）

| # | 维度 | JARS-Quant 要求（具体） | PRISMA 2020 要求 | 差异性质 | 对 Skill 启示 |
|---|---|---|---|---|---|
| **1** | **假设分组** | 必须分为 **primary（预先设定）/ secondary（预先设定）/ exploratory（事后）** 三组（JARS-Quant 2018 章节 Introduction 与 Results） | 不要求分组 | **JARS 独有**——反映心理学预注册文化 | 心理学元分析 Skill 必须强制三类假设分组 |
| **2** | **心理测量学特征** | Introduction 与 Methods 要求报告 outcome measures 的 **psychometric characteristics**（信度系数 α/ω、收敛/区分效度、信度估计样本特征）（JARS-Quant Table 9 §INTRODUCTION） | 仅 Item #11/#10a 要求列出 outcome list；无信度效度要求 | **JARS 显著加严** | 心理学元分析 Skill 必须强制信度/效度报告 |
| **3** | **构念效度** | 要求讨论"构念-层关系的调整（construct-level relationships）"以及效应量是否反映目标构念（JARS-Quant Table 9 §METHOD - Methods of Synthesis） | 无相应要求 | **JARS 独有** | Skill 需让 SubAgent 显式判定"效应量 → 构念"匹配性 |
| **4** | **测量误差伪迹校正** | 在 Methods of Synthesis 中明确要求描述"测量伪迹（measurement artifacts）"的校正——Hunter-Schmidt 心理测量元分析的核心（JARS-Quant Table 9 §METHOD - Transformations） | 无（PRISMA 假定测量误差不重要） | **JARS 独有**——反映心理学测量学传统 | meta-analysis Skill 必须支持 Hunter-Schmidt 校正路径（psychmeta 包） |
| **5** | **理论框架** | Introduction 要求"theoretical, policy, and/or practical issues related to the question"（JARS-Quant Table 9 §INTRODUCTION - Problem） | PRISMA 仅要求 rationale；不要求理论框架 | **JARS 加严** | Skill 必须强制理论定位章节 |
| **6** | **元回归与调节变量** | 明确要求区分 **moderators**（理论上预设的调节变量）vs **post hoc subgroups**（JARS-Quant Table 9 §METHOD - Methods of Synthesis - Additional Analyses） | PRISMA 仅说"subgroup analyses"，不区分预设/事后 | **JARS 加严** | Skill 必须显式标识 moderator 来源（理论 vs 事后） |
| **7** | **效应量 + CI 强制** | APA 7 + JARS-Quant 双重强制：每个研究报告 **效应量 + 95% CI**；理想为 forest plot（JARS-Quant Table 9 §RESULTS - Results of Individual Studies） | PRISMA #19/#20a 要求"effect estimate and confidence interval"，但措辞较弱（"if applicable"） | **JARS 加严**（绝对强制 vs 条件性） | Skill 不允许"未报告 CI"作为可选 |
| **8** | **小样本校正与转换** | 要求描述所有"transformations"（如 Hedges' small-sample correction、Fisher's z）和正当性（JARS-Quant Table 9 §METHOD - Transformations） | PRISMA #13d 提到 effect measures，但不强制小样本校正讨论 | **JARS 加严** | Skill 默认要求 Hedges' g（不只是 Cohen's d） |
| **9** | **贝叶斯方法** | 明确要求"selection of prior distributions and assessment of model fit if Bayesian analyses were conducted"（JARS-Quant Table 9 §METHOD - Methods of Synthesis） | PRISMA 不专门论述贝叶斯 | **JARS 独有**——反映 BayesFactor、Bayesian meta-analysis 在心理学的兴起 | Skill 需提供贝叶斯元分析的最低报告模板 |
| **10** | **统计代码** | 要求报告"statistical code and where it can be found (e.g., a supplement)"（JARS-Quant Table 9 §METHOD） | PRISMA #27 要求数据/代码可获取性，但措辞较模糊 | **JARS 加严**（绝对位置要求） | Skill 必须输出 R/Stata 代码 + 显式存放位置 |
| **11** | **不利与有害效应** | 设独立"Adverse and Harmful Effects"小节（JARS-Quant Table 9 §RESULTS） | PRISMA 仅 #20b 要求报告所有结果 | **JARS 加严**（独立部分） | Skill 强制 adverse effects 章节 |
| **12** | **APA 写作规范** | 第三人称、bias-free language（APA 7 Chapter 5）、统计符号斜体规范、APA 引用（APA 7 Chapter 6） | PRISMA 不约束写作风格 | **JARS 独有** | Skill 输出必须遵循 APA 7 体例（M, SD, t, F, p 斜体；JARS-REC 种族民族披露） |

### 3.2 关键洞见

JARS-Quant Table 9 **不是** PRISMA 2020 的子集——它**显著扩展**了 PRISMA 的报告深度，特别在：
- 心理测量学（信度、效度、测量伪迹）
- 假设的分级管理（primary/secondary/exploratory）
- 理论框架与构念效度
- 贝叶斯方法的报告规范
- APA 写作风格与无偏语言（Bias-Free Language）

**与 SSOT-EXPERT-METHODOLOGY-INSIGHTS 的一致仲裁立场**：

> **心理学场景默认 JARS（含 MARS / Table 9）；非心理学场景默认 PRISMA。**

混合场景（如心理学投顶级医学期刊 *BMJ Mental Health*）：**PRISMA 2020 + JARS 12 处差异同时覆盖**——这是 EXPERT_E §2.4 仲裁的最高质量做法。

---

## 4. 期刊强制度评估

> **关键约束**：本节列出**具体期刊名**——不泛泛说"高分期刊"。判断"投这本期刊必须遵循哪份标准"。

### 4.1 期刊强制度等级定义

| 等级 | 含义 |
|---|---|
| **强制（Required）** | 提交时必须填写该清单，否则不接受投稿 |
| **强烈推荐（Strongly Recommended）** | 编辑/审稿人会用清单核查，但不强制提交 |
| **建议（Suggested / Disclosure）** | 编辑鼓励但不强制 |
| **未指明（Not Specified）** | 期刊未明确表态 |

### 4.2 主要期刊强制度矩阵（具体期刊名）

| 期刊 | PRISMA 2020 | APA MARS / JARS | AMSTAR 2 | RoB 2/ROBINS-I | GRADE |
|---|---|---|---|---|---|
| **BMJ** | 强制 | — | 强烈推荐 | 强烈推荐 | 强烈推荐 |
| **The Lancet** | 强制 | — | 强烈推荐 | 强烈推荐 | 推荐 |
| **JAMA** | 强制 | — | 推荐 | 推荐 | 推荐 |
| **NEJM** | 推荐 | — | 推荐 | 推荐 | 推荐 |
| **Annals of Internal Medicine** | 强制 | — | 强烈推荐 | 强烈推荐 | 强烈推荐 |
| **Cochrane Library** | 强制 | — | 强烈推荐 | **强制（RoB 2）** | **强制** |
| **Systematic Reviews（journal）** | 强制 | — | 强烈推荐 | 强烈推荐 | 强烈推荐 |
| **PLOS Medicine** | 强制 | — | 推荐 | 推荐 | 推荐 |
| **Trials** | 强制（CONSORT 衍生） | — | — | — | — |
| **Implementation Science** | 强烈推荐 | — | 推荐 | 推荐 | 推荐（CERQual for QES） |
| **Evidence-Based Mental Health** | 强制 | — | 强烈推荐 | 强烈推荐 | 强烈推荐 |
| **JBI Evidence Synthesis** | PRISMA-ScR for Scoping | — | — | JBI checklists | — |
| **Environmental Health Perspectives** | 推荐 | — | — | ROBINS-E | 推荐 |
| **Psychological Bulletin** | 推荐 | 强烈推荐（JARS-Quant / MARS） | 推荐 | — | 推荐 |
| **Psychological Review** | 推荐 | **明确推荐 JARS-Quant + MM**（"Authors should review the APA Style Journal Article Reporting Standards (JARS)" — apa.org/pubs/journals/rev） | — | — | — |
| **American Psychologist** | 推荐 | 强烈推荐 | — | — | — |
| **Psychological Methods** | 推荐 | 强烈推荐（MARS） | 推荐 | — | 推荐 |
| **Journal of Consulting and Clinical Psychology（JCCP）** | — | **Level 2 强制（JARS-Quant / MARS）** | 推荐 | — | — |
| **Journal of Personality and Social Psychology（JPSP）** | — | **Level 2 强制（JARS）** | — | — | — |
| **Developmental Psychology** | — | **Level 2 强制（JARS-Quant / Qual / MM）** | — | — | — |
| **Health Psychology** | — | **Level 2 强制（JARS）** | — | — | — |
| **Emotion** | — | **必须（JARS-Quant + 公开样本量、操纵、测量等声明）** | — | — | — |
| **Clinical Psychology Review** | 推荐 | 推荐（MARS / PRISMA） | — | — | — |
| **Annual Review of Psychology** | 不强制 | 隐性参考（综述质量隐性标准 ≈ 系统综述） | — | — | — |
| **APA 旗下其他 89 种期刊** | 推荐 | **多数 Level 2 强制（JARS）** | — | — | — |
| **《心理学报》**（中科院心理所，月刊） | 推荐 | **建议（综述/元分析需填写自检报告）** | — | — | — |
| **《心理科学进展》**（综述类期刊） | 推荐 | **强制填写"综述论文自检报告"** | — | — | — |
| **《心理科学》**（华师大，双月刊） | 推荐 | 推荐 | — | — | — |

### 4.3 期刊政策的具体证据来源

- **Psychological Review**：apa.org/pubs/journals/rev — "Authors should review the APA Style Journal Article Reporting Standards (JARS)"
- **Psychological Bulletin**：apa.org/pubs/journals/bul — 综述类型期刊但作者指南**未明示**强制 JARS（实际编辑流程中强烈推荐）
- **JCCP / JPSP / Developmental Psychology**：APA 89 种期刊 Level 2 表（apastyle.apa.org/jars/transparency-openness-promotion）
- **《心理科学进展》**：journal.psych.ac.cn/xlkxjz/CN/column/column6.shtml —"必须填写综述论文自检报告"
- **《心理学报》**：xb.psych.ac.cn —"元分析、综述需填写论文自检报告"
- **Cochrane Library**：cochranetraining.org/handbook —"All Cochrane Reviews must use RoB 2 for RCTs and ROBINS-I for NRSI; GRADE Summary of Findings is required"

### 4.4 近年强制度趋势

1. **2018 后**：多数期刊（特别是 BMJ、JAMA、PLOS Medicine）已要求 PRISMA 2020 完整 27 条
2. **2021 后**：RoB 2 + ROBINS-I 成为 Cochrane 强制标准
3. **2018 后**：APA 旗下 89 种期刊均要求 JARS（多数 Level 2）
4. **2022 后**：综述协议 PROSPERO 注册成为多数高影响力期刊的实质要求
5. **GRADE Summary of Findings 表**：在 Cochrane 综述与多数医学期刊已成事实标准
6. **2024 后**：JARS-REC（种族民族文化）开始进入 APA 期刊审稿流程

---

## 5. 心理学专属选择规则

### 5.1 仲裁原则（与 SSOT-EXPERT-METHODOLOGY-INSIGHTS §3 一致）

> **心理学场景默认 JARS（含 MARS / JARS-Qual / JARS-MM / JARS-REC）；非心理学场景默认 PRISMA（含相应扩展）。**

**判定流程**：

```
综述题材属于心理学吗？
├── 是 → 心理学相关分支
│   ├── 一手定量综述 → JARS-Quant Table 1
│   ├── 定量元分析 → JARS-Quant Table 9（MARS）+ PRISMA 2020（备份）
│   ├── 一手质性综述 → JARS-Qual Table 1
│   ├── 质性元分析（meta-synthesis）→ JARS-Qual Table 2 + ENTREQ（备份）
│   ├── 混合方法综述 → JARS-MM（Table 3）
│   ├── 整合综述（Whittemore 风格）→ Whittemore 5 阶段 + APA 7 体例
│   ├── 理论综述 → APA 7 §1.6 + Psychological Review 风格
│   └── 跨种族民族研究 → 上述 + JARS-REC（必加）
└── 否 → 非心理学
    ├── 干预效果系统综述 → PRISMA 2020
    ├── 元分析 → PRISMA 2020 + 子类型扩展（NMA/IPD/DTA/COSMIN/CHM）
    ├── 范围综述 → PRISMA-ScR
    ├── 质性综合 → ENTREQ / RAMESES / eMERGe（按方法学路径）
    └── 现实主义/元叙事 → RAMESES（两版）
```

### 5.2 心理学综述的额外强制要求（独有于 PRISMA）

来自 EXPERT_E §8 终极清单——心理学场景**额外**满足以下要求（PRISMA 2020 未要求或仅弱化要求）：

| # | 要求 | 强制级别 | 来源 |
|---|---|---|---|
| 1 | 假设分级（primary / secondary / exploratory） | **强制** | JARS-Quant 2018 |
| 2 | 心理测量学特征（信度/效度）报告 | **强制**（量化） | JARS-Quant Table 9 §INTRODUCTION |
| 3 | 构念效度讨论 | **强制**（量化） | JARS-Quant Table 9 §METHOD |
| 4 | 测量误差伪迹校正（Hunter-Schmidt） | **强制**（量化元分析） | JARS-Quant Table 9 + Schmidt & Hunter 2015 |
| 5 | 理论框架阐述（不只是 rationale） | **强制** | JARS-Quant 2018 §INTRODUCTION |
| 6 | moderator 来源标识（理论 vs 事后） | **强制** | JARS-Quant Table 9 |
| 7 | 效应量 + 95% CI 绝对强制 | **强制** | APA 7 + JARS |
| 8 | 小样本/Hedges 校正讨论 | **强制** | JARS-Quant Table 9 |
| 9 | 贝叶斯先验报告（如使用） | **强制**（贝叶斯） | JARS-Quant Table 9 |
| 10 | 统计代码位置披露 | **强制** | JARS-Quant Table 9 §METHOD |
| 11 | Adverse and Harmful Effects 独立小节 | **强制** | JARS-Quant Table 9 §RESULTS |
| 12 | APA 7 写作规范（bias-free language、统计符号斜体） | **强制** | APA 7 Chapter 5/6 |
| 13 | 预注册状态披露（已注册或未注册都需声明） | **强制**（顶刊） | *Psychological Review*, JARS |
| 14 | JARS-REC（种族民族文化）报告 | **强制**（2024 后） | APA JARS-REC 2024 |
| 15 | 中文场景：填写"综述论文自检报告"（《心理科学进展》/《心理学报》） | **强制**（中文投稿） | 中文期刊投稿指南 |

### 5.3 非心理学专业领域的特殊报告标准

| 领域 | 主导报告标准 | 注释 |
|---|---|---|
| 医学/临床 | **PRISMA 2020** | BMJ/Lancet/JAMA/NEJM/Cochrane 必备 |
| 公共卫生 | PRISMA / MOOSE / RAMESES | 取决于综述类型 |
| 护理学 | **JBI Manual + PRISMA** | JBI 是主导 |
| 教育学 | **What Works Clearinghouse + PRISMA** | WWC 框架 + PRISMA |
| 流行病学 | **MOOSE / STROBE / PRISMA** | 观察性研究主导 |
| 环境/毒理 | **ROBINS-E + PRISMA** | 暴露效应特定 |
| 中医药 | **PRISMA-CHM**（2020）+ PRISMA | 中文期刊：GB/T 7714 + PRISMA-CHM |

---

## 6. 生命周期阶段 × 报告标准（每标准在 L1-L12 哪些阶段使用）

> 综述生命周期 12 阶段定义见 SSOT-LIFECYCLE-12-PHASES.md。本节回答每份报告标准在哪些阶段需要被引用。

### 6.1 报告标准 × 生命周期阶段使用矩阵

| 阶段 | PRISMA 2020 | PRISMA-P | PRISMA-S | PRISMA-ScR | PRISMA-NMA | PRISMA-IPD | PRISMA-DTA | JARS-Quant Table 1 | JARS-Quant Table 9（MARS） | JARS-Qual Table 2 | JARS-MM | ENTREQ | RAMESES | eMERGe | MOOSE |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| L1 类型识别 | (Item 1) | (1a) | — | (1) | (1) | (1) | (1) | (Title) | (Title) | (Title) | (Title) | (Aim) | (Title) | (Title) | (Title) |
| L2 PICO 构造 | Item 4 | 7 | — | 4 | 4 | 4 | 4 | Intro | Intro | Intro | Intro | 1 | Background | Background | Background |
| L3 预注册 | Item 24a-c | **全 17 项** | — | 5 | 24a-c | 24a-c | 24a-c | Pre-reg | Pre-reg | Pre-reg | Pre-reg | — | — | — | — |
| L4 检索策略 | Item 6,7 | 9,10 | **全 16 项** | 7,8 | 6,7 | 6,7 | 6,7 | — | Search Strategies | Procedures | Procedures | 3,4,5,6 | Search procedures | Search | Search |
| L5 检索执行 | (Item 6,7) | — | (Items 13,14,15) | (7,8) | — | — | — | — | (Search) | — | — | (5,6) | — | — | — |
| L6 筛选纳入 | Item 8,16a-b | 11b | (16) | 9,14 | 8,16a-b | 8,16a-b | 8,16a-b | — | Study Selection | (Procedures) | — | 7,9 | Article selection | Selection | Methods |
| L7 数据提取 | Item 9,10a-b | 11c,12,13 | — | 10,11,15 | 9,10a-b | 9,10a-b | 9,10a-b | Method | Data Collection | (Procedures) | — | 14,17 | Data extraction | Extraction | Methods |
| L8 风险偏倚 | Item 11,18 | 14 | — | 12,16 | 11,18 | 11,18 | 11,18（QUADAS-2） | (Method) | Methods for Assessing | Methodological integrity | Validity/Reliability | 10,11,12,13 | (Quality) | (Quality) | Methods |
| L9 综合 | Item 12,13a-f,17,19,20a-d | 15a-d | — | 13,17,18 | 12,13,17,19,20a-d + S1-S5 | 同 PRISMA + IPD 3 项 | 同 PRISMA + DTA | (Results) | Methods of Synthesis + Results | Synthesis approach + Findings | Implementation Matrix + 三股 Findings | 18,19,21 | Synthesis methods | Synthesis | Methods,Results |
| L10 GRADE | Item 15,22 | 17 | — | (无强制) | 15,22 | 15,22 | 15,22 | — | — | (CERQual 替代) | — | — | — | — | (无) |
| L11 写作报告 | **完整 27 条** | 全 17 项 | 全 16 项 | 完整 22 条 | 完整 32 条 | 完整 25+ 条 | 完整 27 条 | **完整 Table 1** | **完整 Table 9** | **完整 Table 2** | **完整 Table 3** | 完整 21 条 | 完整 19/20 条 | 完整规范 | 完整 35 条 |
| L12 自评 | (条目自检) | — | — | — | — | — | — | — | (自检) | — | — | — | (RAMESES quality) | — | — |

### 6.2 关键解读

- **PRISMA-P**：仅 L3（预注册阶段）专用——其他阶段不引用
- **PRISMA-S**：仅 L4（检索策略阶段）专用——但**贯穿** PRISMA 2020 条目 6、7 的整个文档化要求
- **PRISMA 2020 主清单**：贯穿 L1（标题）→ L11（完整发表）所有阶段
- **JARS-Quant Table 9（MARS）**：心理学元分析的整体框架，与 PRISMA 2020 平行使用，覆盖 L1-L11 所有阶段
- **ENTREQ**：质性综述专用，覆盖 L4-L11
- **GRADE**：作为 PRISMA 2020 条目 15、22 的具体实现工具——参见 SSOT-GRADE-FRAMEWORK.md

---

## 7. 快速决策表

### 7.1 "我要写什么综述 × 用什么标准"

| 我要写的是… | 主标准 | 必加扩展 | 心理学场景额外加 |
|---|---|---|---|
| 一般文献综述（叙述） | 无强制；APA 7 体例 | — | JARS-Quant Discussion 体例 |
| 整合综述（含质性 + 定量） | Whittemore 5 阶段 | — | JARS-MM（如算混合方法） |
| 范围综述 | PRISMA-ScR 22 条 | — | — |
| 系统综述 | PRISMA 2020 27 条 | PRISMA-P（L3）+ PRISMA-S（L4） | JARS-Quant Table 1 + JARS-MM/Qual（如适用） |
| 元分析（量化） | PRISMA 2020 + 子类型扩展 | PRISMA-NMA/IPD/DTA/COSMIN（按子类型） | **JARS-Quant Table 9（MARS）+ JARS-REC（2024 后）** |
| 元分析（质性） | ENTREQ 21 条 | RAMESES / eMERGe（按路径） | **JARS-Qual Table 2** |
| 混合方法综述 | PRISMA + ENTREQ | — | **JARS-MM（JARS-Qual Table 3）** |
| 现实主义综述 | RAMESES Realist 19 条 | — | — |
| 元叙事综述 | RAMESES Meta-Narrative 20 条 | — | — |
| 元民族志 | eMERGe + ENTREQ | — | JARS-Qual Table 2 |
| 网络元分析 | PRISMA-NMA 32 条 | — | JARS-Quant Table 9 |
| 个体患者数据元分析 | PRISMA-IPD | — | JARS-Quant Table 9 |
| 诊断准确性元分析 | PRISMA-DTA + QUADAS-2 | — | — |
| 健康公平综述 | PRISMA-Equity + PROGRESS-Plus | — | JARS-REC |
| 危害结局综述 | PRISMA-Harms | — | — |
| 活体综述 | PRISMA-LSR | PRISMA 2020 主清单 | — |
| 测量工具综述 | PRISMA-COSMIN | — | JARS-Quant Table 9 |
| 中药综述 | PRISMA-CHM | — | — |
| 理论综述 | APA 7 §1.6 + *Psychological Review* 风格 | — | JARS-Quant Discussion 体例 |
| 伞形综述 | PRISMA 2020 + ROBIS（评估纳入综述） | — | — |

### 7.2 "我要投这本期刊 × 用什么标准"

| 目标期刊 | 必走标准 | 备份建议 |
|---|---|---|
| BMJ / Lancet / JAMA / NEJM / Annals | **PRISMA 2020** | + AMSTAR 2 / GRADE / RoB 2 |
| Cochrane Library | **PRISMA 2020 + RoB 2 + GRADE**（强制三件套） | — |
| PLOS Medicine | PRISMA 2020 | — |
| *Psychological Bulletin* / *Psychological Review* / *American Psychologist* / *Psychological Methods* | **JARS-Quant + Table 9（MARS）** | + PRISMA 2020 备份 |
| JCCP / JPSP / Developmental / Health Psych / Emotion | **JARS（Level 2 强制）** | + PRISMA 2020（如系统综述） |
| Annual Review of Psychology | 隐性"系统综述"标准 | + JARS 体例 |
| Clinical Psychology Review | MARS 或 PRISMA（编辑选择） | — |
| Implementation Science | PRISMA + GRADE-CERQual（QES） | — |
| JBI Evidence Synthesis | **JBI Manual + PRISMA-ScR**（scoping） | — |
| 《心理学报》 | APA 7 + 论文自检报告 | + PRISMA 2020 / JARS |
| 《心理科学进展》（综述期刊） | **综述论文自检报告（强制）** + APA 7 + 元分析自检（如适用） | + PRISMA 2020 / JARS |
| 《心理科学》 | APA 7 + 综述应有"自己观点" | — |

---

## 8. 外部引用与官方源

> **本节遵守 PHASE_4_CONSIDERATIONS §D2 引用格式**：每条标准均给出官方 URL 或 PDF 引用，便于 Skill 在生成内容时直接附加链接。

### 8.1 报告标准官方源

| 标准 | 官方 URL | 关键学术引用 |
|---|---|---|
| **PRISMA 2020** | https://www.prisma-statement.org/prisma-2020 | BMJ 2021;372:n71（PMID 33782057）+ E&E n160 |
| **PRISMA 2020 Checklist PDF** | https://www.prisma-statement.org/prisma-2020-checklist | — |
| **PRISMA 2020 Flow Diagram** | https://www.prisma-statement.org/prisma-2020-flow-diagram | — |
| **PRISMA-ScR** | https://www.prisma-statement.org/scoping | Ann Intern Med 2018;169:467（PMID 30178033） |
| **PRISMA-P** | https://www.equator-network.org/reporting-guidelines/prisma-protocols/ | BMJ 2015;349:g7647（PMID 25555855） |
| **PRISMA-NMA** | https://www.prisma-statement.org/nma | Ann Intern Med 2015;162:777（PMID 26030634） |
| **PRISMA-IPD** | https://www.prisma-statement.org/ipd | JAMA 2015;313:1657（PMID 25919529） |
| **PRISMA-S** | https://www.prisma-statement.org/prisma-search | Syst Rev 2021;10:39（PMID 33499930）+ J Med Libr Assoc 2021;109:174 |
| **PRISMA-DTA** | https://www.prisma-statement.org/dta | JAMA 2018;319:388（PMID 29362800） |
| **PRISMA-Equity** | https://www.equator-network.org/reporting-guidelines/prisma-equity/ | PLoS Med 2012;9:e1001333 |
| **PRISMA-Harms** | https://www.equator-network.org/reporting-guidelines/prisma-harms/ | BMJ 2016;352:i157 |
| **PRISMA-LSR** | https://www.equator-network.org/reporting-guidelines/prisma-lsr/ | BMJ 2024;387:e079183（PMID 39562017） |
| **PRISMA-COSMIN** | https://www.cosmin.nl/ | J Clin Epidemiol 2024:111422（PMID 38849061） |
| **PRISMA-CHM** | — | Am J Chin Med 2020;48:1279（PMID 32907365） |
| **APA JARS（全套）** | https://apastyle.apa.org/jars | — |
| **JARS-Quant（含 Table 9 MARS）** | https://apastyle.apa.org/jars/quant-table-1.pdf + quant-table-9.pdf | Am Psychol 2018;73:3（PMID 29345485） |
| **JARS-Qual** | https://apastyle.apa.org/jars/qual-table-2.pdf | Am Psychol 2018;73:26（PMID 29345485） |
| **JARS-MM** | https://apastyle.apa.org/jars/mixed-table-1.pdf | Am Psychol 2018;73:26 |
| **JARS-REC** | https://apastyle.apa.org/jars/race-ethnicity-culture | APA JARS-REC Working Group, 2024 |
| **ENTREQ** | https://www.equator-network.org/reporting-guidelines/entreq/ | BMC Med Res Methodol 2012;12:181 |
| **RAMESES Realist** | https://www.ramesesproject.org/ | BMC Med 2013;11:21（PMID 23360677） |
| **RAMESES Meta-Narrative** | https://www.ramesesproject.org/ | BMC Med 2013;11:20 |
| **eMERGe** | https://www.equator-network.org/reporting-guidelines/emerge/ | BMC Med Res Methodol 2019;19:25 |
| **STARLITE** | — | J Med Libr Assoc 2006;94:421 |
| **SRQR** | https://www.equator-network.org/reporting-guidelines/srqr/ | Acad Med 2014;89:1245 |
| **COREQ** | https://www.equator-network.org/reporting-guidelines/coreq/ | Int J Qual Health Care 2007;19:349 |
| **MOOSE** | — | JAMA 2000;283:2008（PMID 10789670） |

### 8.2 EQUATOR Network（综合资源）

- **EQUATOR 主站**：https://www.equator-network.org/
- **EQUATOR Library**：所有报告标准的统一索引
- 维护机构：UK EQUATOR Centre（牛津大学）

### 8.3 引用格式约定（贯穿本 Skill）

依照 PHASE_4_CONSIDERATIONS §D2，本 SSOT 使用的标准引用格式：

- **PRISMA 2020 主清单条目**：`(PRISMA 2020 Item N)` —— 例：`(PRISMA 2020 Item 16a)`
- **PRISMA-P 子条目**：`(PRISMA-P Item Na)` —— 例：`(PRISMA-P Item 11b)`
- **PRISMA-S 条目**：`(PRISMA-S Item N)` —— 例：`(PRISMA-S Item 8)`
- **PRISMA-ScR 条目**：`(PRISMA-ScR Item N)` —— 例：`(PRISMA-ScR Item 14)`
- **PRISMA-NMA 新增条目**：`(PRISMA-NMA SX)` —— 例：`(PRISMA-NMA S1)`
- **JARS-Quant Table 1**：`(JARS-Quant Table 1 §Section)` —— 例：`(JARS-Quant Table 1 §Method)`
- **JARS-Quant Table 9 / MARS**：`(JARS-Quant Table 9 §Section)` —— 例：`(JARS-Quant Table 9 §METHOD - Methods of Synthesis)`
- **JARS-Qual Table 2**：`(JARS-Qual Table 2 §Section)` —— 例：`(JARS-Qual Table 2 §Methodological Integrity)`
- **JARS-MM Table 3**：`(JARS-MM Table 3 §Section)`
- **JARS-REC**：`(JARS-REC §Section)`
- **ENTREQ**：`(ENTREQ Item N)` —— 例：`(ENTREQ Item 19)`
- **RAMESES Realist**：`(RAMESES-R Item N)`
- **RAMESES Meta-Narrative**：`(RAMESES-MN Item N)`
- **eMERGe**：`(eMERGe Item N)`
- **MOOSE**：`(MOOSE Item N)`

**禁止模糊引用**：例如"参见 PRISMA"、"按 JARS 标准"——必须精确到条目号或章节。

---

## 9. 应用与回归导航

| 调用 Skill / SSOT | 调用阶段 / 章节 | 应集成的章节 | 读完应回到 |
|---|---|---|---|
| systematic-review | L11 | §1 主表 + §3 12 差异 | SKILL.md §4 L11 派发 Writer → `decisions/11_reporting_standard.md` |
| meta-analysis | L11 | §1 主表 + §5 心理学 + §6 阶段映射 | SKILL.md §4 L11 → JARS-Quant 嵌入 |
| field-overview-review | L11 | §1 PRISMA-ScR / §5 心理学 JARS-Mixed | SKILL.md §4 L11 路径 A/B 写作 |
| field-evolution-review | L11 | §1 RAMESES / §5 心理学 | SKILL.md §4 L11 路径 A/B 写作 |
| literature-set-review | L11 | §1 主表（已有文献集场景） | SKILL.md §4 L11 写作 |
| theoretical-review | L11 | APA Manual Theoretical Article | SKILL.md §4 L11 论证写作 |
| SSOT-PSYCHOLOGY-SUPPLEMENTS | §1 | §3 12 差异完整版（被引用） | PSYCHOLOGY §1 精炼版应用 |
| SSOT-PRISMA-FLOW-DIAGRAM | §1 | Item 16a 流程图 | FLOW §2 计数 |
| SSOT-CHINESE-CONTEXT | §3 | §5 中文期刊偏好 | CHINESE §3 GB/T 7714 |

---

## 自检（落盘前必查）

- [x] 报告标准全集：PRISMA 2020 + 11 个 PRISMA 扩展 + APA JARS（4 种）+ ENTREQ + RAMESES（2 种）+ eMERGe + COREQ + SRQR + MOOSE + STARLITE
- [x] 综述类型 × 报告标准矩阵：7 类综述 × 标准选择 + 质性子类型补充矩阵
- [x] APA JARS vs PRISMA 12 处差异：完整列出（§3.1，每条含差异性质 + Skill 启示）
- [x] 期刊强制度评估：30+ 具体期刊名（BMJ, Lancet, JAMA, NEJM, Cochrane, Psychological Bulletin, JCCP, JPSP, *Psychological Review*, 《心理学报》, 《心理科学进展》等）
- [x] 每标准的官方 URL 或 PDF 引用（§8.1）
- [x] 生命周期阶段 × 报告标准矩阵：每标准在 L1-L12 哪些阶段使用（§6.1）
- [x] 心理学专属选择：心理学默认 JARS，非心理学默认 PRISMA（§5.1，与 SSOT-EXPERT-METHODOLOGY-INSIGHTS 仲裁立场一致）
- [x] 引用格式：(PRISMA 2020 Item N) / (JARS-Quant Table 9 §Section) / (ENTREQ Item N) 等精确条目级引用（§8.3）
- [x] frontmatter：layer 1.B + references [SSOT-REVIEW-TYPES, SSOT-LIFECYCLE-12-PHASES]
- [x] TOC：8 节，含子节
- [x] 引用 SSOT 通过链接而非粘贴：仅指向 SSOT-REVIEW-TYPES.md / SSOT-LIFECYCLE-12-PHASES.md / SSOT-GRADE-FRAMEWORK.md / SSOT-EXPERT-METHODOLOGY-INSIGHTS.md
