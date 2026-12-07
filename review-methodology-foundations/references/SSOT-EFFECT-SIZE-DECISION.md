---
ssot_id: SSOT-EFFECT-SIZE-DECISION
version: 1.1.0
last_updated: 2026-07-04
authority: Decisional
layer: 1.B

references:
  hard_dependencies:
    - SSOT-METHODOLOGY-TERMINOLOGY  # 术语必读（Cohen's d / Hedges' g 等定义）
  boundary_partners:
    - SSOT-EXTRACTION-FIELDS          # 同层互补（前者计算效应量，后者提取字段）
    - SSOT-SYNTHESIS-METHODS          # 同层互补（前者单研究，后者跨研究合并）
  weak_references: []

cross_layer_consumers:
  - skill: meta-analysis
    stage: L9.1
    action: 效应量类型决策 + SE 反算 + Hedges' g 校正
  - skill: systematic-review
    stage: L9
    action: 是否切到 meta-analysis 决策依据（k 阈值 + 异质性）
  - skill: field-overview-review
    stage: L9 切 MA
    action: 切 MA 时效应量决策
  - skill: field-evolution-review
    stage: 不强制
    action: 通常不做量化合并
  - skill: literature-set-review
    stage: L9 切 MA
    action: 切 MA 时效应量决策
  - skill: theoretical-review
    stage: 不适用
    action: 理论综述无效应量计算
  - ssot: SSOT-PSYCHOLOGY-SUPPLEMENTS
    section: §2.4
    purpose: 心理学量表场景下信度衰减校正
  - ssot: SSOT-SYNTHESIS-METHODS
    section: §1
    purpose: 边界伙伴 — 跨研究合并

purpose: 单研究效应量类型决策树 + SE 反算公式 + unit-of-analysis 处理 + 零事件处理 + Hedges' g 校正 + 心理学量表特殊处理。
boundary: |
  本 SSOT 覆盖**单研究**效应量计算与解读；跨研究合并见 SSOT-SYNTHESIS-METHODS（边界伙伴 — 同层互补）。两者按需跳转，不强制。
  心理学量表场景的信度衰减校正见 SSOT-PSYCHOLOGY-SUPPLEMENTS §2.4。
  字段提取见 SSOT-EXTRACTION-FIELDS（边界伙伴）：本 SSOT 给"如何用提取字段计算效应量"，EXTRACTION 给"提取哪些字段"。
---

# SSOT-EFFECT-SIZE-DECISION：效应量选择与计算决策

> **使用判定**：此 SSOT 在以下任一条件成立时由综述 Skill 主动加载：
> (1) meta-analysis L9.1 阶段需要做效应量类型决策（连续/二分/相关 + 标准化方法）
> (2) SE 反算（从 t / F / p / N 等反算 SE）
> (3) 零事件处理 / unit-of-analysis 调整
> 单研究效应量计算见本 SSOT；跨研究合并见 SSOT-SYNTHESIS-METHODS（边界伙伴）。

> **何时该读 / 读完回到哪**：
> - **何时该读**：MA L9.1 阶段读；SR L9 决策"切到 MA"时读两份边界伙伴 SSOT 比较决策门槛
> - **读完回到哪**：回到本 Skill SKILL.md §4.2 L9.1 派发 Effect-Size-Extractor → 跨研究合并跳到 SYNTHESIS-METHODS（边界伙伴）

## 目录

- [章节 0：本 SSOT 用途与边界](#章节-0本-ssot-用途与边界)
- [章节 1：综述者从研究问题到效应量的端到端流程](#章节-1综述者从研究问题到效应量的端到端流程)
- [章节 2：5 棵效应量选择决策树](#章节-25-棵效应量选择决策树)
- [章节 3：9 个 SE 反算公式](#章节-39-个-se-反算公式)
- [章节 4：9 种 unit-of-analysis 设计](#章节-49-种-unit-of-analysis-设计)
- [章节 5：零事件 / 稀有事件处理](#章节-5零事件--稀有事件处理)
- [章节 6：Hedges' g 校正（小样本偏倚）](#章节-6hedges-g-校正小样本偏倚)
- [章节 7：心理学量表特殊处理](#章节-7心理学量表特殊处理)
- [章节 8：效应量大小解读（Cohen 1988 + 警告）](#章节-8效应量大小解读cohen-1988--警告)
- [章节 9：协议预注册纪律](#章节-9协议预注册纪律)
- [章节 10：自检清单（综述者 / SubAgent 操作前必查）](#章节-10自检清单综述者--subagent-操作前必查)
- [章节 11：核心引用导览](#章节-11核心引用导览)
- [章节 12：版本与维护](#章节-12版本与维护)

---

## 章节 0：本 SSOT 用途与边界

### 0.1 用途

本 SSOT 定义综述者在数据提取后、跨研究合并前，针对**单个研究**确定效应量类型并完成数值化的全流程：

1. 根据 outcome 数据类型选择合适效应量
2. 根据可用统计量（CI / p / F / t / χ² 等）反算 SE
3. 处理特殊设计的 unit-of-analysis
4. 处理零事件 / 稀有事件
5. 决定是否做 Hedges' g 小样本校正
6. 决定是否做 artifact correction（信度衰减、范围限制）
7. 解读效应量大小（Cohen 1988 标准 + 领域校准警告）

### 0.2 边界（关键）

**本 SSOT 仅覆盖单研究效应量**——一旦计算出 effect size + SE，跨研究合并、异质性、moderator、出版偏倚等议题均交由 SSOT-SYNTHESIS-METHODS 处理。

| 在本 SSOT | 不在本 SSOT |
|---|---|
| 选哪种效应量（OR/RR/MD/SMD/HR/IRR） | 用哪种合并模型（FE / RE / 三层） |
| 单研究 SE 反算 | I² / Q / τ² 计算与解读 |
| Hedges' g 小样本校正 | RVE / 三层 / multivariate meta-analysis |
| 单研究信度衰减校正 | meta-regression / 调节变量分析 |
| Cohen 1988 解读 | 出版偏倚（Egger / trim-and-fill / p-curve / PET-PEESE） |
| 9 种 unit-of-analysis 设计提取规则 | 预测区间（PI） |

冲突仲裁：本 SSOT 在效应量计算层面权威；SSOT-SYNTHESIS-METHODS 在合并层面权威。同级冲突升级用户。

### 0.3 适用对象

- 所有定量综合（meta-analysis、systematic-review 含 quantitative synthesis）
- 所有 SubAgent 在数据提取阶段（L7）和综合阶段（L9）的前置步骤
- 心理学场景的 reliability generalization、psychometric meta-analysis 子流程

---

## 章节 1：综述者从研究问题到效应量的端到端流程

### 1.1 端到端决策流程图

```
START: 综述协议已定义 PICO + 定量综合意图
│
└─→ Step 1: 确定 outcome 数据类型（每个 outcome 独立判断）
    │
    ├─→ Dichotomous（事件发生/未发生） → 决策树 D1
    ├─→ Continuous（数值测量） → 决策树 D2
    ├─→ Ordinal（多级有序，如 Likert） → 决策树 D3
    ├─→ Count / rate（可重复事件 + 时间） → 决策树 D4
    └─→ Time-to-event（生存分析） → 决策树 D5

    ↓ 输出 = 选定的 effect measure 类型

└─→ Step 2: 检视可用统计量
    │
    ├─→ 报告了 effect estimate + SE/CI/p → 直接提取或反算 SE（章节 3）
    ├─→ 报告了 raw arm data（M, SD, n） → 用公式直接计算
    └─→ 仅图形 / KM 曲线 → 重建（Guyot 2012）或排除

    ↓ 输出 = ES + SE（log scale for ratio measures）

└─→ Step 3: 检视研究设计的 unit-of-analysis
    │
    ├─→ 标准 individual-RCT → 无需调整
    ├─→ Cluster / crossover / split-mouth / multiple time points → 章节 4 调整
    └─→ Multiple arms / multiple outcomes within study → 提取多个 ES（dependency 处理见 SSOT-SYNTHESIS-METHODS RVE/三层）

    ↓ 输出 = 调整后 ES + 适当 SE

└─→ Step 4: 心理学场景特殊检视（仅当数据涉及 psychological scale）
    │
    ├─→ 报告了 reliability（α/ω/test-retest） → 决定是否 attenuation correction（章节 7.2）
    ├─→ 存在范围限制（restricted sampling） → 决定是否 range restriction correction（章节 7.3）
    └─→ 多重测量 / 同被试多 outcome → 标记 dependency，传给 SSOT-SYNTHESIS-METHODS

    ↓ 输出 = (可选) corrected ES + corrected SE

└─→ Step 5: 小样本校正（continuous only）
    │
    └─→ 总样本 < 60 OR 任一组 < 20 → 应用 Hedges' g 校正因子 J（章节 6）

    ↓ 输出 = Hedges' g + variance

└─→ Step 6: 解读（在最终报告 / SoF 表中）
    │
    └─→ 应用 Cohen 1988 标准 + 领域校准警告（章节 8）

END: 该研究的效应量已就绪，传递至 SSOT-SYNTHESIS-METHODS 进行合并
```

### 1.2 流程的关键纪律

- **每个 outcome 独立判断**：同一研究的不同 outcome 可能有不同数据类型（如焦虑量表是 continuous，临床缓解率是 dichotomous）
- **优先 contrast-based**：可获得 effect estimate 与 SE 时直接用 generic inverse variance；arm-based 用于无 effect estimate 报告的情形
- **不允许"先合并再校正"**：信度衰减、范围限制、Hedges' g 校正必须在单研究层完成，禁止在 pooled estimate 上反向校正
- **决策必有审计痕迹**：本 SSOT 的每一个决策点（选 OR/RR / 用 Hedges' g vs Glass's Δ / 是否做 artifact correction）都必须在协议中预先指定，事后变更触发 sensitivity analysis

---

## 章节 2：5 棵效应量选择决策树

### 2.1 决策树 D1：Dichotomous outcome（二分结局）

**触发**：每个个体在该 outcome 上只有两种状态（活 / 死、缓解 / 未缓解、复发 / 未复发）

**数据形态**：每组的 (events, total_n) 或 2×2 表 [SE, FE, NE; SC, FC, NC]

```
┌─────────────────────────────────────────────────────────────────┐
│ START: 二分结局的 2×2 表                                         │
│                                                                 │
│ 1. 综述需要 RELATIVE effect 还是 ABSOLUTE effect?                │
│                                                                 │
│   ├── RELATIVE → 选 RR 或 OR                                    │
│   │   │                                                         │
│   │   ├── 事件 RARE (baseline risk < 20%) → RR ≈ OR             │
│   │   │   └── 推荐 RR（更直观，临床易解读）                     │
│   │   │                                                         │
│   │   ├── 事件 COMMON (baseline risk > 20%)                     │
│   │   │   ├── 谨慎用 OR（OR > RR 时易被错读为 RR）              │
│   │   │   ├── 推荐 RR                                           │
│   │   │   └── 仅在以下情况用 OR：                                │
│   │   │       - logistic regression 是主分析                    │
│   │   │       - 拟做 NNT 转换                                   │
│   │   │       - 病例对照研究（OR 是唯一可估计量）               │
│   │   │                                                         │
│   │   └── 报告本身只给 OR 或 RR → 沿用即可（不强行换算）        │
│   │                                                             │
│   └── ABSOLUTE → 选 RD（Risk Difference）                       │
│       ├── 用于评估 absolute benefit / harm                      │
│       └── NNT = 1 / |RD|（仅当 RD 有临床意义时报告）            │
│                                                                 │
│ 2. Switching events（事件方向）警告                              │
│   ├── RD/OR 切换方向 → 估计值取倒数 / 取负，结论一致            │
│   └── RR 切换方向 → 估计值、显著性、跨研究一致性可能完全改变    │
│                                                                 │
│ 经验法则：定义 "event" 为 less common state（保稳定）           │
│                                                                 │
│ 3. 零事件检查（章节 5 详细）                                     │
└─────────────────────────────────────────────────────────────────┘
```

**关键计算**（log scale）：

```
log(RR) = ln(SE/NE) - ln(SC/NC)   # 风险比对数
log(OR) = ln(SE/FE) - ln(SC/FC)   # 比值比对数
RD = SE/NE - SC/NC                # 风险差（不取 log）

SE_log(RR) = √(1/SE - 1/NE + 1/SC - 1/NC)
SE_log(OR) = √(1/SE + 1/FE + 1/SC + 1/FC)
SE_RD = √(SE×FE/NE³ + SC×FC/NC³)
```

来源：(Cochrane v6.5 Ch.6 §6.4.1, Box 6.4.a)

**Risk vs Odds 等价区间**（Cochrane v6.5 Ch.6 §6.4.1.1）：

| Risk | Odds | 偏差 |
|---|---|---|
| 0.05 | 0.053 | ≈ 等价 |
| 0.10 | 0.111 | ≈ 等价 |
| 0.20 | 0.250 | 25% 偏 |
| 0.50 | 1.000 | 2× |
| 0.95 | 19.0 | 20× |

阈值：Risk < 10% 时 odds ≈ risk；超过此阈值不可视 OR ≈ RR。

### 2.2 决策树 D2：Continuous outcome（连续结局）

**触发**：每个个体有数值测量（焦虑总分、体重、HbA1c、reaction time）

**数据形态**：每组的 (M, SD, n) 或 (Mean change, SD_change, n) 或 effect estimate + SE

```
┌─────────────────────────────────────────────────────────────────┐
│ START: 连续结局                                                  │
│                                                                 │
│ 1. 所有研究使用 SAME scale（同量表 + 同 metric）?                │
│   │                                                             │
│   ├── YES → Mean Difference (MD)                                │
│   │   ├── post-intervention values: MD = M_E_post - M_C_post    │
│   │   ├── change scores: MD = ΔM_E - ΔM_C                       │
│   │   ├── 单位 = 原 scale 单位                                   │
│   │   └── 临床易解读，首选                                       │
│   │                                                             │
│   └── NO → 是否所有 scales 测同一概念?                           │
│       │                                                         │
│       ├── YES → Standardized Mean Difference (SMD)              │
│       │   ├── SMD = (M_E - M_C) / SD_pooled                     │
│       │   ├── 三种变体（看 SD 用哪个）→ 见章节 2.7              │
│       │   ├── 必须保证 scales 方向一致（否则 ×–1）              │
│       │   ├── ⚠ 小样本须 Hedges' g 校正（章节 6）              │
│       │   └── MECIR C61 Mandatory：方向不一致必须修正           │
│       │                                                         │
│       └── NO → 不能合并；改用 SWiM（章节边界 → SSOT-SYNTHESIS）│
│                                                                 │
│ 2. 特殊场景                                                     │
│   ├── 仅正值 outcomes + lower limits 一致 → Ratio of Means (RoM)│
│   ├── 转换 MD → "占 MID 百分比" → "Standardized to MID"         │
│   ├── change-from-baseline SD 缺失 → 公式 F8（章节 3.8）        │
│   └── 单组前后测（无平行对照） → 设计 9 模块（章节 4.10）       │
│                                                                 │
│ 3. Skewed data 检查                                              │
│   └── 显著偏态 → 考虑 log 变换；或换 SWiM                        │
└─────────────────────────────────────────────────────────────────┘
```

来源：(Cochrane v6.5 Ch.6 §6.5.1)

**MD 与 SMD 的核心权衡**：

| 项 | MD | SMD |
|---|---|---|
| 单位 | 原 scale | SD 单位（无量纲） |
| 临床解读 | 直接 | 需借助 reference |
| 跨量表 | 不可 | 可 |
| 报告要求 | M, SD, n | M, SD, n + scale 方向 |

### 2.3 决策树 D3：Ordinal outcome（有序分类）

**触发**：每个个体属于 k 个有序类别之一（mild/moderate/severe；Likert 1-5；EDSS 0-10）

```
┌─────────────────────────────────────────────────────────────────┐
│ START: 有序 outcome（k 类）                                      │
│                                                                 │
│ 1. k 大（≥10）+ 接近连续 → 按 continuous 处理（MD/SMD）          │
│                                                                 │
│ 2. k 中等（4-9） → Proportional Odds Ratio (POR)                 │
│   ├── 假设：所有 dichotomization 的 OR 相等                     │
│   ├── 用 polychotomous logistic regression 计算                 │
│   ├── 假设违反（proportional odds assumption fail）→ 改方案     │
│   └── R: ordinal::clm() / metafor 接受 log(POR) + SE            │
│                                                                 │
│ 3. k 小（2-3，如 mild/moderate/severe） → Dichotomize            │
│   ├── 选 cut-point 须有 clinical / theoretical justification    │
│   ├── 不同 cut-points → sensitivity analysis（必做）            │
│   ├── 转 dichotomous 后回到决策树 D1                             │
│   └── ⚠ 风险：ad hoc cut-point 引入偏倚                         │
│                                                                 │
│ 提取建议（Cochrane v6.5 Ch.6 §6.6.2）                            │
│   └── 提取每个有序类别的人数 → 后续可灵活换方法                 │
└─────────────────────────────────────────────────────────────────┘
```

来源：(Cochrane v6.5 Ch.6 §6.6)

### 2.4 决策树 D4：Count and rate outcome（计数与率）

**触发**：事件可重复发生（MI 次数、跌倒次数、急诊就诊次数）+ 每个个体的随访时间已知

**数据形态**：每组 (events_total, person-time)

```
┌─────────────────────────────────────────────────────────────────┐
│ START: 计数 outcome                                              │
│                                                                 │
│ 1. 事件 Rare（Poisson 适用）+ person-time 已知                   │
│   └── Rate Ratio (IRR / RR_rate)                                │
│       ├── rate = events / person-time                           │
│       ├── IRR = (E_E / T_E) / (E_C / T_C)                       │
│       ├── log(IRR) = ln(E_E/T_E) - ln(E_C/T_C)                  │
│       ├── SE_log(IRR) = √(1/E_E + 1/E_C)                        │
│       └── 零事件 +0.5 修正                                      │
│                                                                 │
│ 2. 事件 Common（如 decayed teeth count） + 接近正态              │
│   └── 按 continuous 处理（MD on count）                          │
│                                                                 │
│ 3. 仅有 "至少 1 次事件" 数据                                     │
│   └── 转 dichotomous（损失 rate 信息，不推荐）                   │
│                                                                 │
│ ⚠ 关键陷阱（Cochrane v6.5 Ch.6 §6.7.2.1）                       │
│   └── 18 个 MI 在 157 患者上 ≠ 18 个患者有 MI                   │
│       （多个 MI 可能集中在少数患者）                             │
└─────────────────────────────────────────────────────────────────┘
```

来源：(Cochrane v6.5 Ch.6 §6.7)

### 2.5 决策树 D5：Time-to-event outcome（生存数据）

**触发**：测量"直到事件发生的时间"，含 censoring（如 OS、PFS、time-to-relapse）

```
┌─────────────────────────────────────────────────────────────────┐
│ START: time-to-event outcome（含 censoring）                     │
│                                                                 │
│ 1. IPD 可获得 → 重新分析得 HR 及 SE                              │
│   └── Generic Inverse Variance meta-analysis                    │
│                                                                 │
│ 2. 仅 summary statistics                                        │
│   │                                                             │
│   ├── A. Cox HR + 95% CI / p 报告                                │
│   │   └── 用公式 F1/F3（log scale）反算 SE_log(HR)               │
│   │                                                             │
│   ├── B. Log-rank stats (O–E, V) 报告                            │
│   │   ├── log HR ≈ (O – E) / V                                  │
│   │   └── SE_log(HR) ≈ 1 / √V                                   │
│   │                                                             │
│   └── C. 仅 Kaplan-Meier curves                                  │
│       └── Guyot et al 2012 方法重建近似 IPD（专用工具）          │
│                                                                 │
│ ⚠ 禁忌                                                          │
│   ├── 不可用 mean time-to-event（censored cases 排除 → 偏倚）   │
│   ├── 不可当 dichotomous（除非所有人随访到固定时点 + 已知此前   │
│   │   是否 event 且 censoring 极少）                            │
│   └── 提取 time + event indicator 而非 mean                      │
└─────────────────────────────────────────────────────────────────┘
```

来源：(Cochrane v6.5 Ch.6 §6.8)

**HR 解读**：
- HR = 1：事件率相同
- HR = 2：实验组事件率为对照组 2 倍
- HR < 1：保护效应（事件率降低）
- HR 对应 absolute survival benefit 取决于 baseline hazard，不可单独解读

### 2.6 5 数据类型综合速查表

| 数据类型 | 首选 ES | 备选 ES | 关键限制 |
|---|---|---|---|
| Dichotomous | RR（rare events） | OR、RD | 事件 > 20% 慎用 OR |
| Continuous（同 scale） | MD | SMD | 单位易解读 |
| Continuous（不同 scale） | SMD（Hedges' g） | RoM | 方向需对齐 |
| Ordinal | POR / dichotomized | continuous(若 k 大) | proportional odds 假设 |
| Count/rate | Rate Ratio (IRR) | RD_rate、continuous(若 common) | 注意 multiple-events-per-person |
| Time-to-event | HR | restricted mean survival time | 不可用 mean time |

### 2.7 SMD 三种变体的选择规则

(Cochrane v6.5 Ch.6 §6.5.1.2 + Borenstein et al 2e Ch.4)

| 变体 | 用哪个 SD | 适用场景 | Cochrane 推荐 |
|---|---|---|---|
| **Cohen's d** | (n_E + n_C) 加权 pooled | 教学、初步估计 | 不直接用（无小样本校正） |
| **Hedges' g** | (n_E - 1, n_C - 1) 加权 pooled + 校正因子 J | 元分析标准 | ✓ 默认 |
| **Glass's Δ** | 仅 control group SD | intervention 影响 variability 时；或 E 组 SD 不可信 | 特殊场景 |

**校正因子 J**（Hedges' g）：

```
J = 1 - 3 / (4 × df - 1)
df = n_E + n_C - 2

Hedges' g = J × Cohen's d
SE(Hedges' g) = J × SE(Cohen's d)
Var(Hedges' g) = J² × Var(Cohen's d)

SE(Cohen's d) = √[(n_E + n_C)/(n_E × n_C) + d²/(2(n_E + n_C))]
```

**经验阈值**：总 N < 60 时校正因子 J < 0.99，差异变得有意义；N > 200 时 J > 0.996，校正可忽略。**默认对所有 SMD 应用 Hedges' g**——成本低、不会错。

**within-subject（前后测）SMD 变体**：以上三变体（Cohen's d / Hedges' g / Glass's Δ）均为**组间（between-group）** SMD。当效应量来自**单组前后测**设计时，SMD 有两个 **within-subject** 变体——**SMCR**（raw-score metric，以 SD_pre 标准化，与组间 Cohen's d / Hedges' g **同量纲、可同池**）与 **SMCC / dz**（change-score metric，以 SD_change 标准化，量纲不同、**不与组间 SMD 同池**，量纲差 ≈ 1/√(2(1−r))）。within-subject 变体的选型、点估计 + vi 计算式、ri 获取顺位与同池优先序，见**章节 4「设计 9：单组前后测」（§4.10）**。

---

## 章节 3：9 个 SE 反算公式

### 3.1 公式 F1：从 95% CI 反算 SE（绝对效应量）

**适用**：MD、RD、SMD（任何不需要 log 的效应量）

```
SE = (CI_upper - CI_lower) / 3.92
```

**变体**：
- 90% CI → 用 3.29（Z_{0.95} × 2 = 1.645 × 2）
- 99% CI → 用 5.15（Z_{0.995} × 2 = 2.576 × 2）
- 小样本（每组 < 60）+ continuous → 用 t 分布数值替代 1.96

```
SE = (CI_upper - CI_lower) / (2 × t_{1-α/2, df})
df = n_E + n_C - 2
```

来源：(Cochrane v6.5 Ch.6 §6.3.1)

### 3.2 公式 F2：从 P 值反算 SE（前提 Wald test）

**适用**：报告了 p 值但没报告 CI / SE 的研究

```
Z = |Φ⁻¹(P / 2)|       # P 是 two-sided p
SE = |effect estimate| / Z
```

其中 Φ⁻¹ 是标准正态分布的逆累积函数（Excel: NORM.S.INV; R: qnorm）。

**示例**：MD = 2.5，p = 0.04（two-sided）
```
Z = qnorm(0.02) → |Z| = 2.054
SE = 2.5 / 2.054 = 1.217
```

⚠ 限制：仅当 Wald test 假设成立（大样本、参数估计近似正态）。t 检验报告需用 t 分布。

来源：(Cochrane v6.5 Ch.6 §6.3.2)

### 3.3 公式 F3：从 t 统计量反算 SE

**适用**：报告了 t 统计量（continuous outcome 常见）

```
SE = |effect estimate| / |t|
```

或从 t + df 反算 p 后用 F2（结果一致）。

### 3.4 公式 F4：从 F 统计量反算（仅 1-自由度数值变量）

**适用**：报告 F(1, df_error) 的两组比较（F = t²）

```
|t| = √F
SE = |effect estimate| / √F
```

⚠ 仅当 F 是 1 自由度（即 df_numerator = 1，对应两组比较）。多组 F 不可用此式。

### 3.5 公式 F5：从 χ² 统计量反算（仅 1 df 比较）

**适用**：报告 χ²(1) 的二分结局比较（如 Pearson χ²）

```
|Z| = √χ²
SE = |effect estimate（log scale for ratio）| / √χ²
```

⚠ 仅当 χ² 自由度为 1。

### 3.6 公式 F6：Ratio measure 转 log scale（OR / RR / HR / IRR）

**适用**：报告了 ratio measure + 95% CI 但没 SE

```
ln_lower = ln(CI_lower)
ln_upper = ln(CI_upper)
log_effect = ln(point estimate)
SE_log_effect = (ln_upper - ln_lower) / 3.92
```

**关键**：所有 ratio measure 在 log scale 上分析；不要在 raw ratio 上反算。

来源：(Cochrane v6.5 Ch.6 §6.3.1)

### 3.7 公式 F7：从 SE 反算 SD（continuous, single arm）

**适用**：报告了 mean + SE 但没 SD

```
SD = SE × √n
```

**两 arms 已 pooled SE_MD**：

```
SD_pooled = SE_MD / √(1/n_E + 1/n_C)
```

来源：(Cochrane v6.5 Ch.6 §6.5.2)

### 3.8 公式 F8（补充）：change-from-baseline SD 缺失

```
SD_change = √(SD_baseline² + SD_final² - 2 × Corr × SD_baseline × SD_final)
```

`Corr` 估计：从同领域同量表的 IPD / 已发表数据借用，敏感性分析跨 [0.3, 0.7]。

来源：(Cochrane v6.5 Ch.6 §6.5.2.8)

### 3.9 公式 F9：从 SD_change 反解前后测相关 r（F8 逆式）

**适用**：单组前后测研究报告了 SD_pre、SD_post 与 SD_change（或可由配对 t / 配对 CI 得 SD_change），但未报告前后测相关 r —— 反解该研究**自身**的 r，供设计 9 的 SMCR / SMCC 方差（vi）计算使用（对应章节 4「设计 9」ri 四级获取顺位的第 ② 级）。

```
r = (SD_pre² + SD_post² − SD_change²) / (2 × SD_pre × SD_post)
```

- 是 F8 正解式 `SD_change = √(SD_pre² + SD_post² − 2·r·SD_pre·SD_post)` 的代数逆式。
- 反解值须落在 [−1, 1]；越界提示 SD_change 报告有误或该设计非配对。
- **F9 反算的是缺失量 r（不是 SE）**——与 F8（反算缺失 SD_change）同属"缺失量反算"，与本章 F1-F7 的"SE 反算"并列但侧重不同（详见 §3.10 下方"缺失量反算"注）。

来源：(Cochrane v6.5 Ch.6 §6.5.2 逆式；metafor escalc 数值复核 Δ≈1e-16)

### 3.10 SE 反算优先级（综述者操作顺序）

1. 直接报告 SE → 用之
2. 报告 95% CI → F1（绝对）或 F6（ratio）
3. 报告 90% / 99% CI → F1 调整 Z 值
4. 报告 p 值 → F2（确认是否 Wald）
5. 报告 t 统计量 → F3
6. 报告 F(1, df) → F4
7. 报告 χ²(1) → F5
8. 仅 mean + SE → F7（反算 SD 后用标准公式）

> **缺失量反算（非 SE，不进上面的 SE 优先序）**：缺 SD_change → **F8**（正解）；缺前后测相关 r → **F9**（反解）。二者服务于单组前后测（章节 4「设计 9」）的 vi 计算，是"反算缺失量"而非"反算 SE"。

---

## 章节 4：9 种 unit-of-analysis 设计

(Cochrane v6.5 Ch.6 §6.2 + MECIR Box 6.2.a, C70 Mandatory)

**核心原则**：分析必须考虑随机化发生的层级。忽略 unit-of-analysis 会导致 SE 严重低估、I² 严重夸大。

### 4.1 设计 1：Cluster-randomized trials

**特征**：随机化单位 = cluster（学校、村庄、医生），分析单位常 = individual

**调整方法**：
- 已报告 cluster-adjusted estimates → 直接用
- 仅报告 individual-level → 用 Design Effect (DE) 校正
  ```
  DE = 1 + (m̄ - 1) × ICC
  Effective n = total n / DE
  Adjusted SE = raw SE × √DE
  ```
  其中 m̄ = average cluster size，ICC = intra-cluster correlation

详见 Cochrane v6.5 Ch.23 §23.1。

### 4.2 设计 2：Crossover trials

**特征**：同一 participant 接受多个 intervention（period 1: A → period 2: B）

**调整方法**：
- 用 paired analysis（mean difference within participant + SE_paired）
- 不能用 between-arms unpaired 公式（夸大 SE）
- 报告 carry-over 效应检验

详见 Cochrane v6.5 Ch.23 §23.2。

### 4.3 设计 3：Repeated observations on participants

**特征**：多个 follow-up 时点（4-week, 12-week, 24-week）

**4 种处理方式**（选一）：
1. IPD → time-to-event 或 longitudinal mixed model
2. 按时间窗定义独立 outcomes（短期 / 中期 / 长期）→ 各时点单独 meta-analysis
3. 选单一时点（须协议预定）
4. 选最长 follow-up（可能引入异质性）

**禁忌**：把多时点 ES 当独立合并 → 严重违反独立性

### 4.4 设计 4：Events that may re-occur

**特征**：事件可在同一 participant 重复发生

**正确处理**：用 count data 方法（决策树 D4 → IRR）

**禁忌**：当 dichotomous 处理（"至少一次"）→ 损失信息

### 4.5 设计 5：Multiple treatment attempts

**特征**：同一 participant 多次治疗周期（生育试管、IVF cycles）

**正确处理**：类似 cluster——把 participant 当 cluster，每次 attempt 是 cluster 内 unit。用 GEE 或 multilevel model。

### 4.6 设计 6：Multiple body parts I（同 person 多部位接受同一干预）

**特征**：同一受试者多个对称部位（双眼、双耳）接受同一治疗

**正确处理**：类似 cluster（person 是 cluster）。adjust for clustering。

### 4.7 设计 7：Multiple body parts II（split-mouth / split-face）

**特征**：同一受试者不同部位接受不同干预（左牙 A、右牙 B）

**正确处理**：类似 crossover（paired analysis）。

### 4.8 设计 8：Multiple intervention groups（≥3 arms）

**特征**：>2 arm trials（A vs B vs Control）

**正确处理**（MECIR C66 Mandatory）：
- 不允许 arbitrary omission（仅选 A vs Control，扔掉 B）
- 不允许 double-counting（A vs Control + B vs Control 共用 Control 组合并）
- 选项：
  1. 合并 A、B 组（如临床上同质）
  2. 仅选与综述问题对应的 1 arm
  3. 拆为多个 pairwise comparisons + 用 Network Meta-Analysis（NMA）处理依赖

### 4.9 设计速查与权衡

| 设计 | 调整方法 | 复杂度 | 数据需求 |
|---|---|---|---|
| Cluster-RCT | DE 校正 / cluster-adj | 中 | ICC + m̄ |
| Crossover | Paired analysis | 中 | within-participant SD |
| 多时点 | 4 种策略选一 | 中-高 | 视策略 |
| 重复事件 | Count → IRR | 低 | events + person-time |
| 多次治疗周期 | Cluster-like | 高 | per-cycle data |
| 多部位 I | Cluster-like | 中 | ICC |
| 多部位 II | Crossover-like | 中 | within-person SD |
| ≥3 arms | NMA / 合并 / 选 arm | 高 | full arm data |
| 单组前后测（设计 9） | SMCR 同池 / dz 单样本（详见 §4.10） | 高 | M/SD pre&post + r（或反解 F9） |

### 4.10 设计 9：单组前后测（single-group pre-post）

**特征**：无平行对照组，同一批受试者在干预前后各测一次连续结局（量表分数、生理指标等）；效应来自同一被试的前后变化，前测与后测**不独立**（存在前后测相关 r）。本设计既涉及 unit-of-analysis（前后测相关须进方差），又承载一族专属的效应量计算式——故比设计 1-8 展开更充实。

> **交叉引（构念方向）**：若结局构念方向需要变换（如"越低越好 → 越高越好"的 1−ICC 类变换、反向量表），**先做方向变换、再算效应量**（对均值做变换、SD 不变；非简单 ×−1）。方向判定、jingle-jangle、反向量表纳排、同一 synthesis family 归属等，见 **SSOT-AI-FAILURE-DEFENSES 构念方向协议**——本模块只给方向对齐**之后**的效应量计算，不重复方向协议。

#### 4.10.1 选型：raw-score metric vs change-score metric（同池的第一决策）

单组前后测的 SMD 有两个 within-subject 变体，量纲不同，**能否与组间 SMD 同池取决于选谁**：

| 变体 | 标准化用的 SD | metric | 与组间 Cohen's d / Hedges' g 同量纲？ |
|---|---|---|---|
| **SMCR**（= Becker's d） | SD_pre（前测 / 基线 SD） | raw-score | **是**——可与组间 SMD 同池 |
| **SMCC / dz** | SD_change（变化分 SD） | change-score | 否——量纲差 ≈ 1/√(2(1−r))，混池 = 系统性错误 |

**铁律**：单组前后测研究若要与组间 SMD **同池**，**必须**用 SMCR（raw-score / SD_pre 标准化）。SMCC / dz 只能在"全部研究皆单组前后测且都用 change-score metric"的独立合成中使用，**不得**与组间 SMD 混池。依据：Morris & DeShon (2002) 三要件——同 metric + 同估计量 + 设计特异 vi。

#### 4.10.2 计算式（design-scoped 具名 ID，可 grep 追溯；不进 F / D 系列）

> **命名约定**：设计 9 专属效应量*计算式*用 **「设计9·式N」** 标识（可 grep 追溯）。它们与章节 3 的 **F 系列**（反算缺失量）、章节 2 的 **D 系列**（数据类型决策树）分属不同轴，**不占用 F / D 编号**（现行体系中效应量计算式一律 named，如 Hedges' g 的 J 校正在章节 6、SMD 三变体在 §2.7，皆无字母编号）。
> **符号**：M_pre / M_post = 前后测均值；SD_pre / SD_post = 前后测 SD；SD_change = 变化分 SD；n = 单组样本量；r = 前后测相关；m = n − 1；c(m) = 小样本校正因子。

**小样本校正因子 c(m)（下列各式共用）**：
```
c(m) = exp( lgamma(m/2) − log(√(m/2)) − lgamma((m−1)/2) )     # metafor 用的精确 gamma 形式
     ≈ 1 − 3/(4m − 1)                                          # Hedges 1981 近似（差 ~2.5e-5，可忽略）
```
注：Becker (1988) 原文 p.261 的校正因子有小误，Morris (2000) 已修正；metafor 用精确 gamma 式。

**设计9·式1 —— SMCR（同池必须；raw-score / SD_pre 标准化）**
```
点估计  yi = c(m) · (M_post − M_pre) / SD_pre        （与 r 无关）
方差    vi = 2(1 − r)/n + yi² / (2n)                  （Becker 1988 式13；分母是 2n，非 2(n−1)）
metafor escalc(measure="SMCR", m1i=M_post, m2i=M_pre, sd1i=SD_pre, ni=n, ri=r)
```
- **关键性质**：SMCR **点估计与 r 无关**（分母是 SD_pre）；**只有 vi 含 r**。⇒ ri 插补的敏感性分析**只动 vi、不动 yi**（这一点与 SMCC / dz 相反）。
- **方向**：m1i − m2i = post − pre（正值 = 增加）。sd1i 必须填**前测 / 基线 SD**（即使 m1i 取的是 post 均值）；SMCR 只吃一个 SD。
- 来源：Becker (1988) BJMSP 41(2):257-278。

**设计9·式2 —— SMCC / dz（change-score / SD_change 标准化；不与组间 SMD 同池）**
```
SD_change = √(SD_pre² + SD_post² − 2·r·SD_pre·SD_post)
点估计  yi = c(m) · (M_post − M_pre) / SD_change      （含 r）
方差    vi = 1/n + yi² / (2n)
metafor escalc(measure="SMCC", m1i=M_post, m2i=M_pre, sd1i=SD_post, sd2i=SD_pre, ni=n, ri=r)
```
- **关键性质**：SMCC / dz **点估计本身含 r**（经 SD_change）——ri 插补的敏感性会同时改变 yi 与 vi。

**设计9·式3 —— 单样本 dz（研究仅报变化均值 ΔM 与变化 SD ΔSD 时）**
```
dz = ΔM / ΔSD ;   yi = c(m) · dz ;   vi = c(m)² · (1/n + dz²/(2n))
```
- 此式 = metafor `escalc(measure="SMCC", vtype="LS2")` 约定（Borenstein et al. 2009），**不等于** SMCC 默认（LS）——两者皆合法，差异 O(1/n)（约 4% 的 vi）。**本 SSOT 显式声明式3 采 LS2 约定**：下游若用 `escalc(measure="SMCC")` 默认复核，会看到 vi 的 O(1/n) 差异，属约定差、非错误。
- 来源：Borenstein, Hedges, Higgins & Rothstein (2009) *Introduction to Meta-Analysis*。

**设计9·式4 —— dz ↔ SMCR 换算**
```
一般式：                         SMCR = dz · (SD_change / SD_pre)
等方差特例（SD_pre = SD_post）：  SMCR = dz · √(2(1−r))   ⇔   dz = SMCR / √(2(1−r))
```
- `√(2(1−r))` 换算**仅在 SD_pre = SD_post 时精确**；SD 不等时用一般式（分母是 SD_pre）。
- 来源：Morris & DeShon (2002) 式11。

**设计9·式5 —— d_ppc2（有对照的前后测；优先于单组 SMCR）**
```
d_ppc2 = [(M_T,post − M_T,pre) − (M_C,post − M_C,pre)] / S_p,pre
S_p,pre = √[ ((n_T−1)·SD²_T,pre + (n_C−1)·SD²_C,pre) / (n_T + n_C − 2) ]
```
- 分母 = 两组**前测** pooled SD（不受干预影响，类 Glass's Δ 稳健）。**有对照组时优先用 d_ppc2**（controlled-only 敏感性分析即此思路）；**无对照的单组前后测才落 SMCR（式1）**。
- 来源：Morris (2008) ORM 11(2):364-386。

**r 缺失时的反解**：缺前后测相关 r → 用 **F9**（章节 3.9）由 SD_change 反解；完整获取顺位见 §4.10.3。

#### 4.10.3 ri（前后测相关）四级获取顺位

vi（式1 / 式2）与 SD_change（式2）都依赖 r。按以下顺位取 r：

1. **研究报告值**：直接用研究报告的 pre-post 相关 r。
2. **由 SD_change 反解**：研究报告了 ΔSD（或可由配对 t / 配对 CI 得 ΔSD）→ 用 **F9**（§3.9）反解该研究**自身** r。
3. **同量表他研究借值**：借用同一量表 / 构念的其他研究算出的 r。
4. **默认 r = 0.5 + 敏感性 {0.3, 0.7}**：无任何来源时，先验 r = 0.5，再以 r = 0.3 / 0.7 双向重算做敏感性。

> **口径纪律**：第 ④ 级的"0.5 默认 + {0.3, 0.7} 敏感带宽"是**领域惯例 / 推荐**，**不是 Cochrane 逐字强制**——Cochrane v6.5 §6.5.2 只要求"trying different values"做稳健性，未规定具体数值。此口径与本 SSOT §3.8（F8 的 `Corr` 跨 [0.3, 0.7] 敏感性）自洽。
> **SMCR 特性提醒**：因 SMCR 点估计与 r 无关（式1），ri 的敏感性分析对 SMCR **只改 vi、不改 yi**（先验 r 与 {0.3, 0.7} 得到相同 yi）；SMCC / dz 则 yi、vi 同变。

来源：Cochrane v6.5 Ch.6 §6.5.2（借值 / impute / sensitivity）+ Morris & DeShon (2002)。

#### 4.10.4 同池优先序（正文必写的极性，次序不可倒置）

单组前后测效应量**是否进主分析、如何进**，按以下优先序：

1. **首选：分开合成 / 不进主分析**。单组前后测把干预效应与自发缓解、回归均值、非特异（时间）效应混在一起，**不是干预效应的无偏估计**。首选是与组间 RCT **分开合成**，或**不纳入主分析**（仅作辅助 / 敏感性）。
2. **退路（仅当组间研究数 k 不足、必须纳入单组证据时）：同池**——且**四件齐备缺一不可**：
   - 用 **raw-score metric（SMCR / 式1）**（唯一与组间 SMD 同量纲的选择）；
   - 加**设计类型调节变量**（单组 vs 对照），检验设计间效应差异；
   - 强制 **controlled-only 敏感性分析**（仅用有对照研究复算主效应，即式5 d_ppc2 思路）；
   - 在协议 / 正文**披露 estimand**（说明单组效应量估计的是"前后变化"，而非"相对对照的干预效应"）。

> **Cuijpers et al. (2017) 是警告，不是许可**。该文结论为"pre-post 效应量应避免（should be avoided）"——引它是为支持"分开合成 / 不进主分析为首选"，**不得**被下游读成"同池是默认姿势"。同池永远是 k 不足时的退路，不是起点。

来源：Cuijpers, Weitz, Cristea & Twisk (2017) EPS 26(4):364-368；Morris & DeShon (2002)；Morris (2008)。

---

## 章节 5：零事件 / 稀有事件处理

(Cochrane v6.5 Ch.6 §6.4.1 + Ch.10 §10.4.4)

### 5.1 零事件的 4 种情形

| 情形 | 状态 | 处理 |
|---|---|---|
| **A** 仅 control 组 0 events | RR 分子有效，分母 0 → 不可计算 | +0.5 修正或 Peto OR |
| **B** 仅 intervention 组 0 events | RR 分子 0，分母有效 → 可计算 RR=0 但 SE 巨大 | +0.5 修正 |
| **C** 双组都 0 events | 该研究排除（无信息） | 不入合并 |
| **D** 双组事件 < 1% | "稀有事件" → 标准方法不稳健 | 用 Peto OR / exact methods |

### 5.2 +0.5 修正法（continuity correction）

每个 cell + 0.5（SE / SC = 实验组 / 对照组事件数，NE / NC = 两组样本量）：

```
adjusted log(RR) = ln[(SE + 0.5)/(NE + 1) ÷ (SC + 0.5)/(NC + 1)]   # 校正后的 log(RR) 点估计
SE[adjusted log(RR)] = √[1/(SE + 0.5) − 1/(NE + 1) + 1/(SC + 0.5) − 1/(NC + 1)]   # 对应标准误
```

⚠ 局限：当事件极稀少时引入 bias；不同 +0.5 实现可能导致结果分歧。

### 5.3 Peto OR（rare events 推荐）

**适用**：所有研究事件率 < 1% 且组间 imbalance 小

公式（不要求 +0.5）：
```
log(Peto OR) = (O - E) / V
SE_log(Peto OR) = 1 / √V
```

其中 O = 实验组事件数，E = expected under null，V = hypergeometric variance。

**优势**：在稀有事件场景比 +0.5 修正后 OR 更稳健（Bradburn et al 2007）。

### 5.4 Exact / Bayesian 方法

- **Mantel-Haenszel OR**（Cochrane 默认）：在稀有事件 + 0.5 修正下表现可接受
- **Exact methods**：CMH exact、Stata `metan`、R `meta::metabin(method="GLMM")`
- **Bayesian**：beta-binomial 模型，提供后验区间

### 5.5 报告纪律

- 协议必须预先指定零事件处理方法
- 多种方法 → sensitivity analysis（默认 Mantel-Haenszel + Peto + 0.5）
- 报告每个研究的 zero-event count

---

## 章节 6：Hedges' g 校正（小样本偏倚）

### 6.1 为什么需要校正

(Borenstein et al 2e Ch.4 §4.6)

Cohen's d 是 unbiased 的总体参数；但**样本估计 d_hat** 在小样本下系统性高估真实 δ。

校正因子 J（Hedges & Olkin 1985）：
```
J = 1 - 3 / (4(n_E + n_C - 2) - 1)

Hedges' g = J × d_hat
SE(g) = J × SE(d_hat)
```

近似形式：J ≈ 1 - 3 / (4·df - 1)，其中 df = n_E + n_C - 2

### 6.2 J 因子的数值表

| 总 N (df) | J |
|---|---|
| 10 (8) | 0.903 |
| 20 (18) | 0.957 |
| 40 (38) | 0.980 |
| 60 (58) | 0.987 |
| 100 (98) | 0.992 |
| 200 (198) | 0.996 |
| 500 (498) | 0.998 |

### 6.3 Cochrane 推荐

(Cochrane v6.5 Ch.6 §6.5.1.2)

**默认使用 Hedges' g**——总 N > 200 时与 Cohen's d 几乎不可区分，但小样本下避免高估。

**操作纪律**：
- 任何 SMD 在协议中应明示"Hedges' g (SMD with small-sample correction)"
- 不允许混用：一个综述内不可部分研究用 Cohen's d、部分用 Hedges' g
- 报告时显式说明"All SMDs reported as Hedges' g"

### 6.4 与 Glass's Δ 的边界

Glass's Δ 仅用 control group SD：
```
Glass's Δ = (M_E - M_C) / SD_C
SE(Δ) ≈ √[(n_E + n_C)/(n_E × n_C) + Δ²/(2 × n_C)]
```

**适用场景**：
- 实验组 SD 因 intervention 失真（如减肥研究中 E 组 SD 缩小）
- 对照组 SD 是 reference distribution
- 心理学量表标准化（norm-referenced）

**通常不用 Glass's Δ 的原因**：
- 损失实验组样本信息（n_E 不入分母）
- 损失统计效率
- 跨研究 control group 异质 → 不稳定

---

## 章节 7：心理学量表特殊处理

(EXPERT_E §3.1-§3.3 + Schmidt & Hunter 2015 + Cheung 2014)

### 7.1 心理学场景对效应量的额外要求

医学元分析处理的多是"硬"测量（血压、HbA1c、events），心理学元分析的"软"测量（量表分数）有 4 个特殊性：

1. **测量误差**（信度 < 1.0）→ 衰减效应量
2. **范围限制**（受试样本异质性窄）→ 衰减相关
3. **多次测量同被试** → 依赖性（移交至 SSOT-SYNTHESIS-METHODS）
4. **Construct validity 不完整** → 难以累积证据

本 SSOT 仅覆盖 1 + 2 的单研究层校正；3 在合并层处理。

### 7.2 Artifact correction 1：信度衰减（measurement error）

**问题**：观察相关 r_obs 因 X、Y 不完全可靠（α < 1）而被衰减。

**Hunter-Schmidt 校正公式**（Schmidt & Hunter 2015 Ch.3）：

```
真实相关 r_corrected = r_obs / √(r_xx × r_yy)
```

其中 r_xx 是自变量信度（α / ω / test-retest），r_yy 是因变量信度。

**仅 X 信度已知**：
```
r_corrected = r_obs / √(r_xx)
```

**仅 Y 信度已知**（attenuation correction for criterion only）：
```
r_corrected = r_obs / √(r_yy)
```

**SE 校正**：
```
SE(r_corrected) = SE(r_obs) / √(r_xx × r_yy)
```

⚠ 不能减小 SE 而不校正点估计（一致性）。

### 7.3 Artifact correction 2：范围限制（range restriction）

(Schmidt & Hunter 2015 Ch.4 + Hunter, Schmidt & Le 2006)

**问题**：研究样本在 X 上的方差 < 总体方差（如 GRE-成绩相关研究只在录取学生中做）→ 相关被衰减。

**Case II（直接范围限制，Thorndike）**：

```
r_total = r_restricted × U / √[1 + (U² - 1) × r_restricted²]
```

其中 U = SD_total / SD_restricted。

**Case IV（间接范围限制，Hunter-Schmidt-Le 2006）**：用于 X 的限制是通过第三变量 Z 间接发生的。公式更复杂，使用 R 包 `psychmeta::correct_r()`。

**Case V（双向间接，bivariate indirect range restriction）**：bvirr 公式，仅 `psychmeta` 实现。

**操作纪律**：
- 协议明示哪种 Case + 来源 of `U`（external normative data 或 historic samples）
- Case 选错 → 校正可能反向放大偏倚
- 范围限制校正对效应量影响 ≥ 信度校正，必做 sensitivity analysis

### 7.4 Reliability Generalization（RG）

(Vacha-Haase 1998 + Sánchez-Meca et al 2024)

**特殊场景**：综述目标本身是综合 reliability coefficient（α / ω / test-retest），而非综合相关 / 差异。

**操作**：
- ES = reliability coefficient（如 α）
- 通常用 Bonett (2002) 变换稳定方差：`L = ln(1 − α̂)`，抽样方差 `Var(L) ≈ 2k / [(k − 1)(n − 2)]`（k = 量表条目数，n = 样本量）；分析在变换尺度上进行，报告时反变换回 α。metafor 实现：`escalc(measure = "ABT", ...)`（实现为 −ln(1 − α̂)，仅符号方向不同，实质等价）
  - 出处：Bonett, D. G. (2002). *J Educ Behav Stat*, 27(4), 335-340；REGEMA 指南（Sánchez-Meca et al. 2021 *Res Synth Methods*）推荐 Bonett 或 Hakstian-Whalen 变换
- 合并方法 → SSOT-SYNTHESIS-METHODS（RE 模型）
- 报告标准：REGEMA Guidelines（López-Pina et al）

### 7.5 多重测量依赖性（接口至 SSOT-SYNTHESIS-METHODS）

(EXPERT_E §3.1)

**问题识别**（不在本 SSOT 处理，但本 SSOT 必须**标记**）：

| 依赖类型 | 标记字段 | 后续处理 |
|---|---|---|
| 同被试多 outcome（焦虑+抑郁+压力） | `multi_outcome_within_study=Y` | RVE / 三层 MA |
| 同被试多时点（pre/post/follow-up） | `multi_time_within_study=Y` | RVE / 三层 / longitudinal MA |
| 同研究多对照（vs WL + vs PBO） | `multi_comparison_within_study=Y` | shared-control adjustment / NMA |

**操作纪律**：
- 数据提取阶段必须显式记录每个 ES 是否属于上述依赖之一
- 不允许"假装独立"直接合并
- 决策树触发标记 → SSOT-SYNTHESIS-METHODS 第 N 章选用 RVE / 三层 / multivariate

### 7.6 Bare-bones vs Hunter-Schmidt 综述模式

| 模式 | 校正 | 适用 | R 包 |
|---|---|---|---|
| **Bare-bones** | 仅抽样误差 | 默认 / 教学 / 信度未报告 | metafor |
| **Psychometric (full)** | 抽样 + α + 范围限制 | reliability + range data 完整 | psychmeta |

**协议预指定**：综述协议必须明示"采用 bare-bones 还是 psychometric meta-analysis"，事后变更需报告并做 sensitivity analysis。

---

## 章节 8：效应量大小解读（Cohen 1988 + 警告）

### 8.1 Cohen 1988 经典阈值

(Cohen, J. 1988. *Statistical Power Analysis for the Behavioral Sciences* 2nd ed., Lawrence Erlbaum —— 仅适用于 d / r / r² / f / f² 各行；OR / RR 行出处见表下注)

| 效应量族 | Small | Medium | Large |
|---|---|---|---|
| Cohen's d / Hedges' g | 0.2 | 0.5 | 0.8 |
| r（Pearson） | 0.10 | 0.30 | 0.50 |
| r²（解释方差） | 0.01 | 0.09 | 0.25 |
| f（ANOVA） | 0.10 | 0.25 | 0.40 |
| f²（multiple R²） | 0.02 | 0.15 | 0.35 |
| OR* | 1.5 | 2.5 | 4.3 |
| RR† | 1.2 | 1.5 | 2.0 |

> \* OR 阈值 1.5 / 2.5 / 4.3 出自 **Chen, Cohen & Chen (2010, *Communications in Statistics — Simulation and Computation*)**（基于与 d = 0.2 / 0.5 / 0.8 的等价换算），并非 Cohen (1988)。
> † RR 阈值为**常用经验基准，无单一权威出处**（Cohen 从未给出 RR 阈值），解释时谨慎。

### 8.2 ⚠ Cohen 阈值的 5 类警告

**Cohen 本人在 1988 年原书中明确：这些阈值是"在没有更好领域信息时的最后求助"，不是绝对标准。**

#### 警告 1：领域校准

实证显示 Cohen 阈值对许多领域过于保守：
- **临床心理治疗**：典型 d = 0.3-0.5（CBT vs WL），称之为 "small" 实际是临床有意义
- **社会心理学（实验）**：典型 d = 0.2-0.4
- **教育学干预**：Hattie 2009 元元分析 d = 0.4 是 "教学典型效应"，非 "中等"
- **药物 RCT**：典型 OR 1.2-1.5 已是临床显著
- **个体差异（人格-绩效相关）**：典型 r = 0.10-0.20，称之为 "small" 但累积影响大

#### 警告 2：minimal important difference (MID) 优于 Cohen

临床领域已建立各 outcome 的 MID（如抑郁量表 PHQ-9 MID ≈ 5 分）。在有 MID 信息时：
- 报告 MD/SMD 占 MID 的比例（"effect = 1.2 × MID"）
- 优于纯 Cohen 阈值

来源：Cochrane v6.5 Ch.6 §6.5.1 Standardized in terms of MID

#### 警告 3：临床/实质显著性 ≠ 统计显著性 ≠ 效应量大小

- **统计显著**：p < α（与样本大小绑）
- **效应量大**：|d| 大、|r| 大（与样本大小独立）
- **临床显著**：在临床场景中改变决策（与领域 MID 绑）

三者可任意组合，不可互推。

#### 警告 4：上下文依赖（成本 / 风险 / 替代方案）

- 即使 small effect（d = 0.2），若：
  - 干预成本极低
  - 替代方案缺乏
  - 风险/副作用低
  → 仍可推荐
- 即使 large effect（d = 0.8），若：
  - 副作用显著
  - 仅在亚组有效
  → 推荐受限

#### 警告 5：心理学领域专属警告

(EXPERT_E §3 + Funder & Ozer 2019 *AMPPS*)

Funder & Ozer (2019) 提出心理学专用解读：
- |r| = 0.05：**very small** but potentially consequential（accumulation）
- |r| = 0.10：**small** but explanatory
- |r| = 0.20：**medium** + practical
- |r| = 0.30：**large** + powerful
- |r| > 0.40：**very large** but maybe noisy

理由：心理学个体差异研究典型相关在 .15-.25，传统"small" 已是常规发现。

### 8.3 报告规范

**禁止**：单独写 "the effect was strong (d = 0.4)" 或 "no effect (p > .05)"

**正确**：
- 报告点估计 + 95% CI（必须）
- 与 MID（若有）或领域常规效应量比较
- 在没有 MID 信息时引用 Cohen 1988 阈值，但同时注明"按 Cohen 1988 标准属于 [size]，但本领域 [疾病/构念] 典型效应量为 [...]，因此 [...]"
- 心理学场景同时引用 Funder & Ozer 2019 校准

---

## 章节 9：协议预注册纪律

### 9.1 必须预先指定的决策点

为防止 ad hoc / data-driven 选择，综述协议（PROSPERO / OSF / 内部协议）必须预先指定：

1. 各 outcome 的数据类型（dichotomous / continuous / etc）
2. 选用的效应量族（OR/RR/MD/SMD/HR/IRR）+ 理由
3. 同 scale outcomes 的合并策略（MD vs SMD）
4. 信度衰减是否做 attenuation correction（Y/N + reliability source）
5. 范围限制是否校正（Y/N + Case 类型）
6. 零事件处理方法（默认 +0.5 / Peto OR / Mantel-Haenszel）
7. Hedges' g 校正（Y/N，默认 Y）
8. unit-of-analysis 调整方案（cluster / crossover / repeated）
9. 缺失 SD 的 imputation 策略（如适用）

### 9.2 事后变更触发

**任何**预注册偏离 → 必须在最终报告中：
- 显式说明（Deviation 章节）
- 提供变更理由
- 做 sensitivity analysis（变更前 vs 后）

### 9.3 与 SSOT-AI-FAILURE-DEFENSES 的接口

效应量阶段是"效应夸大"失败模式（SSOT-AI-FAILURE-DEFENSES §2）的高发区：
- AI 自信地标 r=0.3 为 "strong" → 必须按本 SSOT §8 + Cohen 1988 表强制阈值
- AI 在数据稀薄时给点估计无 CI → 必须按 §8.3 强制 95% CI 报告
- AI 误用 Cohen's d 而不是 Hedges' g → 必须按 §6 默认应用 J 校正

每个综述 Skill 在 L9（综合）阶段必须显式调用本 SSOT 的预注册检查清单。

---

## 章节 10：自检清单（综述者 / SubAgent 操作前必查）

### 10.1 协议层检查

- [ ] 每个 outcome 的数据类型在协议中明示？
- [ ] 选用的效应量族（每 outcome）+ 理由在协议中？
- [ ] 零事件处理方法预指定？
- [ ] Hedges' g 校正策略明示？
- [ ] artifact correction（信度 / 范围限制）策略明示（仅心理学场景）？
- [ ] unit-of-analysis 调整方案明示（如有 cluster / crossover / repeated）？

### 10.2 提取层检查

- [ ] 每个研究的 effect size + SE 来源记录（直接报告 / F1-F8 反算 / +0.5 修正）？
- [ ] 是否报告了 reliability（仅心理学）？
- [ ] 多重测量依赖性已标记（multi_outcome / multi_time / multi_comparison）？
- [ ] 零事件研究已识别并按预设处理？
- [ ] SMD 方向已统一（必要时 ×–1）？

### 10.3 解读层检查

- [ ] 报告了 95% CI（不只是点估计）？
- [ ] 引用 Cohen 1988 阈值时给出领域校准警告？
- [ ] 心理学场景同时引用 Funder & Ozer 2019？
- [ ] MID 信息（若有）用于解读，优先于 Cohen？
- [ ] 临床显著性、统计显著性、效应量三者明确区分？

### 10.4 边界检查

- [ ] 所有合并相关议题（FE/RE / I² / 出版偏倚）转交 SSOT-SYNTHESIS-METHODS？
- [ ] 多重测量依赖性已传递至下游 RVE / 三层模型决策？
- [ ] 与 SSOT-EXTRACTION-FIELDS 一致（提取字段对齐）？
- [ ] 与 SSOT-PSYCHOLOGY-SUPPLEMENTS 一致（心理学专题）？

---

## 章节 11：核心引用导览

### Cochrane Handbook v6.5
- Ch.6 整章：Choosing effect measures and computing estimates of effect
- Ch.6 §6.1.1：Types of data and effect measures（5 类速查表）
- Ch.6 §6.2 + MECIR Box 6.2.a (C70)：Unit-of-analysis issues
- Ch.6 §6.3.1-§6.3.2：SE 反算公式
- Ch.6 §6.4.1, Box 6.4.a：Dichotomous outcome 决策树
- Ch.6 §6.5.1.2：SMD 三种变体 + Hedges' g
- Ch.6 §6.5.2.7：缺失 SD imputation
- Ch.6 §6.6：Ordinal outcome
- Ch.6 §6.7：Count and rate
- Ch.6 §6.8：Time-to-event
- Ch.6 §6.9：Conditional outcomes
- Ch.10 §10.4.4：稀有事件 / Peto OR
- Ch.23 §23.1：Cluster trials
- Ch.23 §23.2：Crossover trials

### Borenstein et al 2009/2021
- *Introduction to Meta-Analysis* 2nd ed. Wiley
- Ch.4：Effect sizes based on means
- Ch.5：Effect sizes based on binary data
- Ch.6：Effect sizes based on correlations
- 注：单样本 dz 的 LS2 方差约定（设计9·式3）即出自 Borenstein et al. (2009)。

### 单组前后测（设计 9）效应量
- Becker, B. J. (1988). Synthesizing standardized mean-change measures. *British Journal of Mathematical and Statistical Psychology*, 41(2), 257–278. https://doi.org/10.1111/j.2044-8317.1988.tb00901.x（SMCR 点估计与 vi 出处，设计9·式1）
- Morris, S. B., & DeShon, R. P. (2002). Combining effect size estimates in meta-analysis with repeated measures and independent-groups designs. *Psychological Methods*, 7(1), 105–125. https://doi.org/10.1037/1082-989X.7.1.105（同 metric 三要件 + dz↔SMCR 换算，设计9·式4）
- Morris, S. B. (2008). Estimating effect sizes from pretest-posttest-control group designs. *Organizational Research Methods*, 11(2), 364–386. https://doi.org/10.1177/1094428106291059（有对照前后测 d_ppc2，设计9·式5）
- Cuijpers, P., Weitz, E., Cristea, I. A., & Twisk, J. (2017). Pre-post effect sizes should be avoided in meta-analyses. *Epidemiology and Psychiatric Sciences*, 26(4), 364–368. https://doi.org/10.1017/S2045796016000809（"分开合成为首选"的警告，§4.10.4）

### Cohen 1988
- Cohen, J. (1988). *Statistical Power Analysis for the Behavioral Sciences* (2nd ed.). Lawrence Erlbaum.

### Funder & Ozer 2019
- Funder, D. C., & Ozer, D. J. (2019). Evaluating Effect Size in Psychological Research: Sense and Nonsense. *Advances in Methods and Practices in Psychological Science*, 2(2), 156–168.

### Hedges & Olkin 1985
- Hedges, L. V., & Olkin, I. (1985). *Statistical Methods for Meta-Analysis*. Academic Press.

### Schmidt & Hunter 2015
- Schmidt, F. L., & Hunter, J. E. (2015). *Methods of Meta-Analysis: Correcting Error and Bias in Research Findings* (3rd ed.). Sage. https://doi.org/10.4135/9781483398105
  - 作者序说明：3e（2015）由 Schmidt 主导修订（Hunter 2002 逝世），故 **Schmidt 在前**；1e（1990）/ 2e（2004）为 **Hunter & Schmidt**（Hunter 在前）。
- Hunter, J. E., Schmidt, F. L., & Le, H. (2006). Implications of direct and indirect range restriction for meta-analysis methods and findings. *Journal of Applied Psychology*, 91(3), 594–612. https://doi.org/10.1037/0021-9010.91.3.594（Case IV 范围限制）

### Cheung 2014
- Cheung, M. W.-L. (2014). Modeling dependent effect sizes with three-level meta-analyses: A structural equation modeling approach. *Psychological Methods*, 19(2), 211-229.

### Vacha-Haase 1998
- Vacha-Haase, T. (1998). Reliability generalization: Exploring variance in measures of test scores across studies. *Educational and Psychological Measurement*, 58(1), 6-20.

### Hedges, Tipton & Johnson 2010
- Hedges, L. V., Tipton, E., & Johnson, M. C. (2010). Robust variance estimation in meta-regression with dependent effect size estimates. *Research Synthesis Methods*, 1(1), 39-65.

### Bradburn et al 2007（稀有事件 Peto）
- Bradburn, M. J., Deeks, J. J., Berlin, J. A., & Localio, A. R. (2007). Much ado about nothing: a comparison of the performance of meta-analytical methods with rare events. *Statistics in Medicine*, 26(1), 53-77.

### Guyot et al 2012（KM 重建）
- Guyot, P., Ades, A. E., Ouwens, M. J., & Welton, N. J. (2012). Enhanced secondary analysis of survival data: reconstructing the data from published Kaplan-Meier survival curves. *BMC Medical Research Methodology*, 12, 9.

---

## 章节 12：版本与维护

| 字段 | 值 |
|---|---|
| 版本 | 1.1.0 |
| 最后更新 | 2026-07-04 |
| 权威级别 | Decisional |
| 层级 | 1.B |
| 边界 | 单研究效应量计算（不含合并） |
| 触发更新 | Cochrane v6.6 / 新版 APA / 重要新方法（如新校正公式）发布 |
| 同级冲突仲裁 | 升级用户决策 |
| 跨级冲突仲裁 | 自动以 Decisional 为准 |

---

---

## 章节 13：应用与回归导航

| 调用 Skill / SSOT | 调用阶段 / 章节 | 应集成的章节 | 读完应回到 |
|---|---|---|---|
| meta-analysis | L9.1 | §1-§8 完整决策树 | SKILL.md §4.2 L9.1 派发 Effect-Size-Extractor |
| systematic-review | L9 切 MA 决策 | §0 边界 + §1 端到端流程 | SKILL.md §4 L9 切 MA 阈值判定 |
| field-overview-review | L9 切 MA | §1 + §2 决策树 | SKILL.md §11 升级 SR / 切 MA |
| literature-set-review | L9 切 MA | §1 + §2 决策树 | SKILL.md §11 切 MA 路径 |
| SSOT-EXTRACTION-FIELDS | §1 边界 | O 类字段 → 效应量计算（边界伙伴） | EFFECT-SIZE §3 SE 反算 |
| SSOT-SYNTHESIS-METHODS | §1 决策树 | 跨研究合并入口（边界伙伴） | SYNTHESIS §3 元分析操作 |
| SSOT-PSYCHOLOGY-SUPPLEMENTS | §2.4 | 心理学量表信度衰减校正 | PSYCHOLOGY §2 量表元分析 |

---

**文档结束。本 SSOT 涵盖单研究效应量从选型到解读的全部决策；合并、异质性、出版偏倚等议题转交 SSOT-SYNTHESIS-METHODS（边界伙伴）。**
