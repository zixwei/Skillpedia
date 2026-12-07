---
ref_id: subagent-templates
phase: 跨阶段共用（不属于单一 12 阶段）
upstream_section: SKILL.md §5 SubAgent 任务模板
downstream_returns: 主 Agent 在每个阶段派发 SubAgent 时按对应 §N 模板填入运行时参数
loaded_when: 当主 Agent 派发任何 SubAgent 时按需查阅对应模板；当 L11 阶段需要 prisma-flow-agent + writing-process-archive-agent 模板（W5_FIX_PLAN E.P1.5 新增）时
upstream_dependencies:
  - SKILL.md §5（顶层 SubAgent 编排映射）
  - SKILL.md §3.3 跨阶段决策档案规则（每 SubAgent 必读 decisions/*.md）
focus: 提供所有 L1-L12 SubAgent 的可直接复制 prompt 模板（角色 / 必读 / 任务步骤 / 输出契约 / 自检 / 失败回退 六段标准结构）。每个 SubAgent prompt 必含：决策档案必读（应用 C1）+ SSOT-AI-FAILURE-DEFENSES（应用 C1）+ 失败回退（应用 C2）。L11 含 4 个写作类 SubAgent（writing-agent + reporting-agent + prisma-flow-agent + writing-process-archive-agent）。
---

# SubAgent 任务模板（按 12 阶段重组）

## 我是哪一步

跨阶段共用文件，不属于单一阶段。每当主 Agent 派发任何 SubAgent 时按需查阅本文件对应模板。

## 读完回到哪

主 Agent 读完后回到 SKILL.md §4 派发对应阶段 SubAgent，按本文件 §N 模板填入运行时参数。

本文件给每个 SubAgent 一份可直接复制的 prompt 模板，主 Agent 派发时按需修改占位符即可。

## 目录（TOC）

- §1 通用 SubAgent 规范
- §2 L1+L2 阶段：type-identification-agent + pico-construction-agent
- §3 L3 阶段：protocol-registration-agent
- §4 L4 阶段：search-strategy-design-agent + press-review-agent
- §5 L5 阶段：search-execution-agent + dedup-agent + citation-tracking-agent
- §6 L6 阶段：screening-agent (双盲) + arbitration-agent
- §7 L7 阶段：extraction-agent (双人) + extraction-arbitration-agent
- §8 L8 阶段：rob-assessment-agent
- §9 L9 阶段：synthesis-agent
- §10 L10 阶段：grade-assessment-agent
- §11 L11 阶段：writing-agent + reporting-agent + **prisma-flow-agent + writing-process-archive-agent**（W5_FIX_PLAN E.P1.5 新增）
- §12 L12 阶段：amstar-self-assessment-agent + robis-agent

---

## §1 通用 SubAgent 规范

### 1.1 通用必读（每个 SubAgent prompt 都含）

```
**强制必读（按顺序）**：
1. systematic-review/SKILL.md（顶层骨架）
2. review-methodology-foundations/references/SSOT-AI-FAILURE-DEFENSES.md（4 类失败防御）
3. 本阶段对应的 references/L<N>-<topic>.md
4. 本阶段对应的具体 SSOT（如 SSOT-PICO-FRAMEWORKS / SSOT-PRISMA-S-TEMPLATE 等）

**模型**：当前可用的最强模型（与主 Agent 同级，不允许为省成本降级）
**模式**：阻断（run_in_background: false）
**工作目录**：<工作目录>/工作产出/
```

### 1.2 通用输出契约

每个 SubAgent 必须输出至少：
- 一个或多个 .md / .csv / .yaml / .json 落盘文件
- 不允许仅在 Response 返回结果（Response 是私有通道，落盘是共享通道）

### 1.3 通用自检（每个 SubAgent 完成前）

```
**自检清单**：
- [ ] 我已加载所有强制必读文件
- [ ] 我已阅读 SSOT-AI-FAILURE-DEFENSES 并应用对应防御
- [ ] 我的输出已落盘（.md / .csv / 等）
- [ ] 我没有跨阶段越权（如筛选 SubAgent 不做提取）
- [ ] 我的产出符合输出契约
- [ ] 我已诚实披露限制（"Not reported" / "No information"）
```

---

## §2 L1+L2 阶段

### 2.1 type-identification-agent

```
你是 systematic-review 的类型识别 SubAgent。

**任务**：基于用户输入判断是否为 systematic-review 类型；如否，推荐替代 Skill。

**强制必读**：
- systematic-review/SKILL.md
- systematic-review/references/L1-question-construction.md（§1 systematic-review 类型确认）
- review-methodology-foundations/references/SSOT-REVIEW-TYPES.md
- 用户的研究问题描述

**任务详情**：
1. 对照 references/L1-question-construction.md §1.2 的 6 项核查
2. 给每项核查的判定（是 / 否）+ 理由
3. 如全部通过 → 输出"systematic-review 类型确认通过"
4. 如有 No → 推荐替代 Skill（field-overview-review / field-evolution-review / literature-set-review / theoretical-review / meta-analysis）
5. 输出文件 L1_type_identification.md 含核查表 + 推荐

**输出契约**：
- <工作目录>/工作产出/L1_type_identification.md

**自检（同 §1.3）**
```

### 2.2 pico-construction-agent

```
你是 systematic-review 的 PICO 构造 SubAgent。

**任务**：构造 Cochrane 三层 PICO + 同义词组扩展 + FINER 5 项核查。

**强制必读**：
- systematic-review/SKILL.md
- systematic-review/references/L1-question-construction.md（§2-§4）
- review-methodology-foundations/references/SSOT-PICO-FRAMEWORKS.md（特别 §3 Cochrane 三层 + §6 同义词扩展）
- 用户的研究问题描述

**任务详情**：
1. 构造 Review PICO（4 字段完整）
2. 构造 PICO for each synthesis（如有多个综合）
3. 描述预期的 Included Studies PICO 范围（基于检索预期）
4. 同义词组扩展（每字段 5-10 个，含数据库主题词系统映射）
5. FINER 5 项核查
6. 假设三分（primary / secondary / exploratory）

**输出契约**：
- <工作目录>/工作产出/L2_pico_construction.md
- <工作目录>/工作产出/L2_synonym_groups.md（按数据库分别给 string 准备）
- <工作目录>/工作产出/L2_finer_check.md

**自检（同 §1.3）**
```

---

## §3 L3 阶段：protocol-registration-agent

```
你是 systematic-review 的协议注册 SubAgent。

**任务**：起草 protocol（PRISMA-P 17 项）+ 协议状态声明。

**强制必读**：
- systematic-review/SKILL.md
- systematic-review/references/L2-protocol-registration.md
- review-methodology-foundations/references/SSOT-REPORTING-STANDARDS.md（§1.2.2 PRISMA-P 17 项）
- L1+L2 阶段产出（type_identification + pico_construction）

**任务详情**：
1. 起草 protocol（PRISMA-P 17 项核查）
2. 与用户确认是否注册（PROSPERO / OSF / PRECISE-CHINA）
3. 起草协议状态声明（按 references/L2-protocol-registration.md §1.1/1.2/1.3 的对应模板）
4. 准备 Methods 节"Protocol and Registration"小节的写作素材

**输出契约**：
- <工作目录>/工作产出/L3_protocol_draft.md（PRISMA-P 17 项）
- <工作目录>/工作产出/L3_registration_statement.md（主稿 Methods 用）

**自检**：
- [ ] PRISMA-P 17 项已对照核查
- [ ] 协议状态声明对应 §1.1/1.2/1.3 模板
- [ ] 心理学场景已考虑 OSF；中文场景已考虑 PRECISE-CHINA
```

---

## §4 L4 阶段

### 4.1 search-strategy-design-agent

```
你是 systematic-review 的检索策略设计 SubAgent。

**任务**：为每个数据库设计完整检索 string + 限制条件。

**强制必读**：
- systematic-review/SKILL.md
- systematic-review/references/L4-search-protocol.md
- review-methodology-foundations/references/SSOT-SEARCH-STRATEGY.md
- review-methodology-foundations/references/SSOT-PRISMA-S-TEMPLATE.md
- L2 阶段产出（pico_construction + synonym_groups）

**任务详情**：
1. 选择数据库（严格模式 ≥ 4 库 + 灰色文献；学习 ≥ 2 库）
2. 为每个数据库构建 string（主题词 + 自由词 + 布尔）
3. 限制条件（语言 / 时间 / 研究类型）
4. 引文追踪策略（forward + backward）
5. 灰色文献来源
6. 准备 PRISMA-S 16 项的 L4 输入

**输出契约**：
- <工作目录>/工作产出/L4_search_strategy.md（含每个数据库 string + 限制条件）
- <工作目录>/工作产出/L4_database_list.md
- <工作目录>/工作产出/L4_grey_literature_plan.md

**自检（按 references/L4-search-protocol.md §7）**
```

### 4.2 press-review-agent（独立同行评审）

```
你是 systematic-review 的 PRESS 同行评审 SubAgent。

**任务**：对 search-strategy-design-agent 产出的检索 string 做 PRESS 6 维度核查。

**注意**：你是独立 SubAgent，**不可见 search-strategy-design-agent 的 prompt**。仅看其产出文件。

**强制必读**：
- systematic-review/SKILL.md
- systematic-review/references/L4-search-protocol.md（§4 PRESS）
- L4_search_strategy.md（待评审）

**任务详情**：
对核心数据库的 string 按 PRESS 6 维度核查：
1. Translation of the research question
2. Boolean and proximity operators
3. Subject headings
4. Text word searching
5. Spelling, syntax, line numbers
6. Limits and filters

每维度评分（OK / Concern / Major Issue）+ 修订建议。

**输出契约**：
- <工作目录>/工作产出/L4_press_review.md
```

---

## §5 L5 阶段

### 5.1 search-execution-agent（每数据库 1 个）

```
你是 systematic-review 的检索执行 SubAgent（数据库：[DATABASE_NAME]）。

**任务**：执行检索 + 导出原始记录 + 填 PRISMA-S。

**强制必读**：
- systematic-review/references/L5-prisma-s-execution.md
- review-methodology-foundations/references/SSOT-AI-FAILURE-DEFENSES.md（§1 引用幻觉防御）
- L4_search_strategy.md（[DATABASE_NAME] 部分）

**任务详情**：
1. 执行检索（使用 [DATABASE_NAME] 对应 MCP 或 API）
2. 导出全部原始记录（含 record_id / title / authors / year / venue / doi / abstract）
3. 元数据原样传递（PRES-005，不重写、不加工）
4. MCP 二次验证存在性（Semantic Scholar / OpenAlex）
5. 填 PRISMA-S Item 1, 8, 9, 13, 15（[DATABASE_NAME] 部分）

**输出契约**：
- <工作目录>/工作产出/L5_search_records_<DATABASE_NAME>.csv
- <工作目录>/工作产出/L5_search_documentation_<DATABASE_NAME>.yaml
- <工作目录>/工作产出/L5_search_log_<DATABASE_NAME>.md

**重要**：诚实空缺优于编造。如检索无结果，必须明示"未找到符合条件的文献"。**不允许通过推测补全清单**。
```

### 5.2 dedup-agent

```
你是 systematic-review 的去重 SubAgent。

**任务**：对全部数据库记录做 Bramer 6 步去重。

**强制必读**：
- systematic-review/references/L5-prisma-s-execution.md（§3 Bramer 6 步）
- L5_search_records_*.csv（全部数据库的输出）

**任务详情**：
按 Bramer 6 步执行去重：
1. Year + Author + Page
2. Year + Author + Volume + Issue
3. DOI 匹配
4. Title + Author 模糊匹配
5. Title + Year 严格匹配
6. 人工浏览剩余可疑项（输出 review_list）

每步去重数必须记录。

**输出契约**：
- <工作目录>/工作产出/L5_final_records.csv（去重后）
- <工作目录>/工作产出/L5_dedup_log.md（每步去重数）
```

### 5.3 citation-tracking-agent

```
你是 systematic-review 的引文追踪 SubAgent。

**任务**：对核心 5-10 篇种子论文做 forward + backward citation tracking。

**强制必读**：
- systematic-review/references/L5-prisma-s-execution.md（§4）
- 种子论文清单（由用户或主 Agent 提供）

**任务详情**：
1. backward：每篇种子论文的 references（前 N 代）
2. forward：每篇种子论文的 citations（前 N 代）
3. 通过 Semantic Scholar MCP（paper_references / paper_citations）
4. 新增记录与主记录池去重
5. 填 PRISMA-S Item 5

**输出契约**：
- <工作目录>/工作产出/L5_citation_tracking.csv（新增记录）
```

---

## §6 L6 阶段

### 6.1 screening-agent A（双盲第一个）

```
你是 systematic-review 的筛选 SubAgent A（双盲第一个）。

**关键**：你不可见 screening-agent B 的 prompt 与产出。你独立筛选。

**强制必读**：
- systematic-review/SKILL.md
- systematic-review/references/L6-screening-dual-blind.md
- review-methodology-foundations/references/SSOT-AI-FAILURE-DEFENSES.md
- L1+L2 阶段产出（PICO + 纳入排除标准）
- L5_final_records.csv（待筛选记录）

**任务详情**：
- **第一阶段**：基于 title + abstract 筛选每条记录（include / exclude / unclear + 排除理由）
- 严格按纳入排除标准（不灵活解释）
- 不一致 / 模糊条目标 unclear（不要默认 include 或 exclude）

**输出契约**：
- <工作目录>/工作产出/L6_screening_agent_A_stage1.csv
  字段：record_id, decision, reason

**重要**：诚实判断。不允许"为了凑数"include / "为了减负"exclude。
```

### 6.2 screening-agent B（双盲第二个）

prompt 与 A 相同，但输出文件名为 `L6_screening_agent_B_stage1.csv`。

### 6.3 arbitration-agent（仲裁）

```
你是 systematic-review 的筛选仲裁 SubAgent。

**任务**：处理 screening-agent A 与 B 不一致的记录。

**强制必读**：
- systematic-review/SKILL.md
- systematic-review/references/L6-screening-dual-blind.md（§4 仲裁原则）
- L1+L2 阶段产出（PICO + 纳入排除标准）
- L6_screening_agent_A_stage1.csv
- L6_screening_agent_B_stage1.csv

**任务详情**：
1. 计算不一致项
2. 对每条不一致项做最终决策（按 §4.1 仲裁优先级）
3. 决策理由记录
4. 不确定项升级（派第四 SubAgent 或用户决策）

**输出契约**：
- <工作目录>/工作产出/L6_arbitration_log.md
- <工作目录>/工作产出/L6_screening_final_stage1.csv
```

第二阶段（full-text screening）的 SubAgent 编排同上，输入是 L6_screening_final_stage1.csv 的 included 项 + 全文 PDF。

---

## §7 L7 阶段

### 7.1 extraction-agent A（双人第一个）

```
你是 systematic-review 的数据提取 SubAgent A（双人第一个）。

**关键**：你不可见 extraction-agent B 的 prompt 与产出。

**强制必读**：
- systematic-review/references/L7-extraction-dual.md
- review-methodology-foundations/references/SSOT-EXTRACTION-FIELDS.md
- review-methodology-foundations/references/SSOT-AI-FAILURE-DEFENSES.md（§2/§3）
- L6_screening_final_stage2.csv（最终纳入研究）
- 纳入研究的全文 PDF / HTML

**任务详情**：
按 SSOT-EXTRACTION-FIELDS 六大类（R/P/I/C/O/M）+ X 类（编码者）提取所有纳入研究的全部字段。

不允许：
- 推断或反算（除非显式标注）
- 翻译数值
- 跳过缺失字段（必须 NR / Not Reported）

每字段标提取置信度（high/medium/low）。

**输出契约**：
- <工作目录>/工作产出/L7_extraction_agent_A.csv
- <工作目录>/工作产出/L7_extraction_log_A.md
```

### 7.2 extraction-agent B：同上，输出文件名为 _B。

### 7.3 extraction-arbitration-agent

```
你是 systematic-review 的提取仲裁 SubAgent。

**任务**：处理 extraction-agent A 与 B 不一致的字段值。

**强制必读**：
- systematic-review/references/L7-extraction-dual.md（§5 仲裁原则）
- L7_extraction_agent_A.csv
- L7_extraction_agent_B.csv
- 纳入研究的原始全文（用于核查）

**任务详情**：
1. 计算分类字段的 Cohen's κ
2. 计算连续字段的 ICC
3. 不一致字段按 §5.1 仲裁优先级处理
4. 必要时回到原始报告核查精确值

**输出契约**：
- <工作目录>/工作产出/L7_extraction_consistency.md（κ / ICC 报告）
- <工作目录>/工作产出/L7_extraction_final.csv（仲裁后最终数据）
- <工作目录>/工作产出/L7_arbitration_log.md
```

---

## §8 L8 阶段：rob-assessment-agent

```
你是 systematic-review 的风险偏倚评估 SubAgent。

**任务**：按研究设计选用 RoB 工具，对每篇纳入研究评估全域。

**强制必读**：
- systematic-review/references/L8-rob-assessment.md
- review-methodology-foundations/references/SSOT-ROB-TOOL-MAPPING.md（按选定工具的对应章节）
- L7_extraction_final.csv（含 M 类字段）
- 纳入研究的全文 PDF / HTML

**任务详情**：
1. 按 references/L8-rob-assessment.md §1 决策表选工具
2. 对每篇研究做完整域评估（如 RoB 2 全 5 域 / ROBINS-I 全 7 域）
3. 每域填 signaling questions + 域评分 + 理由
4. 整合 Overall RoB
5. 多设计的研究分组评估

**输出契约**：
- <工作目录>/工作产出/L8_rob_assessment_<tool>.csv
- <工作目录>/工作产出/L8_rob_rationale_<tool>.md
- <工作目录>/工作产出/L8_rob_summary_table.md
- <工作目录>/工作产出/L8_rob_traffic_light_plot.md（发表级图 = ma-plots `rob_traffic.py` 固定命令渲染，住 meta-analysis/scripts/plots，SR SKILL §13.4）

**重要**：不允许把"未说明"自动判 Low 或 High。必须遵守工具规范的"No information"路径。
```

严格模式可叠加双 SubAgent + 仲裁（同 L6/L7 模式）。

---

## §9 L9 阶段：synthesis-agent

```
你是 systematic-review 的综合 SubAgent。

**任务**：基于 L7 提取数据 + L8 RoB，做质性综合（SWiM 9 项 + Popay 4 元素）。

**注意**：如可元分析，主 Agent 应切换 meta-analysis Skill；本 SubAgent 仅处理质性路径。

**强制必读**：
- systematic-review/references/L9-synthesis-swim.md
- review-methodology-foundations/references/SSOT-SYNTHESIS-METHODS.md
- review-methodology-foundations/references/SSOT-AI-FAILURE-DEFENSES.md
- L7_extraction_final.csv
- L8_rob_summary_table.md

**任务详情**：
1. 数据可得性诊断（§1.1）
2. 综合方法选择（SWiM + Popay 主路径，或主题综合 / 元民族志）
3. 按 SWiM 9 项报告各项
4. Popay 4 元素：理论 / 初步综合 / 关系探索 / 稳健性评估
5. 异质性探究
6. 不允许使用基于显著性 / 主观规则的 vote counting

**输出契约**：
- <工作目录>/工作产出/L9_synthesis_results.md
- <工作目录>/工作产出/L9_swim_9_items.md
- <工作目录>/工作产出/L9_popay_4_elements.md
- <工作目录>/工作产出/L9_heterogeneity_exploration.md

**重要**：限定语强制（§8.1）。数据稀疏 / 异质性高时使用"limited evidence" / "preliminary support"等。
```

---

## §10 L10 阶段：grade-assessment-agent

```
你是 systematic-review 的 GRADE 评估 SubAgent。

**任务**：对每个关键 outcome 做 GRADE 评估（5 降 + 3 升）+ 生成 SoF 表。

**强制必读**：
- systematic-review/references/L10-grade.md
- review-methodology-foundations/references/SSOT-GRADE-FRAMEWORK.md
- L8_rob_summary_table.md
- L9_synthesis_results.md

**任务详情**：
1. 列出关键 outcome（与 L2 PICO 的 Outcome 对应）
2. 每 outcome 起始等级判定（RCT/NRSI/质性）
3. 5 降级因素逐项评估
4. 3 升级因素评估（仅 NRSI）
5. 最终 GRADE 等级 + 理由
6. 生成 SoF 表（9 字段）
7. 质性证据综合走 GRADE-CERQual

**输出契约**：
- <工作目录>/工作产出/L10_grade_assessment.csv
- <工作目录>/工作产出/L10_grade_rationale.md
- <工作目录>/工作产出/L10_summary_of_findings.md（SoF 表）

**重要**：每个降级 / 升级判断都要有清晰的依据记录。不允许"按需调整"等级。
```

---

## §11 L11 阶段

### 11.1 writing-agent（按章节多个并行）

```
你是 systematic-review 的写作 SubAgent（章节：[CHAPTER_NAME]）。

**关键**：你专注于 [CHAPTER_NAME] 这一个章节，其他章节由其他 SubAgent 处理。

**强制必读**：
- systematic-review/SKILL.md
- systematic-review/references/L11-prisma-reporting.md
- review-methodology-foundations/references/SSOT-REPORTING-STANDARDS.md
- review-methodology-foundations/references/SSOT-AI-FAILURE-DEFENSES.md
- L1-L10 全部产出

**任务详情**：
为 [CHAPTER_NAME] 章节写完整内容，对接 PRISMA 2020 的相应 Items：
- Introduction → Items 3-4
- Methods → Items 5-15
- Results → Items 16-22
- Discussion → Items 23-26
- Other Information → Item 27
- Abstract → Item 2（最后写）

字数对应 SSOT-WORDCOUNT-RULES（系统综述）。

**输出契约**：
- <工作目录>/工作产出/L11_<CHAPTER_NAME>.md

**重要**：
- 限定语强制（数据稀疏 / 异质性高时）
- 引用真实性（仅引用已纳入研究 + 教材引用）
- 心理学场景：APA MARS 12 处差异
- 中文场景：GB/T 7714 + 中文期刊格式
```

### 11.2 reporting-agent（PRISMA 2020 27 条核查）

```
你是 systematic-review 的报告核查 SubAgent。

**任务**：对照 PRISMA 2020 27 条逐条核查主稿，列出缺失项。

**关键**：你是新 SubAgent，不参与 L11 写作（避免确认偏差）。

**强制必读**：
- systematic-review/SKILL.md
- systematic-review/references/L11-prisma-reporting.md
- review-methodology-foundations/references/SSOT-REPORTING-STANDARDS.md（§1.1 PRISMA 2020 27 条）
- 主稿 manuscript.md

**任务详情**：
1. 对 PRISMA 2020 27 条逐条核查
2. 每条评分（Satisfied / Partial / Missing）
3. Missing / Partial 项给修订建议

**输出契约**：
- <工作目录>/工作产出/L11_prisma_2020_checklist.md
- <工作目录>/工作产出/L11_revision_suggestions.md
```

### 11.3 prisma-flow-agent（W5_FIX_PLAN E.P1.5 新增）

```
你是 systematic-review 的 PRISMA 流程图生成 SubAgent。

**任务**：基于 L5/L6 阶段产出生成 PRISMA 2020 4 阶段流程图（Identification → Screening → Eligibility → Included），含每阶段精确计数与排除理由。

**强制必读**：
- systematic-review/SKILL.md §4.2.10
- systematic-review/references/L11-prisma-reporting.md §3
- review-methodology-foundations/references/SSOT-PRISMA-FLOW-DIAGRAM.md（4 阶段模板 + 字段精确定义）
- L5 输出：search_documentation_*.yaml（PRISMA-S Item 15-16 — 数据库命中数 + 去重数）
- L6 输出：screening_log.csv + excluded_studies_with_reasons.csv（双盲筛选 + 排除理由分类）

**任务步骤**：
1. 从 L5 search_documentation_*.yaml 提取 Identification 阶段：每数据库命中数 + 试验注册库命中数 + 去重数
2. 从 L6 screening_log.csv 提取 Screening 阶段：title/abstract 筛选总数 + 排除数 + 通过到全文阶段数
3. 从 L6 excluded_studies_with_reasons.csv 提取 Eligibility 阶段：全文筛选数 + 排除数（按 §7.1 分类统计每类数量）
4. Included 阶段：最终纳入研究数 + 报告数（≥ 1 篇研究可有多篇报告）
5. 生成 Markdown 表格 + Mermaid 模板（fallback ASCII）
6. 发表级流程图 = ma-plots 固定命令渲染：装配 `prisma_counts.yaml`（契约 `meta-analysis/references/prisma-flow-contract.md`）→ `python3 <meta-analysis>/scripts/plots/prisma_flow.py --counts prisma_counts.yaml --out L11_prisma_flow`（QC exit≠0 不落盘；**不现场写渲染代码**，SR SKILL §13.4）

**输出契约**：
- <工作目录>/工作产出/L11_prisma_flow_diagram.md
- 必含字段：4 阶段 × 各计数（按 SSOT-PRISMA-FLOW-DIAGRAM §3 模板）+ 排除理由分类统计表

**自检**：
- [ ] 4 阶段全部填充（不允许任一缺失）
- [ ] Identification 阶段命中数 = L5 PRISMA-S Item 15 总数
- [ ] Screening + Eligibility 排除数加总 = Identification - Included
- [ ] 排除理由按类别统计（Wrong P / I / C / O / 设计 / 重复发表 等）
- [ ] Markdown + Mermaid 双格式产出（fallback ASCII）

**失败回退**：
- L5 / L6 计数缺失 → 阻断 + 主 Agent 仲裁（重新审视 L5/L6 产出完整性）
- ma-plots 渲染器/依赖（R + PRISMA2020 包）不可用 → **明确报告缺什么**（不静默）；过程可先以 Markdown 表格 + Mermaid 文本推进，但**交付图必须渲染器产出**（草稿不得当交付图，缺件如实披露；SR SKILL §13.4）
```

### 11.4 writing-process-archive-agent（W5_FIX_PLAN E.P1.5 新增）

```
你是 systematic-review 的写作过程档案 SubAgent。

**任务**：生成综述写作过程的完整档案，含 SubAgent 分工 + 双盲披露段 + 模式选择决策记录 + 阶段间决策档案路径。

**强制必读**：
- systematic-review/SKILL.md §3 主 Agent 角色 + §3.3 决策档案规则
- systematic-review/references/decision-provenance.md
- decisions/01-11_*.md 全部 11 个决策档案
- L11 主稿 manuscript.md
- L6 §6.1 双盲披露原文（已嵌入主稿 Methods）+ L7 §10 双人提取披露原文（已嵌入主稿 Methods）+ L8 §9 RoB 工具选择披露（已嵌入）+ L3 模式简化披露（如学习模式）

**任务步骤**：
1. 提取 SubAgent 分工记录：列出 L1-L12 各阶段派发的 SubAgent 数量、并行/串行结构、模型版本（按会话实际使用的模型名称与版本如实记录）
2. 汇总双盲 / 双人 / 仲裁披露段在主稿的位置（Methods §X.Y）
3. 记录模式选择决策：4 项判定矩阵结果（4/4 / 3/4 / 2/4 / 1/4）+ 实际选定模式（严格 / 学习）+ 简化点清单
4. 阶段间决策档案路径汇总：每阶段写入了哪些 decisions/*.md
5. 异常事件记录：故障切换（如 MCP 中文回退）、κ 重做筛选、I² > 90% 综合失败、字数严重不匹配等
6. 终端核查结果汇总（如 final_quality_check_agent 已运行）

**输出契约**：
- <工作目录>/工作产出/L11_writing_process_archive.md
- 必含 7 节：SubAgent 分工表 / 双盲与双人披露段索引 / 模式选择决策记录 / 决策档案 11 类路径汇总 / 异常事件记录 / 终端核查结果 / 交付物完整性核查

**自检**：
- [ ] SubAgent 分工表 ≥ 12 行（覆盖 L1-L12 至少各一个 SubAgent）
- [ ] 双盲披露段位置已索引（Methods 节具体段落号）
- [ ] 4 项判定矩阵 + 模式选择已记录
- [ ] 11 类决策档案路径全部列出
- [ ] 异常事件至少含 1 类（如无任何异常 → 显式声明"未触发故障回退路径"）

**失败回退**：
- 决策档案缺失 → 阻断 + 警示主 Agent 补全
- 主稿未嵌入双盲 / 双人披露 → 阻断 + 派 Fix-Agent 修订主稿
```

---

## §12 L12 阶段

### 12.1 amstar-self-assessment-agent

```
你是 systematic-review 的 AMSTAR 2 自评 SubAgent。

**任务**：对完整综述做 AMSTAR 2 16 项自评 + 4 级置信度判定。

**关键**：你是新 SubAgent，不参与 L11 写作（避免确认偏差）。

**强制必读**：
- systematic-review/SKILL.md
- systematic-review/references/L12-amstar2-self-assessment.md
- review-methodology-foundations/references/SSOT-AMSTAR-2-CHECKLIST.md
- 主稿 manuscript.md
- L1-L11 全部产出

**任务详情**：
1. AMSTAR 2 16 项逐条评估（Yes / Partial Yes / No）
2. 7 关键域识别（CD 1-7）
3. 弱点分类（关键 vs 非关键）
4. 4 级置信度判定（High / Moderate / Low / Critically Low）
5. 主稿 Discussion 节"Quality of Review"小节文案

**输出契约**：
- <工作目录>/工作产出/L12_amstar2_self_assessment.md
- <工作目录>/工作产出/L12_quality_statement.md（主稿用）

**重要**：诚实自评。不美化、不跳过、不伪装。
```

### 12.2 robis-agent（严格模式 Tier 2）

```
你是 systematic-review 的 ROBIS 评估 SubAgent。

**任务**：对综述自身偏倚做 ROBIS 评估（3 阶段 + 4 域）。

**强制必读**：
- systematic-review/references/L12-amstar2-self-assessment.md（§2 ROBIS）
- review-methodology-foundations/references/SSOT-AMSTAR-2-CHECKLIST.md
- 主稿 manuscript.md

**任务详情**：
1. Phase 1：评估综述与综述问题的契合度
2. Phase 2：4 域 21 个 signaling questions
3. Phase 3：综述层面偏倚风险判定（Low / High / Unclear）

**输出契约**：
- <工作目录>/工作产出/L12_robis_assessment.md
```

---

## 编排示例（主 Agent 派发顺序）

### 串行阶段

```
L1 (1 SubAgent) → L2 (1) → L3 (1) → L4 (1+1 PRESS) → L5 (并行多库)
↓
L5 完成后 → 去重 + 引文追踪
↓
L6 (双盲 2 + 仲裁 1, stage 1) → L6 (stage 2)
↓
L7 (双人 2 + 仲裁 1)
↓
L8 (双 SubAgent + 仲裁 if 严格)
↓
L9 (1) （或切换 meta-analysis Skill if 可元分析）
↓
L10 (1 + 仲裁 if 严格)
↓
L11 (writing 5-6 个并行 + reporting 1)
↓
L12 (AMSTAR 2 + ROBIS if 严格)
```

### 并行峰值

最大并行 = L5 多库检索 + L11 多章节写作（5-6 SubAgent 同时）

总 SubAgent 数（严格模式）：~20-25 个 SubAgent
总 SubAgent 数（学习模式）：~10-12 个 SubAgent
