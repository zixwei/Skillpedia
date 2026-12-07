---
ssot_id: SSOT-EXTRACTION-FIELDS
version: 1.0.0
last_updated: 2026-04-28
authority: Decisional
layer: 1.B

references:
  hard_dependencies:
    - SSOT-LIFECYCLE-12-PHASES
  boundary_partners:
    - SSOT-EFFECT-SIZE-DECISION
  weak_references:
    - SSOT-METHODOLOGY-TERMINOLOGY
    - SSOT-PICO-FRAMEWORKS

cross_layer_consumers:
  - skill: systematic-review
    stage: L7
    action: 六大类编码字段 R/P/I/C/O/M + 双人提取（含 SR L7 → MA L9.1 §8.2 输入契约映射，详见 INTERFACE_LOCKS 锁2 §2.2）
  - skill: meta-analysis
    stage: L9.1
    action: L9.1 §8.2 输入契约映射（study-level 原始统计量，含 reliability_xx / range_restriction；详见 INTERFACE_LOCKS 锁2 §2.2）
  - skill: literature-set-review
    stage: L7
    action: 六大类编码（已有文献集场景）
  - skill: field-overview-review
    stage: L7
    action: 六大类简化版（路径 A 整合 / 路径 B 范围）
  - skill: field-evolution-review
    stage: L7
    action: 时间维度提取 + 范式归类
  - skill: theoretical-review
    stage: 不强制
    action: 理论综述通常仅提取构念字段
  - ssot: SSOT-EFFECT-SIZE-DECISION
    section: §1
    purpose: O 类提取字段对接效应量计算（边界伙伴）
  - ssot: SSOT-PSYCHOLOGY-SUPPLEMENTS
    section: §2
    purpose: 心理学量表 outcome 字段（信度衰减）

purpose: 综述方法学 L7 阶段（数据提取）的金标准：六大类编码字段 R/P/I/C/O/M + 双人提取流程 + Cohen's κ + 仲裁规则。
boundary: |
  本 SSOT 覆盖**字段定义 + 提取流程**（L7 阶段）；不覆盖单研究效应量计算（见 SSOT-EFFECT-SIZE-DECISION 边界伙伴）。
  与 EFFECT-SIZE 边界伙伴关系：本 SSOT 给"提取哪些字段"，EFFECT-SIZE 给"如何用这些字段计算效应量"。
---

# SSOT-EXTRACTION-FIELDS：结构化数据提取字段与双人提取流程

> **使用判定**：此 SSOT 在以下任一条件成立时由综述 Skill 主动加载：
> (1) 主 Agent 在 L7 阶段需要确定提取字段（六大类 R/P/I/C/O/M）
> (2) 派发 Extractor SubAgent 前作为必读
> (3) SR L7 → MA L9.1 §8.2 输入契约映射时（study-level 原始统计量，详见 INTERFACE_LOCKS 锁2 §2.2）
> 不在 L7 提取阶段时，本 SSOT 不应被加载。

> **何时该读 / 读完回到哪**：
> - **何时该读**：主 Agent 在 L7 启动提取阶段读；MA L9.1 effect-size 提取前回读
> - **读完回到哪**：回到本 Skill SKILL.md §4 L7 派发 Extractor 双盲 SubAgent → L8 RoB 评估

## 目录（TOC）

- [§0 用途与读法](#0-用途与读法)
- [§1 提取设计的核心原则](#1-提取设计的核心原则)
- [§2 编码字段六大类（核心标准）](#2-编码字段六大类核心标准)
  - [§2.1 R 类：报告特征](#21-r-类报告特征report-characteristics)
  - [§2.2 P 类：参与者特征](#22-p-类参与者特征participant-characteristics)
  - [§2.3 I 类：干预/暴露特征（TIDieR 框架）](#23-i-类干预暴露特征tidier-框架)
  - [§2.4 C 类：比较组特征](#24-c-类比较组特征comparator-characteristics)
  - [§2.5 O 类：结局特征（5 elements + 测量）](#25-o-类结局特征5-elements--测量)
  - [§2.6 M 类：方法学特征](#26-m-类方法学特征methodological-characteristics)
  - [§2.7 X 类：编码者特征](#27-x-类编码者特征coder-characteristics)
- [§3 字段必备性矩阵（按综述类型）](#3-字段必备性矩阵按综述类型)
- [§4 双人独立提取流程](#4-双人独立提取流程)
- [§5 Cohen's κ 计算与解读](#5-cohens-κ-计算与解读)
- [§6 不一致解决流程](#6-不一致解决流程)
- [§7 缺失数据 7 种应对策略](#7-缺失数据-7-种应对策略)
- [§8 提取表 Markdown 模板（可直接用）](#8-提取表-markdown-模板可直接用)
- [§9 心理学量表元分析特殊字段](#9-心理学量表元分析特殊字段)
- [§10 与其他 SSOT 的对接](#10-与其他-ssot-的对接)
- [§11 版本与维护](#11-版本与维护)

---

## 0. 用途与读法

### 0.1 本 SSOT 的角色

本文件是综述方法论生命周期 **L7（数据提取与编码）** 阶段的**单一事实来源**。它定义了：

1. **结构化编码字段六大类**（R/P/I/C/O/M/X），与 Cooper 5e 八类编码、Cochrane v6.5 Ch.5 提取表、JARS-Quant 编码要求三方对齐。
2. **双人独立提取流程**——MECIR Mandatory C45-C51 + Cooper Step 3 双盲编码 + JARS-Quant 双人独立要求。
3. **一致性量化**——Cohen's κ（名义变量）、ICC（连续变量）、agreement rate 的计算与阈值解读。
4. **不一致解决流程**——讨论 → 仲裁 → 联系作者 → 综述中报告。
5. **缺失数据 7 种应对策略**——Cochrane v6.5 Ch.5 §5.4.4 + Cooper 5e Ch.4 line 1971-2003。
6. **提取表 Markdown 模板**——可直接复制到具体综述项目中使用。
7. **心理学量表元分析特殊字段**——心理测量学属性（α、ω、ICC、效度证据）+ JARS-Quant 加严要求。

### 0.2 与其他 SSOT 的边界

| SSOT | 关系 |
|---|---|
| **SSOT-LIFECYCLE-12-PHASES**（骨架） | 本 SSOT 是 L7 阶段的肌肉，依其 §3 类型矩阵选用字段 |
| **SSOT-PICO-FRAMEWORKS** | 本 SSOT 的 P/I/C/O 字段与 PICO 元素直接映射 |
| **SSOT-EFFECT-SIZE-DECISION** | 本 SSOT §2.5（O 类）提取的统计量 → 该 SSOT 决定效应量公式 |
| **SSOT-ROB-TOOL-MAPPING** | 本 SSOT §2.6（M 类）的方法学字段 → 该 SSOT 决定 RoB 工具 |
| **SSOT-PSYCHOLOGY-SUPPLEMENTS** | 本 SSOT §9 的心理测量学字段是该 SSOT 的子集 |

### 0.3 读法建议

- **新综述设计者**：先读 §1 原则 → §3 类型矩阵（决定本综述需哪些字段）→ §8 模板（直接复制起步）
- **元分析编码者**：重点读 §2.5（O 类 5 elements）+ §2.6（M 类）+ §9（心理学量表）
- **质量评审员**：用 §4-§6 流程作为审计基线

---

## 1. 提取设计的核心原则

### 1.1 五条根本原则

| 原则 | 来源 | 含义 |
|---|---|---|
| **Studies, not reports, are the unit of interest** | Cochrane v6.5 Ch.5 §5.1 | 一项研究可能有多份报告（期刊、会议、CSR、注册记录、erratum）；必须先 link 同一研究的多份报告，再提取数据 |
| **Any potentially relevant info should be collected** | Cooper 5e Ch.4 line 1641-1644 | 编码深度宁多勿少；后期可不用，但漏码很难补 |
| **Form should focus on what report says, not what study did** | Cochrane v6.5 Ch.5 §5.3.3 Step 3 | 表单聚焦于"报告了什么"（事实），而非"研究做了什么"（推断）；需要判断时记录 raw data + quote |
| **Pilot-test before full extraction** | Cochrane v6.5 Ch.5 §5.3.3 Step 4; Cooper 5e Ch.4 line 1933-1937 | 多人提取至少 5-10 篇，检测题目清晰度，达 ≥80% 一致后正式编码 |
| **Pre-specify dispute resolution** | MECIR C50 (Mandatory) | 协议中预先声明分歧解决流程，不允许临时决定 |

### 1.2 低推断 vs 高推断字段（Cooper 5e Ch.4 line 1907）

| 类别 | 定义 | 例子 | 双盲要求 |
|---|---|---|---|
| **Low-inference codes**（低推断） | 直接从文本拷贝、无主观判断 | 样本量 N、出版年份、第一作者 | 一般独立提取即可 |
| **High-inference codes**（高推断） | 需主观判断（fidelity、quality、construct congruence） | "干预 fidelity 是否 adequate""sample equivalence" | **必须双盲**（method 与 results 分人编码）+ 先做信度检验（Cooper 5e Ch.4 line 1909-1915） |

### 1.3 字段命名前缀约定（Cooper 5e Ch.4 line 1704）

| 前缀 | 类别 | 示例字段 |
|---|---|---|
| **R** | Report（报告特征） | R1_first_author, R2_year, R3_doc_type |
| **P** | Participants（参与者） | P1_n_total, P2_age_mean, P3_pct_female |
| **I** | Intervention（干预/暴露） | I1_components, I2_dose, I3_duration |
| **C** | Comparator（对照） | C1_control_type, C2_co_intervention |
| **O** | Outcome（结局） | O1_domain, O2_instrument, O3_timing |
| **E** | Effect size（效应量） | E1_metric, E2_value, E3_se |
| **M** | Methods（方法学） | M1_design, M2_randomization, M3_blinding |
| **X** | Coder（编码者） | X1_coder_id, X2_date, X3_time_spent |

每个字段额外含两个**强制元字段**：
- `_page`（page found ____）—— 便于复核（Cooper 5e Ch.4 line 1756）
- `_value`（值，含 `?` = can't tell / `NA` = not applicable / `NR` = not reported / `OTHER` 选项；Cooper 5e Ch.4 line 1675, 1704）

---

## 2. 编码字段六大类（核心标准）

> **总览**：六大类源自 Cooper 5e Ch.4 line 1649-1662（八类）与 Cochrane v6.5 Ch.5 Table 5.2.a（提取表完整字段）的合并。Cooper 八类 = (1) 报告特征、(2) 预测变量/IV、(3) 设置、(4) 参与者样本、(5) DV 与测量、(6) 研究设计、(7) 统计结果与效应量、(8) 编码者特征——本 SSOT 把"预测变量/IV"+"设置"合入"干预/暴露特征"，把"研究设计"合入"方法学特征"，把"DV 与测量"+"统计结果与效应量"合入"结局特征"，得到六大类（加编码者类共七类，但编码者是元数据，习惯上只数六大类）。

### 2.1 R 类：报告特征（Report Characteristics）

**目的**：识别研究、追溯来源、检测 COI 与 funding bias。

#### 2.1.1 必备字段（所有综述类型）

| ID | 字段 | 类型 | 取值/格式 | 来源 |
|---|---|---|---|---|
| R1 | study_id | string | 如 `S001`，由综述者分配 | Cochrane v6.5 Ch.5 §5.2 |
| R2 | first_author | string | 第一作者 last name | Cochrane v6.5 Ch.5 §5.1.1 |
| R3 | year | integer | 年份（4 位） | Cochrane v6.5 Ch.5 §5.1.1 |
| R4 | journal_or_venue | string | 期刊名 / 会议名 / 报告类型 | Cooper 5e Ch.4 line 1649 |
| R5 | doc_type | enum | journal / conference_abstract / dissertation / preprint / book_chapter / CSR / regulatory / IPD / registry / other | Cochrane v6.5 Ch.5 §5.1, Table 5.1.a |
| R6 | doi_or_url | string | DOI 或 URL | 综述者约定 |
| R7 | trial_registration_number | string | 如 NCT 编号、ChiCTR、ISRCTN | Cochrane v6.5 Ch.5 §5.1.1 |
| R8 | language | enum | English / Chinese / other | EXPERT_E §6 |
| R9 | country_or_region | string | 第一作者机构所在国家 | Cooper 5e Ch.4 line 1768 |
| R10 | linked_reports | list | 同一研究的所有 report ID | Cochrane v6.5 Ch.5 §5.1, MECIR C42 (Mandatory) |

#### 2.1.2 可选字段（推荐）

| ID | 字段 | 类型 | 必备性 |
|---|---|---|---|
| R11 | funding_source | string | 推荐——披露资金来源 |
| R12 | conflict_of_interest | string | **强制**（系统综述）—— Cochrane v6.5 Ch.7 COI 评估 |
| R13 | author_affiliations | list | 推荐 |
| R14 | peer_reviewed | boolean | 推荐——区分 preprint vs published |
| R15 | preregistration_url | string | **强制**（投顶刊综述）—— EXPERT_E §1.3 |

### 2.2 P 类：参与者特征（Participant Characteristics）

**目的**：判断 generalizability、识别异质性来源、subgroup 分析编码。

#### 2.2.1 必备字段

| ID | 字段 | 类型 | 取值/格式 | 来源 |
|---|---|---|---|---|
| P1 | n_randomized_or_enrolled | integer | 总样本量 | Cochrane v6.5 Ch.5 §5.2 |
| P2 | n_analyzed | integer | 实际进入分析的 N | Cochrane v6.5 Ch.5 §5.2 |
| P3 | age_mean | float | 平均年龄（年） | Cooper 5e Ch.4 line 1656 |
| P4 | age_sd | float | 年龄 SD | Cooper 5e Ch.4 line 1656 |
| P5 | age_range | string | 如 "18-65" | Cooper 5e Ch.4 line 1656 |
| P6 | pct_female | float | 女性比例（0-100） | Cooper 5e Ch.4 line 1656 |
| P7 | inclusion_criteria | text | 完整纳入标准 | Cochrane v6.5 Ch.5 §5.2 |
| P8 | exclusion_criteria | text | 完整排除标准 | Cochrane v6.5 Ch.5 §5.2 |
| P9 | setting | enum | clinical / community / school / lab / online / other | Cochrane v6.5 Ch.5 §5.2 |
| P10 | recruitment_source | string | 招募渠道（如医院门诊、网络平台） | Cochrane v6.5 Ch.5 §5.2 |
| P11 | diagnostic_criteria | string | 适用临床综述（如 DSM-5、ICD-11） | Cochrane v6.5 Ch.5 §5.2 |

#### 2.2.2 推荐字段

| ID | 字段 | 必备性说明 |
|---|---|---|
| P12 | race_ethnicity | **强制**（APA JARS-REC 2024 后） |
| P13 | ses_indicator | 推荐（SES：教育、收入、职业等） |
| P14 | comorbidity | **强制**（临床综述） |
| P15 | baseline_severity | 推荐（如基线 BDI 分数） |
| P16 | response_or_dropout_rate | 推荐 |

#### 2.2.3 心理学加严（EXPERT_E §阶段 4）

- **P17_self_selection_bias**：自选择偏倚迹象（JARS-Quant 加严）
- **P18_irb_approval**：IRB 编号（JARS-Quant）
- **P19_incentive**：参与激励（JARS-Quant）

### 2.3 I 类：干预/暴露特征（TIDieR 框架）

**目的**：充分描述干预细节，使其可被复制（reproducibility），并支持异质性来源分析。

#### 2.3.1 TIDieR 12 项框架（Hoffmann et al. 2014, BMJ; Cochrane v6.5 Ch.5 §5.2.4）

| ID | 字段（TIDieR 项） | 类型 | 说明 |
|---|---|---|---|
| I1 | brief_name（项 1） | string | 干预名称（如"CBT for depression"） |
| I2 | rationale（项 2） | text | 理论基础或机制 |
| I3 | materials（项 3） | text | 使用的物理/信息材料 |
| I4 | procedures（项 4） | text | 具体程序、活动、过程 |
| I5 | provider（项 5） | string | 提供者背景与培训 |
| I6 | how_delivered（项 6） | enum | individual / group / mixed |
| I7 | mode_of_delivery（项 6） | enum | face-to-face / phone / web / app / hybrid |
| I8 | location（项 7） | string | 地点（医院、社区、家庭） |
| I9 | dose_amount（项 8） | float | 单次时长（min） |
| I10 | dose_frequency（项 8） | string | 频率（如每周 2 次） |
| I11 | total_duration（项 8） | string | 总疗程（如 12 周） |
| I12 | tailoring（项 9） | text | 个性化调整说明 |
| I13 | modifications（项 10） | text | 试验中是否有方案变更 |
| I14 | fidelity_planned（项 11） | text | 计划如何评估 fidelity |
| I15 | fidelity_actual（项 12） | text | 实际 fidelity 评估结果 |

#### 2.3.2 观察性研究的暴露字段（Cochrane v6.5 Ch.5 §5.2.4）

| ID | 字段 | 类型 |
|---|---|---|
| I16 | exposure_assessment_method | enum: self-report / interview / record / biomarker / other |
| I17 | exposure_duration_or_cumulative | float |
| I18 | exposure_validation | text |

### 2.4 C 类：比较组特征（Comparator Characteristics）

**目的**：精确定义对照组，避免"control = no intervention"的过度简化。

| ID | 字段 | 类型 | 取值 | 来源 |
|---|---|---|---|---|
| C1 | comparator_type | enum | no_intervention / placebo / waitlist / minimally_active / usual_care / active_alternative / pre-test | Cochrane v6.5 Ch.5 §5.2.4 |
| C2 | comparator_description | text | 详细说明对照内容 | Cochrane v6.5 Ch.5 §5.2.4 |
| C3 | co_intervention | text | 两组共有的并行治疗 | Cochrane v6.5 Ch.5 §5.2.4 |
| C4 | comparator_dose | float | 如对照组也接受某剂量（active comparator） | Cochrane v6.5 Ch.5 §5.2.4 |
| C5 | participants_aware_of_comparator | enum | yes / no / unclear | EXPERT_E §阶段 5 |

### 2.5 O 类：结局特征（5 elements + 测量）

**目的**：每个 outcome 的精确定义，支持效应量提取与异质性分析。

#### 2.5.1 Cochrane v6.5 Ch.5 §5.2.5 五元素强制（每个 outcome 都要采集）

| ID | 字段（五元素之一） | 类型 | 示例 |
|---|---|---|---|
| O1 | outcome_domain | string | 焦虑（anxiety） |
| O2 | measurement_tool | string | 量表名（GAD-7） |
| O3 | specific_metric | enum | post-intervention value / change-from-baseline / event yes-no |
| O4 | method_of_aggregation | enum | mean & SD / median & IQR / proportion / count |
| O5 | timing_of_measurement | string | 8 周末 / 在 8 周期间 |

#### 2.5.2 测量工具属性（必备 + 推荐）

| ID | 字段 | 必备性 | 来源 |
|---|---|---|---|
| O6 | scale_range | 必备 | Cochrane v6.5 Ch.5 §5.2.5（含 lower/upper bound + 方向：高分=好/坏） |
| O7 | direction_higher_is_better | 必备 | 同上 |
| O8 | cutoff_for_dichotomous | 必备（如二分化分析） | Cochrane v6.5 Ch.5 §5.2.5 |
| O9 | reliability_alpha | **强制**（心理学）/ 推荐（其他） | EXPERT_E §6.2; JARS-Quant 2.4 |
| O10 | reliability_omega | 推荐（心理学） | EXPERT_E §3.2 |
| O11 | reliability_icc | **强制**（重测/评分者间） | EXPERT_E §3.3 |
| O12 | validity_evidence | **强制**（心理学）/ 推荐 | JARS-Quant 2.3 |
| O13 | construct_definition | 推荐（高推断字段） | JARS-Quant 2.3 |

#### 2.5.3 统计结果字段（Cooper 5e Ch.4 line 1659）

| ID | 字段 | 类型 | 适用 |
|---|---|---|---|
| O14 | n_intervention | integer | 干预组样本量 |
| O15 | mean_intervention | float | 干预组均值 |
| O16 | sd_intervention | float | 干预组 SD |
| O17 | n_comparator | integer | 对照组样本量 |
| O18 | mean_comparator | float | 对照组均值 |
| O19 | sd_comparator | float | 对照组 SD |
| O20 | events_intervention | integer | 二分结局：干预组事件数 |
| O21 | events_comparator | integer | 二分结局：对照组事件数 |
| O22 | t_or_F_value | float | 替代统计量（用于反算） |
| O23 | df | float | 自由度 |
| O24 | p_value | float | p 值（精确数值） |
| O25 | effect_size_reported | string | 报告的效应量类型（d/g/r/OR/...） |
| O26 | effect_size_value | float | 效应量数值 |
| O27 | effect_size_ci_low | float | 95% CI 下限 |
| O28 | effect_size_ci_high | float | 95% CI 上限 |

#### 2.5.4 不良事件特殊字段（Cochrane v6.5 Ch.5 §5.2.5.1）

| ID | 字段 |
|---|---|
| O29 | adverse_event_coding_system | MedDRA / COSTART 等 + 版本 |
| O30 | adverse_event_severity | mild / moderate / severe |
| O31 | serious_adverse_event_flag | yes / no |
| O32 | causally_related_to_intervention | researcher's judgment |

### 2.6 M 类：方法学特征（Methodological Characteristics）

**目的**：支持 RoB 评估、研究设计编码、独立性单元判定。

#### 2.6.1 必备字段

| ID | 字段 | 类型 | 取值 | 来源 |
|---|---|---|---|---|
| M1 | study_design | enum | RCT / quasi-experimental / cohort / case-control / cross-sectional / single-subject / qualitative / measurement / other | Cochrane v6.5 Ch.5 §5.2 |
| M2 | randomization_method | string | 序列生成方法（如计算机生成、随机数表） | Cochrane v6.5 Ch.5 §5.2 + RoB 2 D1 |
| M3 | allocation_concealment | enum | adequate / unclear / inadequate | Cochrane v6.5 Ch.5 §5.2 |
| M4 | blinding_participants | enum | yes / no / unclear | EXPERT_E §阶段 5 |
| M5 | blinding_personnel | enum | yes / no / unclear | EXPERT_E §阶段 5 |
| M6 | blinding_outcome_assessors | enum | yes / no / unclear | EXPERT_E §阶段 5 |
| M7 | analysis_approach | enum | ITT / mITT / PP / per-protocol | Cochrane v6.5 Ch.6 §6.1.2.2; Ch.8 §8.5 |
| M8 | missing_data_handling | string | 如 LOCF / multiple imputation / complete case | Cochrane v6.5 Ch.5 §5.2 |
| M9 | unit_of_analysis | enum | individual / cluster / body_part | Cochrane v6.5 Ch.5 §5.2 |
| M10 | statistical_methods | string | 主要分析方法（如 ANCOVA、HLM） | Cochrane v6.5 Ch.5 §5.2 |
| M11 | sample_size_justification | string | 功效分析说明 | Cochrane v6.5 Ch.5 §5.2 |

#### 2.6.2 推荐字段（特定综述类型）

| ID | 字段 | 适用 |
|---|---|---|
| M12 | rob_tool_used_in_primary | RoB 1 / RoB 2 / Cochrane 旧版 / Newcastle-Ottawa / 其他 |
| M13 | preregistered | 是否预注册（系统综述、元分析必备） |
| M14 | study_quality_score_reported | 部分研究自评分数 |
| M15 | data_availability | open / on_request / restricted |

### 2.7 X 类：编码者特征（Coder Characteristics）

**目的**：可追溯性、错误溯源、敏感性分析。

| ID | 字段 | 类型 | 必备性 |
|---|---|---|---|
| X1 | coder_id | string | 必备（如 `Coder_A`） |
| X2 | coder_role | enum: methodologist / topic_specialist / both | 推荐（互补背景）—— Cochrane v6.5 Ch.5 §5.4.2 |
| X3 | extraction_date | date | 必备 |
| X4 | extraction_time_minutes | integer | 推荐（资源估算） |
| X5 | training_completed | boolean | 必备 |
| X6 | pilot_agreement_rate | float | 必备（在正式编码前的 pilot） |
| X7 | difficulty_flags | text | 编码者标注的歧义点（供仲裁参考） |
| X8 | notes | text | 自由记录 |

---

## 3. 字段必备性矩阵（按综述类型）

> **使用方法**：找到本综述对应的列，对每个字段类别判断"必备 / 推荐 / 可选"。基于 SSOT-LIFECYCLE-12-PHASES §3 类型矩阵。

| 字段类 | 系统综述 | 元分析 | 范围综述 | 整合综述 | 叙述综述 | 理论综述 | 心理测量综述 |
|---|---|---|---|---|---|---|---|
| **R1-R10**（报告基础） | 必备 | 必备 | 必备 | 必备 | 必备 | 必备 | 必备 |
| **R11-R15**（COI/资金/预注册） | 必备 | 必备 | 推荐 | 推荐 | 可选 | 可选 | 必备 |
| **P1-P11**（参与者基础） | 必备 | 必备 | 必备 | 必备 | 推荐 | 推荐 | 必备 |
| **P12-P19**（人口学加严） | 必备（JARS-REC） | 必备（JARS-REC） | 推荐 | 推荐 | 可选 | 可选 | 必备 |
| **I1-I15**（TIDieR 干预） | 必备 | 必备 | 推荐 | 推荐 | 可选 | 可选 | 不适用 |
| **I16-I18**（暴露） | 必备（观察性） | 必备（观察性） | 推荐 | 推荐 | 可选 | 不适用 | 不适用 |
| **C1-C5**（对照） | 必备 | 必备 | 推荐 | 推荐 | 可选 | 可选 | 不适用 |
| **O1-O5**（5 elements） | 必备 | 必备 | 必备 | 必备 | 推荐 | 推荐 | 必备 |
| **O6-O8**（量表属性） | 必备 | 必备 | 推荐 | 推荐 | 推荐 | 推荐 | 必备 |
| **O9-O13**（心理测量学） | 推荐 | 推荐 | 可选 | 推荐 | 可选 | 可选 | **必备**（核心） |
| **O14-O28**（统计结果） | 必备 | 必备 | 推荐 | 可选 | 可选 | 不适用 | 必备 |
| **O29-O32**（不良事件） | 必备（临床） | 必备（临床） | 推荐 | 可选 | 可选 | 不适用 | 不适用 |
| **M1-M11**（方法学基础） | 必备 | 必备 | 必备 | 必备 | 推荐 | 推荐 | 必备 |
| **M12-M15**（方法学加严） | 必备 | 必备 | 推荐 | 推荐 | 可选 | 可选 | 推荐 |
| **X1-X8**（编码者元数据） | 必备 | 必备 | 必备 | 必备 | 必备 | 必备 | 必备 |

---

## 4. 双人独立提取流程

### 4.1 流程总览（Cochrane v6.5 Ch.5 §5.4 + Cooper 5e Ch.4 + JARS-Quant）

```
┌──────────────────────────────────────────────────────────┐
│ Step 1: 编码表设计与 piloting                              │
│   ↓                                                      │
│ Step 2: 编码者培训（2+ 人 + 5-10 篇 pilot）                │
│   - 共同讨论字段定义                                       │
│   - 共同试编 5-10 篇                                       │
│   - 一致率达 ≥80% 才进入正式编码                            │
│   ↓                                                      │
│ Step 3: 双人独立正式提取                                    │
│   - 编码者 A 独立编码（不知 B 的结果）                       │
│   - 编码者 B 独立编码（不知 A 的结果）                       │
│   - 高推断字段必须双盲（method 与 results 分人）             │
│   ↓                                                      │
│ Step 4: 一致性测算                                         │
│   - 每字段 agreement rate                                 │
│   - 每字段 Cohen's κ（名义）/ ICC（连续）                   │
│   - 总体 agreement                                        │
│   ↓                                                      │
│ Step 5: 不一致解决（详见 §6）                               │
│   - A 与 B 讨论                                            │
│   - 仲裁（第三人）                                          │
│   - 联系原作者                                              │
│   - 综述中报告                                              │
│   ↓                                                      │
│ Step 6: 最终编码 dataset                                  │
│   - 保留 'as extracted'（A 与 B 各自原始）                  │
│   - 保留 'consensus'（最终版本）                            │
│   - 保留分歧解决记录                                         │
└──────────────────────────────────────────────────────────┘
```

### 4.2 MECIR 强制清单（Cochrane v6.5 Ch.5）

| MECIR 编号 | 强制级别 | 内容 |
|---|---|---|
| **C42** | **Mandatory** | Collate multiple reports of the same study, so each study (not each report) is the unit |
| **C43** | **Mandatory** | 必须使用经 piloting 测试的 data collection form |
| **C44** | Highly Desirable | 提取者要有 topic + study design + stats 基础理解 |
| **C45** | Highly Desirable | Use (at least) two people working independently to extract **study characteristics** |
| **C46** | **Mandatory** | Use (at least) two people working independently to extract **outcome data** |
| **C47** | Highly Desirable | 选择两个互补背景的提取者（如 methodologist + topic specialist） |
| **C48** | **Mandatory** | 每条记录都要检查 errata / retractions |
| **C49** | Highly Desirable | 联系原作者寻求未发表的关键信息 |
| **C50** | **Mandatory** | 协议中预先声明分歧解决流程 |
| **C51** | **Mandatory** | 所有提取者要做 form training |

### 4.3 编码者培训规范（Cooper 5e Ch.4 line 1922-1937）

**何时停止培训**：
- 一致率达 ≥80% **AND**
- 编码者讨论无新分歧

**特别要求**：
- 高推断字段（如 fidelity、quality、construct congruence）必须先做信度检验，并在报告中辩护（Cooper 5e Ch.4 line 1909-1915）。
- 双盲编码：让不同编码者编不同章节（method 与 results 分人），减少结果对方法学评估的偏倚（Cooper 5e Ch.4 line 1937, 2138 跨引）。

### 4.4 双重数据录入（Cooper 5e Ch.4 line 1953-1955）

- 编码表 → 数据文件**转录两次**（独立操作）
- 自动对比检测错误
- 不一致字段重新核对原文

---

## 5. Cohen's κ 计算与解读

### 5.1 公式（Cohen 1960; Cooper 5e Ch.4 line 1945）

```
κ = (P_o - P_e) / (1 - P_e)

其中：
  P_o = observed agreement（观察一致率）
  P_e = expected agreement by chance（按随机一致率）

对于二分变量：
  P_e = (P_yes_A × P_yes_B) + (P_no_A × P_no_B)
```

### 5.2 阈值解读

| κ 值 | 解读（Landis & Koch 1977） | Cooper 5e 阈值 | 操作建议 |
|---|---|---|---|
| < 0.0 | poor agreement | 不达标 | 严重问题——重新设计编码定义 |
| 0.0 - 0.20 | slight | 不达标 | 重新培训 |
| 0.21 - 0.40 | fair | 不达标 | 重新培训 |
| 0.41 - 0.60 | moderate | < 0.6 必须重训（Cooper 5e Ch.4 line 1945） | 重新培训 |
| 0.61 - 0.80 | substantial | 接近达标（≥ 0.7 一般要求） | 可接受 |
| 0.81 - 1.00 | almost perfect | 达标 | 优秀 |

### 5.3 何时用 Cohen's κ vs 其他指标

| 数据类型 | 一致性指标 | 来源 |
|---|---|---|
| 名义二分（yes/no） | Cohen's κ | Cohen 1960 |
| 名义多分（k 类） | Fleiss' κ（k≥3 类）/ Cohen's κ（2 编码者） | Fleiss 1971 |
| 有序分类（如 Likert） | Weighted κ（线性或二次加权） | Cohen 1968 |
| 连续变量 | ICC（intraclass correlation coefficient） | Shrout & Fleiss 1979 |
| 多于 2 编码者的连续变量 | ICC(2,k) | Shrout & Fleiss 1979 |

### 5.4 报告要求（JARS-Quant 2.4 + Cooper 5e Ch.4 line 1941-1945）

报告时**同时**给出：
- (a) **agreement rate**（观察同意比例，% 形式）
- (b) **Cohen's κ**（去偶然一致后的修正一致率）

仅报告 agreement rate 不够——它会因数据分布不均而过度乐观（如 95% yes 类的字段，盲目 yes 也能得 90% 一致）。

### 5.5 计算工具（Cooper 5e Ch.4 line 1945）

- R 包：`irr`（icc/kappa2/kappam.fleiss）、`psych`（cohen.kappa）
- Python：`sklearn.metrics.cohen_kappa_score`（含 weighted 选项）
- SPSS：`CROSSTABS ... STATISTICS=KAPPA`
- Excel：手算公式或 Wilson Calculator

---

## 6. 不一致解决流程

### 6.1 四级解决阶梯（Cochrane v6.5 Ch.5 §5.4.5）

```
┌──────────────────────────────────────┐
│ 1. 讨论（Discussion）                 │
│    - A 与 B 复审原文                   │
│    - 多数分歧在此解决                  │
└────────────┬─────────────────────────┘
             │ 不能解决
             ↓
┌──────────────────────────────────────┐
│ 2. 仲裁（Arbitration）                 │
│    - 第三人（topic expert / lead）裁决 │
│    - 必须独立看原文，不被 A/B 影响      │
└────────────┬─────────────────────────┘
             │ 不能解决
             ↓
┌──────────────────────────────────────┐
│ 3. 联系原作者（Contact authors）        │
│    - 邮件，含具体问题                   │
│    - 提供预填表格便于回复（Cooper line 1971-1976） │
└────────────┬─────────────────────────┘
             │ 不能解决
             ↓
┌──────────────────────────────────────┐
│ 4. 综述中报告分歧的存在                  │
│    - 在 Method 章节披露                 │
│    - 必要时做敏感性分析                  │
└──────────────────────────────────────┘
```

### 6.2 协议预先声明（MECIR C50, Mandatory）

预先在协议中声明：
- 谁是仲裁者（姓名 + 角色）
- 仲裁标准（如"以原文最严格解释为准"）
- 不能解决时是否排除该研究
- 是否做敏感性分析（保守 vs 激进编码）

### 6.3 记录要求（Cochrane v6.5 Ch.5 §5.4.5）

保留两份提取数据：
- **'as extracted'**：A 与 B 各自的原始版本
- **'consensus'**：最终统一版本

可选：用 κ 统计量评估一致性（仅对最重要数据如 RoB 判断或主要 outcome）。

---

## 7. 缺失数据 7 种应对策略

> **来源**：Cochrane v6.5 Ch.5 §5.2.6, §5.4.4, §5.4.8 + Cooper 5e Ch.4 line 1971-2003。

### 7.1 七策略矩阵

| # | 策略 | 适用场景 | 操作要点 | 来源 |
|---|---|---|---|---|
| **1** | **联系原作者** | 关键字段缺失，作者尚可联系 | 邮件含具体问题 + 预填表格；MECIR C49（Highly desirable） | Cochrane v6.5 Ch.5 §5.1.3; Cooper 5e Ch.4 line 1971 |
| **2** | **从其他统计量反算** | 缺 SD 但有 SE/CI/t/F/P | 用 Wilson Calculator 反推；公式见 SSOT-EFFECT-SIZE-DECISION §"SE 反算 7 公式" | Cochrane v6.5 Ch.6 §6.5.2 |
| **3** | **Generic Inverse Variance** | 只有 effect estimate + CI | 直接用 effect 与变异性合并 | Cochrane v6.5 Ch.5 §5.4.4 |
| **4** | **从 figure 抓取** | 数据仅以图形呈现 | 用 Plot Digitizer / WebPlotDigitizer / Engauge / Dexter | Cochrane v6.5 Ch.5 §5.4.8 |
| **5** | **Imputation（插补）** | 数据可借用（如借其他研究的 SD） | 必做敏感性分析（保守 vs 激进）；高级方法：均值填充 / 回归预测 / 多重插补（Pigott 2009） | Cooper 5e Ch.4 line 2003; Cochrane v6.5 Ch.5 §5.2.6 |
| **6** | **从 CSR 寻找** | 已发表 article 不足 | CSR 通常含未发表 outcomes 与原始数据 | Cochrane v6.5 Ch.5 §5.1, Table 5.1.a |
| **7** | **承认缺失，只做叙述综述** | 数据严重不全且不可补 | 走 SWiM 9 项 / Whittemore 4 子步 / Popay 4 元素 | Cochrane v6.5 Ch.12 |

### 7.2 决策流程

```
缺失字段 → 类型判断（Cooper 5e Ch.4 line 1989-1993）
  │
  ├── 1. Missing at random（与值无关）
  │     → 留空 + 报告 + 损失 power
  │
  ├── 2. 与结果相关（结果显著则更易报告）
  │     → 严重偏倚！必须联系作者 / 用 selection model
  │
  ├── 3. 与值相关（特定值更易遗漏）
  │     → 偏倚！考虑 imputation + sensitivity
  │
  └── 4. 与默认值相关（不提即默认存在）
        → 假设默认值 + 在报告中明示
        例：sex 未提及 → 假设男女皆有
```

### 7.3 缺失统计数据的特殊处理（Cooper 5e Ch.4 line 1971-1981）

| 情形 | 处理 |
|---|---|
| 有 t/F 但无 M/SD | 用 Wilson Calculator 反推 |
| 有 r 但无 z | 用 Fisher z 转换 |
| 仅知方向（significant 与否） | 用于 vote count，不用于元分析（除非次级敏感性） |
| 仅有"non-significant" | 视为 0 效应（保守）/ 留出该比较 / 联系作者 |

### 7.4 敏感性分析要求

不论用哪种 imputation 策略，都**必须做敏感性分析**：
- 用不同填充策略重做分析
- 比较结果稳健性
- 报告 imputation 可能影响的方向

---

## 8. 提取表 Markdown 模板（可直接用）

> **使用方法**：把以下模板复制到具体综述项目的提取表（Excel/Google Sheets/Covidence 等），按 §3 类型矩阵增删字段。

### 8.1 单条研究提取表（Markdown 风格，可转 CSV）

```markdown
# Study Extraction Form: [Study ID]

## R: Report Characteristics
| Field | Value | Page | Notes |
|---|---|---|---|
| R1_study_id | S001 | — | (auto-assigned) |
| R2_first_author | Smith | p.1 | |
| R3_year | 2024 | p.1 | |
| R4_journal_or_venue | Psychol. Bull. | p.1 | |
| R5_doc_type | journal | — | journal/conference/dissertation/preprint/CSR/regulatory/IPD/registry/other |
| R6_doi_or_url | 10.1037/bul0000XXX | p.1 | |
| R7_trial_registration_number | NCT01234567 | p.X | |
| R8_language | English | — | English/Chinese/other |
| R9_country_or_region | USA | p.2 | |
| R10_linked_reports | [S001a, S001b] | — | conference abstract S001a; main S001 |
| R11_funding_source | NIMH R01... | p.X | |
| R12_conflict_of_interest | none declared | p.X | |
| R13_author_affiliations | [Univ. X, Inst. Y] | p.1 | |
| R14_peer_reviewed | yes | — | |
| R15_preregistration_url | https://osf.io/... | p.X | |

## P: Participants
| Field | Value | Page | Notes |
|---|---|---|---|
| P1_n_randomized | 120 | p.3 | |
| P2_n_analyzed | 110 | p.5 | 10 lost to follow-up |
| P3_age_mean | 35.2 | p.3 | |
| P4_age_sd | 8.4 | p.3 | |
| P5_age_range | 18-65 | p.3 | |
| P6_pct_female | 58 | p.3 | |
| P7_inclusion_criteria | "DSM-5 MDD; age 18-65" | p.2 | quote |
| P8_exclusion_criteria | "current substance abuse" | p.2 | quote |
| P9_setting | clinical | p.3 | |
| P10_recruitment_source | outpatient clinic | p.2 | |
| P11_diagnostic_criteria | DSM-5 | p.2 | |
| P12_race_ethnicity | 70% White, 15% Hispanic, 10% Black, 5% Asian | p.3 | |
| P13_ses_indicator | mean education 14 yrs | p.3 | |
| P14_comorbidity | 30% anxiety disorder | p.3 | |
| P15_baseline_severity | BDI-II M=24.5 | p.4 | |
| P16_response_or_dropout_rate | 8.3% dropout | p.5 | |
| P17_self_selection_bias | "?" | — | not reported |
| P18_irb_approval | IRB-2022-XXXX | p.3 | |
| P19_incentive | $50 per session | p.3 | |

## I: Intervention (TIDieR)
| Field | Value | Page | Notes |
|---|---|---|---|
| I1_brief_name | CBT for depression | p.4 | |
| I2_rationale | Beck's cognitive model | p.2 | |
| I3_materials | workbook + worksheets | p.4 | |
| I4_procedures | "weekly individual sessions ..." | p.4 | quote |
| I5_provider | licensed psychologists, ≥5 yrs | p.4 | |
| I6_how_delivered | individual | p.4 | individual/group/mixed |
| I7_mode_of_delivery | face-to-face | p.4 | f2f/phone/web/app/hybrid |
| I8_location | hospital outpatient clinic | p.4 | |
| I9_dose_amount | 50 min | p.4 | per session |
| I10_dose_frequency | weekly | p.4 | |
| I11_total_duration | 12 weeks | p.4 | |
| I12_tailoring | "based on individual case formulation" | p.4 | |
| I13_modifications | none | p.5 | |
| I14_fidelity_planned | "audio-recorded; rated by independent psychologists" | p.4 | |
| I15_fidelity_actual | M=4.2/5 on CTRS | p.6 | |

## C: Comparator
| Field | Value | Page | Notes |
|---|---|---|---|
| C1_comparator_type | usual_care | p.4 | |
| C2_comparator_description | "psychiatrist-led pharmacotherapy as usual" | p.4 | quote |
| C3_co_intervention | both groups received antidepressants | p.4 | |
| C4_comparator_dose | NA | — | |
| C5_participants_aware_of_comparator | yes | p.4 | open-label |

## O: Outcome (per outcome domain)
| Field | Value | Page | Notes |
|---|---|---|---|
| O1_outcome_domain | depression severity | p.5 | |
| O2_measurement_tool | BDI-II | p.5 | |
| O3_specific_metric | post-intervention value | p.6 | |
| O4_method_of_aggregation | mean & SD | p.6 | |
| O5_timing_of_measurement | week 12 | p.6 | |
| O6_scale_range | 0-63 | — | |
| O7_direction_higher_is_better | no | — | higher = worse |
| O8_cutoff_for_dichotomous | 14 (mild)/20 (moderate) | — | |
| O9_reliability_alpha | 0.90 | p.6 | reported in current sample |
| O10_reliability_omega | NR | — | |
| O11_reliability_icc | NR | — | |
| O12_validity_evidence | "convergent r=.71 with HAM-D" | p.6 | |
| O13_construct_definition | "depressive symptoms over past 2 weeks" | — | |
| O14_n_intervention | 55 | p.6 | |
| O15_mean_intervention | 12.4 | p.6 | |
| O16_sd_intervention | 6.2 | p.6 | |
| O17_n_comparator | 55 | p.6 | |
| O18_mean_comparator | 18.1 | p.6 | |
| O19_sd_comparator | 7.0 | p.6 | |
| O20_events_intervention | NA | — | |
| O21_events_comparator | NA | — | |
| O22_t_or_F_value | t=4.51 | p.6 | |
| O23_df | 108 | p.6 | |
| O24_p_value | <0.001 | p.6 | |
| O25_effect_size_reported | Cohen's d | p.6 | |
| O26_effect_size_value | 0.86 | p.6 | |
| O27_effect_size_ci_low | 0.45 | p.6 | |
| O28_effect_size_ci_high | 1.27 | p.6 | |

## M: Methods
| Field | Value | Page | Notes |
|---|---|---|---|
| M1_study_design | RCT | p.3 | |
| M2_randomization_method | "computer-generated random sequence" | p.3 | quote |
| M3_allocation_concealment | adequate | p.3 | sealed envelope |
| M4_blinding_participants | no | p.4 | open-label |
| M5_blinding_personnel | no | p.4 | |
| M6_blinding_outcome_assessors | yes | p.5 | independent raters |
| M7_analysis_approach | mITT | p.5 | excluded those without post-baseline |
| M8_missing_data_handling | multiple imputation | p.5 | |
| M9_unit_of_analysis | individual | p.5 | |
| M10_statistical_methods | ANCOVA | p.5 | |
| M11_sample_size_justification | "power 0.80 for d=0.5" | p.5 | |
| M12_rob_tool_used_in_primary | NR | — | |
| M13_preregistered | yes | p.X | OSF link |
| M14_study_quality_score_reported | NR | — | |
| M15_data_availability | on_request | p.X | |

## X: Coder
| Field | Value | Notes |
|---|---|---|
| X1_coder_id | Coder_A | |
| X2_coder_role | methodologist | |
| X3_extraction_date | 2026-04-26 | |
| X4_extraction_time_minutes | 45 | |
| X5_training_completed | yes | |
| X6_pilot_agreement_rate | 0.92 | |
| X7_difficulty_flags | "I12 tailoring vague" | |
| X8_notes | "fidelity rating procedures unclear" | |
```

### 8.2 一致性记录表

```markdown
# Inter-Coder Reliability Report

## Per-Field Agreement

| Field | Coder A | Coder B | Match? | κ / ICC | Resolved By |
|---|---|---|---|---|---|
| R3_year | 2024 | 2024 | yes | — | NA |
| P1_n_randomized | 120 | 122 | no | — | discussion → 120 (correct, p.3 Table 1) |
| P3_age_mean | 35.2 | 35.2 | yes | — | NA |
| O15_mean_intervention | 12.4 | 12.4 | yes | — | NA |
| M3_allocation_concealment | adequate | unclear | no | κ=0.65 | arbitration → adequate |
| ... | ... | ... | ... | ... | ... |

## Overall

- Total fields: 80
- Match: 76 (95.0% agreement)
- Discrepancies: 4
  - 3 resolved by discussion
  - 1 resolved by arbitration
- Cohen's κ overall (nominal fields): 0.91
- ICC overall (continuous fields): 0.97

## Notes

- Pilot agreement (5 studies, training): 0.85
- High-inference fields (M2, M3, I14) had lower agreement (κ=0.65-0.78)
  → Re-trained on these before formal extraction
- Author contact: contacted Smith re. missing baseline SD; replied within 2 weeks
```

### 8.3 缺失数据处理矩阵

```markdown
# Missing Data Handling

| Study | Field | Missing Type | Strategy | Source/Method | Sensitivity Analysis? |
|---|---|---|---|---|---|
| S003 | O16_sd_intervention | not reported | reverse-calculate from t and N | Wilson Calculator | yes (compare borrowed SD vs reverse) |
| S005 | I9_dose_amount | not in main paper | contact author | email 2026-04-15; reply 2026-04-22 | NA (data obtained) |
| S008 | P12_race_ethnicity | not reported | leave blank | — | NA |
| S012 | O15-O19 (only F-value reported) | partial reporting | use generic inverse variance + reverse-calc | F → d via Cohen's formula | yes |
| S015 | O9_reliability_alpha | not reported | impute from O9 of S014 (same scale, similar sample) | borrowed α=0.88 | yes (compare with α=0.80) |
| S018 | M3_allocation_concealment | unclear in text | mark as 'unclear' (RoB 2 default) | — | NA |
| S023 | all post-test data | report only baselines | exclude from MA, narrative only | — | yes (sensitivity exclude) |
```

---

## 9. 心理学量表元分析特殊字段

> **来源**：EXPERT_E §3 心理学元分析 8 议题 + JARS-Quant 2.4/6.2/6.4 + APA MARS

### 9.1 心理测量学属性强制字段

适用于**任何使用心理学量表的综述**（不限于元分析）。在 §2.5 O 类基础上加严：

| ID | 字段 | 类型 | 必备性 | 说明 |
|---|---|---|---|---|
| O9 | reliability_alpha | float | **强制**（JARS-Quant 2.4） | Cronbach's α，**当前样本**报告（不是手册值） |
| O10 | reliability_omega | float | 推荐 | McDonald's ω（更稳健） |
| O11 | reliability_icc | float | **强制**（重测/评分者间） | ICC(2,1) / ICC(2,k) |
| O12 | validity_evidence_convergent | text | **强制**（JARS-Quant 2.3） | 与已知量表的相关性证据 |
| O13 | validity_evidence_discriminant | text | 推荐 | 区分效度证据 |
| O14 | construct_definition | text | **强制**（JARS-Quant 2.3） | 操作性定义（高推断字段，必双盲） |
| O15 | factor_structure | text | 推荐 | 单因素 / 多因素 / 高阶 |
| O16 | sample_psychometrics_reported | enum | 必备 | yes / no / unclear（是否在当前样本验证而非引用手册） |

### 9.2 Hunter-Schmidt 校正字段

适用于做 **psychometric meta-analysis**（如用 R 包 `psychmeta`）：

| ID | 字段 | 来源 |
|---|---|---|
| HS1_rxx | 自变量信度（用于校正测量误差） | EXPERT_E §3.2; Schmidt & Hunter 2015 |
| HS2_ryy | 因变量信度 | 同上 |
| HS3_range_restriction_type | enum: case_II_direct / case_IV_indirect / case_V / none | Hunter, Schmidt & Le 2006 |
| HS4_ux_or_uy | range restriction ratio（受限/无限制 SD 比） | 同上 |
| HS5_dichotomization_indicator | yes/no（是否做了二分化） | Schmidt & Hunter 2015 |
| HS6_construct_validity_completeness | rxy（构念效度系数） | EXPERT_E §3.2 |

### 9.3 Reliability Generalization（信度概化）字段

适用于**信度概化综述**（综述对象是"量表的信度"本身）：

| ID | 字段 | 来源 |
|---|---|---|
| RG1_reliability_coefficient_type | α / ω / ICC / test-retest / split-half | EXPERT_E §3.3 |
| RG2_reliability_value | 数值 | Vacha-Haase 1998 |
| RG3_sample_size_for_reliability | N | 同上 |
| RG4_sample_age_mean | 平均年龄 | 同上 |
| RG5_sample_heterogeneity | SD / range | 同上 |
| RG6_administration_condition | online / paper / interview / proctored | 同上 |
| RG7_language_of_administration | language | 同上 |
| RG8_scale_version | 版本号 / 修订年份 | 同上 |

报告标准：**REGEMA Guidelines**（Vacha-Haase 1998 + Sánchez-Meca et al. 2024）。

### 9.4 RVE / 三层元分析依赖结构字段

适用于**多重效应量综述**（一项研究多个 outcome / 多个时间点 / 多个对照）：

| ID | 字段 | 类型 | 来源 |
|---|---|---|---|
| DEP1_n_effects_per_study | integer | EXPERT_E §3.1 |
| DEP2_dependence_type | enum: multiple_outcomes / multiple_timepoints / multiple_comparisons / multiple_subgroups | 同上 |
| DEP3_outcome_correlation_assumed | float | 同上（如 working CORR=0.6 的 RVE） |
| DEP4_nesting_structure | string | 三层元分析的 ~1 \| study/effect_id |
| DEP5_dependence_handling | enum: RVE / three-level / multivariate / averaging / shifting_unit | EXPERT_E §3.1 + Cooper 5e Ch.4 line 2017-2055 |

### 9.5 JARS-Quant 加严：5 个心理学独有字段

基于 EXPERT_E §2.2.1 的 9 个 JARS 加严维度，提取阶段最相关的 5 个：

| 字段 | JARS 要求 | 提取方式 |
|---|---|---|
| **HYPOTHESIS_TYPE** | primary / secondary / exploratory | 从原研究方法部分识别 |
| **POWER_ANALYSIS_REPORTED** | yes / no | 从原研究方法部分识别 |
| **DATA_DIAGNOSTICS** | normality / outliers / transformations 是否报告 | 从原研究结果部分识别 |
| **CODE_AVAILABILITY** | 软件名称版本 + 代码位置 | 从原研究 acknowledgments / supplements |
| **BIAS_FREE_LANGUAGE_FLAG** | 用词是否符合 APA 7 Ch5 | 编码者高推断标注 |

### 9.6 中文量表本土化字段（EXPERT_E §6）

适用于**中文心理学综述**：

| 字段 | 说明 |
|---|---|
| CN1_translation_back_translation | 是否做翻译-回译 |
| CN2_cultural_adaptation | 是否做文化适应 |
| CN3_chinese_population_validation | 中文样本验证证据 |
| CN4_chinese_norms_available | 是否有中文常模 |

---

## 10. 与其他 SSOT 的对接

### 10.1 上游依赖

| 上游 SSOT | 依赖关系 |
|---|---|
| SSOT-LIFECYCLE-12-PHASES §3 | 决定本综述属哪种类型 → 用 §3 矩阵选字段 |
| SSOT-PICO-FRAMEWORKS | P/I/C/O 字段名直接映射 PICO 元素 |

### 10.2 下游消费

| 下游 SSOT / Skill | 消费方式 |
|---|---|
| SSOT-EFFECT-SIZE-DECISION | 用 §2.5 的 O14-O28 字段决策效应量公式 |
| SSOT-ROB-TOOL-MAPPING | 用 §2.6 的 M1（study_design）选 RoB 工具 |
| SSOT-SYNTHESIS-METHODS | 用 §9.4 的 DEP1-DEP5 决策综合方法 |
| SSOT-PSYCHOLOGY-SUPPLEMENTS | 用 §9 全部字段（心理学独有） |
| SSOT-CHINESE-CONTEXT | 用 §9.6 的 CN1-CN4 中文字段 |
| systematic-review Skill | L7 阶段直接引用本 SSOT |
| meta-analysis Skill | 重点引用 §2.5 + §9 |
| literature-set-review Skill | 简化版本（部分必备字段） |

### 10.3 横向引用

| 同层 SSOT | 关系 |
|---|---|
| SSOT-PRISMA-S-TEMPLATE | 检索阶段产物 → 提供本 SSOT 的输入（已纳入研究列表） |
| SSOT-PRISMA-FLOW-DIAGRAM | 提取阶段的 N 字段对接 PRISMA 流程图 |

---

## 11. 版本与维护

### 11.1 当前版本

- **版本**：1.0.0
- **最后更新**：2026-04-26
- **作者**：W1B-5 SubAgent
- **状态**：Decisional（用户确认后生效）

### 11.2 变更日志

| 版本 | 日期 | 变更 |
|---|---|---|
| 1.0.0 | 2026-04-26 | 初版；基于 Cooper 5e Ch.4 + Cochrane v6.5 Ch.5 + EXPERT_E |

### 11.3 后续维护触发器

- TIDieR 升级（如 TIDieR-PHP 等扩展）→ 更新 §2.3
- Cohen's κ 阈值学界共识变化 → 更新 §5.2
- JARS-Quant 修订（APA 定期）→ 更新 §9.5
- REGEMA Guidelines 修订 → 更新 §9.3
- 新心理测量元分析方法（如 RoBMA 扩展）→ 增 §9.X

### 11.4 自检清单（编码者使用前）

- [ ] 我是否选用了与本综述类型匹配的字段子集（见 §3 矩阵）？
- [ ] 我的编码表是否每个字段都有 `_page` 与 `_value`（含 `?`/`NA`/`NR`/`OTHER`）选项？
- [ ] 我是否做了 piloting（5-10 篇）并达到 ≥80% 一致后才正式编码？
- [ ] 我是否安排了 ≥2 名独立编码者？
- [ ] 高推断字段（如 fidelity、quality）是否双盲？
- [ ] 我是否预先在协议中声明了分歧解决流程（仲裁者+标准）？
- [ ] 我是否计算了每字段的 κ/ICC 与 agreement rate？
- [ ] 我是否记录了 'as extracted' + 'consensus' 两份数据？
- [ ] 心理学综述：我是否包含了 §9 的强制字段（O9-O16）？
- [ ] 我是否处理了缺失数据并做了敏感性分析？

---

## §12 应用与回归导航

| 调用 Skill | 调用阶段 | 应集成的章节 | 读完应回到 |
|---|---|---|---|
| systematic-review | L7 | §2 六大类 + §4 双人流程 + §5 一致性 | SKILL.md §4 L7 派发双盲 Extractor |
| meta-analysis | L9.1 | §9 心理学专属 + L9.1 §8.2 输入契约映射（锁2 §2.2） | SKILL.md §4.2 L9.1 effect-size 提取 |
| literature-set-review | L7 | §2 六大类 + §3 矩阵（已有文献集） | SKILL.md §4 L7 提取 |
| field-overview-review | L7 | §2 + §3 简化版 | SKILL.md §4 L7 简化提取 |
| field-evolution-review | L7 | §2 + 时间维度 + 范式归类 | SKILL.md §4 L7 + 5 维度交叉 |
| SSOT-EFFECT-SIZE-DECISION | §1 | O 类字段对接 | EFFECT-SIZE §3 SE 反算 |
| SSOT-PSYCHOLOGY-SUPPLEMENTS | §2 | 心理学量表 outcome | PSYCHOLOGY §2 8 议题 |

---

## 文档结束。所有引用本 SSOT 的 Skill 必须严格按 §3 矩阵选字段，不可跳过 §4 双人流程，不可省略 §5 一致性报告。
