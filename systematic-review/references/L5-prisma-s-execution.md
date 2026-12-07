---
ref_id: L5-prisma-s-execution
phase: L5 检索执行
upstream_section: SKILL.md §4.2.4 L4-L5 检索策略与执行（PRISMA-S）
downstream_returns: 主 Agent 派发 search-execution-agent + dedup-agent + citation-tracking-agent → L6 双盲筛选
loaded_when: 当主 Agent 派发 PRISMA-S 检索文档化 SubAgent 前；当主 Agent 处理 Bramer 6 步去重 + 引文追踪 + 灰色文献时；当主 Agent 需要为 L6 输入 final_records.csv 准备时
upstream_dependencies:
  - decisions/04_search_strategy.md（L4 阶段输出，含每数据库 string + 限制条件）
  - review-methodology-foundations/references/SSOT-PRISMA-S-TEMPLATE.md（完整 16 项条目 + YAML 模板）
  - review-methodology-foundations/references/SSOT-AI-FAILURE-DEFENSES.md §1（防引用幻觉）
focus: SR L5 阶段的执行操作 — 多数据库执行 + Bramer 6 步去重 + 引文追踪（forward + backward）+ 灰色文献 + PRISMA-S 16 项 YAML 文档化（严格 100%；学习 8 项核心）。中文场景 MCP 不支持时见 SKILL.md §11.1 回退路径。
---

# L5: 检索执行 + PRISMA-S 16 项文档化

## 我是哪一步

L5 检索执行（在 L4 检索策略已设计的基础上）。

## 读完回到哪

主 Agent 派发 search-execution-agent（多数据库；可并行）+ dedup-agent + citation-tracking-agent，完成后回到 SKILL.md §4.2.5 L6 双盲筛选（references/L6-screening-dual-blind.md）。

参见 review-methodology-foundations/SSOT-PRISMA-S-TEMPLATE.md（完整 16 项条目 + YAML 模板）。

本文件聚焦 systematic-review 在 L5 阶段的执行操作，强调可复现性。

---

## 1. PRISMA-S 16 项强制（systematic-review 严格模式）

systematic-review 严格模式必须 100% 填写 PRISMA-S 16 项。学习模式可降级（核心 8 项），但必须显式披露。

### 1.1 16 项一览（按类别）

| 类别 | 项 | 内容 |
|---|---|---|
| 信息源 | Item 1 | Database name（含平台/版本）|
| 信息源 | Item 2 | Multi-database searching（去重方法） |
| 信息源 | Item 3 | Study registries |
| 信息源 | Item 4 | Online resources and browsing |
| 信息源 | Item 5 | Citation searching |
| 信息源 | Item 6 | Contacts |
| 信息源 | Item 7 | Other methods |
| 检索策略 | Item 8 | Full search strategies |
| 检索策略 | Item 9 | Limits and restrictions |
| 检索策略 | Item 10 | Search filters |
| 检索策略 | Item 11 | Prior work |
| 检索策略 | Item 12 | Updates |
| 检索策略 | Item 13 | Dates of searches |
| 同行评审 | Item 14 | Peer review |
| 记录管理 | Item 15 | Total Records |
| 记录管理 | Item 16 | Deduplication |

完整字段定义参见 SSOT-PRISMA-S-TEMPLATE §1。

---

## 2. 检索执行 SubAgent 设计

### 2.1 SubAgent 数量决策

| 情况 | SubAgent 数量 | 编排 |
|---|---|---|
| 1 个数据库 | 1 个 SubAgent | 串行 |
| 2-4 个数据库 | 各 1 个 SubAgent（推荐独立） | 同消息内并行 |
| 5+ 个数据库 | 按学科分组（如英文医学库一组、英文心理库一组、中文库一组）| 分组并行 |
| 灰色文献 | 1 个独立 SubAgent | 与主检索并行 |
| 引文追踪 | 1 个独立 SubAgent（在初步检索后启动）| 串行（依赖初步结果）|

### 2.2 检索 SubAgent 必读包

每个检索 SubAgent prompt 必含：
- L4 阶段输出的检索 string（数据库特定）
- review-methodology-foundations/SSOT-SEARCH-STRATEGY.md
- review-methodology-foundations/SSOT-PRISMA-S-TEMPLATE.md
- review-methodology-foundations/SSOT-AI-FAILURE-DEFENSES.md §1（防引用幻觉）
- 本文件 + L4-search-protocol.md

### 2.3 检索 SubAgent 输出契约

每个检索 SubAgent 必须输出：
1. `search_records_<database>.csv`：原始检索结果（含字段 record_id / title / authors / year / venue / doi / abstract）
2. `search_documentation_<database>.yaml`：PRISMA-S 16 项填写记录
3. `search_log_<database>.md`：检索过程日志（命中数、时间戳、问题与处理）

这三类文件必须分离，便于下游 SubAgent 处理。

### 2.4 检索 SubAgent 自检

每个检索 SubAgent 在完成前自检：
- [ ] 检索 string 与 L4 设计一致（无 ad hoc 修改）
- [ ] 限制条件按协议执行（时间/语言/研究类型）
- [ ] 检索时间戳已记录
- [ ] 命中数已记录（PRISMA-S Item 15 的输入）
- [ ] 元数据原样导出（无重写或加工，PRES-005）
- [ ] 引用幻觉防御：所有记录通过 MCP 验证存在性（Semantic Scholar / OpenAlex / CrossRef）

---

## 3. 多数据库去重（Bramer 6 步）

### 3.1 Bramer 6 步（推荐方法）

Bramer et al. 2016 *J Med Libr Assoc* 提出的 EndNote 去重 6 步法：

| 步 | 方法 | 用途 |
|---|---|---|
| 1 | Year + Author + Page | 严格匹配，识别同一篇 |
| 2 | Year + Author + Volume + Issue | 严格匹配 |
| 3 | DOI 匹配 | DOI 重复识别 |
| 4 | Title + Author 模糊匹配 | 拼写差异识别 |
| 5 | Title + Year 严格匹配 | 不同字段位置 |
| 6 | 人工浏览剩余可疑项 | 系统检测漏检 |

每步去重数必须记录（PRISMA-S Item 16）。

### 3.2 LLM 实现去重

```python
# 伪代码示意（实际派发去重 SubAgent 执行）
records = load_csv('search_records_*.csv')  # 全部数据库合并
dedup_step1 = match(year, author, page)
dedup_step2 = match(year, author, volume, issue)
dedup_step3 = match(doi)
dedup_step4 = fuzzy_match(title, author)
dedup_step5 = match(title, year)
remaining = manual_review(possible_duplicates)
final_records = unique_records
log_each_step_count()
```

去重 SubAgent 输出：
- `dedup_log.md`：每步去重数 + 总去重数
- `final_records.csv`：去重后唯一记录（用于 L6 筛选）

### 3.3 去重数报告（PRISMA 流程图字段）

PRISMA 流程图 Identification 阶段必含：
- Records identified from databases (n = X)
- Records identified from registers (n = X)
- Duplicate records removed before screening (n = X)

详见 SSOT-PRISMA-FLOW-DIAGRAM §2.1。

---

## 4. 引文追踪执行

### 4.1 启动时机

引文追踪在初步数据库检索 + 去重完成后启动：
- 选取已纳入研究中的核心 5-10 篇（可由 L4 阶段标记的"种子论文"）
- 对每篇做 forward + backward citation
- 新增的非重复记录加入主记录池

### 4.2 工具

| 工具 | 用途 |
|---|---|
| Semantic Scholar MCP（paper_references / paper_citations） | LLM 流程的主选 |
| Web of Science Cited Reference Search | 高质量引文 |
| Scopus | 与 Web of Science 互补 |
| Google Scholar | 补充覆盖 |
| Connected Papers / Litmaps | 视觉化探索 |

### 4.3 SubAgent 编排

```
backward_citation_agent: 处理参考文献追溯
forward_citation_agent: 处理被引追踪
（两者并行）
↓
合并新增记录 → 去重 → 主记录池
```

---

## 5. 灰色文献检索执行

### 5.1 灰色文献来源（按 L4 §2.2 列表执行）

每类来源派 1 个 SubAgent 或合并到主检索 SubAgent：
- 试验注册库：可程序化检索（API / 关键词）
- 论文与报告：手工浏览（OpenGrey / ProQuest）
- 会议摘要：手工浏览或 API 检索
- 政府报告：手工浏览
- 预印本：API 检索（bioRxiv / PsyArXiv）
- 专家咨询：电邮列表

### 5.2 灰色文献的特殊处理

- 元数据通常不完整（如无 DOI、无 abstract）
- 必须显式标注来源（Source: ClinicalTrials.gov / OpenGrey / etc.）
- 在 PRISMA-S Item 4 列出
- 灰色文献的纳入决策可能比期刊文章更严格（取决于研究质量）

---

## 6. PRISMA-S YAML 模板填写示例

完整模板参见 SSOT-PRISMA-S-TEMPLATE §3。简化示例：

```yaml
prisma_s:
  item_1_database_name:
    - name: MEDLINE
      platform: PubMed
      coverage: 1946-present
      vendor: NLM
      access_date: "2026-04-26"
    - name: PsycINFO
      platform: ProQuest
      coverage: 1872-present
      vendor: APA
      access_date: "2026-04-26"

  item_2_multi_database:
    method: "Bramer 6-step EndNote deduplication"
    total_before: 4521
    duplicates_removed: 1247
    total_after: 3274

  item_8_full_search_strategies:
    medline: |
      ("Cognitive Behavioral Therapy"[Mesh] OR "cognitive behavior* therap*"[tiab] OR "CBT"[tiab])
      AND
      ("Depressive Disorder"[Mesh] OR "depression"[tiab])
      AND
      ("Adolescent"[Mesh] OR "adolescent*"[tiab])
    psycinfo: |
      SU.EXACT("Cognitive Behavior Therapy") AND SU.EXACT("Major Depression") AND SU.EXACT("Adolescents")
    # ...

  item_9_limits:
    language: ["English", "Chinese"]
    publication_year: "2010-2026"
    study_types: ["RCT", "controlled clinical trial"]

  item_13_dates_of_searches:
    initial_search: "2026-04-26"
    update_search: "(planned 2026-10-26)"

  item_14_peer_review:
    method: "PRESS by independent SubAgent"
    reviewer: "Independent SubAgent (LLM-implemented)"
    date: "2026-04-27"
    revisions_logged: "press_review.md"

  item_15_total_records:
    medline: 1432
    psycinfo: 1876
    embase: 821
    central: 392
    total: 4521

  item_16_deduplication:
    step_1_year_author_page: 421
    step_2_year_author_volume_issue: 234
    step_3_doi: 387
    step_4_fuzzy_title_author: 142
    step_5_title_year: 53
    step_6_manual: 10
    total_removed: 1247
```

---

## 7. AI 失败防御（L5 阶段强化）

详见 review-methodology-foundations/SSOT-AI-FAILURE-DEFENSES.md §1。

systematic-review L5 必含：

### 7.1 引用幻觉防御

每条记录通过 MCP 二次验证（防 LLM 编造）：
- 用 paper_title_search 找 paperId
- 比对返回元数据与综述记录
- 不匹配 → 标记 SUSPECT → 进入复核清单

### 7.2 元数据原样传递

检索 SubAgent 必须把 MCP 返回的元数据**一字不改**传递给下游：
- 摘要不能重写或缩写
- 作者列表不能截取或翻译
- 任何"为下游方便"的预处理都禁止

### 7.3 诚实空缺优于编造

每个检索 SubAgent prompt 必含：
> 如果在指定数据库中找不到符合主题的论文，必须明示"未找到符合条件的文献"。**不允许通过推测或'按主题应该存在的论文'来补全清单**。空缺好于幻觉。

---

## 8. 严格 vs 学习模式差异

| 维度 | 严格模式 | 学习模式 |
|---|---|---|
| PRISMA-S 16 项 | 100% 填写 | 核心 8 项（Item 1, 2, 8, 9, 13, 14, 15, 16）|
| Bramer 6 步去重 | 完整 6 步 | 简化 3 步（DOI / Title+Year / 人工）|
| 引文追踪 | 必含 | 推荐 |
| 灰色文献 | 必含 ≥ 2 类 | 跳过（披露）|
| 元数据验证（MCP） | 全量验证 | 抽样 30% 验证 |

---

## 9. 自检（L5 落盘前）

主 Agent 进入 L6 前自检：

- [ ] 各数据库检索已执行，原始记录已导出
- [ ] PRISMA-S 16 项 YAML 已填写（严格模式 100%；学习模式核心 8 项）
- [ ] Bramer 6 步去重已执行，每步数已记录
- [ ] 引文追踪已执行（如严格模式）
- [ ] 灰色文献已纳入（如严格模式）
- [ ] 元数据 MCP 验证已执行，SUSPECT 已标记
- [ ] 检索 SubAgent 之间未互相引用对方产出（独立性保持）
- [ ] PRISMA 流程图 Identification 阶段字段已准备（来自 PRISMA-S Item 15-16）
