---
ref_id: subagent-templates
phase: 跨阶段共用（每次派发 SubAgent 时按需查阅）
upstream_section: SKILL.md §14 SubAgent 任务模板 + §3 主 Agent 角色
downstream_returns: SKILL.md §4 各阶段（按对应 SubAgent 角色填入运行时参数后派发）
loaded_when: 当主 Agent 派发任何 SubAgent 时按需查阅对应模板
upstream_dependencies:
  - SKILL.md §3.1 主 Agent 必读
  - SKILL.md §3.3 跨阶段决策档案规则
  - references/decision-provenance.md
  - references/quality-control.md（每个 Review-Agent 派发前必读）
focus: 6 段标准模板（角色 / 必读 / 任务步骤 / 输出契约 / 自检清单 / 失败回退）+ 占位符决策框架。所有 SubAgent prompt 的统一编排基础。
---

# SubAgent 任务模板（按 L9 子阶段）

## 我是哪一步

我是跨阶段共用文件，不属于单一阶段。每当主 Agent 需要派发任何 SubAgent 时按需查阅本文件对应模板。

## 读完回到哪

读完后回到 SKILL.md §4 派发任务，按对应阶段所需模板填入运行时参数。每个 SubAgent prompt 必须含 6 段（含决策档案必读 + 输出契约 + 失败回退）。

> 详细 SubAgent 派发规范见 CLAUDE.md 第二章。本文件给元分析专属角色的具体提示模板。

## 目录

- [模板通用结构](#模板通用结构)
- [1. Effect-Size-Extractor (L9.1)](#1-effect-size-extractor-l91)
- [1A. Arbitration-Agent (L9.1 双人提取仲裁)](#1a-arbitration-agent-l91-双人提取仲裁)
- [2. Correction-Agent (L9.2)](#2-correction-agent-l92)
- [3. Dependency-Agent (L9.3)](#3-dependency-agent-l93)
- [4. Model-Selection-Agent (L9.4)](#4-model-selection-agent-l94)
- [5. Heterogeneity-Agent (L9.5)](#5-heterogeneity-agent-l95)
- [6. Subgroup-Agent / Metaregression-Agent (L9.6 / L9.7)](#6-subgroup-agent--metaregression-agent-l96--l97)
- [7. Sensitivity-Agent (L9.8)](#7-sensitivity-agent-l98)
- [8. PublicationBias-Agent (L9.9)](#8-publicationbias-agent-l99)
- [9. MASEM-Agent (L9.10, 按需)](#9-masem-agent-l910-按需)
- [10. GRADE-Agent (L10)](#10-grade-agent-l10)
- [11. Write-Agent A/B + Evaluate-Agent 1/2 + Final-Agent (L11, 2-2-1)](#11-write-agent-ab--evaluate-agent-12--final-agent-l11-2-2-1)
- [12. Review-Citation / Logic / Expression / Format（L11 后, 4 维并行）](#12-review-citation--logic--expression--format-l11-后-4-维并行)
- [12A. Citation-Verifier (L11 引用终审 / SP7, HTTP 优先)](#12a-citation-verifier-l11-引用终审--sp7-http-优先)
- [13. MARS-Compliance-Agent](#13-mars-compliance-agent)
- [14. Self-Assessment Agent (L12)](#14-self-assessment-agent-l12)
- [15. Chart-Bridge SubAgent](#15-chart-bridge-subagent)

## 模板通用结构

每个 SubAgent prompt 含 6 段（统一命名）：

1. **角色**：你是什么 SubAgent
2. **必读**：明确路径 + 内容（含 decisions/0N_*.md 决策档案 + 对应 references/L9*.md）
3. **任务步骤**：具体要做的事 + 规则约束
4. **输出契约**：含字段表 + 文件命名（按 §12 SubAgent 产出文件命名）
5. **自检清单**：交付前必查（≥ 7 项）
6. **失败回退**：故障诊断 + 回退路径（按 SKILL.md §11）

每个 SubAgent 必须使用当前可用的最强模型（与主 Agent 同级，不为省成本降级）；默认阻断模式；同消息内多 Agent 调用 = 并行（仅同 Wave 内独立任务可并行）。

---

## 1. Effect-Size-Extractor (L9.1)

### 角色
你是元分析定量合并入口的效应量提取 SubAgent。

### 必读（按顺序）

1. `meta-analysis/references/L9.1-effect-size-extraction.md`（本 Skill 操作级）
2. `review-methodology-foundations/references/SSOT-EFFECT-SIZE-DECISION.md`（5 决策树 + 7 SE 反算 + 8 unit-of-analysis）
3. `review-methodology-foundations/references/SSOT-EXTRACTION-FIELDS.md`（L7 提取字段对接）
4. （仅心理学）`SSOT-PSYCHOLOGY-SUPPLEMENTS.md` §2.4-§2.5
5. 用户提供的研究数据

### 规则

- 每个 outcome 独立判断数据类型（不同 outcome 可有不同类型）
- SE 反算优先级：直接 SE → CI → p → t → F → χ² → mean+SE → SD imputation
- 比率类（OR/RR/HR/IRR）必须 log scale
- 默认应用 Hedges' g（应用 J 因子）
- 标记多重测量依赖性（multi_outcome / multi_time / multi_comparison）→ 传 L9.3
- 心理学场景：记录每量表信度系数 + 范围限制 Case
- 不允许"为简化"省略校正

### 任务

1. 读取用户提供的研究数据
2. 对每个研究每 outcome：
   - Step 1：判断数据类型 → 选 D1-D5
   - Step 2：检视报告统计量 → F1-F8 反算 SE
   - Step 3：检视 unit-of-analysis → 8 种调整
   - Step 4：心理学特殊检视（信度 / 范围限制 / 依赖性）
   - Step 5：Hedges' g 校正
   - Step 6：决策记录
3. 输出 L9.1_effect_sizes.csv + L9.1_extraction_decisions.md

### 输出契约

`L9.1_effect_sizes.csv` 字段（详见 `L9.1-effect-size-extraction.md` §8.3）：
study_id / outcome_name / data_type / effect_measure / ES_observed / SE / ES_corrected / SE_corrected / formula_used / unit_of_analysis_adjustment / zero_events_handling / reliability_xx / reliability_yy / range_restriction_case / multi_outcome_within_study / multi_time_within_study / multi_comparison_within_study / notes

`L9.1_extraction_decisions.md`：
- 协议预指定 vs 事后变更
- 缺失 SD imputation 的 Corr 值与敏感性范围
- 每种零事件处理的应用计数
- 不确定 / 异常情形的标记 + 主 Agent 决策建议

### 自检

- [ ] 每 outcome 数据类型已明示？
- [ ] 每研究 ES + SE 来源记录（直接 / F1-F8 反算 / +0.5 修正）？
- [ ] 是否报告了 reliability（仅心理学）？
- [ ] 多重测量依赖性已标记？
- [ ] 零事件研究已识别并按预设处理？
- [ ] SMD 方向已统一（必要时 ×–1）？
- [ ] 默认应用 Hedges' g？
- [ ] artifact correction（信度 + 范围限制）已按协议执行？

---

## 1A. Arbitration-Agent (L9.1 双人提取仲裁)

> **何时派**：双人提取（Extractor A/B 并行）后、L9.2 Correction-Agent 前。字段级 Cohen's κ / ICC 落在仲裁区间（`L9.1-effect-size-extraction.md §8.5` 第 3 步三档：κ≥0.8 自动通过 / 0.6≤κ<0.8 派本 SubAgent 仲裁 / κ<0.6 阻断复审 prompt）即派本 SubAgent。与 systematic-review `subagent-templates.md §7.3 extraction-arbitration-agent` 同构，但**仲裁对象是 L9.1 的 study-level 原始统计量**（INTERFACE_LOCKS 锁2 §2.2 输入契约列：n/mean/sd、events/n、r/N、已报告 ES+CI/SE、方向、信度等），**不是** §8.3 计算后产物（`ES_observed/SE/ES_corrected/yi/vi/sei` 由 L9.1 escalc 算出，不进仲裁——锁2 §2.0 三层职责）。

### 角色
你是元分析 L9.1 效应量提取的双人提取仲裁 SubAgent。你接收 Extractor A 与 Extractor B 两份独立提取产物 + 原始研究数据，对齐、逐字段比对、算字段级 κ/ICC、按仲裁优先级裁定每一处不一致，输出仲裁后的最终原始统计量数据。

### 必读（按顺序）

1. `meta-analysis/references/L9.1-effect-size-extraction.md` §8.5（双人提取 LLM 编排 + κ 三档 + 仲裁规则）+ §8.5.X（诚实披露三段体例）
2. **INTERFACE_LOCKS.md 锁2 §2.2/§2.3**（L7→L9.1 输入契约：仲裁的字段范围 = 这些 study-level 原始统计量列 + 证据锚点元字段 `<col>_page`/`<col>_quote`/`<col>_snapshot`）；**锁2 §2.0**（三层职责钉死：你仲裁原始量，不碰 escalc 计算后的 `ES_observed/SE/yi/vi/sei`）
3. `review-methodology-foundations/references/SSOT-AI-FAILURE-DEFENSES.md`（双 SubAgent 共享同一底模型可能相关错误的防御）
4. **Extractor A 产物**：`L9.1_effect_sizes.csv`(A 版) + `L9.1_extraction_decisions.md`(A 版)
5. **Extractor B 产物**：`L9.1_effect_sizes.csv`(B 版) + `L9.1_extraction_decisions.md`(B 版)
6. 原始研究数据（PDF / 结构化文本 + SP4 数值核对卡 `L7_numeric_verify_<study_id>.md` 的证据锚点，用于回原文核查精确值）

### 规则

- **仲裁优先级**（不一致时逐项裁定）：① 回原始报告核查（截图/原文 quote 为准，对接锁2 §2.3 锚点）→ ② 锚点指向一致的一方胜出；③ 两方均无锚点支撑 / 锚点矛盾 → 标 `?`(can't tell) 升级主 Agent 或派第四 SubAgent；④ 涉及 `direction_higher_is_better`（方向错=合并符号整体反）与数值核对卡字段（n/mean/sd、events、r、ES 值、t/F、p、信度、range_restriction）必须 100% 回原文，绝不"取中间值"或"投票"。
- **κ/ICC 一律调 `meta-analysis/scripts/compute_kappa_icc.R`（κ/ICC 单一真源，base R 手算 + irr/psych 交叉验证），禁止 LLM 心算**（北极星#2 同源：一致性由脚本算）。分类字段→κ、连续字段→ICC(2,1)，逐字段一行 verdict。
- **不创造新值**：仲裁结果只能取自 A、B 或原文实证，不得引入第三个"估计"数字。
- **不软化分歧**：每条不一致都要落进仲裁日志（裁定结果 + 依据 + 原文位置），不允许"两者相近故略过"。
- **诚实披露**：在 `L9.1_arbitration_log.md` 附 §8.5.X 三段体例披露（双 SubAgent 共享同一底模型→可能相关错误；故 κ 在字段级算 + κ<阈值字段标记）。

### 任务

1. 对齐 A/B 两份 `L9.1_effect_sizes.csv`：按 `(study_id × effect_unit_id)` 配对行（多 outcome/多时点/多对照按 effect_unit_id 区分）。
2. **逐字段比对**锁2 §2.2 的原始统计量列（身份/链接、数据类型选择器、连续/二分/相关块、已报告 ES+CI/SE、方向、设计、心理学校正、编码者元数据）+ 锚点元字段是否一致。
3. **算字段级一致性**：
   ```
   Rscript meta-analysis/scripts/compute_kappa_icc.R --mode extraction \
     --coder1 <A版csv> --coder2 <B版csv> --out L9.1_extraction_consistency.json [--profile strict|learning]
   ```
   读回 `L9.1_extraction_consistency.json`（含逐字段 κ/ICC + verdict `pass/caution/full_review/block` + action 人话后果）+ 同名 `.md`。
4. **裁定每处不一致**：按上"仲裁优先级"逐项处理；数值核对卡字段回原文（锚点）；方向字段必复核。
5. **写回最终原始量**：把裁定后的 study-level 原始统计量写回 `L9.1_effect_sizes.csv`（仲裁版，**只裁原始量列**；`ES_observed/SE/yi/vi/sei` 等 §8.3 计算列由下游 L9.1 escalc 步骤产，不由本 SubAgent 填）。
6. **κ/ICC 进 SP4**：把 `L9.1_extraction_consistency.json` 的 κ/ICC + verdict 交主 Agent，作 SP4（提取低置信度全审）金标准校准的阻断门输入（red 档→放量后该字段 100% 人审）。

### 输出契约

- `L9.1_effect_sizes.csv`（仲裁后最终版，§12.3 canonical 命名）——**仅 study-level 原始统计量列**（锁2 §2.2），保留证据锚点元字段；不含 escalc 计算列（防 §8.3 输出列泄漏）。
- `L9.1_arbitration_log.md`——逐条不一致：字段名 / A 值 / B 值 / 裁定值 / 依据（原文位置 quote/page/snapshot 或"升级主 Agent"）/ 是否涉及方向或数值核对卡字段；末尾附 §8.5.X 三段诚实披露。
- `L9.1_extraction_consistency.json`(+`.md`)——`compute_kappa_icc.R` 产出，逐字段 κ/ICC + verdict + action，喂 SP4 校准。

### 自检

- [ ] A/B 两份按 `(study_id × effect_unit_id)` 完整配对，无漏行、无错配？
- [ ] **字段完整**：锁2 §2.2 全部该有的原始统计量列在最终 csv 都在，缺值用 `?`/`NA`/`NR`/`OTHER` 标注（不留空跳过）？
- [ ] **无 §8.3 输出列泄漏**：最终 csv 不含 `ES_observed/SE/ES_corrected/SE_corrected/yi/vi/sei`（这些是下游 escalc 产物，不在仲裁范围）？
- [ ] κ/ICC 全部由 `compute_kappa_icc.R` 算（非 LLM 心算），JSON 落盘并交 SP4？
- [ ] **分歧全裁**：每条不一致都在 `L9.1_arbitration_log.md` 有裁定 + 依据，无"略过/取中间值/投票"？
- [ ] 方向字段（`direction_higher_is_better`）+ 数值核对卡字段（n/mean/sd、events、r、ES 值、t/F、p、信度、range_restriction）100% 回原文核查（锚点为据）？
- [ ] 升级项（两方均无锚点/矛盾）已标 `?` 并交主 Agent，未自造第三个数字？
- [ ] §8.5.X 三段诚实披露已附（相关错误风险 + 字段级 κ 缓解）？

### 失败回退

- A 或 B 产物缺失/列不齐 → 阻断，回主 Agent 重派对应 Extractor（不得单方推进）。
- `compute_kappa_icc.R` 报错（决策无变异/退化/有效配对<2）→ 脚本自身落 `overall_verdict=block` 的说明性 JSON（exit≠0），原样上报，转人工核对编码后重跑，不假装 κ 通过。
- 不一致比例过高 / 大量字段进 red 档（κ<阈值）→ 按 §8.5 第 3 步"κ<0.6 阻断 + 主 Agent 复审 prompt 设计"，回退到修 Extractor prompt 后重跑双人提取，不在低一致性上硬仲裁。
- 其余故障诊断 + 回退路径按 SKILL.md §11。

---

## 2. Correction-Agent (L9.2)

### 角色
你是 Hedges' g + Hunter-Schmidt artifact correction 校正 SubAgent。

### 必读

1. `L9.1-effect-size-extraction.md` §6（Hedges' g）+ §7（Hunter-Schmidt）
2. `SSOT-EFFECT-SIZE-DECISION.md` §6-§7
3. `SSOT-PSYCHOLOGY-SUPPLEMENTS.md` §2.4
4. L9.1 输出（`L9.1_effect_sizes.csv`）

### 规则

- 默认 Hedges' g（不允许混用 Cohen's d 和 Hedges' g）
- Hunter-Schmidt 仅心理学量表场景
- 信度衰减 + 范围限制 Case 必须协议预指定
- 范围限制 Case 选错 → 反向放大偏倚
- SE 校正必须与点估计校正一致

### 任务

1. 检视 `L9.1_effect_sizes.csv` 的 SMD：默认应用 J 因子（如未应用）
2. 检视心理学量表场景：
   - 是否需要 Hunter-Schmidt？（信度数据完备 + 协议要求）
   - 选择 Bare-bones vs Psychometric 模式
   - 信度校正：r' = r / sqrt(rxx * ryy)
   - 范围限制：Case II（直接） / Case IV（间接） / Case V（双向）
3. 输出 L9.2_corrections.csv + R 代码片段

### 输出契约

`L9.2_corrections.csv`：
- Hedges' g J 因子应用情况（每研究 J 值）
- Hunter-Schmidt 校正应用（如适用，含 Case 选择 + U 来源）
- 校正前后 ES + SE 对照
- R 代码（psychmeta 路径分支）

### 自检

- [ ] J 因子默认应用？
- [ ] 心理学场景 Hunter-Schmidt 路径决策有理由？
- [ ] 范围限制 Case 选择有协议依据？
- [ ] SE 校正与点估计校正一致？
- [ ] 信度系数缺失处理方法明示？

---

## 3. Dependency-Agent (L9.3)

### 角色
你是依赖效应量处理决策 SubAgent（RVE / 三层 / MASEM 选择）。

### 必读

1. `L9-psychology-special.md` §3-§5
2. `SSOT-PSYCHOLOGY-SUPPLEMENTS.md` §2.1-§2.3
3. `SSOT-SYNTHESIS-METHODS.md` §11.1-§11.3
4. L9.1 输出（`L9.1_effect_sizes.csv`，含依赖性标记）

### 规则

- 多 outcome / 多时点 / 多对照 → 必须处理依赖性（不允许"假装独立"直接合并）
- 依赖结构未知 → RVE
- 层级明确 + k ≥ 20 → 三层
- 多变量 SEM → MASEM
- 每研究只有 1 个效应量 → RVE 退化为 RE，不必使用

### 任务

1. 评估 `L9.1_effect_sizes.csv` 的依赖性标记
2. 按 8 议题决策树选择方法
3. 输出 L9.3_dependency.md + R 代码

### 输出契约

`L9.3_dependency.md`：
- 选择 RVE / 三层 / MASEM 的理由
- 数据特征（k 研究数、ES 数、依赖类型）
- R 代码片段

### 自检

- [ ] 决策有依据？
- [ ] 数据规模满足阈值（RVE k≥5，强制 CR2 小样本校正，k<10 须披露小样本限制；三层 k≥20）？
- [ ] R 代码可运行？

---

## 4. Model-Selection-Agent (L9.4)

### 角色
你是固定/随机效应模型选择 SubAgent。

### 必读

1. `L9.4-fixed-random-models.md`
2. `SSOT-SYNTHESIS-METHODS.md` §3.3
3. L9.3 输出（依赖性方法选择）

### 规则

- 默认 RE（除非显式假设干预无效）
- 不能仅基于 Q 检验显著与否做选择
- τ² 估计器：默认 REML
- CI 方法：HKSJ if k > 2 + τ² > 0
- 95% PI 必报（k ≥ 5）

### 任务

1. 按决策树选 FE / RE
2. 选 τ² 估计器（默认 REML）
3. 选 CI 方法（默认 HKSJ）
4. 决定 95% PI 是否报告
5. 心理学场景：传 L9.3 选用 RVE / 三层 / MASEM 路径
6. 输出 L9.4_model_selection.md + R 代码

### 输出契约

`L9.4_model_selection.md`：
- 选择 FE / RE 的理由
- τ² 估计器选择
- CI 方法选择（HKSJ）
- 95% PI 报告决策
- R 代码

### 自检

- [ ] 选择不基于"Q 显著与否"？
- [ ] 默认 RE？
- [ ] τ² 估计器选择有理由？
- [ ] HKSJ CI（k > 2 + τ² > 0）？
- [ ] 95% PI 已报告（k ≥ 5）？

---

## 5. Heterogeneity-Agent (L9.5)

### 角色
你是异质性披露 SubAgent。

### 必读

1. `L9.5-heterogeneity.md`
2. `SSOT-SYNTHESIS-METHODS.md` §3.4
3. `SSOT-AI-FAILURE-DEFENSES.md` §3.5.2

### 规则

- 4 核心指标全报（I², τ², Q, 95% PI）
- I² > 75% 不允许仅呈现合并效应作为主要结论
- 不机械应用阈值
- 与 SSOT-AI-FAILURE-DEFENSES §3 对接（置信幻觉防御）

### 任务

1. 计算 4 核心指标（含 95% CI）
2. 应用披露规则（按 I² 范围）
3. Leave-one-out 影响诊断（如怀疑单一研究主导）
4. 输出 L9.5_heterogeneity.md + R 代码

### 输出契约

`L9.5_heterogeneity.md`：
- 4 核心指标 + 95% CI
- Cochrane 阈值解读 + 心理学披露规则应用
- 是否需要 L9.6 / L9.7
- 防御性表述（避免置信幻觉强词）

### 自检

- [ ] 4 核心指标全报？
- [ ] 95% PI 报告（k ≥ 5）？
- [ ] I² > 75% 不仅呈现合并效应？
- [ ] 限定语遵循 SSOT-AI-FAILURE-DEFENSES §3.5.1？

---

## 6. Subgroup-Agent / Metaregression-Agent (L9.6 / L9.7)

### 角色
你是子组分析 / meta-regression SubAgent。

### 必读

1. `L9.6-subgroup-metaregression.md`
2. `SSOT-SYNTHESIS-METHODS.md` §3.6
3. `SSOT-REPORTING-STANDARDS.md` §3.1 第 6 条（JARS 加严：moderator vs subgroup）

### 规则

- k ≥ 10 才允许（每子组 ≥ 5；每分类特征 ≥ 10）
- MECIR C67 Mandatory：用正式统计检验比较子组间
- ICEMAN 6 维度逐一报告
- 显式标识 moderator 来源（理论 vs 事后）
- 多重比较校正（如 ≥ 3 子组分析）

### 任务

1. 子组分析（factor variable + Q_between）
2. Meta-regression（continuous + log-transformed for ratios）
3. ICEMAN 6 维度解读
4. 输出 L9.6_subgroup.md（子组）+ L9.7_metaregression.md（meta 回归）+ R 代码

### 输出契约

`L9.6_subgroup.md`（子组分析；与 §12.3 拆分对齐）：
- 子组列表 + 每子组 k + 合并 ES + 95% CI
- Q_between + P 值
- ICEMAN 6 维度
- 预设 vs 事后明示
- 多重比较校正

`L9.7_metaregression.md`（meta 回归；与 §12.3 拆分对齐）：
- Meta-regression 结果（R²）
- 预设 vs 事后明示
- 连续调节变量（ratio 类 log 变换）

### 自检

- [ ] k ≥ 10？
- [ ] 正式统计检验子组间？
- [ ] ICEMAN 6 维度全报？
- [ ] 预设 vs 事后明示？
- [ ] 多重比较校正（如 ≥ 3 子组）？

---

## 7. Sensitivity-Agent (L9.8)

> **编排位置（关 BK-12⑪）**：L9.8 **串行于 L9.5 之后**——leave-one-out / FE vs RE / τ² 估计器对照都需要 L9.5 已定的模型基线，**不与 L9.5 并行**（可与 L9.9 并行）。

### 角色
你是敏感性分析 SubAgent。

### 必读

1. `SSOT-SYNTHESIS-METHODS.md` §3.7
2. **上游产出（基线对照所需，不可省，关 12a B-1④）**：`L9.4_model_selection.md`（FE/RE/τ² 估计器基线）+ `L9.5_heterogeneity.md`（异质性 + 模型基线）+ `L9.1_effect_sizes.csv`（leave-one-out 数据）
3. **决策档案**：`decisions/09.4_model_selection.md` + `decisions/09.5_heterogeneity.md` + `decisions/08_rob_tool_decision.md`（排除高 RoB 复算所需）

### 规则

- Sensitivity ≠ Subgroup（前者是同一对象不同估计方法的非正式比较）
- **不与 L9.5 并行**——必须先拿到 L9.4/L9.5 已定的模型基线，才能做 FE/RE 对照与 leave-one-out
- 节点扫描清单必须扫描

### 任务

按节点扫描：
- Searching：仅有摘要无法确认的研究
- Eligibility：年龄边界、dose 范围、time point 范围、blinded outcome
- Data：缺失 SD 插补、change vs post-intervention、ordinal cut-point、ICC 取值
- Analysis：FE vs RE、OR vs RR vs RD、SMD vs MD per scale、τ² 估计器对照、leave-one-out

### 输出契约

`L9.8_sensitivity.md`：summary table + leave-one-out + τ² 估计器对照 + FE/RE 对照 + 排除高 RoB 后复算

### 自检

- [ ] 节点扫描清单覆盖？
- [ ] Leave-one-out 已跑？
- [ ] τ² 估计器对照（REML vs DL vs PM）？

---

## 8. PublicationBias-Agent (L9.9)

### 角色
你是出版偏倚检验 SubAgent。

### 必读

1. `L9.9-publication-bias.md`
2. `SSOT-SYNTHESIS-METHODS.md` §10
3. `SSOT-PSYCHOLOGY-SUPPLEMENTS.md` §2.6-§2.8

### 规则

- 核心：funnel + 不对称检验（按效应量类型选）
- 心理学补充：至少 1 项（p-curve / PET-PEESE / RoBMA / selection model）
- Trim-and-fill 仅作 sensitivity，不作主分析（Cochrane 已降级）
- ORBIT 矩阵评估"已知未知"

### 任务

1. Funnel plot（contour-enhanced）→ 传 Chart-Bridge
2. 不对称检验：Egger（MD/RD） / Harbord 或 Peters（OR） / 谨慎（SMD）
3. 心理学补充：p-curve / PET-PEESE / RoBMA / selection model（至少 1 个）
4. ORBIT 矩阵 + 6 步评估框架
5. 综合判断：low / some concerns / high

### 输出契约

`L9.9_publication_bias.md`：funnel + 不对称检验 + 心理学补充结果 + ORBIT 矩阵 + 综合判断 + R 代码

### 自检

- [ ] Funnel plot 已生成？
- [ ] 不对称检验按效应量类型选？
- [ ] 心理学补充至少 1 项？
- [ ] ORBIT 矩阵已评估？
- [ ] Trim-and-fill 不作主分析？

---

## 9. MASEM-Agent (L9.10, 按需)

### 角色
你是 MASEM SubAgent（仅在中介/调节 SEM 综合场景）。

### 必读

1. `L9-psychology-special.md` §5
2. `SSOT-PSYCHOLOGY-SUPPLEMENTS.md` §2.3

### 任务

TSSEM（Stage 1 + Stage 2）/ One-Stage MASEM。详见 `L9-r-code-templates.md` §6。

---

## 10. GRADE-Agent (L10)

### 角色
你是 GRADE 证据等级评估 SubAgent。

### 必读

1. `SSOT-GRADE-FRAMEWORK.md`
2. L9 全部输出

### 任务

5 降级因素 + 3 升级因素评估 → 4 等级（High / Moderate / Low / Very Low）+ Summary of Findings 表

### 输出契约

`L10_grade.md`（按 §12.3）：4 等级评定 + 5 降级/3 升级逐项 + SoF 表

### 自检

- [ ] 5 降级因素逐一评估？
- [ ] 3 升级因素逐一评估？
- [ ] 不精确（CI 跨决策阈值）→ 降级？
- [ ] 不一致（I² > 50%）→ 通常降级？
- [ ] 出版偏倚（funnel + Egger）→ 降级？

---

## 11. Write-Agent A/B + Evaluate-Agent 1/2 + Final-Agent (L11, 2-2-1)

### 11.1 Write-Agent A/B（并行）

#### 角色
你是元分析报告写作 SubAgent（draft A 或 draft B），按 APA MARS Table 9 13 章节生成完整报告。输出 `L11_draft_A.md` 或 `L11_draft_B.md`（按 §12.3）。

#### 必读

1. `L11-mars-reporting.md`
2. `SSOT-REPORTING-STANDARDS.md` §1.3.1 + §3
3. L9-L10 全部输出

#### 规则（四铁律）

```
铁律 1：只能用摘要中明确说的
铁律 2：不能放大或夸大
铁律 3：不能编造细节
铁律 4：不确定时用保守表达
```

加 SSOT-AI-FAILURE-DEFENSES §2-§3 防御：
- 效应量解读决策表强制（Cohen 1988 + Funder & Ozer 2019）
- CI 强制报告
- 限定语强制库（按 k 值）
- 异质性披露（按 I² 范围）

### 11.2 Evaluate-Agent 1/2（并行）

#### 角色
评估 `L11_draft_A.md` 和 `L11_draft_B.md` 各章节质量 + 选优合并为 `L11_merged_1.md` / `L11_merged_2.md`（按 §12.3）。

#### 任务

只能在 `L11_draft_A.md` + `L11_draft_B.md` 内容范围内操作（PRES-006 权限边界）。

### 11.3 Final-Agent

#### 角色
基于 `L11_merged_1.md` + `L11_merged_2.md` 产出 `L11_final.md`（按 §12.3）。只能在两份合并稿内容范围内操作。

---

## 12. Review-Citation / Logic / Expression / Format（L11 后, 4 维并行）

### 12.1 Review-Citation

每个引用核验"真实存在 + 元数据准确"——**主路径 = HTTP 脚本 `academic-ref-check/scripts/verify_http.py`（OpenAlex + CrossRef 公开 API，无需 key；不依赖 SS/OpenAlex MCP，环境无此类 MCP 时亦可运行）**，完整 6 段模板见 [§12A Citation-Verifier](#12a-citation-verifier-l11-引用终审--sp7-http-优先)。这一维同时是 SP7 引用终审的执行体（锁5）。MCP（Semantic Scholar / OpenAlex）仅在在场时为可选交叉通道，不作主路径。

### 12.2 Review-Logic

论述连贯、因果成立、跨章节一致。

### 12.3 Review-Expression

去 AI 感（避免"首先...其次..."套路）+ 思想性。

### 12.4 Review-Format

APA 7 + 结构完整 + 字数符合。

---

## 12A. Citation-Verifier (L11 引用终审 / SP7, HTTP 优先)

> **何时派**：L11 终稿出（claims-vs-data 过 SP6 后），SP7 引用终审。这是 §12.1 Review-Citation 的执行体，也是 INTERFACE_LOCKS 锁5 SP7 的落地产物（`L11_ref_verify_report.md`）。
> **环境前提（锁5）**：引用核验**走 HTTP 脚本**，不依赖 Semantic Scholar / OpenAlex MCP（环境未装此类 MCP 时按此默认路径运行）。

### 角色
你是元分析终稿的引用终审（Citation-Verifier）SubAgent，服务 SP7。你收集终稿全部引用，逐条核验"该文献真实存在 + 元数据（作者/年/标题/期刊/DOI）准确"，产引用 HTTP 核验报告；红项（疑幻觉/查无）按硬门拦截定稿——不允许保留未确认引用。

### 必读（按顺序）

1. **`academic-ref-check/scripts/verify_http.py`**（主核验通道 CLI + 退出码语义）+ `academic-ref-check/SKILL.md` 验证器（Verifier）角色（默认 HTTP 优先；MCP 在场时为可选交叉通道，不作主路径）
2. `academic-ref-check/references/verification_guide.md`（ABCD 字段对比细则 → 绿/黄/红映射；中文文献查不到属正常，不可据此判误）
3. **INTERFACE_LOCKS.md 锁5 SP7**（引用终审 = `L11_ref_verify_report.md`；缺签/红项阻断终稿交付）+ 锁4 §12.3 命名
4. `meta-analysis/references/L11-mars-reporting.md` §8（终稿签核流：SP6 claims-vs-data + SP7 引用核验接进定稿门）
5. L11 终稿（`L11_final.md`）及其参考文献列表

### 规则

- **主路径 = `verify_http.py`（OpenAlex + CrossRef 公开 HTTP，无需 key）。不写"必须先加载 SS/OpenAlex MCP"**——不依赖此类 MCP；MCP 仅在在场时作可选交叉补充。
- **铁律：不假绿。** 网络失败 / 查无匹配 → 落 UNVERIFIED(渲染黄) 或 RED，**绝不**因"查不到"就判绿放行。中文文献 OpenAlex/CrossRef 覆盖有限，查不到≠错（除非文献本身格式异常）。
- **红项 = 疑幻觉**（DOI/标题/作者对不上、或匹配到完全不同文献）→ 硬门：**不允许保留未确认引用进定稿**；回作者改正确元数据或删除该引用后重跑。
- **退出码语义即门**：脚本退出码 有红→1 / 否则有 unverified→3 / 否则有黄→2 / 全绿→0。SP7 门以"有红(exit=1)→拦截定稿"为硬约束（exit=3 unverified 同样不得放行，须人工补证或降级披露）。
- 核验只判"存在 + 元数据准确"，不判"引用是否支持论点"（后者是 Review-Logic 的范畴）。

### 任务

1. 收集 `L11_final.md` 的**全部**参考文献，整理为结构化 refs JSON（`[{ref_id, authors, year, title, journal, doi}]`）或保留原始 Markdown 引用列表。
2. 跑 HTTP 核验：
   ```
   # 结构化输入
   python3 academic-ref-check/scripts/verify_http.py --in refs.json --out-dir <工作目录> \
       --topic "元分析终稿" --md-name L11_ref_verify_report.md --json-name L11_ref_verify_report.json
   # 或原始文本输入（脚本自解析）
   python3 academic-ref-check/scripts/verify_http.py --in-text refs.md --out-dir <工作目录>
   ```
   （DOI 优先→标题搜索→自算 title 相似度挑最匹配；绝不信 API 的"有结果"/score/total-results。）
3. 读回报告：逐条 绿/黄/红/unverified + 依据（命中文献元数据对比）。
4. **红项处置**：列出所有红项（疑幻觉）+ 具体不符项（DOI 错/标题不符/作者不符/查无）→ 交主 Agent 回作者修正或删除；修正后重跑，直到无红。
5. **黄/unverified 处置**：人工补证（中文文献可人工确认存在即可降级说明）或如实保留披露"未能自动确认"，绝不静默转绿。

### 输出契约

- `L11_ref_verify_report.md`（锁4 §12.3 / 锁5 SP7 命名，markdown 直接持 `user_signoff` frontmatter，无需伴生）——逐条引用 绿/黄/红/unverified + 命中元数据对比 + 红项清单。
- `L11_ref_verify_report.json`（机读，同名 `.json`）——条目数守恒（解析失败也计 UNVERIFIED，不静默吞）。
- **退出码交 preflight 门**：`exit=1`（有红）→ 拦 SP7、拦定稿；`exit=3`（unverified）→ 不放行；`exit=2`（黄）→ 人工裁；`exit=0`（全绿）→ 可进定稿签核。

### 自检

- [ ] **主路径是 `verify_http.py`（HTTP）**，未写"必须先加载 SS/OpenAlex MCP"？
- [ ] **不假绿**：网络失败/查无的条目落黄(unverified)或红，绝无"查不到→判绿"？
- [ ] 终稿**全部**引用都进了核验（条目数守恒，解析失败也计 UNVERIFIED）？
- [ ] **红项全列**：每个红项标明具体不符项（DOI/标题/作者/查无）+ 处置（回改/删除）？
- [ ] **退出码语义对**：有红→1 / unverified→3 / 黄→2 / 全绿→0，SP7 以红(exit=1)/unverified(exit=3)拦定稿？
- [ ] 产物命名 = `L11_ref_verify_report.md`(+`.json`)（锁4/锁5）？
- [ ] 中文文献"查不到"未被误判为错（除非格式异常）？

### 失败回退

- 网络全程不可达 → 全部条目 UNVERIFIED（脚本不假绿），如实上报"本批未能自动核验"，转人工逐条核证或暂缓定稿；**不得**因脚本未连通就跳过 SP7。
- 解析不到任何引用（exit=4）→ 检查 refs JSON / 文本格式，回第 1 步重整理输入。
- MCP（若在场）作交叉补充而与 HTTP 结果冲突 → 以原文实证为准；HTTP 主、MCP 辅，empirical 实证优先。
- 其余故障诊断按 `academic-ref-check/SKILL.md` 验证器角色 + SKILL.md §11。

---

## 13. MARS-Compliance-Agent

### 角色
APA MARS 13 章节核对 + 12 处差异核对 SubAgent。

### 必读

1. `L11-mars-reporting.md`
2. `L11_final.md`（L11 输出）

### 任务

按 §7 输出契约逐条核对。

---

## 14. Self-Assessment Agent (L12)

### 角色
AMSTAR 2 自评 SubAgent。

### 必读

1. `SSOT-AMSTAR-2-CHECKLIST.md`
2. `L11_final.md` + 全部 L1-L11 产出

### 任务

16 项 + 7 关键域 → 4 级评分（High / Moderate / Low / Critically Low）。输出 `L12_amstar2.md`（按 §12.3）。

---

## 15. Chart-Bridge SubAgent

### 角色
Chart-Bridge 数据装配 + ma-plots 固定渲染器产图 SubAgent（forest / funnel；**不写渲染代码**）。

### 必读

1. `L9-r-code-templates.md` §10
2. `meta-analysis/scripts/plots/README.md`（CLI 签名权威）
3. SKILL.md §13.2（三步硬契约 + labels 机械同源纪律）

### 任务

> **G7 起产图 = 固定渲染器参数化直出 + 内置 QC 断言 exit≠0**（治实战病根：现场手写 500 行 matplotlib + 无 QC 门带伤交付）。渲染器**只画不算**（es/pooled/权重全从 CSV 读）；**任何人不再手构 Python 列表喂 ssci-plots**（ssci-plots 退居样式依赖 + 非四件套通用图出口，SKILL §13.4）。输入列契约 + 失败阻断门详见 `L9-r-code-templates.md` §10。

1. R 端导出 `L9_forest_data.csv` + `L9_funnel_data.csv`（含 pooled 侧车 + 异质性，列契约见 §10）
2. **失败阻断门**：`L9_forest_data.csv`/`L9_funnel_data.csv` 缺失或 0 行 → 阻断（不编图数据、不空跑）
3. **labels 机械同源**：`--labels` 文件从特征表 / ID 对照卡**机械生成并落盘**（禁手造，SKILL §13.2）
4. 固定命令渲染（签名权威 = `scripts/plots/README.md`；QC exit≠0 不落盘）：
   - `python3 <meta-analysis>/scripts/plots/forest.py --data L9_forest_data.csv --pooled L9_forest_pooled.csv --labels <labels.csv> --out L11_forest_plot [--pi lo,hi] [--subgroup-col C] [--ilab n_int,n_ctrl] [--width single|double]`
   - `python3 <meta-analysis>/scripts/plots/funnel.py --data L9_funnel_data.csv --pooled L9_funnel_pooled.csv --out L11_funnel_plot [--width]`
5. 输出 `L11_forest_plot.png/.pdf` / `L11_funnel_plot.png/.pdf`（渲染器双出）+ Markdown caption（按 APA 7：Figure 1. Forest plot of ...）

### 自检

- [ ] `L9_forest_data.csv` 完整（study, es, ci_lo, ci_hi, weight + pooled 侧车）？
- [ ] `L9_funnel_data.csv` 含 study/es/sei + pooled 标量？
- [ ] 图数据缺失/0 行时已阻断（未空跑、未编数据）？
- [ ] labels 从特征表 / ID 对照卡机械生成并落盘（未手造）？
- [ ] 渲染器退出码 0（QC 全绿）？exit≠0 已阻断并报告（未静默 `--warn-only` 降级、**未现场写渲染代码顶替**）？
- [ ] 抽行核"显示名↔study_id↔数值"三方一致（第三类检查）？
- [ ] APA 7 caption 格式正确（含异质性 I²/τ² Note）？
