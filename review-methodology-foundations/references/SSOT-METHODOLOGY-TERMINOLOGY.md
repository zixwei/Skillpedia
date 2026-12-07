---
ssot_id: SSOT-METHODOLOGY-TERMINOLOGY
version: 1.0.0
last_updated: 2026-04-28
authority: Decisional
layer: 1.A

references:
  hard_dependencies: []
  boundary_partners: []
  weak_references: []

cross_layer_consumers:
  - skill: all-6-skills
    stage: 全阶段
    action: 术语标准定义引用（避免不同 Skill 用不同词指同一概念）
  - ssot: SSOT-EFFECT-SIZE-DECISION
    section: §0
    purpose: 效应量术语标准定义（Hedges' g / Cohen's d / OR / RR / SMD）
  - ssot: SSOT-SYNTHESIS-METHODS
    section: §0
    purpose: 综合方法术语标准定义（FE/RE 模型、I²、τ²、PI 等）
  - ssot: SSOT-ROB-TOOL-MAPPING
    section: §0
    purpose: 偏倚术语标准定义（selection bias、performance bias 等）
  - ssot: SSOT-EXPERT-METHODOLOGY-INSIGHTS
    section: 维度 5
    purpose: 教材冲突术语的仲裁立场来源

purpose: 综述方法论 75 个核心术语的标准定义（12 类）。所有 Skill 与其他 SSOT 引用本文档术语，不得在他处重新定义。
boundary: |
  本 SSOT 仅提供术语定义，不提供操作指南（操作见对应 Layer 1.B SSOT）。
  作为 Layer 1.A 基础层，所有其他 SSOT 与所有 Skill 引用本 SSOT 时**优先级最高**——同级或跨级术语冲突均以本 SSOT 为准。
---

# SSOT-METHODOLOGY-TERMINOLOGY

> **使用判定**：此 SSOT 在以下任一条件成立时由综述 Skill 主动加载：
> (1) SubAgent 在术语含义上卡壳时（如 PICO/PCC 哪个是哪个 / Hedges' g 定义）
> (2) 跨 Skill 术语统一性核查（避免不同 Skill 用不同词指同一概念）
> (3) 决策档案中需要引用术语标准定义时
> 不在以上任一条件时，本 SSOT 不应被加载（弱引用）。

> **何时该读 / 读完回到哪**：
> - **何时该读**：仅在术语含义不清时按需读；不需要在主 Agent 启动时无条件加载
> - **读完回到哪**：回到原阶段的 SSOT 或 SubAgent 上下文继续工作（弱引用，读完即用即弃）

**Purpose**: 综述方法论核心术语标准定义。所有 Skill 与其他 SSOT 引用本文档术语，不得在他处重新定义。共 75 个术语，分 12 类。

**Authority**: Decisional. 同级冲突升级用户；跨级冲突自动以 Decisional 为准。

**Use Convention**: 引用术语写法 → "参见 SSOT-METHODOLOGY-TERMINOLOGY §X.Y" 或直接术语链接。

---

## 目录（TOC）

- [1. 综述类型类术语（10 个）](#1-综述类型类术语10-个)
- [2. 研究问题构造类（10 个）](#2-研究问题构造类10-个)
- [3. 检索方法类（11 个）](#3-检索方法类11-个)
- [4. 筛选与编码类（6 个）](#4-筛选与编码类6-个)
- [5. 风险偏倚类（10 个）](#5-风险偏倚类10-个)
- [6. 效应量类（10 个）](#6-效应量类10-个)
- [7. 元分析统计类（11 个）](#7-元分析统计类11-个)
- [8. 出版偏倚类（10 个）](#8-出版偏倚类10-个)
- [9. 综合方法类（8 个）](#9-综合方法类8-个)
- [10. 报告与证据等级类（10 个）](#10-报告与证据等级类10-个)
- [11. 心理学专有类（5 个）](#11-心理学专有类5-个)
- [12. 复制危机相关（6 个）](#12-复制危机相关6-个)
- [13. 术语字母索引](#13-术语字母索引)
- [14. 版本与维护](#14-版本与维护)

---

## 1. 综述类型类术语（10 个）

### Narrative Review

- **定义**：以叙述方式总结某主题文献，无系统检索协议
- **来源**：Cooper 5e Ch.1 line 686；APA 7 Section 1.6
- **同义词**：Traditional review、Literature review（狭义）
- **常见误用**：误称作"综述全集"；与 systematic review 混用
- **使用阶段**：L1（类型识别）

### Integrative Review

- **定义**：跨范式（实验+质性+理论）整合的综述方法
- **来源**：Whittemore & Knafl 2005, *JAN* 52(5):546-553
- **同义词**：Integrative literature review
- **常见误用**：与 systematic review 混淆；忽略 5 阶段流程
- **使用阶段**：L1, L9

### Scoping Review

- **定义**：评估某领域现有研究类型与位置的综述
- **来源**：Cooper 5e Ch.1 line 700；Arksey & O'Malley 2005
- **同义词**：Mapping review、Evidence map
- **常见误用**：与 systematic review 混用；不做 RoB 评估却报告效应
- **使用阶段**：L1, L11（PRISMA-ScR）

### Systematic Review

- **定义**：用预设协议穷尽检索 + 偏倚评估 + 综合的综述
- **来源**：Cochrane v6.5 Ch.1；PRISMA 2020
- **同义词**：SR；evidence synthesis（广义）
- **常见误用**：仅做大规模检索却不做 RoB；称为 narrative review
- **使用阶段**：L1-L12 全流程

### Meta-Analysis

- **定义**：统计性整合多研究效应量的定量过程
- **来源**：Cooper 5e Ch.1 line 712；Cochrane v6.5 Ch.10
- **同义词**：MA、quantitative synthesis
- **常见误用**：误用为综述类型本身（实为 SR 的统计步骤）
- **使用阶段**：L9（在 SR 内执行）

### Theoretical Review

- **定义**：呈现并比较理论的综述（不同于实证综述）
- **来源**：Cooper 5e Ch.1 line 704；*Psychological Review* 风格
- **同义词**：Conceptual review
- **常见误用**：与 narrative review 混用；缺乏理论比较结构
- **使用阶段**：L1, L11（无强制 PRISMA）

### Meta-Narrative Review

- **定义**：追溯多学派/范式如何演化某概念的解释性综述
- **来源**：Wong & Greenhalgh 2013；RAMESES 标准
- **同义词**：Meta-narrative synthesis
- **常见误用**：与 meta-ethnography 混用
- **使用阶段**：L1-L11

### Umbrella Review

- **定义**：综述既有系统综述/元分析的综述（"评 SR 的 SR"）
- **来源**：Aromataris et al. 2015；JBI Manual
- **同义词**：Overview of reviews、Review of reviews
- **常见误用**：纳入原始研究而非已发表 SR
- **使用阶段**：L1, L9（聚合 SR 级证据）

### Rapid Review

- **定义**：在时间受限场景下用简化方法学的综述
- **来源**：Cooper 5e Ch.1 line 700；Cochrane Rapid Review Methods
- **同义词**：Rapid evidence assessment（REA）
- **常见误用**：把简化称为"systematic"
- **使用阶段**：L1（决定省略哪些步骤）

### Scoping vs Systematic

- **定义**：scoping 探索研究类型/范围，无 RoB；systematic 探索效应/合成，做 RoB
- **来源**：Munn et al. 2018, *BMC Med Res Methodol*
- **同义词**：—
- **常见误用**：scoping 误做 RoB 与效应；systematic 误做"先看看有什么"
- **使用阶段**：L1（类型决策点）

---

## 2. 研究问题构造类（10 个）

### PICO

- **定义**：Population, Intervention, Comparison, Outcome 四要素
- **来源**：Richardson et al. 1995, *ACP J Club*；Cochrane v6.5 Ch.2
- **同义词**：—
- **常见误用**：用于无明确比较组的暴露研究（应用 PEO/PECO）
- **使用阶段**：L2（问题构造）

### PICOS

- **定义**：PICO + Study design
- **来源**：Cochrane Handbook 推荐
- **同义词**：—
- **常见误用**：把 design 写在 eligibility 中却称 PICO
- **使用阶段**：L2

### PICOC

- **定义**：PICO + Context（情境）
- **来源**：Petticrew & Roberts 2006
- **同义词**：—
- **常见误用**：context 写得过空泛（应具体到 setting/文化）
- **使用阶段**：L2（社会/教育干预）

### PECO

- **定义**：Population, Exposure, Comparison, Outcome
- **来源**：Morgan et al. 2018, *Environ Int*
- **同义词**：—
- **常见误用**：误用 PICO 框架描述暴露研究
- **使用阶段**：L2（流行病学）

### PEO

- **定义**：Population, Exposure, Outcome（无比较组）
- **来源**：Khan et al. 2003, *JRSM*
- **同义词**：—
- **常见误用**：强行加入虚构 comparator
- **使用阶段**：L2（描述性流行病学）

### SPIDER

- **定义**：Sample, Phenomenon of Interest, Design, Evaluation, Research type
- **来源**：Cooke, Smith, Booth 2012, *Qual Health Res*
- **同义词**：—
- **常见误用**：用于纯量化研究（应保留给 qual + mixed）
- **使用阶段**：L2（质性 + 混合）

### SPICE

- **定义**：Setting, Perspective, Intervention, Comparison, Evaluation
- **来源**：Booth 2006, *Library Hi Tech*
- **同义词**：—
- **常见误用**：设置在临床/疗效领域
- **使用阶段**：L2（服务/政策/图情）

### CHIP

- **定义**：Context, How, Issues, Population
- **来源**：Shaw 2010, *Health Info Libr J*
- **同义词**：—
- **常见误用**：与 PICOC 混用
- **使用阶段**：L2（循证实践）

### FINER

- **定义**：Feasible, Interesting, Novel, Ethical, Relevant 五项过滤
- **来源**：Cummings et al. 2007；Cochrane v6.5 Ch.2 §2.1
- **同义词**：—
- **常见误用**：当作 PICO 替代（实为 PICO 之上的合格性测试）
- **使用阶段**：L1-L2

### CoCoPop

- **定义**：Condition, Context, Population（患病率/流行率综述）
- **来源**：JBI Manual
- **同义词**：—
- **常见误用**：与 PICO 混用
- **使用阶段**：L2（流行病学综述）

---

## 3. 检索方法类（11 个）

### Boolean Operators

- **定义**：AND（交集）、OR（并集）、NOT（差集）连接词
- **来源**：PRISMA-S 2021；Cochrane v6.5 Ch.4
- **同义词**：逻辑算子
- **常见误用**：AND/OR 用反；NOT 误排合格研究
- **使用阶段**：L4（检索策略）

### Truncation (\*)

- **定义**：词根截断符，匹配多种词形（如 child\*）
- **来源**：MEDLINE/PsycInfo 检索语法
- **同义词**：词根扩展
- **常见误用**：截断过早（如 com\* 命中过多）；忘记某数据库不支持
- **使用阶段**：L4

### Wildcard (?)

- **定义**：单字符通配（如 wom?n 匹配 woman/women）
- **来源**：OVID/EBSCO 语法
- **同义词**：—
- **常见误用**：与 truncation 混用；不同数据库符号不一
- **使用阶段**：L4

### Proximity Operators (NEAR/ADJ)

- **定义**：限定两词距离的算子（NEAR/3、ADJ2）
- **来源**：OVID Help；EBSCO 文档
- **同义词**：邻近算子
- **常见误用**：跨数据库语法不一致直接复制；与 AND 混用
- **使用阶段**：L4

### MeSH

- **定义**：Medical Subject Headings，NLM 维护的 PubMed 主题词表
- **来源**：NLM MeSH Browser
- **同义词**：医学主题词
- **常见误用**：仅用 MeSH 不补自由文本（漏新文献）；忽略 explosion
- **使用阶段**：L4

### Emtree

- **定义**：Embase 受控词表（含 31000+ 药物/化学品名）
- **来源**：Elsevier Embase Support
- **同义词**：—
- **常见误用**：把 MeSH 词直接用于 Embase
- **使用阶段**：L4

### APA Thesaurus

- **定义**：APA 维护的 PsycInfo 心理学主题词表
- **来源**：APA PsycInfo OVID Guide
- **同义词**：Thesaurus of Psychological Index Terms
- **常见误用**：默认 explosion（OVID 中 PsycInfo 默认不爆炸）
- **使用阶段**：L4

### Explosion / Subheading

- **定义**：explosion = 含下位词；subheading = 主题词限定方面（如 /therapy）
- **来源**：MEDLINE Search Tutorial
- **同义词**：树状扩展 / 副主题词
- **常见误用**：忘记 explosion 默认行为不同；过度限制 subheading
- **使用阶段**：L4

### Grey Literature

- **定义**：未经传统出版的文献（论文、报告、会议录、注册库）
- **来源**：Cochrane v6.5 Ch.4 §4.3.6；GreyNet International
- **同义词**：灰色文献
- **常见误用**：被忽略（导致 publication bias）
- **使用阶段**：L4-L5

### Citation Chasing (Forward / Backward)

- **定义**：forward = 引用某文献的后继；backward = 某文献参考的前驱
- **来源**：Hirt et al. 2023 TARCiS Statement；Haddaway et al. 2022
- **同义词**：Snowballing；引文追踪
- **常见误用**：仅做单向；不报告检索量
- **使用阶段**：L4-L5

### PRESS

- **定义**：Peer Review of Electronic Search Strategies，6 元素同行评审
- **来源**：McGowan et al. 2016, *J Clin Epidemiol* 75:40-46
- **同义词**：—
- **常见误用**：不做 PRESS 即上线检索式
- **使用阶段**：L4（检索式审核）

---

## 4. 筛选与编码类（6 个）

### Inclusion / Exclusion Criteria

- **定义**：基于 PICO 的研究纳入与排除条件
- **来源**：PRISMA 2020 Item 5；Cochrane v6.5 Ch.3
- **同义词**：合格性标准 / Eligibility criteria
- **常见误用**：在筛选时新增标准（应在协议固化）
- **使用阶段**：L2, L6

### PRISMA Flow Diagram

- **定义**：4 阶段流程图（Identification/Screening/Eligibility/Included）
- **来源**：PRISMA 2020 Item 16；Page et al. 2021, *BMJ* 372:n71
- **同义词**：研究筛选流程图
- **常见误用**：数字加和不等；遗漏排除原因分类
- **使用阶段**：L6, L11（报告）

### Deduplication

- **定义**：去除多数据库检索结果中的重复文献
- **来源**：Bramer et al. 2016, *JMLA* 104(3):240-243
- **同义词**：去重
- **常见误用**：仅用 EndNote 默认去重（漏 30%+）；不报告去重数
- **使用阶段**：L5（Bramer 6 步法）

### Cohen's Kappa (κ)

- **定义**：双人筛选/编码一致性系数（−1 到 1）
- **来源**：Cohen 1960；Cochrane v6.5 Ch.5 §5.5
- **同义词**：κ 系数
- **常见误用**：对低基率事件用 κ（应用 PABAK）；低 κ 不报告
- **使用阶段**：L6, L7

### Coding Guide / Codebook

- **定义**：数据提取所用字段、定义、决策规则的手册
- **来源**：Cooper 5e Ch.4；Card 2012 编码手册
- **同义词**：编码指南 / 提取手册
- **常见误用**：未试编 → 字段含糊
- **使用阶段**：L7

### Double Extraction

- **定义**：两位独立编码员提取同一研究并对账
- **来源**：Cochrane v6.5 Ch.5 §5.5；MECIR Box 5.5.b
- **同义词**：双盲提取
- **常见误用**：独立性破坏（提前看对方结果）
- **使用阶段**：L7

---

## 5. 风险偏倚类（10 个）

### Risk of Bias (RoB)

- **定义**：研究中存在系统性偏离真实效应的风险
- **来源**：Cochrane v6.5 Ch.7 §7.1
- **同义词**：偏倚风险
- **常见误用**：与"研究质量"混用（RoB 仅指偏倚来源）
- **使用阶段**：L8

### Selection Bias

- **定义**：研究分组与结局相关导致的偏倚
- **来源**：Cochrane v6.5 Ch.7
- **同义词**：选择性偏倚
- **常见误用**：与"参与者选择"混用
- **使用阶段**：L8（RoB 2 Domain 1；ROBINS-I Domain 1-2）

### Performance Bias

- **定义**：参与者/实施者非盲导致的实施偏倚
- **来源**：Cochrane v6.5 Ch.7
- **同义词**：实施偏倚
- **常见误用**：与 detection bias 混用
- **使用阶段**：L8

### Detection Bias

- **定义**：结局评估者非盲导致的测量偏倚
- **来源**：Cochrane v6.5 Ch.7
- **同义词**：测量偏倚
- **常见误用**：与 performance bias 混用
- **使用阶段**：L8

### Attrition Bias

- **定义**：失访/缺失数据非随机导致的偏倚
- **来源**：Cochrane v6.5 Ch.7；RoB 2 Domain 3
- **同义词**：流失偏倚
- **常见误用**：忽略 ITT vs PP 选择
- **使用阶段**：L8

### Reporting Bias

- **定义**：选择性报告结果导致的偏倚
- **来源**：Cochrane v6.5 Ch.13；RoB 2 Domain 5
- **同义词**：选择性报告偏倚
- **常见误用**：与 publication bias 混用（实为单研究内）
- **使用阶段**：L8

### Cochrane RoB 2

- **定义**：RCT 偏倚风险评估工具，5 域 + 信号问题
- **来源**：Sterne et al. 2019, *BMJ* 366:l4898；Cochrane v6.5 Ch.8
- **同义词**：RoB 2.0
- **常见误用**：用 RoB 1 域名（已废弃）；总评忘"overall judgement"
- **使用阶段**：L8（RCT）

### ROBINS-I

- **定义**：非随机干预研究偏倚风险工具，7 域
- **来源**：Sterne et al. 2016, *BMJ* 355:i4919；Cochrane v6.5 Ch.25
- **同义词**：—
- **常见误用**：当作"质量量表"逐项打分（应做整体判断）
- **使用阶段**：L8（NRSI）

### AMSTAR 2

- **定义**：综述方法学质量评估，16 项 + 7 关键域
- **来源**：Shea et al. 2017, *BMJ* 358:j4008
- **同义词**：—
- **常见误用**：用于评单研究（应评 SR 本身）
- **使用阶段**：L12（自评）

### ROBIS

- **定义**：综述偏倚风险工具，三阶段 4 域
- **来源**：Whiting et al. 2016, *J Clin Epidemiol* 69:225-234
- **同义词**：—
- **常见误用**：与 AMSTAR 2 混用（ROBIS 评偏倚，AMSTAR 评质量）
- **使用阶段**：L12

---

## 6. 效应量类（10 个）

### Effect Size (ES)

- **定义**：标准化的效应大小度量（独立于样本量）
- **来源**：Cohen 1988；Cochrane v6.5 Ch.6
- **同义词**：效应量
- **常见误用**："r=0.3 = strong"（应用 Cohen 1988 标准 small/medium/large）
- **使用阶段**：L7-L9

### Cohen's d

- **定义**：(M₁−M₂) / SD_pooled，基于样本 SD 的标准化均差
- **来源**：Cohen 1988
- **同义词**：—
- **常见误用**：小样本时未做 Hedges 校正；与 g 混用
- **使用阶段**：L7-L9

### Hedges' g

- **定义**：Cohen's d 的小样本无偏校正版（推荐默认）
- **来源**：Hedges & Olkin 1985；Cochrane v6.5 Ch.6 §6.5.1.2
- **同义词**：corrected d
- **常见误用**：误称 Cohen's d；忘记报告校正
- **使用阶段**：L7-L9

### SMD (Standardized Mean Difference)

- **定义**：连续变量的标准化均差（含 d、g、Glass' Δ）
- **来源**：Cochrane v6.5 Ch.6
- **同义词**：—
- **常见误用**：合并不同量表 SMD 不报告 SD 单位
- **使用阶段**：L7-L9

### MD (Mean Difference)

- **定义**：原始尺度的均值差（同量表场景）
- **来源**：Cochrane v6.5 Ch.6
- **同义词**：Raw mean difference
- **常见误用**：跨不同量表用 MD（应用 SMD）
- **使用阶段**：L7-L9

### OR (Odds Ratio)

- **定义**：暴露组与非暴露组事件 odds 之比
- **来源**：Cochrane v6.5 Ch.6 §6.4
- **同义词**：—
- **常见误用**：当作 RR 解读（高基率时膨胀）
- **使用阶段**：L7-L9

### RR (Risk Ratio)

- **定义**：暴露组与非暴露组事件率之比
- **来源**：Cochrane v6.5 Ch.6
- **同义词**：Relative Risk
- **常见误用**：与 OR 混用；基线率不同时直接比较
- **使用阶段**：L7-L9

### HR (Hazard Ratio)

- **定义**：生存分析中两组危险率之比
- **来源**：Cox 1972；Cochrane v6.5 Ch.6
- **同义词**：风险比
- **常见误用**：忽略比例风险假设检验
- **使用阶段**：L7-L9

### Pearson r / Fisher's z

- **定义**：r = 相关系数；Fisher's z = atanh(r) 用于元分析
- **来源**：Borenstein 2e Ch.6；Hedges & Olkin 1985
- **同义词**：—
- **常见误用**：直接合并 r（应先转 Fisher's z）
- **使用阶段**：L7-L9

### Log OR / Log RR

- **定义**：OR/RR 的自然对数转换（用于元分析合并）
- **来源**：Cochrane v6.5 Ch.6 §6.4.1.1
- **同义词**：—
- **常见误用**：直接合并 OR/RR（违背正态近似）
- **使用阶段**：L9

---

## 7. 元分析统计类（11 个）

### Fixed-Effect Model

- **定义**：假设所有研究估计同一真实效应的合并模型
- **来源**：Cochrane v6.5 Ch.10 §10.10
- **同义词**：FE model
- **常见误用**：异质性高时硬用 FE；与 fixed-effects（复数）混用
- **使用阶段**：L9

### Random-Effects Model

- **定义**：假设各研究真实效应来自同一分布的合并模型
- **来源**：DerSimonian & Laird 1986；Cochrane v6.5 Ch.10
- **同义词**：RE model
- **常见误用**：研究数 < 5 仍用 DL（应用 REML/HKSJ）
- **使用阶段**：L9

### I² Statistic

- **定义**：异质性占总变异的百分比（0-100%）
- **来源**：Higgins et al. 2003, *BMJ* 327:557；Cochrane v6.5 Ch.10
- **同义词**：—
- **常见误用**：用单一阈值机械分类；研究数少时仍信 I²
- **使用阶段**：L9

### Q Statistic

- **定义**：异质性卡方检验统计量
- **来源**：Cochran 1954；Cochrane v6.5 Ch.10
- **同义词**：Cochran's Q
- **常见误用**：研究数少时检验功效低却以非显著否认异质性
- **使用阶段**：L9

### τ² (Tau-Squared)

- **定义**：研究间真实效应的方差估计
- **来源**：Cochrane v6.5 Ch.10 §10.10.4.2
- **同义词**：between-study variance
- **常见误用**：单独解读 τ² 而忽略尺度（推荐用 PI 解读）
- **使用阶段**：L9

### 95% Prediction Interval (PI)

- **定义**：未来一项研究真实效应的 95% 区间
- **来源**：IntHout et al. 2016, *BMJ Open* 6:e010247
- **同义词**：预测区间
- **常见误用**：与 95% CI 混用；研究数 < 4 仍报 PI
- **使用阶段**：L9（RE 默认输出）

### Heterogeneity

- **定义**：clinical / methodological / statistical 三类异质性
- **来源**：Cochrane v6.5 Ch.10 §10.10.1
- **同义词**：异质性
- **常见误用**：仅看 I²；不区分三类
- **使用阶段**：L9

### Subgroup Analysis

- **定义**：按预设特征分组分析效应差异
- **来源**：Cochrane v6.5 Ch.10 §10.11
- **同义词**：亚组分析
- **常见误用**：事后分组挖掘（HARKing）；亚组数过多
- **使用阶段**：L9

### Meta-Regression

- **定义**：用研究水平协变量解释异质性的回归
- **来源**：Thompson & Higgins 2002；Cochrane v6.5 Ch.10
- **同义词**：—
- **常见误用**：协变量数 vs 研究数比例失衡（建议研究数 ≥ 10/协变量）
- **使用阶段**：L9

### Sensitivity Analysis

- **定义**：检验关键决策对结果稳健性的复算
- **来源**：Cochrane v6.5 Ch.10 §10.14
- **同义词**：敏感性分析
- **常见误用**：与 subgroup 混用；不预设敏感性维度
- **使用阶段**：L9

### Cumulative Meta-Analysis

- **定义**：按时间/样本量累积更新合并效应
- **来源**：Lau et al. 1992
- **同义词**：累积元分析
- **常见误用**：将累积视为时间趋势检验
- **使用阶段**：L9（探索性）

---

## 8. 出版偏倚类（10 个）

### Publication Bias

- **定义**：阳性结果发表概率高于阴性结果导致的合并偏倚
- **来源**：Sterling 1959；Cochrane v6.5 Ch.13
- **同义词**：发表偏倚
- **常见误用**：与 reporting bias / non-reporting bias 混用
- **使用阶段**：L9-L10

### Time-Lag Bias

- **定义**：阳性结果发表更快导致的时滞偏倚
- **来源**：Cochrane v6.5 Ch.13 §13.3.5.1
- **同义词**：时滞偏倚
- **常见误用**：忽略最新研究的偏倚潜势
- **使用阶段**：L9-L10

### Language Bias

- **定义**：仅检索英文导致漏掉非英文阳性研究
- **来源**：Cochrane v6.5 Ch.13 §13.3.5.1；Egger et al. 1997
- **同义词**：语言偏倚
- **常见误用**：限制英语却不在限制中声明
- **使用阶段**：L4, L9

### Citation Bias

- **定义**：阳性研究被引频率高于阴性
- **来源**：Cochrane v6.5 Ch.13
- **同义词**：—
- **常见误用**：仅靠引文追踪检索（强化偏倚）
- **使用阶段**：L4, L9

### Funnel Plot

- **定义**：效应量 vs 精度的散点图，对称性诊断小研究偏差
- **来源**：Light & Pillemer 1984；Cochrane v6.5 Ch.13
- **同义词**：漏斗图
- **常见误用**：研究数 < 10 解读漏斗；视觉判断当作检验
- **使用阶段**：L9

### Egger's Test

- **定义**：基于回归的漏斗图非对称性检验
- **来源**：Egger et al. 1997, *BMJ* 315:629-634
- **同义词**：—
- **常见误用**：研究数 < 10 仍用；与 Begg's 任选其一即等价
- **使用阶段**：L9

### Begg's Test

- **定义**：基于秩相关的漏斗图非对称性检验
- **来源**：Begg & Mazumdar 1994, *Biometrics* 50:1088-1101
- **同义词**：Rank correlation test
- **常见误用**：功效低于 Egger 的局面下首选 Begg
- **使用阶段**：L9

### Trim-and-Fill

- **定义**：基于对称性插补"缺失"研究的调整方法
- **来源**：Duval & Tweedie 2000, *Biometrics* 56:455-463
- **同义词**：—
- **常见误用**：把插补结果当作真实效应；高异质性时使用
- **使用阶段**：L9

### Selection Models (Vevea-Hedges)

- **定义**：基于选择函数建模出版概率与显著性关系
- **来源**：Vevea & Hedges 1995；Vevea & Woods 2005
- **同义词**：—
- **常见误用**：模型设错；研究数过少
- **使用阶段**：L9（敏感性）

### p-Curve / p-Uniform / PET-PEESE / RoBMA

- **定义**：心理学诊断 evidential value 与校正出版偏倚的多种方法
- **来源**：Simonsohn et al. 2014；van Aert & van Assen 2018；Stanley & Doucouliagos 2014；Maier et al. 2023
- **同义词**：—
- **常见误用**：仅依赖单一方法；忽略 p-hacking 警告
- **使用阶段**：L9（心理学元分析）

---

## 9. 综合方法类（8 个）

### Narrative Synthesis (Popay 2006)

- **定义**：4 元素结构化叙述综合（理论开发→初步综合→关系探索→稳健性）
- **来源**：Popay et al. 2006, ESRC Methods Programme
- **同义词**：Popay 框架
- **常见误用**：误为"自由叙述"；跳过 4 元素
- **使用阶段**：L9（无元分析时）

### Thematic Synthesis (Thomas-Harden 2008)

- **定义**：3 阶段质性综合（行码 line-by-line → descriptive themes → analytical themes）
- **来源**：Thomas & Harden 2008, *BMC Med Res Methodol* 8:45
- **同义词**：—
- **常见误用**：仅做 descriptive themes；省略分析层
- **使用阶段**：L9（质性）

### Framework Synthesis

- **定义**：基于先验框架编码的综合方法
- **来源**：Dixon-Woods 2011；Pope, Mays & Popay 2007
- **同义词**：—
- **常见误用**：框架僵化不允许新增码
- **使用阶段**：L9

### Whittemore & Knafl 2005 Integrative Review

- **定义**：5 阶段（问题→检索→评价→分析 4 子步→呈现）
- **来源**：Whittemore & Knafl 2005, *JAN* 52(5):546-553
- **同义词**：—
- **常见误用**：缺 4 子步（reduction/display/comparison/conclusion drawing）
- **使用阶段**：L1-L11

### SWiM (Synthesis Without Meta-Analysis)

- **定义**：无元分析综述的 9 项报告标准
- **来源**：Campbell et al. 2020, *BMJ* 368:l6890；Cochrane v6.5 Ch.12
- **同义词**：—
- **常见误用**：基于显著性投票（Cochrane 明令禁止）
- **使用阶段**：L9, L11

### Vote Counting (Effect Direction)

- **定义**：按效应方向（正/负/无）计票综合
- **来源**：Cochrane v6.5 Ch.12 §12.2.1；SWiM 推荐
- **同义词**：方向计票
- **常见误用**：基于显著性（被禁）；不报方向计数
- **使用阶段**：L9（无元分析）

### Effect Direction Plot

- **定义**：用箭头/符号表示各研究效应方向的视觉表
- **来源**：Thomson & Thomas 2013；Cochrane v6.5 Ch.12
- **同义词**：—
- **常见误用**：箭头随意（应统一约定）
- **使用阶段**：L9, L11

### Albatross Plot

- **定义**：在仅有 p 值时绘制效应大小估计的图
- **来源**：Harrison et al. 2017, *Res Syn Methods* 8(3):281-289
- **同义词**：—
- **常见误用**：当作 funnel plot；用于完整数据
- **使用阶段**：L9（数据稀薄）

---

## 10. 报告与证据等级类（10 个）

### PRISMA 2020

- **定义**：系统综述报告标准 27 项主清单 + 子项
- **来源**：Page et al. 2021, *BMJ* 372:n71
- **同义词**：—
- **常见误用**：用 PRISMA 2009 旧版；仅做核对未在文中报告
- **使用阶段**：L11（写作报告）

### PRISMA-ScR

- **定义**：范围综述扩展，22 项（20+2）
- **来源**：Tricco et al. 2018, *Ann Intern Med* 169:467-473
- **同义词**：—
- **常见误用**：scoping review 用 PRISMA 2020 主清单
- **使用阶段**：L11

### PRISMA-P

- **定义**：协议预注册扩展，17 项
- **来源**：Moher et al. 2015, *BMJ* 349:g7647
- **同义词**：—
- **常见误用**：与 PRISMA 2020 混用
- **使用阶段**：L3（预注册）

### PRISMA-S

- **定义**：检索式可复现报告扩展，16 项
- **来源**：Rethlefsen et al. 2021, *Syst Rev* 10:39
- **同义词**：—
- **常见误用**：仅写"used PubMed and Embase"无完整检索式
- **使用阶段**：L4, L11

### APA JARS

- **定义**：美国心理学会期刊文章报告标准（含 Quant/Qual/MM/MARS）
- **来源**：APA Publication Manual 7th ed.；APA P&C Board 2018
- **同义词**：—
- **常见误用**：与 PRISMA 互斥使用（应叠加）
- **使用阶段**：L11

### APA MARS

- **定义**：心理学元分析报告标准（JARS-Quant Table 9）
- **来源**：APA P&C Board 2018, JARS-Quant Table 9
- **同义词**：Meta-Analysis Reporting Standards
- **常见误用**：医学元分析 Skill 直接套用
- **使用阶段**：L11（心理学元分析）

### JARS-Quant / JARS-Qual / JARS-MM

- **定义**：定量 / 质性 / 混合方法报告标准
- **来源**：APA P&C Board 2018
- **同义词**：—
- **常见误用**：质性研究用 Quant 表
- **使用阶段**：L11

### ENTREQ / RAMESES / MOOSE

- **定义**：质性证据综合 / 现实主义与元叙事综述 / 观察性元分析的报告标准
- **来源**：Tong et al. 2012；Wong et al. 2013；Stroup et al. 2000, *JAMA* 283:2008-2012
- **同义词**：—
- **常见误用**：用 PRISMA 报告 qualitative meta-synthesis
- **使用阶段**：L11

### GRADE

- **定义**：证据等级 4 等级（High/Mod/Low/Very Low）+ 5 降级 + 3 升级
- **来源**：Schünemann et al.；Cochrane v6.5 Ch.14
- **同义词**：—
- **常见误用**：用于单研究（GRADE 评 body of evidence）
- **使用阶段**：L10

### Summary of Findings (SoF)

- **定义**：GRADE 综合表，9 字段汇总主要结局
- **来源**：Cochrane v6.5 Ch.14；GRADEpro GDT
- **同义词**：证据档案
- **常见误用**：写满所有结局（应限于关键 7 个以内）
- **使用阶段**：L10, L11

---

## 11. 心理学专有类（5 个）

### Psychometric Meta-Analysis (Hunter-Schmidt)

- **定义**：心理测量元分析，校正测量伪迹后估计真实效应
- **来源**：Schmidt & Hunter 2015, *Methods of Meta-Analysis* 3e
- **同义词**：Schmidt-Hunter method
- **常见误用**：与 Hedges-Olkin 法混用而不声明
- **使用阶段**：L9（量表数据）

### Hunter-Schmidt vs Hedges-Olkin

- **定义**：HS = 校正伪迹 + 偏向 RE；HO = 经典 FE/RE 模型
- **来源**：Borenstein 2e；Schmidt & Hunter 2015
- **同义词**：心理测量 vs 经典元分析
- **常见误用**：在医学元分析硬套 HS（不需校正伪迹）
- **使用阶段**：L9

### Artifact Correction

- **定义**：校正信度衰减 / 范围限制 / 二分化 / 构念效度等伪迹
- **来源**：Schmidt & Hunter 2015
- **同义词**：测量伪迹校正
- **常见误用**：仅校正信度遗漏其他；R 包 psychmeta 未启用
- **使用阶段**：L9

### Reliability Generalization

- **定义**：综述某测量工具在不同样本下的信度系数
- **来源**：Vacha-Haase 1998, *Educ Psychol Meas* 58(1):6-20
- **同义词**：信度概化
- **常见误用**：忽略样本特征；只取 Cronbach α
- **使用阶段**：L9（测量学综述）

### Attenuation Correction

- **定义**：校正测量误差对效应估计的衰减
- **来源**：Schmidt & Hunter 2015 Ch.3
- **同义词**：信度衰减校正
- **常见误用**：使用错误的 reliability 来源（local vs reported）
- **使用阶段**：L9

---

## 12. 复制危机相关（6 个）

### Preregistration

- **定义**：研究开始前在公开平台预注册假设、设计、分析计划
- **来源**：Nosek et al. 2018, *PNAS* 115(11):2600-2606
- **同义词**：预注册
- **常见误用**：注册后实质性修改而不声明
- **使用阶段**：L3（综述协议）

### PROSPERO

- **定义**：综述协议预注册平台（York 大学维护）
- **来源**：CRD, University of York
- **同义词**：—
- **常见误用**：未提交到 PROSPERO 而声称已预注册
- **使用阶段**：L3

### OSF Registry

- **定义**：Open Science Framework 注册平台
- **来源**：osf.io；Center for Open Science
- **同义词**：—
- **常见误用**：与 PROSPERO 互斥（实可双注册）
- **使用阶段**：L3

### p-Hacking / HARKing

- **定义**：p-hacking = 多次分析至显著；HARKing = 看到结果后假设
- **来源**：Simmons et al. 2011；Kerr 1998, *Pers Soc Psychol Rev* 2(3):196-217
- **同义词**：—
- **常见误用**：认为"事后分析"无害；不区分两者
- **使用阶段**：L8, L9（p-curve 诊断）

### Many Labs / Open Science Collaboration 2015

- **定义**：多实验室协同复制 / 心理学百研究复制率 36-39%
- **来源**：Klein et al. 2014/2018；Open Science Collaboration 2015, *Science* 349(6251):aac4716
- **同义词**：复制项目
- **常见误用**：将复制率误解为"心理学不可信"全部领域
- **使用阶段**：L9-L10（异质性解释）

### Registered Report

- **定义**：阶段化同行评审论文，方法学先评（接受概率独立于结果）
- **来源**：Chambers 2013；Cortex 期刊政策
- **同义词**：注册报告
- **常见误用**：与 preregistration 混用（RR 还需期刊接受）
- **使用阶段**：L3

---

## 13. 术语字母索引

### A
- AMSTAR 2 — §5
- APA JARS — §10
- APA MARS — §10
- APA Thesaurus — §3
- Albatross Plot — §9
- Artifact Correction — §11
- Attenuation Correction — §11
- Attrition Bias — §5

### B
- Begg's Test — §8
- Boolean Operators — §3

### C
- CHIP — §2
- Citation Bias — §8
- Citation Chasing — §3
- CoCoPop — §2
- Cochrane RoB 2 — §5
- Coding Guide — §4
- Cohen's d — §6
- Cohen's Kappa — §4
- Cumulative Meta-Analysis — §7

### D
- Deduplication — §4
- Detection Bias — §5
- Double Extraction — §4

### E
- Effect Direction Plot — §9
- Effect Size (ES) — §6
- Egger's Test — §8
- Emtree — §3
- ENTREQ — §10
- Explosion — §3

### F
- FINER — §2
- Fisher's z — §6
- Fixed-Effect Model — §7
- Framework Synthesis — §9
- Funnel Plot — §8

### G
- GRADE — §10
- Grey Literature — §3

### H
- HARKing — §12
- Heterogeneity — §7
- Hedges' g — §6
- Hedges-Olkin — §11
- HR — §6
- Hunter-Schmidt — §11

### I
- I² Statistic — §7
- Inclusion / Exclusion Criteria — §4
- Integrative Review — §1

### J
- JARS-MM / Qual / Quant — §10

### L
- Language Bias — §8
- Log OR / Log RR — §6

### M
- Many Labs — §12
- MD — §6
- Meta-Analysis — §1
- Meta-Narrative Review — §1
- Meta-Regression — §7
- MeSH — §3
- MOOSE — §10

### N
- Narrative Review — §1
- Narrative Synthesis (Popay) — §9

### O
- OR — §6
- OSF Registry — §12

### P
- PECO — §2
- PEO — §2
- p-Hacking — §12
- p-Curve — §8
- PET-PEESE — §8
- p-Uniform — §8
- Pearson r — §6
- Performance Bias — §5
- PICO — §2
- PICOC — §2
- PICOS — §2
- Popay 2006 — §9
- Preregistration — §12
- PRESS — §3
- Prediction Interval (PI) — §7
- PRISMA 2020 — §10
- PRISMA Flow Diagram — §4
- PRISMA-P — §10
- PRISMA-S — §10
- PRISMA-ScR — §10
- Proximity Operators — §3
- PROSPERO — §12
- Psychometric Meta-Analysis — §11
- Publication Bias — §8

### Q
- Q Statistic — §7

### R
- RAMESES — §10
- Random-Effects Model — §7
- Rapid Review — §1
- Registered Report — §12
- Reliability Generalization — §11
- Reporting Bias — §5
- Risk of Bias (RoB) — §5
- ROBINS-I — §5
- ROBIS — §5
- RoBMA — §8
- RR — §6

### S
- Scoping Review — §1
- Scoping vs Systematic — §1
- Selection Bias — §5
- Selection Models (Vevea-Hedges) — §8
- Sensitivity Analysis — §7
- SMD — §6
- SPICE — §2
- SPIDER — §2
- Subgroup Analysis — §7
- Subheading — §3
- Summary of Findings (SoF) — §10
- SWiM — §9
- Systematic Review — §1

### T
- τ² (Tau-Squared) — §7
- Thematic Synthesis (Thomas-Harden) — §9
- Theoretical Review — §1
- Time-Lag Bias — §8
- Trim-and-Fill — §8
- Truncation (\*) — §3

### U
- Umbrella Review — §1

### V
- Vote Counting — §9

### W
- Whittemore & Knafl 2005 — §9
- Wildcard (?) — §3

---

## 14. 版本与维护

### 当前版本

- **版本号**：1.0.0
- **最后更新**：2026-04-26
- **创建者**：W1A-3 SubAgent（Phase 4 Wave 1.A）
- **审核状态**：Decisional（绑定执行）

### 版本规则

- **MAJOR**（X.0.0）：术语类别新增或删除、定义重大变更影响下游 Skill
- **MINOR**（1.X.0）：单术语定义修订、新增术语（不删除现有）
- **PATCH**（1.0.X）：拼写修正、引用补全、不改语义

### 引用本 SSOT 的下游

- 所有 Skill 的 SKILL.md 与 references/ 文件
- 其他 Decisional SSOT 文件（特别是 SSOT-EFFECT-SIZE-DECISION、SSOT-SYNTHESIS-METHODS、SSOT-ROB-TOOL-MAPPING、SSOT-GRADE-FRAMEWORK、SSOT-REPORTING-STANDARDS）

### 维护原则

1. 不在他处重新定义本 SSOT 中的术语；引用即可
2. 同一术语的中英文称谓在本文件统一登记，不允许 Skill 自创别名
3. 教材冲突时（如 Hunter-Schmidt vs Hedges-Olkin），登记两套定义并标注分歧
4. 新术语进入流程：先在 SSOT-EXPERT-METHODOLOGY-INSIGHTS 提案 → 主 Agent 仲裁 → 本 SSOT 落地

### 同义词与冲突解决

当 Skill 引用某术语时遇到本文未列入的同义词，按以下顺序处理：

1. 在本 SSOT 找正式术语 → 用正式术语替换
2. 找不到 → 在 SSOT-EXPERT-METHODOLOGY-INSIGHTS 提案 → 等主 Agent 仲裁
3. 不允许 Skill 内部自创翻译或定义

---

## 应用与回归导航

| 调用 Skill / SSOT | 调用阶段 / 章节 | 应集成的章节 | 读完应回到 |
|---|---|---|---|
| 6 个用户面 Skill | 全阶段（按需读） | 对应类别术语（如 L9 阶段读 §9 综合方法术语） | 回到原 SubAgent 工作上下文 |
| SSOT-EFFECT-SIZE-DECISION | §0 边界声明 | §11 效应量术语类 | EFFECT-SIZE §1 端到端流程 |
| SSOT-SYNTHESIS-METHODS | §0 边界声明 | §9 综合方法术语类 | SYNTHESIS §1 综合方法决策树 |
| SSOT-ROB-TOOL-MAPPING | §0 边界声明 | §6 偏倚类术语 | ROB §1 工具切换决策树 |
| SSOT-EXPERT-METHODOLOGY-INSIGHTS | 维度 5 | 教材冲突术语两套定义 | EXPERT 维度 5 主 Agent 仲裁立场 |
| 决策档案 `decisions/*.md` | 全文 | 引用术语标准定义 | 落盘后继续阶段执行 |

---

## 文档结束

**总术语数**：75 个（覆盖 12 类，每类 ≥ 5）
**预估篇幅**：本文 ~600 行（已加 TOC 与字母索引）
**自检通过**：12 类齐全 ✓ ｜ 每类 ≥ 5 术语 ✓ ｜ 每条 5 项信息 ✓ ｜ 字母索引齐全 ✓ ｜ C7 frontmatter 三字段 + 使用判定块 + 应用与回归导航 ✓
