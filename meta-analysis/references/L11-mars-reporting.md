---
ref_id: L11-mars-reporting
phase: L11
upstream_section: SKILL.md §4.4 L11 报告
downstream_returns: SKILL.md §4.5 L12 自评
loaded_when: 当主 Agent 在 L11 写作前需要确定报告标准（APA MARS Table 9 + PRISMA 2020 + JARS-Quant 12 处差异）时；二次验证决策档案 11 与 01 心理学判定一致
upstream_dependencies:
  - decisions/01_type_decision.md（**关键 — 心理学判定决定 JARS-Quant 加载**）
  - decisions/02_research_question.md
  - decisions/03_mode_decision.md
  - decisions/09_synthesis_decision.md
  - decisions/10_grade_decision.md
  - decisions/11_reporting_standard.md
  - SSOT-REPORTING-STANDARDS.md §1.3.1 + §3
focus: APA MARS Table 9 完整 13 章节 + JARS-Quant 12 处差异 + 学习模式简化点披露 + 心理学判定 → JARS-Quant 加载因果链
---

# L11 — APA MARS Reporting Standards

## 我是哪一步

L11 在 L9 综合 + L10 GRADE 之后执行。本文件是写作 SubAgent 的报告标准核对入口。

## 读完回到哪

读完后主 Agent 派发 Write-Agent A/B（2-2-1）+ Evaluate-Agent 1/2 + Final-Agent + Review-Citation/Logic/Expression/Format SubAgents + MARS-Compliance-Agent；产出 `L11_final.md` + forest/funnel plots（ma-plots 固定渲染器，SKILL §13.2）。然后回到 SKILL.md §4.5 L12 AMSTAR 2 自评。

**关键二次验证**（应用 C1 §3.3.4）：派发 L11 SubAgent 前主 Agent 必须验证 decisions/01_type_decision.md 心理学判定与 decisions/11_reporting_standard.md 加载的 JARS-Quant 一致。心理学场景必须叠加 JARS-Quant Table 9 + 12 处差异在 PRISMA 2020 上。

> 详细方法论见 SSOT-REPORTING-STANDARDS §1.3.1（APA JARS-Quant Table 9 = MARS）+ §3（JARS vs PRISMA 12 处差异）。本文件给操作级 13 章节 + 12 处差异核对清单。

## 目录

1. [APA MARS Table 9 完整 13 章节](#1-apa-mars-table-9-完整-13-章节)
2. [JARS-Quant vs PRISMA 12 处差异（必查）](#2-jars-quant-vs-prisma-12-处差异必查)
3. [PRISMA 2020 27 条覆盖](#3-prisma-2020-27-条覆盖)
4. [APA 7 写作要求](#4-apa-7-写作要求)
5. [中文场景：GB/T 7714 + 中文期刊](#5-中文场景gbt-7714--中文期刊)
6. [Forest plot / Funnel plot 报告](#6-forest-plot--funnel-plot-报告)
7. [SubAgent 操作清单](#7-subagent-操作清单)
8. [监督模式终稿签核流（SP6 解读 + SP7 引用终审）](#8-监督模式终稿签核流sp6-解读--sp7-引用终审)

---

## 1. APA MARS Table 9 完整 13 章节

来源：Appelbaum et al 2018 *American Psychologist* 73(1):3-25 + Cooper 2018 *Reporting Quantitative Research in Psychology* 2e。

### 1.1 TITLE AND TITLE PAGE

- **Title**：必须明示研究问题 + 综述类型（叙述综述 / 元分析）
- **Author Note**：资助来源、利益冲突、注册号、通讯作者

### 1.2 ABSTRACT

- Objectives
- Study selection criteria
- Methods
- Conclusions
- 必含 effect size + 95% CI + preregistration 状态

### 1.3 INTRODUCTION

#### Problem
- 历史背景
- 理论政策实践议题
- 人群和情境
- 设计选择理由
- 结果与调节变量编码理由
- **心理测量学特征**（信度系数 α/ω、收敛/区分效度、信度估计样本特征）—— **JARS 加严**

#### Objectives
- **假设要明示哪些是预先设定的**（primary / secondary / exploratory）—— **JARS 独有**

### 1.4 METHOD

#### Inclusion and Exclusion Criteria

#### Information Sources
- PsycINFO + ClinicalTrials.gov + 期刊手检 + 引文追踪 + 联系作者

#### Study Selection

#### Data Collection

#### Methods for Assessing Risk to Internal Validity

#### Summary Measures（效应量度量与公式）

#### Methods of Synthesis（核心 —— JARS 加严最多处）：
- 合并方法 + 异质性模型（fixed-effect / random-effects / RVE）
- 加权方法
- 不精确性估计（CI / CrI）
- **转换/校正**（小样本、不等组、聚类、缺失数据、**测量误差伪迹**、构念关系）—— **JARS 独有**
- **附加分析**（亚组分析、元回归）—— **预先设定 vs 事后**区分 —— **JARS 加严**
- **贝叶斯先验分布与拟合度**（如适用）—— **JARS 独有**
- **软件名称版本** + **统计代码位置** —— **JARS 加严**

#### Publication Bias and Selective Reporting

### 1.5 RESULTS

- 选研流程图（PRISMA 2020 流程图，详见 SSOT-PRISMA-FLOW-DIAGRAM.md）
- Study Characteristics
- **Results of Individual Studies**（forest plot **强烈推荐**） —— **JARS 加严**
- Synthesis of Results
- Assessment of Internal Validity of Individual Studies
- Publication and Reporting Bias（funnel plot、trim-and-fill 仅敏感性、selective reporting）
- **Adverse and Harmful Effects**（独立小节） —— **JARS 加严**

### 1.6 DISCUSSION

- Generalizability
- Implications（研究、理论、政策、实践）

---

## 2. JARS-Quant vs PRISMA 12 处差异（必查）

来源：SSOT-REPORTING-STANDARDS §3.1。每条必须在心理学元分析报告中显式核对。

| # | 维度 | JARS 要求 | 必查 |
|---|---|---|---|
| 1 | **假设分组** | primary / secondary / exploratory 三组（预先设定） | ✓ |
| 2 | **心理测量学特征** | 报告 outcome measures 的信度系数 + 效度 | ✓ |
| 3 | **构念效度** | 讨论"构念-层关系的调整"+ ES 是否反映目标构念 | ✓ |
| 4 | **测量误差伪迹校正** | Hunter-Schmidt 心理测量元分析（如适用） | ✓ |
| 5 | **理论框架** | Introduction 必含理论政策实践议题 | ✓ |
| 6 | **元回归与调节变量** | 区分 moderators（理论预设） vs post hoc subgroups | ✓ |
| 7 | **效应量 + CI 强制** | 每个研究 + 合并 = ES + 95% CI（绝对强制） | ✓ |
| 8 | **小样本校正与转换** | Hedges 校正 + 描述所有 transformations | ✓ |
| 9 | **贝叶斯方法** | 先验分布 + 模型拟合度（如适用） | 条件 |
| 10 | **统计代码** | 代码 + 显式存放位置（supplement） | ✓ |
| 11 | **不利与有害效应** | 独立"Adverse and Harmful Effects"小节 | ✓ |
| 12 | **APA 写作规范** | 第三人称、bias-free language（APA 7 Ch.5）、统计符号斜体（M, SD, t, F, p, d, g）、APA 引用（APA 7 Ch.6）；JARS-REC（2024）种族民族文化披露作为附加项 | ✓ |

---

## 3. PRISMA 2020 27 条覆盖

来源：Page et al 2021 *BMJ* 372:n71 + SSOT-REPORTING-STANDARDS §1.1.1。

### 3.1 27 条速查（必查）

| Item | 章节 | 说明 |
|---|---|---|
| 1 | Title | 综述类型在 title |
| 2 | Abstract | 结构化摘要 |
| 3 | Rationale | 已有证据 + 必要性 |
| 4 | Objectives | PICO 明示 |
| 5 | Eligibility criteria | 纳入排除 |
| 6 | Information sources | 数据库 + 注册库 + 灰色 |
| 7 | Search strategy | 完整检索式（≥1 库示例） |
| 8 | Selection process | 双盲筛选 + 一致性 |
| 9 | Data collection process | 双人提取 + 仲裁 |
| 10a | Data items - outcomes | outcome 列表 |
| 10b | Data items - other variables | 其他变量 |
| 11 | Study risk of bias assessment | RoB 工具 + 评估流程 |
| 12 | Effect measures | 效应量类型 |
| 13a | Synthesis methods - eligibility | 综合纳入条件 |
| 13b | Synthesis methods - data preparation | 数据准备 |
| 13c | Synthesis methods - tabulating/visualizing | 表格 / 可视化 |
| 13d | Synthesis methods - statistical | FE/RE + heterogeneity + ... |
| 13e | Synthesis methods - exploring heterogeneity | subgroup / meta-regression |
| 13f | Synthesis methods - sensitivity | 敏感性 |
| 14 | Reporting bias assessment | funnel + Egger + ... |
| 15 | Certainty assessment | GRADE |
| 16a | Results - study selection | 流程图 |
| 16b | Results - excluded studies | 排除原因 |
| 17 | Study characteristics | 表格 |
| 18 | Risk of bias in studies | RoB summary |
| 19 | Results of individual studies | forest plot 推荐 |
| 20a | Results of syntheses - characteristics | 子组特征 |
| 20b | Results of syntheses - statistical | ES + CI + I² |
| 20c | Results of syntheses - heterogeneity | I² + τ² + PI |
| 20d | Results of syntheses - sensitivity | leave-one-out + 等 |
| 21 | Reporting biases | funnel + Egger 结果 |
| 22 | Certainty of evidence | GRADE 表 |
| 23a | Discussion - general interpretation | 总体解读 |
| 23b | Discussion - limitations of evidence | 证据局限 |
| 23c | Discussion - limitations of review | 综述局限 |
| 23d | Discussion - implications | 含义 |
| 24a | Other - registration | 注册 |
| 24b | Other - protocol | 协议 |
| 24c | Other - amendments | 修订 |
| 25 | Other - support | 资助 |
| 26 | Other - conflicts | 利益冲突 |
| 27 | Other - data availability | 数据 + 代码可获得性 |

### 3.2 子类型扩展

| 子类型 | 扩展 |
|---|---|
| 网络元分析 | PRISMA-NMA（Hutton et al 2015） |
| 个体患者数据 | PRISMA-IPD |
| 诊断准确性 | PRISMA-DTA |
| 测量工具 | PRISMA-COSMIN |
| 观察性 | MOOSE |
| 检索可复现性 | PRISMA-S（16 项，详见 SSOT-PRISMA-S-TEMPLATE.md） |

---

## 4. APA 7 写作要求

(APA 7 Manual + JARS-Quant 体例)

### 4.1 数字与统计符号

- 数字 < 10：拼写（"three studies"）
- 数字 ≥ 10：阿拉伯数字（"23 studies"）
- 统计量斜体：*N*, *n*, *p*, *d*, *r*, *t*, *F*, *M*, *SD*, *β*
- 统计量大写斜体：*N* 总样本，*n* 子组样本

### 4.2 效应量报告

- 每个 ES 配 95% CI（绝对强制）
- 报告精度：2-3 位小数（d/r 类）；OR/RR/HR 至少 2 位小数 + log scale CI

示例（正确）：
```
随机效应模型合并 g = 0.45, 95% CI [0.30, 0.60], k = 23, I² = 67%
95% prediction interval [-0.27, 1.17]
```

示例（错误）：
```
合并效应中等（d = 0.45）  # 缺 CI + 形容词错（d=0.45 是中等以下）
```

### 4.3 限定语

(SSOT-AI-FAILURE-DEFENSES §3.5.1 + §2.5.3)

| k 研究数 | 限定语 |
|---|---|
| k = 1 | "single study suggests" |
| k = 2-4 | "limited evidence" |
| k = 5-9 | "emerging evidence" |
| k = 10-19 | "moderate evidence" / "evidence indicates" |
| k = 20+ | "consistent evidence" / "robust evidence"（需配低异质性） |

### 4.4 引用格式

- 引文：(Egger et al., 1997)
- 直接引用 + 页码：(Cochrane v6.5 Ch.10 §10.10.4)
- DOI：必备

---

## 5. 中文场景：GB/T 7714 + 中文期刊

详见 SSOT-CHINESE-CONTEXT.md。

### 5.1 GB/T 7714-2015 引用格式

期刊文献：
```
[1] Egger M, Smith G D, Schneider M, et al. Bias in meta-analysis detected by a simple, graphical test [J]. BMJ, 1997, 315(7109): 629-634.
```

专著：
```
[1] Borenstein M, Hedges L V, Higgins J P T, et al. Introduction to meta-analysis [M]. 2nd ed. Hoboken, NJ: Wiley, 2021.
```

### 5.2 中文期刊综述要求

- 《心理学报》《心理科学进展》：要求 APA MARS 内容 + 中文体例 + GB/T 7714 + Open Science 政策（预注册声明、数据共享）
- 国家自然科学基金（NSFC）报告：附 R/Stata 代码 + 数据可获得性声明

### 5.3 中英术语对照

| 英文 | 中文 |
|---|---|
| Meta-analysis | 元分析 / Meta 分析 |
| Effect size | 效应量 |
| Random-effects model | 随机效应模型 |
| Heterogeneity | 异质性 |
| I² | I 方 |
| Forest plot | 森林图 |
| Funnel plot | 漏斗图 |
| Subgroup analysis | 亚组分析 / 子组分析 |
| Meta-regression | 元回归 / Meta 回归 |
| Publication bias | 发表偏倚 / 出版偏倚 |
| Reliability generalization | 信度概化 |
| Hunter-Schmidt | 亨特-施密特方法 |

---

## 6. Forest plot / Funnel plot 报告

### 6.1 Forest plot 必含

- 每研究 ES + 95% CI（点 + 横线）
- 每研究权重（visualized via point size）
- 合并 ES + 95% CI（菱形或方块）
- 95% PI（如适用）
- 异质性指标（I², τ², Q）注脚
- 子组分组（如适用）
- 颜色：CVD-safe（Tol/Okabe-Ito，详见 ssci-plots）

### 6.2 Funnel plot 必含

- ES（横轴，log scale for ratios）
- SE（纵轴，反转）
- 95% CI 三角形（"无偏无异质"下预期分布）
- Contour-enhanced：P=0.01 / 0.05 / 0.10 显著性轮廓
- Egger / Harbord / Peters test 结果（注脚）

### 6.3 产图接线（ma-plots 固定渲染器）

详见 `L9-r-code-templates.md` §10。

派发 Chart-Bridge：R 导出 `L9_forest_data.csv` + `L9_funnel_data.csv`（+ pooled 侧车）→ **固定渲染器固定命令**渲染（`scripts/plots/forest.py` / `funnel.py`，内置 QC exit≠0 不落盘；labels 机械同源禁手造；详见 SKILL.md §13.2 三步硬契约 + §13.4 四元组；无图数据则阻断，**不现场写渲染代码**）。

---

## 7. SubAgent 操作清单

### 7.1 MARS-Compliance-Agent 必读

- 本文件全部
- SSOT-REPORTING-STANDARDS §1.3.1 + §3
- SSOT-PRISMA-FLOW-DIAGRAM.md
- SSOT-PRISMA-S-TEMPLATE.md
- L9 全部输出（effect_sizes / model_selection / heterogeneity / ... / publication_bias）

### 7.2 输出契约

`mars_compliance.md` 含：
- APA MARS Table 9 13 章节核对（每章节 PASS / PARTIAL / MISSING）
- JARS-Quant vs PRISMA 12 处差异核对（每条 PASS / PARTIAL / MISSING）
- PRISMA 2020 27 条核对
- 子类型扩展核对（NMA / IPD / DTA / COSMIN / MOOSE，如适用）
- APA 7 写作要求核对（数字 / 统计符号 / 限定语 / 引用）
- 中文场景核对（GB/T 7714 / 中英术语，如适用）
- Forest / Funnel plot 必含项核对
- 修缮建议（针对每个 PARTIAL / MISSING）

### 7.3 自检

- [ ] APA MARS 13 章节全部覆盖？
- [ ] JARS 12 处差异（含心理学加严）全部对接？
- [ ] PRISMA 2020 27 条覆盖（不仅元分析专属）？
- [ ] 效应量 + 95% CI 绝对强制（无遗漏）？
- [ ] 假设分组（primary / secondary / exploratory）明示？
- [ ] 心理测量学特征（信度 / 效度）报告？
- [ ] Moderator vs subgroup 区分？
- [ ] 不利效应独立小节？
- [ ] 统计代码 + 存放位置明示？
- [ ] Forest / Funnel plot 必含项齐全？

---

## 8. 监督模式终稿签核流（SP6 解读 + SP7 引用终审）

> **只在监督模式（supervised mode）下生效**（严格 / 学习模式跳过本节）。监督模式定义见 SSOT-MODE-PROFILES §1.4；7 签核门权威操作契约见 `review-methodology-foundations/references/SUPERVISED-MODE-GATES.md`。本节只规定 L11 这一段的两个签核门——**SP6（结果解读：主张是否超出数据）** 与 **SP7（引用终审：防 AI 幻觉文献）**，它们是整个流程最后两个不可逆的人审拍板点。
>
> **本节是签核流接线，不改 §1-§6 的 MARS / PRISMA / APA / GB-T 报告内容。** §1-§6 规定"终稿写什么"；本节规定"终稿写完后、定稿前，人在哪两点拍板、程序怎么拦住没拍板的下一步"。

### 8.0 两条不可退让的不变量（贯穿 SP6/SP7）

1. **真门，不是提醒。** 签核 = 一个"已签核"标记落进 `decisions/` 产物的 `user_signoff.status`，下游派发前由 `signoff_preflight.py` 读它、缺签即 `exit≠0` 拒绝执行。SP6 缺签 → 拦 L11 写作；SP7 有未处理红项 → 拦终稿交付。**不是"prompt 提醒人审一下"。**
2. **数字与红黄绿由程序算，人不改、不软化。** SP6 的每个主张数字逐一来自 R / 数据文件（不另造、不软化）；SP7 的引用真伪由 `verify_http.py` 上数据库算（北极星#2 同构，非 LLM 判）。人审是"看清楚再拍板放行 / 打回"，不是"重新判一遍数字对不对"。

### 8.1 两件产物模型（每个签核点都有，职责分离）

- **审核卡（viewer）** = S6 渲染器（`render_card_html.mjs` + `cardBuilders/`）产的自包含 HTML 卡，**人打开它做判断**。落 `<run>/cards/SP6_claims_*.html`、`<run>/cards/SP7_refverify_*.html`。卡的 layer-③ 叙事（summary / 站点 narr / 右栏判断）由 AI 生成端**按 `scripts/CARD_NARRATIVE_VOICE.md` 现生成**（schema 见 S6_handoff §5.2），否则真跑卡会再次出现 AI 味。卡上红黄绿灯 / 数字只是把程序算的结果人话化呈现，不改判。
- **签核门产物（gate artifact）** = `decisions/` 下 markdown，frontmatter 带 `user_signoff` + 硬检查 JSON 指针，**preflight 读它**。

人流程闭环：渲染 HTML 卡 → 人看卡做判断 → 把裁决（signed / rejected + 一句话拍板）写进 gate markdown 的 `user_signoff` → 主 Agent 跑 preflight 读 markdown 决定放行 / 阻断。

---

### 8.2 SP6 — Claims-vs-Data 对照（结果解读：主张是否超出数据）

**触发时机**：L9.6 / 9.8 / 9.9 跑完、统计审核卡（SP5/SP6）出具后、**进 L11 写作之前**。

**做什么**：终稿（或终稿草稿）每个**定量主张 100% 入** `L11_claims_vs_data.md`，逐条把"主张说的"链到"数据算的"。生成端责任：每个主张抽出支撑它的具体数字 + 出处文件，人逐条核"主张 ↔ 数据"是否一致。

**`L11_claims_vs_data.md` 表结构（每个定量主张一行；对接 13c §4.1）**：

| 列 | 含义 |
|---|---|
| `claim_id` | 主张编号 |
| `claim_text` | 终稿原文主张句（摘录） |
| `location` | 终稿位置（节 / 段，如 Abstract / Results §3.2 / Discussion） |
| `data_value` | 支撑该主张的具体数字（如 `g=0.52 [0.38,0.66]`） |
| `data_source` | 数字来源文件 + 位置（如 `decisions/09.5_audit.md` flag JSON / `L9.5_heterogeneity.csv` / 森林图） |
| `match` | 主张 ↔ 数据：**✓ 一致 / ✗ 夸大或不符 / ? 措辞模糊** |
| `risk_flag` | 高危类型：**方向反 / 显著性夸大 / I² 解读错 / CI 漏报**（无则留空） |
| `human_decision` | 人填：维持 / 改措辞 / 删主张 |

**触发阈值（哪些主张必查 + 怎么排序）**：
- **全部定量主张 100% 入表**（效应量大小、方向、显著性、异质性、调节效应、发表偏差结论）。
- **高危主张排最前**：声称"**显著 / 强效应 / 无发表偏差**"的主张排在最上面——这些最易被审稿挑战，也最易把"未检出"写成"无"、把相关写成因果。`risk_flag` 非空的排在前。

> 典型必拦例：相关性数据 + 因果措辞（"共情**提升**识别准确率" → 应改"**关联**"）；Egger 不显著写成"**无**发表偏差"（应改"**未检出**"）；I²=78% 写成"领域多样"而漏报"合并值代表性有限"。

**SP6 门 = 三件产物一起构成（多产物门）**：`decisions/09.6_audit.md` + `decisions/09.9_audit.md` + `L11_claims_vs_data.md`。`09.6_audit.md` / `09.9_audit.md` 是 R 统计审核卡（结果解读 + 调节 + PB + 敏感性，SP5/SP6 统计审核卡，含 egger_mlma ④段数字），由 R 算红灯；`L11_claims_vs_data.md` 是主张对照。**三件都须 signed + 各自硬检查过，任一不过即拦整门。**

**preflight 门控（缺签拦 L11 写作）**：

```bash
PREFLIGHT=skills/review-methodology-foundations/scripts/signoff_preflight.py
# 派 L11 Write-Agent 前跑（在 run 目录、decisions/ 父目录执行）
python "$PREFLIGHT" --decisions-dir decisions/ --gate SP6 || { echo "SP6 未过，不派 L11"; exit 1; }
```

- **判定顺序（硬约束先于软评，不可调换）**：文件缺失(exit 3) → 硬检查(exit 2) → 签核(exit 1) → 放行(exit 0)。
- **硬检查（二元 fail，先于签核）**：每张 audit 卡（09.6 / 09.9）的可复现性硬检查——flag JSON 无 `RUN_*` / `DATA_*` 红灯、有 `sessionInfo`、`exit_code==0`（由 gate frontmatter 的 `audit_json:` 指针定位 `audit_parse.R` 的 flag JSON）。**命中即拦，不看签核状态**——即使人签了 signed，只要统计卡红灯 / 不可复现，照拦不误（防"人盲签放行带病结果"）。
- **软门（签核检查）**：三件产物任一 `user_signoff.status != signed`（pending / 缺失 / rejected）→ exit≠0，报错含"缺 SP6 签核 → 阻断 L11 写作"。`rejected` → 触发主张 / 统计重做，重做后新版产物 status 重置 `pending`。

**SP6 claims 卡叙事（layer-③，按 voice）**：右栏判断按 `CARD_NARRATIVE_VOICE.md`——prompt 一句大白话问"这些结论的写法，跟数据对得上、可以这么写进终稿吗？"；rationale 讲清"机器把每个数字跟主张对了一遍、哪几条对不上（如因果措辞、'无'vs'未检出'）、为什么这事得人来定（措辞分寸机器判不了）、接受 / 打回各通向哪"。**主张数字逐一来自 R / 数据文件 JSON，不另造、不软化**（防 RT-1：叙事 prose 与 R 算的档 / 数不一致）。

---

### 8.3 SP7 — 引用 HTTP 核验（引用终审：防 AI 幻觉文献）

**触发时机**：L11 终稿出、引用表定稿后、**终稿交付 / 定稿之前**（流程最后一道门）。

**做什么**：终稿**全部引用 100% 过 `verify_http.py`**（走 OpenAlex + CrossRef 公开 HTTP API，无需 key）→ 产 `L11_ref_verify_report.md`（人读）+ `L11_ref_verify_report.json`（机读，preflight 消费）。每条核验确认(1)论文存在(2)第一作者姓(3)期刊(4)年份匹配，并补回 DOI。落地 academic-reference-verification Rule（每条引用必须查权威库核验后才能交付）。

**`L11_ref_verify_report.md` 表结构（核验后人只看红黄项；对接 13c §4.2，由 `verify_http.py` 直接渲染）**：

| 列 | 含义 |
|---|---|
| `ref_id` | 参考文献编号 |
| `citation` | 文中引用题录（作者 / 年 / 题 / 刊） |
| `verify_status` | **绿 = 四项全匹配 / 黄 = 部分不符 / 红 = 查无此文（疑幻觉）/ unverified = 网络或解析失败（非查无）** |
| `db_matched` | 命中库：OpenAlex / CrossRef |
| `doi_found` | 核验补回的 DOI |
| `mismatch_detail` | 黄 / 红项：哪项不符（作者 / 刊 / 年 / 题 / DOI 指向） |
| `human_action` | 人填：修正 / 删除 / 保留 |

**触发阈值 + 人审范围**：
- **全部引用 100% 过 HTTP 核验**（Rule 要求的质量门）。
- 人**只审黄 + 红 + unverified 项**（绿项免审，但报告留全表可追溯）——这是平衡原则：能自动放行的（全绿）就放手，只把可疑的递到人面前。
- **红项 = 疑 AI 幻觉引用（或张冠李戴），必须人工逐条处理；不允许保留未确认引用进终稿**（academic-reference-verification Rule：单条幻觉引用即信誉摧毁级）。`unverified`（网络 / 解析失败）≠ 查无，须重跑核验，不可当通过。中文文献国际库未覆盖判黄（非幻觉），建议中文库另证。

**`verify_http.py` 调用命令**：

```bash
VERIFY=skills/academic-ref-check/scripts/verify_http.py
# 结构化输入（推荐）：refs JSON = [{ref_id, authors[], year, title, journal, doi}]
python "$VERIFY" --in L11_refs.json --out-dir decisions/ --topic "终稿引用"
# 或原始文本 / Markdown 引用列表自解析（条目数守恒，解析失败标 unverified 不丢条目）
python "$VERIFY" --in-text L11_references.md --out-dir decisions/ --topic "终稿引用"
# 默认产物：decisions/L11_ref_verify_report.md + decisions/L11_ref_verify_report.json
# 退出码（preflight 读）：有红→1 / 否则有 unverified→3 / 否则有黄→2 / 全绿→0
```

**SP7 门产物**：`L11_ref_verify_report.md`（本就是 markdown，直接持 `user_signoff` frontmatter + `verify_json:` 指针指向 `L11_ref_verify_report.json`，无需伴生 markdown）。

**preflight 门控（有未处理红 → 拦终稿交付 / 定稿）**：

```bash
PREFLIGHT=skills/review-methodology-foundations/scripts/signoff_preflight.py
# 终稿交付 / 定稿前跑
python "$PREFLIGHT" --decisions-dir decisions/ --gate SP7 || { echo "SP7 未过，不得定稿交付"; exit 1; }
```

- **硬检查（先于签核）**：preflight 读 `L11_ref_verify_report.md` frontmatter 的 `verify_json:` 指针 → 解析 `verify_http.py` 的 JSON 数组 → **只要存在 `status==RED` 的条目（疑幻觉引用）就 exit≠0 拦终稿**，不看签核状态。红项必须先在 `human_action` 处理（修正 / 删除并核实）→ 重跑 `verify_http.py` 至无红 → 再签。
- **软门（签核检查）**：`L11_ref_verify_report.md` 的 `user_signoff.status != signed` → exit≠0，报错含"缺 SP7 签核 → 阻断终稿交付"。
- 缺 `verify_json:` 指针 → preflight 报"硬检查必需，不假绿"并 exit≠0（绝不因拿不到核验 JSON 就放行）。

**SP7 引用卡叙事（layer-③，按 voice）**：`引用 HTTP 核验`（不上人脸）= "上数据库查这篇论文真不真实存在、作者刊物年份对不对（防 AI 编造文献）"；右栏判断 prompt 一句"这些引用都查过真假了吗，可以定稿交出去吗？"，rationale 讲清"程序把每条引用上 OpenAlex / CrossRef 查了一遍、几条查无（疑编造）/ 几条信息对不上、为什么红项不处理绝不能定稿（一条假文献就是信誉级事故）、接受 / 打回各通向哪"。

---

### 8.4 终稿签核流串接（L11 内 SP6 → SP7 顺序）

监督模式下 L11 这段的真门顺序（主 Agent 在自己的编排里跑 preflight，不让被派出的 SubAgent 自己跑——SubAgent 一旦派出就已越过门）：

1. L9 综合 + 统计审核卡（09.6 / 09.9）出 → 生成 `L11_claims_vs_data.md` → 人审三件产物 → 写 `user_signoff` →
2. **`signoff_preflight.py --gate SP6`** → exit 0 才派 L11 Write-Agent（§7 的 Write-Agent A/B + Evaluate + Final + MARS-Compliance 等，按 §1-§6 标准写作）→
3. 终稿 + 引用表出 → `verify_http.py` 跑全部引用 → 人审黄红 + 处理红项 → 重跑至无红 → 写 `user_signoff` →
4. **`signoff_preflight.py --gate SP7`** → exit 0 才允许定稿 / 交付。

> 平衡（北极星#6 防橡皮图章）：SP6 判断点恒定 1-3 个 / 卡（审核卡六段⑥结构性上限）；SP7 人只审黄 + 红 + unverified（全绿 verify_http 已自动放行），红项过多 → 信号是"上游引用来源质量差"，回查引用来源，不是甩长清单给人。详见 SUPERVISED-MODE-GATES §6。

---

### 8.5 `methods_claims` 侧车契约（G3 新立 · 注册↔Methods 对账的 Methods 侧 SSOT）

> **本小节 additive**（G3，2026-07-03，分支 `step3-productization`）。§8.2/§8.3/§8.4 现行内容不动。上级权威：`10_Step3产品化蓝图_v1.1.md §5-G3` + `G3_execution/G3_设计规格.md §4.2`（冻结契约）。这是 G3 新立的 L11 规范正文契约。

实战病根：注册的三水平主模型降级为两水平，一路到终稿都没对上账，甚至写出"no amendments"——因为**流程里没有"注册↔终稿对账"这道门**。对账门（SP6b）的 Methods 侧输入 = `methods_claims.yaml`，由 **L11 writer 产出的机读侧车**。

**同源纪律（公理 2 / 严禁软对账回流的唯一路，写死此纪律）**：`methods_claims.yaml` 必须由 **L11 writer 从 `decisions/` 结构源同源产出**（`09_synthesis_decision.md` + `02` + `L7/L8` + `L3` 等），**不是回读自己写的手稿散文**。手稿散文与本 YAML 是**同一结构源的两个渲染**（"源头结构化，多视图同源双渲染"）——对账 = `registration_commitments.yaml`（L3 源）vs `methods_claims.yaml`（decisions 源）的**机器逐字段 diff，全程无 LLM 读散文比对**。若 writer 回读手稿散文再产 YAML，就是"软对账换皮"——**明令禁止**。

**对齐纪律（load-bearing——不守则对账会假阳，写死）**：对账的逐字段 diff = **规范化文本相等**。故对**未变更**的字段（承诺被履行），`methods_claims` 必须**携带 `registration_commitments` 的规范值**——即 L11 writer 先从 `decisions/` 确认该承诺未变更，再**沿用注册端的规范文本**，使"未变更 = 逐字一致"成为契约而非偶然；否则"同义不同措辞"（如注册写 "change in differentiation index"、终稿改写成 "differentiation-index change"）会被保守浮现为**假阳偏离**、误触 SP6b HARDFAIL。**仅对确实变更的字段**写 as-done 新值（并配 `deviations_ledger` 条目 + Deviations 小节）。这条纪律不违"同源"：从 `decisions/` 确认未变更是**诚实锚**，沿用注册规范文本是**diff 稳健化机制**——两者叠加才让对账既忠实又不假阳。

**shape（key 与 §8.6 的 SCHEMA / commitments 对齐，供逐字段 diff；完整 shape 引设计规格 §4.2）**：

| 区 | 字段（key） | 含义 |
|---|---|---|
| 元信息 | `schema_version` · `source` | `source` 须写明"emit from decisions/…；NOT re-read from manuscript prose" |
| field-level（as-done） | `primary_synthesis_model` · `primary_outcome` · `moderator_hierarchy` · `eligibility` · `effect_metric` · `sensitivity_plan` · `pb_plan` · `rob_tool` | key 与 commitments 同名，供逐字段对齐 diff |
| 检索源执行/偏离 | `search_sources_executed`（实际执行库列表）· `search_sources_deviations`（相对注册源逐条声明：`source/status/reason/disclosed_in[]`） | ④ PsycINFO 偏离在此声明；`disclosed_in` 非空 = 已披露 → 对账"进偏离表但不 HARDFAIL" |
| 元方法学断言 | `registration_conformance_claim`（注册符合性断言，如手稿"no amendments…"原句）· `deviations_section_present`（终稿有无 Deviations 小节，bool）· `data_availability_tense`（`present`\|`future`）· `human_oversight_disclosure`（人审强度描述，须与 `_disclosure.md` 勾稽） | claims 扩围三类目的机读源（见 §8.7） |
| Abstract 逐句 | `abstract_assertions[]`（每条：`text` · `needs_limiter` · `limiter_present_in_abstract`） | Abstract 逐句断言扫描（见 §8.7） |

### 8.6 注册↔Methods 对账门（SP6b）接线

> **本小节 additive**（G3）。SP6b 是 G3 additive 扩展门，**独立 main-branch，不改 §8.2 SP6 / §8.3 SP7 语义**（对账在 SP6 之后、SP7 之前）。

**触发时机**：L11 终稿出后、**SP7 引用终审之前**（对账是终稿相对注册的最后一道结构核）。

**做什么**：跑 `registration_reconcile.py reconcile`（`registration_commitments.yaml` vs `methods_claims.yaml` 逐字段机器 diff）→ 产 **`Deviations_table.md`**（给人的"一张偏离表"：字段 | 注册承诺 | 终稿实际 | 是否已声明 | 承接位置）+ `registration_reconcile_verdict.json`（含 `deviations[]` / `conformance_contradiction` / `uncovered_deviations[]`）。

**preflight 门控**：`signoff_preflight.py --gate SP6b`（**纯硬门**，对账是机器事实、无独立签核软门）。判定顺序恒 **缺文件(3) > 硬检查 ok:false(2) > PASS(0)**。任一 verdict `ok:false` 即 exit 2：

- **有偏离且无 Deviations 小节 / ledger 覆盖**（`uncovered_deviations` 非空）→ fail（回放①：三水平→两水平偏离无覆盖）。
- **注册符合性断言 vs 实际偏离自相矛盾**（`conformance_contradiction.contradiction==true`）→ fail（回放②：`registration_conformance_claim` 声称"no amendments"但 `primary_synthesis_model` 有偏离）。
- **披露勾稽 mismatch**（`disclosure-check` 的 `normalized_match==false`，可选 verdict）→ fail（见 §8.7 流程描述类目）。

**④ PsycINFO 的正确判定（诚实边界，别误判）**：注册 `search_sources` 含 PsycINFO、执行缺失 → `reconcile` 在 `search_sources` 子对账浮现该偏离；但 `methods_claims.search_sources_deviations` 已声明且 `disclosed_in` 非空（手稿 Methods/PRISMA-S/Limitations 三处已如实披露）→ 该条判 `disclosed:true, covered:true` → **进偏离表但不进 uncovered、不 HARDFAIL**。④ 证的是"schema 清单结构上含 `search_sources`、使这条偏离可被浮现/对账"，**不是**"抓一个未披露违规"。

**负→正合法出口**：偏离①加 `deviations_ledger` 条目 + `methods_claims.deviations_section_present:true` + `registration_conformance_claim` 改述 → SP6b PASS。门不是永久卡死，有合法出口——门拦的是"改了却说没改"，不是"改了"。

### 8.7 claims 扩围类目（元方法学断言三类目 + Abstract 逐句纳入）

> **本小节 additive**（G3）。扩围 `L11_claims_vs_data.md` 表（§8.2 现行 8 列表结构不动，**新增类目行 + Abstract 覆盖要求**）。分工：**claims 表侧 = 完备性登记**（这些断言都进表、可追溯）；**机器硬拦全在 SP6b**（§8.6），claims 侧不重造硬拦。

**（A）元方法学断言三类目——`L11_claims_vs_data.md` 表新增行**（超出 §8.2 的定量主张，纳入"关于研究过程本身的断言"）：

| 类目 | 典型断言句 | 机读源（methods_claims） | 机器硬拦位置 |
|---|---|---|---|
| **① 注册符合性** | "no amendments altering the eligibility / synthesis structure / primary hypothesis…" | `registration_conformance_claim` + `deviations_section_present` | SP6b `reconcile` 的 `conformance_contradiction`（断言 vs 实际偏离矛盾 → HARDFAIL） |
| **② 数据可得性时态** | "data **are** available" vs "**will be** made available"（已可得 vs 承诺将可得） | `data_availability_tense`（present\|future） | SP6b 核时态与实际托管状态一致性（承诺 present 却未实际公开 → flag） |
| **③ 流程描述（人审强度）** | "the human read the gate's evidence, exercised independent judgment"（过声）vs attestation 事实 | `human_oversight_disclosure`（须与 `_disclosure.md` 逐字勾稽） | SP6b `disclosure-check`：`_disclosure.md` 人审强度段 vs `methods_claims.human_oversight_disclosure` 规范化 diff，`normalized_match:false` → HARDFAIL |

> **③ 措辞纪律（attestation 语义，闭 G2 handoff S1）**：披露语义 = **attestation**（署名人 attests to having spot-checked），**非** "reviewed / 独立判断"。实战 `Supplement §2 行17` 的过声原句（"read the gate's evidence, exercised independent judgment"）与 G2 产 `_disclosure.md`（attestation 事实）逐字勾稽 mismatch → SP6b HARDFAIL。**披露文本的实际重写归 T1 U-05**（M1.5 dogfood 后从已填签字页重生成 `_disclosure.md` 再回填稿件）——G3 **只做机器勾稽强制接线**，不在 pre-dogfood 改稿件（否则焊死未验证版本）。

**（B）Abstract 逐句纳入要求**（对接 G1 §0.5.3 规则 4"L11 期加 Abstract 扫描"）：Abstract **每个断言句逐句入表** `abstract_assertions[]`，逐句做 `needs_limiter` 检查——需限定语（如 exploratory / k-limited）而 Abstract 未带 → flag。例：Abstract "no intervention type outperformed another"（`needs_limiter: "exploratory/k-limited"`，因干预类型是 exploratory 调节、k 有限）而 `limiter_present_in_abstract:false` → SP6b 的 `abstract_assertions` 检查计入 verdict `ok:false`。Abstract 是最易把探索性发现写成确证结论、最易被审稿挑战之处，故逐句纳入。

---

## 9. 反模式

| 反模式 | 错在哪 | 正解 |
|---|---|---|
| 仅覆盖 PRISMA 不覆盖 JARS 加严 | 心理学不合规 | 12 处差异全核对 |
| 假设不分组（混合 primary 和 exploratory） | JARS 独有要求未达 | 三组分明 |
| 没有心理测量学特征章节 | 信度/效度缺 | Introduction 加专节 |
| Moderator 与 subgroup 混用 | JARS 加严要求未达 | 显式区分（理论 vs 事后） |
| 效应量无 CI | APA 7 + JARS 双重违反 | 绝对强制 95% CI |
| 没有不利效应小节 | JARS 独立要求未达 | 加独立小节 |
| 统计代码无位置 | JARS 加严违反 | 明示 supplement / GitHub URL |
| 中文报告引用混用 APA + GB/T | 不一致 | 中文期刊用 GB/T 7714；英文期刊用 APA 7 |
