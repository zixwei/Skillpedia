---
ref_id: L9-psychology-special
phase: L9.2 / L9.3 / L9.10 / L9.9（心理学补充）
upstream_section: SKILL.md §10.1 心理学场景 + §4.2 L9 各子阶段
downstream_returns: SKILL.md §4.2 各 L9 子阶段
loaded_when: 当心理学场景触发（决策档案 01_type_decision.md psychology_context: true），主 Agent 在 L9.2-L9.10 中需要决策 8 议题（RVE / 三层 / MASEM / Hunter-Schmidt / RG / p-curve / PET-PEESE / RoBMA）时
upstream_dependencies:
  - decisions/01_type_decision.md（心理学判定）
  - decisions/09.1_effect_size.md
  - SSOT-PSYCHOLOGY-SUPPLEMENTS.md §2（8 议题完整版）
  - SSOT-SYNTHESIS-METHODS.md §11
focus: 8 议题决策路径 + Correction-Agent 决策表（W5_FIX_PLAN F.P1.5）+ k 阈值约束（< 5 不允许 RVE / 三层）
---

# L9 — Psychology Special Topics（心理学元分析 8 议题）

## 我是哪一步

本文件在心理学场景触发后由 L9.2 校正 / L9.3 依赖 / L9.10 MASEM / L9.9 PB 心理学补充 等子阶段共用。非心理学场景不加载。

## 读完回到哪

读完后主 Agent 在对应 L9.X 子阶段派发心理学专属 SubAgent（Correction-Agent / Dependency-Agent / MASEM-Agent / 等）；产出对应 `L9.X_*.md` 文件。然后回到 SKILL.md §4.2 下一子阶段。

> 完整议题定义见 SSOT-PSYCHOLOGY-SUPPLEMENTS §2 + SSOT-SYNTHESIS-METHODS §11。本文件给操作级落地、决策树、与 Cochrane 通用元分析的接口。

## 目录

1. [心理学元分析的 4 大特殊性](#1-心理学元分析的-4-大特殊性)
2. [8 议题决策树](#2-8-议题决策树)
3. [议题 1：RVE](#3-议题-1rve)
4. [议题 2：Three-Level Meta-Analysis](#4-议题-2three-level-meta-analysis)
5. [议题 3：MASEM](#5-议题-3masem)
6. [议题 4：Hunter-Schmidt](#6-议题-4hunter-schmidt)
7. [议题 5：Reliability Generalization](#7-议题-5reliability-generalization)
8. [议题 6：p-curve / p-uniform](#8-议题-6p-curve--p-uniform)
9. [议题 7：PET-PEESE](#9-议题-7pet-peese)
10. [议题 8：RoBMA](#10-议题-8robma)
11. [心理学元分析必报清单](#11-心理学元分析必报清单)
12. [复制危机响应](#12-复制危机响应)

---

## 1. 心理学元分析的 4 大特殊性

(SSOT-EFFECT-SIZE-DECISION §7.1)

医学元分析处理"硬"测量（血压、HbA1c、events），心理学元分析的"软"测量（量表分数）有 4 个特殊性：

1. **测量误差**（信度 < 1.0）→ 衰减效应量 → Hunter-Schmidt 校正（议题 4）
2. **范围限制**（受试样本异质性窄）→ 衰减相关 → Case II/IV/V 校正（议题 4 + SSOT-EFFECT-SIZE-DECISION §7.3）
3. **多次测量同被试**（同 outcome 多时点 / 多 outcome 同时点）→ 依赖性（议题 1, 2）
4. **Construct validity 不完整** → 难以累积证据 → MASEM（议题 3）

医学元分析完全没有 1 + 2 + 4 的步骤；3 在医学也存在但用 IPD-MA 而非聚合方法。

---

## 2. 8 议题决策树

来源：SSOT-PSYCHOLOGY-SUPPLEMENTS §2.9。

```
心理学元分析的方法选择
│
├── 多效应量场景（多 outcome / 多时间点 / 多对照）
│   ├── 依赖结构明确 → 三层元分析（metafor::rma.mv）         [议题 2]
│   ├── 依赖结构未知 → RVE（robumeta + clubSandwich）         [议题 1]
│   └── 多变量关系建模 → MASEM（metaSEM）                     [议题 3]
│
├── 测量学考虑
│   ├── 多量表信度差异 → Hunter-Schmidt（psychmeta）          [议题 4]
│   ├── 量表信度本身是综述对象 → 信度概化（psychmeta + REGEMA） [议题 5]
│   └── 量表跨文化效度 → 配 COSMIN（详见 SSOT-PSYCHOLOGY-SUPPLEMENTS §3）
│
├── 出版偏倚（核心 + 心理学补充）
│   ├── 独立效应量（单水平）→ funnel（contour-enhanced）+ 单水平 Egger / Harbord
│   ├── 依赖效应量（已路由三层 / RVE，见议题 1/2）→ Egger-MLMA（egger_mlma.R 多水平 / RVE Egger）
│   │       而非单水平 Egger / Harbord / Peters（依赖数据破坏单水平独立性假设 → Type I error 膨胀）
│   └── 心理学补充（强烈建议）：
│       ├── p-curve / p-uniform*（诊断 evidential value）     [议题 6]
│       ├── PET-PEESE（校正后效应量估计）                     [议题 7]
│       └── RoBMA（贝叶斯综合 / 矛盾结果时；需 JAGS，缺失 → 默认不选）  [议题 8]
│
└── 异质性
    ├── 必报 95% 预测区间（IntHout et al. 2016）—— 心理学异质性大
    └── 必跑 leave-one-out 敏感性分析
```

> **依赖效应量的发表偏差检验（与 L9.3 衔接）**：当 L9.3 判定为依赖结构、效应量被路由到三层（rma.mv）或 RVE 时，发表偏差检验**必须**用 Egger-MLMA（`scripts/egger_mlma.R`：多水平 / RVE Egger，把样本量基精度作 moderator），**不用**单水平 Egger / Harbord / Peters / puni_star / PET-PEESE——这些单水平方法在依赖数据上独立性假设被破坏，Type I error 膨胀（Fernández-Castilla et al. 2021, 10.1080/00220973.2019.1582470；Rodgers & Pustejovsky 2021, 10.1037/met0000300）。检验功效本就低（Egger 仅约 23.6% 条件下 power≥.80），**不显著 ≠ 无偏倚**。落地路由与输出契约见 `L9.9-publication-bias.md` §3.3。

**Skill 启示**：心理学元分析 Skill 不能只跑标准 metafor RE 模型；必须按上述决策路径在以下 3 个问题上做明确判断：
1. 是否多效应量？→ 选 RVE / 三层 / MASEM 之一
2. 是否量表测量？→ 是否做 Hunter-Schmidt 校正
3. 是否做心理学补充 PB 检验？→ p-curve / PET-PEESE / RoBMA 至少 1 个

---

## 3. 议题 1：RVE

**何时启用**：
- 同一研究报告 ≥ 2 个效应量（多 outcome / 多时间点 / 多对照）
- k ≥ 5 即可用（必须 CR2 小样本校正；k < 10 须在 Limitations 披露小样本限制）；k ≥ 20–30 为理想规模（效应量数 ≥ 研究数 × 1.5 时收益更大）
- 依赖结构未知或难以建模

**心理学典型场景**：
- 心理治疗 RCT 综述（每研究焦虑 + 抑郁 + 压力 3 个 outcome）
- 教育干预（pre/post/follow-up 三个时间点）
- 认知训练（多任务：工作记忆、注意力、推理）

**R 包**：robumeta + clubSandwich + wildmeta。R 代码见 `L9-r-code-templates.md` §3。

**k 阈值约束（应用 W5_FIX_PLAN F.P1.6）**：

| k 值 | 决策 |
|---|---|
| **k < 5** | **不允许 RVE** → 走单研究叙述 + sensitivity 单独报告（A 级替代路径）|
| 5 ≤ k < 20 | RVE 允许 + 必须 clubSandwich CR2 小样本校正（Satterthwaite 自由度；k < 10 须在 Limitations 披露小样本限制）|
| k ≥ 20 | RVE 标准实施 |

**陷阱**：
1. 研究数 < 20 → 必须 clubSandwich CR2 小样本校正
2. rho 选择默认 0.8 是粗略假设 → 做敏感性（rho=0.2/0.5/0.8/1.0）
3. 每研究只有 1 个效应量 → RVE 退化为标准 RE，不必使用
4. **k < 5 时强行 RVE → 阻断**（W5_FIX_PLAN F.P1.6）

---

## 4. 议题 2：Three-Level Meta-Analysis

**何时启用**：
- 效应量层级**明确且嵌套**（多时间点 nested in 多 outcomes nested in 研究）
- 想分别估计 within-study 与 between-study 异质性
- 数据规模充足（k ≥ 20 研究 + 每研究多效应量）

**与 RVE 选择**：

详见 review-methodology-foundations/references/SSOT-PSYCHOLOGY-SUPPLEMENTS.md §"与 RVE 选择决策"（场景 × RVE/三层映射表）。本节不复制 SSOT 表格内容。

**R 包**：metafor `rma.mv()`。代码见 `L9-r-code-templates.md` §4。

**k 阈值约束（应用 W5_FIX_PLAN F.P1.6）**：

| k 值 | 决策 |
|---|---|
| **k < 5** | **不允许三层** → 走单研究叙述 + sensitivity 单独报告 |
| 5 ≤ k < 20 | 三层允许但谨慎 + sensitivity（FE 替代）|
| k ≥ 20 | 三层标准实施 |

**陷阱**：
1. 层级误指：把"多 outcome"标为"多研究" → 结果失真
2. τ²_within 解读混淆：仍是被试间异质，只是嵌入研究内
3. 不做 ICC 检查：ICC < 0.05 时三层退化为两层 → 改 RE
4. **k < 5 时强行三层 → 阻断**

---

## 5. 议题 3：MASEM

**何时启用**：
- 综述目标是**多变量关系建模**（中介、调节、SEM 路径）
- 研究报告**相关矩阵**或可计算的相关系数
- 单一研究样本量不足以稳健估计 SEM
- 想估计**理论模型在跨研究层次的拟合度**

**心理学典型场景**：
- 中介模型综合（stress → coping → wellbeing）
- 调节模型综合（personality × situation → behavior）
- 学业模型综合（motivation → engagement → achievement）
- 健康心理学（theory of planned behavior 多研究 SEM）

**两种主流方法**：

| 方法 | 适用 | 估计 |
|---|---|---|
| TSSEM（Two-Stage SEM） | 相关矩阵齐性较好 | Stage 1 合并 r 矩阵 → Stage 2 在 pooled 矩阵拟合 SEM |
| One-Stage MASEM | 相关矩阵异质 | multivariate meta-analysis 框架同时估 |

**R 包**：metaSEM（与 OpenMx / lavaan 集成）。代码见 `L9-r-code-templates.md` §6。

**陷阱**：
1. 相关矩阵不全：必须 missing-at-random 假设或 pairwise deletion
2. 样本量不一致权重：同研究内不同变量对样本量差异需谨慎
3. 混淆 IPD-MA：MASEM 是聚合 r 矩阵，不合并原始数据

> **★ 输入 schema 降级（S7 显式登记，对接 INTERFACE_LOCKS 锁1 §1.3）**：MASEM（metaSEM）的输入是**研究级相关矩阵**（每研究一张 r 矩阵 + 该研究 n），**不是**单效应量元分析那套 study-level 效应量表（`L9.1_effect_sizes.csv` 的 yi/vi/sei / 锁2 §2.2 输入契约）。因此 `audit_parse.R` v1 对 MASEM 路径输出 `parser_supported:false`，把 metaSEM 的原始 `summary()` 给人审（锁1 §1.3）——审核卡不为 MASEM 自动算红黄绿灯。**这是接受的降级，不是"已接/已解决"**：仅在走**纯 MASEM 路径**时，相关矩阵输入需**手工准备**（按 metaSEM 的 `Cor` 矩阵列表格式整理，见 `L9-r-code-templates.md` §6），audit 自动门控降级为人审；MASEM 路径**不伪装成已被 audit 引擎自动接入**。

---

## 6. 议题 4：Hunter-Schmidt

**何时启用**：
- 研究使用**心理学量表**（人格、能力、态度、临床症状等）
- 量表信度系数（α、ω、test-retest）在不同研究间显著差异
- 综述目标是**真实构念关系**（attenuated effect 不可接受）

**心理学典型场景**：
- 人格 × 工作绩效综述（IO 心理学）：MMPI/Big Five 量表信度差异
- 抑郁 × 焦虑相关综述（临床）：BDI/HAM-D 量表信度变化
- 能力测验综述（教育）：智力测验、学业成就测验信度衰减

**核心步骤**（详见 SSOT-EFFECT-SIZE-DECISION §7.2-§7.3）：

1. **Bare-bones**：仅校正抽样误差
2. **Artifact correction**：
   - X 信度衰减：r' = r / sqrt(rxx)
   - Y 信度衰减：r' = r / sqrt(ryy)
   - Range restriction（Case II/IV/V）
   - Dichotomization
   - Construct validity incompleteness

**R 包**：psychmeta（唯一专门包）。代码见 `L9-r-code-templates.md` §5。

**陷阱**：
1. 信度系数不可获得：协议预设处理（mean reliability 替代 / 排除 / 敏感性分析）
2. 过度校正：对抽样误差很小的合并效应做 attenuation correction 可能放大噪音
3. 混淆 attenuation 与统计显著性：校正改变效应量绝对值，CI 反向变化（更宽）

**Skill 启示**：心理学元分析 Skill 在数据提取阶段必须**强制要求**记录每研究每量表的信度系数；R 代码模板默认包含 psychmeta 路径分支。

### 6.X Correction-Agent 决策表（应用 W5_FIX_PLAN F.P1.5）

主 Agent 派 Correction-Agent 时按以下决策表：

| 输入信号 | Correction-Agent 决策 |
|---|---|
| 构念测量误差是否报告：**已报告** | **应用 artifact correction** + 完整 H-S 流程 |
| 多研究信度 / 范围限制不齐全 | **文献级抽样校正**（mean reliability 替代）+ sensitivity（不校正版本作 baseline）|
| 语料无信度数据 | **不校正** + 显式披露"无信度数据，不应用 H-S 校正"+ Bare-bones 仅抽样误差校正 |
| 信度系数极端（α < 0.5 或 > 0.99）| 排除该研究 + sensitivity（保留版本）+ Limitations 显式披露 |
| 范围限制 Case 不确定 | 尝试 Case II → IV → V 三种 + sensitivity；选最保守为主结果 |

#### 6.X.Y Hunter-Schmidt artifact correction 的诚实披露原文（C4 三段）

**段 1**：Hunter-Schmidt psychometric meta-analysis (Hunter & Schmidt 2004; Schmidt & Hunter 2015) assumes the human meta-analyst exercises judgment on whether reliability decay, range restriction, and construct contamination apply to the specific study corpus.

**段 2**：In the present meta-analysis, we automated Hunter-Schmidt artifact correction via psychmeta R package + a Correction-Agent SubAgent that decides correction application. This automation differs from human-led correction in 3 respects: (1) the SubAgent applies corrections by default unless the corpus has no reliability data, lacking the human's domain judgment about whether corrections are appropriate; (2) sample-level reliability (when not all studies report reliability) is imputed by literature-level sampling rather than per-study expert assessment; (3) the SubAgent does not differentiate between "truly missing reliability" vs "transcription oversight" in primary studies.

**段 3**：We mitigated (1) by routing uncertain corrections to user confirmation; (2) by running sensitivity analysis with and without artifact corrections; (3) by reporting the corpus-level reliability distribution transparently. We acknowledge in the Discussion that artifact-corrected effect sizes are accompanied by uncorrected baselines for comparison.

---

## 7. 议题 5：Reliability Generalization

**何时启用**：
- 综述对象是**单个量表**（如 BDI、MMPI、SCL-90）
- 综述目标是该量表"信度在不同情境下的稳定性"——而不是一般效应
- 报告标准用 **REGEMA Guidelines**（López-Pina et al）

**心理学典型场景**：
- 量表跨人群信度（年龄、性别、文化）
- 量表跨情境信度（临床 vs 普通人群）
- 量表跨时间信度（test-retest 在不同 follow-up 时长）

**核心洞见**（Thompson & Vacha-Haase 2000）：
> "Psychometrics is Datametrics: The Test is Not Reliable" —— 信度不是测验的属性，而是数据的属性。

**R 包**：psychmeta（含 RG 模块）+ metafor `rma()`（直接元分析 α 系数）。

**陷阱**：
1. 混淆 RG 与一般元分析：RG 元分析的"效应量"是信度系数本身（如 α），不是干预效应
2. Fisher's z 转换错误：信度系数（α、ω）不应做 Fisher's z 转换；ICC 才需要
3. 范围限制误判：限制样本（如临床被试）信度可能更低，不一定是"测验差"

---

## 8. 议题 6：p-curve / p-uniform

详见 `L9.9-publication-bias.md` §4.1。

**何时启用**：综述涉及心理学经典效应；已有 ≥ 5 个显著结果。

**R 包**：puniform + dmetar::pcurve。

**Skill 角色**：心理学补充诊断；不替代 Cochrane 推荐的核心评估（funnel + Egger / Harbord）。

> 依赖效应量场景的发表偏差主检验走 Egger-MLMA（`scripts/egger_mlma.R` / `L9.9-publication-bias.md` §3.3）；p-curve 是单水平方法，在依赖数据上须披露其单水平独立性假设，仅作补充诊断。

---

## 9. 议题 7：PET-PEESE

详见 `L9.9-publication-bias.md` §4.2。

**何时启用**：≥ 10 项研究 + 怀疑出版偏倚（funnel 不对称 + Egger p < 0.10）+ 想得到校正后效应量估计。

**R 包**：metafor mods。

> 依赖效应量场景：不对称的检出走 Egger-MLMA（`scripts/egger_mlma.R` / `L9.9-publication-bias.md` §3.3），PET-PEESE 作为单水平校正方法须披露其独立性假设。

---

## 10. 议题 8：RoBMA

详见 `L9.9-publication-bias.md` §4.3。

**何时启用**：多种 PB 校正方法给出**矛盾结果**；研究数中等（10-30）+ 异质性高（I² > 50%）；需要贝叶斯因子。

**R 包**：RoBMA。

**降级（BK-10，环境约束）**：RoBMA 依赖 JAGS 系统库（运行时缺失时）→ **默认不选**；缺 JAGS 则自动降级 **puni_star + PET-PEESE**，全链不停。缺 JAGS 时**未执行 RoBMA = 未验证**（不写"已通过"）。守卫与降级细节见 `L9.9-publication-bias.md` §4.3。

---

## 11. 心理学元分析必报清单

详见 review-methodology-foundations/references/SSOT-SYNTHESIS-METHODS.md §11.9（Cochrane 元分析 vs 心理学元分析必报清单对照表）。

本节不复制 SSOT 表格内容；元分析 SubAgent 在落盘前应回 SSOT 核对每一行。

---

## 12. 复制危机响应

来源：SSOT-PSYCHOLOGY-SUPPLEMENTS §5。

### 12.1 复制危机关键标志事件

- 2011：Stapel 数据造假
- 2015：OSC 100 心理学经典效应复制（仅 39% 显著）
- 2018：Many Labs 项目（多团队多文化复制）
- 2021：z-curve 揭示发表显著效应的真实复制率

### 12.2 综述 Skill 必做（5 个动作）

1. **预注册声明强制**（即使未注册也要声明状态）
2. **效应大小限定**（OSC 后心理学典型效应量 d 0.2-0.4，不再 d 0.6+）
3. **复制研究纳入策略**（同时纳入原始 + 复制 + 失败复制）
4. **z-curve 分析**（评估 publication bias + replication potential）
5. **特定经典效应警示**（启动效应、自我损耗、Power Pose 等的复制结果）

### 12.3 心理学经典效应警示库

(SSOT-PSYCHOLOGY-SUPPLEMENTS §5.4)

涉及以下效应的元分析必须显式声明复制状态：
- **启动效应（priming）**：OSC 复制率低；Stroop 等具体范式 → 仍稳健
- **自我损耗（ego depletion）**：Carter et al 2015 用 p-curve 重审 → evidential value 弱
- **Power pose**：Cuddy et al 撤回支持
- **不切实际乐观主义**：跨文化复制不一致

---

## 13. SubAgent 操作清单

### 13.1 Dependency-Agent / RVE-Agent / Three-Level-Agent / MASEM-Agent / Hunter-Schmidt-Agent 必读

- 本文件全部
- SSOT-PSYCHOLOGY-SUPPLEMENTS §2 全部 8 议题
- SSOT-SYNTHESIS-METHODS §11
- SSOT-EFFECT-SIZE-DECISION §7（心理学量表特殊处理）
- L9.1 输出（`L9.1_effect_sizes.csv`，含依赖性标记 + 信度系数）

### 13.2 输出契约

`L9_psychology_special.md` 含：
- 8 议题决策路径选用结果
- RVE / 三层 / MASEM / Hunter-Schmidt 应用 + R 代码片段
- 心理学元分析必报清单核对（§11）
- 复制危机响应（§12）—— 如涉及经典效应

### 13.3 自检

- [ ] 走 8 议题决策树确定方法路径？
- [ ] 多效应量场景已选 RVE / 三层 / MASEM？
- [ ] 量表信度数据完备 → Hunter-Schmidt 校正应用？
- [ ] 心理学补充 PB 工具至少 1 个（p-curve / PET-PEESE / RoBMA）？
- [ ] 95% PI 必报？
- [ ] 复制危机经典效应已警示（如适用）？
- [ ] R 代码可运行？
