---
ssot_id: SSOT-REVIEW-TYPES
version: 1.0.0
last_updated: 2026-04-28
authority: Decisional
layer: 1.A

references:
  hard_dependencies: []
  boundary_partners: []
  weak_references: []

cross_layer_consumers:
  - skill: field-overview-review
    stage: L1
    action: 综述类型 5 问决策 / Skill 间切换决策
  - skill: field-evolution-review
    stage: L1
    action: 综述类型 5 问决策 + 时间维度判定
  - skill: literature-set-review
    stage: L1
    action: 综述类型 5 问决策 + 路径 A/B 选择
  - skill: systematic-review
    stage: L1
    action: 综述类型 5 问决策（确认严格 PRISMA 路径）
  - skill: meta-analysis
    stage: L1
    action: 综述类型 5 问决策（确认量化合并路径）
  - skill: theoretical-review
    stage: L1
    action: 综述类型 5 问决策（确认理论建构路径）
  - ssot: SSOT-LIFECYCLE-12-PHASES
    section: §3
    purpose: 综述类型 × 阶段适用矩阵
  - ssot: SSOT-PICO-FRAMEWORKS
    section: §1
    purpose: 14 PICO 框架适用矩阵的综述类型坐标
  - ssot: SSOT-SYNTHESIS-METHODS
    section: §1
    purpose: 综合方法决策树的综述类型路径
  - ssot: SSOT-REPORTING-STANDARDS
    section: §1
    purpose: 综述类型 × 报告标准映射

purpose: 综述方法学 7 类综述的定义、判断 5 问决策树、综述类型 → 推荐 Skill 映射，以及综述类型边界与混合处理规则。
boundary: |
  本 SSOT 覆盖**综述类型层面**的定义与决策树；不覆盖具体阶段执行（见 SSOT-LIFECYCLE-12-PHASES）、PICO 构造（见 SSOT-PICO-FRAMEWORKS）、综合方法（见 SSOT-SYNTHESIS-METHODS）。
  综述类型决策是 L1 阶段产物；下游所有阶段均依赖此决策。
---

# SSOT-REVIEW-TYPES：综述类型定义与定位决策树

> **使用判定**：此 SSOT 在以下任一条件成立时由综述 Skill 主动加载：
> (1) 主 Agent 在 L1 阶段需要做综述类型决策（5 问决策树或子类型选择）时
> (2) 用户场景在两个综述类型之间模糊（如 systematic vs scoping vs integrative）时
> (3) Skill 间切换决策（如 FO 升级到 SR / LS 切到 systematic）时
> 不在以上任一条件时，本 SSOT 不应被 SubAgent 加载。

> **何时该读 / 读完回到哪**：
> - **何时该读**：主 Agent 在 L1 启动后立即读（共 6 Skill 共享必读）；任何阶段中发现综述类型选错（如 SR 实为 LS）也应回读
> - **读完回到哪**：回到本 Skill SKILL.md §3 主 Agent 必读完成检查 → 派发 L1 类型决策 SubAgent → 落盘 `decisions/01_type_decision.md`

## 目录

- 章节 0：本文件用途与读法
- 章节 1：7 类综述定义
- 章节 2：判断 5 问决策树
- 章节 3：综述类型 → 推荐 Skill 映射
- 章节 4：每类综述的最小工作流（高层）
- 章节 5：综述类型边界与混合
- 章节 6：教材冲突仲裁记录
- 章节 7：版本与维护

---

## 章节 0：本文件用途与读法

本文件是 Layer 1.A 基础层 SSOT，定义 7 类综述的标准内涵、判断规则与 Skill 路由，**不**定义工作流细节（工作流在各 Skill 内）。

**何时引用本文件**：

- 用户提出综述需求，但未明示综述类型（→ 用章节 2 决策树定位）
- Skill 内部判断"自己是否适合此任务"（→ 用章节 3 映射）
- 用户问"系统综述与整合综述差别"（→ 用章节 1 定义 + 章节 5 边界）
- 解决跨 Skill 的术语漂移（→ 章节 1 定义为权威）

**Decisional 地位**：本文件与其他 SSOT 同级时仍为权威；其他文件提到"综述类型"，以本文件为准。

**读法建议**：

- 第一次接触：读章节 1（定义） + 章节 2（决策树）即可
- 边界情景：补读章节 5（边界与混合） + 章节 6（教材冲突）
- Skill 开发者：补读章节 3（路由表） + 章节 4（最小工作流骨架）

---

## 章节 1：7 类综述定义

7 类综述基于 Grant & Booth (2009) 14 类型 + Cooper 5e Ch.1 + Booth 3e Ch.1 + APA JARS + 心理学传统精炼而来。覆盖现实任务的绝大多数场景；其余 7 类（Critical/Mapping/Mixed Methods/Overview/Qualitative SR/Rapid/State-of-the-Art/Systematic Search and Review/Systematized/Umbrella）通常是这 7 类的细分或组合，由相应 Skill 内部决定具体路径。

### 1.1 叙述综述（Narrative Literature Review）

**定义**：以作者主导的主题划分组织文献，重在论证流畅与故事线索。不强制系统检索协议、不强制质量评估。APA Manual 7 §1.6 把无元分析的"narrative description of a quantitative literature base"明确归为此类，并建议明确称作 "literature reviews or narrative literature reviews"，避免与 qualitative meta-analysis 混淆 (APA Manual 7 §1.6; EXPERT_E §1.1)。

**适用场景**：
- 国内研究生开题、博士资格考试要求的"文献综述"
- 50 年发展史/领域演化的叙事性梳理
- 不需要量化整合的理论或观点综合

**典型期刊**：*Annual Review of Psychology*（部分篇章）、*Psychological Bulletin*（叙事篇章）、《心理科学进展》（按"科学问题"为题，禁止使用"研究综述/进展/回顾与展望"作为标题）

**教材引用**：(Cooper 5e Ch.1 line 686-712); (Booth 3e Ch.1); (Grant & Booth 2009 *Health Inf Libr J* 26(2):91-108 Type "Literature review"); (APA Manual 7 §1.6); (EXPERT_E §1.1, §5.3)

### 1.2 整合综述（Integrative Review）

**定义**：可同时纳入实证、质性、理论、混合方法研究的综合形式。Whittemore & Knafl (2005) 5 阶段框架是心理学/护理学的标杆——Stage 1 问题识别 → Stage 2 文献检索 → Stage 3 数据评估 → Stage 4 数据分析（含 4 子步：reduction/display/comparison/conclusion drawing）→ Stage 5 呈现。比叙述综述更结构化，但比系统综述更灵活、可跨范式。

**适用场景**：
- 健康心理学（chronic illness experience 等）
- 发展心理学的多源整合
- 教育心理学的学习理论综合
- 需要同时容纳"理论文章 + 实证研究 + 质性发现"的整合

**典型期刊**：*Journal of Advanced Nursing*、*Research in Nursing & Health*、*Journal of Counseling Psychology*（部分整合综述）

**教材引用**：(Whittemore & Knafl 2005 *J Adv Nurs* 52(5):546-553); (Grant & Booth 2009 Type 未单列，归于 SALSA 框架内的整合形式); (EXPERT_E §5.1); (Toronto & Remington 2020 *Step-by-Step Guide to Conducting an Integrative Review*)

### 1.3 范围综述（Scoping Review）

**定义**：用于映射某领域研究类型与位置的综述（类比 pilot study 之于 primary research）。回答"领域里有什么"而非"X 是否有效"。Arksey & O'Malley (2005) 五阶段奠基；Levac et al. (2010) 增强（团队迭代 + 利益相关方咨询从可选改为强烈建议）；JBI Manual 2024 Ch.10 + Peters et al. (2020/2021) 是当前操作金标准。使用 PCC 而非 PICO（Population-Concept-Context）。报告标准 PRISMA-ScR 22 项 (Tricco et al. 2018)。

**关键区别**：范围综述对"图表化呈现"（charting）而非"数据提取"（extraction），通常**不**做正式风险偏倚评估（与系统综述明显区分）。

**适用场景**：
- 探索新兴领域的研究范围与概念分布
- 系统综述前的预探索（决定后续 SR 是否可行）
- 政策、教育、社会科学中"领域映射"需求

**典型期刊**：*JBI Evidence Synthesis*、*Implementation Science*、*BMJ Open* (Scoping section)

**教材引用**：(Cooper 5e Ch.1 line 700); (Booth 3e Ch.1); (Grant & Booth 2009 Type "Scoping Review"); (Arksey & O'Malley 2005 *Int J Soc Res Methodol* 8(1):19-32); (Levac et al. 2010 *Implement Sci* 5:69); (JBI Manual 2024 Ch.10); (Peters et al. 2020 *JBI Evid Synth* 18(10):2119-2126)

### 1.4 系统综述（Systematic Review）

**定义**：基于预注册协议、多数据库穷尽检索、双盲筛选与双人提取、按研究设计选 RoB 工具、GRADE 证据等级、PRISMA 2020 27 条逐条报告、AMSTAR 2 自评的高严谨度综述。Cochrane Handbook v6.5 是黄金骨架。综合可为定量（嵌套元分析）或非定量（叙述综合 / SWiM 9 项 / 主题综合 / 框架综合等）。

**关键标志**：
- PROSPERO 或同等平台预注册（中文场景：心理学"预见"平台）
- ≥ 2 个独立数据库（Cochrane Handbook v6.5 Ch.4 强制三库 CENTRAL/MEDLINE/Embase 用于 intervention review）
- 双盲筛选 + 双人提取（机器辅助允许，但不取代人工）
- PRISMA 流程图 4 阶段
- RoB 评估按研究设计选择（RCT → RoB 2；NRSI → ROBINS-I；DTA → QUADAS-2 等）

**适用场景**：
- 投稿到要求 PRISMA 的期刊
- 卫生政策、临床指南、教育干预效果证据综合
- 用户明确要求"systematic review"或要求满足 AMSTAR 2 High/Moderate

**典型期刊**：*Cochrane Database of Systematic Reviews*、*Annual Review of Psychology*（部分系统综述）、*Psychological Bulletin*、*JAMA*、*Lancet*、《心理学报》（特约/权威综述）

**教材引用**：(Cochrane Handbook v6.5 Ch.2-Ch.14); (Grant & Booth 2009 Type "Systematic Review"); (Booth 3e Ch.1); (PRISMA 2020 27 项 Page et al. *BMJ* 2021); (AMSTAR 2 Shea et al. 2017); (EXPERT_C §1.1, §2)

### 1.5 元分析（Meta-Analysis）

**定义**：对效应量做定量整合的统计过程。Cooper 5e Ch.1 line 712 明确："Meta-analysis 仅指统计性整合研究结果的定量过程，**不是**综述类型本身"——通常嵌套在系统综述内（"systematic review with meta-analysis"），但也可独立存在（如已有完整 SR 后追加一次定量整合）。Borenstein 2e 是最权威操作教材。

**关键标志**：
- 效应量提取（Cohen's d / Hedges' g / OR / RR / r / 转换公式）
- 模型选择（fixed vs random vs RVE vs 三层 vs MASEM）
- 异质性检验（I² / Q / τ²）+ 预测区间
- 出版偏倚（funnel plot / Egger / trim-and-fill / p-curve / PET-PEESE / RoBMA）
- 心理学独有 8 议题：RVE / 三层 / MASEM / Schmidt-Hunter 心理测量校正 / 信度概化 / Bayesian / Z-curve / 复制研究比较 (EXPERT_E §3)
- 报告标准：PRISMA 2020（含元分析扩展）+ APA JARS-Quant Table 9（MARS）

**适用场景**：
- 用户已有效应量数据并希望定量整合
- 投稿心理学顶刊的元分析栏目（《心理学报》《心理科学进展》设元分析专栏）
- 干预效果、相关研究、心理测量学合成

**典型期刊**：*Psychological Bulletin*、*Annual Review of Psychology*、*Cochrane Database*、《心理学报》、《心理科学进展》

**教材引用**：(Cooper 5e Ch.1 line 712, Ch.6); (Cochrane Handbook v6.5 Ch.10-13); (Grant & Booth 2009 Type "Meta-Analysis"); (Borenstein, Hedges, Higgins & Rothstein 2e 2021); (Card 2012); (Schmidt & Hunter 3e 2015); (EXPERT_E §3)

### 1.6 理论综述（Theoretical Review）

**定义**：心理学独有的综述形式。重点是理论建构、构念分析、对立理论比较，不是实证证据累积。*Psychological Review* 是其旗舰，文章长度无硬上限（>15,000 词需说明理由）。允许 propositions/postulates 形式，通常以新理论或理论修订作为产出。APA Manual 7 §1.6 明确"theoretical articles do not require empirical synthesis"。Cooper 5e Ch.1 line 704 把理论综述与实证综述（research synthesis）并列，并声明 Cooper 5e 方法论只覆盖后者。

**关键标志**：
- 不强制 PRISMA 检索协议
- 不需要纳入排除标准的形式化
- 不做正式风险偏倚评估（评估的是理论的内部一致性而非证据质量）
- Discussion 部分往往比 Method 部分更长
- 含量化分析时要求声明预注册

**适用场景**：
- 提出新理论框架或修订
- 比较对立理论的解释力
- 心理学构念的理论归一化（如自尊、心理弹性的多源理论整合）

**典型期刊**：*Psychological Review*（旗舰）、*Personality and Social Psychology Review*、*Review of General Psychology*

**教材引用**：(Cooper 5e Ch.1 line 704, 712); (APA Manual 7 §1.6, §3.17); (Hart 2e Ch.4-5 思考导向); (EXPERT_E §5.2 + §5.3)

### 1.7 元叙事综述（Meta-Narrative Review）

**定义**：用于综合"分散在多个研究传统（research traditions）"的文献——每个传统有自己的范式、术语、方法。Wong, Greenhalgh et al. (2013) 6 阶段方法学：计划 → 检索 → 评估 → 综合 → 写作 → 沟通。报告标准 RAMESES 20 项 (Wong et al. 2013 *BMC Med* 11:20)。与系统综述的核心差异：不追求"在所有研究中找出共同效应"，而是承认"不同传统给出不同答案"并对比之。

**适用场景**：
- 50 年以上跨范式领域的演化梳理
- 政策、教育、社会复杂干预的多传统综合
- "为什么不同学派给出不同答案"的问题

**典型期刊**：*Implementation Science*、*Milbank Quarterly*、*Health Services Research*

**教材引用**：(Grant & Booth 2009 Type 未单列，但归入 Meta-Synthesis 家族); (Wong, Greenhalgh, Westhorp, Buckingham & Pawson 2013 *BMC Med* 11:20 + RAMESES 20 项); (Greenhalgh, Robert, Macfarlane et al. 2005 *Soc Sci Med* 61:417-430 奠基)

---

## 章节 2：判断 5 问决策树

5 个 yes/no 问题逐一回答即可定位综述类型。从 Q1 起按顺序回答；遇到分支时跳到指定节点。

### 问题 1：你想回答的是"X 是否有效/效果多大"还是"X 领域有什么"？

**意图**：分离"假设检验/效果估计"与"领域映射"两条主路径。

- **回答"X 是否有效/效果多大"** → 进入 Q2（你是否需要严格 PICO 与 PRISMA）
- **回答"X 领域有什么"或"领域如何演化"** → 进入 Q5（探索新兴领域 vs 综合已有证据）

### 问题 2：你的研究问题是否能用 PICO/PECO 严格构造？

**意图**：检验"假设检验/效果估计"路径上是否能上升到系统综述/元分析。Cochrane Handbook v6.5 Ch.2 明确：PICO 不能严格构造的复杂场景应改用 PICOC/PIRT/PECO/SPIDER 等变体。如果连这些变体都难以构造（例如"理论比较"或"广义现象描述"），通常应转向理论综述或叙述综述。

- **是，可以严格构造** → 进入 Q3（理论 vs 实证 vs 量化整合）
- **否，研究问题更接近"理论建构"或"广义现象"** → **理论综述（Theoretical Review）**

### 问题 3：你的目标是构建/比较理论，还是综合实证证据？

**意图**：在能严格构造研究问题的基础上，区分理论性产出与实证性产出。

- **构建/比较理论** → **理论综述（Theoretical Review）**
- **综合实证证据** → 进入 Q4（量化整合可行性）

### 问题 4：你能拿到效应量数据并打算定量整合吗？

**意图**：判断系统综述是否需要嵌套元分析，或独立做元分析。Cooper 5e Ch.1 line 712 严守"meta-analysis 是定量整合的过程，不是综述类型"——是否做 MA 取决于数据可得性与目标。

- **能且打算做** → **系统综述 + 元分析**（systematic-review Skill + meta-analysis Skill 配套）
- **能但不打算做** 或 **不能（数据稀薄/异质性极高/混合方法）** → **系统综述**（systematic-review Skill 单独使用），综合用 SWiM 9 项 / 叙述综合 / 主题综合 / 框架综合

### 问题 5：你处于探索新兴领域还是综合已发表证据？

**意图**：在"领域有什么"路径上区分映射型综述与综合型综述。

- **探索新兴领域 / 映射研究类型与位置** → **范围综述（Scoping Review）**（Arksey-Levac-Peters / JBI 路径）
- **综合已发表证据 + 跨范式** → **整合综述（Integrative Review）**（Whittemore 5 阶段）
- **梳理领域演化 / 50 年以上跨传统发展史** → 进入 Q5b
  - **单一研究传统的时间叙事** → **叙述综述（Narrative Literature Review）**
  - **多个研究传统的范式对比** → **元叙事综述（Meta-Narrative Review）**

### 决策树终点速查表

| 路径序列 | 综述类型 | 推荐 Skill |
|---|---|---|
| Q1=效果 → Q2=否 | 理论综述 | theoretical-review |
| Q1=效果 → Q2=是 → Q3=理论 | 理论综述 | theoretical-review |
| Q1=效果 → Q2=是 → Q3=实证 → Q4=做MA | 系统综述+元分析 | systematic-review + meta-analysis |
| Q1=效果 → Q2=是 → Q3=实证 → Q4=不做MA | 系统综述 | systematic-review |
| Q1=领域 → Q5=探索 | 范围综述 | field-overview-review（PRISMA-ScR 路径） |
| Q1=领域 → Q5=综合跨范式 | 整合综述 | field-overview-review（Whittemore 路径）/ literature-set-review（Whittemore 路径） |
| Q1=领域 → Q5=演化 → Q5b=单一传统 | 叙述综述 | field-evolution-review（APA 7 路径） |
| Q1=领域 → Q5=演化 → Q5b=多传统 | 元叙事综述 | field-evolution-review（RAMESES 路径） |

---

## 章节 3：综述类型 → 推荐 Skill 映射

7 类综述 × 6 Skill 矩阵。"主"= 该 Skill 是该类型的主要承载者；"备"= 可作为备选；"—"= 不适合。

| 综述类型 | field-overview-review | field-evolution-review | literature-set-review | systematic-review | meta-analysis | theoretical-review |
|---|---|---|---|---|---|---|
| 1. 叙述综述 | 备（PRISMA-ScR 路径不适合，但 Whittemore 路径可走叙述形态） | **主**（APA 7 路径） | **主**（基于已有文献集的叙述形态） | — | — | 备（理论性叙述时） |
| 2. 整合综述 | **主**（Whittemore 路径） | 备（演化主题的整合时） | **主**（Whittemore 路径，跳过 L4-L5 检索） | — | — | — |
| 3. 范围综述 | **主**（PRISMA-ScR 路径） | 备（演化导向的范围综述） | 备（已有文献集做 charting 时） | — | — | — |
| 4. 系统综述 | — | — | — | **主** | 备（嵌套 MA 时配套） | — |
| 5. 元分析 | — | — | — | 备（系统综述配套时） | **主** | — |
| 6. 理论综述 | — | — | 备（已有文献集做理论分析时） | — | — | **主** |
| 7. 元叙事综述 | — | **主**（RAMESES 路径） | — | — | — | — |

**主 Agent 路由规则**：

- 用户明确指定综述类型 → 直接路由到该类型的"主"Skill
- 用户描述需求但未指定类型 → 用章节 2 决策树定位 → 路由到"主"Skill
- 主 Skill 在执行中发现任务实际属于另一类（如声明系统综述但实际无预注册、无双盲）→ 提示用户改用相应 Skill 或降级到现实可达的类型
- 一个综述任务可能跨多个 Skill：例如"系统综述 + 元分析"由 systematic-review 主导、meta-analysis 在 L9 阶段被调用

---

## 章节 4：每类综述的最小工作流（高层）

**只给高层骨架，详细工作流在各 Skill 内**。每类综述与 SSOT-LIFECYCLE-12-PHASES 对接（具体哪些 L 阶段保留/简化/跳过，由 SSOT-LIFECYCLE-12-PHASES 章节给出，本节仅指向）。

| 综述类型 | 最小工作流 | LIFECYCLE 对接 |
|---|---|---|
| 1. 叙述综述 | 主题划分 → 文献综合 → 写作 → APA 7 报告 | L1, L2 (简化), L7 (轻量), L9, L11；L3/L4/L5/L6/L8/L10/L12 通常省略或简化（参见 SSOT-LIFECYCLE-12-PHASES） |
| 2. 整合综述 | Whittemore 5 阶段：问题识别 → 文献检索 → 数据评估 → 数据分析（4 子步） → 呈现 | L1-L9 + L11 完整；L3 推荐；L8 按研究设计选；L10 推荐；L12 简化 AMSTAR |
| 3. 范围综述 | Arksey-Levac-Peters 6 阶段：问题（PCC） → 检索 → 选择 → charting → 整合呈现 → 利益相关方咨询 | L1-L9 + L11；L8 通常跳过；L10 不强制；报告 PRISMA-ScR 22 项 |
| 4. 系统综述 | PROSPERO 协议 → PICO → 检索 → 双盲筛选 → 双人提取 → RoB → 综合 → GRADE → PRISMA → AMSTAR | L1-L12 完整 |
| 5. 元分析 | 效应量提取 → 模型选择 → 异质性 → 子组/元回归 → 出版偏倚 → SoF 表 | L1-L11 完整；通常嵌套于系统综述的 L9 |
| 6. 理论综述 | 理论问题陈述 → 现有理论梳理 → 理论建构 → 实证证据归纳（选择性） → 含义讨论 | L1, L2 (理论问题), L7 (轻量), L9 (理论建构), L11 (APA 7)；L3/L4/L5/L6/L8/L10 通常省略 |
| 7. 元叙事综述 | Wong 6 阶段：计划 → 检索 → 评估 → 综合 → 写作 → 沟通；报告 RAMESES 20 项 | L1-L11 完整；L8 按研究传统差异化；L10 领域级评估 |

---

## 章节 5：综述类型边界与混合

### 5.1 整合综述 vs 范围综述（最容易混淆）

W0B7 已识别 LS（literature-set-review）的现状混合了两类形态。两者的核心差异：

| 维度 | 整合综述（Whittemore） | 范围综述（PRISMA-ScR） |
|---|---|---|
| 问题类型 | "X 现象的多源整合" | "X 领域有什么" |
| 输出形态 | 主题归纳 + 概念整合 | charting 表 + 主题映射 |
| 数据分析 | 4 子步（reduction/display/comparison/conclusion） | charting + narrative summary |
| 是否做 RoB | 推荐（按研究设计） | 通常不做 |
| 是否做 GRADE | 推荐 | 不强制 |
| 报告标准 | Whittemore 5 阶段 | PRISMA-ScR 22 项 |
| 跨范式 | 是（同时纳入实证、质性、理论） | 是（但偏向描述而非整合） |

**判断辅助**：若用户问"我应该选哪个？"——若目标是"理解 X 现象/构念"选整合；若目标是"摸清 X 领域研究分布"选范围。

### 5.2 系统综述与元分析的关系

元分析通常是系统综述 L9 综合阶段的一种实现形式（"systematic review with meta-analysis"）。但也存在：

- **独立元分析**：基于已发表的系统综述追加定量整合，不重做检索
- **不做 MA 的系统综述**：因数据稀薄/异质性极高/混合方法，L9 用 SWiM 9 项 (Cochrane Handbook v6.5 Ch.12) 或叙述综合替代

**Skill 协作**：systematic-review 在 L9 阶段决定是否调用 meta-analysis Skill；调用后 meta-analysis 处理效应量提取至 SoF 表，结果回写到 systematic-review 的 L9 输出。

### 5.3 理论综述与其他类型的关系

理论综述与所有其他类型最显著的区别：**评估对象是理论而非证据**。但理论综述常嵌入实证证据归纳作为支持（如 Bandura 1986 Social Cognitive Theory 综述实证支持其理论框架）。判断标准：

- 主体是"理论建构 + 命题"，证据是辅助 → **理论综述**
- 主体是"证据综合 + 理论解读" → **整合综述** 或 **系统综述**

### 5.4 叙述综述、元叙事综述与"领域演化"的关系

叙述综述是"单一传统的时间叙事"；元叙事综述是"多传统的范式对比"。50 年发展史可以是任一种——若领域只有一个研究传统，走叙述路径；若涉及行为主义→认知主义→具身认知等多传统切换，走元叙事路径。

### 5.5 混合综述

部分项目可能跨多个综述类型，例如：

- "系统综述 + 元分析 + GRADE"——L1-L12 完整 + meta-analysis 嵌套 + GRADE-CERQual 用于质性 (典型见 Cochrane Handbook v6.5)
- "整合综述 + 范围综述"——心理学构念既要映射又要整合时（少见，需用户特殊说明）

混合方案应在用户首次需求确认时显式说明，避免 Skill 间路由摇摆。

---

## 章节 6：教材冲突仲裁记录

### 6.1 JBI vs Cochrane 范围综述定位差异

**冲突**：JBI Manual 2024 Ch.10 主张范围综述可在评估证据强度时使用 JBI 13 套关键评估工具；Cochrane Handbook v6.5（不直接讨论范围综述但默示范围综述与系统综述应严格区分）倾向"范围综述不做正式 RoB"。

**仲裁立场**（来自 SSOT-EXPERT-METHODOLOGY-INSIGHTS）：
- 默认采用 Arksey-Levac-Peters + JBI Ch.10 路径（范围综述 **不**强制 RoB）
- 用户若希望加入 RoB，作为"增强型范围综述"声明，并参考 JBI 13 套工具
- 此时报告标准用 PRISMA-ScR 22 项，但需在方法学章节明示偏离

### 6.2 Whittemore 整合综述与 PRISMA-ScR 范围综述的边界

**冲突**：Whittemore 整合综述允许"跨范式"（实证+质性+理论），但其 5 阶段方法学不与 PRISMA-ScR 完全兼容；PRISMA-ScR 22 项可能要求整合综述无法提供的报告字段（如 charting 表）。

**仲裁立场**：
- 当用户场景跨范式但目标是"概念整合" → Whittemore 5 阶段，报告标准用 Whittemore（不强制 PRISMA-ScR）
- 当用户场景跨范式但目标是"领域映射" → PRISMA-ScR 22 项
- 不允许同时声明两者（避免方法学边界模糊）

### 6.3 APA JARS 对系统综述与元分析的报告差异

**冲突**：APA JARS-Quant Table 9（MARS）对元分析有 12 处加严要求（如必须报告效应量及置信区间、异质性指标、出版偏倚检验），但 PRISMA 2020 27 项中部分条目较松散。

**仲裁立场**：
- 心理学场景默认采用 APA JARS-Quant Table 9（MARS）+ PRISMA 2020 27 项**两套都要**
- 跨学科或非心理学场景仅 PRISMA 2020 27 项
- 详细差异列表见 SSOT-PSYCHOLOGY-SUPPLEMENTS

### 6.4 Cooper 5e 对"meta-analysis 是综述类型"的拒斥

**冲突**：部分文献（包括早期 Grant & Booth 2009 Type 4）把 meta-analysis 列为综述类型；Cooper 5e Ch.1 line 712 明确反对此用法，主张 meta-analysis 仅指"定量整合的过程"。

**仲裁立场**：
- 本 SSOT 在章节 1.5 中遵从 Cooper 5e 立场——meta-analysis 是过程，但本节仍保留"独立元分析任务"作为合法 Skill 路由（meta-analysis Skill），因为存在"基于已发表 SR 追加定量整合"等真实场景
- Skill 间协作以"系统综述 + 元分析"为最常见路径

### 6.5 Whittemore 整合综述与 Cochrane SWiM 综合方法的边界

**冲突**：Whittemore Stage 4 数据分析的 4 子步（reduction/display/comparison/conclusion）与 Cochrane Handbook v6.5 Ch.12 SWiM 9 项有方法学重叠，但术语不同。

**仲裁立场**：
- 整合综述用 Whittemore 4 子步（不调用 SWiM）
- 系统综述用 SWiM 9 项（不调用 Whittemore）
- 两者方法学相似但不互替——以综述类型决定使用哪一套

---

## 章节 7：应用与回归导航

| 调用 Skill | 调用阶段 | 应集成的章节 | 读完应回到 |
|---|---|---|---|
| field-overview-review | L1 | §2 判断 5 问决策树 | SKILL.md §3 派发 L1 类型决策 SubAgent → `decisions/01_type_decision.md` |
| field-evolution-review | L1 | §2 + §5 综述类型边界 | SKILL.md §3 + 时间维度判定 |
| literature-set-review | L1 | §2 + §3 路径 A/B 推荐 | SKILL.md §3 + L0 输入文献集自审 |
| systematic-review | L1 | §1 + §2（确认严格 PRISMA） | SKILL.md §3 4/4 判定矩阵 |
| meta-analysis | L1 | §1 + §3（确认 SR 路径） | SKILL.md §3 + L9 切 MA 阈值确认 |
| theoretical-review | L1 | §1 + §3（理论建构路径） | SKILL.md §3 + 候选理论列表反推 |
| SSOT-PICO-FRAMEWORKS | §1 | 综述类型 → 14 PICO 框架坐标 | 继续在 PICO §2 选定框架 |
| SSOT-LIFECYCLE-12-PHASES | §3 | 综述类型 × 阶段适用矩阵 | 继续在 LIFECYCLE §2 阶段详解 |
| SSOT-SYNTHESIS-METHODS | §1 | 综合方法决策树类型路径 | 继续在 SYNTHESIS §3-§7 |
| SSOT-REPORTING-STANDARDS | §1 | 综述类型 × 报告标准映射 | 继续在 REPORTING §2 |

## 章节 8：版本与维护

| 字段 | 值 |
|---|---|
| 当前版本 | 1.0.0 |
| 创建日期 | 2026-04-26 |
| 修缮日期 | 2026-04-28（Wave 5.2.2-A 应用 C7：frontmatter 三字段类型分层 + 使用判定块 + 应用与回归导航） |
| 创建轮次 | Phase 4 Wave 1.A |
| 主要来源 | Grant & Booth 2009; Cooper 5e Ch.1; Booth 3e Ch.1; APA Manual 7 §1.6, §3.17; Whittemore & Knafl 2005; Wong et al. 2013 RAMESES; Cochrane Handbook v6.5 Ch.2 |

**更新触发条件**：

- 教材发布新版（Cochrane v7、Cooper 6e、Booth 4e 已发布等）→ 评估是否更新章节 1 定义与引用
- 学界引入新综述类型且达到 ≥ 5 篇专著/方法学论文支撑 → 评估是否扩展第 8 类
- 章节 6 教材冲突需要新增仲裁案例 → 增补
- 章节 3 Skill 矩阵在新增/合并 Skill 时同步

**更新流程**：
1. 提议更新方在 Decisional 文档（项目决策日志）登记
2. 主 Agent 评估影响面（哪些 Skill / 哪些下游 SSOT 需联动）
3. 通过用户确认后写入版本号 +1
4. 更新 last_updated 与变更说明
