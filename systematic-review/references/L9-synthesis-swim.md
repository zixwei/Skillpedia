---
ref_id: L9-synthesis-swim
phase: L9 综合（Synthesis）
upstream_section: SKILL.md §4.2.8 L9 综合 — 切换 MA 阈值决策表
downstream_returns: 主 Agent 派发 synthesis-agent → L10 GRADE（如启用）+ L11 写作；如可元分析 → 切换 meta-analysis Skill
loaded_when: 当主 Agent 进入 L9 综合、需要决定切到 meta-analysis vs 留 SR L9 SWiM/Popay 时；当数据条件触发 SKILL.md §4.2.8 决策表（k ≥ 5 + I² < 75% / k < 5 / I² > 90% 等）时；当主 Agent 需要应用 SWiM 9 项 + Popay 4 元素的质性综合路径时
upstream_dependencies:
  - decisions/01_type_decision.md / 02_research_question.md / 03_mode_decision.md / 07_data_types.md / 08_rob_tool_decision.md（**全部 5 个必读，应用 references/decision-provenance.md §3 消费者-生产者映射**）
  - review-methodology-foundations/references/SSOT-SYNTHESIS-METHODS.md（完整综合方法库 + 决策树）
  - review-methodology-foundations/references/SSOT-EFFECT-SIZE-DECISION.md（如切到 meta-analysis）
focus: SR L9 阶段的**质性综合路径**（SWiM 9 项 + Popay 4 元素 + 主题综合 / 元民族志）+ 切换 meta-analysis 的决策阈值表（k ≥ 5 + I² < 75% / k ≥ 5 + I² ≥ 75% / k ≥ 5 + I² > 90% / k < 5）+ AI 失败防御（置信幻觉 / 效应夸大）+ 质性路径 PRISMA 6 项操作指引（§11）。**量化合成请切换 meta-analysis Skill。**
---

# L9: 综合（SWiM 9 项 + Popay narrative synthesis）

## 我是哪一步

L9 综合（在 L7 提取 + L8 RoB 完成之后）。本阶段是质性综合的核心；如可元分析，切换 meta-analysis Skill 处理 L9 量化合成。

## 读完回到哪

- **如可元分析**（k ≥ 5 + I² < 75% + τ² 估计有效）：主 Agent 输出"切换通知" → 调用 meta-analysis Skill 处理 L9 → 完成后回到 SKILL.md §4.2.9 L10 GRADE
- **如留 SR L9**：主 Agent 派发 synthesis-agent，完成后回到 SKILL.md §4.2.9 L10 GRADE（references/L10-grade.md）

参见 review-methodology-foundations/SSOT-SYNTHESIS-METHODS.md（完整综合方法库 + 决策树）。

本文件聚焦 systematic-review 在 L9 阶段的**质性综合路径**。**量化合成（元分析）请切换 meta-analysis Skill**。

---

## 1. 综合方法决策（先做这一步）

### 1.1 数据可得性诊断（Hard Constraints First）

参见 SSOT-SYNTHESIS-METHODS §1.1。在选择综合方法前，主 Agent 必须先做硬约束诊断：

| 诊断项 | 询问 | 影响决策 |
|---|---|---|
| 数据类型一致性 | 各研究的 outcome 是否同类（连续/二分/有序）？ | 不一致 → 不能元分析 → 走质性 |
| 测量工具一致性 | 各研究的 outcome 测量工具是否相同/可转换？ | 不能转换 → 难以元分析 |
| 数据完整性 | n、mean、SD（或 OR、95% CI）是否报告？ | 缺失大量 → 难以元分析 |
| 异质性 | I² < 75%？ | 高异质 → 应用质性补充 |
| 研究数 | k ≥ 5？ | k < 5 → 元分析统计推断弱，倾向质性 |

### 1.2 综合方法路由

基于诊断结果：

| 情境 | 综合方法 | Skill 切换 |
|---|---|---|
| 数据可元分析（量化合成）| 元分析（FE/RE/RVE/三层/MASEM）| **切换 meta-analysis Skill** |
| 数据不可元分析但有量化结果 | SWiM 9 项 + Combining P Values / Vote Counting by Direction | 留在 systematic-review L9 |
| 主要为质性研究 | 主题综合 / 元民族志 / Meta-aggregation | 留在 systematic-review L9（或考虑 QES Skill）|
| 混合方法 | 混合方法综合（segregated / integrated）| 留在 systematic-review L9 + 切换 meta-analysis（量化部分） |

### 1.3 切换 meta-analysis Skill 的过渡

如判定可元分析，主 Agent 应：
1. 在 systematic-review L9 阶段输出"切换通知"：含元分析的输入文件清单（提取数据、RoB 评估）
2. 切换到 meta-analysis Skill 处理 L9 量化合成
3. meta-analysis 完成后回到 systematic-review L10（GRADE）+ L11（写作）

不允许在 systematic-review 内部尝试元分析（违反 Skill 边界）。

---

## 2. SWiM 9 项报告标准（质性综合主路径）

参见 SSOT-SYNTHESIS-METHODS §5（完整 9 项原文）。SWiM（Synthesis Without Meta-analysis）由 Campbell et al. 2020 *BMJ* 提出，是**不能元分析时**的标准化报告框架。

### 2.1 SWiM 9 项一览

| # | 项 | 内容 |
|---|---|---|
| 1 | Grouping studies for synthesis | 研究分组的标准（如按 PICO 子组、设计、设置）|
| 2 | Standardised metric and transformation methods | 标准化指标（如 SMD）+ 转换方法 |
| 3 | Synthesis methods | 综合方法选择 + 理由 |
| 4 | Criteria for prioritising results | 优先级标准（主分析 vs 次分析）|
| 5 | Investigation of heterogeneity | 异质性探究 |
| 6 | Certainty of evidence | 证据等级（GRADE 路径）|
| 7 | Data presentation methods | 数据呈现（表格/可视化）|
| 8 | Reporting results of synthesis | 综合结果报告 |
| 9 | Limitations of synthesis | 综合局限性 |

每项都要在主稿 Methods + Results 节明示。

### 2.2 SWiM 与 PRISMA 2020 的对应

SWiM 9 项映射到 PRISMA 2020：
- SWiM 1-3 → PRISMA Item 13a-c（Synthesis methods）
- SWiM 4-5 → PRISMA Item 13d-e（Investigation of heterogeneity）
- SWiM 6 → PRISMA Item 14（Certainty assessment）
- SWiM 7 → PRISMA Item 16-22（Results presentation）
- SWiM 8-9 → PRISMA Item 23-26（Discussion）

---

## 3. 7 种叙述综合方法（Cochrane Ch.12）

参见 SSOT-SYNTHESIS-METHODS §6。Cochrane v6.5 Ch.12 列出 7 种叙述综合方法，**前 4 种推荐**，后 2 种**不可接受**。

| # | 方法 | 推荐度 | 适用 |
|---|---|---|---|
| 1 | Summarizing Effect Estimates | 推荐 | 可获得效应估计但不能合并 |
| 2 | Combining P Values（Fisher 方法） | 推荐 | 各研究 p 值可获得但效应量不可比 |
| 3 | Vote Counting Based on Direction of Effect | 推荐 | 仅方向已知，效应量不可信 |
| 4 | Structured Reporting of Effects | 推荐 | 一般情形下推荐 |
| 5 | Vote Counting Based on Statistical Significance | **不可接受** | — |
| 6 | Vote Counting Based on Subjective Rules | **不可接受** | — |
| 7 | Structured Narrative Synthesis（Popay 2006）| 推荐 | 综述层面叙述综合 |

### 3.1 systematic-review 的常用方法组合

systematic-review 在 L9 走质性路径时，推荐组合：
- **方法 4（Structured Reporting）+ 方法 7（Popay 2006）**：作为主要框架
- **方法 1（Summarizing Effect Estimates）**：当各研究效应估计可获得但合并不合理时
- **方法 3（Vote Counting by Direction）**：当效应量不可比时使用方向计票
- **避免方法 5/6**：不允许基于显著性或主观规则计票

---

## 4. Popay 2006 narrative synthesis 4 元素

参见 SSOT-SYNTHESIS-METHODS §6.7。Popay et al. 2006 ESRC 报告提出的结构化叙述综合 4 元素：

### 4.1 元素 1：Developing a theory of how the intervention works

- 综述早期就建立干预理论模型（causal mechanism）
- 帮助识别关键 moderator / mediator
- 在主稿 Introduction 或 Methods 早期呈现

### 4.2 元素 2：Developing a preliminary synthesis

- 先做初步综合（textual description）
- 工具：tabulation / groupings / clusters / transforming data into common rubric / vote counting by direction
- 输出：每个 outcome 的初步描述 + 模式识别

### 4.3 元素 3：Exploring relationships in the data

- 探索研究间关系：
  - 同类研究的一致性（idea webs / concept maps）
  - 不同设计 / 设置的研究的差异
  - 子组分析 / moderator 分析（如可行）
- 工具：moderator variable analysis / qualitative case descriptions / visual representations

### 4.4 元素 4：Assessing the robustness of the synthesis

- 评估综合的稳健性：
  - 方法学质量（RoB）对结论的影响
  - 异质性的来源
  - 报告偏倚
- 关联到 GRADE 评估（L10 输入）

---

## 5. 主题综合（Thomas-Harden 2008，质性证据综合）

适用：纳入研究主要为质性研究（访谈、焦点小组、案例研究）。

### 5.1 三阶段

| 阶段 | 操作 |
|---|---|
| 1. Line-by-line coding | 对原始资料逐句编码（每个 SubAgent 独立） |
| 2. Developing descriptive themes | 整合编码为描述性主题 |
| 3. Generating analytical themes | 生成分析性主题（高于原始资料的解释层）|

### 5.2 SubAgent 编排

```
派 2 个独立 thematic_coding_agent（双盲）
+ 1 个仲裁 SubAgent
↓
合并编码 → 描述性主题（synthesis_descriptive_themes_agent）
↓
分析性主题（synthesis_analytical_themes_agent）
```

### 5.3 报告标准

主题综合的报告对应 ENTREQ 21 项（参见 SSOT-REPORTING-STANDARDS §1.4.1）。

---

## 6. 元民族志（Noblit-Hare 1988）

适用：跨案例的质性整合，目标是构造新的解释（reciprocal translation）。

### 6.1 7 阶段

| 阶段 | 操作 |
|---|---|
| 1 | Getting started（综述类型识别）|
| 2 | Deciding what is relevant（纳入范围）|
| 3 | Reading the studies（沉浸式阅读）|
| 4 | Determining how the studies are related（关系确定）|
| 5 | Translating the studies into one another（互译）|
| 6 | Synthesizing translations（综合）|
| 7 | Expressing the synthesis（表述）|

### 6.2 报告标准

元民族志的报告对应 eMERGe（参见 SSOT-REPORTING-STANDARDS §1.4.3）。

---

## 7. SubAgent 编排（综合阶段）

### 7.1 综合 SubAgent 设计

主 Agent 在 L9 派发 1 个或多个 synthesis_agent：
- 输入：L7 提取数据 + L8 RoB 评估 + 综合方法选择
- 输出：综合结果（按选定方法）

如使用 Popay 4 元素，可派 4 个并行 SubAgent（每个元素一个）+ 1 个整合 SubAgent。

如使用主题综合，按 §5.2 编排。

### 7.2 综合 SubAgent 必读

- review-methodology-foundations/SSOT-SYNTHESIS-METHODS.md（按选定方法的对应章节）
- 本文件
- L7 提取数据 + L8 RoB 评估
- review-methodology-foundations/SSOT-AI-FAILURE-DEFENSES.md §3（防置信幻觉）

---

## 8. AI 失败防御（L9 阶段强化）

### 8.1 置信幻觉防御

综合 SubAgent prompt 必含：
- 数据稀疏（k < 5）时必须降低语气（"limited evidence suggests" / "preliminary support for"）
- 异质性高（I² > 75%）时必须显式披露不能简单合并
- 不允许基于单项研究做"strong evidence supports"等强语气结论
- 必须区分"统计上一致"vs"实质上有意义"

### 8.2 效应夸大防御

不允许：
- "r=0.3 = strong correlation"
- "d=0.4 = large effect"
- "p<0.05 = important finding"

详见 SSOT-AI-FAILURE-DEFENSES §2 标准化效应量解读决策表。

---

## 9. 严格 vs 学习模式差异

| 维度 | 严格模式 | 学习模式 |
|---|---|---|
| SWiM 9 项 | 全部覆盖 | 核心 5 项（1, 3, 5, 6, 8）|
| Popay 4 元素 | 全部完整 | 元素 1+2+3 简化版 |
| 主题综合（如适用）| 三阶段 + 双盲编码 | 简化两阶段 + 单 SubAgent |
| 不能做元分析的披露 | 完整说明（含未做元分析的判断标准）| 简化说明 |

---

## 10. 主稿 Results 节结构（L9 输出）

L9 综合结果在主稿 Results 节的呈现：

```
4. Results
4.1 Study selection（PRISMA 流程图）
4.2 Study characteristics（提取数据汇总表）
4.3 Risk of bias in included studies（RoB 综合表 + Traffic Light）
4.4 Results of individual studies（单研究效应量列表，如可获得）
4.5 Results of syntheses
    4.5.1 [Outcome 1] - [Synthesis method]
        - Description of findings
        - Heterogeneity exploration
        - Certainty of evidence (GRADE summary)
    4.5.2 [Outcome 2] - [Synthesis method]
        - ...
4.6 Reporting biases assessment（如可评估）
4.7 Certainty of evidence（GRADE 表，详 L10）
```

---

## 11. 质性路径下的 PRISMA 6 项操作指引

W3-2 PRISMA 合规审计发现 systematic-review 在不切到 meta-analysis 的纯质性路径下，PRISMA 2020 Items 12 / 13b / 13f / 14 / 20d / 21 缺独立操作指引（仅依赖路由到 meta-analysis 才能找到完整规则）。本节为质性路径补上 6 项落地说明。SWiM 主路径走 §2，本节是补充。

### 11.1 Item 12 — Effect measures（质性路径）

**质性路径下应做**：在 Methods.4.5 "Synthesis of Results" 段中显式声明本综述**不做合并效应量**（k 不足 / 异质性高 / 数据类型异质等硬约束理由 §1.1）；改为按 outcome 分组叙述 + SWiM Item 7 表格化呈现单研究效应（OR/RR/MD/SMD 取原研究报告值）。

**不做**：不计算合并 effect size；不报告 forest plot 的合并菱形（仅展示单研究 ES + CI）。

**报告**：每研究效应量类型（来自原文）、95% CI（来自原文）、方向（reduction / no effect / increase）。MID 阈值（minimal important difference）若已知则脚注引用，未知则在 Discussion 6.1 显式说明"无可参考 MID 阈值，临床意义需读者自行判断"。

详见 review-methodology-foundations/references/SSOT-EFFECT-SIZE-DECISION.md 章节 8（效应量大小解读）。

### 11.2 Item 13b — Preparing data（质性路径）

**质性路径下应做**：在 Methods.4.5 "Synthesis of Results" 段中详述**研究内统计量异常的处理规则**：
- 单研究内不一致（如全文表 vs 摘要 vs 补充材料的数字不同）→ 按"研究方法学权重最高的位置"取值并脚注说明
- 缺失 SE/SD → 按 SSOT-EFFECT-SIZE-DECISION 章节 3 的 7 种 SE 反算公式补全（即使本综述不合并，SE 用于 ranking / 描述精度）
- 单位转换（不同量表分数标准化、单位换算）→ 在表中显式列出"原始报告 → 综述使用值"对照列
- 不同测量工具同 outcome（如 BDI vs HAM-D）→ 不强行标准化，按工具分组叙述

**不做**：不做合并所需的 SMD 标准化（除非作为 SWiM Item 2 "standardised metric for visualisation"，此时仅用于可视化、不用于推断）。

**报告**：在 Methods.4.5.X 中记录每一步数据准备决策的理由 + 受影响研究列表。

### 11.3 Item 13f — Sensitivity analyses（质性路径）

**质性路径下应做**：即使不做合并，sensitivity 概念仍生效——按 SWiM Item 4 在 Protocol（L2）阶段**预设**质性 sensitivity 的维度，例如：
- 排除高 RoB 研究后，主要 outcome 的方向是否变化
- 排除单中心 / 单国家研究后，证据广度是否变化
- 按测量工具分层（BDI vs HAM-D）后，效应模式是否一致

**不做**：不做 leave-one-out（这是元分析专属——见 meta-analysis L9.5 §6）；不做 τ² 估计器对照。

**报告**：在 Methods.4.5 显式区分**预设 sensitivity（pre-specified, 写入 Protocol）**与**事后 sensitivity（post-hoc, exploratory）**——预设的可解释为稳健性证据，事后的仅作探索。Results.5.X 的 sensitivity 子节同步标注。

详见 review-methodology-foundations/references/SSOT-PSYCHOLOGY-SUPPLEMENTS.md §1（JARS 加严：预设 vs 事后）。

### 11.4 Item 14 — Reporting bias assessment（质性路径）

**质性路径下应做**：reporting bias 评估在质性路径仍是必报项（Cochrane v6.5 Ch.13 + AMSTAR 2 项 15）。质性可用工具：
- **ORBIT 矩阵（Outcome Reporting Bias In Trials）**——按"已知 outcome × 报告状态（✓ 完整 / X 选择性 / – 未测 / ? 未知）"列表评估每研究每 outcome 的可获得性（Kirkham et al 2018）
- **Trial registry 比对**——对每研究比对其 ClinicalTrials.gov / PROSPERO 注册的预设 outcome 与实际报告 outcome
- **PROSPERO / OSF 协议比对**——对系统综述自身的 Protocol L2 与最终报告比对

**不做**：质性路径不做 funnel plot + Egger（这些是元分析专属，需要 ES/SE 数据）。

**报告**：Methods.4.6 "Assessment of Reporting Bias"（质性版）+ Results.5.X 给出 ORBIT 矩阵 + Discussion 6.2 评估 reporting bias 对总结论的潜在影响。

### 11.5 Item 20d — Sensitivity results（质性路径）

**质性路径下应做**：在 Results.5 中开独立 5.5 子节"Sensitivity Analyses Results"，呈现：
- 每一项预设 sensitivity 维度的结果（表格化：维度 × 主分析方向 × sensitivity 后方向 × 是否一致）
- 主分析稳健性的文字评论（"排除高 RoB 研究后，对照组与干预组的方向一致；这增强了主要发现的稳健性"或反之）
- 可视化：当 sensitivity 维度 ≥ 3 时，用 SWiM Item 7 推荐的"effect direction plot"（按研究 × 维度 × 方向的网格，可用 ssci-plots 渲染——通用图出口，非四件套，SR SKILL §13.4）

**不做**：不画多个森林图（这是元分析专属——见 meta-analysis L9.5 §6 + L9.8）。

**报告**：每条 sensitivity 结果必须对接到 §11.3 中预设的 sensitivity 维度，不允许 Results 出现 Methods 未声明的 sensitivity。

### 11.6 Item 21 — Reporting biases results（质性路径）

**质性路径下应做**：在 Results.5 中开 5.6 子节"Reporting Bias Assessment Results"，呈现：
- ORBIT 矩阵完整版（每研究每 outcome 的可用性分类）
- Trial registry 比对结果（每研究的"预设 vs 报告"差异列表）
- Protocol vs Final 比对结果（本综述自身的偏离 + 理由）
- 不可获得结果的研究在结果表下方用脚注或单独"Unavailable Results"小列说明（不画森林图 + 不"在森林图下方显示缺失研究"，因为质性路径无森林图）

**不做**：不报 funnel asymmetry test 精确 P 值（无 SE 数据）；不做 Egger / Harbord / PET-PEESE。

**报告**：Discussion 6.2 "Limitations of Evidence" 必含"reporting bias 对总结论的影响估计"段落。

详见 review-methodology-foundations/references/SSOT-SYNTHESIS-METHODS.md §10（Cochrane v6.5 Ch.13 reporting bias 框架）+ SSOT-AMSTAR-2-CHECKLIST.md 项 15。

---

## 12. 自检（L9 落盘前）

主 Agent 进入 L10 前自检：

- [ ] 综合方法决策已基于硬约束诊断（§1.1）
- [ ] 如可元分析，已切换到 meta-analysis Skill（不在 systematic-review 内做元分析）
- [ ] 如不可元分析，SWiM 9 项已覆盖
- [ ] Popay 4 元素已应用（如适用）
- [ ] 不可接受方法（基于显著性 / 主观规则的 vote counting）未使用
- [ ] 异质性探究已记录
- [ ] 综合结果与 RoB 评估对接（关键 outcome 的 RoB 风险已在综合中提及）
- [ ] AI 失败防御（置信幻觉 / 效应夸大）已实施
- [ ] 主稿 Results 节结构（§10）已准备
- [ ] 质性路径 PRISMA 6 项（§11.1-§11.6）已覆盖（Items 12 / 13b / 13f / 14 / 20d / 21）
