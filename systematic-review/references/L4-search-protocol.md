---
ref_id: L4-search-protocol
phase: L4 检索策略设计
upstream_section: SKILL.md §4.2.4 L4-L5 检索策略与执行（PRISMA-S）
downstream_returns: 主 Agent 派发 search-strategy-design-agent + press-review-agent → L5 检索执行
loaded_when: 当主 Agent 需要确定数据库列表（多数据库 + PRESS）时；当 PICO 关键词转换为布尔字符串时；当 L3 协议起草已完成、需要为每个数据库构建检索 string 时
upstream_dependencies:
  - decisions/01_type_decision.md / 02_research_question.md / 03_mode_decision.md / 04_search_strategy.md（待写入）
  - review-methodology-foundations/references/SSOT-SEARCH-STRATEGY.md（完整方法论）
  - review-methodology-foundations/references/SSOT-PRISMA-S-TEMPLATE.md（文档化）
focus: SR L4 阶段的具体操作 — 多数据库协调（严格 ≥ 4 学科核心 + 灰色文献；学习 ≥ 2 库）+ 主题词系统映射 + 布尔检索式构建 + PRESS 同行评审（Tier 2）。中文场景 MCP 回退见 SKILL.md §11.1。
---

# L4: 检索策略设计（多数据库 + PRESS）

## 我是哪一步

L4 检索策略设计（在 L3 协议起草完成、L5 检索执行之前）。

## 读完回到哪

主 Agent 派发 search-strategy-design-agent + press-review-agent（独立 Tier 2 评审），完成后回到 SKILL.md §4.2.4 L5 检索执行（references/L5-prisma-s-execution.md）。

参见 review-methodology-foundations/SSOT-SEARCH-STRATEGY.md（完整方法论）+ SSOT-PRISMA-S-TEMPLATE.md（文档化）。

本文件聚焦 systematic-review 在 L4 阶段的具体操作，强调多数据库协调与 PRESS 同行评审。

---

## 1. systematic-review 检索策略硬要求（严格模式）

| # | 要求 | 来源 |
|---|---|---|
| 1 | ≥ 4 学科核心数据库（如 MEDLINE / PsycINFO / EMBASE / CENTRAL）| Cochrane v6.5 Ch.4 §4.4.2 + AMSTAR 2 项 4 |
| 2 | 灰色文献检索（OpenGrey / 政府报告 / 试验注册库）| Cochrane v6.5 Ch.4 §4.4.5 + PRES-006 |
| 3 | 引文追踪（forward + backward citation）| AMSTAR 2 项 4 + EXPERT_C §3.3 |
| 4 | 主题词系统（MeSH / APA Thesaurus / Emtree）+ 自由词组合 | Cochrane v6.5 Ch.4 §4.4.4 |
| 5 | 布尔逻辑显式（AND/OR/NOT 完整 string）| PRISMA-S Item 8 |
| 6 | 限制条件显式（语言 / 时间 / 研究类型）| PRISMA-S Item 9 |
| 7 | PRESS 同行评审（Tier 2 推荐）| McGowan 2016 *J Clin Epidemiol* |
| 8 | 6 个月内更新检索（投稿前）| Cochrane v6.5 Ch.4 §4.4.7 |

学习模式可降级（≥ 2 库 + 简化布尔），但必须显式披露。

---

## 2. 数据库选择决策表

### 2.1 按学科领域选择

| 主学科 | 核心数据库（必含）| 补充数据库（推荐）|
|---|---|---|
| 临床医学 | MEDLINE / PubMed + EMBASE + CENTRAL（Cochrane）| CINAHL / Web of Science |
| 心理学 | PsycINFO + MEDLINE + Web of Science | ERIC / Sociological Abstracts |
| 教育学 | ERIC + PsycINFO + Web of Science | EBSCO Academic Search |
| 公共卫生 | MEDLINE + EMBASE + Global Health | CINAHL / Sociological Abstracts |
| 护理 | CINAHL + MEDLINE + EMBASE | PsycINFO |
| 社会工作 | Social Work Abstracts + PsycINFO + Sociological Abstracts | ERIC |
| 中文（多学科） | CNKI + Wanfang + VIP + CBM（医学）| 必要时叠加上述英文库 |

### 2.2 灰色文献来源

| 类型 | 来源 |
|---|---|
| 试验注册库 | ClinicalTrials.gov / WHO ICTRP / EU Clinical Trials Register / 中国临床试验注册中心（ChiCTR） |
| 论文与报告 | OpenGrey / ProQuest Dissertations & Theses / Google Scholar |
| 会议摘要 | 主要学会年会摘要库（如 APA / APS）|
| 政府报告 | 卫生部门、教育部门官网；中国国家卫健委、CDC、教育部 |
| 预印本 | bioRxiv / PsyArXiv / medRxiv |
| 专家咨询 | 领域专家电邮联系（询问未发表研究）|

灰色文献检索的强度由综述类型决定。系统综述严格模式必含 ≥ 2 类灰色文献。

### 2.3 引文追踪

| 方向 | 操作 | 工具 |
|---|---|---|
| Backward | 关键纳入研究的参考文献（reference mining）| Web of Science / Scopus / Semantic Scholar MCP |
| Forward | 关键纳入研究的被引（citation tracking）| Google Scholar / Web of Science / Semantic Scholar MCP |
| Bidirectional | 综合 backward + forward 追溯 2-3 代 | 同上组合 |

引文追踪的目标是补充数据库可能漏掉的非典型来源（如非主流期刊、新近预印本）。

---

## 3. 检索 string 构建

### 3.1 string 结构（PICO 各字段 + 布尔）

通用模板：
```
((P 同义词组) AND (I 同义词组) AND (C 同义词组) AND (O 同义词组))
NOT (排除条件，如 review / editorial / animal study)
LIMITS: 时间[YYYY-MM-DD to YYYY-MM-DD]; 语言[English, Chinese]; 研究类型[RCT, cohort, etc.]
```

### 3.2 同义词组扩展（详见 SSOT-PICO-FRAMEWORKS §6）

每个 PICO 字段必须扩展：
- 主题词（数据库特定，如 MEDLINE 的 MeSH "Depressive Disorder, Major"）
- 自由词（含变体、缩写、同义、近义、上下位）
- 跨语言对应（中文场景：英文 + 中文同义词）

### 3.3 数据库特定主题词映射

| 数据库 | 主题词系统 | 操作 |
|---|---|---|
| MEDLINE / PubMed | MeSH | 用 MeSH Browser 查找；用 [Mesh] 标签限定 |
| PsycINFO | APA Thesaurus（Thesaurus of Psychological Index Terms）| 用 SU.EXACT() 或 DE 字段 |
| EMBASE | Emtree | 用 /exp 操作符（exploded subheading） |
| CINAHL | CINAHL Headings | 用 MH 字段 |
| CNKI | 主题/关键词字段 | 用主题=（）OR 关键词=（）|

### 3.4 布尔逻辑示例（CBT for adolescent depression in MEDLINE）

```
("Cognitive Behavioral Therapy"[Mesh] OR "cognitive behavior* therap*"[tiab] OR "CBT"[tiab])
AND
("Depressive Disorder"[Mesh] OR "depression"[tiab] OR "depressive symptom*"[tiab] OR "MDD"[tiab])
AND
("Adolescent"[Mesh] OR "adolescent*"[tiab] OR "teen*"[tiab] OR "youth"[tiab])
AND
("Schools"[Mesh] OR "school-based"[tiab] OR "school setting"[tiab])
```

可加 RCT 限定（如 Cochrane RCT Filter）：
```
AND
(randomized controlled trial[pt] OR controlled clinical trial[pt] OR randomized[tiab] OR placebo[tiab])
```

### 3.5 string 跨数据库适配

不同数据库语法不同，主 Agent 必须为每个数据库分别构建 string：
- MEDLINE：[Mesh]、[tiab]、[pt]
- EMBASE：/exp、/de、:tiab
- PsycINFO：SU.EXACT()、AB、TI
- Web of Science：TS=()、SO=()
- CNKI：主题=()、关键词=()

---

## 4. PRESS 同行评审（Peer Review of Electronic Search Strategies）

### 4.1 PRESS 用途

PRESS（McGowan et al. 2016 *J Clin Epidemiol*）是检索策略的同行评审工具，覆盖 6 维度：

| # | 维度 | 核查 |
|---|---|---|
| 1 | Translation of the research question | 检索 string 是否准确反映 PICO？|
| 2 | Boolean and proximity operators | AND/OR/NOT 使用是否准确？括号嵌套是否正确？ |
| 3 | Subject headings | 主题词覆盖是否充分？是否遗漏关键 MeSH/Thesaurus 词？ |
| 4 | Text word searching | 自由词覆盖是否充分？同义词组是否完整？ |
| 5 | Spelling, syntax and line numbers | 拼写、语法、行号是否正确？ |
| 6 | Limits and filters | 限制条件（时间、语言、研究类型）是否合理？ |

### 4.2 PRESS 在 LLM 流程中的实现

LLM 实现 PRESS 同行评审：
- 派发**独立的 PRESS reviewer SubAgent**（不参与主检索 string 构建）
- 加载 PRESS 6 维度核查清单
- 对主检索 SubAgent 输出的 string 进行 6 维度评分
- 输出修改建议

记录在 `press_review.md`，附在主稿 Supplementary Material。

### 4.3 PRESS 强度（按模式）

| 模式 | PRESS 要求 |
|---|---|
| 严格 | 推荐（Tier 2）；建议至少对 1 个核心数据库 string 做 PRESS |
| 学习 | 跳过（披露中声明）|

---

## 5. 检索可复现性预备（PRISMA-S 提前规划）

L4 阶段就要为 L5 的 PRISMA-S 16 项填写做准备：

| PRISMA-S Item | L4 阶段需准备 |
|---|---|
| Item 1: Database name | 数据库列表（含厂商、平台、版本）|
| Item 2: Multi-database searching | 多库去重计划（Bramer 6 步）|
| Item 3: Study registries | 试验注册库列表 |
| Item 4: Online resources and browsing | 灰色文献来源列表 |
| Item 5: Citation searching | 引文追踪计划（forward / backward）|
| Item 6: Contacts | 专家咨询对象（如有）|
| Item 7: Other methods | 其他检索方法（如手工浏览特定期刊）|
| Item 8: Full search strategies | 各库完整 string |
| Item 9: Limits and restrictions | 限制条件清单 |
| Item 10: Search filters | 使用的 filter（如 RCT filter）|
| Item 11: Prior work | 前期检索（如有 pilot）|
| Item 12: Updates | 更新计划（≥ 6 个月内）|

详见 SSOT-PRISMA-S-TEMPLATE.md。

---

## 6. 严格 vs 学习模式差异

| 维度 | 严格模式 | 学习模式 |
|---|---|---|
| 数据库数 | ≥ 4 学科核心 + 灰色文献 | ≥ 2 库 |
| 主题词系统 | 完整覆盖（MeSH/Thesaurus/Emtree）| 主要数据库主题词 + 自由词 |
| 同义词组 | 完整扩展（5-10 个/字段）| 简化（3-5 个/字段）|
| 引文追踪 | 必含（forward + backward）| 推荐 |
| 灰色文献 | 必含 ≥ 2 类 | 跳过（披露中声明）|
| PRESS | 推荐（Tier 2）| 跳过 |
| 时间更新 | 6 个月内 | 较宽松 |

---

## 7. 自检（L4 落盘前）

主 Agent 进入 L5 前自检：

- [ ] 数据库选择对齐学科核心（严格 ≥ 4 库；学习 ≥ 2 库）
- [ ] 灰色文献来源列表已确定（严格模式）
- [ ] 引文追踪策略已规划
- [ ] 主题词系统映射完成（每个数据库一份）
- [ ] 同义词组扩展覆盖各 PICO 字段
- [ ] 布尔 string 已为每个数据库构建
- [ ] 限制条件清单已记录
- [ ] PRESS 同行评审已规划（严格模式 Tier 2）
- [ ] 检索时间窗已与协议一致
- [ ] PRISMA-S 16 项的 L4 准备已对接 L5

派发 search-strategy-design-agent SubAgent 时，必须显式要求加载本文件 + SSOT-SEARCH-STRATEGY + SSOT-PRISMA-S-TEMPLATE。
