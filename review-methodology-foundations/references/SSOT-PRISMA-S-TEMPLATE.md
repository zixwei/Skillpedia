---
ssot_id: SSOT-PRISMA-S-TEMPLATE
version: 1.0.0
last_updated: 2026-04-28
authority: Decisional
layer: 1.B

references:
  hard_dependencies:
    - SSOT-SEARCH-STRATEGY
  boundary_partners: []
  weak_references: []

cross_layer_consumers:
  - skill: systematic-review
    stage: L5
    action: PRISMA-S 16 项检索文档化（穷尽要求）
  - skill: meta-analysis
    stage: L5
    action: 联合 SR 工作流的 PRISMA-S 文档化
  - skill: field-overview-review
    stage: 升级时
    action: 覆盖率 < 80% 升级 SR 时的 PRISMA-S 对齐
  - skill: field-evolution-review
    stage: 升级时
    action: 升级 SR 时的 PRISMA-S 对齐
  - skill: literature-set-review
    stage: 仅参考
    action: 用户提供文献集时的来源溯源参考
  - skill: theoretical-review
    stage: 不强制
    action: 针对性检索通常不要求 PRISMA-S 16 项
  - ssot: SSOT-PRISMA-FLOW-DIAGRAM
    section: §1
    purpose: Identification 框计数对接

purpose: PRISMA-S（Reporting Literature Searches in Systematic Reviews）16 项检索文档化的权威模板。检索完成后填写本模板，作为可复现性证据档案与 Methods 节检索段落的素材源。
boundary: |
  本 SSOT 覆盖**检索过程文档化**（PRISMA-S 16 项）；与 SSOT-SEARCH-STRATEGY 边界伙伴关系：
  - SEARCH-STRATEGY 给"怎么检索"
  - 本 SSOT 给"如何文档化检索"
  探索式综述（FO 6 阶段 / FE 5 维度）不强制 PRISMA-S 16 项；仅 SR / MA 严格模式必填。
---

# SSOT-PRISMA-S-TEMPLATE

> **使用判定**：此 SSOT 在以下任一条件成立时由综述 Skill 主动加载：
> (1) systematic-review L5 检索文档化（PRISMA-S 16 项穷尽要求）
> (2) FO/FE 在覆盖率 < 80% 升级到 SR 时的检索文档对齐
> (3) L11 写作阶段嵌入 PRISMA-S 16 项报告
> 探索式检索（FO 6 阶段 / FE 5 维度）不强制 PRISMA-S 16 项，本 SSOT 仅作参考。

> **何时该读 / 读完回到哪**：
> - **何时该读**：SR/MA 在 L5 阶段检索完成后读；FO/FE 升级 SR 时回读
> - **读完回到哪**：回到本 Skill SKILL.md §4 L5 PRISMA-S 文档化 → L6 流程图

**Purpose**: PRISMA-S（Reporting Literature Searches in Systematic Reviews）16 项检索文档化的权威模板。任何检索完成后必须填写本模板，作为可复现性证据档案与 Methods 节检索段落的素材源。

**Authority**: Decisional. 同级冲突升级用户；跨级冲突自动以 Decisional 为准。

**Source**: Rethlefsen ML, Kirtley S, Waffenschmidt S, Ayala AP, Moher D, Page MJ, Koffel JB; PRISMA-S Group. (2021). PRISMA-S: an extension to the PRISMA Statement for Reporting Literature Searches in Systematic Reviews. *Systematic Reviews*, 10(1):39. DOI: 10.1186/s13643-020-01542-z.

**Scope**: PRISMA-S 16 项是 PRISMA 2020 在检索报告维度上的扩展条目集，针对 PRISMA 2020 Item 6（Information sources）+ Item 7（Search strategy）+ Item 16a（Study selection）的检索段落给出可操作的字段级要求。

**Use Convention**: 引用条目写法 → "参见 SSOT-PRISMA-S-TEMPLATE §X" 或 `(PRISMA-S 2021 Item N)`。

---

## 目录（TOC）

- [1. PRISMA-S 16 项条目清单](#1-prisma-s-16-项条目清单)
- [2. 适用情境矩阵](#2-适用情境矩阵)
- [3. 用户填空式模板（YAML）](#3-用户填空式模板yaml)
- [4. 心理学场景填写示例](#4-心理学场景填写示例)
- [5. Bramer EndNote 6 步去重对接](#5-bramer-endnote-6-步去重对接)
- [6. 与 SSOT-SEARCH-STRATEGY 的对接](#6-与-ssot-search-strategy-的对接)
- [7. 自检清单](#7-自检清单)

---

## 1. PRISMA-S 16 项条目清单

PRISMA-S 将 16 项分为三组：信息源（Items 1–7）、检索策略（Items 8–13）、同行评审与去重（Items 14–16）。每项含原条目内容（基于 Rethlefsen et al. 2021）+ 适用情境说明。

### 信息源（Information Sources and Methods）

#### Item 1 — Database name
- **条目内容**：报告每个被搜索的数据库或注册库的全名 + 平台/接口/供应商名（例："APA PsycInfo via OVID"，不可仅写 "PsycInfo"）。
- **适用情境**：所有包含数据库检索的综述（系统综述、范围综述、元分析、整合综述）必填。叙述综述/理论综述若用了数据库也填。

#### Item 2 — Multi-database searching
- **条目内容**：跨平台多库检索时，说明是分别在各库分别建检索式还是用聚合接口（如 EBSCO host 多选库）一次性运行；若聚合，说明各子库去重前后数。
- **适用情境**：使用 ≥2 个数据库、且其中存在同平台多库聚合时必填。

#### Item 3 — Study registries
- **条目内容**：报告检索的试验注册库（如 ClinicalTrials.gov、ICTRP、ISRCTN）与综述方案注册库（如 PROSPERO）+ 检索式 + 日期。
- **适用情境**：系统综述/元分析强烈推荐（Cochrane MECIR C27 强制 ClinicalTrials.gov + ICTRP）；范围综述视范围决定；叙述综述/理论综述通常 N/A。

#### Item 4 — Online resources and browsing
- **条目内容**：报告网站浏览、机构资源、Google/Google Scholar 等的检索方法（关键词、查到第几页、日期）。
- **适用情境**：使用了网站浏览或 Google Scholar 作为补充检索时必填。

#### Item 5 — Citation searching
- **条目内容**：报告引文追踪方法（forward citation tracking via Web of Science/Scopus/Google Scholar、backward citation tracking 即纳入文献参考文献逐条核对）+ seed papers 列表 + 工具 + 命中数。
- **适用情境**：所有以"完备性"为目标的综述必填；探索式综述强烈推荐。

#### Item 6 — Contacts
- **条目内容**：报告是否联系了原始研究作者、领域专家、研究组以补全数据/获取未发表研究 + 联系方式 + 回应数。
- **适用情境**：系统综述/元分析（特别是涉及未发表数据、Cochrane MECIR C30）建议；其它综述视情况。

#### Item 7 — Other methods
- **条目内容**：报告任何上述未覆盖的检索方法（手工搜索期刊目录、会议论文集、机构知识库、灰色文献库 OpenGrey/CADTH Grey Matters、社交媒体等）。
- **适用情境**：使用了非数据库式检索方法时必填。

### 检索策略（Search Strategies）

#### Item 8 — Full search strategies
- **条目内容**：报告每个数据库的**完整、可复制粘贴**检索式（含每行的命中数 hit counts），允许置于附录/补充材料；不能只报告"主要关键词"或"示例检索式"。
- **适用情境**：所有以"可复现"为目标的综述必填；这是 PRISMA-S 最被违反的条目之一。

#### Item 9 — Limits and restrictions
- **条目内容**：报告所有施加的限制（年份、语言、研究类型、出版类型、人群年龄、地理范围）+ 每条限制的论证。
- **适用情境**：所有施加了限制的综述必填；未施加限制也应明确声明 "no limits applied"。

#### Item 10 — Search filters
- **条目内容**：报告使用的预制检索过滤器（如 Cochrane HSSS RCT filter, SIGN filters, PubMed Clinical Queries, BMJ Best Practice filters）+ 来源引用 + 适配修改。
- **适用情境**：使用了预制过滤器时必填；自建过滤器也应在此报告。

#### Item 11 — Prior work
- **条目内容**：报告检索式是否基于已有综述或其他来源、是否进行了适配/修改 + 来源引用。
- **适用情境**：基于已有综述检索式构建时必填（透明度+学术诚信）。

#### Item 12 — Updates
- **条目内容**：报告是否进行了检索更新 + 更新日期 + 更新策略（重新跑全检索 vs 仅扫日期增量）。
- **适用情境**：系统综述/元分析（Cochrane MECIR C37 要求提交前 12 个月内更新）必填；其它视情况。

#### Item 13 — Dates of searches
- **条目内容**：报告每个数据库的检索执行日期（精确到日，YYYY-MM-DD）+ 数据库覆盖区间（"1887 to 2026 Week 16"）。
- **适用情境**：所有综述必填；多次检索须每次都记录。

### 同行评审与去重管理（Peer Review and Records Management）

#### Item 14 — Peer review
- **条目内容**：报告是否对检索策略进行了 PRESS（Peer Review of Electronic Search Strategies）同行评审 + 评审者资质 + 评审日期 + 评审产生的修改。
- **适用情境**：系统综述/元分析强烈推荐（Cochrane MECIR C40 + AMSTAR 2 Item 4）；其它综述视情况。

#### Item 15 — Total Records
- **条目内容**：报告每数据库的命中数（hits） + 合并总数 + 用于 PRISMA Flow Diagram 的输入数。
- **适用情境**：所有报告了 PRISMA Flow Diagram 的综述必填。

#### Item 16 — Deduplication
- **条目内容**：报告去重方法（工具：EndNote/Zotero/Mendeley/Rayyan/Covidence/ASySD；字段策略：Author+Year+Title+DOI；轮次数）+ 去重前/后总数 + 去除数。
- **适用情境**：所有从 ≥2 个数据库合并结果的综述必填。

---

## 2. 适用情境矩阵

| Item | 系统综述 | 元分析 | 范围综述 | 整合综述 | 叙述综述 | 理论综述 | 元叙事综述 |
|---|---|---|---|---|---|---|---|
| 1 Database name | 必填 | 必填 | 必填 | 必填 | 推荐 | 视情况 | 必填 |
| 2 Multi-database | 视检索 | 视检索 | 视检索 | 视检索 | 视检索 | 视检索 | 视检索 |
| 3 Study registries | 必填 | 必填 | 推荐 | 视情况 | N/A | N/A | 视情况 |
| 4 Online resources | 视检索 | 视检索 | 推荐 | 推荐 | 视检索 | 视检索 | 推荐 |
| 5 Citation searching | 必填 | 必填 | 推荐 | 必填 | 推荐 | 必填 | 必填 |
| 6 Contacts | 推荐 | 推荐 | 视情况 | 视情况 | N/A | N/A | 视情况 |
| 7 Other methods | 视检索 | 视检索 | 视检索 | 视检索 | 视检索 | 视检索 | 视检索 |
| 8 Full search strategies | 必填 | 必填 | 必填 | 必填 | 必填 | 推荐 | 必填 |
| 9 Limits/restrictions | 必填 | 必填 | 必填 | 必填 | 必填 | 推荐 | 必填 |
| 10 Search filters | 视使用 | 视使用 | 视使用 | 视使用 | 视使用 | N/A | 视使用 |
| 11 Prior work | 视情况 | 视情况 | 视情况 | 视情况 | 视情况 | 视情况 | 视情况 |
| 12 Updates | 必填 | 必填 | 推荐 | 视情况 | 视情况 | 视情况 | 推荐 |
| 13 Dates of searches | 必填 | 必填 | 必填 | 必填 | 必填 | 必填 | 必填 |
| 14 Peer review (PRESS) | 强推 | 强推 | 推荐 | 推荐 | 视情况 | N/A | 推荐 |
| 15 Total Records | 必填 | 必填 | 必填 | 必填 | 视情况 | 视情况 | 必填 |
| 16 Deduplication | 必填 | 必填 | 必填 | 必填 | 视情况 | 视情况 | 必填 |

判断规则：使用任一数据库即触发 §3 模板；使用多库即触发 §5 Bramer 6 步对接。

---

## 3. 用户填空式模板（YAML）

将以下 YAML 模板复制到检索文档化文件（建议 `search_documentation_v1.0.yaml`），逐字段填写。空字段写 `null`，不适用写 `N/A`，未做写 `not_performed`。

```yaml
# PRISMA-S 检索文档化模板 v1.0
# 引用：PRISMA-S 2021 (Rethlefsen et al., Syst Rev 10:39)
# 填写时间：YYYY-MM-DD
# 填写者：[姓名 + 学历]

review_metadata:
  title: "[综述标题]"
  prospero_id: "[CRD42026XXXXXX 或 not_registered]"
  review_type: "[systematic / meta-analysis / scoping / integrative / narrative / theoretical / meta-narrative]"
  search_responsible: "[主搜索者姓名 + 学历 + 机构]"
  press_peer_reviewer: "[PRESS 评审者姓名 或 not_performed]"

# ========== Items 1-7：信息源 ==========

databases:                                          # Item 1
  - database_name: "[全名，如 APA PsycInfo]"
    platform: "[平台，如 OVID/EBSCO/PubMed/ProQuest]"
    coverage: "[如 1887 to 2026 Week 16]"
    multi_db_searching: "[separate / aggregated]"   # Item 2
    search_date: "YYYY-MM-DD"                       # Item 13
    searcher: "[姓名]"
    full_search_strategy: |                         # Item 8
      [完整可复制粘贴的检索式，含每行 hit counts]
    limits_applied: "[年份、语言、研究类型等 或 none]"  # Item 9
    filters_used: "[过滤器名 + 来源引用 或 none]"      # Item 10
    prior_work: "[基于哪个综述适配 或 self-built]"    # Item 11
    updates: "[updated_at YYYY-MM-DD 或 not_updated]" # Item 12
    hits: 0                                         # Item 15

study_registries:                                   # Item 3
  - registry_name: "[ClinicalTrials.gov / ICTRP / PROSPERO 等]"
    search_strategy: "[关键词或 ID]"
    search_date: "YYYY-MM-DD"
    hits: 0

online_resources_browsing:                          # Item 4
  - resource: "[网站名/Google Scholar 等]"
    method: "[关键词 + 浏览页数]"
    search_date: "YYYY-MM-DD"
    hits: 0

citation_searching:                                 # Item 5
  seed_papers: ["[seed 1 引用]", "[seed 2 引用]"]
  backward_method: "[手动核对参考文献 / Citation Chaser 等]"
  forward_method: "[Web of Science / Scopus / Google Scholar]"
  forward_database: "[使用工具]"
  hits_backward: 0
  hits_forward: 0
  search_date: "YYYY-MM-DD"

contacts:                                           # Item 6
  experts_contacted: ["[专家1]", "[专家2]"]
  authors_contacted: ["[作者1 联系原因]"]
  responses_received: 0

other_methods:                                      # Item 7
  - method: "[手工搜索/会议论文集/灰色文献库等]"
    source: "[期刊名/会议/库名]"
    period_searched: "[YYYY-MM 至 YYYY-MM]"
    hits: 0

# ========== Items 14-16：同行评审与去重 ==========

press_peer_review:                                  # Item 14
  performed: "[yes / no]"
  reviewer_name: "[评审者姓名]"
  reviewer_credentials: "[资质 + 经验年数]"
  review_date: "YYYY-MM-DD"
  changes_made: ["[修改 1]", "[修改 2]"]

total_records:                                      # Item 15
  hits_per_database:
    "[Database 1]": 0
    "[Database 2]": 0
  total_before_dedupe: 0

deduplication:                                      # Item 16
  method: "[Bramer EndNote / Zotero / Rayyan / Covidence / ASySD 等]"
  rounds: 0
  fields_used: ["Author", "Year", "Title", "DOI"]
  total_after_auto_dedupe: 0
  total_after_manual_dedupe: 0
  duplicates_removed: 0
  records_to_screening: 0

# ========== 版本控制 ==========

search_strategy_versions:
  - version: "v0.1"
    date: "YYYY-MM-DD"
    note: "初稿"
  - version: "v0.2"
    date: "YYYY-MM-DD"
    note: "PRESS 评审后调整"
  - version: "v1.0"
    date: "YYYY-MM-DD"
    note: "最终版本，已执行"
```

---

## 4. 心理学场景填写示例

**综述题目**：青少年抑郁的认知行为疗法元分析（2010–2026）  
**研究类型**：meta-analysis  
**PROSPERO**：CRD42026123456

```yaml
review_metadata:
  title: "Cognitive Behavioral Therapy for Adolescent Depression: A Meta-Analysis (2010–2026)"
  prospero_id: "CRD42026123456"
  review_type: "meta-analysis"
  search_responsible: "[Searcher Name], MA, Beijing Normal University Library"
  press_peer_reviewer: "[Reviewer Name], MLIS, 5y SR experience"

databases:
  - database_name: "APA PsycInfo"
    platform: "OVID (ovidsp.dc1.ovid.com)"
    coverage: "1887 to 2026 Week 16"
    multi_db_searching: "separate"
    search_date: "2026-04-26"
    searcher: "[Searcher Name]"
    full_search_strategy: |
      1. exp Major Depression/   (76,219)
      2. exp Depression (Emotion)/   (89,432)
      3. (depress$ or "major depressive disorder" or MDD or dysthymi$).ti,ab,id.   (152,108)
      4. or/1-3   (203,917)
      5. exp Cognitive Behavior Therapy/   (24,576)
      6. (CBT or "cognitive behavi$ therapy" or "cognitive-behavi$ therapy").ti,ab,id.   (19,832)
      7. or/5-6   (32,108)
      8. exp Adolescence/   (167,234)
      9. (adolescen$ or teen$ or youth or "young people").ti,ab,id.   (203,109)
      10. or/8-9   (245,019)
      11. 4 and 7 and 10   (3,876)
      12. limit 11 to (peer reviewed journal and english language and human and "200 adolescence <13 to 17 yrs>")   (2,134)
      13. limit 12 to yr="2010 - 2026"   (1,567)
    limits_applied: "peer reviewed journal; English; human; age 13-17; 2010-2026"
    filters_used: "none (self-built)"
    prior_work: "self-built; informed by Weisz et al. 2017 meta-analysis search structure"
    updates: "updated_at 2026-04-20"
    hits: 1567

  - database_name: "MEDLINE"
    platform: "PubMed"
    coverage: "1946 to 2026/04/26"
    multi_db_searching: "separate"
    search_date: "2026-04-26"
    searcher: "[Searcher Name]"
    full_search_strategy: |
      [完整 PubMed 检索式 with MeSH + free-text，hits 标注每行]
    limits_applied: "English; humans; ages 13-18; 2010-2026"
    filters_used: "Cochrane HSSS RCT filter (sensitivity-maximizing version, 2024 update)"
    prior_work: "self-built"
    updates: "updated_at 2026-04-20"
    hits: 1234

  - database_name: "Web of Science Core Collection"
    platform: "Clarivate"
    coverage: "1900 to 2026"
    multi_db_searching: "separate"
    search_date: "2026-04-26"
    searcher: "[Searcher Name]"
    full_search_strategy: |
      [完整 WoS TS 字段检索式，hits 标注每行]
    limits_applied: "English; Article OR Review; 2010-2026"
    filters_used: "none"
    prior_work: "self-built"
    updates: "updated_at 2026-04-20"
    hits: 678

study_registries:
  - registry_name: "ClinicalTrials.gov"
    search_strategy: "Condition: depression AND Intervention: CBT AND Age: Child (birth-17)"
    search_date: "2026-04-26"
    hits: 213
  - registry_name: "ISRCTN"
    search_strategy: "depression CBT adolescent"
    search_date: "2026-04-26"
    hits: 47
  - registry_name: "PROSPERO"
    search_strategy: "adolescent depression CBT meta-analysis"
    search_date: "2026-04-26"
    hits: 18  # checked for ongoing/completed reviews; not added to PRISMA flow

online_resources_browsing:
  - resource: "Google Scholar"
    method: "supplemental search; first 200 results screened"
    search_date: "2026-04-26"
    hits: 200

citation_searching:
  seed_papers:
    - "Weisz JR et al. (2017). What five decades of research tells us about the effects of youth psychological therapy. American Psychologist, 72(2), 79-117."
    - "Eckshtain D et al. (2020). Meta-Analysis: 13-Year Follow-up of Psychotherapy Effects on Youth Depression. JAACAP, 59(1), 45-63."
  backward_method: "manual reference list screening of 12 included reviews"
  forward_method: "Web of Science Cited Reference Search"
  forward_database: "Web of Science Core Collection"
  hits_backward: 89
  hits_forward: 134
  search_date: "2026-04-26"

contacts:
  experts_contacted: ["John R. Weisz (Harvard)", "Pim Cuijpers (VU Amsterdam)"]
  authors_contacted: ["3 corresponding authors of grey literature trials, requesting numerical data"]
  responses_received: 2

other_methods:
  - method: "Hand-search journal table-of-contents"
    source: "Journal of Consulting and Clinical Psychology; Journal of the American Academy of Child & Adolescent Psychiatry"
    period_searched: "2024-01 to 2026-04"
    hits: 12
  - method: "Grey literature"
    source: "ProQuest Dissertations & Theses Global; OpenGrey"
    period_searched: "2010-2026"
    hits: 56

press_peer_review:
  performed: "yes"
  reviewer_name: "[Reviewer Name]"
  reviewer_credentials: "MLIS, 5+ years systematic review search experience, certified PRESS reviewer"
  review_date: "2026-04-20"
  changes_made:
    - "Added UK spelling variants (behaviour, behavioural) to free-text terms"
    - "Removed NOT operator on 'animal' to avoid losing relevant translational studies"
    - "Added APA Thesaurus exploded term Cognitive Therapy alongside CBT"

total_records:
  hits_per_database:
    "APA PsycInfo": 1567
    "MEDLINE (PubMed)": 1234
    "Web of Science Core Collection": 678
    "ClinicalTrials.gov": 213
    "ISRCTN": 47
    "Google Scholar (top 200)": 200
    "Backward citation": 89
    "Forward citation": 134
    "Hand-search": 12
    "Grey literature": 56
  total_before_dedupe: 4230

deduplication:
  method: "Bramer EndNote method (3-round, see SSOT-PRISMA-S-TEMPLATE §5)"
  rounds: 3
  fields_used: ["Author", "Year", "Title", "DOI", "Reference Type"]
  total_after_auto_dedupe: 3012
  total_after_manual_dedupe: 2945
  duplicates_removed: 1285
  records_to_screening: 2945

search_strategy_versions:
  - version: "v0.1"
    date: "2026-04-10"
    note: "初稿，仅 APA PsycInfo + PubMed"
  - version: "v0.2"
    date: "2026-04-15"
    note: "增加 WoS、注册库、引文追踪"
  - version: "v0.3"
    date: "2026-04-20"
    note: "PRESS 评审后调整：UK 拼写、移除 NOT animal、加 Cognitive Therapy 主题词"
  - version: "v1.0"
    date: "2026-04-26"
    note: "最终版本，已执行全检索"
```

**示例说明**：本示例展示了一个心理学元分析使用 PsycInfo + MEDLINE + WoS 三库 + 注册库 + 引文追踪 + 灰色文献 + PRESS 评审 + Bramer 3 轮去重的完整 PRISMA-S 16 项填写。心理学综述特有元素：APA PsycInfo `.tm.` / `.id.` / Classification Codes 字段使用、APA Thesaurus 主题词、PsycARTICLES 全文整合、ProQuest D&T Global 灰色文献检索（详见 SSOT-PSYCHOLOGY-SUPPLEMENTS）。

---

## 5. Bramer EndNote 6 步去重对接

PRISMA-S Item 16 要求报告去重方法。Bramer 等 (2016) 的 EndNote 黄金标准 6 步法（含 Step 0 备份）是当前最被广泛引用的方法，详细操作见 SSOT-SEARCH-STRATEGY §去重方法库。本节给出在 PRISMA-S 模板中如何对应填写 `deduplication` 字段。

| Bramer 步骤 | 操作要点 | 在 §3 模板中的体现 |
|---|---|---|
| **Step 0 备份原始库** | EndNote 库副本（"YYYY-MM-DD SR Pre-dedupe"） | `method` 字段写明 "Bramer EndNote method" |
| **Step 1 合并所有数据库导出** | 各库 RIS/XML 导入新库；验证总数 = 各库之和 | `total_records.hits_per_database` 各库分别记录；`total_before_dedupe` = 各库求和 |
| **Step 2 Round A 严格匹配** | Author + Year + Title + Reference Type + DOI；忽略空格标点 | `rounds: 3`；`fields_used` 含 ["Author","Year","Title","DOI","Reference Type"] |
| **Step 3 Round B 放宽** | 仅 Author + Year + Title；人工核对相似对 | 同上 `rounds: 3`；`total_after_auto_dedupe` 反映 Round A+B 后数量 |
| **Step 4 Round C 进一步放宽** | 仅 Title + Year，处理 DOI 缺失/作者格式不一致情况 | 同上 |
| **Step 5 DOI 单独去重** | 全库按 DOI 排序，删除完全相同副本 | 包含在 `fields_used: DOI` |
| **Step 6 导出最终库** | 保存 .enl + .data + RIS 备份 | `total_after_manual_dedupe` = 最终数；`records_to_screening` = 该值 |

**填写注意**：
- 若使用其它工具（Zotero/Rayyan/Covidence/ASySD），`method` 改写工具名 + 版本，`fields_used` 改写实际匹配字段
- 若多轮去重，`total_after_auto_dedupe` 与 `total_after_manual_dedupe` 必须分别报告（PRISMA Flow Diagram 也需要这两个数字）

---

## 6. 与 SSOT-SEARCH-STRATEGY 的对接

本模板是 SSOT-SEARCH-STRATEGY 的报告产出物。对接关系：

| SSOT-SEARCH-STRATEGY 章节 | 输出到本模板字段 |
|---|---|
| 数据库选择（Bramer 2017 + Cochrane 强制三库） | `databases[].database_name`、`databases[].platform`、`databases[].coverage` |
| 检索式构建（PICO → 关键词 + 主题词 + 布尔逻辑） | `databases[].full_search_strategy` |
| 限制与过滤器（Cochrane HSSS、SIGN、Cochrane HEDS 等） | `databases[].limits_applied`、`databases[].filters_used` |
| 灰色文献（OpenGrey、CADTH Grey Matters、ProQuest D&T） | `other_methods[].method = "Grey literature"` |
| 引文追踪（Hirt 2024 TARCiS 框架） | `citation_searching` 全字段 |
| 注册库与方案 | `study_registries` |
| PRESS 6 元素同行评审 | `press_peer_review` 全字段 |
| 去重方法库（Bramer 6 步、Zotero、Rayyan、Covidence、ASySD） | `deduplication` 全字段 |
| 检索更新策略（Cochrane MECIR C37 12 个月规则） | `databases[].updates` |
| 检索版本控制 | `search_strategy_versions` |

**填写时序**：
1. 检索设计阶段：先在 SSOT-SEARCH-STRATEGY 指引下完成 PICO → 检索式 → 数据库选择 → 过滤器决策
2. PRESS 评审阶段：填写 `press_peer_review`，记录评审产生的修改入 `search_strategy_versions`
3. 检索执行阶段：每运行一个数据库立即填写该库的 `databases[]` 条目（防止 hits 数遗忘）
4. 去重阶段：填写 `deduplication` + `total_records`
5. 检索更新阶段（提交前）：填写 `databases[].updates`，必要时新增 `search_strategy_versions` 条目

---

## 7. 自检清单

检索文档化交付前，搜索者与 PRESS 评审者各自独立核对：

- [ ] 16 个 Item 全部覆盖（不适用项明确写 N/A 而非留空）
- [ ] Item 8 每个数据库提供完整、可直接复制粘贴的检索式（不是"主要关键词"或示例）
- [ ] Item 8 每行检索式末有 hit count
- [ ] Item 13 每个数据库精确到日的 YYYY-MM-DD
- [ ] Item 14 PRESS 评审若执行，记录评审者资质 + 修改清单
- [ ] Item 15 各数据库命中数之和 = `total_before_dedupe`
- [ ] Item 16 去重方法 + 字段 + 轮次明确；`total_after_manual_dedupe` = 进入筛选数
- [ ] 多次检索版本在 `search_strategy_versions` 完整溯源
- [ ] 引用所用模板时统一格式：`(PRISMA-S 2021 Item N)`
- [ ] 与 PRISMA 2020 Flow Diagram 的 Identification 框输入数一致（参 SSOT-PRISMA-FLOW-DIAGRAM）

---

## 版本与维护

- v1.0.0 (2026-04-26)：基于 Rethlefsen et al. 2021 PRISMA-S 16 项 + EXPERT_D §9 + Cochrane Handbook v6.5 Ch.4 + Bramer et al. 2016 整合首版
- 后续维护：PRISMA-S 官方版本若发布修订（如增至 17 项或字段细化），同步更新本文档；每次更新提升 minor 号（v1.1.0），重大结构变化提升 major 号（v2.0.0）

---

## 应用与回归导航

| 调用 Skill | 调用阶段 | 应集成的章节 | 读完应回到 |
|---|---|---|---|
| systematic-review | L5 | 16 项完整 + 检索式可复制 | SKILL.md §4 L5 → L6 流程图 |
| meta-analysis | L5 | 16 项完整（联合 SR） | SKILL.md §4 L5 → L9.1 |
| field-overview-review | 升级时 | 16 项穷尽要求（升级 SR 时） | SKILL.md §11 故障诊断（升级路径） |
| field-evolution-review | 升级时 | 16 项穷尽要求 | SKILL.md §11 升级 SR |
| literature-set-review | 仅参考 | 来源溯源 | SKILL.md L0 自审参考 |
| theoretical-review | 不强制 | （针对性检索不必读） | — |
| SSOT-PRISMA-FLOW-DIAGRAM | §1 | Identification 框计数对接 | FLOW §2 各阶段计数 |

---

**文档结束**。所有引用本 SSOT 的 Skill 通过 `参见 SSOT-PRISMA-S-TEMPLATE §X` 链接而非粘贴。
