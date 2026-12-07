---
ssot_id: SSOT-PSYCHOLOGY-SUPPLEMENTS
version: 1.0.0
last_updated: 2026-04-28
authority: Decisional
layer: 1.C

references:
  hard_dependencies:
    - SSOT-REPORTING-STANDARDS  # 12 差异完整版（精炼版的"父"）
    - SSOT-LIFECYCLE-12-PHASES
  boundary_partners: []
  weak_references:
    - SSOT-SYNTHESIS-METHODS
    - SSOT-EFFECT-SIZE-DECISION
    - SSOT-ROB-TOOL-MAPPING
    - SSOT-EXPERT-METHODOLOGY-INSIGHTS
    - SSOT-AI-FAILURE-DEFENSES

cross_layer_consumers:
  - skill: meta-analysis
    stage: 心理学场景必读
    action: 心理学元分析 8 议题决策门槛 + 量表信度衰减校正 + APA JARS 报告
  - skill: theoretical-review
    stage: 默认必读（多数为 APA 期刊投稿）
    action: APA 旗舰期刊政策 / 复制危机响应 / 心理学构念分析
  - skill: systematic-review
    stage: 心理学场景
    action: 9 类研究设计 RoB 工具特化 + APA JARS-Quant 报告
  - skill: field-overview-review
    stage: 心理学场景
    action: 心理学领域概览 + JARS-Quant Mixed
  - skill: field-evolution-review
    stage: 心理学场景
    action: 心理学发展史 + APA JARS Mixed
  - skill: literature-set-review
    stage: 心理学场景
    action: 心理学已有文献集 + JARS

purpose: 心理学场景的补充模块。覆盖 APA JARS 12 差异、心理学元分析 8 议题的场景化决策、9 类研究设计 RoB 映射、APA 旗舰期刊政策、复制危机响应、预注册披露规则，以及按 12 阶段组织的心理学专属操作清单（终极产出，让 Skill 直接可用）。
boundary: |
  心理学场景下本 SSOT 必读，因为以下心理学专属应用未被父 SSOT 覆盖：
  - 12 差异完整表格在 SSOT-REPORTING-STANDARDS §3；本文给**精炼版 + 心理学场景应用细节 + 复合期刊场景仲裁**（父 SSOT 不含场景应用）
  - 8 议题 R 包+操作要点在 SSOT-SYNTHESIS-METHODS §11；本文给**场景化决策门槛 + 何时启用 + 应用案例**（父 SSOT 不含决策门槛）
  - 9 类设计 RoB 工具完整 SQ 在 SSOT-ROB-TOOL-MAPPING §3-§11；本文给**心理学场景决策映射 + APA 量表场景特化**（父 SSOT 不含心理学映射）
  - 效应量决策树在 SSOT-EFFECT-SIZE-DECISION；本文仅指引**心理学量表场景的信度衰减校正**（父 SSOT 不展开心理学量表）
  当用户场景非心理学（如纯医学干预综述）时，仅读上述父 SSOT 完整版即可，**不加载本 SSOT**。
  本 SSOT 不进入 6 个综述 Skill 的核心 SKILL.md，仅在用户触发心理学关键词或综述题材属于心理学时**条件加载**（progressive disclosure 第 3 级）。
---

# SSOT-PSYCHOLOGY-SUPPLEMENTS：心理学场景补充模块

> **使用判定**：此 SSOT 在以下任一条件成立时由综述 Skill 主动加载：
> - 用户触发关键词含"心理学/Psychology/APA/JARS/MARS/Psychological Review"等心理学专属词
> - 综述题材属于心理学（含临床、发展、社会、认知、教育、健康、组织/IO、神经心理）
> - 投稿期刊为 APA 旗下 89 种期刊或心理学类核心期刊（含中文三大期刊）
> - 综述涉及心理治疗 RCT、量表/PROM 测量、单被试设计、心理测量元分析等心理学专属设计
> 非心理学综述（如纯医学干预综述）**不加载**本 SSOT。

> **何时该读 / 读完回到哪**：
> - **何时该读**：心理学场景的任何阶段（L1 类型决策时即应识别）；MA 心理学元分析必读；TR 默认必读
> - **读完回到哪**：回到本 Skill SKILL.md §3 主 Agent 角色 → 派发各阶段 SubAgent 时嵌入心理学专属 prompt

---

## 目录（TOC）

- [§0. 用法与边界](#0-用法与边界)
- [§1. APA JARS vs PRISMA 12 处差异（精炼版 + 心理学场景应用细节）](#1-apa-jars-vs-prisma-12-处差异精炼版--心理学场景应用细节)
- [§2. 心理学元分析 8 大议题（场景化决策与应用案例）](#2-心理学元分析-8-大议题场景化决策与应用案例)
- [§3. 9 类研究设计的方法学评估工具映射（心理学场景决策表）](#3-9-类研究设计的方法学评估工具映射心理学场景决策表)
- [§4. APA 旗舰期刊政策（强制度差异化）](#4-apa-旗舰期刊政策强制度差异化)
- [§5. 复制危机响应（OSC 2015 / Many Labs / z-curve / 综述方法学应对）](#5-复制危机响应osc-2015--many-labs--z-curve--综述方法学应对)
- [§6. 预注册声明强制规则（即使未注册也要声明）](#6-预注册声明强制规则即使未注册也要声明)
- [§7. 心理学专属操作清单（按 12 阶段组织）](#7-心理学专属操作清单按-12-阶段组织)
- [§8. 与其他 SSOT 的对接](#8-与其他-ssot-的对接)
- [§9. 自检（落盘前必查）](#9-自检落盘前必查)

---

## 0. 用法与边界

### 0.1 本 SSOT 的角色

PSYCHOLOGY-SUPPLEMENTS 是**心理学场景补充模块**，在 progressive disclosure 第 3 级：仅当 Skill 判定当前任务属于心理学场景时才加载。

它的内容不是新创造，而是把散在 4 个上游 SSOT 的心理学相关碎片**重新组织成一份"心理学场景操作手册"**。重点不是再写一遍 12 差异表格，而是：
- 让 SubAgent 在心理学场景下能**一份文件读完**所有心理学专属决策
- 提供 12 阶段操作清单作为**终极产出**——Skill 直接转化使用

### 0.2 与其他 SSOT 的分工

| 上游 SSOT | 上游内容 | 本 SSOT 角色 |
|---|---|---|
| **SSOT-REPORTING-STANDARDS §3**（12 差异完整表） | 12 处差异的完整对比 + 来源 + Skill 启示 | §1 给精炼复述 + 心理学场景**怎么用** + 复合期刊场景的仲裁 |
| **SSOT-SYNTHESIS-METHODS §11**（8 议题 R 包） | 8 议题方法描述 + R 包 + CRAN 链接 + 阈值 | §2 给场景化**决策门槛** + 何时启用 + 应用案例 |
| **SSOT-EFFECT-SIZE-DECISION §7**（心理学量表特殊处理） | Hedges' g 校正、信度衰减校正公式 | §2.4 引用，不重复 |
| **SSOT-ROB-TOOL-MAPPING §11**（心理学专用工具：COSMIN/SCED/RoBiNT/Metapsy/fMRI/EPHPP） | 完整 signaling questions + 评估流程 | §3 给 9 类设计的**决策映射表**，引用上游 SQ |
| **SSOT-EXPERT-METHODOLOGY-INSIGHTS §3** | 教材冲突仲裁立场（JARS vs PRISMA） | §4-§7 直接采纳 |
| **SSOT-AI-FAILURE-DEFENSES** | 4 类 LLM 失败模式 | §7 心理学场景下额外的失败模式（如 p-curve 误用、信度概化误归类） |

### 0.3 心理学场景的判定流程

```
本综述题材属于心理学吗？
├── 是 → 加载本 SSOT，按 §1-§7 执行
│   ├── 量化定量综述 / 元分析 → §1 + §2 + §3 + §4 + §5 + §6 + §7
│   ├── 质性综合（meta-synthesis） → §1.JARS-Qual + §3 + §4 + §6 + §7
│   ├── 整合综述（Whittemore） → §3 + §4 + §6 + §7（§1/§2 部分相关）
│   ├── 理论综述（*Psychological Review* 风格） → §4 重点 + §6 + §7（§1/§2/§3/§5 多数不适用）
│   └── 量表测量综述（PROM） → §3.COSMIN + §4 + §6 + §7
├── 边界场景（如混合学科）：
│   ├── 心理学 ∪ 医学 → 加载本 SSOT + 同时遵循 PRISMA 2020（按 §1.5 仲裁）
│   ├── 心理学 ∪ 教育 → 加载本 SSOT + WWC 框架（§3 EPHPP/JBI）
│   └── 跨文化 / 中文场景 → 加载本 SSOT + SSOT-CHINESE-CONTEXT
└── 否（纯医学/工程等） → **不加载本 SSOT**
```

### 0.4 心理学场景判定的操作清单（4 类信号 — 任 1 类命中即触发加载）

§0.3 给"判定流程图"，本节给**可机读的 4 类信号清单**。SubAgent / 主 Agent 在判定"用户场景是否心理学"时，按本清单逐条对照——任 1 类命中即触发加载本 SSOT，避免主观推断。

#### 0.4.1 信号类 1：APA 心理学期刊名命中（≥ 1 个）

**英文 APA 旗舰 / 一级心理学期刊**（任 1 命中即触发）：

```
Psychological Review / Psychological Bulletin / Annual Review of Psychology /
Personality and Social Psychology Review / Perspectives on Psychological Science /
Journal of Personality and Social Psychology / Journal of Abnormal Psychology /
Psychological Science / Clinical Psychology Review / Developmental Psychology /
Journal of Educational Psychology / Journal of Counseling Psychology /
Health Psychology / Journal of Applied Psychology / Journal of Family Psychology /
Psychological Methods / Behavior Research Methods / Journal of Experimental Psychology
```

**中文核心心理学期刊**（任 1 命中即触发）：

```
《心理学报》/《心理科学进展》/《心理科学》/《心理发展与教育》/
《心理与行为研究》/《应用心理学》/《中国临床心理学杂志》/
《中国心理卫生杂志》/《心理学探新》
```

#### 0.4.2 信号类 2：心理学量表名命中（≥ 1 个）

**经典量表名**（任 1 命中即触发）：

```
英文：BDI / Beck Depression Inventory / SCL-90 / PSS / Perceived Stress Scale /
      Big Five / NEO-PI-R / NEO-FFI / Brief-COPE / GAD-7 / PHQ-9 /
      MMPI / WAIS / WISC / Rosenberg Self-Esteem Scale / SDQ / IES-R /
      STAI / EPQ / 16PF / TIPI / IPIP / DASS-21 / CES-D / HADS /
      Maslach Burnout Inventory / MBI / Job Satisfaction Survey / JSS

中文：大五人格量表 / 自尊量表 / 抑郁自评量表 / SAS / SDS /
      症状自评量表 / 焦虑量表 / 社会支持量表 / 心理弹性量表 /
      工作满意度量表 / 主观幸福感量表
```

#### 0.4.3 信号类 3：心理学构念名命中（≥ 1 个）

**核心心理学构念**（任 1 命中即触发）：

```
情绪与情感：自尊 / self-esteem / 抑郁 / depression / 焦虑 / anxiety /
            主观幸福感 / subjective well-being / 心理弹性 / resilience /
            压力 / stress / 心理健康 / mental health / 共情 / empathy /
            情绪调节 / emotion regulation / 情感承诺 / affective commitment

动机与认知：动机 / motivation / 成就动机 / achievement motivation /
            自我效能 / self-efficacy / 内外控 / locus of control /
            归因 / attribution / 认知偏差 / cognitive bias /
            工作记忆 / working memory / 执行功能 / executive function /
            注意力 / attention / 元认知 / metacognition

人格：大五人格 / Big Five / 神经质 / neuroticism / 外向性 / extraversion /
      开放性 / openness / 宜人性 / agreeableness / 尽责性 / conscientiousness /
      自恋 / narcissism / 责任心 / 完美主义 / perfectionism

社会与组织：信任 / trust / 工作满意度 / job satisfaction /
            组织承诺 / organizational commitment / 工作倦怠 / burnout /
            领导风格 / leadership / 心理契约 / psychological contract /
            社会支持 / social support / 偏见 / prejudice / 群体认同 /
            社会比较 / social comparison

发展与教育：依恋 / attachment / 教养方式 / parenting style /
            学业成就 / academic achievement / 学习动机 / learning motivation
```

#### 0.4.4 信号类 4：心理学方法学关键词命中（≥ 1 个）

**复制危机 / 心理学方法学专属关键词**（任 1 命中即触发）：

```
复制危机 / replication crisis / Many Labs / 多实验室复制 /
JARS / Journal Article Reporting Standards / APA Manual /
预注册 / preregistration / OSF / Open Science Framework /
QRP / questionable research practices / p-curve / p-hacking /
HARKing / 透明开放促进 / TOP guidelines / z-curve /
心理测量学 / psychometrics / 信效度 / reliability and validity /
Cronbach α / 信度系数 / construct validity / 构念效度 /
Hunter-Schmidt / artifact correction / 元分析心理学 /
psychmeta / metaSEM / Bayesian psychology / 贝叶斯心理学
```

#### 0.4.5 主 Agent 的判定动作

```
对用户输入做 4 类信号扫描：
  - 类 1（APA 期刊）：≥ 1 个命中？
  - 类 2（量表名）：≥ 1 个命中？
  - 类 3（构念名）：≥ 1 个命中？
  - 类 4（方法学关键词）：≥ 1 个命中？

判定规则：
  - 任 1 类命中 → 加载本 SSOT，按 §0.3 流程执行
  - 全部 4 类未命中 → 不加载本 SSOT
  - 边界情形（命中类 3 但仅 1 个泛构念，如"动机"且无其他信号） →
    主 Agent 询问用户："本综述是否属于心理学领域？默认（5 秒不答）= 非心理学，不加载心理学 SSOT"
```

**实操**：6 用户面 Skill SKILL.md §3.1 主 Agent 必读时，按本 §0.4 清单做信号扫描，输出 `psychology_scenario: yes / no / boundary` 字段写入 `decisions/01_type_decision.md`。

---

## 1. APA JARS vs PRISMA 12 处差异（精炼版 + 心理学场景应用细节）

> **完整对比表见 SSOT-REPORTING-STANDARDS §3.1**（每条含来源、差异性质、Skill 启示）。本节给**精炼版索引**，重点是心理学场景下"怎么用 12 差异"。

### 1.1 12 差异精炼索引（一句话每条）

| # | 差异点 | JARS 加严方向 | 心理学场景必做动作 |
|---|---|---|---|
| 1 | **假设分组** | 必须分 primary / secondary / exploratory 三组 | Skill 在 Introduction 章节生成器中**强制三段式假设标注** |
| 2 | **心理测量学特征** | 报告每个 outcome measure 的信度（α/ω）+ 效度 | 数据提取阶段必须**独立字段**记录信度系数与样本特征 |
| 3 | **构念效度** | 讨论"效应量是否反映目标构念" | 综合阶段加一段"construct → effect-size mapping"反思 |
| 4 | **测量误差伪迹校正** | 心理测量元分析需校正信度衰减（Hunter-Schmidt） | meta-analysis Skill 内置 psychmeta 路径，**不能跳过 attenuation correction** |
| 5 | **理论框架** | Introduction 必含理论定位（不只是 rationale） | 从 PICO 自动派生"理论位置 + 修订/扩展/挑战哪个理论"段落 |
| 6 | **moderator 来源标识** | 区分理论预设 vs 事后探索 | 元回归输出表中加 `moderator_source` 字段（theoretical / post-hoc） |
| 7 | **效应量 + 95% CI 强制** | 每研究 + 合并 + forest plot | Skill 不允许"未报 CI"作为可选；缺失时反算或排除 |
| 8 | **小样本/Hedges 校正** | Cohen's d → Hedges' g 必转换 | 默认 Hedges' g（参见 SSOT-EFFECT-SIZE-DECISION §6） |
| 9 | **贝叶斯方法** | 必报先验分布 + 模型拟合度 | 贝叶斯 meta（如 BayesFactor、brms、RoBMA）必含 prior + diagnostic 段 |
| 10 | **统计代码可获取性** | 代码位置必须显式（非"available upon request"） | Skill 输出附 GitHub/OSF 链接占位符 |
| 11 | **Adverse and Harmful Effects 独立小节** | Results 中独立段（不能并入"main results"） | Results 模板预设独立小节，即使无 adverse effects 也要明示"none reported" |
| 12 | **APA 7 写作规范** | bias-free language + 统计符号斜体 + Author-Date | 文本生成时挂载 APA 7 校验器（M, SD, t, F, p, d, g 斜体） |

### 1.2 心理学场景下"怎么用 12 差异"

#### 1.2.1 综述类型的差异适用矩阵

| 综述类型 | 12 差异适用度 | 关键差异 |
|---|---|---|
| **量化元分析（→ JARS-Quant Table 9 / MARS）** | **全部 12 项必用** | 1, 2, 3, 4, 6, 7, 8, 9, 10, 11 是核心；5, 12 为写作约束 |
| **量化系统综述（无 meta-analysis）** | **9 项**（不含 4, 9，弱化 6） | 假设分组、心理测量、效应量+CI、APA 写作必用 |
| **质性元分析（meta-synthesis → JARS-Qual Table 2）** | **5 项**（1, 5, 12 + 质性独有的 Researcher Description / Approach to Inquiry） | 详细 Researcher Description 是 JARS-Qual 独有 |
| **整合综述（Whittemore 5 阶段）** | **6 项**（1, 5, 7, 11, 12 + 跨范式整合） | 强调理论框架与 APA 写作 |
| **理论综述（*Psychological Review*）** | **4 项**（1, 5, 11, 12） | 不强制 4/6/9（无量化整合） |
| **量表/PROM 综述（COSMIN）** | **8 项**（除 4, 6, 9） | 心理测量学特征是核心 |

#### 1.2.2 复合期刊场景的仲裁

**场景**：心理学综述投顶级医学期刊（如 *BMJ Mental Health*）—— **PRISMA 2020 + JARS 12 差异同时覆盖**。

**仲裁立场**（与 SSOT-EXPERT-METHODOLOGY-INSIGHTS §3 一致）：
- PRISMA 2020 是"医学期刊门票"——27 条全部填写
- JARS 12 差异是"心理学质量加分项"——12 项额外补齐
- 两者**不冲突**：JARS 是 PRISMA 的超集（在心理学维度上）

**实操**：在 PRISMA 2020 流程图与 27 条清单填写完毕后，对照 §1.1 的 12 项**逐项加补**——大部分要求可在已有报告中找到对应文本（如效应量+CI 已在 #20a），少数（如假设分组、心理测量学特征、构念效度）需新增段落。

#### 1.2.3 与 PRISMA 部分项的对应关系（避免重复劳动）

| JARS 差异 # | 对应 PRISMA 2020 项（强化） | 处理方式 |
|---|---|---|
| 2 心理测量学 | #11/#10a outcome list | 在 outcome list 中扩展信度/效度字段 |
| 6 moderator 来源 | #14/#13e subgroup analyses | 标注 theoretical vs post-hoc |
| 7 效应量+CI | #19/#20a effect estimate + CI | 从条件性升级为绝对强制 |
| 8 Hedges 校正 | #13d effect measures | 显式说明使用 Hedges' g 与公式 |
| 10 代码 | #27 data/code availability | 从模糊→明确路径 |

剩余 7 项（1, 3, 4, 5, 9, 11, 12）是 **JARS 完全独有**——必须新增段落，无法仅靠 PRISMA 既有内容覆盖。

---

## 2. 心理学元分析 8 大议题（场景化决策与应用案例）

> **完整方法描述 + R 包 + CRAN 链接 + 阈值见 SSOT-SYNTHESIS-METHODS §11**。本节聚焦：每议题的**决策门槛**（何时启用） + **场景化适用规则** + **典型应用案例** + **常见误用陷阱**。
>
> **本节高级估计议题的上游权威源**：Cooper, H., Hedges, L. V., & Valentine, J. C. (Eds.) (2019). *The handbook of research synthesis and meta-analysis* (3rd ed.). Russell Sage Foundation. ISBN 978-0-87154-005-8（eISBN 978-1-61044-886-4）. https://muse.jhu.edu/book/65827 —— 依赖数据合成、固定/随机效应、敏感性分析、缺失数据、元回归等高级估计议题的教材级权威（**区别于 Cooper 5e = Cooper (2017) 单作者《Research Synthesis and Meta-Analysis: A Step-by-Step Approach》**，后者见 §7 L2.5/L7.1 引注）。

### 2.1 议题 1：Robust Variance Estimation（RVE）

**何时启用（决策门槛）**：
- 同一研究报告 ≥ 2 个效应量（多 outcome / 多时间点 / 多对照）
- 研究数 ≥ 30，效应量数 ≥ 研究数 × 1.5
- 依赖结构未知或难以建模

**心理学典型场景**：
- **心理治疗 RCT 综述**：CBT vs 等待对照，每研究报告焦虑、抑郁、压力 3 个 outcome
- **教育干预综述**：每研究 pre/post/follow-up 三个时间点
- **认知训练效果综述**：每研究多任务（工作记忆、注意力、推理）

**R 包**（详见 SSOT-SYNTHESIS-METHODS §11.1）：
- robumeta（CRAN：https://cran.r-project.org/package=robumeta）
- clubSandwich（CRAN：https://cran.r-project.org/package=clubSandwich）—— 小样本校正必加
- wildmeta（CRAN：https://cran.r-project.org/package=wildmeta）—— wild bootstrap

**应用案例**：
- Tipton & Pustejovsky 2015 *J. Educ. Behav. Stat.*：教育干预 RVE 小样本校正
- Pustejovsky & Tipton 2022 *Prev. Sci.* 23(3), 425–438（DOI 10.1007/s11121-021-01246-3）：依赖结构 working model 选择（CHE/SCE 扩展，操作化见 §2.1.1）

**常见误用陷阱**：
1. **小样本陷阱**：研究数 < 20 时 RVE 不可信；必须用 clubSandwich 的 CR2 小样本校正
2. **rho 选择误用**：默认 rho=0.8 是粗略假设；应做敏感性分析（rho=0.2/0.5/0.8/1.0）
3. **效应量过少**：若每研究只有 1 个效应量，RVE 退化为标准 RE 模型，不必使用

### 2.1.1 CHE working model —— 默认依赖结构 working model 与落地模板

**背景与决策**：RVE 需先设定一个**依赖结构 working model**（对效应量方差-协方差结构的近似而非精确刻画；即使设错，RVE 的簇稳健 SE 仍有效，设对则更有效率）。Hedges 等（2010）原始只提供两个 working model —— **CE（correlated effects，纯相关抽样误差）**与 **hierarchical（纯层级随机效应）**，各自只能描述单一依赖类型。Pustejovsky & Tipton（2022）把二者**融合**为 **CHE（correlated-and-hierarchical effects）** working model —— 同时容纳"同研究内效应量的相关抽样误差"与"研究内/研究间的层级随机效应"，并给出选型决策树。

**本 SSOT 立场**：心理学元分析多为"同研究多 outcome + 多时间点"的混合依赖，**默认采 CHE working model**（比强行二选一更贴合真实数据结构）；仅当依赖明确是纯层级或纯相关时才退回 hierarchical / CE，子组内相关差异大时用 **SCE（subgroup-correlated effects）** 变体。

> Pustejovsky, J. E., & Tipton, E. (2022). Meta-analysis with robust variance estimation: Expanding the range of working models. *Prevention Science, 23*(3), 425–438. https://doi.org/10.1007/s11121-021-01246-3

**CHE 落地四步模板（metafor + clubSandwich，CR2 推断）**：

```r
library(metafor); library(clubSandwich)

# 1. 设定同研究内抽样误差的假定相关 rho（默认 0.6；缺乏依据时做敏感性）
rho <- 0.6

# 2. 构造块对角 V 矩阵（相关抽样误差 = CHE 的 "correlated" 部分）
V <- vcalc(vi = dat$vi, cluster = dat$study_id, obs = dat$es_id,
           rho = rho, data = dat)
#   等价：clubSandwich::impute_covariance_matrix(vi = dat$vi,
#         cluster = dat$study_id, r = rho)

# 3. CHE 工作模型 = 相关误差(V) + 层级随机效应(研究/效应量嵌套)
che <- rma.mv(yi = yi, V = V,
              random = ~ 1 | study_id / es_id,    # hierarchical 部分
              data = dat, sparse = TRUE)

# 4. CR2 小样本簇稳健推断（以研究为簇；k 小时 CR2 优于 CR0/CR1）
conf_int(che,  vcov = "CR2")        # clubSandwich 系数区间 + Satterthwaite df
coef_test(che, vcov = "CR2")        # 稳健检验
#   等价：robust(che, cluster = dat$study_id, clubSandwich = TRUE)
```

**要点**：
- **CR2 必用**：研究数 < 40 时 CR0/CR1 的簇稳健 SE 偏小、I 类错误膨胀；CR2 + Satterthwaite 自由度是 clubSandwich 的默认小样本校正（与 §2.1 陷阱 1 一致）。
- **rho 敏感性**：rho 只进入 working model（V 矩阵），不改点估计的一致性；仍应在 {0.4, 0.6, 0.8} 复跑确认结论稳健（对应 §2.1 陷阱 2）。
- **与三层元分析的关系**：CHE 的 `random = ~ 1 | study/effect` 层级部分本身即三层结构（§2.2）；差别在 CHE 额外用 V 矩阵显式建相关误差、并以 CR2 稳健推断兜底 working model 设错的风险——是**三层 + RVE(CR2) 的融合，而非二选一**。

### 2.2 议题 2：Three-Level Meta-Analysis（三层元分析）

**何时启用**：
- 效应量层级**明确且嵌套**（多时间点 nested in 多 outcomes nested in 研究）
- 想分别估计 within-study 与 between-study 异质性
- 数据规模充足（k ≥ 20 研究 + 每研究多效应量）

**与 RVE 选择决策**：

| 场景 | 选 RVE | 选三层 |
|---|---|---|
| 依赖结构未知 | ✓ | — |
| 研究数 < 20 | ✓（用 wildmeta） | — |
| 层级明确（多时间×多 outcome） | — | ✓ |
| 想区分 within / between τ² | — | ✓ |
| 想做模型比较（嵌套 LR） | — | ✓ |

**R 包**（详见 SSOT-SYNTHESIS-METHODS §11.2）：
- metafor `rma.mv()`（CRAN：https://cran.r-project.org/package=metafor）

**心理学典型场景**：
- 纵向心理治疗效应（Cuijpers 2018 类工作）：研究内多时间点 + 研究间多 outcome
- 跨文化教育干预：研究内多文化群组 + 研究间多干预类型

**应用案例**：
- Cheung 2014 *Psychological Methods* 三层元分析
- Van den Noortgate et al. 2013, 2015 *Behav. Res. Methods* 三层元分析的实证基础

**常见误用陷阱**：
1. **层级误指**：把"多 outcome"标为"多研究"——结果失真
2. **τ² 解读混淆**：τ²_within ≠ "研究内异质性同质程度"；它仍是被试间异质，只是嵌入研究内
3. **不做 ICC 检查**：层级嵌套效应弱时（ICC < 0.05）三层退化为两层，应改用 RE 模型

### 2.3 议题 3：MASEM（Meta-Analytic SEM）

**何时启用**：
- 综述目标是**多变量关系建模**（中介、调节、SEM 路径）
- 研究报告**相关矩阵**或可计算的相关系数
- 单一研究样本量不足以稳健估计 SEM
- 想估计**理论模型在跨研究层次的拟合度**

**心理学典型场景**：
- **中介模型综合**：stress → coping → wellbeing
- **调节模型综合**：personality × situation → behavior
- **学业模型综合**：motivation → engagement → achievement
- **健康心理学**：theory of planned behavior 的多研究 SEM

**两种主流方法**：

| 方法 | 适用 | 估计 |
|---|---|---|
| **TSSEM（Two-Stage SEM）** | 相关矩阵齐性较好 | Stage 1 合并 r 矩阵 → Stage 2 在 pooled matrix 上拟合 SEM |
| **One-Stage MASEM** | 相关矩阵异质 | multivariate meta-analysis 框架同时估 |

**R 包**（详见 SSOT-SYNTHESIS-METHODS §11.3）：
- metaSEM（Cheung；CRAN：https://cran.r-project.org/package=metaSEM）—— 唯一专门 MASEM 包
- 与 OpenMx / lavaan 集成

**应用案例**：
- Cheung & Chan 2005 *Psychological Methods* TSSEM 框架
- Jak 2015 *Springer Brief* MASEM 教程
- 文献元分析 SEM 案例：Yu et al. 2018 *Psychol. Bull.* 学业坚毅性 → 学业成就的 MASEM

**常见误用陷阱**：
1. **相关矩阵不全**：某些研究只报告部分相关——必须 missing-at-random 假设或 pairwise deletion 策略
2. **样本量不一致权重处理失误**：同一研究内不同变量对的样本量差异需谨慎
3. **混淆 IPD-MA**：MASEM 是聚合 r 矩阵，不是合并原始数据；医学 IPD-MA 的方法不适用

### 2.4 议题 4：Hunter-Schmidt 心理测量元分析（信度衰减校正）

**何时启用**：
- 研究使用**心理学量表**（人格、能力、态度、临床症状等）
- 量表信度系数（α、ω、test-retest）在不同研究间显著差异
- 综述目标是**真实构念关系**（attenuated effect 不可接受）

**心理学典型场景**：
- **人格 × 工作绩效综述**（IO 心理学）：MMPI/Big Five 量表信度差异显著
- **抑郁 × 焦虑相关综述**（临床）：BDI/HAM-D 量表信度变化
- **能力测验综述**（教育）：智力测验、学业成就测验的信度衰减

**核心步骤**（详见 SSOT-SYNTHESIS-METHODS §11.4）：
1. **Bare-bones**：仅校正抽样误差
2. **Artifact correction**：
   - X 信度衰减：r' = r / √(rxx)
   - Y 信度衰减：r' = r / √(ryy)
   - Range restriction（Case II/IV/V，详见 SSOT-EFFECT-SIZE-DECISION §7）
   - Dichotomization
   - Construct validity incompleteness

**R 包**：
- psychmeta（Dahlke & Wiernik 2019 *BRM*；CRAN：https://cran.r-project.org/package=psychmeta）—— 唯一专门包
  - bvirr（bivariate indirect range restriction, Case V）
  - uvdrr（univariate direct, Case II）
  - uvirr（univariate indirect, Case IV）
  - meas（measurement error only）

**应用案例**：
- Hunter, Schmidt & Le 2006 *J. Appl. Psychol.* range restriction 拓展
- Wiernik & Dahlke 2020 心理测量元分析实施指南
- Schmidt & Hunter 2015 *Methods of Meta-Analysis* (3rd ed.) Sage

**常见误用陷阱**：
1. **信度系数不可获得**：某些研究未报告 α/ω——必须在协议中预设处理（用 mean reliability 替代 / 排除 / 敏感性分析）
2. **过度校正**：对抽样误差很小的合并效应做 attenuation correction 可能放大噪音
3. **混淆 attenuation 与统计显著性**：校正改变效应量绝对值，但 CI 反向变化（更宽）—— 不应单独用 attenuated 效应量做显著性判断

**Skill 启示**：心理学元分析 Skill 在数据提取阶段必须**强制要求**记录每研究每量表的信度系数；R 代码模板默认包含 psychmeta 路径分支。

### 2.5 议题 5：Reliability Generalization（信度概化）

**何时启用**：
- 综述对象是**单个量表**（如 BDI、MMPI、SCL-90）
- 综述目标是该量表"信度在不同情境下的稳定性"——而不是一般效应
- 报告标准用 **REGEMA Guidelines**（López-Pina et al，PsychArchives）

**心理学典型场景**：
- 量表跨人群信度（年龄、性别、文化）
- 量表跨情境信度（临床 vs 普通人群、考试焦虑 vs 一般焦虑）
- 量表跨时间信度（test-retest 在不同 follow-up 时长下）

**核心洞见**（Thompson & Vacha-Haase 2000 *EPM* 60(2), 174-195）：
> "Psychometrics is Datametrics: The Test is Not Reliable" —— **信度不是测验的属性，而是数据的属性**。

**R 包**（详见 SSOT-SYNTHESIS-METHODS §11.5）：
- psychmeta（含 RG 模块；CRAN：https://cran.r-project.org/package=psychmeta）
- metafor `rma()`（直接元分析 α 系数）

**应用案例**：
- Vacha-Haase 1998 *EPM* 58(1), 6-20 —— 信度概化方法首篇
- Vacha-Haase et al. 2001 MMPI 信度概化
- Yin & Fan 2000 BDI 信度概化
- Sánchez-Meca, López-Pina, López-López 2024 *Current Psychology* 43, 18275-18293 —— REGEMA 指南
- Behavioral Sciences 2025 APSD（反社会过程筛查工具）信度概化

**常见误用陷阱**：
1. **混淆 RG 与一般元分析**：RG 元分析的"效应量"是信度系数本身（如 α），不是干预效应
2. **Fisher's z 转换错误**：信度系数（α、ω）不应做 Fisher's z 转换；ICC 才需要
3. **范围限制误判**：限制样本（如临床被试）信度可能更低，不一定是"测验差"

### 2.6 议题 6：p-curve / p-uniform / p-uniform*

**何时启用**：
- 综述涉及**心理学经典效应**（特别是 2011 年前文献）
- 想诊断 publication bias 与 p-hacking
- 已有 ≥ 5 个显著结果（p < .05），p-curve 才能跑

**核心思路**：
- **p-curve**：分析 p 值分布形状判断 evidential value
  - 右斜（more p < .025 than .025-.05）= 真实效应
  - 左斜或平坦 = 可能 p-hacking
- **p-uniform / p-uniform***：类似 p-curve 但提供效应量估计（不只是诊断）；p-uniform* 处理多个显著性结果

**心理学典型场景**：
- **社会心理学经典效应综述**（如启动效应、自我损耗、躯体化暗示）
- **人格-工作绩效相关综述**（IO 心理学，多年累积研究）
- **认知偏差综述**（如不切实际乐观主义、确认偏差）

**工具**：
- 网页：app.p-curve.com
- R：dmetar::pcurve()（dmetar：https://dmetar.protectlab.org，配 Harrer 等 2021 的 *Doing Meta-Analysis with R*）
- R：puniform（CRAN：https://cran.r-project.org/package=puniform）

**Cochrane 立场**：p-curve 在 Cochrane Ch.13 **未提及**——与 funnel plot 互补（funnel 检验"是否有研究缺失"，p-curve 检验"已观察结果中的 evidential value"）。

**应用案例**：
- Simonsohn, Nelson & Simmons 2014 *PoPS* 9(6), 666-681 —— p-curve 首篇
- Carter et al. 2015 *J. Pers. Soc. Psychol.* —— 用 p-curve 重审自我损耗效应
- van Aert, Wicherts & van Assen 2016 *PoPS* —— p-uniform vs trim-and-fill 比较

**常见误用陷阱**：
1. **p 值池误用**：把 omnibus 检验 p 值与简单效应 p 值混合 → 必须用 "test of interest" 精确选择
2. **小样本误判**：< 5 个显著结果 → p-curve 功效太低，应不做
3. **替代主分析**：p-curve 只能诊断 evidential value，**不能**替代效应量估计

**Skill 角色**：心理学补充诊断；不能替代 Cochrane 推荐的核心评估（funnel plot + Egger / Harbord / selection models）。

### 2.7 议题 7：PET-PEESE（Precision-Effect Test / Estimate）

**何时启用**：
- 已有 ≥ 10 个研究
- 怀疑出版偏倚（funnel plot 不对称 + Egger p < 0.10）
- 想得到**校正后的效应量估计**（不只是诊断）

**核心方法**（Stanley & Doucouliagos 2014 *Research Synthesis Methods*）：
- **PET（Precision-Effect Test）**：检验是否存在小研究效应（β₀ ≈ 0 表示无 PB）
  - 公式：`Effect_i = β₀ + β₁ × SE_i + ε_i`，加权 `1/SE²`
- **PEESE（Precision-Effect Estimate with SE）**：校正后的效应量估计
  - 公式：`Effect_i = β₀ + β₁ × SE_i² + ε_i`，加权 `1/SE²`

**条件序列**（Stanley & Doucouliagos 2014）：
1. PET：`Effect_i = β₀ + β₁·SE_i`（WLS，权重 1/vᵢ）
2. 判定：PET 截距的**单尾**检验 H₀: β₀ ≤ 0（α = .05；效应预期为负时方向相应翻转）
3. **PET 截距不显著 → 报告 PET 截距作为校正后效应估计**，结论为"无充分证据支持非零真效应"；**禁止回退未校正 RE**
4. PET 截距显著 → 用 PEESE（`Effect_i = β₀ + β₁·SE_i²`）截距作为校正后估计
5. 始终并排报告：未校正 RE、PET、PEESE 三个估计 + 注明高异质性/小 k 时 PET-PEESE 偏差大

**R 实现**：
- 原始 WLS 实现（Stanley & Doucouliagos 2014）：`lm(yi ~ sei, weights = 1/vi)` (PET) / `lm(yi ~ vi, weights = 1/vi)` (PEESE)，见 meta-analysis `L9-r-code-templates.md` §8
- metafor：`rma(yi, vi, mods = ~ sei)` (PET) 或 `mods = ~ vi` (PEESE) —— RE meta-regression 实现是可辩护变体，但与原始 WLS 不同，使用时须在 Methods 披露
- 包 `psychmeta` 也支持

**Cochrane 立场**：未明确指名，但属 "regression-based methods" 族；≥ 10 研究、敏感性分析、需统计学家。

**应用案例**：
- Stanley & Doucouliagos 2014 *RSM* 5(1), 60-78
- Carter et al. 2015 用 PET-PEESE 校正心理学经典效应

**常见误用陷阱**：
1. **过度信任**：PEESE 在异质性高时偏差大；必须做敏感性分析
2. **忽略异质性**：PET-PEESE 假设小研究效应主要来自 PB；若来自真实异质性，结果误导
3. **替代 RoBMA**：在小样本和高异质性场景，RoBMA 比 PET-PEESE 稳健（见 §2.8）

### 2.8 议题 8：RoBMA（Robust Bayesian Model-Averaging）

**何时启用**：
- 多种 PB 校正方法（PET-PEESE、selection models、p-uniform）给出**矛盾结果**
- 研究数中等（10-30）+ 异质性高（I² > 50%）
- 需要**贝叶斯因子**评价 effect / no-effect / publication-bias 假设

**核心思路**（Maier, Bartoš & Wagenmakers 2023 *Psychological Methods*）：
- 不预先选择"哪个 PB 校正方法"——加权综合
- 整合 PET-PEESE、selection models、no-bias 模型
- 输出：贝叶斯因子（BF₁₀、BF_pubbias）+ 后验效应量分布

**R 包**：
- RoBMA（CRAN：https://cran.r-project.org/package=RoBMA）
- 配套教程：Bartoš et al. 2022 *Research Synthesis Methods*

**优势**：
- 在小样本和高异质性场景表现稳健
- 不必预先选择"哪个偏倚校正方法"——加权综合
- 提供 Bayes Factor 评价多种假设

**Cochrane 立场**：未直接讨论（晚于 v6.4），但精神（多种校正方法稳健平均）与 Cochrane "敏感性分析" 思路一致。

**应用案例**：
- Maier, Bartoš & Wagenmakers 2023 *Psychological Methods* —— RoBMA 方法首篇
- Bartoš et al. 2022 *RSM* 13(1), 22-46 —— RoBMA 实施
- Wagenmakers 团队多个心理学经典效应重审使用

**常见误用陷阱**：
1. **先验敏感性忽略**：不同先验导致 BF 显著差异；必须先验敏感性分析（Bartoš et al. 推荐 default priors + Cauchy(0, 0.354) for effect size）
2. **过度解读 BF**：BF=3 是"弱证据"，不能等同于 p<.05；需用 Wagenmakers 标尺（>3 弱、>10 中、>30 强、>100 极强）
3. **MCMC 不收敛**：异质性极高（I² > 80%）时可能不收敛，需诊断 R̂、有效样本量

### 2.9 8 议题决策路径汇总（心理学元分析 SubAgent 的方法选择树）

```
心理学元分析的方法选择
│
├── 多效应量场景（多 outcome / 多时间点 / 多对照）
│   ├── 依赖结构明确 → 三层元分析（metafor::rma.mv）
│   ├── 依赖结构未知 → RVE（robumeta + clubSandwich）
│   └── 多变量关系建模 → MASEM（metaSEM）
│
├── 测量学考虑
│   ├── 多量表信度差异 → Hunter-Schmidt（psychmeta）
│   ├── 量表信度本身是综述对象 → 信度概化（psychmeta + REGEMA）
│   └── 量表跨文化效度 → 配 COSMIN（详见 §3.1）
│
├── 出版偏倚（核心 + 心理学补充）
│   ├── 核心：funnel plot（contour-enhanced）+ Egger / Harbord（详见 SSOT-SYNTHESIS-METHODS §10）
│   └── 心理学补充（强烈建议）：
│       ├── p-curve（诊断 evidential value）
│       ├── PET-PEESE（校正后效应量估计）
│       └── RoBMA（贝叶斯综合 / 矛盾结果时）
│
└── 异质性
    ├── 必报 95% 预测区间（IntHout et al. 2016）—— 心理学异质性大
    └── 必跑 leave-one-out 敏感性分析
```

**Skill 启示**：心理学元分析 Skill 不能只跑标准 metafor RE 模型；必须按上述决策路径在以下三个问题上做明确判断：
1. 是否多效应量？→ 选 RVE / 三层 / MASEM 之一
2. 是否量表测量？→ 是否做 Hunter-Schmidt 校正
3. 是否做心理学补充 PB 检验？→ p-curve / PET-PEESE / RoBMA 至少 1 个

---

## 3. 9 类研究设计的方法学评估工具映射（心理学场景决策表）

> **完整 signaling questions、评估流程见 SSOT-ROB-TOOL-MAPPING §3-§11**。本节给**心理学场景下的工具决策映射**——不重复 SQ。

### 3.1 9 类研究设计 × 推荐工具决策表

| # | 研究设计 | 心理学场景 | 推荐主工具 | 备选工具 | 详细 SQ 章节 |
|---|---|---|---|---|---|
| 1 | **RCT（心理治疗、教育干预、认知训练）** | CBT vs 等待对照、IPT vs 药物 | **Cochrane RoB 2 + Metapsy 扩展**（24 项 SQ） | RoB 2 标准版 | SSOT-ROB-TOOL-MAPPING §3 + §11.4 |
| 2 | **非随机干预研究（quasi-experimental）** | 学校干预、社区项目 | **ROBINS-I** | EPHPP（公共卫生） | SSOT-ROB-TOOL-MAPPING §4 + §11.6 |
| 3 | **单组前后测、ABA 设计** | 临床康复、教育评估 | **JBI Quasi-Experimental Studies Checklist** | EPHPP | SSOT-ROB-TOOL-MAPPING §7 |
| 4 | **队列、病例对照（社会、发展心理）** | 长期发展研究、流行病学 | **Newcastle-Ottawa Scale** | JBI Cohort/Case-Control | SSOT-ROB-TOOL-MAPPING §6 |
| 5 | **横断面（社会、发展心理）** | 问卷调查、人格-行为关系 | **JBI Cross-Sectional**（9 项） | AXIS（Downes et al. 2016, 20 项） | SSOT-ROB-TOOL-MAPPING §7 + §8 |
| 6 | **质性研究（访谈、焦点小组）** | 心理学健康访谈、临床主题分析 | **CASP Qualitative**（10 项） | JBI Qualitative | SSOT-ROB-TOOL-MAPPING §9 |
| 7 | **测量工具研究（量表开发与验证）** | PROM、人格量表、临床评估工具 | **COSMIN Risk of Bias 2.0**（Mokkink et al. 2024）—— **心理测量学专用** | — | SSOT-ROB-TOOL-MAPPING §11.1 |
| 8 | **单被试设计（SCED, n-of-1）** | 行为分析、神经心理康复 | **RoBiNT Scale**（15 项；Tate 2013, 2015） | SCED Scale（11 项；Tate 2008，简化版） | SSOT-ROB-TOOL-MAPPING §11.2 + §11.3 |
| 9 | **神经影像研究（fMRI / EEG）** | 认知神经科学综述 | **fMRI Reporting Guidelines**（Poldrack 2008）+ **COBIDAS / OHBM 2017** | TRIPOD-AI（机器学习辅助） | SSOT-ROB-TOOL-MAPPING §11.5 |

### 3.2 心理学场景的工具切换决策树

```
心理学综述涉及的研究设计
│
├── 干预效果（心理治疗 / 教育 / 行为改变）
│   ├── 完全随机 RCT → RoB 2 + **Metapsy 扩展**（必加 24 项 SQ）
│   ├── Cluster RCT → RoB 2（Cluster 扩展）
│   ├── 准实验（quasi-experimental）→ ROBINS-I 或 EPHPP
│   └── 单被试设计（SCED）→ **RoBiNT 优先**，简化场景用 SCED Scale
│
├── 观察性
│   ├── 队列、病例对照 → Newcastle-Ottawa Scale
│   ├── 横断面（问卷调查为主）→ JBI Cross-Sectional 或 AXIS
│   └── 暴露效应（如儿童期不良经历）→ ROBINS-E
│
├── 质性研究 → CASP Qualitative 或 JBI Qualitative
│
├── 测量工具研究（PROM / 量表）→ **COSMIN Risk of Bias 2.0**（仅此一个）
│
├── 神经影像 → fMRI Guidelines + COBIDAS（OHBM 2017）
│
└── 综述的元综述（伞形综述）→ AMSTAR 2 + ROBIS（详见 SSOT-AMSTAR-2-CHECKLIST）
```

### 3.3 心理学专用工具的关键标识符

| 工具 | 心理学独有原因 | 关键标识符（让 Skill 识别） |
|---|---|---|
| **COSMIN** | 评估 PROM 测量属性（医学元分析无对应工具） | 综述目标含"reliability/validity/responsiveness/measurement properties"；标题含 PROM/scale/questionnaire/instrument |
| **SCED Scale / RoBiNT** | 单被试设计专用（RoB 2 不适用） | 研究设计为 A-B-A-B / multiple baseline / alternating treatments；样本量 ≤ 5 |
| **Metapsy 扩展** | 心理治疗 RCT 特化（治疗师信仰、保真度） | 干预为 CBT/IPT/DBT/ACT 等心理治疗；对照为等待 / 注意控制 / 主动治疗 |
| **fMRI / COBIDAS** | 神经影像方法学独有（多重比较、ROI 定义） | 研究设计含 fMRI/PET/EEG；含 voxel-wise 分析 |

### 3.4 Cochrane 通用工具与心理学专用工具的关系

| 通用工具 | 心理学是否直接可用 | 心理学补充 |
|---|---|---|
| RoB 2 | 是（RCT） | + Metapsy 扩展（心理治疗特化） |
| ROBINS-I | 是（NRSI） | 无心理学专属扩展 |
| AMSTAR 2 | 是（综述质量自评） | APA 期刊更倾向 AMSTAR 2 |
| ROBIS | 是（综述偏倚） | 同上 |
| GRADE | 是（证据质量） | 加 GRADE-CERQual（质性综述） |

**关键边界**：心理学场景**不能**用通用工具评估单被试设计（SCED）或 PROM 测量综述——必须切换到 RoBiNT / COSMIN。

---

## 4. APA 旗舰期刊政策（强制度差异化）

> **完整期刊矩阵见 SSOT-REPORTING-STANDARDS §4.2**。本节聚焦 APA 旗舰期刊的**JARS 强制度差异**——这是 EXPERT_E §2.4 关键发现。

### 4.1 APA 旗舰期刊 JARS 强制度（EXPERT_E §2.4 实测验证）

| 期刊 | JARS 强制度 | 政策原文证据 | 期刊特色 |
|---|---|---|---|
| **Psychological Review** | **明确推荐 JARS**——Quantitative + Mixed Methods | "Authors should review the APA Style Journal Article Reporting Standards (JARS)" — apa.org/pubs/journals/rev | 心理学**理论综述**旗舰；不强制 PRISMA |
| **Psychological Bulletin** | **不明确**——网页未明示 JARS 要求 | 公开作者指南未提 JARS — apa.org/pubs/journals/bul | 心理学**综述类型**期刊；实际审稿强烈推荐 JARS |
| **Clinical Psychology Review**（Elsevier） | **不明确**——Guide for Authors 未引用 JARS | sciencedirect.com Guide for Authors | 临床心理学综述；非 APA 期刊 |
| **Annual Review of Psychology** | **不明确**——作者手册未提 JARS | annualreviews.org/pb-assets/.../authorhandbook-harvard.pdf | 邀请综述；隐性参考 |

### 4.2 关键洞见

**心理学旗舰期刊中只有 *Psychological Review* 明确推荐 JARS**。这意味着：
- 综述 Skill 在面对不同期刊时需要**弹性适配**——投 *Psychological Review* 必走 JARS；投其它顶刊可灵活
- 但 JARS 已成为心理学**最佳实践**，即使期刊不强制，遵循 JARS 仍是质量保障
- "不明确"≠ "不需要"——审稿人仍会用 JARS 标尺评估

### 4.3 APA 89 种期刊的 Level 系统（更广义视角）

APA 旗下 89 种期刊采用 Transparency and Openness Promotion (TOP) 框架的 Level 系统：

| Level | 含义 | 包含期刊（举例） |
|---|---|---|
| **Level 0** | 无要求 | 部分老牌期刊 |
| **Level 1** | 鼓励披露 | 大部分一般期刊 |
| **Level 2** | **强制披露**（材料、数据、代码） | JCCP, JPSP, Developmental Psychology, Health Psychology, Emotion 等 |
| **Level 3** | 验证披露 | 少数顶刊（如 Psychological Science 部分维度） |

**对 Skill 的启示**：

| 投稿期刊 | Skill 行为 |
|---|---|
| Level 2 期刊（JCCP/JPSP/Dev Psych/Health Psych/Emotion） | **强制 JARS 全套**（含 12 差异） |
| Psychological Review | **强制 JARS**（含 12 差异）；可不走 PRISMA |
| Psychological Bulletin / CPR / Annual Review | **强烈建议 JARS**；按编辑流程实际要求 |
| 其他 APA 期刊 | **建议 JARS**；按 Level 0/1 弹性 |
| 中文心理学三大期刊 | **强制中文期刊自检报告**（详见 SSOT-CHINESE-CONTEXT） |

### 4.4 期刊政策证据来源（APA 7 引用规范）

- *Psychological Review*：apa.org/pubs/journals/rev — "Authors should review the APA Style Journal Article Reporting Standards (JARS)"
- *Psychological Bulletin*：apa.org/pubs/journals/bul — 未明示 JARS（实际编辑流程中强烈推荐）
- *JCCP / JPSP / Developmental Psychology*：apastyle.apa.org/jars/transparency-openness-promotion — APA 89 种期刊 Level 2 表
- APA TOP framework: cos.io/initiatives/top-guidelines

### 4.5 心理学旗舰期刊政策的 12 阶段使用矩阵

按综述生命周期 12 阶段（详见 SSOT-LIFECYCLE-12-PHASES.md），心理学旗舰期刊政策在哪些阶段被引用：

| 阶段 | 阶段名 | 期刊政策应用 |
|---|---|---|
| L1 | 类型识别 | 根据投稿期刊确定综述类型（理论综述 → *Psych Review* 风格） |
| L2 | PICO 构造 | 心理学版本 PICO（含构念测量） |
| L3 | 预注册 | 投顶刊必预注册 + 披露状态（详见 §6） |
| L4 | 检索策略 | APA PsycInfo + APA Thesaurus 必用 |
| L5-L7 | 检索/筛选/提取 | 双人独立 + Cohen's κ 报告 |
| L8 | RoB | 按研究设计选 §3 工具 |
| L9 | 综合 | 按 §2 选元分析子类型 |
| L10 | GRADE | 投医学期刊用 GRADE；投心理学期刊用 JARS 等价物 |
| L11 | 写作报告 | 按期刊政策（JARS 12 差异）+ APA 7 写作规范 |
| L12 | 自评 | AMSTAR 2 + 期刊自检报告（中文场景） |

---

## 5. 复制危机响应（OSC 2015 / Many Labs / z-curve / 综述方法学应对）

> 复制危机是心理学**独有**的认识论事件。本节给综述 Skill 在复制危机时代必须做的方法学响应。

### 5.1 复制危机关键标志事件

| 年份 | 事件 | 对综述方法学的影响 |
|---|---|---|
| 2011 | Bem ESP 论文（*JPSP*） | 心理学复制讨论开始 |
| 2012 | OSC 启动 Reproducibility Project | 100 项研究待复制 |
| **2015** | **Open Science Collaboration. *Science*, 349(6251), aac4716** | **仅 36-39% 心理学经典研究成功复制** |
| 2014-2018 | Many Labs 1, 2, 3 项目（ML1/ML2：Klein et al. 2014, 2018；ML3：Ebersole et al. 2016） | 多实验室协同复制成为标准做法 |
| 2018 | **Camerer et al. *Nature Human Behaviour*** | **21 项 Nature/Science 心理学研究中仅 13 项复制成功（62%）** |
| 2018 | JARS-Quant 重大更新 | 加入预注册声明、假设分级、复制研究报告 |
| 2019 | *Nature Human Behaviour* 推 Registered Reports | 预注册报告主流化 |
| 2020 | NIH "严谨性与可重复性"政策 | 资助机构介入 |
| 2024 | OSC Open Scholarship 框架 | 扩展到所有学科 |

### 5.2 复制危机如何重塑心理学综述（综述 Skill 必做）

#### 5.2.1 综述纳入标准的变化

| 变化 | Skill 必做 |
|---|---|
| 越来越多综述**单独分析**预注册研究 vs 非预注册研究 | Skill 在编码表加 `preregistered_y/n` 字段 |
| 复制研究和原始研究**分别报告**效应量 | 数据提取阶段标识 `study_type: original / replication` |
| 数据/代码可获取性作为新增"质量维度" | RoB 评估扩展加 `data_code_availability` |

#### 5.2.2 新兴分析方法（Skill 默认提供）

| 方法 | 引用 | R 包 |
|---|---|---|
| **z-curve** | Brunner & Schimmack 2020 *Meta-Psychology* | zcurve（CRAN：https://cran.r-project.org/package=zcurve） |
| **p-curve / p-uniform** | Simonsohn et al. 2014（详见 §2.6） | dmetar / puniform |
| **Selection Models** | Vevea & Hedges 1995 | weightr（暂无 CRAN，GitHub：https://github.com/cran/weightr） |
| **RoBMA** | Maier, Bartoš & Wagenmakers 2023（详见 §2.8） | RoBMA |

**z-curve 详解**：
- 估计 **Expected Replication Rate (ERR)** 和 **Expected Discovery Rate (EDR)**
- 输入：z 值（从 p 值转换）
- 输出：在新独立样本中复制的概率
- 适用：综述纳入大量经典研究、想评估"该领域整体可复制性"

#### 5.2.3 报告标准的变化（JARS-Quant 2018 vs 2008 的核心更新）

| 更新 | 2018 新增 |
|---|---|
| 假设分级 | primary / secondary / exploratory |
| 预注册声明 | 即使未注册也要披露（详见 §6） |
| 数据/代码共享 | OSF / GitHub 链接强制 |
| 复制研究报告 | 复制 vs 原始研究效应量比较 |
| 选择性报告 | 显式声明所有分析（不只是显著的） |

#### 5.2.4 新综述类型

| 类型 | 描述 | 引用 |
|---|---|---|
| **Cumulative Meta-Analysis** | 每加入新研究就更新元分析 | Lau et al. 1992；Braver et al. 2014 |
| **Living Systematic Reviews** | 持续更新综述（Cochrane 借鉴） | Elliott et al. 2017 *J. Clin. Epidemiol.* |
| **Replication Database** | openpsychologydata.metajnl.com — 1,239 项复制研究入库 | Curate Science |

### 5.3 综述 Skill 在复制危机时代的 5 个必做动作

| # | 动作 | 实施位置 |
|---|---|---|
| 1 | **预注册披露**（已注册或未注册都需声明） | 所有综述 Skill 的报告章节模板，详见 §6 |
| 2 | **复制 vs 原始研究效应量分析** | meta-analysis Skill 的 subgroup analysis 模板 |
| 3 | **z-curve / p-curve 评估** | meta-analysis Skill 的 PB 检验扩展模板 |
| 4 | **数据/代码可获取性披露** | systematic-review / meta-analysis Skill 的 Discussion 模板 |
| 5 | **限定语强制**（"limited evidence suggests"） | 所有 Skill 的写作规范，特别在数据稀薄处（详见 SSOT-AI-FAILURE-DEFENSES） |

### 5.4 心理学经典效应在复制危机中的状况（综述 Skill 警示库）

为防止 SubAgent **盲目沿用未复制的经典理论**，提供"警示效应清单"：

| 经典效应 | 原始研究 | 复制状况 |
|---|---|---|
| 自我损耗（ego depletion） | Baumeister 1998 *JPSP* | **未在 Hagger et al. (2016) 的多实验室 Registered Replication Report 中复制**（*PoPS*） |
| 启动效应（priming, 老人步态） | Bargh, Chen & Burrows 1996 *JPSP* | **未在 Doyen et al. 2012 复制** |
| Power posing | Carney, Cuddy & Yap 2010 *Psychol. Sci.* | **混合**——原作者撤回部分主张（Carney 2016） |
| Stereotype threat | Steele & Aronson 1995 *JPSP* | **效应量缩减但未否定**（Many Labs 5） |
| 默认效应（mere exposure） | Zajonc 1968 *JPSP* | **稳健**（多个复制） |

**Skill 启示**：心理学综述 Skill 在引用 2011 年前经典效应时，必须**自动加注**"该效应在复制项目中的状况"（如可查到）—— 这是防御 SSOT-AI-FAILURE-DEFENSES 中的"采样偏倚放大"失败模式。

---

## 6. 预注册声明强制规则（即使未注册也要声明）

> 这是心理学综述区别于医学综述的**关键纪律**——即使综述未预注册，论文中也**必须显式声明**未注册。

### 6.1 *Psychological Review* 的明确要求（EXPERT_E §7.3）

来自 apa.org/pubs/journals/rev：
> "Articles must state whether or not any work was preregistered and, if so, where to access the preregistration. If reviews were pre-registered as protocols or if quantitative analyses were pre-registered, include the registry links in the Method section."

### 6.2 预注册声明的两类标准模板

#### 6.2.1 模板 A：综述已预注册

> "This review's protocol was pre-registered prospectively before data were collected at [stable link to protocol]. We followed the PRISMA-P checklist when preparing the protocol, and we followed PRISMA reporting guidelines for the final report."

**必含元素**：
- 预注册时间点（"prospectively before data were collected"）
- 预注册位置（PROSPERO / OSF Registries / "预见"中文平台 / Registered Reports 链接）
- 协议遵循的标准（PRISMA-P / Registered Report Protocol）
- 最终报告遵循的标准（PRISMA / JARS）

#### 6.2.2 模板 B：综述未预注册

> "This review was not pre-registered. We followed PRISMA reporting guidelines for the final report."

**必含元素**：
- 显式说明"未预注册"
- 最终报告遵循的标准（PRISMA / JARS）

**关键纪律**：**不允许沉默**——即使未预注册也必须显式声明。

### 6.3 预注册偏离的披露（Deviation Disclosure）

如果实际综述与预注册协议有偏离，必须显式披露：

> "Preregistered analyses included [X]. Due to [reason], we additionally conducted exploratory analyses on [Y]. These are clearly labeled as exploratory in the Results section."

**披露要素**：
- 偏离的具体内容（哪些分析新增 / 哪些删除 / 哪些参数变化）
- 偏离原因（数据可获得性 / 审稿建议 / 其他）
- 在报告中如何区分（事后分析必须明确标注 "exploratory"）

### 6.4 适用平台与链接规范

| 平台 | 适用 | 链接示例 |
|---|---|---|
| **PROSPERO** | 系统综述 / 元分析 | https://www.crd.york.ac.uk/prospero/display_record.php?ID=CRDxxx |
| **OSF Registries** | 综述 + 实证研究 | https://osf.io/xxxx |
| **Registered Report Protocol** | 高阶预注册（含 IPA 阶段） | 期刊指定链接 |
| **"预见"中文平台** | 中文心理学综述 | https://psyrr.shu.edu.cn |
| **AsPredicted** | 简化预注册 | https://aspredicted.org/xxx.pdf |

### 6.5 心理学综述 Skill 必做（预注册检查列表）

每次心理学综述 Skill 启动时，主 Agent 必须在 Method 段落生成 §6.2 的 A/B 模板之一。决策树：

```
本综述是否预注册？
├── 是 → 模板 A
│   ├── PROSPERO 链接 → 填入
│   ├── OSF 链接 → 填入
│   ├── 中文场景"预见"链接 → 填入
│   └── 偏离已发生 → §6.3 披露段附加
│
└── 否 → 模板 B（"This review was not pre-registered..."）
    └── **不允许沉默**——必须显式声明未注册
```

**Skill 实施**：在 SKILL.md 的 L11（写作报告）阶段，强制 SubAgent 在 Method 段落首句产出预注册声明（A 或 B），不允许跳过。

---

## 7. 心理学专属操作清单（按 12 阶段组织）

> **本节是 PSYCHOLOGY-SUPPLEMENTS 的终极产出**——按综述生命周期 12 阶段（详见 SSOT-LIFECYCLE-12-PHASES.md）组织，让 Skill 直接转化使用。每条标注：**强制级别**（[强制]/[推荐]/[可选]）+ **来源** + **与通用综述（PRISMA）的差异**。

### 阶段 L1：综述类型识别与确认

| # | 要求 | 强制级别 | 来源 | 心理学差异 |
|---|---|---|---|---|
| L1.1 | 明确综述类型：narrative review / scoping review / systematic review / **量化元分析（→ JARS-Quant Table 9）** / **质性元分析（→ JARS-Qual Table 2）** / **mixed methods review（→ JARS-MM）** / **integrative review（Whittemore & Knafl 2005）** / **theoretical review（*Psychological Review* 风格）** / **量表测量综述（COSMIN）** | [强制] | APA JARS / Whittemore & Knafl 2005 / COSMIN | 心理学综述类型比医学多 5+（Whittemore / theoretical / RG / MASEM / SCED 综述） |
| L1.2 | 与投稿期刊政策对齐（详见 §4） | [强制] | apa.org 期刊页 | APA Level 2 期刊强制 JARS |
| L1.3 | 区分 narrative review 与 qualitative meta-analysis（APA 7 §1.6 严格要求） | [强制] | APA 7 Section 1.6 | 医学不区分 |

### 阶段 L2：研究问题与理论框架

| # | 要求 | 强制级别 | 来源 | 心理学差异 |
|---|---|---|---|---|
| L2.1 | 阐述**理论框架**——综述要服务于哪个理论？修订/扩展/挑战哪个理论？ | [强制] | JARS-Quant 2018 §INTRODUCTION | PRISMA 仅要求 rationale；不要求理论框架 |
| L2.2 | 假设分为 **primary（预先设定）/ secondary（预先设定）/ exploratory（事后）** 三组 | [强制] | JARS-Quant 2018 | PRISMA 不要求分组 |
| L2.3 | 阐述**构念效度**考虑——综述变量是否反映目标心理构念？ | [强制]（量化） | JARS-Quant Table 9 §METHOD | PRISMA 无相应要求 |
| L2.4 | 报告 outcome measures 的**心理测量学特征**（信度系数 α/ω、收敛/区分效度） | [强制]（量化） | JARS-Quant Table 9 §INTRODUCTION | PRISMA 仅 #11/#10a 列 outcome list |
| L2.5 | 心理学版本 PICO：**P**（人群）+ **I**（干预/暴露）+ **C**（对照）+ **O**（含构念测量） | [强制] | Cooper 5e Ch.2 | 医学 PICO 不强制构念维度（详见 SSOT-PICO-FRAMEWORKS） |
| L2.6 | 中文综述：必须有"自己的理论建构"（《心理科学进展》要求；详见 SSOT-CHINESE-CONTEXT） | [强制]（中文） | journal.psych.ac.cn | 中文期刊更严 |

### 阶段 L3：协议预注册

| # | 要求 | 强制级别 | 来源 | 心理学差异 |
|---|---|---|---|---|
| L3.1 | 预注册（PROSPERO / OSF Registries / "预见"中文平台 / Registered Report Protocol） | [强制]（量化元分析） | OSC 2015 / *Psych Review* 政策 | 心理学顶刊近年强制 |
| L3.2 | **预注册声明**——即使未注册也需声明（详见 §6） | [强制] | *Psych Review*, JARS | PRISMA 不强制声明 |
| L3.3 | 偏离预注册的披露（如有；详见 §6.3） | [强制] | OSF / Registered Reports | 心理学 Open Science 文化 |
| L3.4 | 中文期刊：填写"综述论文自检报告"或"元分析论文自检报告" | [强制]（中文） | journal.psych.ac.cn / xb.psych.ac.cn | 中文独有 |

### 阶段 L4：检索策略

| # | 要求 | 强制级别 | 来源 | 心理学差异 |
|---|---|---|---|---|
| L4.1 | 数据库优先级：**APA PsycInfo（必选）+ PubMed/MEDLINE + Web of Science + Scopus + ERIC（教育心理）+ ProQuest Dissertations** | [强制] | Bramer et al. 2017 | 医学综述无 PsycInfo 强制 |
| L4.2 | 使用 **APA Thesaurus of Psychological Index Terms**（不只是 MeSH） | [强制] | APA PsycInfo 文档 | 医学用 MeSH/Emtree |
| L4.3 | 中文综述：**CNKI + 万方 + 维普 + CSSCI** 同步检索（详见 SSOT-CHINESE-CONTEXT） | [强制]（中文） | 中文期刊投稿指南 | 中文独有 |
| L4.4 | 灰色文献：**PsyArXiv（预印本）+ ProQuest Dissertations + OSF Registries（注册研究）** | [推荐] | OSF | 心理学预印本文化 |
| L4.5 | 引文追踪：backward chasing + forward chasing（Web of Science / Google Scholar） | [推荐] | JARS-Quant | 与医学共享 |
| L4.6 | 中英文概念映射表（详见 SSOT-CHINESE-CONTEXT） | [强制]（中文） | 经验最佳实践 | 中文独有 |

### 阶段 L5：检索执行与文档化

| # | 要求 | 强制级别 | 来源 | 心理学差异 |
|---|---|---|---|---|
| L5.1 | PRISMA-S 16 项检索文档化（详见 SSOT-PRISMA-S-TEMPLATE） | [强制] | PRISMA-S 2021 | 与医学共享 |
| L5.2 | Bramer EndNote 6 步去重 | [推荐] | Bramer et al. 2016 | 与医学共享 |
| L5.3 | PsycInfo 字段限定符（如 SU=、ID=、TM=、AG=） | [强制] | EBSCO PsycInfo 文档 | 医学综述常忽略心理学专属字段 |

### 阶段 L6：纳入排除与筛选

| # | 要求 | 强制级别 | 来源 | 心理学差异 |
|---|---|---|---|---|
| L6.1 | **双人独立筛选**——单 SubAgent 筛选不符合 JARS-Quant 要求 | [强制] | JARS-Quant | 与医学共享但 JARS 更严 |
| L6.2 | 筛选一致性：报告 **Cohen's κ** 或 % agreement | [强制] | JARS-Quant | 医学常省略 κ 报告 |
| L6.3 | 不一致解决方法：第三方裁定 / 讨论达成共识 | [强制] | JARS-Quant | 与医学共享 |
| L6.4 | PRISMA 流程图（含每阶段排除原因；详见 SSOT-PRISMA-FLOW-DIAGRAM） | [强制] | PRISMA 2020 | 与医学共享 |
| L6.5 | 多重发表处理：标记 primary report；多次报告同一样本只用一次 | [强制] | JARS-Quant | 心理学多重发表常见 |
| L6.6 | 排除研究**附完整理由**列表（"met many but not all inclusion criteria"） | [强制] | JARS-Quant | JARS 比 PRISMA 更严 |

### 阶段 L7：数据提取与编码

| # | 要求 | 强制级别 | 来源 | 心理学差异 |
|---|---|---|---|---|
| L7.1 | 结构化编码表（**不能只是"传递摘要元数据"**；详见 SSOT-EXTRACTION-FIELDS） | [强制] | Cooper 5e Ch.4 | 与医学共享 |
| L7.2 | 必含字段：**effect size + variance + sample size + reliability（α/ω）+ construct validity + study design + moderators** | [强制]（量化） | JARS-Quant | 心理学独有：reliability + construct validity |
| L7.3 | 双人独立编码 + 一致性指标（**Cohen's κ for nominal、ICC for continuous**） | [强制] | JARS-Quant | 心理学严格强制 ICC |
| L7.4 | 报告 **inter-coder reliability** | [强制] | JARS-Quant | 医学常省略 |
| L7.5 | 编码冲突的解决方法 | [强制] | JARS-Quant | 与医学共享 |
| L7.6 | **预注册研究状态字段**（preregistered_y/n） | [强制] | OSC / JARS-Quant 2018 | 心理学独有（复制危机响应） |
| L7.7 | **数据/代码可获取性字段**（data_code_availability） | [强制] | JARS-Quant 2018 | 心理学严格 |

### 阶段 L8：风险偏倚评估

| # | 要求 | 强制级别 | 来源 | 心理学差异 |
|---|---|---|---|---|
| L8.1 | 根据研究设计选用**对应工具**（详见 §3 决策表 + SSOT-ROB-TOOL-MAPPING） | [强制] | JARS-Quant | 与医学共享框架 |
| L8.2 | **RCT 心理治疗** → Cochrane RoB 2 + **Metapsy 扩展**（24 项 SQ） | [强制] | Metapsy 2025 | 心理治疗特化（医学 RCT 无对应扩展） |
| L8.3 | **单被试设计（SCED）** → **RoBiNT Scale** 或 SCED Scale —— **不可用** RoB 2 | [强制] | Tate et al. 2008, 2013, 2015 | 心理学独有 |
| L8.4 | **量表/PROM 综述** → **COSMIN Risk of Bias 2.0** | [强制] | Mokkink et al. 2024 | 心理学独有 |
| L8.5 | **横断面研究** → JBI Cross-Sectional 或 AXIS | [强制] | JBI / Downes et al. 2016 | 与医学共享 |
| L8.6 | **质性研究** → CASP 或 JBI Qualitative | [强制] | CASP / JBI | 与医学共享 |
| L8.7 | **fMRI 综述** → fMRI Reporting Guidelines + COBIDAS（OHBM 2017） | [强制]（神经心理） | Poldrack 2008 / Nichols 2017 | 心理学独有 |
| L8.8 | 双人独立评估 + 一致性 | [强制] | JARS-Quant | 与医学共享但 JARS 严格 |

### 阶段 L9：综合方法

#### L9-A：量化综合（Meta-Analysis）

| # | 要求 | 强制级别 | 来源 | 心理学差异 |
|---|---|---|---|---|
| L9-A.1 | 效应量度量与公式（Cohen's d、Hedges' g、r、OR、SMD；详见 SSOT-EFFECT-SIZE-DECISION） | [强制] | JARS-Quant | 与医学共享 |
| L9-A.2 | 默认 **Hedges' g**（小样本偏倚校正）—— 不只是 Cohen's d | [强制]（量化） | JARS-Quant + Borenstein 2e | 医学常用 Cohen's d |
| L9-A.3 | 加权方法（inverse variance / sample size / DerSimonian-Laird / REML / Hunter-Schmidt） | [强制] | JARS-Quant | 与医学共享 |
| L9-A.4 | 异质性处理：报告 **τ²、I²、Q 检验、95% 预测区间（PI）** | [强制] | IntHout et al. 2016 | 心理学异质性更大，PI 必报 |
| L9-A.5 | **依赖效应量处理**：RVE（robumeta + clubSandwich） / 三层元分析（metafor::rma.mv） / MASEM（metaSEM）（详见 §2.1-§2.3） | [强制] | Hedges et al. 2010 / Cheung 2014 / 2015 | 心理学独有（医学 IPD-MA 不同路径） |
| L9-A.6 | **心理测量伪迹校正**（Hunter-Schmidt）：信度衰减、范围限制、二分化 → **psychmeta**（详见 §2.4） | [推荐]（量表数据） | Schmidt & Hunter 2015 | 心理学独有 |
| L9-A.7 | **MASEM**（如目标是中介/调节模型综合）→ **metaSEM**（详见 §2.3） | [推荐]（中介模型） | Cheung 2015 | 心理学独有 |
| L9-A.8 | **信度概化**（如综述对象是量表的信度）→ **REGEMA Guidelines**（详见 §2.5） | [推荐]（量表综述） | Vacha-Haase 1998 | 心理学独有 |
| L9-A.9 | 元回归与调节分析：区分 **预设 vs 事后**；用 Knapp-Hartung 校正 | [强制] | JARS-Quant | 心理学严格区分 |
| L9-A.10 | 出版偏倚检验：**至少 2 种**——funnel plot（contour-enhanced）+ Egger / Harbord **+** 心理学补充：p-curve（详见 §2.6）/ PET-PEESE（§2.7）/ RoBMA（§2.8）/ Selection Models | [强制] | JARS-Quant + Simonsohn 2014 | 心理学独有 p-curve / RoBMA |
| L9-A.11 | 软件名称版本 + **统计代码位置**（必须报告） | [强制] | JARS-Quant | 与医学共享但 JARS 显式 |
| L9-A.12 | 贝叶斯方法（如使用）：先验分布选择 + 模型拟合度 | [强制]（贝叶斯） | JARS-Quant | 心理学独有强制要求 |
| L9-A.13 | **z-curve 复制率分析**（如纳入大量 2011 年前经典研究；详见 §5） | [推荐] | Brunner & Schimmack 2020 | 心理学独有 |

#### L9-B：质性综合（Qualitative Meta-Synthesis）

| # | 要求 | 强制级别 | 来源 | 心理学差异 |
|---|---|---|---|---|
| L9-B.1 | 选用具体方法：**meta-ethnography（Noblit & Hare）**/ **thematic synthesis（Thomas & Harden 2008）**/ **meta-aggregation（JBI）**/ **critical interpretive synthesis（Dixon-Woods）**/ **framework synthesis** | [强制] | JARS-Qual | 心理学详细分类 |
| L9-B.2 | **Researcher Description**——必须**详细描述**研究者人口学-文化-资历-价值观背景 | [强制] | JARS-Qual Table 2 | ENTREQ 仅"reflexivity"；JARS 严 |
| L9-B.3 | **Approach to Inquiry**——明确披露 descriptive / interpretive / feminist / psychoanalytic / postpositivist / critical / postmodern / constructivist / pragmatic 取向 | [强制] | JARS-Qual Table 2 | 心理学独有详细分类 |
| L9-B.4 | **Methodological Integrity**——既评估二级分析、也评估一级研究 | [强制] | JARS-Qual Table 2 | ENTREQ 仅评估 primary studies |
| L9-B.5 | 引用 **primary studies 原文** illustrate themes | [强制] | JARS-Qual Table 2 | ENTREQ 不强制 |
| L9-B.6 | **Situatedness（情境性）**——反思被综述研究的情境 | [强制] | JARS-Qual Table 2 | JARS 独有 |
| L9-B.7 | **Multiple insights**——允许多重解释 | [推荐] | JARS-Qual Table 2 | JARS 独有 |

#### L9-C：整合综述（Integrative Review）

| # | 要求 | 强制级别 | 来源 | 心理学差异 |
|---|---|---|---|---|
| L9-C.1 | 走完 Whittemore & Knafl 5 阶段（Problem Identification → Literature Search → Data Evaluation → Data Analysis → Presentation） | [强制] | Whittemore & Knafl 2005 *JAN* | 心理学独有方法 |
| L9-C.2 | 数据分析阶段使用 4 子步技术（Reduction / Display / Comparison / Verification） | [强制] | Whittemore & Knafl 2005 | 心理学独有 |
| L9-C.3 | 跨范式整合（实验+质性+理论文章可同时纳入） | [推荐] | Whittemore & Knafl 2005 | 心理学独有 |

#### L9-D：理论综述（Theoretical Review，*Psychological Review* 风格）

| # | 要求 | 强制级别 | 来源 | 心理学差异 |
|---|---|---|---|---|
| L9-D.1 | 不强制 PRISMA 检索协议 | [允许] | APA 7 §1.6 | 心理学独有 |
| L9-D.2 | 重点是**理论建构与论证**，不是证据累积 | [强制] | APA 7 §1.6 | 心理学独有 |
| L9-D.3 | 允许 propositions / postulates（命题、公设）的形式 | [允许] | *Psych Review* 范式 | 心理学独有 |
| L9-D.4 | 通常以新理论或理论修订作为产出 | [推荐] | *Psych Review* 范式 | 心理学独有 |

### 阶段 L10：GRADE / 证据质量评估

| # | 要求 | 强制级别 | 来源 | 心理学差异 |
|---|---|---|---|---|
| L10.1 | 投医学期刊 → **GRADE 完整框架**（详见 SSOT-GRADE-FRAMEWORK） | [强制] | Cochrane Ch.14 | 与医学共享 |
| L10.2 | 投心理学期刊 → JARS 等价物（每个发现的"strength of evidence"） | [推荐] | JARS-Quant | 心理学不严格用 GRADE |
| L10.3 | 质性综述 → **GRADE-CERQual** | [强制]（质性） | Lewin et al. 2018 | 与医学共享 |
| L10.4 | Summary of Findings 表 9 字段 | [强制] | GRADEpro | 与医学共享 |

### 阶段 L11：写作与报告

#### L11-A：APA 7 写作规范

| # | 要求 | 强制级别 | 来源 | 心理学差异 |
|---|---|---|---|---|
| L11-A.1 | APA 7 章节结构（Title / Abstract / Introduction / Method / Results / Discussion） | [强制] | APA 7 | 与医学共享但 APA 体例严 |
| L11-A.2 | APA 7 引用格式（Author-Date）——**严格**遵守 | [强制] | APA 7 | 医学常用 Vancouver |
| L11-A.3 | **Bias-Free Language**（年龄、残疾、种族民族、性取向、SES） | [强制] | APA 7 Chapter 5 | 心理学独有 |
| L11-A.4 | **JARS-REC**——种族民族文化的报告（2024 后） | [强制]（2024 后） | APA JARS-REC 2024 | 心理学独有 |
| L11-A.5 | 统计符号斜体规范（M, SD, t, F, r, p, d, g 斜体；α, β, η², ω² 正体） | [强制] | APA 7 Chapter 6 | 心理学严格 |
| L11-A.6 | 推论统计：**检验统计量 + 自由度 + 精确 p 值 + 效应量 + CI** | [强制] | APA 7 + JARS | 心理学绝对强制 |
| L11-A.7 | 摘要 ≤ 250 词 | [强制] | APA 7 | 医学常 300-500 字结构化 |
| L11-A.8 | 中文综述：摘要 200-500 字（按期刊）；长英文摘要 500-1,000 词（《心理学报》） | [强制]（中文） | 三大中文期刊 | 中文独有 |

#### L11-B：报告内容（按 12 差异）

| # | 要求 | 强制级别 | 来源 | 心理学差异 |
|---|---|---|---|---|
| L11-B.1 | 每个研究的效应量 + 95% CI（理想为 forest plot） | [强制] | JARS-Quant | JARS 比 PRISMA 严 |
| L11-B.2 | 加权平均效应量 + CI + **预测区间** | [强制] | IntHout et al. 2016 | 心理学严格 |
| L11-B.3 | 异质性诊断 | [强制] | JARS-Quant | 与医学共享 |
| L11-B.4 | 出版偏倚结果（funnel + Egger + p-curve / PET-PEESE / RoBMA 至少其一） | [强制] | JARS-Quant + Simonsohn 2014 | 心理学严格 |
| L11-B.5 | **Adverse and Harmful Effects** 独立小节（即使无 adverse 也要 "none reported"） | [强制]（临床综述） | JARS-Quant Table 9 §RESULTS | JARS 独有独立小节 |
| L11-B.6 | 与既往综述异同 | [强制] | JARS-Quant | 与医学共享 |
| L11-B.7 | 替代解释（confounding、统计 power、构念效度） | [强制] | JARS-Quant | 心理学严格 |

### 阶段 L12：自评

| # | 要求 | 强制级别 | 来源 | 心理学差异 |
|---|---|---|---|---|
| L12.1 | AMSTAR 2 16 项自评（详见 SSOT-AMSTAR-2-CHECKLIST） | [强制] | Shea et al. 2017 | 与医学共享 |
| L12.2 | 心理学：**APA 旗舰期刊自检**（投 *Psychological Review* 用 JARS 12 差异核对；投 APA Level 2 用 TOP 框架） | [强制]（投 APA） | apa.org 期刊页 | 心理学独有 |
| L12.3 | 中文：**填写期刊自检报告**（《心理科学进展》/《心理学报》） | [强制]（中文） | 中文期刊投稿指南 | 中文独有 |
| L12.4 | **预注册声明 vs 实际偏离**核对（详见 §6.3） | [强制] | OSF | 心理学独有 |
| L12.5 | **数据/代码上传**到 OSF / GitHub | [强制] | JARS-Quant 2018 | 心理学严格 |
| L12.6 | CRediT 作者贡献分类 | [推荐] | CRediT | 心理学逐渐普及 |

---

## 8. 与其他 SSOT 的对接

### 8.1 引用关系图

```
SSOT-PSYCHOLOGY-SUPPLEMENTS
├── 引用 SSOT-REPORTING-STANDARDS §3（12 差异完整表）/ §4.2（期刊矩阵）/ §5（心理学专属选择规则）
├── 引用 SSOT-SYNTHESIS-METHODS §11（8 议题方法 + R 包） / §10（出版偏倚通用部分）
├── 引用 SSOT-EFFECT-SIZE-DECISION §6（Hedges' g 校正） / §7（心理学量表特殊处理）
├── 引用 SSOT-ROB-TOOL-MAPPING §11（心理学专用工具完整 SQ）
├── 引用 SSOT-EXPERT-METHODOLOGY-INSIGHTS §3（教材冲突仲裁立场）
├── 引用 SSOT-AI-FAILURE-DEFENSES（4 类 LLM 失败模式 → 心理学场景的额外防御）
├── 引用 SSOT-LIFECYCLE-12-PHASES（12 阶段定义）
├── 引用 SSOT-PICO-FRAMEWORKS（心理学版本 PICO）
├── 引用 SSOT-PRISMA-S-TEMPLATE（PsycInfo 字段限定符与检索文档化）
├── 引用 SSOT-GRADE-FRAMEWORK（GRADE-CERQual 质性）
├── 引用 SSOT-AMSTAR-2-CHECKLIST（综述自评）
├── 引用 SSOT-EXTRACTION-FIELDS（结构化编码字段）
└── 与 SSOT-CHINESE-CONTEXT 平级（心理学 ∪ 中文场景同时加载两者）
```

### 8.2 与 6 个综述 Skill 的对接

| Skill | 是否加载本 SSOT | 加载条件 |
|---|---|---|
| **review-methodology-foundations** | 始终（作为 references） | 底座 Skill，所有心理学场景从这里链入 |
| **field-overview-review** | 条件 | 综述题材属于心理学（用户关键词或自动判定） |
| **field-evolution-review** | 条件 | 心理学领域发展史（如认知心理学发展） |
| **literature-set-review** | 条件 | 已有文献集属于心理学 |
| **systematic-review** | 条件 | 心理学系统综述（特别是临床、教育、组织） |
| **meta-analysis** | **几乎始终**（心理学元分析的 8 议题对接此 Skill） | meta-analysis 的核心场景大多属心理学 |
| **theoretical-review** | **几乎始终**（理论综述是心理学独有） | 理论综述本身就是心理学场景 |

### 8.3 与 SSOT-AI-FAILURE-DEFENSES 的扩展（心理学场景额外失败模式）

PSYCHOLOGY-SUPPLEMENTS 在 SSOT-AI-FAILURE-DEFENSES 4 类核心失败模式之外，识别**心理学场景独有**的额外失败模式：

| 失败模式 | 描述 | 防御 |
|---|---|---|
| **F-PSY-1：经典效应盲目沿用** | SubAgent 引用未复制的经典效应（如自我损耗、power posing）作为定理 | §5.4 警示库强制查阅；引用 2011 年前研究时附复制状态 |
| **F-PSY-2：p-curve 误用** | 对 omnibus 检验或非"test of interest"的 p 值池跑 p-curve | §2.6 显式说明"test of interest"选择规则 |
| **F-PSY-3：信度衰减校正过度** | 对抽样误差很小的合并效应做 attenuation correction，放大噪音 | §2.4 警示陷阱 |
| **F-PSY-4：信度概化误归类** | 把 RG（信度系数综合）误归为一般元分析 | §2.5 强调 RG 的"effect 是信度系数"特殊性 |
| **F-PSY-5：理论综述方法论挪用** | 把 PRISMA 流程强加于理论综述 | §1.2.1 综述类型差异适用矩阵；§7 L9-D 理论综述允许不强制 PRISMA |
| **F-PSY-6：APA Level 误判** | SubAgent 不知道目标期刊的 Level，按一般标准生成 | §4 期刊政策必查 |
| **F-PSY-7：预注册沉默** | 综述未预注册时 SubAgent 直接不写预注册段 | §6.2.2 模板 B 强制：未注册也必须显式声明 |

---

## 9. 自检（落盘前必查）

- [x] **APA JARS 12 处差异完整？** —— §1.1 精炼版索引（一句话每条）+ §1.2 心理学场景应用细节；完整对比表引用 SSOT-REPORTING-STANDARDS §3.1
- [x] **心理学元分析 8 议题每个有方法描述 + R 包 + CRAN 链接 + 适用场景？** —— §2.1-§2.8 每个议题独立小节，含决策门槛、心理学典型场景、R 包 CRAN 链接、应用案例、常见误用陷阱
- [x] **9 类研究设计的方法学评估工具映射？** —— §3.1 决策表（9 类设计 × 推荐主工具 × 备选 × 详细 SQ 章节引用 SSOT-ROB-TOOL-MAPPING）
- [x] **APA 旗舰期刊政策（Psychological Review/Bulletin/CPR/Annual Review of Psychology）？** —— §4.1 旗舰期刊 JARS 强制度表 + §4.2 关键洞见 + §4.3 APA 89 期刊 Level 系统
- [x] **复制危机响应（OSC 2015、Many Labs、预注册、z-curve）？** —— §5.1 时间线 + §5.2 Skill 必做 + §5.3 5 个动作 + §5.4 警示效应库
- [x] **预注册声明强制规则（即使未注册也要声明）？** —— §6.1-§6.5 含两类标准模板（A 已注册 / B 未注册）+ 偏离披露 + 适用平台
- [x] **12 阶段心理学专属操作清单可用？** —— §7 L1-L12 完整 + 每条标注强制级别 + 来源 + 心理学差异
- [x] **与其他 SSOT 边界清晰、不重复？** —— §0.2 分工表 + §8.1 引用关系图；不重复 12 差异完整表（仅引用）、不重复 8 议题 R 包详细描述（场景化补充）、不重复 RoB 工具 SQ（仅决策映射）
- [x] **R 包必须有 CRAN 链接？** —— §2 所有 R 包均含完整 CRAN URL（robumeta、clubSandwich、wildmeta、metafor、metaSEM、psychmeta、puniform、RoBMA、zcurve）
- [x] **引用统一？** —— 全文用 (Cochrane v6.5 Ch.X §Y.Y) / (JARS-Quant Table 9 §SECTION) / (Cooper 5e Ch.X) / (APA 7 Chapter X) / (Author Year) 标准格式
- [x] **预估 400-500 行 + TOC？** —— TOC 在文首（§"目录"）；总长度落在 400-500 行目标范围内（核心 §1-§7 + 附录 §0/§8/§9）

---

---

## §10 应用与回归导航

| 调用 Skill / SSOT | 调用阶段 / 章节 | 应集成的章节 | 读完应回到 |
|---|---|---|---|
| meta-analysis | 心理学场景必读 | §2 8 议题 + §3 RoB 映射 + §1 JARS-Quant | SKILL.md §4.2 L9 心理学元分析 |
| theoretical-review | 默认必读（多数 APA 期刊） | §4 APA 旗舰期刊 + §5 复制危机 | SKILL.md §4 L11 论证写作 |
| systematic-review | 心理学场景 | §3 9 类设计 RoB + §1 JARS-Quant | SKILL.md §4 L8 RoB + L11 写作 |
| field-overview-review | 心理学场景 | §1 12 差异 + §7 12 阶段操作清单 | SKILL.md §4 L11 写作 |
| field-evolution-review | 心理学场景 | §5 复制危机时间线 + §1 JARS Mixed | SKILL.md §4 路径 A/B 写作 |
| literature-set-review | 心理学场景 | §7 12 阶段操作清单 | SKILL.md §4 L11 写作 |
| SSOT-REPORTING-STANDARDS | §1 | §1 12 差异（精炼版应用 — 父 SSOT 给完整表） | REPORTING §3 12 差异完整 |
| SSOT-SYNTHESIS-METHODS | §11 | §2 8 议题（场景化决策 — 父 SSOT 给 R 包） | SYNTHESIS §11 R 包细节 |
| SSOT-ROB-TOOL-MAPPING | §3-§11 | §3 心理学决策映射（父 SSOT 给 SQ） | ROB §11 心理学工具 SQs |
| SSOT-EFFECT-SIZE-DECISION | §7 | §2.4 信度衰减校正（父 SSOT 给公式） | EFFECT-SIZE §7 心理学量表 |

---

**SSOT-PSYCHOLOGY-SUPPLEMENTS.md 落盘完成。** Wave 5.2.2-A 修缮：应用 C7 frontmatter 三字段类型分层 + 应用与回归导航（boundary 已是"必读触发"措辞 — A 级范本保留）。
