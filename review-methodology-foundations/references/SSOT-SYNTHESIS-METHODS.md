---
ssot_id: SSOT-SYNTHESIS-METHODS
version: 1.0.0
last_updated: 2026-04-28
authority: Decisional
layer: 1.B

references:
  hard_dependencies:
    - SSOT-REVIEW-TYPES
    - SSOT-LIFECYCLE-12-PHASES
  boundary_partners:
    - SSOT-EFFECT-SIZE-DECISION  # 同层互补（前者跨研究合并，后者单研究效应量）
  weak_references:
    - SSOT-METHODOLOGY-TERMINOLOGY

cross_layer_consumers:
  - skill: systematic-review
    stage: L9
    action: 综合方法选择（meta-analysis / SWiM / Whittemore / Wong / Popay）
  - skill: meta-analysis
    stage: L9
    action: 量化合并 + 异质性 + 出版偏倚 + 心理学 8 议题
  - skill: field-overview-review
    stage: L9
    action: 整合综述（Whittemore 5 阶段）/ 范围综述（Popay 4 元素）
  - skill: field-evolution-review
    stage: L9
    action: 元叙事综合（Wong 6 步）/ 叙述综述
  - skill: literature-set-review
    stage: L9
    action: 整合综述 / 叙述综述（已有文献集）
  - skill: theoretical-review
    stage: L9
    action: 构念综合 / 理论建构（不做 meta-analysis）
  - ssot: SSOT-EFFECT-SIZE-DECISION
    section: §1
    purpose: 边界伙伴 — 单研究效应量计算
  - ssot: SSOT-PSYCHOLOGY-SUPPLEMENTS
    section: §2
    purpose: 心理学元分析 8 议题（RVE / 三层 / MASEM / Hunter-Schmidt 等）
  - ssot: SSOT-GRADE-FRAMEWORK
    section: §2
    purpose: 异质性维度对接 GRADE 降级

purpose: 综述综合方法的统一指南。量化（元分析 / NMA）、质性（叙述 / 整合 / thematic / meta-narrative）、混合（SWiM 7 法）、出版偏倚、心理学 8 议题。
boundary: |
  本 SSOT 覆盖**跨研究合并方法**（meta-analysis + SWiM + Whittemore + Wong + Popay）；单研究效应量见 SSOT-EFFECT-SIZE-DECISION（边界伙伴 — 同层互补）。
  心理学补充的 R 包细节、操作示例、复制危机响应在 SSOT-PSYCHOLOGY-SUPPLEMENTS；本 SSOT 给统一框架与索引锚点。
---

# SSOT-SYNTHESIS-METHODS

> **使用判定**：此 SSOT 在以下任一条件成立时由综述 Skill 主动加载：
> (1) 主 Agent 在 L9 阶段需要选择综合方法（meta-analysis / SWiM / Whittemore / Wong / Popay）
> (2) 派发 Synthesizer SubAgent 前作为必读
> (3) 异质性极端（I² > 75% / k < 5）时的合并失败决策
> 单研究效应量计算见 SSOT-EFFECT-SIZE-DECISION（边界伙伴）。

> **何时该读 / 读完回到哪**：
> - **何时该读**：主 Agent 在 L9 阶段读；MA 在 L9.1 单研究 effect-size 后读两份边界伙伴 SSOT 比较合并门槛
> - **读完回到哪**：回到本 Skill SKILL.md §4 L9 派发 Synthesizer → L10 GRADE / L11 写作

**Purpose**: 综述综合方法（synthesis methods）的统一指南。覆盖量化综合（元分析 / NMA）、质性综合（叙述综述、整合综述、thematic synthesis、meta-narrative）、混合综合（SWiM 7 法）、出版偏倚检验、心理学专属统计议题。所有综述 Skill（systematic-review / meta-analysis / FO / FE / LS / theoretical-review）共用本文档作为综合方法的唯一权威来源。

**Authority**: Decisional. 与 SSOT-EFFECT-SIZE-DECISION 的边界：本文档从效应量到合并、解释（决策树、阈值、合并方式）；不重复效应量计算决策树，引用即可。与 SSOT-PSYCHOLOGY-SUPPLEMENTS 的对接：心理学补充的 R 包细节、操作示例、复制危机响应在 PSYCH 文档；本文档给统一框架与索引锚点。

**Use Convention**: 引用本文档写法 → "参见 SSOT-SYNTHESIS-METHODS §X.Y"。综合方法术语定义引用 SSOT-METHODOLOGY-TERMINOLOGY §9。

---

## 目录（TOC）

- [1. 综合方法决策树（量化 → 质性 → 混合）](#1-综合方法决策树量化--质性--混合)
- [2. 何时不能做元分析（决策规则）](#2-何时不能做元分析决策规则)
- [3. 元分析操作流程](#3-元分析操作流程)
- [4. 网络元分析（NMA）](#4-网络元分析nma)
- [5. SWiM 9 项报告标准](#5-swim-9-项报告标准)
- [6. 7 种叙述综合方法（Cochrane Ch.12）](#6-7-种叙述综合方法cochrane-ch12)
- [7. 整合综述：Whittemore & Knafl 2005](#7-整合综述whittemore--knafl-2005)
- [8. Thematic Synthesis：Thomas & Harden 2008](#8-thematic-synthesisthomas--harden-2008)
- [9. 元叙事综述：Wong & Greenhalgh 6 步](#9-元叙事综述wong--greenhalgh-6-步)
- [10. 出版偏倚检验](#10-出版偏倚检验)
- [11. 心理学统计 8 议题](#11-心理学统计-8-议题)
- [12. LS 写作方法学保留对接](#12-ls-写作方法学保留对接)
- [13. 跨文档边界与版本维护](#13-跨文档边界与版本维护)

---

## 1. 综合方法决策树（量化 → 质性 → 混合）

综合方法选择按数据特征 + 研究问题双轴判定。使用以下决策序列。

### 1.1 数据可得性诊断（Hard Constraints First）

按 `hard-constraints-before-soft-evaluation.md` 原则，先评估硬约束，再评分软维度。

```
Step 1：纳入研究 N ≥ 2？
├── 否（N < 2）→ Structured reporting only（§6.4）；扩大 PICO（Cochrane Ch.12 §12.1 场景 1）
└── 是 → Step 2

Step 2：每个研究是否能提取/计算"效应估计 + 方差"？
├── 全部可提取 → 候选元分析（§3）
├── 部分可提取（仅效应估计，无方差）→ Summarizing effect estimates（§6.1）
├── 仅方向 + p 值 → Combining P values（§6.2）+ Albatross plot
├── 仅方向 → Vote counting based on direction（§6.3）+ Harvest plot / Effect direction plot
└── 数据极稀疏（仅文字描述）→ Structured reporting only（§6.4）

Step 3：跨研究效应度量是否一致？
├── 是 → 进入 Step 4
├── 否，可转换（如 SMD ↔ OR via 公式）→ 转换后元分析；引用 SSOT-EFFECT-SIZE-DECISION §转换表
└── 否，不可转换 → 替代综合（§6）+ 对每组度量分别报告

Step 4：研究/方法学多样性是否过大以致合并无意义？
├── 是（方向不一致、目标人群差异极大）→ 不做元分析（Cochrane Ch.10 §10.10.3 策略 2）；
│                                       但 Cochrane Ch.12 §12.1 仍鼓励"先尝试缩减/解释异质性"
└── 否 → 元分析可行 → 进入 §3

Step 5：研究问题是否涉及 ≥ 3 个干预？
├── 是 → 考虑 NMA（§4），需评估 transitivity
└── 否 → 标准 pairwise meta-analysis（§3）

Step 6：是否含质性研究 / 混合方法？
├── 全部质性 → Thematic synthesis（§8）/ Meta-ethnography（§9）
├── 量质混合 → Integrative review（§7 Whittemore & Knafl 5 阶段）
└── 全部量化 → 元分析或 SWiM（§3 / §5 / §6）
```

### 1.2 研究问题与综合方法的对应（来自 Cochrane Ch.9 Table 9.5.a）

| 研究问题 | 推荐综合方法 | 配套图形 |
|---|---|---|
| 平均效应（FE 同效应假设） | Meta-analysis (FE) | Forest plot（含 summary diamond） |
| 平均效应（RE 分布假设） | Meta-analysis (RE) | Forest plot + 95% PI |
| 是否有任何效应？ | Vote counting (direction) | Harvest plot, Effect direction plot |
| 至少一项研究有效应？ | Combining P values | Albatross plot |
| 效应范围与分布？ | Summarizing effect estimates | Box-whisker, Bubble plot |
| 哪个干预最有效？ | Network meta-analysis | Network diagram, Forest, Rankogram |
| 哪些因素调节效应大小？ | Subgroup / Meta-regression | Forest, Box-whisker, Bubble plot |
| 概念关系演化？ | Meta-narrative review | Conceptual timeline |
| 跨研究主题归纳？ | Thematic synthesis | Thematic map |

### 1.3 综合方法路由（按综述类型）

| 综述类型 | 默认综合方法 | 备选 |
|---|---|---|
| Systematic review (with meta-analysis) | Meta-analysis (§3) | NMA (§4) |
| Systematic review (without meta-analysis) | SWiM 9 项 + 替代方法 (§5, §6) | Structured reporting |
| Meta-analysis | §3 全流程 + §10 出版偏倚 + §11 心理学补充 | NMA (§4) |
| Integrative review | Whittemore & Knafl 5 阶段 (§7) | Thematic synthesis (§8) |
| Scoping review | Structured reporting (§6.4) + tabulation | — |
| Field-overview review | Summarizing effect estimates / Vote counting / Structured reporting | Whittemore (§7) |
| Field-evolution review | Wong & Greenhalgh 6 步 (§9) | Effect direction plot (§6.3) by time slice |
| Literature-set review | Whittemore (§7) + Popay 2006 narrative synthesis | Thematic synthesis (§8) |
| Theoretical review | Conceptual analysis（不强制 PRISMA） | — |
| Umbrella review | Re-meta-analysis or narrative synthesis of SRs | — |

---

## 2. 何时不能做元分析（决策规则）

依据 Cochrane Handbook v6.5 Ch.12 Table 12.1.a 列出的 5 种场景。

### 2.1 五种触发场景

**场景 1：预定义对比的证据有限（< 2 项研究）**
- 触发：纳入研究 < 2，无法计算合并效应
- 应对：扩大 PICO（如更宽 outcome 域、更宽 intervention 类）（Cochrane v6.5 Ch.2 §2.5.3）
- 反例：仅 1 项 RCT 不应被包装为"meta-analysis"

**场景 2：结局或效应估计报告不完整**
- 触发：报告了点估计但无方差/精度；仅报告 p 值与方向；仅报告方向
- 应对：(1) 从其他统计量反算 SE（参见 SSOT-EFFECT-SIZE-DECISION §SE 反算表）；(2) 插补缺失 SD（Cochrane Ch.6 §6.5.2）；(3) 用替代综合方法（§6）

**场景 3：跨研究效应度量不一致**
- 触发：部分研究报告 HR，部分 OR，部分 RR
- 应对：(1) 公共度量重新计算；(2) 在度量间转换（SMD ↔ OR via Hasselblad-Hedges 公式）；(3) 替代综合方法

**场景 4：证据中有重大偏倚**
- 触发：missing studies / missing outcomes / 大量高 RoB 研究
- 应对：(1) 优先 inception cohort 设计；(2) 用结构化呈现 + 视觉显示替代合并效应；(3) 配 ORBIT 分类系统

**场景 5：临床/方法学多样性 + 统计异质性**
- 触发：异质性 I² > 75%；干预效应方向相反
- 应对：**Cochrane 反对仅以异质性为由放弃元分析**——应先尝试缩减/解释异质性（Ch.10 §10.10）；考虑 prediction interval（§3.4）；考虑随机效应模型；最后才放弃

### 2.2 关键反模式

**反模式 1：以"研究太多样"为由跳过元分析**
- Cochrane v6.5 Ch.12 §12.1：异质性是常见但**不充分**的回避理由
- 正确做法：先尝试缩减异质性（如检查数据错误、改 effect measure）；再尝试解释（subgroup / meta-regression）；最后才用替代综合

**反模式 2：仅声称"叙述综合"而不进一步说明方法**
- Cochrane v6.5 Ch.12 §12.2：禁止仅声明"我们做了叙述综合"
- 正确做法：显式声明用了哪种 §6 方法（vote counting / combining p / summarizing / structured reporting）

**反模式 3：基于显著性的计票**
- Cochrane v6.5 Ch.12 §12.2.2.1 明确禁令："have serious limitations and are unacceptable"
- 详见 §6.5

---

## 3. 元分析操作流程

依据 Cochrane Handbook v6.5 Ch.10 全章。

### 3.1 元分析 7 项前置条件（"Do Not Start Here!"）

(Cochrane v6.5 Ch.10 §10.1) 元分析必须建立在以下之上：

1. ✅ 已 formulate review question
2. ✅ 已 specify eligibility criteria
3. ✅ 已 identify and select studies
4. ✅ 已 collect appropriate data
5. ✅ 已 consider risk of bias
6. ✅ 已 plan intervention comparisons
7. ✅ 已 decide what data would be meaningful to analyse

跳过任意一条直接进入统计分析 → Cochrane 明确反模式。

### 3.2 元分析 6 条基本原则

(Cochrane v6.5 Ch.10 §10.2.1)

1. **两阶段过程**：研究内 summary statistic → 研究间加权平均
2. **加权平均公式**：`weighted average = Σ(Yi × Wi) / Σ(Wi)`
3. **FE vs RE**：FE 假设同一 underlying effect；RE 假设效应来自分布
4. **CI + P 值**：从 SE 推 CI（精度）+ p 值（强度）
5. **异质性评估**：所有方法均可评估
6. **缺失数据**：必须考虑（Cochrane Ch.10 §10.12）

### 3.3 FE / RE 模型选择决策树（核心）

(Cochrane v6.5 Ch.10 §10.10.4)

**6 条考量原文**：
1. 决策应基于"effects 是否真的相同"的预期；effects 相同极少见 → 多数支持 RE
2. fixed-effects（复数）解读允许在异质性下使用（Peto 1995, Rice 2018）
3. **FE 忽略异质性**——若用，必须辅以 §10.10.2 异质性调查
4. **RE 给小研究更多权重**；若有 funnel 不对称，会推向小研究方向
5. **Pragmatic approach**：两种都跑；无 funnel 不对称时呈 RE；有时呈 both 或 neither
6. **绝对不能仅基于 Q 检验显著与否**做模型选择

**操作决策树**：

```
是否所有 effect estimates 假设是同一个效应？
├── 是（极少见，仅干预真无效）→ FE
└── 否（默认）→
    是否有 publication bias 或 small-study bias 迹象？
    ├── 是 → 两法都受影响；做 sensitivity 排除小研究 / meta-regression 校正
    └── 否 →
        研究数 ≥ 5？
        ├── 是 → RE（推荐）
        │   ├── Tau² 估计：REML（RevMan 2024+ 默认）/ Paule-Mandel
        │   ├── CI：HKSJ（Tau²>0 且 k>2 时优于 Wald）
        │   └── 必报 95% prediction interval
        └── 否（k=2-4）→ 谨慎解读
            └── HKSJ 与 Wald 都跑做 sensitivity；不机械应用阈值
```

### 3.4 异质性指标阈值

(Cochrane v6.5 Ch.10 §10.10.2)

**Q 检验（Chi²）**：
- 评估 observed differences 是否与 chance 兼容
- **常用 P = 0.10**（不是 0.05）作显著性阈值（功效低）
- **关键陷阱**：研究少时统计功效低，非显著 ≠ 无异质性

**I² 阈值（Cochrane 粗略指引）**：

| I² 区间 | 解读 |
|---|---|
| 0-40% | might not be important |
| 30-60% | moderate heterogeneity |
| 50-90% | substantial heterogeneity |
| 75-100% | considerable heterogeneity |

**Cochrane 警告**："Thresholds for the interpretation of the I² statistic can be misleading"——阈值不能机械应用；研究数少时 I² 与 Tau² 不确定性极大。

**Tau² 估计器**：
- DerSimonian-Laird (1986)：moment-based，最常见但非最优
- **REML**（Harville 1977）：RevMan 2024+ 默认
- Paule-Mandel：仿真研究推荐
- 不存在普遍最优方法（Langan et al 2019）

**95% Prediction Interval（必报）**：

公式：`M ± t_{k-1} × √(Tau² + SE(M)²)`

何时报告：
- 研究数 ≥ 5
- 无 funnel 不对称
- Cochrane v6.5 Ch.10 §10.10.4.3 鼓励默认报告

何时谨慎：研究 < 5；normal 假设不可靠时

**关键解读差异**：
- CI = 平均效应的不确定性
- PI = 未来一个相似研究中 underlying effect 可能落在的区间
- 研究多时 CI 可窄但异质性可大 → 必须 PI 才完整披露

### 3.5 应对异质性的 7 个策略

(Cochrane v6.5 Ch.10 §10.10.3, MECIR C69 Mandatory)

| 策略 | 何时用 |
|---|---|
| 1. Check data correctness | 严重异质性可能是数据错误（如 SE 错填为 SD） |
| 2. Do not do meta-analysis | 方向不一致 + 巨大变异时，平均无意义 |
| 3. Explore heterogeneity | subgroup / meta-regression（§3.6） |
| 4. Ignore heterogeneity | 选 FE（仅作补充分析；单独使用是反模式） |
| 5. Random-effects MA | 异质性"无法解释"时使用，**不是**深度调查的替代 |
| 6. Reconsider effect measure | 异质性可能是 effect measure 选错（MD vs SMD / OR vs RR vs RD） |
| 7. Exclude studies | 罕见做法；data dredging 风险；推荐 sensitivity 而非排除 |

### 3.6 子组分析与 meta-regression

(Cochrane v6.5 Ch.10 §10.11)

**子组分析（§10.11.2-§10.11.3）**：
- **核心警告**：subgroup 不是随机化的；多重子组 → 假阳性快速上升
- **MECIR C67 Mandatory**：必须用**正式统计检验比较子组间**，不允许仅比较子组内 P 值
- 推荐：**random-effects-based subgroup difference test**（fixed-effect 子组比较假阳性率高）
- 报告：呈现"子组内 + 全局"双视角

**子组分析 6 条解读维度（ICEMAN; Schandelmaier et al 2020）**：
1. Subgroup comparisons are observational
2. Pre-specified or post-hoc?（必须显式声明；data dredging 谴责）
3. Indirect evidence support?
4. Magnitude practically important?
5. Statistically strong evidence of difference?（直接比较子组间）
6. Within-study or between-study relationships?（within 可信度高）

**Meta-regression（§10.11.4）**：

**应用阈值**：
- **k < 10 时 generally not be considered**
- 每个分类特征至少 10 项观察
- RevMan **不**实现；需 Stata `metareg` macro 或 R `metafor`

**关键约束**：
- 比率类（OR/RR）必须用 log-transformed 形式
- exp(回归系数) → 单位 explanatory variable 对应的 effect 相对变化
- J 个子组用 J-1 个 dummy 变量

**6 条特征选择原则（§10.11.5）**：
1. 研究数足够（≥10/特征）
2. **预指定**（MECIR C68 Mandatory）
3. 少数特征（多重比较增加假阳性）
4. 有科学依据（Prognostic factor ≠ Effect modifier）
5. 警惕 Aggregation Bias / Ecological Fallacy
6. 警惕 Confounding & Collinearity

### 3.7 敏感性分析流程

(Cochrane v6.5 Ch.10 §10.14, MECIR C71)

**Sensitivity ≠ Subgroup**：
- Sensitivity：不试图估计被排除组的 effect；做"同一对象不同估计方法"非正式比较
- Subgroup：每个子组中估计 effect；正式子组间统计比较

**节点扫描清单**（必须扫描）：

| 类别 | 节点 |
|---|---|
| Searching | 仅有摘要无法确认的研究 |
| Eligibility | 年龄边界、dose 范围、usual care 定义、time point 范围、blinded outcome |
| Data | 缺失 SD 插补；change vs post-intervention；ordinal cut-point；ICC 取值；adjusted vs unadjusted |
| Analysis | FE vs RE；OR vs RR vs RD；SMD vs MD per scale；Tau² 估计器（REML vs DL） |

**报告**：summary table 比单独 forest plot 更有信息量。

### 3.8 软件推荐

**RevMan**（Cochrane 默认）：FE/RE IV、M-H、Peto OR、subgroup、forest plot、REML（2024+）；不支持 meta-regression / NMA / 高级 sensitivity 模型

**R 生态**：
- `metafor`（Viechtbauer 2010；Cochrane §10.11.4 明确推荐 meta-regression 用）
- 心理学补充：psychmeta、metaSEM、weightr、RoBMA、robumeta、clubSandwich（详见 §11）
- 贝叶斯：bayesmeta、brms、rstanarm

**Stata**：`metareg` macro（§10.11.4 明确提及）

---

## 4. 网络元分析（NMA）

依据 Cochrane Handbook v6.5 Ch.11。

### 4.1 何时做 NMA

NMA 适用于：
- 比较 ≥ 3 种治疗
- 存在间接证据（不同研究比较了不同对照）
- 综合目标包括干预排名

### 4.2 何时**不**做 NMA（决策规则）

(Cochrane v6.5 Ch.11 §11.2.2.1)
- **Transitivity 被违反** → 不做
- 不同 set 研究的关键 effect modifiers 分布不同 → 不做
- 网络稀疏到无法支撑模型估计 → 谨慎或不做
- 缺乏 NMA 统计专长（Bayesian/多元 meta-analysis 训练）→ 不贸然做
- **关键警告**：(§11.1.3) "authors will need a knowledgeable statistician"

### 4.3 核心假设：Transitivity

**定义**（§11.2.2.1）：不同 set 的随机试验在所有可能影响相对效应的特征上**平均相似**（exchangeable in effect modifiers）。

**数学表达**：`indirect MD(B vs C) = direct MD(A vs C) - direct MD(A vs B)`

**评估方法**：
1. 临床判断：识别可能的 effect modifiers（年龄、严重度、设置、年代等）
2. 比较分布：在不同对比子集间比较
3. **Jointly randomizable 检验**：构思 N 臂随机试验是否合理；不合理 → transitivity 违反
4. 网络图着色边代表 effect modifier 平均值

### 4.4 核心假设：Coherence / Consistency

**定义**（§11.2.3.2）：**Coherence**（Cochrane 偏好用词）= transitivity 的统计表现。直接证据与间接证据真实效应一致。

**incoherence factor (IF)**：`IF = |direct MD(B vs C) - indirect MD(B vs C)|`

**评估方法**：
| 方法 | 类型 | 工具 |
|---|---|---|
| Loop-specific approach | Local | Stata `ifplot` |
| SIDE / node-splitting (Dias et al 2010) | Local | Stata `network`; R `netmeta` |
| Composite Chi² (Caldwell et al 2010) | Local（多间接路径） | — |
| Global incoherence (Lu & Ades 2006) | Global | Bayesian, WinBUGS |

**关键警告**（§11.4.4.2）：
> "Tests for incoherence have low power and may fail to detect incoherence as statistically significant even when present. The absence of statistically significant incoherence is **not evidence for the absence of incoherence**."

不依赖 P 值判断；看 IF 的 95% CI 宽度。

### 4.5 NMA 软件

| 工具 | 平台 | 框架 |
|---|---|---|
| WinBUGS / OpenBUGS | Bayesian | 层次模型（Lu & Ades 2004; Dias et al 2018） |
| `network` macro | Stata | frequentist NMA（White 2015） |
| `netmeta` package | R | 电网络理论（Rücker 2012） |
| `gemtc` package | R | Bayesian NMA |
| `ifplot` macro | Stata | Local incoherence |
| `netweight` macro | Stata | Contribution matrix |
| **CINeMA**（在线） | Web | 评估 NMA 信度 |

**RevMan 不支持 NMA**——必须用 R/Stata/Bayesian 工具。

### 4.6 干预排序

排名指标：
- Ranking probability（如"Hysterectomy 第 1 名 96%"）
- Mean rank / Median rank
- Cumulative ranking probabilities
- **SUCRA**（surface under cumulative ranking curve）

**关键警告**：
> "Inference based solely on the probability of being ranked as the best, without accounting for the variability, is misleading and should be avoided."（§11.4.3.3）

必须报告 rankogram 全分布 + 不确定性；考虑相邻排名概率重叠。

### 4.7 NMA 的 GRADE 评估

两种主流框架：

**框架 1：Salanti et al 2014 / CINeMA**：
- Contribution matrix 量化 direct comparisons 对 NMA 估计的贡献
- 按贡献加权下调信度

**框架 2：Puhan et al 2014**：
- 识别"most influential loops"
- indirect 信度 = 该 loop 中两个 direct 中较低者
- 已有 pairwise meta-analyses 时较自然

**Cochrane 折衷立场**：复杂网络用 Salanti+CINeMA；已有 pairwise 用 Puhan。

### 4.8 NMA 中的出版偏倚

**comparison-adjusted funnel plot**（Chaimani & Salanti 2012）：处理网络中不同 reference 研究的统一可视化。

主要考量应**非统计**——考虑每对 pairwise comparison 是否可能有未发表研究。

### 4.9 PRISMA-NMA

报告必须遵循 **PRISMA-NMA**（Hutton et al 2015）。

必备图表：
- Network diagram（节点 = 干预，线 = 直接比较；线粗 = 试验数）
- League table（上三角 pairwise，下三角 NMA）
- Forest plot of network estimates
- Rankogram
- Contribution matrix
- Bar graph (RoB contributions)

**不推荐**：合并 RCT 与观察研究在同一 NMA（§11.3.4）。

---

## 5. SWiM 9 项报告标准

依据 Campbell et al. 2020 *BMJ* 368:l6890（PMC7190266），被 Cochrane Handbook v6.5 Ch.12 引用。

**SWiM = Synthesis Without Meta-Analysis**。是 PRISMA 2020 §10 数据综合方法部分在"无元分析综述"场景下的扩展（9 项）。当一篇综述无法做元分析时，**必须同时报告 PRISMA 2020 + SWiM 9 项**。

### 5.1 SWiM 9 项完整原文

**Item 1：Grouping studies for synthesis（综合中的研究分组）**
- **1a) 描述与依据**："Provide a description of, and rationale for, the groups used in the synthesis (eg, groupings of populations, interventions, outcomes, study design)."
- **1b) 协议偏离声明**："Detail and provide rationale for any changes made subsequent to the protocol in the groups used in the synthesis."

操作要求：协议预定义分组方案；说明每组依据；偏离时显式声明原始协议版本与变更点。

**Item 2：Standardised metric and transformation methods（标准化度量与转换方法）**
> "Describe the standardised metric for each outcome. Explain why the metric(s) was chosen and describe any methods used to transform the intervention effects, as reported in the study, to the standardised metric, citing any methodological guidance consulted."

操作要求：每结局明确标准化度量（OR / RR / SMD / d / r）；解释选择理由；显式记录每个原始研究的转换公式；引用方法学指南（如 Cochrane Ch.6 / Borenstein 2e）。

**Item 3：Synthesis methods（综合方法）**
> "Describe and justify the methods used to synthesise the effects for each outcome when it was not possible to undertake a meta-analysis of effect estimates."

操作要求：显式声明所用综合方法（计票 / 合并 p / 范围分布 / 结构化叙述）；说明为何用此方法；**禁止只说"做了叙述综合"而不进一步说明**。

**Item 4：Criteria used to prioritise results for synthesis（综合中结果优先级判定标准）**
> "Where applicable, provide the criteria used, with supporting justification, to select the particular studies, or a particular study, for the main synthesis or to draw conclusions from the synthesis (eg, based on study design, risk of bias assessments, directness in relation to the review question)."

操作要求：当多研究报告同一结局时，明确"哪一项进入主综合"的优先级规则；规则必须事前规划。优先级维度：研究设计（RCT > 准实验 > 观察）；偏倚风险（low > some concerns > high）；直接相关性；测量工具效度。

**Item 5：Investigation of heterogeneity in reported effects（已报告效应中的异质性探查）**
> "State the method(s) used to examine heterogeneity in reported effects when it was not possible to undertake a meta-analysis of effect estimates and its extensions to investigate heterogeneity."

操作要求：不能因不做元分析就跳过异质性探查。替代方法：按预先规划研究特征分组；视觉检查 box-whisker 或 forest 分布；描述性比较（方向是否一致）；敏感性分析（去高 RoB 后是否稳定）。

**Item 6：Certainty of evidence（证据确定性）**
> "Describe the methods used to assess the certainty of the synthesis findings."

操作要求：通常用 GRADE（参见 SSOT-GRADE-FRAMEWORK）；不一致维度用"方向不一致比例"或"分布广度"替代 I²；不精确维度用 IQR 或方向计票 CI 替代。

**Item 7：Data presentation methods（数据呈现方法）**
> "Describe the graphical and tabular methods used to present the effects (eg, tables, forest plots, harvest plots). Specify key study characteristics (eg, study design, risk of bias) used to order the studies, in the text and any tables or graphs, clearly referencing the studies included."

操作要求：至少一种结构化表格 + 至少一种视觉显示；表格按有意义特征排序（不是字母序）；常用排序：偏倚风险、研究规模、GRADE 等级、与综述问题相关性。

**Item 8：Reporting results of synthesis（综合结论的报告）**
> "For each comparison and outcome, provide a description of the synthesised findings and the certainty of the findings. Describe the result in language that is consistent with the question the synthesis addresses, and indicate which studies contribute to the synthesis."

操作要求：按"比较 × 结局"笛卡尔积报告；语言与所回答问题一致（合并 p 值方法只能回答"至少一项研究有效应"，不能说"平均效应多大"）；列出贡献研究 ID（不是"15 项研究"）。

**Item 9：Limitations of the synthesis（综合的局限性）**
> "Report the limitations of the synthesis methods used and/or the groupings used in the synthesis and how these affect the conclusions that can be drawn in relation to the original review question."

操作要求：替代综合固有局限——不提供合并效应大小；不考虑研究规模差异；计票法（即使方向）的统计假设强；合并 p 值法不区分"大研究小效应"与"小研究大效应"。局限性必须显式连接到结论。

### 5.2 SWiM 9 项的总体结构

| 维度 | SWiM 项 |
|---|---|
| 综合结构与对比分组 | 1, 4, 5, 6 |
| 标准化度量 | 2 |
| 综合方法本身 | 3, 9 |
| 数据呈现 | 7 |
| 结论与支持数据的链接 | 8 |

---

## 6. 7 种叙述综合方法（Cochrane Ch.12）

依据 Cochrane v6.5 Ch.12 §12.2，分**可接受**（4 种）+ **不可接受**（2 种）+ **结构化报告**（1 种边界类）。

### 6.1 Summarizing Effect Estimates（效应估计的范围与分布总结）

**回答的问题**：What is the range and distribution of observed effects?

**最低数据要求**：仅需效应估计（不需方差）。

**操作描述**：
1. 对每项研究计算/提取标准化效应估计（如 OR）
2. 计算描述统计：**中位数（median）、四分位距（IQR, 25th-75th）、范围（range）**
3. 用 **box-and-whisker plot** 或 **bubble plot** 视觉化
4. 配套表格列出每项研究效应估计

**Cochrane 范例**（Box 12.4.c）：
> "The median odds ratio of satisfaction was 1.32 for midwife-led models of care compared with other models (interquartile range 1.02 to 1.53; 15 studies). Only five of the 15 effects were judged to be at a low risk of bias..."

**局限**：不考虑研究规模差异；这些统计量在合成场景下的性能尚未评估。

### 6.2 Combining P Values（合并 p 值——Fisher 方法）

**回答的问题**：Is there evidence that there is an effect in at least one study?

**最低数据要求**：方向 + 精确 p 值。

**Fisher 公式**：`X² = -2 × Σ ln(P_i)`，自由度 2k；服从 χ² 分布。

**方向化处理**：必须用单侧 p 值。
- 若与方向假设一致：`P_1-sided = P_2-sided / 2`
- 若与方向假设相反：`P_1-sided = 1 - (P_2-sided / 2)`

**实施工具**：
- Microsoft Excel：`=CHIDIST(82.3, 26)`
- R 包 `metap`
- Stata

**Cochrane 范例**（Box 12.4.d）：
> "There was strong evidence of benefit of midwife-led models of care in at least one study (P<0.001, 13 studies). However, sensitivity analysis restricted to studies with overall low risk of bias suggested there was no effect (P = 0.314, 3 studies)."

**配套图形**：**albatross plot**

**局限**：不提供效应大小；不区分"大研究小效应" vs "小研究大效应"；显著时只能说"至少一项研究有效应"（Jones 1995）；少且小研究时不显著 ≠ 无效应。

### 6.3 Vote Counting Based on Direction of Effect（基于方向的计票）

**回答的问题**：Is there any evidence of an effect?

**最低数据要求**：仅需效应方向。

**操作描述**：
1. 二元化：每项研究的效应**仅基于方向**分类为"获益"或"有害"（不考虑显著性、不考虑大小）
2. 比较计数：获益数 vs 有害数
3. **Sign test（符号检验）**：
   - 零假设：真实获益效应比例 = 0.5
   - 二项检验 p 值：`p = u/n`（u = 偏向干预的效应数）
4. 95% CI：Wilson 或 Jeffreys 区间法（Brown et al 2001）
5. 配套图形：**harvest plot** 或 **effect direction plot**

**实施工具**：
- Microsoft Excel：`=2*BINOM.DIST(2, 12, 0.5, TRUE)`
- Stata：`bitesti 12 10 0.5`

**Cochrane 范例**（Box 12.4.e）：
> "There was evidence that midwife-led models of care had an effect on satisfaction, with 10 of 12 studies favouring the intervention (83% (95% CI 55% to 95%), P = 0.039)."

**禁止的非正式应用**：不允许使用"3 of 10 studies showed improvement"、"most studies"、"the majority of studies"、"few studies"等措辞**而不正式声明**为 vote counting based on direction。这种"无意识计票"违反 SWiM Item 3。

**局限**：不提供效应大小；不考虑研究规模差异（10000 人研究 = 30 人研究）；Less powerful than combining P values。

### 6.4 Structured Reporting of Effects（效应的结构化呈现）

**位置**：严格说不是统计综合方法，但 Cochrane v6.5 Ch.12 §12.3.1 + §12.4.1 详细描述，并明确"必须与任何综合方法配套"。在数据极稀疏场景下，可作为唯一综合形式。

**何时使用**：当数据完全无法做任何可接受合成时（无法计算效应估计 + 无法获取方向 + p 值不可比）。

**操作描述**：
1. **不按 study ID 字母序**——按有意义特征分组：
   - 偏倚风险（Low → Some concerns → High）
   - 研究规模
   - GRADE 等级
   - 测量工具效度
   - 与综述问题直接相关性
2. **效应估计标准化**：即使不做合成，也将所有研究的效应转为同一度量
3. **配套森林图（无 summary diamond）**：展示单项研究效应；按特征分组
4. **GRADE 应用于个体研究**：然后按 GRADE 等级排序优先报告
5. **避免无意识计票**：警惕"the majority of studies showed improvement"等表述

### 6.5 Vote Counting Based on Statistical Significance（基于显著性计票）—— **不可接受**

**机制**：把效应分为三组——显著获益 / 显著有害 / 非显著。

**Cochrane 禁令**（v6.5 Ch.12 §12.2.2.1）：
> "have serious limitations and are unacceptable"

**为何不可接受**：
- 假设两项效应估计完全相同；只有其中一项有足够 power → 它显著、另一项不显著 → 显著性计票把两者归不同组（与"效应相同"矛盾）
- Hedges & Vevea 1998：随研究数增加，传统计票 power 趋于零（除非大研究 + 中等以上效应）
- 不提供效应大小；不考虑研究规模差异

### 6.6 Vote Counting Based on Subjective Rules（基于主观规则计票）—— **不可接受**

**机制**：综合方向 + 显著性 + 任意大小阈值（如 > 10% 即"beneficial"）。

**Cochrane 禁令**（v6.5 Ch.12 §12.2.2.2）：
> "Such rules have poor performance validity (Ioannidis et al 2008)."

**为何不可接受**：
- 主观规则在元素、cut-off、算法上常变异
- 即使详细描述也不能掩盖效度差
- 常报告不充分（无法复现，如 ter Wee et al 2012, Thornicroft et al 2016）

### 6.7 Structured Narrative Synthesis（Popay 2006）

**位置**：Cochrane v6.5 Ch.12 **本身不专门讨论 Popay 2006**——其处理的是更宽泛的叙述综合方法学（在 Cochrane Qualitative Methods Group supplement 中），与 Ch.12 的"统计综合替代"互补。

**Popay 2006 的 4 个核心元素**（外部参考；FO/FE/LS 写作方法学衔接此）：
1. **Developing a theory of how the intervention works, why and for whom**（理论建构）
2. **Developing a preliminary synthesis of findings of included studies**（初步综合）
3. **Exploring relationships within and between studies**（关系探查）
4. **Assessing the robustness of the synthesis**（综合稳健性评估）

**具体工具**：tabulation、groupings and clusters、textual descriptions、translations、conceptual mapping、idea webbing、qualitative content analysis、thematic analysis、moderator analysis、subgroup analysis、sensitivity analysis、ideas/quality reflection。

**Ch.12 与 Popay 的衔接**：
- 当用户场景接近系统综述（结构化数据）→ 用 §6.1-6.4
- 当用户场景接近主题综合 / 范围综述 → 用 Popay 4 元素 + §4 视觉呈现
- 不允许"我们做了叙述综合"笼统表述

### 6.8 视觉呈现工具汇总（Cochrane Table 12.2.a）

| 综合方法 | 配套图形 |
|---|---|
| Meta-analysis | forest plot, funnel plot, network diagram, rankogram |
| Summarizing effect estimates | **box-and-whisker plot, bubble plot** |
| Combining P values | **albatross plot** |
| Vote counting (direction) | **harvest plot, effect direction plot** |
| Structured reporting | forest plot 无 summary diamond |

**Albatross plot**（Harrison et al 2017）：x 轴双侧 p 值（按方向分隔），y 轴样本量；叠加 effect size contours 允许从 N + p 反推效应大小近似值。

**Harvest plot**（Ogilvie et al 2008）：研究按效应分类分组；条形宽度/高度可加权表征 RoB / 研究设计 / 样本量。**关键约束**：原论文用基于显著性的计票——Cochrane 警告：必须用基于方向的版本。

**Effect direction plot**（Thomson & Thomas 2013）：第一版（单研究内多结局方向）/ 第二版（结局域跨研究方向；算法效度未充分验证，谨慎用）。

---

## 7. 整合综述：Whittemore & Knafl 2005

### 7.1 Whittemore & Knafl 5 阶段框架

来源：Whittemore R, Knafl K. The integrative review: updated methodology. *Journal of Advanced Nursing* 2005;52(5):546-553. doi:10.1111/j.1365-2648.2005.03621.x

**整合综述（integrative review）**：跨范式（量化 + 质性 + 理论）整合的综述方法。是 SR / scoping / meta-analysis 之外的合法综述类型。

**5 阶段流程**：

**阶段 1：Problem Identification（问题识别）**
- 明确综述目的与变量（研究问题 / 概念框架 / 目标人群）
- 抽样框架（采样什么类型的文献：实证 / 理论 / 质性 / 方法学）

**阶段 2：Literature Search（文献检索）**
- 多源检索策略（与 SR 类似但允许更宽泛纳入标准）
- 必须明确数据库、关键词、布尔逻辑、年份范围
- 灰色文献来源

**阶段 3：Data Evaluation（数据评估）**
- 评估每项研究的质量
- 量化研究：参考研究设计的偏倚风险工具（RoB 2 / ROBINS-I）
- 质性研究：CASP / JBI checklist
- 理论文献：概念清晰度 / 推理一致性

**阶段 4：Data Analysis（数据分析）—— 4 子步**

> 这是整合综述的方法学核心，与 SWiM § 1-9 互补。

| 子步 | 操作 |
|---|---|
| **Reduction（数据简化）** | 提取每篇文献的关键信息至结构化矩阵；按概念维度分类 |
| **Display（数据展示）** | 将简化后数据以表格、图表、概念图、矩阵呈现，便于跨研究比较 |
| **Comparison（跨数据比较）** | 系统识别相似/差异/趋势/模式；可结合 thematic analysis（§8） |
| **Conclusion drawing（结论提炼）** | 形成抽象层级更高的整合性结论；显式声明置信度与局限 |

**阶段 5：Presentation（结果呈现）**
- 整合性表格（按主题/概念组织，不是按 study ID 字母序）
- 概念框架图（可选）
- 与现有理论的对接
- 局限性与未来方向

### 7.2 整合综述与其他综述类型的边界

| 维度 | Integrative Review | Systematic Review | Scoping Review | Narrative Review |
|---|---|---|---|---|
| 文献类型范围 | 量化 + 质性 + 理论 | 通常单一类型 | 量化为主，可含其他 | 任意 |
| 检索协议 | 强制 | 强制 | 强制 | 不强制 |
| 质量评估 | 强制（按文献类型分别） | 强制 | 可选 | 不强制 |
| 综合方法 | 质性 / 主题（4 子步） | 量化（元分析）或叙述 | 描述性 mapping | 叙述 |
| 偏倚控制 | 中 | 高 | 中 | 低 |

### 7.3 应用场景

- 概念建构需要跨范式证据（如"resilience"概念整合量化测量 + 质性体验）
- 复杂干预的多面证据合成（如"family-based intervention"涉及 RCT + 质性家庭体验 + 理论模型）
- 护理学、教育学、健康心理学等学科常用

---

## 8. Thematic Synthesis：Thomas & Harden 2008

### 8.1 来源与定位

来源：Thomas J, Harden A. Methods for the thematic synthesis of qualitative research in systematic reviews. *BMC Medical Research Methodology* 2008;8:45. doi:10.1186/1471-2288-8-45

**定位**：质性证据合成的标志性方法之一；是 Cochrane Qualitative Methods Group 推荐方法的代表。与 meta-ethnography（§9 同源）并列为质性 SR 的主流方法。

### 8.2 Thomas-Harden 3 步流程

**Step 1：Line-by-Line Coding（逐行编码）**
- 对每篇研究的"findings"或"results"部分逐行编码
- 编码贴近原文（in vivo coding 优先）
- 不预设主题——从数据归纳

**Step 2：Developing Descriptive Themes（发展描述性主题）**
- 跨研究合并语义相近的代码 → 描述性主题（descriptive themes）
- 描述性主题保持贴近原始研究的语言
- 与 reduction 阶段（§7.1）对应：从数据中归纳，不强加预设

**Step 3：Generating Analytical Themes（生成分析性主题）**
- 这一步是从描述性 → 解释性的关键飞跃
- 分析性主题（analytical themes）超越原始研究，回答综述的具体研究问题
- 形成新的概念解释，可指导实践或理论

### 8.3 与 thematic analysis（Braun & Clarke 2006）的边界

- thematic analysis：单一数据集（如访谈集）的主题分析方法
- thematic synthesis：跨研究的合成方法，专为系统综述设计
- 二者操作步骤接近，但 synthesis 强调跨研究的主题对比 + 综述问题回答

### 8.4 Cochrane 立场

Cochrane Qualitative and Implementation Methods Group 推荐 thematic synthesis 为质性证据合成的标准方法之一。质性 SR 的**报告标准**用 **ENTREQ**（Tong et al 2012）。

### 8.5 与 meta-ethnography（Noblit & Hare 1988）的对比

| 维度 | Thematic Synthesis | Meta-ethnography |
|---|---|---|
| 哲学定位 | 实用主义、可与量化合成衔接 | 解释主义、强调理论建构 |
| 步骤数 | 3 步 | 7 步（including reciprocal/refutational/line-of-argument） |
| 适用证据 | 质性研究的发现部分 | 民族志研究为主，扩展到其他质性 |
| 输出 | 描述性 + 分析性主题 | translated themes + line of argument |
| 综述类型 | 质性 SR / 整合综述 | 质性 SR / 概念综述 |

---

## 9. 元叙事综述：Wong & Greenhalgh 6 步

### 9.1 来源与定位

来源：Wong G, Greenhalgh T, Westhorp G, Pawson R. Realist synthesis. RAMESES training materials. 2013. (https://www.ramesesproject.org/)

参见：Greenhalgh T et al. Storylines of research in diabetes prevention: a meta-narrative review. *BMJ* 2010;341:c4934.

**定位**：**Meta-narrative review** 是 Wong & Greenhalgh 提出的综述方法，专门处理"概念在不同学科/研究范式中的演化"。是 `field-evolution-review` Skill 的方法学锚点。

### 9.2 Wong & Greenhalgh 6 步

**Step 1：Planning Phase（规划阶段）**
- 确定综述目的、范围、研究问题
- 确定团队的多学科代表性（不同范式的专家）
- 制定迭代检索计划

**Step 2：Search Phase（检索阶段）**
- **不限于单一学科** —— 跨多个学术传统检索
- 雪球检索 / 引用追踪
- 识别"种子文献"（seminal papers）作为各 storyline 的起点

**Step 3：Mapping Phase（绘图阶段）**
- 识别主要"研究传统"（research traditions / paradigms）
- 每个传统的关键概念、理论假设、方法
- 绘制 storyline 图（每个传统的演化轨迹）

**Step 4：Appraisal Phase（评估阶段）**
- 在每个传统**内部**评估文献质量（不能跨传统用统一标准）
- 用 RAMESES 提供的传统-specific quality criteria

**Step 5：Synthesis Phase（综合阶段）**
- **传统内综合**：每个传统内的发展轨迹与转折
- **传统间综合**：不同传统的概念对比、互补、冲突
- 形成元叙事（meta-narrative）：跨传统的整体故事

**Step 6：Recommendations Phase（建议阶段）**
- 对实践者：基于多传统证据的综合建议
- 对研究者：跨传统对话的可能空间
- 对政策：识别共识与分歧的政策含义

### 9.3 报告标准

**RAMESES** Reporting Standards for Realist and Meta-Narrative Reviews（Wong et al 2013, *BMC Medicine* 11:20）。20 项报告标准。

### 9.4 应用场景（field-evolution-review 核心）

- 概念跨学科演化（如"自我效能"在心理学 / 教育 / 组织行为中的不同含义）
- 跨数十年的研究范式变化（如"depression"从精神分析 → 行为主义 → 认知 → 神经生物学）
- 不同学派对同一现象的解释竞争

---

## 10. 出版偏倚检验

依据 Cochrane Handbook v6.5 Ch.13 + EXPERT_E §3.6 心理学补充。

### 10.1 术语革新（Cochrane v6.4+）

**"Non-reporting bias"**（非报告偏倚）取代传统 "publication bias"。
**"Bias due to missing results in a synthesis"** 用于综合层面偏倚。

区分：
- **Bias due to missing results**（综合层面，Ch.13）vs
- **Bias in selection of the reported result**（研究内选择性报告，RoB 2 Domain 5 / Ch.7）

### 10.2 多种非报告偏倚类型

1. Publication bias（整篇研究因方向/显著性不被发表）
2. Selective non-reporting of results（已发表研究的某些结果未被报告）
3. Selective under-reporting of results（报告了但无分析必需数据）
4. Time-lag bias（阳性结果发表更快）
5. Language bias（仅英文检索可能漏掉非英文阳性研究）
6. Phase III vs Phase II bias（Phase III 出版概率高，OR 2.0; Schmucker 2014）

### 10.3 决定性证据：Reboxetine 案例

Eyding et al 2010：
- 13 项试验，仅 26% 已发表
- 仅基于已发表：HAM-D 50%↓ OR=2.47 (95% CI 1.49-4.11)
- 加未发表：OR=1.24 (95% CI 0.98-1.56) ——**效应近乎消失**
- 不良事件：仅基于已发表 OR=0.95；加未发表 OR=2.21（**风险翻倍，方向颠覆**）

### 10.4 Funnel Plot：操作级解读规则

**坐标轴选择**（Cochrane 强烈推荐）：
- **横轴**：效应量（OR/RR 用 log 标度；MD/SMD 用线性标度）
- **纵轴**：**standard error of effect estimate**（**反转刻度** —— 大研究在顶部）
- **不要**用 sample size 做纵轴
- 比率类必须用 log scale
- 三角形 95% CI 区域代表"无偏无异质"下的预期分布

**不对称的 5 种解释**（Table 13.3.b）：
1. Non-reporting biases
2. Poor methodological quality（小研究质量低）
3. True heterogeneity（高风险患者多在小早期研究）
4. Artefactual（OR 与 SMD 与其 SE 天然相关，伪不对称）
5. Chance

**核心规则**：funnel plot asymmetry **不能视为非报告偏倚的诊断**——只是线索，须考虑全部 5 类原因（§13.3.5.5）。

**Contour-Enhanced Funnel Plot**（Peters et al 2008）：叠加显著性轮廓线（P=0.01, 0.05, 0.1）。
- 缺失研究在"非显著且不利"区 → 强烈提示非报告偏倚
- 缺失研究在"显著且有利"区 → 不太可能是非报告偏倚

**Cochrane 推荐**：心理学元分析 Skill **默认**生成 contour-enhanced funnel plot。

**研究数下限阈值**：
- < 5：funnel plot 视觉极不可靠
- < 10：所有不对称统计检验**不可信**（Sterne et al 2011）
- 同等大小研究：禁用所有 funnel 检验

### 10.5 不对称统计检验

**Egger Test**（Egger et al 1997）：
- **NOT recommended for OR or SMD** —— 因为效应量与 SE 天然相关
- 适用：MD、RD
- 须 ≥ 10 项研究

**替代检验**：

| 效应量类型 | Cochrane 推荐 | 引用 |
|---|---|---|
| OR | **Harbord test**（Harbord 2006）；Peters test（Peters 2006） | §13.3.5.4 |
| MD | Egger test | §13.3.5.4 |
| RD | Egger test | §13.3.5.4 |
| SMD | 无 Cochrane 优先推荐（Pustejovsky & Rodgers 2019 可考虑） | §13.3.5.4 |

**Begg's rank test**：Cochrane 未列为推荐（功效低）。

**软件**：
- R: `metafor::regtest()`（Egger / Harbord / Peters）
- Stata: `metabias`、`metafunnel`
- R: `meta::metabias()`

### 10.6 Trim-and-Fill：Cochrane 立场

Trim-and-fill（Duval & Tweedie 2000）：假设漏斗右侧"缺失" k 个研究，"补回"后重算。

**Cochrane Ch.13 §13.3.5.6 已实质降级**：
- v6.4 敏感性分析章节**未将 trim-and-fill 列为推荐方法**
- 与 v5（早期版本）形成对比
- 原因：仅在异质性低且不对称完全归因于非报告偏倚时有效；假设条件与现实严重不符

**Skill 立场**：心理学元分析 Skill **不应**默认使用 trim-and-fill；如使用，必须报告作为**敏感性分析**而非主分析，明示其假设。

### 10.7 Selection Models（选择模型）

Cochrane Ch.13 §13.3.5.6 推荐方法之一。

**Copas Selection Model**（Copas 1999）：
- 研究被纳入的概率取决于其 SE
- 不可能精确估计所有参数 → 必须做敏感性分析
- 估计稳定 → 偏倚影响小；估计大幅波动 → 非报告偏倚可能严重

**Vevea-Hedges Weight-Function Selection Model**（Vevea & Hedges 1995, 2005）：
- R 包：`weightr`（CRAN：https://cran.r-project.org/web/packages/weightr/）
- 通过权重函数建模"显著性影响发表概率"

**Cochrane 8 模型综述**：Jin et al 2015 综述 8 种 selection model；Cochrane 立场：**作为敏感性分析；需统计学家咨询**。

**关键警告**：
> "A major problem with selection models is that they assume that mechanisms leading to small-study effects other than non-reporting biases are not operating, and may give misleading results if this assumption is not correct."

### 10.8 Regression-based Methods（基于回归的校正）

**Moreno method**（Moreno et al 2009）：
- 漏斗图回归 → 外推到"无穷大研究"
- 异质性作为乘性成分
- 大研究权重大

**Rücker shrinkage method**（Rücker et al 2011a/b）：
- 扩展 RE 模型，加 small-study effect 参数

**关键阈值**：≥ 10 项研究才允许（§13.3.5.6）。

**PET-PEESE**（Stanley & Doucouliagos 2014）：
- Cochrane 未明确指名 PET-PEESE，但属于 "regression-based methods" 族
- Cochrane 立场：仅敏感性、≥ 10 研究、需统计学家
- R 包：可在 `metafor` 中实现

### 10.9 心理学独有/强调工具（与 Cochrane 互补）

| 工具 | Cochrane 立场 | Skill 中角色 |
|---|---|---|
| Funnel plot + contour-enhanced | 必有 | 主分析 |
| Egger / Harbord / Peters test (≥ 10) | 必有（条件式） | 主分析 |
| Selection models (Vevea-Hedges, Copas) | 推荐（敏感性） | 敏感性 |
| Regression-based (PET-PEESE 类) | 支持（敏感性） | 敏感性 |
| Trim-and-fill | **降级** | 仅历史方法或附加敏感性，必须明示假设 |
| **p-curve** | **未提及** | 心理学补充诊断（与 funnel 互补） |
| **p-uniform / p-uniform*** | **未提及** | 心理学效应量校正补充 |
| **Z-curve** | **未提及** | 心理学复制能力诊断 |
| **RoBMA** | **未提及**（晚于 v6.4） | 贝叶斯综合敏感性 |
| ORBIT 分类系统 | 强推荐 | "Known unknowns" 评估必备 |
| Inception cohort（含 PMA） | 强推荐 | 设计层预防 |

详细心理学工具的 R 包与 CRAN 链接见 §11；与 SSOT-PSYCHOLOGY-SUPPLEMENTS 对接。

### 10.10 缺失结果偏倚 6 步评估框架

(Cochrane v6.5 Ch.13 §13.3)

| 步 | 任务 |
|---|---|
| 1 | 选择哪些综合需评估（典型为"Summary of Findings"优先结局） |
| 2 | 定义合格结果纳入标准 |
| 3 | "Known unknowns"：识别哪些已识别研究的结果不可获得（用 ORBIT 分类） |
| 4 | 判断现有缺失的影响 |
| 5 | "Unknown unknowns"：是否还有完全未识别研究 |
| 6 | 总判断：low / some concerns / high |

**ORBIT 分类**（Kirkham et al 2018）：判断结果不可获得**是否**因 P 值/方向。

**矩阵法**（Table 13.3.a）：

| 符号 | 含义 |
|---|---|
| ✓ | 结果可用 |
| X | 不可用，**可能**因 P 值/方向 |
| – | 不可用，与 P 值/方向**无关** |
| ? | 不清楚是否测量 |

### 10.11 按研究数 k 的工具决策表

| k | Funnel 视觉 | 不对称检验 | Selection model | Regression-based | p-curve | Z-curve |
|---|---|---|---|---|---|---|
| < 5 | 不可靠 | 禁 | 禁 | 禁 | 不可靠 | 不可靠 |
| 5-9 | 谨慎 | 禁 | 禁 | 禁 | k_sig ≥ 5 时谨慎 | 不可靠 |
| 10-19 | 可用 | 按效应量类型选 | 谨慎 | 用，敏感性 | 用 | 谨慎 |
| 20+ | 可用 | 推荐 | 推荐 | 推荐 | 推荐 | 推荐 |
| 同等大小 | 仅视觉 | 禁 | 禁 | 禁 | 看 P 分布 | 同左 |

---

## 11. 心理学统计 8 议题

依据 EXPERT_E §3 + Cochrane Ch.10/Ch.13 对接。详细操作示例与复制危机响应见 SSOT-PSYCHOLOGY-SUPPLEMENTS；本节给统一框架与 R 包索引。

### 11.1 议题 1：Robust Variance Estimation（RVE）

**问题**：心理学研究常报告同一研究的多个效应量（多 outcome / 多时间点 / 多对照），统计上不独立。

**解决**：Hedges, Tipton & Johnson 2010 RVE。不需要知道精确依赖结构，使用"working model"（CORR 或 HIER）即可获得有效 SE。

**R 包**：
- **robumeta**（Fisher & Tipton）：CRAN 主包（https://cran.r-project.org/package=robumeta）
- **clubSandwich**（Pustejovsky）：小样本校正（https://cran.r-project.org/package=clubSandwich）；引用 Tipton & Pustejovsky 2015
- **wildmeta**：wild bootstrap 小样本推断（https://cran.r-project.org/package=wildmeta）

**Stata 包**：robumeta（Hedberg）

**适用阈值**：≥ 30 个研究；效应量数 ≥ 研究数 × 1.5 倍；依赖结构未知

### 11.2 议题 2：Three-Level Meta-Analysis（三层元分析）

**问题**：与 RVE 类似但效应量层级明确（如多时间点 nested in 多 outcomes）。

**模型**：
- Level 1：抽样误差 ε_ij
- Level 2：研究内效应量间方差 τ²_within
- Level 3：研究间方差 τ²_between

**R 包**：**metafor**（Viechtbauer，https://cran.r-project.org/package=metafor）
- `rma.mv(yi, vi, random = ~ 1 | study/effect_id, data=...)`

**与 RVE 区别**：三层需指定方差结构；RVE 不需要。结果通常接近，但层级明确时三层更直观。

### 11.3 议题 3：MASEM（Meta-Analytic SEM）

**问题**：综合相关矩阵以估计 SEM（如 stress → coping → wellbeing 中介模型）。

**Two-Stage MASEM**（Cheung & Chan 2005）：
- Stage 1：合并相关矩阵 → pooled correlation matrix
- Stage 2：在 pooled matrix 上拟合 SEM

**One-Stage MASEM**（Cheung 2015）：multivariate meta-analysis 框架同时估计

**R 包**：**metaSEM**（Cheung；https://cran.r-project.org/package=metaSEM）
- `tssem1()` / `tssem2()`
- 与 OpenMx / lavaan 集成

**与医学元分析区别**：医学几乎不做 MASEM——医学的复杂关系用 IPD-MA 而非聚合相关矩阵。

### 11.4 议题 4：Hunter-Schmidt 心理测量元分析

**问题**：心理学量表测量误差导致效应量被衰减（attenuated）。

**核心步骤**：
1. **Bare-bones meta-analysis**：仅校正抽样误差
2. **Artifact correction**：
   - Measurement error in X：r' = r / √(rxx)
   - Measurement error in Y：r' = r / √(ryy)
   - Range restriction（Case II/IV/V）
   - Dichotomization
   - Construct validity incompleteness

**R 包**：**psychmeta**（Dahlke & Wiernik 2019, *BRM*；https://cran.r-project.org/package=psychmeta）
- bvirr（bivariate indirect range restriction, Case V）
- uvdrr（univariate direct, Case II）
- uvirr（univariate indirect, Case IV）
- meas（measurement error only）

**关键文献**：Schmidt & Hunter 2015 *Methods of Meta-Analysis* 3e

**与医学元分析区别**：医学完全没有 attenuation correction 步骤——医学测量（血压、HbA1c）的信度不被视为待整合对象。

### 11.5 议题 5：Reliability Generalization（信度概化）

**问题**：综合同一量表在不同研究中的信度系数（α、ω、ICC、test-retest）。

**核心洞见**（Thompson & Vacha-Haase 2000）：信度不是测验的属性，而是**数据的属性**。

**报告标准**：REGEMA Guidelines（López-Pina et al，PsychArchives）。

**R 包**：psychmeta（含 RG 模块）；metafor（rma() 直接）

**应用案例**：MMPI（Vacha-Haase 2001）、BDI（Yin & Fan 2000）、Y-BOCS、APSD、BESTest

**与医学元分析区别**：医学没有这一类（医学测量信度不被整合）。

### 11.6 议题 6：p-curve（与 p-uniform / p-uniform*）

**p-curve**（Simonsohn, Nelson & Simmons 2014, *Perspectives on Psychological Science*）：
- 通过分析显著性结果的 p 值分布形状判断 evidential value
- 右斜（more p < .025 than .025-.05）= 真实效应
- 左斜或平坦 = 可能 p-hacking

**工具**：app.p-curve.com / R 包 `dmetar::pcurve()`

**p-uniform / p-uniform***（van Aert & van Assen）：
- 类似 p-curve 但提供效应量估计
- p-uniform* 处理多个显著性结果
- R 包：`puniform`（https://cran.r-project.org/package=puniform）

**Cochrane 立场**：p-curve **未提及**——与 funnel plot 互补（funnel 检验"是否有研究缺失"，p-curve 检验"已观察结果中的 evidential value"）。

**Skill 角色**：心理学补充诊断；不能替代 Cochrane 推荐的核心评估。

### 11.7 议题 7：PET-PEESE

**Stanley & Doucouliagos 2014**：
- Precision-Effect Test (PET)：检验是否存在小研究效应
- Precision-Effect Estimate with SE (PEESE)：校正出版偏倚的效应量估计

**Cochrane 立场**：未明确指名，但属 "regression-based methods" 族；≥ 10 研究、敏感性、需统计学家。

**R 实现**：`metafor::rma(yi, vi, mods = ~ sei)` (PET) 或 `mods = ~ vi` (PEESE)。

### 11.8 议题 8：RoBMA（Robust Bayesian Model-Averaging）

**RoBMA**（Maier, Bartoš & Wagenmakers）：贝叶斯模型平均，整合多种偏倚检测模型（PET-PEESE、selection models、no-bias 模型）加权平均。

**R 包**：`RoBMA`（https://cran.r-project.org/package=RoBMA）

**优势**：
- 在小样本和高异质性场景表现稳健
- 不必预先选择"哪个偏倚校正方法"——加权综合
- 提供贝叶斯因子（BF）：评价 effect / no-effect / publication-bias 假设

**Cochrane 立场**：未直接讨论（晚于 v6.4），但精神（多种校正方法稳健平均）与 Cochrane "敏感性分析" 思路一致。

### 11.9 心理学元分析必报项目（Skill 强制清单）

| 项 | Cochrane 元分析 | 心理学元分析（增补） |
|---|---|---|
| Effect estimate + 95% CI | ✓ | ✓ |
| Heterogeneity（Q, I², τ²） | ✓ | ✓ |
| 95% prediction interval | ✓（k≥5） | ✓ **必报**（异质性更大） |
| Funnel plot（contour-enhanced） | ✓（k≥10） | ✓（默认 contour） |
| 不对称检验 | ✓（k≥10，按效应量选） | ✓ |
| Sensitivity analysis | ✓ | ✓ |
| Subgroup / meta-regression | ✓（k≥10） | ✓ |
| **依赖效应量处理（RVE / 三层）** | — | ✓ **必报** |
| **Attenuation correction（如适用）** | — | ✓ **必报** |
| **p-curve / p-uniform 诊断** | — | ✓ **强烈建议** |
| **PET-PEESE 敏感性** | — | ✓ **强烈建议** |
| **RoBMA 贝叶斯综合（如可用）** | — | 推荐 |
| **预注册 + ITT 报告** | — | ✓（Open Science 时代） |

---

## 12. LS 写作方法学保留对接

依据 W0B7 PRES-011（literature-set-review/references/writing-constraints.md §5-§17，220+ 行）。

### 12.1 LS 写作方法学的位置

LS 现有的 §5-§17 写作方法学是 EXPERT_A 唯一标绿（必须保留）的内容——是 3 个 Skill 中**唯一**接近学界综合方法的部分。

**接近哪个学界框架**：Popay et al. 2006 narrative synthesis 的"研究内/研究间/研究链"叙述层级。

### 12.2 13 个写作组件与 Popay 4 元素的映射

| LS § | 标题 | Popay 2006 元素 |
|---|---|---|
| §5 | 段落写作标准（一段一义、段内逻辑链、段落级微综合、研究链总结句） | 元素 2（初步综合）+ 元素 3（关系探查） |
| §6 | 跨章节过渡模式（总结-桥接-预告 + 5 种过渡） | 元素 2 + 元素 3 |
| §7 | 量化证据引用方法 E4 | 元素 2 |
| §8 | 客观性控制 E5 | 元素 4（综合稳健性） |
| §9 | 矛盾与争议整合 E6（三步矛盾处理法） | 元素 3（关系探查）+ 元素 4 |
| §10 | 句式多样性与报告动词规则 | 表层质量（不直接对应） |
| §11 | 组织逻辑声明 | 元素 1（理论建构） |
| §12 | 研究间逻辑关系标记（6 种关系） | 元素 3 |
| §13 | 动词强度分级 | 元素 4 |
| §14 | 排除替代解释（显式因果论证模板） | 元素 3 |
| §15 | 多维度覆盖（社科 / 工程 / 医学 / 人文） | 元素 1 |
| §16 | 局限性有机整合 | 元素 4 |
| §17 | 基于证据的未来方向 | 元素 4 |

### 12.3 LS 现有覆盖与缺口

**已覆盖**：Popay 元素 1-3。

**需补充**：Popay 元素 4（Assessing the robustness of the synthesis）。补充方式：
- 与 SWiM Item 9（综合的局限性）对接
- 与 Cochrane Ch.12 §12.4.1 范例的"敏感性分析"对接
- 加入"基于 RoB 子集的复算" / "去除单一研究后的稳定性" 等正式化稳健性评估

### 12.4 LS 写作方法学与本文档其他章节的衔接

| LS 写作组件 | 本文档对接 |
|---|---|
| §5 段落级微综合 | §6.4 Structured reporting + §7 Whittemore 4 子步 |
| §9 矛盾与争议 | §3.6 子组分析 + §6.7 Popay 关系探查 |
| §12 研究间 6 种关系 | §6.7 Popay 元素 3（exploring relationships） |
| §13 动词强度分级 | §5 SWiM Item 8（语言与综合方法对应）|
| §16 局限性 | §5 SWiM Item 9（综合的局限性） |
| §17 基于证据的未来方向 | §10 出版偏倚（已知/未知缺口） |

### 12.5 LS 内部保留与外部 SSOT 拆分

按 W0B7 PRES-011 §3：
- **完整保留在 LS Skill**（不拆解）：§5-§17 全部 13 组件
- **同时引用本 SSOT**：在 LS SKILL.md 显式声明"对接 SSOT-SYNTHESIS-METHODS §12"
- **本 SSOT 不复制 LS 写作方法学的具体内容**——LS 是 Decisional 来源，本文档引用即可

### 12.6 不能破坏的边界

- §5-§17 标题与编号必须保留（用户已用"参见 §5"格式引用）
- 每条规则的具体示例（如 §5 Liu 2024 + Barnes 2023 示例）必须保留
- 不允许"简化"为抽象原则——220+ 行的细节是设计本身，不是冗余

---

## 13. 跨文档边界与版本维护

### 13.1 与其他 SSOT 的边界

| SSOT | 本文档不重复 | 本文档使用 |
|---|---|---|
| SSOT-EFFECT-SIZE-DECISION | 效应量决策树（5 棵）/ SE 反算 / Hedges' g 校正 | 引用：在 §3.3 与 §11 引用即可 |
| SSOT-PSYCHOLOGY-SUPPLEMENTS | 心理学详细操作 / 复制危机响应 / APA MARS 12 处差异 | 在 §11 给统一框架；细节由 PSYCH 文档 |
| SSOT-GRADE-FRAMEWORK | 5 降级 + 3 升级因素 / GRADE-CERQual | §5 SWiM Item 6 引用即可 |
| SSOT-ROB-TOOL-MAPPING | 按研究设计 × RoB 工具映射 | §10 缺失结果偏倚不重复 |
| SSOT-PRISMA-FLOW-DIAGRAM | PRISMA 2020 流程图模板 | §4.9 NMA 报告引用 PRISMA-NMA |
| SSOT-AMSTAR-2-CHECKLIST | AMSTAR 2 16 项 / 7 关键域 | §5 SWiM Item 6 / §10 间接引用 |

### 13.2 同级冲突解决

按 `document-authority-ranking.md`：本 SSOT（Decisional）与同级 SSOT 冲突时升级用户；与 Referential（W0B 报告）冲突时，本 SSOT 自动胜出。

历史上的冲突预判：
- 与 SSOT-EFFECT-SIZE-DECISION：Hedges' g vs Cohen's d 校正——本文档引用前者
- 与 SSOT-PSYCHOLOGY-SUPPLEMENTS：心理学 R 包推荐——本文档给基础索引，PSYCH 给详细

### 13.3 版本与维护

- **版本号**：1.0.0（首版）
- **更新触发**：
  - Cochrane Handbook 版本升级（v6.5 → v7.0 等）
  - SWiM 修订（Campbell et al 后续版本）
  - 新出版偏倚检验工具被 Cochrane 接纳
  - 心理学元分析方法学进展（如 RoBMA 后续版本）
- **更新流程**：通过 Wave 1 SSOT SubAgent 重派；版本号递增；referenced_by 中的 Skill 收到通知

### 13.4 引用规范

引用本 SSOT：`参见 SSOT-SYNTHESIS-METHODS §X.Y`
引用 Cochrane：`(Cochrane v6.5 Ch.X §Y.Y)`
引用 SWiM：`(SWiM Item N)` 或 `(Campbell et al 2020 SWiM)`
引用 Popay：`(Popay et al 2006 §X)`
引用 Whittemore：`(Whittemore & Knafl 2005, JAN 52(5):546-553)`
引用 Thomas-Harden：`(Thomas & Harden 2008, BMC Med Res Methodol 8:45)`
引用 Wong-Greenhalgh：`(Wong et al 2013 RAMESES; Wong et al 2013 BMC Med 11:20)`

---

## 14. 自检

| 自检项 | 满足 |
|---|---|
| 12 章节齐全 | ✓ §1-§13（含 TOC） |
| SWiM 9 项完整列出原文 | ✓ §5（每项含原文 + 操作要求） |
| 7 种叙述综合方法每种给操作描述 | ✓ §6.1-§6.7（4 种可接受 + 2 种不可接受 + 1 种边界类）|
| 元分析操作可执行（FE/RE 决策、I²/Q/τ²/95% PI、subgroup k≥10、meta-regression、sensitivity） | ✓ §3.3-§3.7 |
| 网络元分析（何时用、transitivity / consistency 假设、软件） | ✓ §4 |
| Whittemore 5 阶段含 4 子步（reduction → display → comparison → conclusion） | ✓ §7.1 |
| Thomas-Harden 3 步 thematic synthesis | ✓ §8.2 |
| Wong-Greenhalgh 6 步元叙事综述 | ✓ §9.2 |
| 出版偏倚检验（funnel / Egger / Harbord / trim-and-fill 降级 / selection models / p-curve / PET-PEESE / RoBMA） | ✓ §10 |
| 心理学统计 8 议题（RVE / 三层 / MASEM / Hunter-Schmidt / 信度概化 / p-curve / PET-PEESE / RoBMA）+ R 包 CRAN 链接 | ✓ §11.1-§11.8 |
| LS 写作方法学保留对接 + Popay 4 元素 | ✓ §12 |
| 何时不能做元分析（决策规则） | ✓ §2 |
| 引用统一（Cochrane v6.5 Ch.X §Y / SWiM Item N / Popay 等） | ✓ §13.4 |
| 与 SSOT-EFFECT-SIZE-DECISION 边界（不重复决策树） | ✓ §13.1 |
| 与 SSOT-PSYCHOLOGY-SUPPLEMENTS 对接（基础框架在此，细节在 PSYCH） | ✓ §13.1 |

---

---

## 15. 应用与回归导航

| 调用 Skill / SSOT | 调用阶段 / 章节 | 应集成的章节 | 读完应回到 |
|---|---|---|---|
| systematic-review | L9 | §1-§5 + §6 7 法 + §10 出版偏倚 | SKILL.md §4 L9 派发 Synthesizer |
| meta-analysis | L9 | §1-§5 + §10-§11 完整 | SKILL.md §4.2 L9 各子阶段 |
| field-overview-review | L9 | §7 Whittemore 5 阶段 / §6 Popay 4 元素 | SKILL.md §4 L9 整合 / 范围综合 |
| field-evolution-review | L9 | §9 Wong 6 步元叙事 / §6 叙述 | SKILL.md §4.3 路径 B |
| literature-set-review | L9 | §7 整合 + §6 叙述 + §12 LS 写作方法学 | SKILL.md §4 L9 + 阶段 4 写作 |
| theoretical-review | L9 | §6.X 构念综合（简化版） | SKILL.md §4 L9 构念分析 |
| SSOT-EFFECT-SIZE-DECISION | §1 端到端流程 | §3 元分析操作（边界伙伴） | EFFECT-SIZE §2 决策树 |
| SSOT-PSYCHOLOGY-SUPPLEMENTS | §2 8 议题 | §11 心理学统计议题（基础框架） | PSYCHOLOGY §2 R 包细节 |
| SSOT-GRADE-FRAMEWORK | §2 5 降级 | §3.7 异质性 → GRADE | GRADE §2 不一致性维度 |

---

**文档结束。**
