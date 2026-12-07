---
ssot_id: SSOT-PICO-FRAMEWORKS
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
  - skill: field-overview-review
    stage: L2
    action: 选择 14 PICO 框架之一 / 派 PICO Constructor SubAgent
  - skill: field-evolution-review
    stage: L2
    action: 选择 PICO 框架（含时间维度）/ 5 维度检索基础
  - skill: literature-set-review
    stage: L2
    action: 反推 PICO（路径 A） / 框架选择
  - skill: systematic-review
    stage: L2
    action: 选择 PICO 框架 / 派 PICO Constructor SubAgent
  - skill: meta-analysis
    stage: L2
    action: 选择 PICO 框架 + 量化 outcome 字段
  - skill: theoretical-review
    stage: L1
    action: 候选理论列表反推 PICO（理论综述弱用）
  - ssot: SSOT-SEARCH-STRATEGY
    section: §1
    purpose: PICO 关键词转布尔检索式
  - ssot: SSOT-EXTRACTION-FIELDS
    section: §2
    purpose: PICO 字段对应的 P/I/C/O 类提取字段
  - ssot: SSOT-ROB-TOOL-MAPPING
    section: §1
    purpose: PICO 中的研究设计字段 → RoB 工具选择
  - ssot: SSOT-PSYCHOLOGY-SUPPLEMENTS
    section: §1
    purpose: 心理学量表 outcome 字段
  - ssot: SSOT-CHINESE-CONTEXT
    section: §3
    purpose: 中文 PICO 关键词扩展

purpose: PICO 系列 14 框架 + Cochrane 三层 PICO + 同义词扩展方法。L2 阶段研究问题构造的金标准。
boundary: |
  本 SSOT 覆盖**研究问题构造**（PICO 框架选择 + 同义词扩展）；不覆盖检索执行（见 SSOT-SEARCH-STRATEGY）、字段提取（见 SSOT-EXTRACTION-FIELDS）。
  L2 阶段产物是 PICO 字段表 + 同义词扩展清单；下游 L4 检索执行依赖此产物。
---

# SSOT-PICO-FRAMEWORKS：研究问题构造框架（PICO 系列 14 框架 + Cochrane 三层 PICO + 同义词扩展）

> **使用判定**：此 SSOT 在以下任一条件成立时由综述 Skill 主动加载：
> (1) 主 Agent 在 L2 阶段需要选择 14 PICO 框架之一（PICO/PCC/PECO/SPIDER/CIMO 等）
> (2) 派发 PICO Constructor SubAgent 前作为必读
> (3) 反推 PICO（LS 路径 A / TR 候选理论列表）时框架选择
> 不在以上任一条件时，本 SSOT 不应被加载。

> **何时该读 / 读完回到哪**：
> - **何时该读**：主 Agent 在 L2 阶段读；任何阶段中发现 PICO 字段不全应回读
> - **读完回到哪**：回到本 Skill SKILL.md §3 派发 PICO Constructor SubAgent → 落盘 `decisions/02_research_question.md`

## 目录

- 章节 0：本文件用途与读法
- 章节 1：PICO 系列 14 框架总览（适用矩阵）
- 章节 2：14 框架逐一展开（定义/字段/适用类型/示例/同义词）
  - 2.1 PICO（基础框架）
  - 2.2 PICOS（+ Study design）
  - 2.3 PICOT / PICOTT（+ Time / + Type）
  - 2.4 PICOC（+ Context）
  - 2.5 PICOTS（+ Time + Setting）
  - 2.6 PECO（Exposure 替换 Intervention）
  - 2.7 PEO（Population-Exposure-Outcome 三字段）
  - 2.8 PICo（质性研究小写 o）
  - 2.9 SPIDER（质性 + 混合方法）
  - 2.10 SPICE（服务/政策评估）
  - 2.11 CHIP（实践相关综述）
  - 2.12 ECLIPSE（卫生政策与管理）
  - 2.13 CoCoPop（患病率/流行率）
  - 2.14 BeHEMoTh（理论与模型综述）
- 章节 3：Cochrane 三层 PICO（W0B2 关键发现，独立成章）
  - 3.1 Review PICO
  - 3.2 PICO for each synthesis
  - 3.3 PICO of the included studies
  - 3.4 三层间偏离的报告规则
- 章节 4：框架选择决策树（操作化）
- 章节 5：FINER 准则——研究问题合格性五项过滤器
- 章节 6：同义词组扩展方法（6 步操作）
- 章节 7：心理学场景三个真实研究问题展开示例
- 章节 8：与 SSOT-REVIEW-TYPES 的对接
- 章节 9：与下游 SSOT 的对接
- 章节 10：教材引用与版本维护

---

## 章节 0：本文件用途与读法

本文件是 Layer 1.B 功能层 SSOT，定义 14 个 PICO 系列研究问题构造框架的标准内涵、字段语义、适用综述类型、同义词扩展方法，并独立专章规定 Cochrane 的三层 PICO 决策架构（这是 Cochrane v6.5 Ch.2 §2.3 独有的、与所有其他综述方法学的关键差异）。

**何时引用本文件**：

- L2 阶段（PICO 构造，参见 SSOT-LIFECYCLE-12-PHASES.md §L2）：用户提出综述需求后，需要把模糊的研究问题转译为可操作的结构化框架（→ 用章节 4 决策树定位框架，章节 2 展开字段，章节 6 扩展同义词）
- L3 阶段（预注册）：撰写 PROSPERO / OSF protocol 时，需要明示选择哪种框架与具体字段值（→ 用章节 2 + 章节 5）
- L4 阶段（检索策略）：从 PICO 字段映射到布尔检索式（→ 同义词扩展见章节 6；具体检索式构造见 SSOT-SEARCH-STRATEGY.md）
- 系统综述/Cochrane 综述（→ 必读章节 3 三层 PICO；这是 Cochrane 协议的硬性要求）

**Decisional 地位**：本文件与同 Layer 1.B 其他 SSOT 同级时仍为权威；其他文件提到"PICO 框架定义"或"三层 PICO"时，以本文件为准。冲突时按 PHASE_4_CONSIDERATIONS.md §B3 的文档权威性排序自动仲裁。

**读法建议**：

- 第一次接触：读章节 1（总览）+ 章节 4（决策树）+ 章节 2 中你需要的那 1-2 个框架
- 系统综述/Cochrane 路径：补读章节 3（三层 PICO）+ 章节 5（FINER）
- 心理学场景：补读章节 7（三个真实示例展开）
- 中文综述：参见 SSOT-CHINESE-CONTEXT.md（PFun 影响因素综述变体）

---

## 章节 1：PICO 系列 14 框架总览（适用矩阵）

| # | 框架 | 全称 | 最适用研究类型 | 提出人/来源 |
|---|------|------|---------------|-------------|
| 1 | **PICO** | Population, Intervention, Comparison, Outcome | 量化干预研究、临床疗效综述、RCT 元分析 | Richardson et al., 1995 (*ACP Journal Club*) |
| 2 | **PICOS** | + Study design | 当需要按研究设计筛选时（如仅纳入 RCT） | Cochrane Handbook v6.5 Ch.3 推荐 |
| 3 | **PICOT / PICOTT** | + Time / + Type of question and study | 需指定随访期或问题类型时 | NIH/AHRQ |
| 4 | **PICOC** | + Context | 社会干预、教育干预、需考虑实施情境时 | Petticrew & Roberts 2006 |
| 5 | **PICOTS** | + Time + Setting | 卫生技术评估（HTA） | AHRQ EPC Methods Guide |
| 6 | **PECO** | Population, **Exposure**, Comparison, Outcome | 流行病学暴露研究（环境、行为暴露与健康关联） | Morgan et al., 2018 (*Environ Int*) |
| 7 | **PEO** | Population, **Exposure**, Outcome | 流行病学；定性 + 量化混合；不需要明确比较组 | Khan et al., 2003 (*JRSM*) |
| 8 | **PICo** | Population, **Phenomenon of Interest**, Co-text | 质性研究（区分大写 PICO） | JBI Manual 2024 |
| 9 | **SPIDER** | Sample, **Phenomenon of Interest**, Design, Evaluation, Research type | 质性 + 混合方法研究综述 | Cooke, Smith, Booth, 2012 (*Qual Health Res*) |
| 10 | **SPICE** | Setting, Perspective, Intervention, Comparison, Evaluation | 服务/政策评估、图书馆与信息学综述 | Booth 2006 (*Library Hi Tech*) |
| 11 | **CHIP** | Context, How, Issues, Population | 实践相关、循证实践综述 | Shaw 2010 (*Health Info Libr J*) |
| 12 | **ECLIPSE** | Expectation, Client group, Location, Impact, Professionals, Service | 卫生政策、管理类问题 | Wildridge & Bell 2002 |
| 13 | **CoCoPop** | Condition, Context, Population | 患病率/流行率综述 | JBI Manual 2024 |
| 14 | **BeHEMoTh** | Behaviour of interest, Health context, Exclusions, Models or Theories | 理论与模型综述 | Booth & Carroll 2015 |

**中文心理学补充框架**（参见 SSOT-CHINESE-CONTEXT.md）：
- **PFun**：Population, Factor, Outcome —— 影响因素综述（中文心理学常见）

**注**：Cochrane 在诊断准确性综述中另用 **PIRT**（Population, Index test, Reference, Target condition），见 Cochrane DTA Handbook；本表不列入主框架，但下游 systematic-review Skill 在 DTA 子场景需引用。

---

## 章节 2：14 框架逐一展开

> **格式约定**：每个框架含①定义、②字段语义表、③适用综述类型与 Skill 路由、④真实研究问题示例（含 PICO 字段填充 + 一句话研究问题）、⑤同义词组扩展提示。
> **引用统一**：(Cooper 5e Ch.X line YYYY)、(Cochrane v6.5 Ch.X §Y.Y)、(EXPERT_D §1.1) 等格式。

---

### 2.1 PICO（基础框架）

**定义**：循证医学研究问题构造的基线框架。Richardson et al. (1995) 在 *ACP Journal Club* 提出，用于把模糊的临床问题转译为可检索的结构化问题。Cochrane v6.5 Ch.2 §2.3 把 PICO 列为干预综述的默认框架。

**字段语义**：

| 字段 | 含义 | 心理学示例 | 操作要点 |
|------|------|------------|----------|
| **P**opulation | 研究对象（人群、患者、受试者） | "青少年抑郁障碍患者（13-17 岁）" | Cochrane v6.5 Ch.3 §3.2.1 "三步定义法"：诊断标准→人口学→排除条件 |
| **I**ntervention | 干预/治疗/测量 | "认知行为疗法（CBT）" | 6 步分组流程见 Cochrane v6.5 Ch.3 §3.2.2 Table 3.2.b |
| **C**omparison | 对照组 | "等待对照 / 常规治疗 / 安慰剂" | Cochrane v6.5 Ch.3 §3.2.3 三类比较：active vs passive / active vs active / dose-response |
| **O**utcome | 结局指标 | "抑郁症状（Beck Depression Inventory 总分）" | Cochrane v6.5 Ch.3 §3.2.4 区分 critical vs important vs limited importance；GRADE 时关键结局必含 ≥1 benefit + ≥1 harm |

**适用综述类型**：系统综述（intervention review）、元分析、伞形综述、整合综述（量化部分）。

**推荐 Skill**：`systematic-review`、`meta-analysis`、`literature-set-review`（量化路径）。

**真实研究问题示例**：

> "在青少年（13-17 岁）抑郁障碍患者中（**P**），认知行为疗法（**I**）相较于等待对照或常规治疗（**C**），是否能在治疗后 12 周减轻抑郁症状（BDI 或 CDI）（**O**）？"

**同义词扩展提示**（具体方法见章节 6）：

- **P**：adolesc\*, teen\*, youth, "young people"; **MeSH**: "Adolescent"[MeSH]; **APA**: "Adolescence"/exp
- **I**: "cognitive behavio?r* therapy", CBT, "cognitive therapy"; **MeSH**: "Cognitive Behavioral Therapy"[MeSH]; **APA**: "Cognitive Behavior Therapy"/exp
- **C**: "wait\*list\*", TAU, placebo, "usual care"
- **O**: depress\*, MDD, "depressive symptom\*"; **MeSH**: "Depression"[MeSH] OR "Depressive Disorder"[MeSH]

**教材引用**：(Cooper 5e Ch.2 line 879-1134); (Cochrane v6.5 Ch.2 §2.3, Ch.3 §3.2); (EXPERT_D §1.1)

---

### 2.2 PICOS（+ Study design）

**定义**：在 PICO 基础上增加 **S**tudy design 字段，用于明示要纳入的研究设计类型（如仅 RCT、仅 cohort、仅 quasi-experimental）。Cochrane v6.5 Ch.3 §3.3 把 study design eligibility 列为强制定义项。

**字段语义**：

| 字段 | 含义 | 操作要点 |
|------|------|----------|
| P, I, C, O | 同 PICO | — |
| **S**tudy design | 研究设计纳入边界 | RCT / cluster RCT / cross-over / quasi-experimental / NRSI（non-randomized studies of interventions）/ cohort / case-control 等 |

**适用综述类型**：所有需要明示设计纳入边界的系统综述。Cochrane 的硬性要求是协议必须显式声明 study design eligibility（v6.5 Ch.3 §3.3）。

**推荐 Skill**：`systematic-review`（特别在 protocol 阶段）、`meta-analysis`。

**真实研究问题示例**（教育心理学）：

> "在大学生（**P**）中，正念干预（**I**）相较于无干预或主动对照（**C**），是否在干预后立即和 1 个月随访时降低焦虑水平（State-Trait Anxiety Inventory）（**O**），仅纳入随机对照试验（**S** = RCT，含 cluster RCT 与 cross-over RCT，排除 quasi-experimental 与单组前后测）？"

**同义词扩展提示**：

- **S**: "randomi?ed controlled trial", RCT, "cluster randomi?ed", "cross-over"; **MeSH**: "Randomized Controlled Trial"[Publication Type]; **APA**: methodology=clinical trial 或 me=clinical trial

**教材引用**：(Cochrane v6.5 Ch.3 §3.3); (EXPERT_D §1.1 Table 14 Frameworks)

---

### 2.3 PICOT / PICOTT（+ Time / + Type of question and study）

**定义**：PICOT 在 PICO 上增加 **T**ime 字段（指定时间窗口、随访期或时间点）；PICOTT 进一步增加 **T**ype of question and study（问题类型 + 研究类型）。NIH/AHRQ 推广，用于需要明示时间敏感性的临床问题。

**字段语义**：

| 字段 | 含义 | 操作要点 |
|------|------|----------|
| P, I, C, O | 同 PICO | — |
| **T**ime | 随访期、时间窗或事件时间 | "12 周后"、"6 月内首次发作"、"随访 ≥ 1 年" |
| **T**ype（PICOTT 第二 T） | 问题类型（diagnostic / etiology / therapy / prognosis / prevention）× 研究类型 | 见 Sackett 5e *Evidence-Based Medicine* 问题类型分类 |

**适用综述类型**：临床预后综述、急性期治疗综述、HTA、长期随访综述。

**推荐 Skill**：`systematic-review`、`meta-analysis`、`field-evolution-review`（涉及时间维度时）。

**真实研究问题示例**（健康心理学）：

> "在乳腺癌术后患者（**P**）中，正念减压疗法（MBSR，**I**）相较于常规心理支持（**C**），是否在术后 6 月与 12 月（**T**）显著改善生活质量（FACT-B 总分）（**O**）？"

**同义词扩展提示**：

- **T** 通常不直接进检索式（在筛选阶段过滤），但需把"6 month follow-up", "long-term", "≥ 12 weeks" 写进合格性条件
- 检索式中可用 `("6 month*" OR "12 week*" OR follow-up)` 提升 recall

**教材引用**：(NIH PICOT Resources); (Sackett *Evidence-Based Medicine* 5e); (EXPERT_D §1.1)

---

### 2.4 PICOC（+ Context）

**定义**：在 PICO 上增加 **C**ontext 字段，专为社会干预、教育干预、组织干预等情境敏感场景设计。Petticrew & Roberts (2006) *Systematic Reviews in the Social Sciences* 提出。

**字段语义**：

| 字段 | 含义 | 操作要点 |
|------|------|----------|
| P, I, C, O | 同 PICO | — |
| **C**ontext | 实施情境（地理、文化、组织、社会经济） | 国家/地区、城乡、学校类型、组织规模、文化背景 |

**适用综述类型**：教育心理学综述、组织心理学综述、社区干预综述、跨文化综述。

**推荐 Skill**：`systematic-review`（社会科学路径）、`field-overview-review`（含情境维度的领域综述）。

**真实研究问题示例**（教育心理学）：

> "在初中生（**P**）中，社会情感学习（SEL）课程（**I**）相较于无 SEL 课程（**C**），是否提高学业成绩（GPA 或学业成就标准化测试）（**O**），且效应是否随实施情境（公立 vs 私立学校、城市 vs 乡村、东亚 vs 北美文化背景，**C**ontext）变化？"

**同义词扩展提示**：

- **Context**: school type, urban\*, rural\*, "high-income countr*", "low-income countr*", "East Asia*", culture\*

**教材引用**：(Petticrew & Roberts 2006 *Systematic Reviews in the Social Sciences*); (EXPERT_D §1.1)

---

### 2.5 PICOTS（+ Time + Setting）

**定义**：在 PICO 上同时增加 **T**ime 与 **S**etting，是 AHRQ EPC（Effective Health Care Program）方法指南推荐的框架，专门用于卫生技术评估（HTA）。

**字段语义**：

| 字段 | 含义 | 操作要点 |
|------|------|----------|
| P, I, C, O | 同 PICO | — |
| **T**ime | 治疗时长、随访期 | 见 §2.3 |
| **S**etting | 实施环境（医院 / 门诊 / 社区 / 家庭） | inpatient / outpatient / primary care / community / home-based |

**适用综述类型**：HTA 综述、医保决策综述、复杂医疗服务综述。

**推荐 Skill**：`systematic-review`（HTA 路径）。

**真实研究问题示例**（临床心理学/HTA）：

> "在重度抑郁障碍成人患者（**P**）中，远程认知行为治疗（teletherapy CBT，**I**）相较于面对面 CBT（**C**），在 8-12 周治疗（**T**）的初级保健与社区精神卫生中心（**S**etting）中，是否在 HAM-D 减分上达到非劣效阈值（**O**）？"

**教材引用**：(AHRQ EPC Methods Guide); (EXPERT_D §1.1)

---

### 2.6 PECO（Exposure 替换 Intervention）

**定义**：把 PICO 的 **I**ntervention 替换为 **E**xposure，专为流行病学暴露研究综述设计——不是研究者主动施加干预，而是观察自然或社会暴露因素与健康结局的关联。Morgan et al. (2018) 在 *Environment International* 推广。Cochrane v6.5 Ch.24 在 NRSI 综述中允许 PECO。

**字段语义**：

| 字段 | 含义 | 操作要点 |
|------|------|----------|
| **P**opulation | 同 PICO | 通常是普通人群、特定职业群、特定地区居民 |
| **E**xposure | 暴露因素（环境、行为、社会因素） | 空气污染浓度、童年虐待经历、屏幕使用时间、工作压力 |
| **C**omparison | 对照（低暴露 / 无暴露 / 不同暴露强度） | dichotomous 或 continuous 分组 |
| **O**utcome | 同 PICO | 健康/心理/社会结局 |

**适用综述类型**：流行病学综述、环境心理学综述、童年逆境心理影响综述。

**推荐 Skill**：`systematic-review`（流行病学路径）、`meta-analysis`（关联效应汇总）。

**真实研究问题示例**（发展心理学）：

> "在普通成人（**P**）中，童年期不良经历（ACEs ≥ 4）（**E**xposure）相较于 ACEs = 0（**C**omparison），是否与成年期重度抑郁终生患病率显著升高（**O**utcome）相关联？"

**同义词扩展提示**：

- **E**: "adverse childhood experience\*", ACE\*, "childhood maltreatment", "childhood trauma\*", "early life stress"
- 流行病学综述特别需要注意：暴露的连续 vs 分类编码方式（参见 SSOT-EFFECT-SIZE-DECISION.md）

**教材引用**：(Morgan et al. 2018 *Environ Int* 121:1027-1031); (Cochrane v6.5 Ch.24 NRSI); (EXPERT_D §1.1)

---

### 2.7 PEO（Population-Exposure-Outcome 三字段）

**定义**：PECO 的精简版——省略明确的 Comparison 字段。Khan et al. (2003) 在 *J R Soc Med* 提出，适用于不强调比较组、或比较组隐含在暴露梯度中的流行病学/质性混合综述。

**字段语义**：

| 字段 | 含义 | 操作要点 |
|------|------|----------|
| **P**opulation | 同 PICO | — |
| **E**xposure | 同 PECO | 比较组隐含（连续暴露梯度本身即是比较） |
| **O**utcome | 同 PICO | — |

**适用综述类型**：流行病学描述综述、质性 + 量化混合综述（无明确干预/对照）、社会因素与健康关联综述。

**推荐 Skill**：`systematic-review`、`field-overview-review`（社会健康综述）、`literature-set-review`。

**真实研究问题示例**（社会心理学/公共卫生）：

> "在大学生群体（**P**）中，每日社交媒体使用时间（**E**xposure，连续变量，单位：小时）与心理健康指标（抑郁、焦虑、孤独感，**O**utcome）的关联强度与方向？"

**教材引用**：(Khan et al. 2003 *J R Soc Med* 96:118-121); (EXPERT_D §1.1)

---

### 2.8 PICo（质性研究小写 o）

**定义**：JBI Manual 2024 提出，专为质性证据综合（qualitative evidence synthesis, QES）设计。注意 **小写 o**（区别于大写 PICO 的 Outcome）。Cochrane v6.5 Ch.21 把 PICo 列为 QES 的标准框架之一。

**字段语义**：

| 字段 | 含义 | 操作要点 |
|------|------|----------|
| **P**opulation | 研究对象 | 同 PICO，但常聚焦体验/视角持有者 |
| **I**nterest（Phenomenon of Interest） | 研究关注的现象/过程/经验 | "patient experience of X", "perception of Y", "meaning-making of Z" |
| **Co**ntext / **Co**-text | 情境/语境 | 临床场景、文化背景、组织环境 |

**适用综述类型**：质性证据综合（QES）、Meta-ethnography、Meta-synthesis、Thematic synthesis（Thomas-Harden 2008）。

**推荐 Skill**：`systematic-review`（QES 路径）、`literature-set-review`（质性整合）。

**真实研究问题示例**（健康心理学/QES）：

> "在乳腺癌幸存者（**P**）的视角下（**I**nterest），心理调适与意义重建过程（**Co**ntext：从诊断到治疗结束至幸存期 5 年内）的核心主题是什么？"

**同义词扩展提示**：

- 质性研究检索常用过滤器：`(qualitative OR ethnograph* OR phenomenolog* OR "grounded theory" OR "thematic analy*" OR interview\* OR "focus group*")`
- 主题词：MeSH "Qualitative Research"; APA me=qualitative study

**教材引用**：(JBI Manual 2024 Ch.2); (Cochrane v6.5 Ch.21 QES); (Thomas & Harden 2008 *BMC Med Res Methodol* 8:45); (EXPERT_D §1.1)

---

### 2.9 SPIDER（质性 + 混合方法）

**定义**：Cooke, Smith, Booth (2012) 在 *Qualitative Health Research* 提出，专为质性 + 混合方法综述设计。比 PICo 更明确区分研究设计与评价方式。

**字段语义**：

| 字段 | 含义 | 操作要点 |
|------|------|----------|
| **S**ample | 样本（不是 Population，因为质性研究通常不是 representative sampling） | 体验持有者、关键信息提供者 |
| **P**henomenon of **I**nterest | 关注的现象 | 同 PICo §2.8 |
| **D**esign | 研究设计 | 现象学 / 民族志 / 扎根理论 / 案例研究 / 行动研究 / 访谈 / 焦点小组 |
| **E**valuation | 评价方式（结局） | 主题、概念、构念、解释模型 |
| **R**esearch type | 研究类型 | qualitative / mixed methods / 量化（部分扩展） |

**适用综述类型**：质性证据综合、混合方法综述、护理学/教育学/社会工作综述。

**推荐 Skill**：`systematic-review`（QES + 混合方法路径）、`literature-set-review`。

**真实研究问题示例**（护理心理学）：

> "在慢性疼痛患者（**S**ample）中，自我管理体验（**P**I）的核心主题——通过现象学访谈或民族志田野研究（**D**esign）发现的、由参与者本人语言描述的（**E**valuation）——质性或混合方法研究（**R**esearch type）中如何呈现？"

**同义词扩展提示**：

- **D**: "phenomenolog\*", "ethnograph\*", "grounded theory", "case stud\*", "action research", "narrative inquiry"
- **R**: qualitative, "mixed method\*", "multi-method"

**教材引用**：(Cooke, Smith, Booth 2012 *Qual Health Res* 22(10):1435-1443); (EXPERT_D §1.1)

---

### 2.10 SPICE（服务/政策评估）

**定义**：Booth (2006) 在 *Library Hi Tech* 提出，专为服务、政策、图书馆与信息学综述设计。把 PICO 的"干预-效应"模型替换为"环境-视角-评价"模型。

**字段语义**：

| 字段 | 含义 | 操作要点 |
|------|------|----------|
| **S**etting | 评估发生的环境/场所 | 学校、医院、社区、特定国家/地区 |
| **P**erspective | 谁的视角 | 用户、提供者、决策者、家属 |
| **I**ntervention | 服务/政策/项目 | 与 PICO 的 I 不同：通常是结构化的服务而非药物/治疗 |
| **C**omparison | 替代服务或现状 | — |
| **E**valuation | 服务结果如何衡量 | 满意度、可及性、成本、用户体验 |

**适用综述类型**：图书馆与信息学综述、卫生服务研究、教育服务评估、公共政策综述。

**推荐 Skill**：`systematic-review`（服务/政策路径）、`field-overview-review`（含服务设计维度）。

**真实研究问题示例**（教育心理学/服务评估）：

> "在中国大陆三甲医院心理科（**S**etting），从来访者视角（**P**erspective），结构化心理咨询服务（**I**ntervention）相较于普通门诊问诊（**C**omparison），如何被评价（**E**valuation：满意度、感知有用性、回访率）？"

**教材引用**：(Booth 2006 *Library Hi Tech* 24(3):355-368); (EXPERT_D §1.1)

---

### 2.11 CHIP（实践相关综述）

**定义**：Shaw (2010) 在 *Health Information & Libraries Journal* 提出，专为循证实践（EBP）相关综述设计。重点在"如何把研究证据落到实践"。

**字段语义**：

| 字段 | 含义 | 操作要点 |
|------|------|----------|
| **C**ontext | 实践情境 | 临床、教育、社区、组织 |
| **H**ow | 实践如何被执行 | 操作流程、工作流程、决策路径 |
| **I**ssues | 实践面对的问题/障碍 | 障碍、挑战、争议点 |
| **P**opulation | 实践对象 | 临床医生、教师、学生、家属 |

**适用综述类型**：循证实践综述、实施科学综述（Implementation Science）、应用心理学实践综述。

**推荐 Skill**：`systematic-review`（实施科学路径）、`literature-set-review`（实践综合）。

**真实研究问题示例**（临床心理学/实施科学）：

> "在中国大陆三甲医院心理科（**C**ontext），CBT 的本土化实施（**H**ow：训练流程、督导机制、文化适应），面对哪些主要障碍（**I**ssues：诊疗时长、医保覆盖、文化耻感）影响临床心理师（**P**opulation）的循证实践采纳？"

**教材引用**：(Shaw 2010 *Health Info Libr J* 27(4):302-309); (EXPERT_D §1.1)

---

### 2.12 ECLIPSE（卫生政策与管理）

**定义**：Wildridge & Bell (2002) 提出，专为卫生政策、管理类问题设计——把"客户期望-客户群-地点-影响-提供方-服务"作为核心维度。

**字段语义**：

| 字段 | 含义 | 操作要点 |
|------|------|----------|
| **E**xpectation | 期望/预期目标 | 政策意图、目标改进 |
| **C**lient group | 客户群体 | 服务接受者 |
| **L**ocation | 地点/服务发生处 | — |
| **I**mpact | 影响（结局） | 政策实施后的可观测改变 |
| **P**rofessionals | 涉及的专业人员 | 临床医生、行政管理者、技术人员 |
| **S**ervice | 服务类型 | — |

**适用综述类型**：卫生政策综述、医院管理综述、组织心理学服务综述。

**推荐 Skill**：`systematic-review`（政策/管理路径）。

**真实研究问题示例**（组织心理学/政策）：

> "在公立中学引入心理健康筛查政策（**S**ervice），预期目标是早期识别抑郁/焦虑学生（**E**xpectation），客户群是 13-17 岁初中至高中学生（**C**lient group），实施地点为城市学校（**L**ocation），由心理健康教师与班主任协同（**P**rofessionals），实施后是否在转介率、休学率、自杀风险事件上产生可观测影响（**I**mpact）？"

**教材引用**：(Wildridge & Bell 2002 *Health Info Libr J* 19(2):113-115); (EXPERT_D §1.1)

---

### 2.13 CoCoPop（患病率/流行率）

**定义**：JBI Manual 2024 提出，专为患病率/流行率综述设计。不涉及干预或暴露效应，只聚焦"某条件在某情境下某人群的发生率"。

**字段语义**：

| 字段 | 含义 | 操作要点 |
|------|------|----------|
| **Co**ndition | 病症/状态 | 抑郁障碍、焦虑障碍、特定行为 |
| **Co**ntext | 情境（地理、时间、特定环境） | 国家、年代、特定子人群（学生、孕妇等） |
| **Pop**ulation | 人群 | 总体人口、特定亚组 |

**适用综述类型**：流行病学患病率综述、特定人群心理健康状况综述。

**推荐 Skill**：`systematic-review`（患病率路径）、`meta-analysis`（汇总单一比例的元分析，方法见 Cochrane v6.5 Ch.10 比例元分析）。

**真实研究问题示例**（精神病流行病学）：

> "在中国大陆大学生群体（**Pop**ulation）中（**Co**ntext：2015-2025 年发表的研究），重度抑郁障碍（DSM-5 标准）的终生与 12 月患病率（**Co**ndition）的汇总估计值与异质性来源是什么？"

**同义词扩展提示**：

- **Condition**: "major depressive disorder", MDD, depression; **MeSH**: "Depressive Disorder, Major"[MeSH]
- 患病率检索常用：prevalence\*, "prevalence rate", incidence\*, "occurrence rate"

**教材引用**：(JBI Manual 2024 Ch.5 Prevalence and Incidence); (EXPERT_D §1.1)

---

### 2.14 BeHEMoTh（理论与模型综述）

**定义**：Booth & Carroll (2015) 在 *Health Information & Libraries Journal* 提出，专为理论与模型综述（theoretical / model-based reviews）设计。这是 `theoretical-review` Skill 在 L2 阶段的核心框架。

**字段语义**：

| 字段 | 含义 | 操作要点 |
|------|------|----------|
| **Be**haviour of interest | 关注的行为/现象 | 健康行为、心理过程、社会行为 |
| **H**ealth context | 健康/心理/社会情境 | — |
| **E**xclusions | 排除条件 | 不纳入的人群、行为、设计 |
| **Mo**dels or **Th**eories | 关注的理论/模型 | TPB、HBM、Self-Determination Theory、SCT 等 |

**适用综述类型**：理论综述、构念比较综述、模型整合综述（如 TPB / HBM 在健康行为预测中的对比）。

**推荐 Skill**：`theoretical-review`（这是该 Skill 的旗舰框架）。

**真实研究问题示例**（健康心理学/理论综述）：

> "在成人健康行为预测中（**Be**haviour of interest：饮食、运动、戒烟、戒酒；**H**ealth context：健康促进与疾病预防；**E**xclusions：临床患者群、儿童青少年），计划行为理论（TPB）与健康信念模型（HBM）（**Mo**dels）的预测效能、理论扩展与互补性如何对比？"

**同义词扩展提示**：

- **Mo/Th**: "theory of planned behavio?r", TPB, "health belief model", HBM, "self-determination theory", SDT, "social cognitive theory", SCT

**教材引用**：(Booth & Carroll 2015 *Health Info Libr J* 32(3):220-235); (EXPERT_D §1.1)

---

## 章节 3：Cochrane 三层 PICO（W0B2 关键发现，独立成章）

> **W0B2 关键提取**：Cochrane v6.5 Ch.2 §2.3 与所有其他综述方法学的核心差异是把 PICO 区分为三个截然不同的阶段，每个阶段有不同的决策、不同的产物、不同的修订规则。这一发现是本 SSOT 的旗舰章节，所有 systematic-review / meta-analysis 路径的 Skill 必须遵守。

### 3.1 三层 PICO 总览

| PICO 层级 | 决策时点 | 用途 | 操作含义 |
|-----------|----------|------|----------|
| **Review PICO** | 协议阶段（综述启动前） | 决定研究纳入/排除的边界 | 将研究分成"合格 vs 不合格"两类 |
| **PICO for each synthesis** | 协议阶段（与 Review PICO 同时） | 决定每个合成回答的具体问题 + 比较组结构 | 将合格研究分配到不同合成组 |
| **PICO of the included studies** | 综述阶段（完成数据提取后） | 实际纳入研究真正调查了什么 | 从已纳入的研究中归纳"实际"的 PICO，与 Review PICO 比对 |

### 3.2 Review PICO（协议阶段，决定纳入/排除边界）

**定义**：综述启动前在 protocol 中预设的 PICO，**只用于回答一个问题**——这篇研究是否合格纳入综述？

**操作要点**：

- 必须在 protocol 中明示，并在 PROSPERO / OSF 注册（参见 SSOT-LIFECYCLE-12-PHASES.md §L3）
- Population / Intervention / Comparison / Study design 的字段定义要 **sufficiently broad**（涵盖证据多样性）但 **sufficiently narrow**（保证合成有意义）（Cochrane v6.5 Ch.3 §3.2）
- Outcome 通常**不进入** eligibility（避免选择性报告偏倚），但有例外：当干预专为某结局设计、或综述聚焦 adverse effects 时（Cochrane v6.5 Ch.3 §3.1）
- broad vs narrow 的决策框架见 Cochrane v6.5 Ch.2 §2.3.1 Table 2.3.a

**典型偏离信号**：
- 协议中 Population 写"成人"，但 Review PICO 实际筛选时把"成人"操作化为"≥ 18 岁"还是"≥ 21 岁"——必须在 protocol 中明确
- Intervention 写"CBT"，但 CBT 的子类型（CBT、CT、ACT、DBT 等）是否全纳入——必须在 protocol 中明确

### 3.3 PICO for each synthesis（协议阶段，决定合成组结构）

**定义**：合格研究纳入后，按什么逻辑分组进入元分析或叙述综合？这一问题有专门的 PICO，与 Review PICO 同时在 protocol 阶段决定。

**操作要点**：

- Cochrane v6.5 Ch.2 §2.3.2 严格区分：
  - **Broad/Narrow scope**：决定 *Review PICO*（哪些研究纳入综述）
  - **Lumping/Splitting**：决定 *Synthesis PICO*（这些纳入的研究如何分组进入合成）
- 同一个综述可以同时有多个 Synthesis PICO（lumped + split）
- Cochrane 不强迫二选一；建议用**多层合成结构**（先 lumped 给整体效应，再 split 给亚组效应）

**真实案例**（Cochrane v6.5 Ch.2 §2.3.2 引 Hetrick et al 2012 抗抑郁药综述）：

- Review PICO（broad）：所有 newer-generation antidepressants for depressive disorders in children/adolescents
- Synthesis Objective (i)：所有药物 lumped 在一起估计整体效应
- Synthesis Objective (ii)：每种化合物分别估计（split）
- Synthesis Objective (iii)：用亚组分析或 meta-regression 探索化合物 × 年龄的交互作用

### 3.4 PICO of the included studies（综述阶段，事后归纳）

**定义**：完成数据提取后，从实际纳入研究中**归纳出来的"真实"PICO**——参与者实际是谁、干预实际怎么实施、对照实际是什么、结局实际怎么测。这一层用于在 Discussion 中讨论 applicability / generalizability。

**操作要点**：

- 综述阶段必须报告（Cochrane v6.5 Ch.2 §2.3 强制）
- 与 Review PICO 比对，识别偏离：
  - Population 偏离：协议写"重度抑郁成人"，实际多数研究是"中度+重度抑郁混合样本"——必须在 Discussion 讨论 applicability 限制
  - Intervention 偏离：协议写"≥ 8 周 CBT"，实际多数研究是"6-12 周混合"——讨论 dose-response 不确定性
  - Comparison 偏离：协议写"等待对照"，实际部分是"低剂量药物对照"——讨论比较组异质性
  - Outcome 偏离：协议写"BDI-II 总分"，实际研究混用 BDI / HAM-D / PHQ-9——讨论结局测量异质性

### 3.5 三层间偏离的报告规则

**Cochrane v6.5 Ch.2 §2.3 强制要求**：

- 协议必须明确**两个**预设 PICO（Review + Synthesis），不只是一个
- 综述阶段必须报告**第三个** PICO（Included studies）
- 三者偏离时，必须在结果章节明确说明（特别是 included PICO 与 review PICO 的偏离）
- 协议修订必须 documented at the beginning of the Methods section + 用敏感性分析评估其影响

**为什么这是 Cochrane 实战金矿**：EXPERT_C / PRISMA 2020 只说"列出纳入排除标准"，但没说同一个综述需要**预先规划两套 PICO** + 事后报告第三套。这是 Cochrane 所有 protocol 的内在结构，其他综述方法学（JBI、PRISMA-ScR）大多只规定 Review PICO 一套。

**与下游 SSOT 的对接**：

- 三层 PICO 的报告对接 SSOT-PRISMA-FLOW-DIAGRAM.md（流程图字段）与 SSOT-REPORTING-STANDARDS.md
- broad vs narrow 决策对接 SSOT-SEARCH-STRATEGY.md（broad 检索 vs narrow 检索）
- lumping vs splitting 决策对接 SSOT-SYNTHESIS-METHODS.md（meta-analysis subgroup vs separate synthesis）

**教材引用**：(Cochrane Handbook v6.5 Ch.2 §2.3, §2.5.2); (Cochrane Handbook v6.5 Ch.3 §3.1, §3.2); (W0B2 §1.1.1)

---

## 章节 4：框架选择决策树（操作化）

```
研究问题主要关注……
├── 干预/治疗效果？ → 量化设计为主
│   ├── 含明确比较组
│   │   ├── 不需要明示研究设计 → PICO（章节 2.1）
│   │   └── 需要明示研究设计 → PICOS（章节 2.2）
│   ├── 关注时间因素 → PICOT / PICOTT（章节 2.3）
│   ├── 社会/教育干预（情境敏感）→ PICOC（章节 2.4）
│   └── HTA 卫生技术评估 → PICOTS（章节 2.5）
│
├── 暴露因素与健康结局关联？ → 流行病学
│   ├── 含比较组 → PECO（章节 2.6）
│   └── 不强调比较 → PEO（章节 2.7）
│
├── 经验/态度/认知/意义？ → 质性
│   ├── 单纯质性 → PICo（章节 2.8）
│   └── 含量化混合 → SPIDER（章节 2.9）
│
├── 服务/政策/管理评估？
│   ├── 服务质量评估（视角驱动）→ SPICE（章节 2.10）
│   ├── 循证实践障碍/促进因素 → CHIP（章节 2.11）
│   └── 卫生政策与组织管理 → ECLIPSE（章节 2.12）
│
├── 患病率/流行率？ → CoCoPop（章节 2.13）
│
├── 理论与模型对比？ → BeHEMoTh（章节 2.14）
│
└── 中文影响因素综述？ → PFun（参见 SSOT-CHINESE-CONTEXT.md）
```

**Cochrane 立场**（v6.5 Ch.2 §2.3）：默认用 PICO；如果有理由偏离，必须在协议中明确论证（不能默默换框架）。

**实操规则**：
1. 如多个框架都看似适用，优先选**字段最少且能覆盖问题的框架**（避免无意义的字段填充）
2. 如某字段无法填充（如 PICO 中的 Comparison），考虑切换到 PEO 或 PICo
3. 跨范式综述（同时含质性与量化）：用 SPIDER；或同时给两套 PICO（PICO + PICo）

---

## 章节 5：FINER 准则——研究问题合格性五项过滤器

**来源**：Cochrane v6.5 Ch.2 §2.1 引入（Cummings et al. 2007）。任何 PICO 框架填充完成后，必须用 FINER 五项过滤器判断研究问题是否合格。

| 字母 | 含义 | Cochrane 操作判定 |
|------|------|------------------|
| **F**easible | 团队能否用现有证据解答？ | 上游 scoping 找出资源是否能管理；避免无答案的"empty review" |
| **I**nteresting | 团队对此有持续投入的动机？ | 综述是大投入；缺乏兴趣 → 难以完成 |
| **N**ovel | 是否填补真实知识空白？ | 强制查 PROSPERO + 已发表综述；避免重复 |
| **E**thical | 问题与处理方式有无偏倚 / 政治 / 公平问题？ | 见 Cochrane v6.5 Ch.2 §2.4.3 equity；研究问题非 value-neutral |
| **R**elevant | 是否对决策者真正相关？ | stakeholder engagement；priority-setting exercises |

**FINER 操作步骤**（在 protocol 阶段执行，参见 SSOT-LIFECYCLE-12-PHASES.md §L2-L3）：

1. 检索 PROSPERO 是否已有同主题协议（→ 判定 Novel）
2. 检索 Cochrane Library / 主要综述期刊是否已有同主题综述（→ 判定 Novel）
3. 在已知背景下论证"为何需要本综述"（→ 强化 Relevant）
4. 与 stakeholder（决策者、患者、临床医生）确认相关性（→ 强化 Relevant）
5. 自检团队资源能否完成（→ 判定 Feasible）
6. 应用 FINER 五项；任一不通过 → 调整范围或放弃

**与下游 SSOT 的对接**：FINER 的"Ethical"维度对接 SSOT-EXPERT-METHODOLOGY-INSIGHTS.md 的 Open Science 时代审查；"Relevant"维度对接 stakeholder engagement（Cochrane v6.5 Ch.2 §2.4.2）。

**教材引用**：(Cummings et al. 2007); (Cochrane Handbook v6.5 Ch.2 §2.1); (W0B2 §1.1.2)

---

## 章节 6：同义词组扩展方法（6 步操作）

**来源**：EXPERT_D §1.3 + Cooper 5e Ch.2 line 946-1078（概念-操作映射）。从 PICO 字段到布尔检索式的工程化转译。

### 6.1 步骤 1：概念分解

把 PICO 每一字段写成一个独立**概念框**，每个概念框只承载一个语义单元。

**操作示例**（PICO："认知行为疗法对青少年抑郁症的效果"）：

```
[P 概念框：青少年]
[I 概念框：认知行为疗法]
[C 概念框：等待对照/常规治疗/安慰剂]
[O 概念框：抑郁症]
```

### 6.2 步骤 2：种子词收集

每个概念框写下 3-5 个最直接的种子词。**种子词是后续扩展的起点**，宁多勿少。

**操作示例**：

| 概念框 | 种子词（3-5 个） |
|--------|------------------|
| 青少年 | adolescent, teenager, youth |
| 认知行为疗法 | cognitive behavioral therapy, CBT, cognitive therapy |
| 等待对照 | waitlist, control, treatment as usual |
| 抑郁症 | depression, depressive disorder, MDD |

### 6.3 步骤 3：四向同义词扩展

对每个种子词系统化地展开四个方向：

| 方向 | 含义 | 示例 |
|------|------|------|
| **同义词 / 近义词** | 表达相同语义但用词不同 | treatment, intervention, therapy, management |
| **缩写 / 全称** | 学术界通用缩写 | CBT ↔ Cognitive Behavio(u)ral Therapy；ASD ↔ Autism Spectrum Disorder；MDD ↔ Major Depressive Disorder |
| **英美拼写差异** | 学界普遍存在的拼写变体 | randomi**z**ed / randomi**s**ed；behavio**r** / behavio**u**r；anaesth / anesth；orthopaed / orthoped |
| **单复数 / 词形** | 词尾变化 | child, children, childhood；用 `child*` 截词覆盖 |
| **历史命名变化** | 诊断分类与术语演化 | Asperger 综合征（DSM-IV）→ ASD（DSM-5）；MDD 早期叫 Major Depression |
| **作者学派术语差异** | 不同学派对同一现象的命名 | Schizophrenia ↔ Psychotic disorder；Mindfulness ↔ MBSR ↔ MBCT |

### 6.4 步骤 4：主题词查找

把每个概念种子词带入数据库专属的控制词表：

| 数据库 | 控制词表 | 操作 |
|--------|----------|------|
| PubMed/MEDLINE | **MeSH** (Medical Subject Headings) | 进入 PubMed → MeSH Database → 输入种子词 → 阅读 Scope Note + Tree Hierarchy + 选 Subheadings |
| APA PsycInfo | **APA Thesaurus** (Thesaurus of Psychological Index Terms) | 进入 PsycInfo → Thesaurus → 输入种子词 → 阅读 Scope Note + Broader/Narrower/Related Terms |
| Embase | **Emtree** | 默认爆炸（区别于 MeSH 在 OVID Medline 默认不爆炸） |
| 中文综述 | CNKI 主题词、《心理学报》关键词 | 参见 SSOT-CHINESE-CONTEXT.md |

记下规范主题词与下位词（爆炸时会自动包含）。

### 6.5 步骤 5：相关文献抽词

在数据库找 3-5 篇相关高被引文献，浏览其：
- 标题（作者用词）
- 摘要（作者表述）
- Author Keywords（作者认为的关键词）
- Indexing Terms（索引员认为的主题词）

**目的**：补充被遗漏的同义词。索引员的视角与作者的视角往往互补。

### 6.6 步骤 6：检索测试

每个概念组单独跑命中数：

| 命中数情况 | 处理 |
|-----------|------|
| 命中过少（< 50） | 补词（回步骤 3）；放宽截词；增加邻近搜索 |
| 命中合理（50-5000） | 进入下一概念框 |
| 命中爆炸（> 100,000） | 用更精确的限定（标题/关键词字段限制；主题词 Major 标记） |
| 极度命中爆炸（> 1,000,000） | 概念定义可能过宽，回到步骤 1 重新分解概念 |

**最终输出**：每个 PICO 概念对应一个**布尔表达式**，多个概念用 AND 连接，组内多个同义词用 OR 连接：

```
("adolescent" OR teen* OR youth OR "young people" OR "Adolescent"[MeSH])
AND
("cognitive behavioral therapy" OR CBT OR "cognitive therapy" OR "Cognitive Behavioral Therapy"[MeSH])
AND
(waitlist OR "treatment as usual" OR TAU OR placebo OR "usual care")
AND
(depression OR depressive OR MDD OR "Depression"[MeSH] OR "Depressive Disorder"[MeSH])
```

**与下游 SSOT 的对接**：完整的检索式构造（含 MeSH/APA Thesaurus/Emtree 字段语法、邻近搜索、Filter、PRESS 同行评审）见 SSOT-SEARCH-STRATEGY.md。

**教材引用**：(EXPERT_D §1.3); (Cooper 5e Ch.2 line 946-1078, Ch.3 line 1502); (Cochrane v6.5 Ch.4 §4.4)

---

## 章节 7：心理学场景三个真实研究问题展开示例

> **目的**：为心理学研究者展示 PICO 系列框架在三种典型综述任务中的完整填充方式（不是占位符），含字段映射、研究问题表达、推荐 Skill。

### 7.1 示例 1：临床心理学元分析（PICO + Cochrane 三层 PICO）

**研究问题（自然语言）**：

> "认知行为疗法对青少年抑郁障碍的治疗效果——能否通过元分析汇总过去 20 年的 RCT 证据？"

**框架选择**：PICOS（明示 RCT），同时按 Cochrane v6.5 Ch.2 三层 PICO 展开。

**Review PICO（协议阶段，纳入/排除边界）**：

| 字段 | 内容 |
|------|------|
| **P** | 13-17 岁青少年（DSM-IV/5 或 ICD-10/11 诊断的重度抑郁障碍 MDD 或恶劣心境 dysthymia 或抑郁症状显著高于 BDI-II 临床切点） |
| **I** | 任何 CBT 子类型（标准 CBT、CT、行为激活 BA、问题解决疗法 PST、ACT、DBT 中含 CBT 成分的整合形式） |
| **C** | 等待对照、常规治疗（TAU）、心理安慰剂（active placebo / supportive listening） |
| **O** | 主要：治疗后即刻的抑郁症状量表得分（BDI-II / CDI / HAM-D / CDRS-R 等）；次要：缓解率、随访 3 月与 12 月维持效果、退出率 |
| **S** | RCT（含 cluster RCT、cross-over RCT），排除 quasi-experimental、单组前后测、非随机比较设计 |

**Synthesis PICO（合成组结构）**：

- Synthesis (i)：所有 CBT 子类型 lumped → 整体效应
- Synthesis (ii)：按 CBT 子类型 split（标准 CBT / BA / ACT / 整合形式）→ 子类型对比
- Synthesis (iii)：subgroup × 年龄段（13-15 vs 16-17）、性别、症状基线严重度

**PICO of included studies（综述阶段事后报告）**：完成数据提取后，比较 Review PICO 与实际纳入研究的偏离（特别是 Population 的实际诊断分布、Intervention 的实际剂量、Comparison 的具体类型分布、Outcome 的实际量表分布）。

**推荐 Skill**：`meta-analysis`（核心；forest / funnel 等四件套图由其内置 ma-plots 固定渲染器产出，SKILL §13.2）+ `systematic-review`（协议与流程）+ `ssci-plots`（通用统计图出口/样式底座）。

---

### 7.2 示例 2：发展心理学暴露综述（PECO + 同义词扩展示范）

**研究问题（自然语言）**：

> "童年期不良经历（ACEs）与成年期抑郁的关联强度——基于流行病学队列研究的系统综述与元分析。"

**框架选择**：PECO（暴露而非干预；含明确比较组）。

**Review PECO**：

| 字段 | 内容 |
|------|------|
| **P** | 普通成年人群（≥ 18 岁），不限性别、种族、地理 |
| **E**xposure | 童年期（< 18 岁）经历 ≥ 1 项或 ≥ 4 项 ACEs（按 Felitti et al. 1998 ACEs 量表 10 项或扩展版本测量） |
| **C**omparison | 童年期 ACEs = 0（无任何 ACEs 报告） |
| **O** | 成年期重度抑郁障碍（终生患病或 12 月患病，按 DSM-IV/5 / ICD-10/11 诊断或 PHQ-9 / BDI-II 临床切点） |

**同义词扩展示范**（针对 Exposure 字段）：

| 维度 | 扩展词 |
|------|--------|
| 同义词/近义词 | "adverse childhood experience\*", ACE\*, "childhood maltreatment", "childhood trauma\*", "early life stress" (ELS) |
| 缩写/全称 | ACE ↔ Adverse Childhood Experience |
| 英美拼写 | maltreatment（无英美差异） |
| 词形 | trauma / traumatic / traumas |
| 历史命名 | "child abuse" (DSM-III/IV)、"interpersonal trauma"（trauma research）、"family adversity"（development research） |
| 学派术语 | psychiatry: "childhood adversity"; epidemiology: "ACEs"; developmental: "early life stress"; trauma research: "polyvictimization" |

**主题词查找**：
- MeSH: "Adverse Childhood Experiences"[MeSH] (新词，2018 年加入)；"Child Abuse"[MeSH]（含历史索引）
- APA Thesaurus: "Childhood Adversity"; "Childhood Trauma"; "Early Childhood Experiences"

**布尔检索式（Exposure 部分）**：

```
("adverse childhood experience*" OR "adverse childhood event*" OR ACE OR ACEs OR
 "childhood maltreatment" OR "childhood trauma*" OR "early life stress" OR ELS OR
 "child abuse" OR "child neglect" OR "interpersonal trauma" OR "family adversity" OR
 polyvictimization OR "Adverse Childhood Experiences"[MeSH] OR "Child Abuse"[MeSH])
```

**推荐 Skill**：`systematic-review`（核心）+ `meta-analysis`（关联效应汇总）。

---

### 7.3 示例 3：教育心理学质性综述（SPIDER + 三层 PICO 简化）

**研究问题（自然语言）**：

> "中国大学生在面对学业压力时的应对体验与意义构建——质性研究的元综合。"

**框架选择**：SPIDER（质性 + 混合方法）。

**SPIDER 填充**：

| 字段 | 内容 |
|------|------|
| **S**ample | 中国大学生（中国大陆/台湾/香港/澳门高等教育机构在读本科生与研究生），年龄 18-30 |
| **P**henomenon of **I**nterest | 学业压力的主观体验、应对策略、意义重建过程（不是测量得分，而是主观叙事与解释模型） |
| **D**esign | 现象学（Phenomenology）、扎根理论（Grounded Theory）、民族志（Ethnography）、个案研究（Case Study）、叙事探究（Narrative Inquiry）、定性内容分析 |
| **E**valuation | 由参与者本人语言描述的核心主题（themes）、概念（concepts）、应对模式（coping patterns）、意义构建路径（meaning-making pathways） |
| **R**esearch type | Qualitative（单纯质性）+ Mixed Methods（混合方法中的质性部分） |

**三层 PICO 简化**（质性综述的三层 PICO 简化版）：

- **Review PICO 等价于 Review SPIDER**：同上
- **Synthesis PICO 等价于 Synthesis 主题/概念**（thematic synthesis 的二级、三级主题；meta-ethnography 的 reciprocal/refutational/line-of-argument 综合）
- **Included studies SPIDER**：报告实际纳入研究的样本特征（地理、学校类型、年级分布）、设计分布、主题归纳的稳定性

**质性研究检索过滤器**（应用 PsycInfo OVID 语法）：

```
((qualitative OR ethnograph$ OR phenomenolog$ OR "grounded theory" OR
  "thematic analy$" OR interview$ OR "focus group$" OR "narrative inquiry").me. OR
 me=qualitative study)
```

**推荐 Skill**：`systematic-review`（QES 路径）+ `literature-set-review`（质性整合，含 Thomas-Harden 主题综合 / Noblit-Hare 元民族志方法学）。

---

## 章节 8：与 SSOT-REVIEW-TYPES 的对接

| 综述类型（SSOT-REVIEW-TYPES §1） | 推荐 PICO 框架 | 三层 PICO 适用性 |
|------------------------------------|----------------|-------------------|
| 1.1 叙述综述 | PICO（简化）或不强制 | 不强制 |
| 1.2 整合综述（Whittemore 5 阶段） | PICO + 含质性时叠加 PICo / SPIDER | Review + Included；Synthesis 简化 |
| 1.3 范围综述（PRISMA-ScR） | **PCC**（Population-Concept-Context）—— JBI Manual 2024 Ch.10 | 用 PCC 替代 PICO；不强制三层 |
| 1.4 系统综述（PRISMA 2020） | PICO / PICOS / PECO（按问题类型） | **强制三层 PICO**（Cochrane v6.5 Ch.2 §2.3） |
| 1.5 元分析（Cochrane / APA MARS） | 同 1.4，并嵌入 Cochrane Ch.10 量化合成 | 强制三层 PICO |
| 1.6 理论综述（Psychological Review 风格） | **BeHEMoTh**（章节 2.14） | Review + Included；Synthesis 替换为"模型对比维度" |
| 1.7 伞形综述（Umbrella Review） | PICO（综述层），元综述层无 PICO | Review + Included；二级综述 |

**注**：PCC（Population-Concept-Context）是范围综述的标准框架，在 EXPERT_D §1.1 列表外；详细见 JBI Manual 2024 Ch.10 与 Peters et al. (2020) *JBI Evid Synth* 18(10):2119-2126。

**冲突仲裁**：当 SSOT-REVIEW-TYPES 与本文件对"某综述类型应用什么 PICO 框架"有冲突时，**以本文件为准**（本文件是 PICO 框架的 Decisional 来源）。

---

## 章节 9：与下游 SSOT 的对接

| 下游 SSOT | 对接点 |
|-----------|--------|
| **SSOT-LIFECYCLE-12-PHASES.md** | L2 阶段（PICO 构造）；L3 阶段（预注册时引用框架名）；L4 阶段（同义词扩展为检索式）；L9 阶段（合成时引用 Synthesis PICO） |
| **SSOT-SEARCH-STRATEGY.md** | 章节 6 的 6 步同义词扩展是检索策略的输入；MeSH/APA Thesaurus/Emtree 详细字段语法在该 SSOT |
| **SSOT-EXTRACTION-FIELDS.md** | PICO 字段决定数据提取表的结构化字段（如 Population 字段在提取表中拆分为诊断标准、年龄、性别、地理等子字段） |
| **SSOT-ROB-TOOL-MAPPING.md** | PICOS 中的 Study design 决定使用哪个 RoB 工具（RCT → RoB 2；NRSI → ROBINS-I；qualitative → CASP 等） |
| **SSOT-PSYCHOLOGY-SUPPLEMENTS.md** | 心理学元分析特殊议题（RVE 三层、Hunter-Schmidt 等）依赖 PICO 中的 effect size 字段定义 |
| **SSOT-CHINESE-CONTEXT.md** | PFun（Population-Factor-Outcome）影响因素综述变体——中文心理学常见框架 |
| **SSOT-PRISMA-FLOW-DIAGRAM.md** | 三层 PICO 偏离的报告字段对接 PRISMA 2020 流程图 |
| **SSOT-REPORTING-STANDARDS.md** | PRISMA 2020 Item 5（eligibility criteria）、APA MARS 心理学元分析报告字段对接本文件章节 3 |

**循环引用避免**：本文件（Layer 1.B）只引用 Layer 1.A（SSOT-REVIEW-TYPES、SSOT-LIFECYCLE-12-PHASES），不引用其他 1.B 文件（避免成环）。下游 1.B / 1.C 文件可引用本文件。

---

## 章节 10：教材引用与版本维护

### 10.1 引用统一格式

本文件所有引用遵循 PHASE_4_CONSIDERATIONS.md §D2 的统一格式：

- Cooper 5e：`(Cooper 5e Ch.X line YYYY)` 或 `(Cooper 5e p.YYY)`
- Cochrane Handbook：`(Cochrane Handbook v6.5 Ch.X §Y.Y)` 或 `(Cochrane Handbook v6.5 MECIR Box X.Y.Z)`
- PRISMA：`(PRISMA 2020 Item N)`
- APA JARS：`(JARS-Quant Table N §Y)`
- 期刊论文：`(作者 et al. 年份 *期刊缩写* 卷(期):页码)`
- 工作报告：`(W0BX §Y.Y)`、`(EXPERT_X §Y)`

### 10.2 关键教材原始引用

- **PICO 起源**：Richardson WS, Wilson MC, Nishikawa J, Hayward RS. (1995). The well-built clinical question: a key to evidence-based decisions. *ACP Journal Club* 123(3):A12-A13.
- **SPIDER**：Cooke A, Smith D, Booth A. (2012). Beyond PICO: the SPIDER tool for qualitative evidence synthesis. *Qualitative Health Research* 22(10):1435-1443.
- **SPICE**：Booth A. (2006). Clear and present questions: formulating questions for evidence based practice. *Library Hi Tech* 24(3):355-368.
- **CHIP**：Shaw RL. (2010). Conducting literature reviews. *Health Information & Libraries Journal* 27(4):302-309.
- **ECLIPSE**：Wildridge V, Bell L. (2002). How CLIP became ECLIPSE: a mnemonic to assist in searching for health policy/management information. *Health Information & Libraries Journal* 19(2):113-115.
- **CoCoPop**：JBI Manual 2024 Ch.5 Prevalence and Incidence.
- **BeHEMoTh**：Booth A, Carroll C. (2015). How to build up the actionable knowledge base: the role of 'best fit' framework synthesis for studies of improvement in healthcare. *Health Information & Libraries Journal* 32(3):220-235.
- **PECO**：Morgan RL, Whaley P, Thayer KA, Schünemann HJ. (2018). Identifying the PECO: A framework for formulating good questions to explore the association of environmental and other exposures with health outcomes. *Environment International* 121(Pt 1):1027-1031.
- **PEO**：Khan KS, Kunz R, Kleijnen J, Antes G. (2003). Five steps to conducting a systematic review. *J R Soc Med* 96(3):118-121.
- **FINER**：Cummings SR, Browner WS, Hulley SB. (2007). Conceiving the research question and developing the study plan. In: Hulley SB et al. *Designing Clinical Research* 3rd ed.
- **Cochrane 三层 PICO**：Higgins JPT, Thomas J, Chandler J, Cumpston M, Li T, Page MJ, Welch VA (editors). Cochrane Handbook for Systematic Reviews of Interventions version 6.5 (updated 2024). Cochrane, 2024. Ch.2 §2.3, Ch.3 §3.2.
- **Cooper 概念-操作映射**：Cooper H. (2017). *Research Synthesis and Meta-Analysis: A Step-by-Step Approach* 5th ed. SAGE. Ch.2 line 879-1134.

### 10.3 版本维护

| 版本 | 日期 | 变更摘要 |
|------|------|----------|
| 1.0.0 | 2026-04-26 | 初版：14 PICO 框架 + Cochrane 三层 PICO 独立成章 + 6 步同义词扩展 + 心理学三个真实示例 + 决策树 + FINER + 与下游 SSOT 对接 |

未来更新规则：

- 框架增减需用户审视
- 同义词扩展方法的更新（如 LLM 时代的语义扩展工具）需在新增章节中说明
- 三层 PICO 的报告规则严格遵循 Cochrane Handbook 主版本（v6.5 → 未来 v7 时迁移）

### 10.4 自检（本 SSOT 落盘前）

- [x] 14 PICO 系列框架齐全（PICO/PICOS/PICOT/PICOC/PICOTS/PECO/PEO/PICo/SPIDER/SPICE/CHIP/ECLIPSE/CoCoPop/BeHEMoTh）
- [x] 每个框架含真实研究问题示例（不是占位符）
- [x] Cochrane 三层 PICO 独立成章（章节 3）
- [x] 同义词扩展方法给出 6 步操作（章节 6）
- [x] 心理学场景至少 3 个真实研究问题展开（章节 7）
- [x] 决策树操作化（章节 4）
- [x] FINER 准则独立章节（章节 5）
- [x] 与 SSOT-REVIEW-TYPES 的对接表（章节 8）
- [x] 与下游 SSOT 的对接表（章节 9）
- [x] 引用格式统一（章节 10.1）
- [x] frontmatter 含 C7 三字段类型分层 + cross_layer_consumers
- [x] 使用判定块 + 应用与回归导航段（应用 C7）

---

## 章节 11：应用与回归导航

| 调用 Skill | 调用阶段 | 应集成的章节 | 读完应回到 |
|---|---|---|---|
| field-overview-review | L2 | §1 框架矩阵 + §2 14 框架适用情境 | SKILL.md §3 派发 PICO Constructor → `decisions/02_research_question.md` |
| field-evolution-review | L2 | §2 + 时间维度框架（PICOT/PICOTS） | SKILL.md §4 5 维度检索 |
| literature-set-review | L2（反推） | §2 + §6 同义词扩展 | SKILL.md §3 路径 A 整合反推 PICO |
| systematic-review | L2 | §1-§4 完整 + §5 FINER | SKILL.md §3 派发 PICO Constructor |
| meta-analysis | L2 | §2 + §7 量化 outcome 字段 | SKILL.md §4 L2 PICO + L9.1 outcome 提取 |
| theoretical-review | L1 | §2 候选理论 PICo / 简化 | SKILL.md §3 候选理论列表反推 |
| SSOT-SEARCH-STRATEGY | §1 | PICO 关键词来源 | SEARCH §2 布尔检索式 |
| SSOT-EXTRACTION-FIELDS | §2 | PICO → P/I/C/O 类提取 | EXTRACTION §3 字段必备性矩阵 |
| SSOT-ROB-TOOL-MAPPING | §1 | PICO 研究设计字段 | ROB §2 工具选择决策树 |
| SSOT-PSYCHOLOGY-SUPPLEMENTS | §1 | 心理学量表 outcome | PSYCHOLOGY §2 8 议题决策 |
| SSOT-CHINESE-CONTEXT | §3 | 中文 PICO 关键词扩展 | CHINESE §4 CNKI 检索 |

---

## 文档结束
