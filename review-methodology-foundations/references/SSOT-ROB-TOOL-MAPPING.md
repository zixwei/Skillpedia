---
ssot_id: SSOT-ROB-TOOL-MAPPING
version: 1.0.0
last_updated: 2026-04-28
authority: Decisional
layer: 1.B

references:
  hard_dependencies:
    - SSOT-LIFECYCLE-12-PHASES
    - SSOT-REVIEW-TYPES
  boundary_partners: []
  weak_references:
    - SSOT-METHODOLOGY-TERMINOLOGY

cross_layer_consumers:
  - skill: systematic-review
    stage: L8
    action: 按研究设计选 RoB 工具（10 类设计 × 不同工具）
  - skill: meta-analysis
    stage: L8
    action: 联合 SR 工作流的 RoB 评估
  - skill: field-overview-review
    stage: L8 多数情形跳过
    action: 范围综述无 RoB；整合综述用质量评估代替
  - skill: field-evolution-review
    stage: L8 简化
    action: 时间维度叙述综述简化 RoB
  - skill: literature-set-review
    stage: L8
    action: 已有文献集场景的 RoB
  - skill: theoretical-review
    stage: 不适用
    action: 理论综述无 RoB
  - ssot: SSOT-PSYCHOLOGY-SUPPLEMENTS
    section: §3
    purpose: 心理学场景 RoB 工具特化映射（COSMIN/SCED Scale/RoBiNT Scale 等）
  - ssot: SSOT-GRADE-FRAMEWORK
    section: §2
    purpose: GRADE 5 降级因素中"风险偏倚"维度对接
  - ssot: SSOT-AMSTAR-2-CHECKLIST
    section: §9
    purpose: AMSTAR 2 Item 9 RoB 评估批判性审查

purpose: 按研究设计选用 RoB 工具的端到端决策树（10 类研究设计 × 18+ 工具），含完整 SQs、操作要点、Overall RoB 整合规则、心理学专属工具映射。
boundary: |
  本 SSOT 覆盖**RoB 工具选择 + 评估流程**（L8 阶段）；不覆盖证据等级（见 SSOT-GRADE-FRAMEWORK）、综述方法学自评（见 SSOT-AMSTAR-2-CHECKLIST）。
  **关键修正**：单被试设计（SCED）的 RoB 工具是 **SCED Scale 或 RoBiNT Scale**，不是 SCRIBE（SCRIBE 是单被试**报告**指南，不是 RoB 工具）— 应用 W5-5 P0-1 修正。
---

# SSOT-ROB-TOOL-MAPPING：风险偏倚评估工具映射（按研究设计）

> **使用判定**：此 SSOT 在以下任一条件成立时由综述 Skill 主动加载：
> (1) 主 Agent 在 L8 阶段需要按研究设计选用 RoB 工具（10 类设计 × 不同工具）
> (2) 心理学场景 RoB 工具特化映射（与 SSOT-PSYCHOLOGY-SUPPLEMENTS §3 联合）
> (3) 单被试设计的 RoB 工具确认（**SCED Scale / RoBiNT Scale，不是 SCRIBE — 应用 W5-5 P0-1 修正**）
> L7 提取尚未完成时不加载（必须先有研究设计字段）。

> **何时该读 / 读完回到哪**：
> - **何时该读**：主 Agent 在 L8 启动 RoB 评估读；L7 提取过程中发现新研究设计应回读
> - **读完回到哪**：回到本 Skill SKILL.md §4 L8 派发 RoB-Assessor → L10 GRADE 评估

## 目录（TOC）

- [§0 用途与读法](#0-用途与读法)
- [§1 工具切换决策树（端到端）](#1-工具切换决策树端到端)
- [§2 研究设计 × RoB 工具映射主表](#2-研究设计--rob-工具映射主表)
- [§3 Cochrane RoB 2（RCT）](#3-cochrane-rob-2rct)
- [§4 ROBINS-I（非随机干预研究）](#4-robins-i非随机干预研究)
- [§5 ROBINS-E（暴露效应观察研究）](#5-robins-e暴露效应观察研究)
- [§6 Newcastle-Ottawa Scale（NOS，队列与病例对照）](#6-newcastle-ottawa-scalenos队列与病例对照)
- [§7 JBI Critical Appraisal Checklists（13 套，全设计覆盖）](#7-jbi-critical-appraisal-checklists13-套全设计覆盖)
- [§8 AXIS（横断面）](#8-axis横断面)
- [§9 CASP（教学与初评，14 套）](#9-casp教学与初评14-套)
- [§10 QUADAS-2（诊断准确性）](#10-quadas-2诊断准确性)
- [§11 心理学专用工具集（独立章）](#11-心理学专用工具集独立章)
  - [11.1 COSMIN Risk of Bias 2.0（测量工具开发与验证）](#111-cosmin-risk-of-bias-20测量工具开发与验证)
  - [11.2 SCED Scale（单被试设计基础工具）](#112-sced-scale单被试设计基础工具)
  - [11.3 RoBiNT Scale（单被试设计高阶工具）](#113-robint-scale单被试设计高阶工具)
  - [11.4 Metapsy 心理治疗 RCT 扩展](#114-metapsy-心理治疗-rct-扩展)
  - [11.5 fMRI Reporting Guidelines / OHBM 2017](#115-fmri-reporting-guidelines--ohbm-2017)
  - [11.6 EPHPP（公共卫生干预，跨设计）](#116-ephpp公共卫生干预跨设计)
- [§12 Overall RoB 整合规则（跨工具统一框架）](#12-overall-rob-整合规则跨工具统一框架)
- [§13 与 GRADE 的对接（跨工具）](#13-与-grade-的对接跨工具)
- [§14 工具不可使用与降级回退](#14-工具不可使用与降级回退)
- [§15 与其他 SSOT 的对接](#15-与其他-ssot-的对接)
- [§16 版本与维护](#16-版本与维护)

---

## 0. 用途与读法

### 0.1 本 SSOT 的角色

本 SSOT 是**所有综述类 Skill 在风险偏倚（Risk of Bias, RoB）评估阶段（L8）的唯一权威**。所有 Skill 在评估纳入研究的偏倚时，必须按**研究设计 → 工具**的映射查询本文件，**不在 Skill 内部直接定义评估工具**。

### 0.2 适用阶段

- **L1（综述类型识别）**：本 SSOT 不直接介入，但与 SSOT-REVIEW-TYPES.md 协同——综述类型决定是否启动 RoB（如范围综述非强制）
- **L7（数据提取）**：在提取每个研究的研究设计字段时，可同时记录拟用 RoB 工具
- **L8（风险偏倚评估，本 SSOT 主战场）**：按研究设计选工具、回答 Signaling Questions、做域级判定与整体判定
- **L9（综合）**：将 RoB 结果传入综合层（如敏感性分析、subgroup by RoB）
- **L10（GRADE）**：跨研究 RoB 判定输入 GRADE 的 Risk of Bias 域（详见 SSOT-GRADE-FRAMEWORK.md）

### 0.3 读法

- **快速选工具**：读 §1（决策树）+ §2（主表）即可定位
- **完整 Signaling Questions**：进入对应工具章（§3-§11）
- **整合判定**：§12 是跨工具的统一规则
- **跨工具对接**：§13（与 GRADE）+ §15（与其他 SSOT）

### 0.4 关键术语

完整术语见 SSOT-METHODOLOGY-TERMINOLOGY.md。本文件高频使用：
- **RoB / Risk of Bias**：偏倚风险，对单个研究结果（per result）的系统性误差评估
- **Signaling Question**：信号问题，结构化引导问题，每个域 3-8 题
- **Domain**：偏倚域，工具内部按机制划分的评估单元
- **Effect of interest**：感兴趣效应，分 ITT（assignment）vs Per-Protocol（adhering）

---

## 1. 工具切换决策树（端到端）

用户从研究设计到工具的端到端流程。从顶部 Q1 开始，按答案分支前进：

```
┌─────────────────────────────────────────────────────────────────┐
│ Q1：综述类型是否要求 RoB 评估？                                    │
│  ─ 范围综述（PRISMA-ScR）→ 非强制；可选 §7 JBI / §9 CASP          │
│  ─ 叙述综述、理论综述 → 不强制；仅在判断证据质量时酌情用            │
│  ─ 系统综述、元分析、整合综述（量化部分）→ 必做 → Q2               │
└─────────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│ Q2：研究设计是什么？                                                │
│  ─ RCT（随机对照试验，含 cluster/crossover）       → §3 RoB 2     │
│      └─ 心理治疗 RCT？是 → §11.4 Metapsy 扩展（24 项）              │
│  ─ 非随机干预研究（NRSI：cohort/quasi-exp/CBA/ITS）→ §4 ROBINS-I  │
│      └─ 病例对照（case-control）？                                 │
│           是 → §6 Newcastle-Ottawa（病例对照变体）+ §4 ROBINS-I     │
│  ─ 暴露效应观察研究（环境/生活方式）              → §5 ROBINS-E    │
│  ─ 队列研究（pure cohort，非干预 NRSI）          → §6 NOS or       │
│                                                       §7 JBI Cohort│
│  ─ 横断面研究（cross-sectional）                  → §8 AXIS or     │
│                                                       §7 JBI XS    │
│  ─ 单组前后测、quasi-experimental（无对照）→ §4 ROBINS-I UBA★     │
│      └─ 干预效应 MA 与 RCT 同池 → 主推；JBI Quasi-Exp 仅学习模式   │
│  ─ 病例报告/病例系列                              → §7 JBI CR/CS   │
│  ─ 质性研究                                       → §7 JBI Qual or │
│                                                       §9 CASP Qual │
│  ─ 测量工具开发/验证（量表、问卷）                 → §11.1 COSMIN   │
│  ─ 单被试设计（SCED, n-of-1）                    → §11.2 SCED or  │
│                                                       §11.3 RoBiNT │
│  ─ 诊断试验准确性                                 → §10 QUADAS-2   │
│  ─ 神经影像研究                                   → §11.5 fMRI guide│
│  ─ 公共卫生跨设计干预                             → §11.6 EPHPP    │
│  ─ 综述（评估纳入综述）                           → AMSTAR 2 / ROBIS│
│        （详见 SSOT-AMSTAR-2-CHECKLIST.md）                         │
└─────────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│ Q3：是否多种设计混合？                                              │
│  ─ 是：每种设计**单独应用对应工具**，不混用单一工具                  │
│       综合 GRADE 时按"最低质量子集"或"分层 GRADE"处理                │
│  ─ 否：直接进入工具实施                                              │
└─────────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│ Q4：评估单元是 per result 还是 per study？                          │
│  ─ RoB 2 / ROBINS-I：per result（同一研究不同结局可能不同 RoB）     │
│  ─ NOS / JBI / AXIS：per study（整个研究一次评估）                   │
│  ─ 关键：per result 工具下，必须先选定要评估的具体结局              │
└─────────────────────────────────────────────────────────────────┘
                          │
                          ▼
              【按 §3-§11 完成域级评估 → §12 整合 → §13 进 GRADE】
```

> **★ 单组前后测 / 无对照 quasi-experimental 的工具收敛（干预效应元分析场景）**：当单组前后测研究**与 RCT 进入同一效应量池**（干预效应 MA）时，**主推 ROBINS-I 的 uncontrolled before-after 变体**（本 SSOT §4.14.2 = 对 Cochrane Handbook **Ch.25 §25.5** 的忠实转译）——理由：①它是**域式（domain-based）工具**，可直接映射 GRADE 的 Risk of Bias 域，与同池 RCT 的 RoB 2 判定同框可比；②Cochrane 官方已将 ROBINS-I 延伸到 uncontrolled before-after，非私自扩用。**JBI Quasi-Experimental Checklist（§7.2，Tufanaru et al. 2017）降为学习模式的轻量替代**（教学 / 快速初评、无 GRADE 域映射需求时用），**不作干预效应 MA 的主工具**。诚实边界与"内部编号禁外引"约定见 §4.14.2。

**心理学场景的扩展决策**（详见 SSOT-PSYCHOLOGY-SUPPLEMENTS.md §RoB）：
- 心理治疗 RCT 优先 Metapsy 扩展（§11.4），其次 RoB 2（§3）
- 心理学测量综述必用 COSMIN（§11.1）
- 行为分析、神经心理康复必用 SCED/RoBiNT（§11.2-11.3）
- 临床心理 NRSI（如药物随机化但行为干预非随机）→ ROBINS-I（§4）

---

## 2. 研究设计 × RoB 工具映射主表

| 研究设计 | 推荐主工具 | 备选工具 | 跳转 | 心理学补充 |
|---|---|---|---|---|
| RCT（含 cluster、crossover） | **Cochrane RoB 2** | Jadad（已淘汰） | §3 | Metapsy 扩展（§11.4） |
| 非随机干预研究（NRSI: cohort/quasi-exp/CBA/ITS） | **ROBINS-I** | NOS（cohort 子集） | §4 | 临床/教育干预常见 |
| 暴露效应观察研究（环境、生活方式） | **ROBINS-E** | NOS | §5 | 健康心理学跨学科 |
| 队列研究（pure observational） | **Newcastle-Ottawa Scale (Cohort)** | JBI Cohort、ROBINS-I | §6 / §7 | 流行病学心理学 |
| 病例对照研究 | **Newcastle-Ottawa Scale (Case-Control)** | JBI Case-Control | §6 / §7 | recall bias 高度警惕 |
| 横断面研究 | **JBI Cross-Sectional** | AXIS | §7 / §8 | 心理学问卷调查标配 |
| 单组前后测、Quasi-Experimental（与 RCT 同池的干预效应 MA） | **ROBINS-I uncontrolled before-after**（§4.14.2） | JBI Quasi-Experimental（学习模式轻量替代）、EPHPP | §4 / §7 / §11.6 | 心理学健康研究常见；收敛依据见 §4.14.2 / Ch.25 §25.5 |
| 病例报告 | **JBI Case Reports** | — | §7 | — |
| 病例系列 | **JBI Case Series** | — | §7 | — |
| 质性研究 | **CASP Qualitative** | JBI Qualitative、CAMELOT | §7 / §9 | 心理学健康访谈研究 |
| 测量工具开发与验证 | **COSMIN Risk of Bias 2.0** | — | §11.1 | 心理测量综述必用 |
| 单被试设计（SCED, n-of-1） | **SCED Scale** | **RoBiNT Scale** | §11.2 / §11.3 | 行为分析、神经康复必备 |
| 神经影像研究 | **fMRI Reporting Guidelines** | OHBM 2017 / TRIPOD-AI | §11.5 | 认知神经科学 |
| 诊断准确性研究 | **QUADAS-2** | QUADAS-C、QUADAS-3（开发中） | §10 | — |
| 经济评价 | **JBI Economic Evaluations** | — | §7 | — |
| 公共卫生跨设计干预 | **EPHPP** | ROBINS-I | §11.6 | — |
| 文本/意见/观点 | **JBI Text and Opinion** | — | §7 | — |
| 综述（评估其他综述） | **AMSTAR 2** | ROBIS | 见 SSOT-AMSTAR-2-CHECKLIST.md | APA 期刊倾向 AMSTAR 2 |

**主表使用原则**：
1. **优先 RoB 2/ROBINS-I**：Cochrane Handbook v6.5 已将这两个工具作为 RCT/NRSI 评估首选；NOS 等"前代工具"已被相对替代，但期刊编辑可能仍接受
2. **不混合单工具**：多设计综述对每种设计独立应用对应工具，禁止"用一个工具覆盖所有"
3. **per result vs per study**：RoB 2、ROBINS-I、ROBINS-E、QUADAS-2 是 per result（每个结局/研究问题一次），其他多为 per study

---

## 3. Cochrane RoB 2（RCT）

### 3.1 基本信息

- **完整名称**：Risk of Bias 2.0 tool for randomized trials
- **核心引用**：Sterne JAC, Savović J, Page MJ, et al. RoB 2: a revised tool for assessing risk of bias in randomised trials. *BMJ* 2019;366:l4898. PMID: 31462531
- **官方网址**：[https://www.riskofbias.info/welcome/rob-2-0-tool](https://www.riskofbias.info/welcome/rob-2-0-tool)
- **Cochrane Handbook 章节**：v6.5 Ch.8（含 cluster Ch.23 §23.1、crossover Ch.23 §23.2 变体）
- **适用范围**：随机对照试验（RCTs），含 individually-randomized parallel-group / cluster-randomized / crossover
- **关键创新**：per result 评估（不是 per study）；引入 Signaling Questions；明确算法；区分 ITT 效应 vs Per-Protocol 效应

### 3.2 5 个核心结构原则（Cochrane v6.5 Ch.8 §8.1）

1. **Per-result evaluation**：评估单一 trial result（不是整个 trial）。同一 trial 的不同 outcome 可能有不同 RoB
2. **Fixed set of domains**：不能添加新 domain；不能跳过 domain
3. **Signaling Questions 引导**：每个 domain 的判断由一系列结构化问题驱动
4. **Algorithm-based proposed judgement**：算法给出 proposed judgement，作者可基于充分理由 override
5. **Three levels**：Low / Some Concerns / High（不再用 'unclear'）

### 3.3 Signaling Questions 回答规则（Cochrane v6.5 Ch.8 §8.2.3）

5 个回答选项的精确含义：

| 选项 | 含义 | 何时用 |
|---|---|---|
| **Yes (Y)** | 有 firm 证据 | 已有清晰证据，不需推断 |
| **Probably Yes (PY)** | 推断为 Yes | 缺乏直接证据，但其他线索支持 |
| **Probably No (PN)** | 推断为 No | 缺乏直接证据，但有线索表明否 |
| **No (N)** | 有 firm 证据 | 已有清晰证据，不需推断 |
| **No Information (NI)** | 无信息 | 真正无任何线索可推断 |
| **Not Applicable (NA)** | 不适用 | 仅当前一题答案使本题无意义 |

**关键规则**：
1. Yes / Probably Yes 在算法中**等价**；No / Probably No 等价
2. 每题应**独立回答**，不应让一题答案影响另一题（除非通过 algorithm 决定是否触发后续题）
3. **No Information 的两种含义**：
   - 题目在"识别问题"（如"是否 deviated"）→ NI = no evidence of problem → 不增加 concern
   - 题目在"应该报告的内容"（如"是否 lost to follow-up"）→ NI = absence raises concern
4. **'Risk' 应理解为 'risk of material bias'**——concern 仅在可能影响结论可靠性时表达
5. **Free text 必须支撑判断**：每题答案需附直接 quote from study report（Cochrane Reviews 强制）

### 3.4 Effect of Interest（ITT vs Per-Protocol，Cochrane v6.5 Ch.8 §8.2.2）

| Effect | 定义 | 适用决策问题 |
|---|---|---|
| **Effect of assignment ('intention-to-treat')** | 评估 randomized 时分配 intervention 的因果效应（不论实际接受） | "是否推荐这个 intervention？" — 卫生政策视角 |
| **Effect of adhering to intervention ('per-protocol')** | 评估按 protocol 完整执行的因果效应 | "是否按方案吃药？" — 个体患者决策视角 |

**默认**：大多数 systematic review 首选 ITT effect。

**当作者目标是 ITT effect 时，按以下顺序选 trial 中的分析结果**：
1. Full ITT analysis（含所有 randomized，对 missing 用 imputation）
2. Modified ITT (mITT)：含所有 randomized 但排除 missing outcomes
3. 'as-treated' / naive 'per-protocol' analysis（最不优）

**Per-protocol effect 的两个常见错误**：
- **'as-treated' analysis**：按实际接受的 intervention 分组（即使与随机分组不同）→ 严重偏倚
- **Naive 'per-protocol' analysis**：仅分析 adhering 的参与者 → 严重偏倚

正确的 per-protocol effect 估计需要 modern statistical methods（Hernán & Robins 2017），如 instrumental variables。

### 3.5 Domain 1：Bias Arising from the Randomization Process（Cochrane v6.5 Ch.8 §8.3）

**完整 Signaling Questions**：

- **1.1** Was the allocation sequence random?
- **1.2** Was the allocation sequence concealed until participants were enrolled and assigned to interventions?
- **1.3** Did baseline differences between intervention groups suggest a problem with the randomization process?

**操作要点**：

对 1.1（sequence generation）：
- "Random" 包括：simple、blocked、stratified、minimization
- Minimization 通常包含 random element（Brown et al 2005, Clark et al 2016）
- **不是 "random"**：alternation、按 day of admission、按 birth date

对 1.2（allocation concealment）：
- 关键：分配序列在 enrolment 时**不能被参与者或 trial personnel 预知**
- 不要混淆 allocation concealment 与 blinding（前者发生在 assignment 之前，后者在之后）
- 失效情况：(1) Deterministic rules known to recruiters；(2) Sequence visible；(3) Predictable from previous assignments

对 1.3（baseline differences）：
- 关键概念：**chance imbalances are not bias**
- 警惕：baseline imbalance + 数量很小 → 可能是 randomization 失败（如 selective enrolment）

**判定算法**：

| 判定 | 条件 |
|---|---|
| **Low** | 1.1 = Y/PY 且 1.2 = Y/PY 且 1.3 = N/PN |
| **Some Concerns** | 满足 Low 部分条件，但不全；OR 1.2 = NI 且 1.3 = N/PN |
| **High** | 1.2 = N/PN（明确分配未隐藏）；OR 1.2 = NI 且 1.3 = Y/PY |

### 3.6 Domain 2：Bias Due to Deviations from Intended Interventions（Cochrane v6.5 Ch.8 §8.4）

⚠️ **Domain 2 评估路径完全取决于 Effect of Interest**（ITT vs PP）。

**关键定义**：
- **Intended interventions** = trial protocol 中规定的 interventions
- **Deviations** = additional interventions inconsistent with protocol、failure to implement、non-adherence
- **Non-protocol interventions** = trial 中未规定但参与者可能接受的 interventions

#### ITT 路径下的 Signaling Questions（5-7 题主路径）

**Part 1：意识 / Blinding**
- **2.1** Were participants aware of their assigned intervention during the trial?
- **2.2** Were carers and people delivering the interventions aware of participants' assigned intervention during the trial?

**Part 2（仅当 2.1 或 2.2 = Y/PY/NI 时进入）**
- **2.3** Were there deviations from the intended intervention that arose **because of the trial context**?
- **2.4** [If 2.3 = Y/PY] Were these deviations likely to have affected the outcome?
- **2.5** [If 2.4 = Y/PY/NI] Were these deviations from intended intervention balanced between groups?
- **2.6** Was an appropriate analysis used to estimate the effect of assignment to intervention?
- **2.7** [If 2.6 = N/PN/NI] Was there potential for a substantial impact (on the result) of the failure to analyse participants in the group to which they were randomized?

**关于 2.3（"because of trial context"）**：考虑的 deviations 仅是同时满足三条件：
1. Inconsistent with the trial protocol
2. Arise because of the experimental context
3. Influence the outcome

例：unblinded study 中，control 组患者寻求 experimental intervention → 这是因 trial context 引发的 deviation。
反例：患者因副作用主动停药 → 这是 patient choice，**不是**因 trial context 引发（不需在 ITT 评估中考虑）。

#### Per-Protocol 路径的 Signaling Questions（替代 Part 2）

- **2.3'** [If applicable] Were important non-protocol interventions balanced across intervention groups?
- **2.4'** [If applicable] Were there failures in implementing the intervention that could have affected the outcome?
- **2.5'** [If applicable] Was there non-adherence to the assigned intervention regimen that could have affected participants' outcomes?
- **2.6'** [If 2.3'-2.5' indicate problems] Was an appropriate analysis used to estimate the effect of adhering to the intervention?

**关键操作**：appropriate analysis for PP 通常需要 instrumental variables 或 g-methods。

#### 判定算法（操作版）

**ITT 路径**：

| 判定 | 条件 |
|---|---|
| **Low** | (2.1=N/PN 且 2.2=N/PN) 即 blinded；OR 满足其他无偏倚的复杂条件 |
| **Some Concerns** | non-trivial deviations 但不太可能严重影响结果；OR appropriate analysis 但有不确定 |
| **High** | 2.4 = Y/PY 且 2.5 = N/PN（deviations affecting outcome 且不平衡）；OR 2.6 = N/PN/NI 且 2.7 = Y/PY（inappropriate analysis 且 substantial impact） |

完整决策树详见 [www.riskofbias.info](https://www.riskofbias.info) supplementary documentation。

### 3.7 Domain 3：Bias Due to Missing Outcome Data（Cochrane v6.5 Ch.8 §8.5）

**完整 Signaling Questions**：

- **3.1** Were data for this outcome available for all, or nearly all, participants randomized?
- **3.2** [If 3.1 = N/PN/NI] Is there evidence that the result was not biased by missing outcome data?
- **3.3** [If 3.2 = N/PN] Could missingness in the outcome depend on its true value?
- **3.4** [If 3.3 = Y/PY/NI] Is it likely that missingness in the outcome depended on its true value?

**关键概念：不存在 "safe threshold"（Cochrane v6.5 Ch.8 §8.5.2）**

> *"Unfortunately, there is no sensible threshold for 'small enough' in relation to the proportion of missing outcome data."*

不要按 missing 比例机械判断。需考虑：missingness 是否依赖 true value、组间是否平衡、missing 的 reasons。

**间接证据（Indirect Evidence of Bias）**：
1. 不同 missing 比例（experimental vs comparator）→ 提示 bias
2. 不同的 missing 原因（如 control 组退出原因是"病情恶化"，experimental 组是"症状好转"）→ 强提示

**判定算法**：

| 判定 | 条件 |
|---|---|
| **Low** | 3.1 = Y/PY；OR 3.2 = Y/PY |
| **Some Concerns** | 3.1 = N/PN/NI 且 3.2 = N/PN 且 3.3 = N/PN；OR 3.4 = N/PN |
| **High** | 3.4 = Y/PY |

### 3.8 Domain 4：Bias in Measurement of the Outcome（Cochrane v6.5 Ch.8 §8.6）

**完整 Signaling Questions**：

- **4.1** Was the method of measuring the outcome inappropriate?
- **4.2** Could measurement or ascertainment of the outcome have differed between intervention groups?
- **4.3** [If 4.1 = N/PN 且 4.2 = N/PN/NI] Were outcome assessors aware of the intervention received by study participants?
- **4.4** [If 4.3 = Y/PY/NI] Could assessment of the outcome have been influenced by knowledge of intervention received?
- **4.5** [If 4.4 = Y/PY/NI] Is it likely that assessment of the outcome was influenced by knowledge of intervention received?

**5 个核心评估维度**：
1. Method appropriateness
2. Differential measurement（组间是否同方法？）
3. Outcome assessor identity（Participant / Provider / Independent）
4. Blinding of outcome assessor
5. Influence by knowledge

**按 outcome type 的偏倚风险（Cochrane v6.5 Ch.8 Table 8.6.a）**：

| Outcome 类型 | 例 | Outcome assessor | 知情后偏倚风险 |
|---|---|---|---|
| Participant-reported | pain, nausea, QOL | Participant | Potentially → 至少 Some Concerns；很可能 → High |
| Observer-reported, no judgement | all-cause mortality | Observer | Not likely（客观） |
| Observer-reported, with judgement | X-ray reading, MI diagnosis | Observer | Potentially → 至少 Some Concerns；很可能 → High |
| Decisions by intervention provider | hospitalization, ventilation discharge | Care provider | **Likely** → 特别高风险 |
| Composite outcomes | major adverse cardiac events | Any | 评估时考虑 component 比例 + 最有影响 component 的 RoB |

**判定算法**：

| 判定 | 条件 |
|---|---|
| **Low** | 4.1 = N/PN 且 4.2 = N/PN 且 4.3 = N/PN |
| **Some Concerns** | 满足部分但不全条件；OR 4.4 = N/PN |
| **High** | 4.5 = Y/PY |

### 3.9 Domain 5：Bias in Selection of the Reported Result（Cochrane v6.5 Ch.8 §8.7）

**完整 Signaling Questions**：

- **5.1** Were the data that produced this result analysed in accordance with a pre-specified analysis plan that was finalised before unblinded outcome data were available for analysis?
- **5.2** [If 5.1 = N/PN/NI] Is the numerical result being assessed likely to have been selected, on the basis of the results, from multiple eligible outcome measurements (e.g. scales, definitions, time points) within the outcome domain?
- **5.3** [If 5.1 = N/PN/NI] Is the numerical result being assessed likely to have been selected, on the basis of the results, from multiple eligible analyses of the data?

**3 个关键概念区分**：
- **Outcome domain**：兴趣的 state/endpoint（如 depression）
- **Outcome measurement**：具体测量（如 Hamilton scale at 6 weeks）
- **Outcome analysis**：具体分析（如 6-week change vs baseline 比较两组）

⚠️ Domain 5 **不涵盖 selective non-reporting**（即整个 outcome domain 不报告）→ 这在 synthesis 层面（Ch.13）处理。

**三种 Selective reporting**：
1. Selective reporting of outcome domain → **不在 Domain 5**，转 Ch.13
2. Selective reporting of outcome measurement（多个 measurement 选最有利）
3. Selective reporting of analysis（多个 analysis 选最有利）

**判定算法**：

| 判定 | 条件 |
|---|---|
| **Low** | 5.1 = Y/PY；OR 5.2 + 5.3 都是 N/PN |
| **Some Concerns** | 5.1 = N/PN/NI 且 5.2 或 5.3 = NI；OR 5.2 或 5.3 = PY |
| **High** | 5.2 或 5.3 = Y |

### 3.10 Overall Risk of Bias 整合（Cochrane v6.5 Ch.8 §8.2.4 Table 8.2.b）

| Overall RoB | 准则 |
|---|---|
| **Low risk of bias** | 所有 domains = Low |
| **Some concerns** | 至少 1 domain = Some concerns，且无任何 domain = High |
| **High risk of bias** | 至少 1 domain = High；OR Multiple domains = Some concerns 严重影响结果可信度 |

**关键操作规则**：
1. **Severity propagates upward**：单一 domain 的 High → 整体至少 High（通常）
2. **可 override**：若单 domain 的 High 不构成 material concern → 可降级为 Some Concerns，需说明理由
3. **'multiple Some concerns → High'**：当多 domain 累积起来严重影响信任度时，可整体判 High
4. **严格"least favourable"原则**：原则上 overall 至少与最差 domain 一致

### 3.11 Direction of Bias（可选评估，Cochrane v6.5 Ch.8 §8.2.3 末尾）

每个 domain 和 overall 可选评估 bias 方向：
- **Towards null**（向无效应）：如 large switching → 削弱 PP effect
- **Towards / against the experimental intervention**：如 manipulation of randomization、selective reporting

无清晰方向 rationale 时**留空**（不要猜测）。

### 3.12 Cluster-randomized 与 Crossover Trials 变体（Cochrane v6.5 Ch.23）

**Cluster-randomized 额外考虑（Ch.23 §23.1）**：
1. Identification/recruitment of participants within clusters → 选择偏倚
2. Loss of clusters（不只是 participants）
3. Deviations from cluster-level intervention（cluster contamination）
4. Analysis appropriate for cluster design（必须 account for clustering）

**Crossover 额外考虑（Ch.23 §23.2）**：
1. Carry-over effects（washout 不充分）
2. Period effects（第一期 vs 第二期）
3. Order effects（与 sequence 关联）

### 3.13 RoB 2 配套软件与资源

- **RoB 2 Excel template**: [https://www.riskofbias.info](https://www.riskofbias.info)
- **RevMan Web**：Cochrane 综述的官方工具
- **robvis**：R package + Web app，绘 traffic-light plot

### 3.14 RoB 2 不涵盖的内容

明确不在 RoB 2 评估范围（须在 synthesis 层面处理）：
1. Selective non-reporting of entire outcomes → Ch.13 (ROB-ME)
2. Publication bias → Ch.13
3. Conflicts of interest → Ch.7 §7.8（间接进入 RoB 评估）
4. External validity / generalizability → Ch.14 (GRADE indirectness)
5. Imprecision → Ch.14 (GRADE imprecision)

### 3.15 完整 RoB 2 评估 Workflow（8 步）

```
STEP 1: 选择要评估的 result（不是整个 trial!）
        推荐：选 Summary of Findings 表中的 7 个核心 outcomes（MECIR C52）
STEP 2: 明确 effect of interest（ITT 默认 or PP 少数情况）
STEP 3: 双人独立评估（MECIR C53 Mandatory）
STEP 4: 按 5 个 Domain 顺序评估（D1 → D2 → D3 → D4 → D5）
STEP 5: 每 Domain：回答 SQs → 算法 produces proposed judgement → Free text 提供 supporting quotes → Reviewers verify; override if justified
STEP 6: Overall RoB judgement（'least favourable' 规则 + 必要时 override）
STEP 7: Optional - direction of bias
STEP 8: Present in review（Traffic-light plot per study + Forest plot 上叠加 RoB）
```

---

## 4. ROBINS-I（非随机干预研究）

### 4.1 基本信息

- **完整名称**：Risk Of Bias In Non-randomized Studies of Interventions
- **原始引用**：Sterne JA, Hernán MA, Reeves BC, et al. ROBINS-I: a tool for assessing risk of bias in non-randomised studies of interventions. *BMJ* 2016;355:i4919. PMID: 27733354
- **V2 引用**：Higgins JPT, Morgan RL, Rooney AA, et al. ROBINS-I V2 (Nov 2024). [https://www.riskofbias.info/welcome/robins-i-v2](https://www.riskofbias.info/welcome/robins-i-v2)
- **官方网址**：[https://www.riskofbias.info/welcome/robins-i](https://www.riskofbias.info/welcome/robins-i)
- **Cochrane Handbook 章节**：v6.5 Ch.25
- **适用范围**：非随机干预研究（NRSI）—— follow-up（队列）/ uncontrolled before-after（含 ITS）/ controlled before-after（含 CITS）三种变体
- **不适用情境**：暴露效应研究（用 ROBINS-E）；RCT（用 RoB 2）；诊断准确性（用 QUADAS-2）；病例报告/系列（无对照、无暴露分类）

### 4.2 必备能力（Cochrane v6.5 Ch.25 §25.1）

> "Evaluating risk of bias in results of NRSI requires both methodological and content expertise. ... the participation of both methodologists with experience in the relevant study designs or design features, and health professionals with knowledge of prognostic factors that influence intervention decisions for the target patient or population group, is recommended."

**操作守则**：评估团队必须包含**方法学专家 + 内容/临床专家**，缺一不可。

### 4.3 Target Trial 核心概念（Cochrane v6.5 Ch.25 §25.1.1, §25.3.2）

**定义**：把每个 NRSI 看作"试图模仿（emulate）一个假想的实用随机试验（pragmatic randomized trial）"——这就是 **Target Trial**。

> *"We define bias as the systematic difference between the study results obtained from an NRSI and a pragmatic randomized trial (both with a very large sample size), addressing the same question and conducted on the same participant group, that had no flaws in its conduct."*

**三个规范化步骤**：

**Step 1**：在协议阶段列出**混杂域与共同干预**（§25.3.1）
- **Confounding domains**：影响干预选择且预测结局的预干预预后因子（年龄、严重程度、共病等）
- **Co-interventions**：参与者在指定干预之后/同时接受的其他干预/暴露
- **必须在协议中预先指定**

**Step 2**：明确 target trial 的干预定义（§25.3.2）

**Step 3**：明确感兴趣的效应（§25.3.3）

| 效应类型 | RCT 中的对应 | NRSI 中的对应 |
|---|---|---|
| Effect of assignment to intervention | ITT effect | "prescribing" 或 "starting" 实验干预 vs 对照 |
| Effect of adhering to intervention | Per-protocol effect | "starting and adhering to" 实验干预 vs 对照 |

**实战影响**：
- 若 effect of interest = assignment：**post-baseline deviations 不应导致偏倚**（除非是研究者偏倚行动）
- 若 effect of interest = adhering：必须考虑 post-baseline deviations、co-interventions 不平衡、依从性

### 4.4 三阶段 7 域结构（Cochrane v6.5 Ch.25 §25.3.4 Table 25.3.a）

| 阶段 | 偏倚域 | 类别 |
|---|---|---|
| **Pre-intervention** | 1. Bias due to confounding | Confounding |
|  | 2. Bias in selection of participants into the study | Selection |
| **At-intervention** | 3. Bias in classification of interventions | Information |
| **Post-intervention** | 4. Bias due to deviations from intended interventions | Confounding |
|  | 5. Bias due to missing data | Selection |
|  | 6. Bias in measurement of the outcome | Information |
|  | 7. Bias in selection of the reported result | Reporting |

**响应选项**：每题答 Yes / Probably yes / Probably no / No / No information。
**域级判定**：Low / Moderate / Serious / Critical / No information（5 等级，比 RoB 2 多 1 级）。

### 4.5 Domain 1：Bias Due to Confounding（混杂偏倚）

**完整 Signaling Questions**（Cochrane v6.5 Ch.25 §25.4 Table 25.4.a）：

- **1.1** Is there potential for confounding of the effect of intervention in this study?
- **1.2** Was the analysis based on splitting participants' follow up time according to intervention received?
- **1.3** [If 1.2 = Y/PY] Were intervention discontinuations or switches likely to be related to factors prognostic for the outcome?
- **1.4** Did the authors use an appropriate analysis method that controlled for all the important confounding domains?
- **1.5** [If 1.4 = Y/PY] Were confounding domains that were controlled for measured validly and reliably by the variables available in this study?
- **1.6** Did the authors control for any post-intervention variables that could have been affected by the intervention?
- **1.7** Did the authors use an appropriate analysis method that controlled for all the important confounding domains and for time-varying confounding?
- **1.8** [If 1.7 = Y/PY] Were the confounding domains that were controlled for measured validly and reliably by the variables available in this study?

**关键概念**：
- **Residual confounding**：混杂域被测但测得不准、或建模不当
- **Unmeasured confounding**：混杂域完全未测或未控制（通常无法完全排除）
- **Time-varying confounding**：post-baseline 因子影响 post-baseline 干预；要求 g-methods
- **Treatment-confounder feedback**：post-baseline 预后因子被干预影响 → 传统调整不适用

**判定算法**：

```
1.1（是否存在混杂可能？）
├── N/PN（不存在） → Low
└── Y/PY → 进入 1.2
    ├── 时间分割分析（1.2 = Y/PY）
    │   ├── 1.7 = Y/PY 且 1.8 = Y/PY 且 1.3 = N/PN → Low/Moderate
    │   ├── 1.7 = Y/PY 且 1.8 = Y/PY 且 1.3 = Y/PY → Moderate
    │   ├── 1.7 = N/PN（time-varying 未处理） → Serious
    │   └── 1.7 = NI → No information
    └── 非时间分割（1.2 = N/PN）
        ├── 1.4 = Y/PY 且 1.5 = Y/PY 且 1.6 = N/PN → Low（comparable to RCT）or Moderate
        ├── 1.4 = Y/PY 但 1.5 = PN/N → Moderate / Serious
        ├── 1.4 = N/PN（重要混杂未控制） → Serious
        ├── 1.6 = Y/PY（控制了 post-intervention 变量） → Serious / Critical（over-adjustment）
        └── 1.4 = NI → No information
```

**实战守则**：
- 默认假设：因 unmeasured confounding 极少能完全排除 → 多数 follow-up NRSI 至少 Moderate
- 仅一两个混杂域被控制 → Serious
- 控制了 post-intervention 变量（违反时序原则） → Serious 或 Critical
- 使用传统 Cox/Poisson 而非 g-methods 处理时间-变化混杂 → Serious

### 4.6 Domain 2：Bias in Selection of Participants（参与者选择偏倚）

**完整 Signaling Questions**：

- **2.1** Was selection of participants into the study (or into the analysis) based on participant characteristics observed after the start of intervention?
- **2.2** [If 2.1 = Y/PY] Were the post-intervention variables that influenced selection likely to be associated with intervention?
- **2.3** [If 2.2 = Y/PY] Were the post-intervention variables that influenced selection likely to be influenced by the outcome or a cause of the outcome?
- **2.4** Do start of follow-up and start of intervention coincide for most participants?
- **2.5** [If 2.2-2.3 = Y/PY 或 2.4 = N/PN] Were adjustment techniques used that are likely to correct for the presence of selection biases?

**关键示例**：
- **Inception bias / lead time bias**：研究只包含已经接受干预一段时间的 prevalent users，而非从干预起始随访 → 漏掉早期事件
- **Live-birth bias**（Hernán 2002）：研究妊娠期叶酸补充与神经管缺陷，仅纳入活产案例 → 选择本身与干预和结局都相关 → Serious

**判定算法**：

```
2.1
├── N/PN → 检查 2.4
│   ├── Y/PY → Low/Moderate
│   └── N/PN → 进入 2.5
│       ├── Y/PY → Moderate
│       └── N/PN/NI → Serious
└── Y/PY → 进入 2.2
    ├── N/PN → Low/Moderate
    └── Y/PY → 进入 2.3
        ├── N/PN → Moderate
        └── Y/PY → 进入 2.5
            ├── Y/PY → Moderate
            └── N/PN/NI → Serious 或 Critical
```

### 4.7 Domain 3：Bias in Classification of Interventions（干预分类偏倚）

**完整 Signaling Questions**：

- **3.1** Were intervention groups clearly defined?
- **3.2** Was the information used to define intervention groups recorded at the start of the intervention?
- **3.3** Could classification of intervention status have been affected by knowledge of the outcome or risk of the outcome?

**关键概念**：
- **Non-differential misclassification**：错分与结局无关 → 通常使效应估计偏向无效
- **Differential misclassification**：错分与结局相关 → 偏倚方向不确定
- **Recall bias**：病例对照研究中常见

**判定算法**：

```
3.1 = N/PN（干预定义不清楚） → Serious
3.1 = Y/PY → 进入 3.2
    ├── 3.2 = Y/PY（基线时记录） → 进入 3.3
    │   ├── 3.3 = N/PN → Low
    │   ├── 3.3 = Y/PY → Serious（differential misclassification）
    │   └── 3.3 = NI → No information
    └── 3.2 = N/PN（事后回顾性记录） → 进入 3.3
        ├── 3.3 = N/PN → Moderate（non-differential）
        ├── 3.3 = Y/PY → Serious / Critical
        └── 3.3 = NI → No information
```

### 4.8 Domain 4：Bias Due to Deviations from Intended Interventions（计划干预偏离）

**完整 Signaling Questions**：

- **4.1** Were there deviations from the intended intervention beyond what would be expected in usual practice?
- **4.2** [If 4.1 = Y/PY] Were these deviations from intended intervention unbalanced between groups and likely to have affected the outcome?
- **4.3** Were important co-interventions balanced across intervention groups?
- **4.4** Was the intervention implemented successfully for most participants?
- **4.5** Did study participants adhere to the assigned intervention regimen?
- **4.6** [If 4.3-4.5 = N/PN] Was an appropriate analysis used to estimate the effect of starting and adhering to the intervention?

**判定算法依赖 effect of interest**：

**情境 A：effect of interest = assignment（ITT-类）**——仅评估 4.1-4.2

```
4.1 = N/PN → Low
4.1 = Y/PY → 进入 4.2
    ├── 4.2 = N/PN → Low/Moderate
    └── 4.2 = Y/PY → Serious
```

> Cochrane v6.5 Ch.25 §25.3.3：*"When the effect of interest is that of assignment to the intervention ... risk-of-bias assessments need not be concerned with post-baseline deviations from intended interventions that reflect the natural course of events. ... Observational studies estimating the effect of assignment to intervention from routine data should therefore have no concerns about post-baseline deviations from intended interventions."*

**情境 B：effect of interest = adhering（per-protocol-类）**——评估 4.3-4.6

```
4.3 + 4.4 + 4.5 三者都 Y/PY → Low/Moderate
一项 N/PN → 进入 4.6
    ├── 4.6 = Y/PY → Moderate
    └── 4.6 = N/PN/NI → Serious
多项 N/PN → 进入 4.6
    ├── 4.6 = Y/PY → Moderate / Serious（依严重程度）
    └── 4.6 = N/PN → Serious / Critical
```

### 4.9 Domain 5：Bias Due to Missing Data（缺失数据偏倚）

**完整 Signaling Questions**：

- **5.1** Were outcome data available for all, or nearly all, participants?
- **5.2** Were participants excluded due to missing data on intervention status?
- **5.3** Were participants excluded due to missing data on other variables needed for the analysis?
- **5.4** [If 5.1 = N/PN 或 5.2-5.3 = Y/PY] Are the proportion of participants and reasons for missing data similar across interventions?
- **5.5** [If 5.1 = N/PN 或 5.2-5.3 = Y/PY] Is there evidence that results were robust to the presence of missing data?

**关键阈值**：
- "All or nearly all"：通常 ≥ 95% 数据可用
- "Similar across interventions"：组间缺失率相差通常 < 10% 视为相似
- > 50% 缺失 + 缺失模式与结局相关 → Critical 风险

**判定算法**：

```
5.1 + 5.2 + 5.3 全部完美：5.1=Y/PY, 5.2=N/PN, 5.3=N/PN → Low

存在缺失（5.1=N/PN 或 5.2/5.3=Y/PY）→ 进入 5.4
├── 5.4 = Y/PY（缺失模式跨组相似） → Moderate
└── 5.4 = N/PN → 进入 5.5
    ├── 5.5 = Y/PY（敏感性分析显示稳健） → Moderate
    └── 5.5 = N/PN（敏感性分析显示不稳健或未做） → Serious / Critical
```

### 4.10 Domain 6：Bias in Measurement of Outcomes（结局测量偏倚）

**完整 Signaling Questions**：

- **6.1** Could the outcome measure have been influenced by knowledge of the intervention received?
- **6.2** Were outcome assessors aware of the intervention received by study participants?
- **6.3** Were the methods of outcome assessment comparable across intervention groups?
- **6.4** Were any systematic errors in measurement of the outcome related to intervention received?

**关键判定要点**：
- **客观结局**（如全因死亡、客观实验室指标）：6.1 通常 N/PN → Low
- **主观结局**（如自报疼痛、临床医生判断的"康复"）：6.1 通常 Y/PY → 必须评估盲法
- **NRSI 中的盲法**：通常不可行或未实施

**判定算法**：

```
6.1 = N/PN（不可能受影响） → Low
6.1 = Y/PY → 进入 6.2
    ├── 6.2 = N/PN（盲法） → 进入 6.3
    │   ├── 6.3 = Y/PY → 进入 6.4
    │   │   ├── 6.4 = N/PN → Low/Moderate
    │   │   └── 6.4 = Y/PY → Serious
    │   └── 6.3 = N/PN → Serious
    └── 6.2 = Y/PY（非盲） → 进入 6.3 + 6.4
        ├── 6.3 = Y/PY 且 6.4 = N/PN → Moderate
        └── 6.3 = N/PN 或 6.4 = Y/PY → Serious / Critical
```

### 4.11 Domain 7：Bias in Selection of the Reported Result（报告结果选择偏倚）

**完整 Signaling Questions**：

- **7.1** Is the reported effect estimate likely to be selected, on the basis of the results, from multiple outcome measurements within the outcome domain?
- **7.2** Is the reported effect estimate likely to be selected, on the basis of the results, from multiple analyses of the intervention-outcome relationship?
- **7.3** Is the reported effect estimate likely to be selected, on the basis of the results, from different subgroups?

**关键概念**：
- Selection of the outcome measure / Selection of the analysis / Selective reporting of subgroups

**判定算法**：

```
7.1, 7.2, 7.3 全部 N/PN → Low
任一 = PY → Moderate
任一 = Y → Serious
多项 = Y → Critical
任一 = NI → No information
```

**实战守则**：NRSI 多无预注册协议，**默认对 NRSI 应保持高度怀疑** → 通常 Moderate。

### 4.12 域级判定（Cochrane v6.5 Ch.25 §25.3.4 Table 25.3.b）

| 域级判定 | 解读 |
|---|---|
| **Low** | The study is comparable to a well-performed randomized trial with regard to this domain. |
| **Moderate** | Sound for a non-randomized study but cannot be considered comparable to a well-performed randomized trial. |
| **Serious** | Some important problems in this domain. |
| **Critical** | Too problematic to provide any useful evidence on the effects of intervention. |
| **No information** | No information to base a judgement. |

**操作守则**：
- 多数 NRSI 在 confounding / selection 域至少 Moderate
- Pre-intervention 域几乎不可能 Low；Post-intervention 域更有可能与 RCT 相当

### 4.13 整体判定（Cochrane v6.5 Ch.25 §25.3.5 Table 25.3.c）

| Overall RoB | 标准 |
|---|---|
| **Low** | 所有域均 Low |
| **Moderate** | 所有域均 Low 或 Moderate |
| **Serious** | 至少一个域 Serious，且无任何域 Critical |
| **Critical** | 至少一个域 Critical |

**Take-the-Worst 原则**：整体判定**不会优于任何一个域的最差判定**。

**Override 机制**：仅在明确论证某域问题不足以影响整体的情况下 override，必须附详细理由。

**Multiple Moderate 升级规则**：多个 Moderate 可考虑整体 Serious；多个 Serious 可考虑整体 Critical。

**Critical 处理**：
- **Critical 研究不应纳入合成**
- 即使纳入，需在 GRADE 中标记为 extremely serious limitations（降 3 级）
- 在敏感性分析中可作"最差情境"

### 4.14 三种 ROBINS-I 变体

#### 4.14.1 Follow-up Studies（标准版本，Ch.25 §25.4）

适用：队列研究、非随机对照试验、routine data 分析、回顾性队列。
- 7 域全部适用
- Confounding 包含 baseline + time-varying

#### 4.14.2 Uncontrolled Before-After / ITS（Ch.25 §25.5）

> **⚠ 内部编号，禁止外引**：`§4.14.2` 是本 SSOT 的**库内导航编号**，不是任何工具或指南的正式条款号。**正文写作与审稿答复中永不引用内部编号 §4.14.2**——只引用其对应的**公开出处 Cochrane Handbook Ch.25 §25.5**（章作者 Sterne et al.，见 §4.1；§25.5 标题 = "Risk of bias in uncontrolled before-after studies (including interrupted time series)"）。
>
> **诚实边界（本变体的使用依据）**：ROBINS-I 工具**自身文档的 ambit 是比较性 NRSI**（有对照组的非随机干预研究）；将其用于 **uncontrolled before-after（单组、无并行对照）** 的依据 = **Cochrane Handbook Ch.25 §25.5 的框架延伸**——Cochrane 官方已把 ROBINS-I 显式延伸到 uncontrolled before-after（含 ITS，见 §4.1「适用范围」三变体），**非本库私自扩用**。§25.5 原文亦对该场景给出背书（下方引句："such a study will usually be judged to be at **serious or critical** risk of bias"）。**方法学编辑质疑本工具选择时，答复只援引公开的 Cochrane Handbook Ch.25 §25.5**（章作者 Sterne et al.），不援引内部编号。

只评估 effect of assignment（无法评估 adherence——单组）。

**关键议题**：
1. Extraneous events（外部事件）
2. Sufficient pre-intervention data（用于推断 counterfactual）
3. Interruption time point（必须明确定义）
4. Lagging effects / Anticipation effects
5. Administrative changes（测量方法变化）

**单一前后测量的特殊处理**：
> *"One special case is a study with a single pre-intervention outcome measurement and a single post-intervention outcome measurement for each of multiple participants. Such a study will usually be judged to be at serious or critical risk of bias..."*

**操作判定**：单 pre / 单 post 测量 → 默认 Serious 或 Critical。

#### 4.14.3 Controlled Before-After (CBA) / Controlled ITS（Ch.25 §25.6）

7 域均适用，特定考虑：
1. Extraneous events 跨组
2. Pre-intervention trends 跨组（必须 ≥1 个 pre 测量；理想 ≥2 个验证趋势）
3. Regression to the mean
4. Selection of repeated cross-sectional surveys
5. Outcome measurement methods change pre-post
6. Difference-in-Differences (DiD) 分析常用

### 4.15 V2 关键变化（2024 年发布）

- 域顺序调整：Domain 2 与 Domain 3 互换（Classification 现为第 2 域）
- "Strong yes" vs "weak yes" 区分
- 增加 immortal time bias 的特定问题
- Domain 5（missing data）大幅扩展

> *"The full guidance documentation for the ROBINS-I tool, including the latest variants for different study designs, is available at www.riskofbias.info."* (Ch.25 §25.1 + §25.3.4)

### 4.16 完整 ROBINS-I 评估 Workflow

```
[Step 0] 协议阶段（综述启动时已完成）
☐ 综述协议中列出 confounding domains
☐ 综述协议中列出 co-interventions
☐ 含方法学专家 + 内容专家
[Step 1] 指定 Target Trial（明确干预定义、effect of interest）
[Step 2] 完整回答 7 域 signaling questions
[Step 3] 域级判定（Low / Moderate / Serious / Critical / No information）
[Step 4] 整体判定（Take-the-worst + 必要时 override + 可选 direction of bias）
[Step 5] Critical 的处理（不纳入合成；若纳入需 GRADE 标记 extremely serious）
[Step 6] 与 GRADE 对接（NRSI + ROBINS-I 起始 High，因 confounding/selection 通常降两级）
```

---

## 5. ROBINS-E（暴露效应观察研究）

### 5.1 基本信息

- **完整名称**：Risk Of Bias In Non-randomized Studies of Exposures
- **核心引用**：Higgins JPT, Morgan RL, Rooney AA, et al. *Environment International* 2024;186:108602
- **官方网址**：[https://www.riskofbias.info/welcome/robins-e-tool](https://www.riskofbias.info/welcome/robins-e-tool)
- **适用范围**：观察性研究中**暴露效应**（如环境暴露、生活方式因素如饮食/运动/吸烟）的偏倚评估
- **结构**：7 域（与 ROBINS-I 类似但针对暴露而非干预）

### 5.2 与 ROBINS-I 的核心差异

- **暴露 vs 干预**：暴露通常无明确的"开始时间点"、无医务干预者
- **混杂域识别**：因暴露多元化，混杂域识别更复杂
- **测量方法多样**：暴露测量方式（自报、传感器、生物标志物）差异大
- **应用场景**：环境流行病学、营养流行病学、职业流行病学

### 5.3 适用边界

- 适用：环境暴露（PM2.5 与心血管病）、生活方式（饮食与癌症）、职业暴露
- 不适用：临床干预（用 ROBINS-I）、随机分配的干预试验（用 RoB 2）

ROBINS-E 域结构与 ROBINS-I 高度相似（7 域 + 三阶段），评估算法也类似。详细 SQs 请直接参考官方网址。

---

## 6. Newcastle-Ottawa Scale（NOS，队列与病例对照）

### 6.1 基本信息

- **完整名称**：Newcastle-Ottawa Scale
- **官方资源**：[https://www.ohri.ca/programs/clinical_epidemiology/oxford.asp](https://www.ohri.ca/programs/clinical_epidemiology/oxford.asp)（OHRI）
- **完整引用**：Wells GA, Shea B, O'Connell D, Peterson J, Welch V, Losos M, Tugwell P. The Newcastle-Ottawa Scale (NOS) for Assessing the Quality of Nonrandomised Studies in Meta-Analyses
- **适用范围**：队列研究、病例对照研究、横断面研究（修订版）
- **结构**：星级系统（最多 9 颗星）+ 3 大类（Selection / Comparability / Outcome 或 Exposure）

### 6.2 NOS Cohort Studies（最多 9 颗星）

**Selection（选择，4 项最多 4 星）**：
1. Representativeness of the exposed cohort（曝光队列代表性） *
2. Selection of the non-exposed cohort（非曝光队列选择） *
3. Ascertainment of exposure（曝光确认） *
4. Demonstration that outcome of interest was not present at start of study（基线无结局） *

**Comparability（可比性，1 项最多 2 星）**：
1. Comparability of cohorts on the basis of design or analysis controlled for confounders ** 
   - 控制最重要因素（如年龄、性别） *
   - 控制其他因素 *

**Outcome（结局，3 项最多 3 星）**：
1. Assessment of outcome（结局评估） *
2. Was follow-up long enough for outcomes to occur（随访时长） *
3. Adequacy of follow-up of cohorts（随访充分性） *

### 6.3 NOS Case-Control Studies（最多 9 颗星）

**Selection（4 项）**：
1. Is the case definition adequate *
2. Representativeness of the cases *
3. Selection of controls *
4. Definition of controls *

**Comparability（1 项最多 2 星）**：同 Cohort

**Exposure（3 项）**：
1. Ascertainment of exposure *
2. Same method of ascertainment for cases and controls *
3. Non-response rate *

### 6.4 NOS 转换为 AHRQ 标准

| AHRQ 等级 | NOS 标准 |
|---|---|
| **Good quality** | Selection 3-4★ + Comparability 1-2★ + Outcome 2-3★ |
| **Fair quality** | Selection 2★ + Comparability 1-2★ + Outcome 2-3★ |
| **Poor quality** | Selection 0-1★ OR Comparability 0★ OR Outcome 0-1★ |

### 6.5 NOS 与 ROBINS-I 的关系

- NOS 简单、易用，但有可重复性低、缺乏对所有偏倚域覆盖等局限
- ROBINS-I 是更现代、更全面的工具
- 在 Cochrane 综述中 ROBINS-I 已替代 NOS
- 期刊编辑可能仍接受 NOS（特别是非 Cochrane 综述）
- **当方法学专家可用时优先 ROBINS-I**；当资源有限或期刊偏好时可用 NOS

---

## 7. JBI Critical Appraisal Checklists（13 套，全设计覆盖）

### 7.1 基本信息

- **官方资源**：[https://jbi.global/critical-appraisal-tools](https://jbi.global/critical-appraisal-tools)
- **JBI Manual**：[https://jbi-global-wiki.refined.site/space/MANUAL](https://jbi-global-wiki.refined.site/space/MANUAL)
- **机构**：Joanna Briggs Institute, University of Adelaide
- **适用范围**：JBI 综述（不同研究设计），亦可独立用于评估一手研究
- **响应**：Yes / No / Unclear / Not Applicable
- **决定**：Include / Exclude / Seek Further Info

### 7.2 JBI 13 套 Checklist 完整矩阵

| Checklist | 适用研究设计 | 项目数 | 关键维度 | 引用 |
|---|---|---|---|---|
| **Randomized Controlled Trials** | RCT | 13 | 随机化、隐藏、盲法、组间相似、依从、流失、分析 | Tufanaru et al. 2017 |
| **Quasi-Experimental Studies** | 准实验（无随机） | 9 | 因果时序、组内/组间设计、对照、测量 | Tufanaru et al. 2017 |
| **Cohort Studies** | 队列研究 | 11 | 暴露、人群相似、混杂、结局测量、随访 | Moola et al. 2020 |
| **Case-Control Studies** | 病例对照研究 | 10 | 病例确认、暴露同源、混杂控制、暴露测量、暴露期 | Moola et al. 2020 |
| **Analytical Cross-Sectional Studies** | 横断面研究 | 8（修订 2026 含 7） | 入选标准、暴露/结局测量、混杂、统计分析 | Moola et al. 2020；Barker et al. 2026 |
| **Case Reports** | 病例报告 | 8 | 患者特征、临床历史、临床条件、诊断、治疗、不良事件、教训 | Moola et al. 2017 |
| **Case Series** | 病例系列 | 10 | 招募方式、人群清晰、参与者诊断/招募一致、流失、统计分析 | Munn et al. 2020 |
| **Qualitative Research** | 一手质性研究 | 10 | 哲学立场与方法学一致、研究问题对应、数据收集、分析、结论、伦理 | Lockwood et al. 2015 |
| **Prevalence Studies** | 横断面患病率 | 9 | 样本框架、招募、样本量、覆盖、诊断、统计 | Munn et al. 2014 |
| **Diagnostic Test Accuracy Studies** | 诊断试验 | 10 | 患者样本、index test、ref standard、流程时间 | Whiting et al. 2003（QUADAS 衍生） |
| **Economic Evaluations** | 卫生经济评价 | 11 | PICO、视角、效果测量、成本、敏感性、贴现 | Gomersall et al. 2015 |
| **Text and Opinion** | 文本与意见 | 6 | 来源权威、证据基础、论点逻辑、其他文献 | McArthur et al. 2015 |
| **Systematic Reviews and Research Syntheses** | 综述（评估纳入综述时使用） | 11 | 综述问题、检索策略、纳入标准、研究质量评估、合成、推荐 | Aromataris et al. 2015 |

### 7.3 JBI 单 Checklist 工作流程

每个 checklist：
1. 逐题回答 Yes / No / Unclear / Not Applicable
2. 整体决定：Include / Exclude / Seek Further Info
3. 提供"反思建议"（理由说明区）

### 7.4 JBI 评估的特点

- 比 RoB 2/ROBINS-I 更**易用、更宽泛**
- **不计算总分**；用于排除 vs 纳入决策
- 适用于多种研究设计（与 Cochrane RoB 工具仅覆盖 RCT/NRSI 不同）
- JBI Manual 提供完整方法学指引

### 7.5 何时优先 JBI

- 综述包含**多种设计**且需统一框架
- 研究生开题/课程综述（JBI 比 RoB 2 易学）
- 范围综述需要"基础质量披露"（非完整 RoB）
- 横断面 + 病例对照 + 病例系列等多设计混合时

---

## 8. AXIS（横断面）

### 8.1 基本信息

- **完整名称**：Appraisal tool for Cross-Sectional Studies
- **核心引用**：Downes MJ, Brennan ML, Williams HC, Dean RS. Development of a critical appraisal tool to assess the quality of cross-sectional studies (AXIS). *BMJ Open* 2016;6:e011458
- **结构**：20 项（Q1-Q20）跨 4 大领域：Introduction, Methods, Results, Discussion
- **适用范围**：横断面研究（patient-based 或 non-patient-based）

### 8.2 AXIS 20 项关键问题（按领域分组）

**Introduction（1 项）**：
- Q1：研究目的是否明确？

**Methods（10 项）**：
- Q2：研究设计是否适合所述目的？
- Q3：样本量是否经过论证？
- Q4：目标/参考人群是否明确定义？
- Q5：选择的样本框是否能代表参考人群？
- Q6：选择研究参与者的过程是否确保代表性？
- Q7：是否进行非应答的处理？
- Q8：测量结果的过程是否可重复？
- Q9：暴露测量是否建立有效性证据？
- Q10：解释变量与结果变量的具体测量方法是否提供？
- Q11：是否清晰描述统计方法？

**Results（5 项）**：
- Q12：基本数据是否充分描述？
- Q13：回应率是否提出关注？
- Q14：非应答者是否描述？
- Q15：结果是否内在一致？
- Q16：所有方法描述的分析结果是否报告？

**Discussion（2 项）**：
- Q17：结论的论证是否有数据支撑？
- Q18：作者是否讨论局限性？

**Other（2 项）**：
- Q19：是否报告利益冲突或伦理批准？
- Q20：研究伦理是否被讨论？

### 8.3 AXIS 评估方式

- 每题答 Yes / No / Don't Know
- **不计算总分**；总体判断由综述者综合作出
- 比 JBI Cross-Sectional 更全面（20 项 vs 8 项）

### 8.4 何时选 AXIS vs JBI Cross-Sectional

- 综述要求详细审查 → AXIS
- 综述要求简单纳入决策 → JBI Cross-Sectional
- 心理学问卷调查综述 → 默认 JBI（更简洁）

---

## 9. CASP（教学与初评，14 套）

### 9.1 基本信息

- **完整名称**：Critical Appraisal Skills Programme
- **官方资源**：[https://casp-uk.net/casp-tools-checklists/](https://casp-uk.net/casp-tools-checklists/)
- **机构**：CASP UK
- **适用范围**：多种研究设计；常用于教学和初步评估
- **特点**：每个 checklist 三大节："How valid are the results?" / "What are the results?" / "Will the results help locally?"

### 9.2 CASP 现有 14 套 Checklists

| Checklist | 设计 | 项目数 |
|---|---|---|
| RCT Standard | 随机对照试验 | 11 |
| Systematic Review | 系统综述 | 10 |
| Qualitative | 质性研究 | 10 |
| Cohort Study | 队列研究 | 12 |
| Case-Control Study | 病例对照 | 11 |
| Diagnostic Study | 诊断试验 | 12 |
| Economic Evaluation | 卫生经济 | 12 |
| Clinical Prediction Rule | 临床预测规则 | 10 |

（CASP 还包含 Educational Studies、Public Health 等专项 checklist，详见官网）

### 9.3 CASP 何时优先

- **教学场景**：研究生方法学训练、文献阅读训练
- **初步评估**：作为 RoB 2/ROBINS-I 之前的"快速筛查"
- **质性证据综合（QES）**：CASP Qualitative 是 CERQual 推荐工具之一

### 9.4 CASP 局限

- 缺乏明确的判定算法（依赖综述者主观判断）
- 不适合作为系统综述或 Cochrane 综述的主工具
- 在 GRADE 流程中，CASP 结果传入 Risk of Bias 域时需要详细脚注解释

---

## 10. QUADAS-2（诊断准确性）

### 10.1 基本信息

- **完整名称**：Quality Assessment of Diagnostic Accuracy Studies, version 2
- **核心引用**：Whiting PF, Rutjes AWS, Westwood ME, Mallett S, Deeks JJ, Reitsma JB, Leeflang MMG, Sterne JAC, Bossuyt PMM. QUADAS-2: A Revised Tool for the Quality Assessment of Diagnostic Accuracy Studies. *Annals of Internal Medicine* 2011;155(8):529-536. PMID: 22007046
- **官方资源**：[https://www.bristol.ac.uk/population-health-sciences/projects/quadas/quadas-2/](https://www.bristol.ac.uk/population-health-sciences/projects/quadas/quadas-2/)
- **适用范围**：诊断试验准确性研究（用于诊断综述中）
- **结构**：4 域 × 信号问题；每个域评估 RoB；前 3 域还评估 Applicability concerns

### 10.2 QUADAS-2 四域 + 完整 Signaling Questions

#### Domain 1：Patient Selection
**Risk of Bias 信号问题**：
- 是否使用了连续或随机样本（avoiding sampling biases）？
- 是否避免了 case-control 设计？
- 研究是否避免不当排除？

**Applicability 问题**：
- 纳入患者是否符合综述的研究问题（设置、症状、先前测试）？

#### Domain 2：Index Test
**Risk of Bias 信号问题**：
- 在不知道 reference standard 结果的情况下解释 index test 结果？
- 是否预先指定了 threshold？

**Applicability 问题**：
- index test 的实施和解释是否符合综述问题？

#### Domain 3：Reference Standard
**Risk of Bias 信号问题**：
- reference standard 是否能正确分类目标条件？
- 在不知道 index test 结果的情况下解释 reference standard 结果？

**Applicability 问题**：
- reference standard 定义的目标条件是否符合综述问题？

#### Domain 4：Flow and Timing
**Risk of Bias 信号问题**：
- index test 与 reference standard 之间的间隔是否合适？
- 所有患者是否接受 reference standard？
- 所有患者是否接受相同的 reference standard？
- 所有患者是否纳入分析？

**无 Applicability 问题**

### 10.3 QUADAS-2 实施流程（4 阶段）

1. **Phase 1**：总结综述问题（PIRT - Patient/Index test/Reference standard/Target condition）
2. **Phase 2**：根据综述问题定制 QUADAS-2，制订特定指南
3. **Phase 3**：构建研究流程图（每个研究的 flow diagram）
4. **Phase 4**：判断偏倚和应用性（Low / High / Unclear）

### 10.4 QUADAS-3 与 QUADAS-AI（开发中，2024+）

- **QUADAS-AI**：AI-assisted diagnosis 的特殊性
- **QUADAS-3**：在制订中，反映人工智能、ML、深度学习诊断工具的特殊性

### 10.5 QUADAS-C（比较准确性）

- 用于多个 index test 的比较准确性研究
- 与 QUADAS-2 联用

---

## 11. 心理学专用工具集（独立章）

⚠️ **重要边界**：本章工具是**心理学场景专属**，与上文医学工具相互独立。心理学综述的 Skill（如 meta-analysis 心理治疗子集）应优先这些工具。

### 11.1 COSMIN Risk of Bias 2.0（测量工具开发与验证）

#### 11.1.1 基本信息

- **完整名称**：COSMIN Risk of Bias tool 2.0
- **机构**：COnsensus-based Standards for the selection of health Measurement INstruments
- **核心引用**：Mokkink LB, Elsman EBM, Terwee CB. COSMIN guideline for systematic reviews of patient-reported outcome measures version 2.0. *Quality of Life Research* 2024;33:2929-2939
- **官方资源**：[https://www.cosmin.nl](https://www.cosmin.nl)
- **适用范围**：**心理学测量综述独有**——评估 PROM（Patient-Reported Outcome Measures）的测量属性
- **关键应用**：量表/问卷/临床评估工具的开发与验证研究综述

#### 11.1.2 COSMIN 评估的 9 个测量属性

1. **PROM development**（量表开发）
2. **Content validity**（内容效度）
3. **Structural validity**（结构效度，含 EFA/CFA）
4. **Internal consistency**（内部一致性，Cronbach's α）
5. **Cross-cultural validity / measurement invariance**（跨文化效度 / 测量等值性）
6. **Reliability**（信度，含 test-retest）
7. **Measurement error**（测量误差）
8. **Criterion validity**（效标效度）
9. **Construct validity**（构念效度，含 known-groups、convergent/divergent validity）
10. **Responsiveness**（反应度）

每个属性独立评估 RoB，按"Very good / Adequate / Doubtful / Inadequate"4 级判定。

#### 11.1.3 COSMIN 评估流程

```
[Step 1] 列出测量综述涉及的 PROM
[Step 2] 对每个 PROM × 每个测量属性，搜集所有研究
[Step 3] 对每项研究 × 每个测量属性，应用 COSMIN RoB 2.0 判定
[Step 4] 合成跨研究 evidence per property（与 GRADE 相似的 quality assessment）
[Step 5] 形成 PROM 推荐：A（强推荐）/ B（弱推荐）/ C（不推荐）
```

#### 11.1.4 心理测量综述的关键引用

- **Mokkink LB 等 2018**：COSMIN methodology for systematic reviews of PROMs
- **Prinsen CAC 等 2018**：COSMIN guideline for systematic reviews of PROMs
- **Mokkink LB 等 2020**：COSMIN Risk of Bias checklist for systematic reviews of PROMs

#### 11.1.5 何时使用 COSMIN

- 心理学综述涉及**量表/问卷的测量属性**评估
- 健康心理学涉及 PROMs（如 SF-36、SF-12、EQ-5D）综述
- 心理测量学课程的元综述训练

#### 11.1.6 与 PRISMA-COSMIN 的对接

PRISMA-COSMIN for OMIs（2024，Elsman et al.）是 PRISMA 2020 的扩展，专为测量工具综述设计。COSMIN RoB 2.0 是其内部 RoB 工具。

---

### 11.2 SCED Scale（单被试设计基础工具）

#### 11.2.1 基本信息

- **完整名称**：Single-Case Experimental Design Scale
- **核心引用**：Tate RL, McDonald S, Perdices M, Togher L, Schultz R, Savage S. Rating the methodological quality of single-subject designs and n-of-1 trials: introducing the Single-Case Experimental Design (SCED) Scale. *Neuropsychological Rehabilitation* 2008;18(4):385-401
- **适用范围**：单被试实验设计（SCED）—— 行为分析、临床个案、神经心理康复
- **重要性**：通用 RoB 工具（如 RoB 2/ROBINS-I）**不适用**于单被试设计

#### 11.2.2 SCED 11 项条目

1. **Clinical history**（临床历史描述）
2. **Target behaviours**（目标行为操作性定义）
3. **Design**（设计：A-B-A-B / multiple baseline / alternating treatments）
4. **Baseline**（基线稳定性 / 至少 3 个数据点）
5. **Treatment phase**（处理阶段足够长）
6. **Raw data record**（原始数据公开）
7. **Inter-rater reliability**（评分者间信度）
8. **Independence of assessors**（评估者独立性，盲法）
9. **Statistical analysis**（统计分析：可视化 + 量化指标如 PND/PEM）
10. **Replication**（在被试或研究内复制）
11. **Generalization**（推广性证据）

每项答 Yes / No，总分 0-11。

#### 11.2.3 SCED 何时使用

- 单被试设计的早期评估
- 当 RoBiNT 资源不足时的简化替代

---

### 11.3 RoBiNT Scale（单被试设计高阶工具）

#### 11.3.1 基本信息

- **完整名称**：Risk of Bias in N-of-1 Trials
- **核心引用**：Tate RL, Perdices M, Rosenkoetter U, Wakim D, Godbee K, Togher L, McDonald S. Revision of a method quality rating scale for single-case experimental designs and n-of-1 trials: The 15-item Risk of Bias in N-of-1 Trials (RoBiNT) Scale. *Neuropsychological Rehabilitation* 2013;23(5):619-638
- **更新**：Tate RL 等 2015 完善版
- **适用范围**：SCED 与 n-of-1 trials 的偏倚评估（比 SCED Scale 更详细）

#### 11.3.2 RoBiNT 15 项条目（两子量表）

**Internal Validity 子量表（7 项）**：
1. Design（A-B-A-B 等）
2. Randomization
3. Sampling of behaviours
4. Blinding of participants/clinicians
5. Blinding of assessors
6. Inter-rater agreement
7. Treatment adherence

**External Validity & Interpretation 子量表（8 项）**：
8. Baseline characteristics（人口学、基线行为）
9. Therapeutic setting
10. Dependent variable description
11. Independent variable description
12. Raw data record
13. Visual inspection / data analysis
14. Replication
15. Generalization

每项 0-2 分，总分 0-30。

#### 11.3.3 RoBiNT 何时使用

- 行为分析综述（必用）
- 神经心理康复综述
- 临床心理学个案综述
- 涉及 SCED 的元分析的 RoB 阶段

#### 11.3.4 SCED Scale vs RoBiNT 选择

| 场景 | 推荐 |
|---|---|
| 简单初评 / 教学场景 | SCED Scale |
| 系统综述 / 元分析 | RoBiNT |
| 期刊投稿 | RoBiNT（更详细，更现代） |
| 资源严重受限 | SCED Scale |

---

### 11.4 Metapsy 心理治疗 RCT 扩展

#### 11.4.1 基本信息

- **完整名称**：Metapsy Risk of Bias 2 extension for psychotherapy trials
- **核心引用**：Miguel C, Harrer M, Karyotaki E, Cuijpers P. *Metapsy ROB Extension Handbook*. 2025 (forthcoming)
- **官方资源**：[https://www.metapsy.org/rob/handbook](https://www.metapsy.org/rob/handbook)
- **适用范围**：心理治疗 RCT 的偏倚评估（标准 RoB 2 的心理治疗特化）
- **创新**：在 Cochrane RoB 2 基础上增加 24 项 signaling questions，处理心理治疗的特殊问题

#### 11.4.2 Metapsy 扩展的核心问题

心理治疗 RCT 的特殊性 → 标准 RoB 2 不足以覆盖：

1. **Therapist allegiance**（治疗师信仰偏倚）：治疗师对所提供治疗的偏好影响
2. **Therapist competence**（治疗师胜任力）：训练水平、治疗保真度
3. **Patient adherence**（来访者依从性）：缺席、提前退出
4. **Researcher allegiance**（研究者信仰偏倚）：研究团队对某种治疗的预期偏好
5. **Treatment integrity**（治疗保真度）：手册化、督导、录像评分
6. **Comparator quality**（对照组质量）：等待对照 vs 注意控制 vs 主动治疗对照
7. **Outcome measurement under unblinded conditions**（非盲条件下的结局测量，几乎所有心理治疗都无法盲化）

#### 11.4.3 Metapsy 何时使用

- 心理治疗 RCT 综述（CBT vs 等待对照、IPT vs 药物等）
- 临床心理学元分析
- 心理治疗效应量综述（如 Cuijpers 团队的工作）

#### 11.4.4 与 Cochrane RoB 2 的关系

Metapsy 扩展是 RoB 2 的**增补**，不是替代：
- 完整使用 RoB 2 的 5 域结构与判定算法
- 在每个域内增加心理治疗特定的 signaling questions
- 整体判定遵循 RoB 2 的 'least favourable' 规则

---

### 11.5 fMRI Reporting Guidelines / OHBM 2017

#### 11.5.1 基本信息

- **核心引用**：
  - Poldrack RA, Fletcher PC, Henson RN, Worsley KJ, Brett M, Nichols TE. Guidelines for reporting an fMRI study. *NeuroImage* 2008;40(2):409-414
  - Nichols TE 等. Best practices in data analysis and sharing in neuroimaging using MRI. *Nature Neuroscience* 2017;20:299-303（OHBM Committee on Best Practices in Data Analysis and Sharing, COBIDAS, 2017）
- **适用范围**：fMRI 研究的报告与偏倚评估（认知神经科学综述）

#### 11.5.2 fMRI 综述特殊关注点

1. **Sample size and power**（样本量与功效）—— 历史上 fMRI 样本量过小
2. **Multiple comparisons correction**（多重比较校正：FWE / FDR）
3. **Region of interest definition**（ROI 定义：a priori vs post hoc）
4. **Software pipelines**（SPM / FSL / AFNI 差异）
5. **Reporting of motion artifacts**（运动伪影报告）
6. **Open data sharing**（NeuroVault、OpenNeuro 等开放数据库）
7. **Reproducibility / Replicability**（特别是预注册）

#### 11.5.3 何时使用

- 认知神经科学综述
- 心理生理学综述
- 临床神经心理 fMRI 综述

#### 11.5.4 与 TRIPOD-AI 的关系

机器学习辅助神经影像研究（如基于 fMRI 的精神疾病分类）→ 使用 TRIPOD-AI 报告标准 + fMRI guidelines 联用。

---

### 11.6 EPHPP（公共卫生干预，跨设计）

#### 11.6.1 基本信息

- **完整名称**：Effective Public Health Practice Project Quality Assessment Tool
- **机构**：EPHPP, Canada
- **适用范围**：公共卫生干预研究质量评估（**跨设计**：RCT、quasi-experimental、cohort、cross-sectional 都可用）
- **结构**：6 域 + 整体评级（Strong / Moderate / Weak）

#### 11.6.2 EPHPP 6 域

1. **Selection bias**（选择偏倚）
2. **Study design**（设计强度：RCT > CBA > before-after > cross-sectional）
3. **Confounders**（混杂处理）
4. **Blinding**（盲法）
5. **Data collection methods**（数据收集方法可信度）
6. **Withdrawals and dropouts**（流失与退出）

每域评 Strong / Moderate / Weak。

**整体评级算法**：
- **Strong**：6 域无 Weak
- **Moderate**：1 个 Weak
- **Weak**：≥ 2 个 Weak

#### 11.6.3 EPHPP 适用场景

- 公共卫生干预综述（健康教育、社区干预、政策评估）
- 跨设计混合综述（RCT + cohort + cross-sectional）
- 需要简化 RoB 流程时

#### 11.6.4 EPHPP 与 ROBINS-I 选择

| 场景 | 推荐 |
|---|---|
| 公共卫生干预、跨设计 | EPHPP |
| 严格临床干预 NRSI | ROBINS-I |
| 学位论文 / 课程综述 | EPHPP（更易学） |
| Cochrane 综述 | ROBINS-I |

---

## 12. Overall RoB 整合规则（跨工具统一框架）

### 12.1 跨工具的整合原则（统一框架）

无论使用哪种工具，整体 RoB 判定遵循以下原则：

#### 原则 1：Take-the-Worst（最差域决定整体）

整体判定**至少与最差域一致**：
- RoB 2：单 High → Overall 至少 High
- ROBINS-I：单 Critical → Overall Critical
- NOS：Selection 0-1★ → Overall Poor
- JBI：单关键域 No → 整体 Exclude

#### 原则 2：Multiple Concerns 升级

多个中等域累积可升级整体：
- RoB 2：多 Some Concerns → 可整体 High
- ROBINS-I：多 Moderate → 可整体 Serious；多 Serious → 可整体 Critical

#### 原则 3：Override 必须有理由

可降级整体判定，但必须附详细理由（自由文本）。
不允许无证据的"乐观降级"。

#### 原则 4：Direction of Bias（可选）

每个工具均允许（但不强制）填写偏倚方向：
- Towards null / Away from null
- Favouring intervention / Favouring control

无清晰理由时**留空**（不要猜测）。

### 12.2 多设计混合综述的整合策略

当一个综述包含多种设计时：

```
[策略 A] 分层 RoB 报告
- RCT 子集 → 用 RoB 2 报告
- NRSI 子集 → 用 ROBINS-I 报告
- 横断面子集 → 用 AXIS / JBI 报告
- 在 GRADE 阶段，分别按子集做 GRADE 评估，再综合表述

[策略 B] 转换为统一框架
- 所有研究 → 一个分类（Low / Moderate / High）
- 例：RoB 2 Low / ROBINS-I Low → 统一 "Low"
       RoB 2 High / ROBINS-I Serious / Critical → 统一 "High"
- 在脚注中说明转换规则

[策略 C] 主分析仅纳入"高可信度"子集
- 例：仅纳入 RoB 2 = Low/Some Concerns 的 RCT
- 其他作为敏感性分析 / 探索性
```

### 12.3 跨工具的可视化

无论用哪种工具，建议生成：
1. **Traffic-light plot**（per-study × domain matrix；rows = studies, columns = domains）
2. **Summary plot**（堆叠条形图：横轴 = 域；颜色 = Low/Some Concerns/High 比例）
3. **Forest plot 上叠加 RoB**（每个效应量旁标注 RoB 等级）

工具：
- **robvis** R package（适配 RoB 2 + ROBINS-I + ROBINS-E + QUADAS-2）
- **GRADEpro GDT**（自动生成 SoF 表与 RoB 摘要）
- **RevMan Web**（Cochrane 标准）

---

## 13. 与 GRADE 的对接（跨工具）

完整 GRADE 流程见 **SSOT-GRADE-FRAMEWORK.md**。本节给出 RoB 工具结果如何输入 GRADE 的"Risk of Bias"降级因素。

### 13.1 GRADE 起始等级与 RoB 工具的关系

| 证据体类型 | GRADE 起始 | 主要 RoB 工具 |
|---|---|---|
| RCT | High | RoB 2 |
| NRSI（用 ROBINS-I） | High（但通常因 confounding/selection 降两级 → Low） | ROBINS-I |
| NRSI（未用 ROBINS-I） | Low | NOS / JBI |
| 暴露观察研究 | Low | ROBINS-E / NOS |
| 诊断准确性 | High | QUADAS-2 |
| 单被试 | Low | RoBiNT / SCED |
| 测量综述 | High（COSMIN-GRADE 框架） | COSMIN |

### 13.2 RoB 2 → GRADE Risk of Bias 域映射

| RoB 2 跨研究判定 | GRADE Risk of Bias 降级 |
|---|---|
| 多数研究 Low | 不降级 |
| 多数研究 Some Concerns | 降级 1 级（Serious） |
| 多数研究 High，OR 关键研究 High | 降级 2 级（Very Serious） |

### 13.3 ROBINS-I → GRADE Risk of Bias 域映射

| ROBINS-I 跨研究判定 | GRADE Risk of Bias 降级 |
|---|---|
| 多数研究 Low | 不降级 |
| 多数研究 Moderate | 降级 1 级（Serious） |
| 多数研究 Serious | 降级 2 级（Very Serious） |
| 多数研究 Critical | 降级 3 级（Extremely Serious）—— 通常排除 |

### 13.4 NOS → GRADE 映射（粗略）

| NOS / AHRQ 等级 | GRADE Risk of Bias 降级 |
|---|---|
| Good quality | 不降级 |
| Fair quality | 降级 1 级 |
| Poor quality | 降级 2 级 |

### 13.5 NRSI 的特殊升级机会（仅 ROBINS-I 评估为 Low/Moderate）

GRADE 3 升级因素仅适用于 NRSI 体：
- **Large effect**：RR > 2 或 < 0.5 → 升级 1；RR > 5 或 < 0.2 → 升级 2
- **Dose-response gradient** → 升级 1
- **Plausible residual opposing confounding** → 升级 1

**前置门槛**：必须 ROBINS-I 已合理控制偏倚（Low / Moderate）才考虑升级。

---

## 14. 工具不可使用与降级回退

### 14.1 工具加载失败的处理

不存在"工具不可访问"的情况。所有上述工具均有公开 PDF / Web 资源：
- **riskofbias.info**：RoB 2、ROBINS-I、ROBINS-E
- **jbi.global/critical-appraisal-tools**：JBI 13 套
- **ohri.ca**：NOS
- **bristol.ac.uk/.../quadas**：QUADAS-2
- **casp-uk.net**：CASP
- **cosmin.nl**：COSMIN

如某资源临时无法访问 → 用 Web Archive 历史版本。

### 14.2 评估资源不足的回退

当评估团队无方法学专家可用：
- **不使用 ROBINS-I**（该工具明确要求方法学 + 内容专家）
- **回退到 NOS 或 JBI**（更易用）
- **GRADE 评估时降低对 RoB 输入的信心**（在脚注中记录）

### 14.3 单评估者的回退

Cochrane 标准要求双人独立评估（MECIR C53 Mandatory）。当资源不足：
- 单评估者必须至少做 2 轮自我审查（间隔 ≥ 1 周）
- 报告中明确披露"单评估者"限制
- 在 GRADE 中降低 Risk of Bias 域的信心

### 14.4 心理学场景下"工具不熟"的回退

研究生场景下，许多评估者对 RoB 2 / ROBINS-I 操作不熟：
- **学习模式**（详见 SSOT-MODE-PROFILES.md）：使用 JBI 或 EPHPP（更易学）
- 在论文 Method 部分披露使用工具
- 记录评估过程中的 uncertainty

---

## 15. 与其他 SSOT 的对接

### 15.1 上游引用（本 SSOT 引用以下）

| 上游 SSOT | 本文使用 |
|---|---|
| SSOT-LIFECYCLE-12-PHASES.md | 定位 RoB 评估在 L8 阶段 |
| SSOT-METHODOLOGY-TERMINOLOGY.md | RoB / Bias / Domain / Signaling Question 等术语标准定义 |
| SSOT-REVIEW-TYPES.md | 综述类型决定是否启动 RoB（范围综述非强制） |

### 15.2 下游引用（以下 SSOT / Skill 引用本文）

| 下游 | 引用方式 |
|---|---|
| SSOT-GRADE-FRAMEWORK.md | 引用本文 §13（RoB → GRADE 映射） |
| SSOT-PSYCHOLOGY-SUPPLEMENTS.md | 引用本文 §11（心理学专用工具） |
| SSOT-AMSTAR-2-CHECKLIST.md | 引用本文（AMSTAR 2 项 9 评估"是否使用满意 RoB 工具"） |
| SSOT-REPORTING-STANDARDS.md | 引用本文（PRISMA 2020 Item 11+18 报告 RoB 评估） |
| systematic-review/L8-rob-assessment.md | 引用本文 §3-§11 完整内容 |
| meta-analysis/L8-rob-assessment.md | 引用本文 §3-§11 |
| field-overview-review / field-evolution-review / literature-set-review | 在质量评估阶段引用本文（按研究设计选工具） |

### 15.3 与 SSOT-EXTRACTION-FIELDS.md 的关系

数据提取阶段（L7）应记录每个研究的 study design 字段 → 在 RoB 阶段（L8）按本文映射查表选工具。

提取字段中应包含：
- **Study design**：RCT / NRSI / cohort / case-control / cross-sectional / qualitative / SCED / measurement validation 等
- **RoB tool used**：根据本文映射填入
- **RoB result per domain**：填入域级判定
- **Overall RoB**：填入整体判定

---

## 16. 版本与维护

### 16.1 当前版本

- **版本**：1.0.0
- **基线日期**：2026-04-26
- **基线引用**：
  - Cochrane Handbook v6.5 Ch.7-8 + Ch.25 + Ch.23
  - Sterne 2019 (RoB 2)；Sterne 2016 + Higgins 2024 V2 (ROBINS-I)
  - Higgins 2024 (ROBINS-E)
  - Whiting 2011 (QUADAS-2)
  - Wells et al. (NOS)
  - Downes 2016 (AXIS)
  - JBI 2017-2026 系列（13 套）
  - CASP UK
  - Mokkink 2024 (COSMIN 2.0)
  - Tate 2008 (SCED)；Tate 2013/2015 (RoBiNT)
  - Miguel & Harrer et al. 2025 (Metapsy)
  - Poldrack 2008 / Nichols 2017 (fMRI guidelines)
  - EPHPP

### 16.2 更新触发条件

- Cochrane Handbook 发布新版（RoB 2 / ROBINS-I 算法可能变化）
- **ROBINS-I V2 切换触发器**：本 SSOT 现操作化的是 **ROBINS-I V1**（Sterne 2016，Ch.25 三阶段 7 域，含 uncontrolled before-after 变体 §4.14.2）。ROBINS-I **V2 已于 2024-11 发布**（引文见 §4.1；关键变化见 §4.15：域 2/3 互换、strong/weak yes、immortal time bias、missing-data 域扩展）。**触发条件（同 SSOT-EFFECT-SIZE-DECISION「Cochrane v6.6/新版发布」条款风格）**：待 **Cochrane Handbook 正式采纳 V2 域结构（预计 v6.6+）或 riskofbias.info 发布 V2 完整 guidance 定稿**后，将 §4.4-§4.16 的域结构与算法**整体切换到 V2**；切换前维持 V1 域判定不变，仅在 §4.15 登记 V2 差异供预警。
- COSMIN 发布新版（v3.0+）
- 新工具广泛接受（如 QUADAS-3、QUADAS-AI 正式发布）
- 心理学领域新工具（Metapsy 扩展正式发表）

### 16.3 不影响版本但需 cross-check 的事项

- robvis / RevMan Web 软件版本更新（影响可视化但不影响判定逻辑）
- riskofbias.info supplementary documentation 修订
- JBI Manual 章节调整

---

## 自检（本 SSOT 内部）

- [x] 11+ 工具映射齐全？ → §2 主表覆盖 18+ 工具，超出最低要求
- [x] RoB 2 五域 + 完整 SQs？ → §3.5-§3.9 每域含 3-7 SQs + 操作要点 + 算法
- [x] ROBINS-I 七域 + 完整 SQs？ → §4.5-§4.11 每域含 3-8 SQs + 操作要点 + 算法
- [x] 心理学工具独立章？ → §11 独立章涵盖 6 个心理学工具（COSMIN/SCED/RoBiNT/Metapsy/fMRI/EPHPP）
- [x] 工具切换决策树可用？ → §1 端到端决策树（4 个 Q 的级联）
- [x] Overall RoB 整合规则？ → §12 跨工具统一框架（4 原则 + 多设计混合 + 可视化）
- [x] 每工具的官方 URL / 核心引用？ → §3.1, §4.1, §5.1, §6.1, §7.1, §8.1, §9.1, §10.1, §11.x 全部包含
- [x] 与 GRADE 对接？ → §13 跨工具映射表（RoB 2/ROBINS-I/NOS → GRADE）
- [x] 引用格式统一？ → 全文使用 (Cochrane v6.5 Ch.X §Y.Z) / Sterne 2019 / Wells et al. 等统一格式
- [x] 与其他 SSOT 对接？ → §15 上下游引用清单
- [x] 中文场景适用？ → 心理学独立章 + 实战守则；具体中文期刊偏好详见 SSOT-CHINESE-CONTEXT.md

---

---

## §16 应用与回归导航

| 调用 Skill / SSOT | 调用阶段 / 章节 | 应集成的章节 | 读完应回到 |
|---|---|---|---|
| systematic-review | L8 | §1 决策树 + §2 主表 + §3-§11 各工具 SQs | SKILL.md §4 L8 派发 RoB-Assessor |
| meta-analysis | L8 | §1-§13 完整（含 GRADE 对接） | SKILL.md §4 L8（联合 SR） |
| field-overview-review | L8 多数跳过 | 范围综述无 RoB；整合综述质量评估 | SKILL.md §4 L8 跳过 / 质量评估 |
| field-evolution-review | L8 简化 | 简化 RoB 仅做"是否高偏倚" | SKILL.md §4 L8 简化评估 |
| literature-set-review | L8 | §1 决策树 + §2 主表 | SKILL.md §4 L8 已有文献集 RoB |
| SSOT-PSYCHOLOGY-SUPPLEMENTS | §3 | §11 心理学工具映射（SCED Scale / RoBiNT 等） | PSYCHOLOGY §3 9 类设计映射 |
| SSOT-GRADE-FRAMEWORK | §2 | §13 RoB → GRADE 跨工具映射 | GRADE §2 RoB 降级因素 |
| SSOT-AMSTAR-2-CHECKLIST | §9 | §12 Overall RoB 整合 | AMSTAR-2 Item 9 |

---

**文档结束。所有综述类 Skill 在 L8 阶段必读本 SSOT。引用方式：参见 review-methodology-foundations/references/SSOT-ROB-TOOL-MAPPING.md §N**
</content>
</invoke>