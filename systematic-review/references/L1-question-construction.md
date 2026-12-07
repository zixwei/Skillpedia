---
ref_id: L1-question-construction
phase: L1 综述类型识别 + L2 PICO 严格构造
upstream_section: SKILL.md §4.2.1 L1 类型识别 + 4 项判定矩阵 / §4.2.2 L2 PICO 严格构造
downstream_returns: 主 Agent 派发 PICO Constructor SubAgent → L3 协议起草
loaded_when: 当主 Agent 完成阶段 0、需要做 L1 4 项判定矩阵（4/4 / 3/4 / 2/4 / 1/4）时；当主 Agent 派发 PICO 构造 SubAgent 前；当用户场景在两个综述类型间模糊（如 systematic vs scoping vs integrative）时
upstream_dependencies:
  - decisions/01_type_decision.md（待 L1 阶段写入）
  - review-methodology-foundations/references/SSOT-REVIEW-TYPES.md（顶层综述类型决策树）
  - review-methodology-foundations/references/SSOT-PICO-FRAMEWORKS.md（14 PICO 框架完整定义）
focus: SR 这一具体类型的判定（6 项核查 + 4 项判定矩阵）+ Cochrane 三层 PICO 操作化 + FINER 5 项过滤 + 同义词组扩展。判定结论写入 decisions/01_type_decision.md + decisions/02_research_question.md。
---

# L1+L2: 综述类型识别 + PICO 严格构造

## 我是哪一步

L1 综述类型识别（systematic-review 启动）+ L2 三层 PICO 严格构造。本文件覆盖前两阶段，因为 L1+L2 在工作流上紧密对接。

## 读完回到哪

主 Agent 读完后派发 type-identification-agent + pico-construction-agent（串行前置），随后进入 L3 协议起草（references/L2-protocol-registration.md）。

本文件聚焦 systematic-review 这一具体类型的判定与 PICO 操作化。综述类型决策树参见 review-methodology-foundations/SSOT-REVIEW-TYPES.md（顶层路由）；14 PICO 框架完整定义参见 review-methodology-foundations/SSOT-PICO-FRAMEWORKS.md。

---

## 1. L1：systematic-review 类型确认

### 1.1 systematic-review 的核心特征（Cochrane v6.5 Ch.1）

- 明确预设的研究问题（PICO 形式）
- 显式、可复现的检索方法
- 显式、可复现的纳入排除标准
- 系统的偏倚风险评估
- 系统的数据综合（量化或质性）
- 评估证据等级（GRADE）

只满足前两条不构成 systematic-review，那是 quick review 或 narrative review with explicit search。

### 1.2 类型确认 + 4 项判定矩阵（W5_FIX_PLAN E.P0.4）

#### 1.2.1 6 项核查（详细审视）

主 Agent 在启动 Skill 前与用户确认 6 项核查：

| # | 核查问题 | 判定 |
|---|---|---|
| 1 | 用户的研究问题可形式化为 PICO（Population/Intervention/Comparison/Outcome）？ | 是 → 通过；否 → 转 field-overview-review 或 theoretical-review |
| 2 | 用户接受 8,000+ 字综述长度（学习模式 6,000+）？ | 是 → 通过；否 → 转 field-overview-review |
| 3 | 用户接受双盲筛选 + RoB 评估的工作量？ | 是 → 通过；否 → 转 field-overview-review |
| 4 | 用户能够获得多数据库访问（≥ 2 库）？ | 是 → 通过；否 → 评估学习模式可行性 |
| 5 | 数据可得性可支撑结构化提取？（不仅是 Discussion 级别概览） | 是 → 通过；否 → 转 literature-set-review |
| 6 | 时间预算合理（严格 ≥ 数月；学习 ≥ 1 周）？ | 是 → 通过；否 → 评估学习模式可行性 |

#### 1.2.2 4 项判定矩阵（决策核心，替代"任一 No 即切换"硬条件）

按 SKILL.md §4.2.1 的 4 项判定要素 + 判定矩阵：

**4 项判定要素**：
1. 研究问题可形式化为 PICO
2. 用户接受双盲筛选 + RoB 评估 + GRADE 工作量
3. 数据可得性支撑结构化提取（不仅是讨论级别概览）
4. 用户接受 8,000+ 字综述长度（学习模式 6,000-8,000）

**判定矩阵**：

| 通过项数 | 决策 | 操作 |
|---|---|---|
| 4/4 | **严格模式** | 默认完整 12 阶段；AMSTAR 2 ≥ Moderate 目标；按 §2-§4 完整执行 |
| 3/4 | **严格模式 + 显式披露** | 完整 12 阶段，但在 Limitations 显式披露未满足项及其影响 |
| 2/4 | **学习模式 + 强烈披露** | 切到 SKILL.md §9.2 学习模式；所有简化点按 references/L3-mode-disclosures.md 披露；建议用户考虑切到 FO/LS |
| 1/4 | **切到 FO/LS** | 不在 systematic-review 内做。主 Agent 显式向用户说明原因并推荐替代 Skill |

**示例**：
- 通过 = {1, 2, 3}（项 4 失败：用户字数预算 4000）→ 3/4 → 严格模式 + Discussion 显式披露"字数限制下，部分综合段落简化"
- 通过 = {1, 3}（2/4：用户拒绝双盲 + 字数 5000）→ 学习模式 + 双盲降级披露 + 字数受限披露 + 询问是否切到 FO
- 通过 = {1}（1/4：用户拒绝双盲 + 拒绝结构化提取 + 字数 5000）→ **切到 FO 或 LS**（不在 SR 内做）

判定结论写入 `decisions/01_type_decision.md`（按 references/decision-provenance.md §2 模板）。

**为什么用矩阵而不是"任一 No 即切换"**：
- 用户研究问题在边缘情况（如 PICO 接近但不完美）下，硬切到 FO 损失 SR 独有的方法学严谨性
- 部分要求与 SR 边界相关而非阻断性（如字数预算可接受但偏紧）
- 矩阵化判定让 3/4 用户保留严格模式 + 显式 Limitations 披露，与 W0B7 PRES-002 写作四铁律一致

### 1.3 与其他综述类型的边界（关键区分）

| 与谁混淆 | 区分要点 |
|---|---|
| 范围综述（Scoping Review） | systematic 评估每篇 RoB；范围综述用 PRISMA-ScR，可不评 RoB（critical appraisal optional）|
| 整合综述（Integrative Review） | systematic 偏向严格 PICO；整合综述允许混合理论 + 实证 + 方法学，方法学更宽松（Whittemore 5 阶段）|
| 叙述综述（Narrative Review） | systematic 强制 RoB + GRADE；叙述无 RoB、无 GRADE，依赖作者判断 |
| 元分析（Meta-Analysis） | systematic 是元分析的前提；元分析在 systematic 基础上做量化合成（→ 切换 meta-analysis Skill）|
| 质性证据综合 | systematic 主要是 RCT/NRSI 证据；QES 用主题综合 / 元民族志，PICo/SPIDER 替代 PICO |
| 理论综述 | systematic 综合实证；理论综述综合论证、构念分析（→ theoretical-review）|

详见 review-methodology-foundations/SSOT-REVIEW-TYPES.md 决策树。

#### 1.3.1 "循证综述"含蓄场景的主 Agent 询问规则（W5.4 R2）

**触发条件**：用户输入仅含"循证综述" / "evidence-based review" / "课程作业的循证综述"等含蓄表达，**未显式提及** RoB / GRADE / PRISMA / Cochrane / AMSTAR 2 任一关键词。

**主 Agent 必做**：
1. **不要直接进入 12 阶段**——"循证综述" 在中文学术语境下可能指：
   - (a) 严格 PRISMA 2020 + RoB + GRADE 的 systematic review（应用本 Skill）
   - (b) 整合综述 / 叙述综述（"基于证据写综述"含义弱），应路由到 `field-overview-review`
   - (c) 课程作业级别的简化综述（无 PRISMA 流程图、无 RoB），应路由到 `field-overview-review` 学习模式或本 Skill 学习模式
2. **询问脚本**（主 Agent 直接对用户发问）：
   ```
   您说的"循证综述"是否需要严格 PRISMA 2020 + RoB（偏倚风险评估）+ GRADE（证据等级）流程？
   - 选项 A：是，需要 PRISMA + RoB + GRADE → 进入 systematic-review 严格模式
   - 选项 B：是，但是课程作业 / 字数受限 → 进入 systematic-review 学习模式（部分简化点 + 显式披露）
   - 选项 C：否，"循证"只是泛指基于文献证据 → 切到 field-overview-review（整合综述）
   - 默认（30 秒不答）= 选项 C，避免 12 阶段过度工程化
   ```
3. **用户回答后**：将选择写入 `decisions/01_type_decision.md` 触发条件字段，进入对应路径。

**说明**：W5.3-A 子维度 1 重审发现"课程作业的循证综述"题在精准率验证中是 60 题中唯一残留的 1 题误抓，本规则消除此误抓路径。

---

## 2. L2：Cochrane 三层 PICO（强制）

systematic-review 强制 Cochrane 三层 PICO 架构（Cochrane v6.5 Ch.2 §2.3）。这是 Cochrane 与其他综述方法学的关键差异，**主 Agent 必须显式构造三层并报告偏离**。

### 2.1 三层 PICO 定义

#### 第一层：Review PICO

整个综述层面的研究问题。回答"我们要回答什么问题"。

字段：
- **P** (Population)：目标人群（明确年龄、诊断、基线特征）
- **I** (Intervention)：目标干预（命名、剂量、频率、时长、提供者）
- **C** (Comparison)：比较对象（其他干预、安慰剂、常规处理、无干预）
- **O** (Outcome)：结局（主要 + 次要 + 安全性，含测量工具与时间点）

示例（CBT 治疗青少年抑郁）：
- P：12-18 岁、临床诊断 MDD（DSM-5）的青少年
- I：CBT 干预（个体或团体，≥ 8 次会谈）
- C：常规处理 / 等候组 / 其他心理治疗
- O：主要：抑郁症状缓解（CDI / BDI 评分变化）；次要：自杀意念、社会功能、复发率

#### 第二层：PICO for each synthesis（每个综合的 PICO）

如果综述有多个综合（Subgroup / 不同 Outcome），每个综合可能有自己更细致的 PICO。

示例：
- 综合 A（学校情境）：P 限定为学校转介青少年；I 限定为学校提供 CBT
- 综合 B（社区诊所）：P 限定为社区诊所就诊青少年；I 限定为社区 CBT
- 主要 Outcome：抑郁症状缓解（同上）
- 次要 Outcome：复发率（独立综合）

#### 第三层：PICO of the included studies（实际纳入研究的 PICO）

每篇纳入研究的实际 PICO（可能与 Review PICO 有偏离）。

示例：
- Study A：P = 12-15 岁（窄于 Review PICO）；I = 12 次会谈 CBT；C = 常规处理；O = CDI 评分（8 周）
- Study B：P = 14-18 岁；I = 8 次会谈团体 CBT；C = 等候组；O = BDI 评分（12 周）

### 2.2 三层间偏离的报告规则

主稿 Methods 节"Eligibility Criteria"必须包含：
- 三层 PICO 的完整字段列表
- 各层间的偏离（如 Synthesis PICO 限定了 Intervention 类型，或 Included Studies 的 P 与 Review PICO 不完全一致）
- 偏离的处理策略（敏感性分析 / 主分析仅取 Review PICO 严格匹配的研究）

### 2.3 同义词组扩展（L4 检索准备）

每个 PICO 字段必须扩展同义词组（参见 SSOT-PICO-FRAMEWORKS §6 同义词组扩展方法）：

| 字段 | 主词 | 同义词扩展（部分）|
|---|---|---|
| P | adolescent depression | "adolescent" OR "teen*" OR "youth"；"depress*" OR "MDD" OR "mood disorder*" |
| I | cognitive behavioral therapy | "CBT" OR "cognitive behavi*" OR "cognitive therapy" |
| C | usual care | "usual care" OR "treatment as usual" OR "TAU" OR "waitlist" |
| O | depression symptoms | "depression symptom*" OR "CDI" OR "BDI" OR "mood improvement" |

数据库主题词系统映射（详见 SSOT-SEARCH-STRATEGY）：
- MEDLINE：MeSH 主题词
- PsycINFO：APA Thesaurus（心理学场景优先）
- EMBASE：Emtree

---

## 3. FINER 准则核查（5 项过滤器）

参见 SSOT-PICO-FRAMEWORKS §5。systematic-review 的研究问题必须通过 FINER：

| 项 | 含义 | 自检 |
|---|---|---|
| **F**easible | 可行 | 文献量充足？数据库访问可得？时间预算合理？ |
| **I**nteresting | 有趣 | 对学界 / 临床 / 政策有意义？ |
| **N**ovel | 新颖 | 已有类似综述（PROSPERO 检索）？若有，本综述差异化在哪？ |
| **E**thical | 合乎伦理 | 综合的证据来源 / 数据使用 / 引用诚信？ |
| **R**elevant | 相关 | 切实回答用户 / 学界 / 临床的问题？ |

主 Agent 在 L2 阶段必须显式记录 FINER 5 项的核查结果。任一 No 必须在 Limitations 中显式说明。

---

## 4. 假设三分（systematic-review 推荐）

将研究问题进一步细化为：
- **主要假设（Primary Hypothesis）**：核心问题，主分析回答
- **次要假设（Secondary Hypothesis）**：补充问题，次分析回答
- **探索性假设（Exploratory Hypothesis）**：未预设的发现，事后分析

预注册时三类假设必须显式区分（PRISMA-P Item 8a）。事后将探索性结果写为主要假设属于 HARKing（Hypothesizing After Results are Known），违反 Open Science 规范。

---

## 5. SubAgent 任务模板对接

在 references/subagent-templates.md 中定义的 `pico-construction-agent` 完整 prompt 包含本文件 §2-§4 的核查逻辑。主 Agent 派发该 SubAgent 时，必须显式要求 SubAgent 加载本文件 + SSOT-PICO-FRAMEWORKS。

---

## 6. 自检（L1+L2 落盘前）

主 Agent 进入 L3 前自检：

- [ ] systematic-review 类型确认 6 项全部通过
- [ ] 三层 PICO 完整构造（Review / Synthesis / Included）
- [ ] 同义词组扩展覆盖主要数据库主题词系统
- [ ] FINER 5 项核查通过（不通过的项已显式记录在 Limitations）
- [ ] 假设三分（如有）已与用户确认
- [ ] 用户已确认本综述类型选择（systematic-review 而非其他）
