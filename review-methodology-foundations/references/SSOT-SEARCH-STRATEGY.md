---
ssot_id: SSOT-SEARCH-STRATEGY
version: 1.0.0
last_updated: 2026-04-28
authority: Decisional
layer: 1.B

references:
  hard_dependencies:
    - SSOT-REVIEW-TYPES
    - SSOT-LIFECYCLE-12-PHASES
    - SSOT-PICO-FRAMEWORKS
  boundary_partners:
    - SSOT-PRISMA-S-TEMPLATE
  weak_references:
    - SSOT-METHODOLOGY-TERMINOLOGY

cross_layer_consumers:
  - skill: field-overview-review
    stage: L4
    action: 6 阶段探索式检索（Scout → Origin/Impact → Researcher/Frontier → Merge）
  - skill: field-evolution-review
    stage: L4
    action: 5 维度检索（时间切片 / 里程碑 / 学者 / 子领域 / 完备性）
  - skill: systematic-review
    stage: L4
    action: 严格 PRISMA-S 检索 + PRESS 同行评审
  - skill: theoretical-review
    stage: L4
    action: 针对性检索（关键 + 反驳论文）
  - skill: meta-analysis
    stage: L4-L5
    action: 联合 SR 工作流 + 灰色文献 + 引文追踪
  - ssot: SSOT-PRISMA-S-TEMPLATE
    section: §1
    purpose: 检索过程文档化的 16 项字段
  - ssot: SSOT-CHINESE-CONTEXT
    section: §3
    purpose: CNKI/万方/维普 检索语法
  - ssot: SSOT-PSYCHOLOGY-SUPPLEMENTS
    section: §1
    purpose: 心理学 PsycINFO/PsycTESTS 检索字段

purpose: 综述生命周期 L4（检索策略）+ L5（检索执行）的金标准方法论。覆盖从 PICO 到关键词的转换、主题词系统、布尔逻辑、数据库选择、灰色文献、引文追踪、PRESS 同行评审、去重管理、可复现性记录、心理学专属技术、标准检索流程清单。
boundary: |
  本 SSOT 覆盖**检索策略制定与执行**（L4-L5）；不覆盖检索文档化（见 SSOT-PRISMA-S-TEMPLATE 边界伙伴）、流程图绘制（见 SSOT-PRISMA-FLOW-DIAGRAM）。
  与 SSOT-PRISMA-S-TEMPLATE 是边界伙伴：本 SSOT 给"怎么检索"，PRISMA-S 给"如何文档化检索"——两者协同，不重复。
---

# SSOT-SEARCH-STRATEGY: 检索方法论金标准

> **使用判定**：此 SSOT 在以下任一条件成立时由综述 Skill 主动加载：
> (1) 主 Agent 在 L4 阶段需要确定数据库列表 / 检索式构造方法
> (2) 派发 Search-Designer SubAgent 前作为必读
> (3) 探索式检索（FO 6 阶段 / FE 5 维度）的方法学锚点
> 不在 L4 检索阶段时，本 SSOT 不应被加载。

> **何时该读 / 读完回到哪**：
> - **何时该读**：主 Agent 在 L4 启动检索阶段读；任何阶段中发现检索覆盖率不足应回读
> - **读完回到哪**：回到本 Skill SKILL.md §3 派发 Search-Designer SubAgent → L5 检索执行 → PRISMA-S 文档化（边界伙伴跳转）

**Authority Level**: Decisional（与本表同级的 SSOT 冲突时升级用户；本表与 Layer 1.A SSOT 冲突时以 Layer 1.A 为准）
**适用阶段**：L4（检索策略制定）+ L5（检索执行）—— 详见 `SSOT-LIFECYCLE-12-PHASES.md` §阶段 4-5
**适用综述类型**：除 SSOT-REVIEW-TYPES §"叙述综述"外的全部 6 类（任何要求穷尽性的综述）

---

## 目录（TOC）

| 章节 | 标题 | 关键内容 | 行范围 |
|---|---|---|---|
| §1 | 从 PICO 到关键词的转换流程 | 5 步法（分解 → 种子 → 4 向扩展 → 主题词 → 文献抽词 → 测试） | §1.1-§1.7 |
| §2 | 主题词系统 | MeSH / APA Thesaurus / Emtree 字段语法 + 操作步骤 | §2.1-§2.4 |
| §3 | 布尔逻辑构造 | AND/OR/NOT、截词、通配、邻近 + 3 个真实可运行检索式 | §3.1-§3.5 |
| §4 | 数据库选择策略 | Bramer 2017 实证 + 心理学/医学/跨学科/中文矩阵 | §4.1-§4.4 |
| §5 | 灰色文献 9 步工作流 | CADTH "Grey Matters" + 试验注册 + 学位论文 + 预印本 | §5.1-§5.3 |
| §6 | 引文追踪 | Forward / Backward / Snowballing + TARCiS + 终止规则 | §6.1-§6.4 |
| §7 | PRESS 2015 同行评审 | 6 元素清单 + 时机 + 评审者要求 | §7.1-§7.4 |
| §8 | 去重与文献管理 | Bramer EndNote 6 步 + 工具对比 + PRISMA 数据 | §8.1-§8.3 |
| §9 | 可复现性记录 | 指向 SSOT-PRISMA-S-TEMPLATE | §9.1 |
| §10 | 心理学专属 | APA Thesaurus 字段、CNKI 检索语法、中文核心期刊 | §10.1-§10.4 |
| §11 | 标准检索流程清单 | 15 步可操作清单 + 依赖图 | §11.1-§11.16 |

---

## §1 从 PICO 到关键词的转换流程（5 步）

研究问题（已通过 SSOT-PICO-FRAMEWORKS 选定的框架变体）必须转换为可执行的检索词组才能进入 L5 检索执行阶段。

### §1.1 步骤 1：概念分解

把 PICO 框架的每个维度（如 P / I / C / O 各一）写成一个独立"概念框"。一个研究问题通常分解为 3-5 个概念框。

**操作要求**：
- 检索式中通常**不**纳入 C（Comparison）和 O（Outcome）—— 它们在标题/摘要中常被报告不一致 (Cochrane v6.5 Ch.4 §4.4.2)
- 典型 3-set structure：`P × I × Study Design`（用 AND 联结）
- 复杂综述允许加入 C / O，但必须有理由

### §1.2 步骤 2：种子词收集

每个概念框写下 **3-5 个最直接的种子词**。种子词来源：研究问题本身的词汇 + 已知核心文献的标题/摘要。

### §1.3 步骤 3：四向同义词扩展

对每个种子词做以下四向扩展：

| 方向 | 示例 | 操作 |
|---|---|---|
| **同义词 / 近义词** | treatment, intervention, therapy, management | 翻同义词典、在数据库中检查相似度 |
| **缩写 / 全称** | CBT ↔ Cognitive Behavioral Therapy；ASD ↔ Autism Spectrum Disorder | 全称 + 缩写都纳入 |
| **英美拼写差异** | randomi**z**ed / randomi**s**ed；behavio**r** / behavio**u**r；anaesth / anesth；orthopaed / orthoped | 必须包含两种拼写 |
| **单复数 / 词形** | child, children, childhood | 用截词 `child*` 覆盖 |
| **历史命名变化** | 阿斯伯格 Asperger ↔ ASD 分类；MDD ↔ Major Depression | 包括早期与新术语 |
| **作者学派术语差异** | Schizophrenia ↔ Psychotic disorder；Mindfulness ↔ MBSR ↔ MBCT | 跨学派术语 |

(EXPERT_D §1.3)

### §1.4 步骤 4：主题词查找

每个概念把种子词带入 MeSH / APA Thesaurus / Emtree（详见 §2），记下：
- 规范主题词（preferred term）
- 上位词（broader terms）
- 下位词（narrower terms）
- 相关词（related terms）
- Scope Note（定义和适用范围）

### §1.5 步骤 5：相关文献抽词

在数据库找 3-5 篇最相关的高被引文献，浏览：
- author keywords
- 数据库 indexing terms (MeSH/Emtree/APA SH)
- abstract 中反复出现的术语

补充被前 4 步遗漏的同义词。这一步常发现"现实使用"的术语（与"教科书定义"不同）。

### §1.6 步骤 6：检索测试与平衡

每个概念组单独跑命中数测试：
- 命中过少（< 50） → 补词
- 命中爆炸（> 100,000） → 用更精确限定（短语化、字段限定）
- 关键 metric：命中数应与该领域文献量匹配

**Recall vs Precision 权衡** (Cooper 5e Ch.3 line 1502, Cochrane v6.5 §4.4.3)：
- **Recall**（敏感度，sensitivity）= relevant retrieved / all relevant
- **Precision** = relevant retrieved / all retrieved
- **Cochrane 立场**：maximize sensitivity，striving for reasonable precision —— 不优化 precision
- 实战权衡：8 小时筛选 500-1000 abstracts → high yield + low precision 是 acceptable trade-off

### §1.7 真实示例：PICO 概念扩展

研究问题："认知行为疗法对青少年抑郁症的效果"

| 概念 | PICO | 同义词组（自由文本 + 规范主题词） |
|---|---|---|
| **P** | 青少年 | adolesc*, teen*, youth, youngster, teenager*, "young people", junior*；**MeSH**: "Adolescent"[MeSH]；**APA**: "Adolescence"/exp |
| **I** | CBT | "cognitive behavio?r* therapy", "cognitive-behavio?ral therapy", CBT, "cognitive therapy", "behavio?r therapy"；**MeSH**: "Cognitive Behavioral Therapy"[MeSH]；**APA**: "Cognitive Behavior Therapy"/exp |
| **C** | 等待对照/常规治疗/安慰剂 | "wait*list*", "treatment as usual", TAU, placebo, "usual care", control* |
| **O** | 抑郁 | depress*, "major depressive disorder", MDD, dysthymi*, "depressive symptom*"；**MeSH**: "Depression"[MeSH] OR "Depressive Disorder"[MeSH]；**APA**: "Major Depression"/exp |

(EXPERT_D §1.3 真实示例 1)

---

## §2 主题词系统：MeSH / APA Thesaurus / Emtree

主题词系统（controlled vocabulary）+ 自由文本（free text）**必须并用**（Cochrane MECIR Box 4.4.c / C33 Mandatory）—— 不能仅 controlled vocabulary，也不能仅 free text。

### §2.1 MeSH（Medical Subject Headings, PubMed/MEDLINE）

#### §2.1.1 树结构

MeSH 由 NLM 维护，组织为 16 个主分支（A 解剖学—Z 地理）。心理学综述最相关分支：
- **F. Psychiatry and Psychology**
- **C. Diseases**（含 Mental Disorders 子分支）

每个 MeSH 词在树中有"tree number"（例 "Depression" = F01.470.305）。

#### §2.1.2 PubMed 字段语法

| 操作 | 语法 | 行为 |
|---|---|---|
| 基础搜索 | `"Depression"[MeSH]` 或 `"Depression"[mh]` | 默认含爆炸（包含下位词） |
| 禁用爆炸 | `"Depression"[MeSH:NoExp]` 或 `"Depression"[mh:noexp]` | 仅本词 |
| Major Topic | `"Depression"[MAJR]` | 仅当本词被索引为主题时 |
| 副主题词 | `"Depression/therapy"[MeSH]` 或 `"Depression/dt"[MeSH]` | 主题词 + 限定方面 |
| Major + 不爆炸 | `"Depression"[MAJR:NoExp]` | 主题且仅本词 |
| 副主题词独立 | `"therapy"[Subheading]` | 跨所有主题词的"therapy"副 |

(EXPERT_D §2.1.2)

#### §2.1.3 高频副主题词（Subheadings）速查

```
ad - Administration & Dosage    co - Complications        et - Etiology
ae - Adverse Effects            cn - Congenital           ge - Genetics
an - Analysis                   dh - Diet Therapy         hi - History
bi - Biosynthesis               di - Diagnosis            im - Immunology
bl - Blood                      du - Diagnostic Use       in - Injuries
ch - Chemistry                  dt - Drug Therapy         is - Isolation & Purification
cl - Classification             ed - Education            me - Metabolism
                                ep - Epidemiology         mt - Methods
mi - Microbiology               nu - Nursing              pa - Pathology
mo - Mortality                  ph - Physiology           pc - Prevention & Control
or - Organization & Admin.      px - Psychology           rh - Rehabilitation
                                                          sn - Statistics & Numerical Data
                                                          th - Therapy
```

副主题词树结构：`/therapy` 爆炸时含 `/drug therapy`、`/diet therapy`、`/radiotherapy`。禁用副词爆炸需用 `[Mesh:NoExp]` 单独限定。

#### §2.1.4 MeSH Database 操作流程（8 步）

1. 进入 PubMed 主页 → 底部 "MeSH Database"
2. 输入种子词（如 "depression"）→ 进入主题词页
3. 阅读 **Scope Note** 确认与你的概念匹配
4. 查看 **Tree Hierarchy** → 判断是否需上调到更广义词
5. 选 Subheadings → 勾选相关副主题词
6. 决定是否 "Restrict to MeSH Major Topic"
7. 决定是否 "Do not include MeSH terms found below this term"（默认含爆炸）
8. "Add to search builder" → "Search PubMed"

#### §2.1.5 MeSH 的两个时滞陷阱

| 陷阱 | 描述 | 应对 |
|---|---|---|
| **新主题词时滞** | MeSH 不回溯。某主题词 2017 年新设，2016 年及之前文献不带此主题词 | 必须**结合自由文本** |
| **索引时滞** | 新文献被索引带 MeSH 通常需 1-3 月 | 最新文献需用 free text 补 |

### §2.2 APA Thesaurus / Thesaurus of Psychological Index Terms（APA PsycInfo）

详见 §10.1（心理学专属字段表）。

### §2.3 Emtree（Embase）

#### §2.3.1 与 MeSH 的关键差异

| 维度 | MeSH | Emtree |
|---|---|---|
| 主题词数 | ~30,000 | ~80,000 |
| 默认爆炸 | PubMed 自动 | **Embase 默认爆炸** |
| 药物/化学品/商品名/设备 | 较少 | **31,000+ 详细** |
| 索引深度 | 仅标题 + 摘要 | **完整论文索引** |

#### §2.3.2 Emtree 检索语法

| 语法 | 含义 | 示例 |
|---|---|---|
| `'depression'/exp` | 爆炸（含下位词） | 检索抑郁及所有具体类型 |
| `'depression'/de` | 仅本词（不爆炸） | 仅检索 "depression" 本词 |
| `'depression'/mj` | Major Focus | 仅作主要主题时 |
| `'depression'/exp/mj` | 爆炸 + Major | 含下位词且作主要主题 |
| `'depression'/br` | Broad（爆炸 + 全字段自由文本） | 最广搜索 |
| `'depression':ti` | 标题字段 | 限定标题 |
| `'depression':ab` | 摘要字段 | 限定摘要 |
| `'depression':ti,ab,kw` | 标题 + 摘要 + 关键词 | 自由文本最常用 |
| `chronic NEAR/3 pain` | 邻近无序 | retrieves chronic pain, chronic pelvic pain |
| `chronic NEXT/1 pain` | 邻近有序 | retrieves chronic pain |
| `behavio*r*` | 截词 | behavior, behaviour |
| `wom?n` | 单字符通配 | woman, women |

(EXPERT_D §2.3.2)

### §2.4 三大主题词系统对比

| 维度 | MeSH | APA Thesaurus | Emtree |
|---|---|---|---|
| 数据库 | PubMed/MEDLINE | APA PsycInfo | Embase |
| 维护者 | NLM | APA | Elsevier |
| 主题词数 | ~30,000 | ~9,000+ | ~80,000 |
| 默认爆炸（OVID） | 需 `exp` | 需 `exp`（**与 MeSH 不同**） | 默认 `/exp` |
| 默认爆炸（PubMed/EBSCO） | 自动爆炸 | 视配置 | n/a |
| 副主题词 | 78 个标准 Subheadings | 无（用 PO/AG/CC 等代替） | 有，类似 MeSH |
| Major 标记 | `[MAJR]` | `.df.` 或 `MAJOR=Y` | `/mj` |
| 心理学覆盖 | F 分支（中等） | **全面、最深** | 弱（药物/医学为主） |
| 更新频率 | 每年 | 每年 | 每周 |
| 索引时滞 | 1-3 月 | 较快 | 1 周内 |

---

## §3 布尔逻辑构造

### §3.1 核心运算符

| 操作符 | 作用 | 用途 |
|---|---|---|
| **AND** | 缩窄；不同概念组之间 | 同时含两个概念的记录 |
| **OR** | 拓宽；同概念内同义词之间 | 含任一同义词的记录 |
| **NOT** | 排除；高风险慎用 | 排除指定词的记录 |

**层级原则**：括号 `( ... )` 优先 → NOT → AND → OR。复杂查询必须显式括号。

**MECIR 强制**（Cochrane v6.5 MECIR Box 4.4.b / C32 Mandatory）：
- 用 main concepts of review（PICO + study design）结构化
- AND/OR 正确使用
- **AVOID NOT operator** —— `depression NOT bipolar` 会排除"比较抑郁与双相"的研究

### §3.2 截词、通配符、短语、邻近

不同平台的语法差异：

| 操作 | OVID | EBSCO | PubMed | Embase | Web of Science | Scopus |
|---|---|---|---|---|---|---|
| 末位截词 | `child$` 或 `child*` | `child*` | `child*` | `child*` | `child*` | `child*` |
| 限定截位数 | `child$1` | `child*` | `child*` | `child?` | n/a | n/a |
| 单字符通配 | `wom#n` 或 `?` | `wom#n` 或 `?` | n/a | `wom?n` | `wom?n` | `wom?n` |
| 短语精确 | 自动短语化 | `"phrase"` | `"phrase"` | `'phrase'` 或 `"phrase"` | `"phrase"` | `{phrase}`(精确) 或 `"phrase"`(宽松) |
| 邻近无序 N 词 | `adj3` | `N3` | n/a | `NEAR/3` | `NEAR/3` | `W/3` |
| 邻近有序 N 词 | `adj` 类 | `W3` | n/a | `NEXT/3` | n/a | `PRE/3` |

**陷阱**：
- PubMed **不支持邻近搜索**（仅 phrase）
- 截词时不能再短语化：`"depress*"` 在 PubMed 失效
- 截至 3 字符以下的截词易过度命中（`stat*` 命中 stationary, statistic, status, statue）

### §3.3 限定符与过滤器（Limits/Filters）

每数据库独立限定语法：

**PubMed**：`AND english[la]`、`AND humans[mh]`、`AND ("2015"[PDAT] : "2026"[PDAT])`、`AND randomized controlled trial[pt]`

**OVID Medline**：`limit X to (english language and humans and yr="2015 -Current" and "all randomized controlled trials")`

**APA PsycInfo OVID**：`limit X to (peer reviewed journal and english language and "200 adolescence <13 to 17 yrs>" and human)`

**EBSCO**：用界面勾选或 `AND PT (Journal Article) AND LA (English) AND DT 20150101-`

**Embase**：`AND [english]/lim AND [humans]/lim AND [2015-2026]/py`

**Web of Science**：`AND PY=2015-2026 AND LA=English AND DT=Article`

**Scopus**：`AND PUBYEAR > 2014 AND LANGUAGE(english) AND DOCTYPE(ar)`

### §3.4 三个真实可运行检索式范例

#### §3.4.1 范例 1：PubMed 完整检索式（MEDLINE）

研究问题："认知行为疗法对青少年抑郁症的效果"

```
1. "Depression"[MeSH] OR "Depressive Disorder"[MeSH] OR depress*[Title/Abstract]
   OR "major depressive disorder"[Title/Abstract] OR MDD[Title/Abstract]
   OR dysthymi*[Title/Abstract]

2. "Cognitive Behavioral Therapy"[MeSH]
   OR "cognitive behavior* therapy"[Title/Abstract]
   OR "cognitive behaviour* therapy"[Title/Abstract]
   OR "cognitive-behavior* therapy"[Title/Abstract]
   OR "cognitive-behaviour* therapy"[Title/Abstract]
   OR CBT[Title/Abstract]
   OR "behaviour therapy"[Title/Abstract]
   OR "behavior therapy"[Title/Abstract]

3. "Adolescent"[MeSH] OR adolescen*[Title/Abstract] OR teen*[Title/Abstract]
   OR youth[Title/Abstract] OR "young people"[Title/Abstract]
   OR teenager*[Title/Abstract] OR juvenile*[Title/Abstract]

4. "Randomized Controlled Trial"[Publication Type]
   OR "Controlled Clinical Trial"[Publication Type]
   OR randomi*[Title/Abstract] OR placebo[Title/Abstract]
   OR "wait list*"[Title/Abstract] OR "waitlist*"[Title/Abstract]
   OR "treatment as usual"[Title/Abstract] OR TAU[Title/Abstract]

5. #1 AND #2 AND #3 AND #4

6. #5 AND ("2010/01/01"[Date - Publication] : "2026/04/26"[Date - Publication])

7. #6 AND english[Language]
```

每行命中数应记录。最终式（line 7）即纳入候选。(EXPERT_D §3.4 范例 1)

#### §3.4.2 范例 2：APA PsycInfo（OVID 平台）真实检索式

来自新西兰 Hub 网站 (Applied Behavior Analysis for Autism, 2008) 的真实示例：

```
Database: PsycINFO <1967 to current>
Search Strategy:
1. autism/ or aspergers syndrome/ or autistic thinking/        (13411)
2. pervasive developmental disorders/                          (1567)
3. (pdd or asd).tw.                                            (2128)
4. autis$.ti,ab.                                               (16146)
5. asperger$.ti,ab.                                            (1607)
6. kanner$.ti,ab.                                              (261)
7. rett$.ti,ab.                                                (548)
8. rett syndrome/                                              (372)
9. or/1-8                                                      (concepts: Autism)

10. applied behavio$ analysis.tw.                              (63)
11. aba.tw.                                                    (2060)
12. (home-based adj6 (behavio$ or intervention or treatment or
    program$ or education)).tw.                                (745)
13. intervention program$.tw.                                  (3603)
14. (behavio$ adj1 (intervention or technique or treatment or
    support or modification)).tw.                              (5251)
15. applied behavio$.tw.                                       (88)
16. (functional adj (analysis or assessment)).tw.              (9021)
17. or/10-16                                                   (concepts: ABA)

18. exp treatment outcomes/                                    (16936)
19. treatment effectiveness evaluation/                        (10493)
20. ((treatment or therap$ or intervention or program$ or
    education or behavio$) adj2 (outcome$ or evaluation$)).tw. (34769)
21. or/18-20                                                   (concepts: Outcomes)

22. 9 and 17 and 21
23. limit 22 to (english language and yr="1998 - Current" and human)
24. limit 23 to all journals
```

**OVID 语法要点**：
- `/` 后跟主题词代表 PsycInfo Subject Heading（**默认不爆炸**）；爆炸用 `exp X/`
- `.ti.` 限定 Title；`.ab.` 限定 Abstract；`.ti,ab.` 同时限两字段
- `.tw.` = Textword 别名（=TI,AB,ID,TC 综合）
- `$` 是 OVID 截词符（PsycInfo 上 `*` 也可用）
- `adj` = 邻近无序；`adj6` 表示 6 词内
- `or/9-16` = OVID 简写（line 9 OR line 10 OR ... OR line 16）

(EXPERT_D §3.4 范例 2)

#### §3.4.3 范例 3：CNKI（中文心理学综述）真实检索式

研究问题："正念干预对中国大学生焦虑的效果"

```
专业检索式：
((SU=正念 OR SU=冥想 OR SU=mindfulness) AND
 (SU=焦虑 OR SU=焦虑障碍 OR SU=焦虑症) AND
 (SU=大学生 OR SU=本科生 OR KY=高校学生)) AND
 (CLC=B84% OR CLC=R395 OR CLC=G44%) AND
 PT BETWEEN ('2015-01-01','2026-04-26') AND
 (HX=Y OR SI=Y)
```

**CNKI 语法要点**（详见 §10.4）：
- `SU=` = 主题（含篇名+关键词+摘要）
- `KY=` = 关键词
- `CLC=` = 中图分类号；`B84%` 模糊匹配 B84 心理学下所有子类
- `HX=Y` = 限核心期刊；`SI=Y` = 限 SCI 收录刊
- `%` 模糊匹配；`'`（单引号）短语精确
- AND / OR / NOT 大写

(EXPERT_D §10.4.4)

#### §3.4.4 (附加) 范例 4：Embase（GAD/SSRI）

研究问题："5-羟色胺再摄取抑制剂对成人广泛性焦虑症的疗效"

```
1. 'generalized anxiety disorder'/exp                          (35,217)
2. ('generalized anxiety' OR 'generalised anxiety'
   OR GAD):ti,ab,kw                                            (12,084)
3. 'anxiety disorder'/de                                       (89,332)
4. #1 OR #2 OR #3                                              (concept: GAD)

5. 'serotonin uptake inhibitor'/exp                            (89,043)
6. (SSRI OR SNRI OR 'selective serotonin reuptake inhibitor*'
   OR 'serotonin reuptake inhibitor*' OR fluoxetine OR sertraline
   OR paroxetine OR citalopram OR escitalopram OR fluvoxamine
   OR venlafaxine OR duloxetine):ti,ab,kw                      (152,981)
7. #5 OR #6                                                    (concept: SSRI/SNRI)

8. ('randomized controlled trial'/de OR 'randomization'/de
   OR 'double blind procedure'/de OR 'placebo'/de)
9. (random* OR placebo* OR 'double blind' OR RCT):ti,ab,kw
10. #8 OR #9                                                   (concept: RCT)

11. #4 AND #7 AND #10
12. #11 AND [adult]/lim AND [english]/lim
13. #12 AND [2010-2026]/py
14. #13 NOT ('animal'/exp NOT ('animal'/exp AND 'human'/exp))
```

**Embase 语法要点**：`'term'/exp` Emtree 爆炸；`/de` 仅本词；`:ti,ab,kw` 限标题/摘要/关键词；`[english]/lim`、`[2010-2026]/py` 限定符；排除动物研究的标准做法 `NOT ('animal'/exp NOT ('animal'/exp AND 'human'/exp))`。

(EXPERT_D §3.4 范例 3)

### §3.5 常见检索错误清单

来自 PRESS 2015 + Salvador-Oliván et al. 2019：

1. **截词位置错误**：`hyperten*[mesh]` 在 PubMed **无效**（MeSH 字段不能截词）
2. **短语 + 截词冲突**：`"depress* care"` 不会作为短语处理；`"depression care"` 才能
3. **概念漏接**：写了同义词但忘记 AND 联合不同概念
4. **括号缺失**：`A OR B AND C` 默认是 `A OR (B AND C)`
5. **NOT 误用**：`depression NOT bipolar` 排除了"比较抑郁与双相"研究
6. **拼写英美差异**：仅写 `randomized`，漏 `randomised`
7. **复数/单数**：仅写 `child`，漏 `children`（应用截词）
8. **限定符冲突**：在 OVID 用 `[mesh]`（PubMed 语法）会失效
9. **副主题词错位**：`Depression/dt` 有效；`Depression dt`（无斜杠）无效
10. **过滤器错配**：用了 SIGN systematic review filter 但只用其中一行
11. **行号引用错误**：`#3 AND #5`，但 #3 已被覆盖
12. **AND/OR 概念错位**：`(depression AND CBT) OR (depression AND adolescent)` 漏交叉
13. **截词过宽**：`stat*` 命中不相关词
14. **截词过窄**：`depressi*` 漏了 `depressed`
15. **大小写问题**：MeSH 主题词不区分；EBSCO 字段标签需大写

(EXPERT_D 附录 A)

---

## §4 数据库选择策略

### §4.1 Bramer et al. 2017 的实证基础

Bramer et al. 2017（*Syst Rev* 6:245）评估 58 篇已完成系统综述的纳入文献分布，给出最优数据库组合的实证答案：

| 组合 | 召回率 | 性价比 |
|---|---|---|
| **单一数据库永远不足**（最佳单数据库 Embase） | ~70-79% | 不推荐 |
| **两库**（Embase + MEDLINE） | ~81% | 偏低 |
| **三库**（Embase + MEDLINE + Google Scholar） | ~92% | 可接受最低 |
| **四库（推荐）**（Embase + MEDLINE + Google Scholar + Web of Science） | ~98% | 推荐 |
| 加 PubMed（不带过滤的最新版） | +2-3% | 取最近 1-3 月文献 |

**对心理学综述的扩展**：在 Bramer 框架基础上，**APA PsycInfo 不可替代** —— 它对心理学独家文献覆盖率约 1/3 不在 MEDLINE/Embase 中。

### §4.2 Cochrane 强制最低组合

Cochrane Handbook v6.5 Ch.4 的 MECIR 强制条款：

| 数据库 | 强制度 | 内容（Feb 2024） | 接口 |
|---|---|---|---|
| **CENTRAL**（Cochrane Central Register） | **C24 Mandatory** | 200 万 + RCT records | Cochrane Library |
| **MEDLINE** | **C24 Mandatory** | 3000 万 + records, 5000+ journals, 1946- | PubMed/Ovid/EBSCO/ProQuest |
| **Embase** | **C24 Mandatory** if accessible | 4000 万 + records, 8000+ journals, 1947- | embase.com/Ovid/ProQuest |
| **CINAHL** | **C25 Highly desirable** | 护理交叉 | EBSCO |
| **APA PsycInfo** | **C25 Highly desirable**（心理学综述） | 心理学全 | OVID/EBSCO/ProQuest |
| **ClinicalTrials.gov + WHO ICTRP** | **C27 Mandatory** | 试验注册（**两者都搜**） | 各官网 |

(Cochrane v6.5 Ch.4 §4.3.1, MECIR Box 4.3.a-d)

**关键事实**：
- MEDLINE alone 不足
- Embase 现 includes all MEDLINE records
- CENTRAL 含 records 来自 MEDLINE + Embase + CINAHL Plus + Australasian Medical Index + KoreaMed + ClinicalTrials.gov + WHO ICTRP

### §4.3 心理学综述数据库矩阵（按主题型）

| 综述主题 | 必备数据库 | 强烈建议补充 | 视情况补充 |
|---|---|---|---|
| **临床心理学**（治疗、心理障碍） | APA PsycInfo + MEDLINE/PubMed | Embase + Cochrane CENTRAL + Web of Science | CINAHL（护理交叉） |
| **教育心理学** | APA PsycInfo + ERIC | Web of Science（SSCI） | Scopus + ProQuest Education |
| **认知/实验心理学** | APA PsycInfo + Web of Science | Scopus + PubMed | PsycARTICLES（全文） |
| **发展心理学**（儿童/青少年） | APA PsycInfo + MEDLINE | Web of Science + ERIC | Sociological Abstracts |
| **社会心理学** | APA PsycInfo + Sociological Abstracts | Web of Science（SSCI） | Communication Abstracts |
| **健康/行为医学** | APA PsycInfo + MEDLINE + Embase | Cochrane CENTRAL + CINAHL | Web of Science |
| **神经心理学/认知神经** | APA PsycInfo + MEDLINE + Embase | Web of Science | Scopus |
| **组织/工业心理学** | APA PsycInfo + Business Source | Web of Science | ABI/Inform |
| **运动心理学** | APA PsycInfo + SPORTDiscus | MEDLINE + Web of Science | n/a |
| **质性心理学研究** | APA PsycInfo + CINAHL | Sociological Abstracts | n/a |
| **中文心理学综述** | CNKI + 万方 | CSSCI + APA PsycInfo（中外对照） | 维普 |

(EXPERT_D §4.2)

### §4.4 数据库特性速查（系统综述常用）

| 数据库 | 主题侧重 | 主题词系统 | 时间覆盖 | 平台 | 特点 |
|---|---|---|---|---|---|
| **MEDLINE** | 生物医学 | MeSH | 1946- | PubMed/OVID/EBSCO | 免费（PubMed） |
| **APA PsycInfo** | 心理学/行为科学 | APA Thesaurus | 1887- | OVID/EBSCO/ProQuest | 心理学最全 |
| **Embase** | 生物医学（含药学） | Emtree | 1947- | embase.com/OVID | 含 95% MEDLINE 内容 + 独家欧洲会议 |
| **Cochrane CENTRAL** | RCT 注册库 | n/a | 1996- | cochranelibrary.com | 试验/综述专用 |
| **Web of Science Core** | 跨学科（含 SSCI） | 无控制词表 | 1900- | webofscience.com | 引文追踪强 |
| **Scopus** | 跨学科 | 无控制词表 | 1788- 部分 | scopus.com | 与 WoS 重叠 ~99%；含会议论文多 |
| **CINAHL** | 护理/相关健康 | CINAHL Subject Headings | 1981- | EBSCO | 心理护理交叉用 |
| **ERIC** | 教育 | ERIC Thesaurus | 1966- | EBSCO/ProQuest | 教育心理用 |
| **Sociological Abstracts** | 社会学 | Sociological Thesaurus | 1952- | ProQuest | 社会心理交叉 |
| **PsycARTICLES** | APA 期刊全文 | APA Thesaurus | 1894- | OVID/EBSCO | 仅 APA 自家期刊 |
| **PsycTESTS** | 心理学测量工具 | 自有索引 | 1910- | OVID/EBSCO | 量表与施测工具 |
| **Google Scholar** | 跨学科 | 无 | 不定 | scholar.google.com | 召回高、不可复现、噪音大 |
| **CNKI（中国知网）** | 中文 | 中图分类 | 1915- | cnki.net | 中文最全 |
| **万方** | 中文 | 中图分类 | 1988- | wanfangdata.com.cn | 中文学位论文优势 |
| **CSSCI** | 中文社科引文 | n/a | 1998- | 南京大学 | 中文 SSCI 类似 |

**单数据库覆盖率风险**（Bramer 系统研究证据）：
- 单 PubMed：心理学相关综述召回 64-71%
- 单 APA PsycInfo：心理学综述 70-78%；医学综述 30-40%
- 单 Embase：医学综述 70-79%；心理学 40-50%
- 单 Google Scholar：65-72%（但前 200 条与可复现性极差）

**结论**：心理学系统综述至少需 **3 库组合**（APA PsycInfo + MEDLINE + Web of Science 或 Scopus）。要达 PRISMA 推荐的高召回率，4 库组合更安全。

---

## §5 灰色文献检索 9 步工作流

### §5.1 灰色文献的范畴

灰色文献 = 未经传统出版但具学术价值的内容。**纳入灰色文献能减少出版偏倚**（出版偏倚：阴性结果发表率显著低于阳性）（Cooper 5e Ch.3 line 1364-1368）。

| 类型 | 重要数据库/资源 |
|---|---|
| **学位论文** | ProQuest Dissertations & Theses Global、OATD（Open Access Theses and Dissertations）、EBSCO Open Dissertations、NDLT、CRL、CNKI 中国博硕士、万方 |
| **会议论文/摘要** | Web of Science Conference Proceedings Citation Index、Scopus 会议、ACM DL、IEEE Xplore、SlideShare、FigShare、Zenodo |
| **预印本** | PsyArXiv（心理学）、bioRxiv、medRxiv、SSRN、ResearchSquare、arXiv |
| **政府/机构报告** | NIH 报告库、NIHR、CDC、WHO、National Academies、CRD（York）、AHRQ |
| **临床试验注册** | ClinicalTrials.gov、ISRCTN、EU CTR、ANZCTR、ChiCTR、WHO ICTRP |
| **综述方案注册** | PROSPERO、OSF Registry、Cochrane（综述方案） |
| **机构知识库** | OpenDOAR（开放期刊目录）、CORE.ac.uk |
| **政策文献** | OpenGrey（截至 2020 关闭，但归档可用）、GreyNet International、Public Health Grey Literature Database |
| **专业组织报告** | APA Reports、SRCD、Society for Personality and Social Psychology |

### §5.2 9 步工作流（CADTH "Grey Matters" 方法）

CADTH 提出的"Grey Matters: A Practical Tool for Searching Health-Related Grey Literature" 工作流 —— 按列表逐一搜索：

| 步 | 类型 | 资源 | 操作要点 |
|---|---|---|---|
| **1** | 学位论文 | ProQuest D&T Global, OATD, NDLT, EBSCO Open Dissertations, CNKI 博硕士 | 心理学限定 `SU.exact("Psychology")` |
| **2** | 试验注册 | ClinicalTrials.gov, ISRCTN, EU CTR, WHO ICTRP, ANZCTR, ChiCTR | **MECIR C27 Mandatory：必搜 ClinicalTrials.gov + WHO ICTRP**；不要按 trial status 限制 |
| **3** | 方案注册 | PROSPERO, OSF Registry, Cochrane | **L4 阶段**必查 PROSPERO 是否已存在同主题方案 |
| **4** | 政府/HTA 报告 | NIH, AHRQ, CADTH, NIHR/CRD, WHO, CDC | 按机构网站 |
| **5** | 专业组织 | APA, SRCD, SPSP, SRA, AERA, AECT | 行业大会程序 |
| **6** | 预印本 | PsyArXiv（心理学）, bioRxiv, medRxiv, SSRN | 注意：投稿前需查最新 peer-reviewed 版 |
| **7** | 会议论文 | Web of Science CPCI, Scopus 会议, 协会大会程序 | 最近 5-10 年 |
| **8** | 专题搜索引擎 | MedNar（医学）, OpenMD, GreyNet, Bielefeld Academic Search Engine | 跨库联合 |
| **9** | 专家咨询/作者邮件 | 联系 5-10 位领域专家 | 索取未发表数据；mass solicitation 邮件含 6 元素：自我介绍 + 研究主题 + 为什么需要 + 报销承诺 + 分享最终报告 + 致谢 (Cooper 5e Ch.3 line 1250-1258) |

**每步必须记录**：搜索词、数据库 URL、检索日期、检索者、结果数（详见 SSOT-PRISMA-S-TEMPLATE）。

### §5.3 关键资源细节

#### §5.3.1 PROSPERO（综述方案注册）

- URL: https://www.crd.york.ac.uk/prospero/
- **L4 阶段强制**：在开始综述前**必须先查 PROSPERO 看是否已存在同主题方案**
- 检索：基础关键词 + 高级筛选（review type, status, year）
- 输出：CSV 下载，注明记录 ID

#### §5.3.2 ClinicalTrials.gov

- URL: https://clinicaltrials.gov/expert-search
- 高级搜索字段：Condition or Disease, Other Terms, Intervention/Treatment, Sponsor, Status
- 字段限定：`AREA[Condition] depression`、`AREA[Intervention] CBT`、`AREA[Phase] (Phase 2 OR Phase 3)`
- 导出：CSV、XML、纯文本
- **MECIR 提示**：不要 limit by trial status / phase（数据经常 inaccurate）

#### §5.3.3 WHO ICTRP

- 整合 17+ 国家级试验注册库
- 关键词搜索；不支持复杂布尔
- 检索结果含 ClinicalTrials.gov、ISRCTN、EU CTR、ChiCTR 等子库

#### §5.3.4 Google Scholar 在系统综述中的角色

**正确定位**：补充而非主源。

- **优点**：召回率高（~65-72%）；含灰色文献；易上手
- **缺点**：算法不透明、结果不可复现（同关键词不同时间不同结果）、无完整字段限定、检索无法导出完整记录
- **使用规则**（Haddaway et al., 2015）：
  1. 仅用前 200-300 条记录（之后召回快速衰减）
  2. 关键词组合简单化（不要超过 3 个 OR 组）
  3. 用引号严格限制短语
  4. 记录检索日期 + 用 Publish or Perish 工具导出
  5. 在报告中注明 GS 仅作补充

#### §5.3.5 Cochrane Regulatory Sources（§4.3.4）

Cochrane 推荐搜：
- **CSRs**（Clinical Study Reports）：FDA, EMA, TGA, Health Canada, PMDA
- **EU Clinical Trials Register, EUDAMED, Drugs@FDA**
- **RIAT 倡议**（Restoring Invisible and Abandoned Trials, Doshi et al 2013）：可重新发表 mis-reported / unpublished 试验数据

---

## §6 引文追踪（Citation Chasing）

### §6.1 三种基本方法

| 方法 | 别名 | 起点 | 工具 |
|---|---|---|---|
| **Backward citation chasing** | 参考文献追踪、reference list checking、footnote chasing | 种子文献 → 看其引用 | Scopus, Web of Science 引文链接；CitationChaser |
| **Forward citation chasing** | 被引追踪、cited-by searching | 种子文献 → 看谁引用它 | Web of Science, Scopus, Google Scholar；CitationChaser |
| **Snowballing** | 雪球 | 反复迭代 backward + forward | 同上 + Connected Papers, Litmaps |

**间接引文追踪**（Hirt et al. 2023 TARCiS 定义）：
- **Co-citation**：与种子文献共同被某文献引用的文献（共被引）
- **Bibliographic coupling**：与种子文献共同引用某些文献的文献（文献耦合）
- **Co-citing**：引用了种子文献的文献也引用过的其他文献

### §6.2 工具与平台

#### §6.2.1 CitationChaser（推荐主力）

- 开发者：Haddaway, Grainger, Gray (2022, *Res Syn Methods* 13:533-545)
- 网址：https://estech.shinyapps.io/citationchaser/
- 数据源：Lens.org（含 Crossref、Microsoft Academic 历史数据、PubMed）
- 输入：DOI 列表 / RIS 文件 / 标题
- 输出：RIS 文件（含 backward + forward 双向）
- 优点：免费、透明、可复现、含 R 包 `citationchaser`
- 限制：依赖 Lens.org，对于 2022 年后内容覆盖会延后

#### §6.2.2 Web of Science / Scopus / Google Scholar

| 平台 | 优点 | 缺点 |
|---|---|---|
| **Web of Science** "Cited Reference Search" | 精确、可重现；输出格式标准化 | 订阅制；仅覆盖 WoS 收录期刊 |
| **Scopus** "Cited by" | 易用 | 订阅制；与 WoS 重叠但子集略不同 |
| **Google Scholar** "Cited by" | 免费、覆盖最广（含灰色文献） | 不可复现、含较多无关引用 |

**推荐组合**：WoS + Scopus + GS 三选作 forward chasing（Hirt et al. 2023 推荐）。

#### §6.2.3 可视化引文工具

- **Connected Papers**（connectedpapers.com）：以种子文献为中心生成相似度图
- **Litmaps**（litmaps.com）：基于 OpenAlex；支持自动监测新引用
- **Inciteful**（inciteful.xyz）：分析多个种子文献的共引网络
- **VOSviewer / CitNetExplorer**：本地软件；可视化共被引网络
- **Research Rabbit**（researchrabbit.ai）：智能推荐相似文献

### §6.3 执行流程（Hirt et al. 2023 TARCiS Recommendation）

1. **确定种子集**：通常是**纳入综述的核心文献集**（数据库检索 + 筛选剩余的 included studies）
2. **Backward chasing**：每篇种子的所有参考文献入候选库
3. **Forward chasing**：用 WoS + Scopus + GS 至少 **2 个独立引文库**做被引追踪
4. **去重 + 与已纳入合并**
5. **筛选**：用相同纳入/排除标准筛选新候选
6. **迭代**（可选）：将新纳入文献作为新种子重复 1-5
7. **终止条件**（详见 §6.4）

### §6.4 终止规则

#### §6.4.1 何时不该做引文追踪

- 主题极新（< 5 年）：参考文献池太小，价值低
- 主题极散（如方法学综述跨多领域）：被引追踪噪音过大
- 数据库检索召回已极高（> 99%）：边际收益低于成本

#### §6.4.2 量化终止规则（Briscoe et al. 2020）

来自 Briscoe S, Bethel A, Rogers M (2020) *Conduct and reporting of citation searching in Cochrane systematic reviews*：

- Cochrane 综述中位数：每综述用 backward + forward 各 1 轮
- **最佳实践：2 轮迭代**，第 2 轮新增纳入数 < 第 1 轮 20% 时停止
- Cooper 5e Ch.3 line 1556 决策规则：边际收益递减时（新研究不再产出）+ 完整性自评（已覆盖 4 类源）

---

## §7 PRESS 2015 同行评审

PRESS（Peer Review of Electronic Search Strategies）2015 由 McGowan et al. 在 *J Clin Epidemiol* 75:40-46 发布，是检索式同行评审的循证标准。

**Cochrane 立场**（v6.5 Ch.4 §4.4.8 强烈推荐）：
- All Cochrane reviews 应当 **PRESS-reviewed before searches run**
- Reviewer 应当是 senior information specialist who **didn't develop** the original strategy
- 用 PRESS Evidence-Based Checklist（McGowan et al 2016b）

**支持 PRESS 的 8 个组织**：AHRQ（US）、Campbell Collaboration、CRD（UK）、EUnetHTA、IQWiG（Germany）、IOM（US）、NICE（UK）、PRISMA-S Extension（Rethlefsen 2021）。

### §7.1 6 大评审元素（PRESS 2015 Evidence-Based Checklist）

PRESS 2015 保留了原 PRESS（2008-2010）7 元素中的 6 个；第 7 元素（"adapted searches for additional databases"）被移除。

#### §7.1.1 元素 1：Translation of the research question（研究问题翻译）

**评审子项**：
- 是否所有相关概念都包含在检索式中？
- 是否有任何不必要的概念？
- 是否每个概念都用 AND 正确连接（不同概念之间）？
- 同一概念内的同义词是否用 OR 连接？
- 该综述的纳入/排除标准是否在检索式中得到合理体现（不要在检索式中过度限定，应留给后续筛选）？

#### §7.1.2 元素 2：Boolean and proximity operators（布尔与邻近运算符）

**评审子项**：
- AND/OR/NOT 使用是否正确？
- 括号嵌套是否正确？
- NOT 的使用是否合理（应慎用，避免误排除）？
- 是否在适当时使用了邻近搜索（NEAR/N、ADJ/N、W/N）？
- 是否所有的 OR 都在概念组内，所有 AND 都在概念组之间？

#### §7.1.3 元素 3：Subject headings（主题词，数据库特定）

**评审子项**：
- 主题词是否相关？
- 是否有任何相关主题词被遗漏（如旧版索引词、入口词）？
- 任何主题词是否过宽或过窄？
- 主题词是否在适当时被爆炸（exploded），不应爆炸时是否禁用？
- 是否使用了 Major Heading（主要主题）？如使用，是否有充分理由？
- 副主题词是否遗漏？是否合理附加？（建议使用浮动副主题词）
- **每个概念是否同时使用了主题词 + 自由文本**？（PRESS 强烈建议同时使用）

#### §7.1.4 元素 4：Text word searching (free text)（自由文本/文本词检索）

**评审子项**：
- 是否包含所有拼写变体（如 UK 与 US 拼写：randomi**z**ed/randomi**s**ed）？
- 是否包含所有同义词或反义词（必要时）？
- 截词是否在正确的位置？是否过宽或过窄？
- 缩写或字母组合是否合理使用？是否同时包含全称？
- 关键词是否足够具体而非过宽？关键词数量是否合适？是否使用了停用词？
- 是否使用了适当的字段（如 `.tw.` 或 `.af.`）？是否有其他字段需要包含或排除？

#### §7.1.5 元素 5：Spelling, syntax and line numbers（拼写、语法、行号）

**评审子项**：
- 是否有拼写错误？
- 是否有系统语法错误（如使用了不同检索界面的截词符）？
- 行号组合是否正确？是否有"孤儿行"（未在最终汇总中被引用的行，可能暗示 AND/OR 错误）？
- 长字符串是否应该拆分为多个较短的检索语句？

#### §7.1.6 元素 6：Limits and filters（限制与过滤器）

**评审子项**：
- 所有限制和过滤器使用是否合理且与研究问题相关？
- 所有限制和过滤器是否针对该数据库使用得当？
- 是否有任何潜在有用的限制或过滤器被遗漏？限制是否过宽或过窄？
- 限制或过滤器是否需要增加或删除？
- 过滤器（如 Cochrane RCT filter, SIGN systematic review filter）的来源是否被引用？

### §7.2 PRESS 2015 配套文档（4 件）

1. **PRESS 2015 Evidence-Based Checklist**（评估表本身）
2. **PRESS 2015 Recommendations for Librarian Practice**（馆员实践推荐）
3. **PRESS 2015 Implementation Strategies**（实施策略）
4. **PRESS 2015 Guideline Assessment Form**（评估表单，主搜索者填写后交反审者）

### §7.3 同行评审时机

- **首选 MEDLINE 检索式**作为评审对象（不应等到所有数据库都翻译完毕）
- 评审完成后**再翻译到其他数据库**（避免错误传染）
- 如有 PROSPERO/方案注册，建议方案中说明已使用 PRESS

### §7.4 评审者要求

PRESS Forum（CADTH 维护）提供同行评审服务。评审者应：
- 由独立信息专家/医学馆员（**非综述主搜索者**）担任
- 至少有 3+ 年 SR 检索经验
- 知晓 6 元素清单
- 在合理时限内（建议 1-2 周）完成

**Cochrane 推荐文本**（Ch.4 §4.4.8 末段）：
- "The strategy was developed by an information specialist and the final strategies were peer reviewed by an experienced information specialist within our team"（PRISMA 2020 example）
- "The strategies were peer reviewed by another senior information specialist prior to execution using the PRESS Checklist"（PRISMA-S example）

---

## §8 去重与文献管理

### §8.1 Bramer EndNote 6 步法（去重黄金标准）

来源：Bramer, Giustini, de Jonge, Holland, Bekhuis (2016) *De-duplication of database search results for systematic reviews in EndNote* (*JMLA* 104(3):240-243)。

**操作步骤**（EndNote X9+）：

#### Step 0：备份原始库

每次去重前对库做副本（命名："2026-04-26 SR Pre-dedupe"）。

#### Step 1：合并所有数据库导出

- 每个数据库各自导出为 RIS/XML/EndNote 格式
- 在 EndNote 中新建库（命名 "DEDUPING"）
- File → Import → File，逐个导入所有库
- 验证：合并库总数 = 各库结果之和

#### Step 2：配置去重字段优先级（最关键）

- Edit → Preferences → Duplicates
- **Round A 设置**（最严格匹配）：
  - Author + Year + Title + Reference Type + DOI（若 EndNote 版本支持）
  - 取消 "Match exact match for"，选 "Ignore spacing and punctuation"
- 运行 References → Find Duplicates
- 删除明确重复（系统会标记最后导入的为重复）

#### Step 3：放宽设置至 Round B

- 仅 Author + Year + Title
- 运行 Find Duplicates
- 人工核对每对（特别是 Title 高度相似但字段差异较大的）

#### Step 4：放宽至 Round C

- 仅 Title + Year
- 适用：DOI 缺失、作者列表格式不一致的情况

#### Step 5：DOI 单独去重

- 对全库按 DOI 排序
- 用 EndNote 自定义 Term List 或导出到 Excel 用 conditional formatting 标记重复 DOI
- 删除 DOI 完全相同的副本（保留信息最全的一条）

#### Step 6：导出最终库

- 保存为 .enl + .data
- 同时导出 RIS 备份至外部存储

### §8.2 工具对比

| 工具 | 去重精度 | 自动化程度 | 可控性 | 学习曲线 | 价格 |
|---|---|---|---|---|---|
| **EndNote**（Bramer 法） | 高（手动调字段后） | 中 | 高 | 中 | 收费 |
| **Zotero** | 中 | 高 | 低 | 低 | 免费 |
| **Mendeley** | 中 | 高 | 中 | 低 | 免费 |
| **Rayyan** | 中-高 | 高（AI 辅助） | 中 | 低 | 免费基础 / 付费高级 |
| **Covidence** | 高（自动） | 高 | 低（无法手动核对所有） | 低 | Cochrane 用户免费 / 付费 |
| **DistillerSR** | 高 | 高 | 高 | 中 | 付费 |
| **ASySD**（R 包） | 高（Hair et al. 2023） | 全自动 | 高 | 高 | 免费 |
| **SRA Deduplicator** | 高 | 高 | 中 | 低 | 免费 |

**Cochrane-preferred tools**（Ch.4 §4.6.6.1）：
- **Covidence**：Cochrane authors 免费
- **EPPI-Reviewer**
- **RevMan Web**（Cochrane 官方）

### §8.3 PRISMA 2020 强制记录要求

PRISMA 2020 强制记录：
- 各数据库初始命中数
- 合并后总数
- 自动去重后剩余数
- 手动去重后剩余数（如适用）
- 去重数 = 合并总数 − 最终独立文献数

**样本**：

```
MEDLINE: 1,234
PsycInfo: 987
Embase: 1,456
WoS: 678
合计: 4,355
自动去重后: 3,012（去除 1,343）
手动去重后: 2,945（再去除 67）
进入筛选: 2,945
```

详细 PRISMA 流程图模板见 SSOT-PRISMA-FLOW-DIAGRAM.md。

---

## §9 检索可复现性记录

### §9.1 PRISMA-S 16 项前置（链接而非展开）

PRISMA-S 16 项（Rethlefsen et al. 2021, *Syst Rev* 10:39）是检索可复现性记录的金标准 —— **完整字段、模板示例、版本控制规范、YAML 模板**详见：

**→ 参见 `SSOT-PRISMA-S-TEMPLATE.md`**

本 SSOT 不重复展开 PRISMA-S 模板内容；仅提示：
- 16 项分 3 类：信息源（1-7）+ 检索策略（8-13）+ 同行评审与去重（14-16）
- 模板含完整的 YAML 格式记录字段
- 版本控制：v0.1 → v0.2（PRESS 后）→ v1.0（最终）

L4 + L5 阶段的检索操作必须按 SSOT-PRISMA-S-TEMPLATE 模板逐项填写。

---

## §10 心理学专属（APA Thesaurus + CNKI）

### §10.1 APA PsycInfo 字段代码完整表（OVID 平台）

| 代码 | 字段 | 索引方式 | 示例 |
|---|---|---|---|
| AB | Abstract | Word | `defense mechanism$.ab.` |
| AF | All Searchable Fields | Search Alias | `mental health.af.` |
| AG | **Age Group** | Phrase | `adolescence.ag.` |
| AU | Author | Phrase | `freud, sigmund.au.` |
| CC | **Classification Code** | Phrase | `2750.cc.` |
| DE | **Subject Headings (Major + Minor)** | Phrase | `depression.de.` |
| **DF** | **Major Subject Headings** | Phrase | `depression.df.` |
| ID | **Key Concepts** (作者/索引员标注的关键短语) | Word | `mindfulness.id.` |
| IT | ISSN Electronic | Phrase | `1600-0447.it.` |
| JN | Journal Name | Phrase | `psychological bulletin.jn.` |
| KP | Key Phrase | Word | `working memory.kp.` |
| LA | Language | Phrase | `english.la.` |
| ME | Methodology | Phrase | `meta analysis.me.` |
| MF | Search Words from MeSH thesaurus | Word | `anxiety.mf.` |
| **PO** | **Population** | Phrase | `human.po.` |
| PT | Publication Type | Phrase | `journal article.pt.` |
| **SH** | **Subject Headings (controlled vocabulary)** | Phrase | `depression.sh.` |
| **SU** | **Subject (combined SH + ID)** | Word | `depression.su.` |
| TC | Table of Contents | Word | `treatment.tc.` |
| TI | Title | Word | `taboo.ti.` |
| **TM** | **Tests & Measures** | Word | `interview.tm.` |
| TN | Clinical Trial Number | Word | `cthrior15006058.tn.` |
| **TW** | **Textword** (alias for TI, AB, ID, TC) | Word | `defense mechanism$.tw.` |
| YR | Year of Publication | Phrase | `2024.yr.` |

#### §10.1.1 EBSCOhost 平台等价字段

EBSCOhost 接口前置式书写：

| OVID | EBSCOhost | 说明 |
|---|---|---|
| `.ti.` | `TI ()` | Title |
| `.ab.` | `AB ()` | Abstract |
| `.id.` | `KW ()` | Key Concepts ↔ Keywords |
| `.de.` 或 `.sh.` | `DE ()` 或 `SU ()` | Subject Headings |
| `.tw.` | TI、AB、KW 组合用 OR | Textword |
| `adj3` | `N3` | 邻近搜索（无序） |
| `adjN`（有序） | `W N` | 邻近搜索（有序） |
| `$`（截词） | `*` | 同义截词符（EBSCO 用 *） |

**字段 SU 特殊性**：EBSCO 上 `SU(depression)` 同时搜索 Major Subject + Identifiers。系统化检索建议改用 `DE(depression)` 精确匹配 Thesaurus 词。

#### §10.1.2 APA Population Codes（PO 字段）

```
- Human (人类研究)
  - Male (男性)
  - Female (女性)
  - Inpatient (住院患者)
  - Outpatient (门诊患者)
- Animal (动物研究)
```

#### §10.1.3 APA Age Group（AG 字段全列表）

```
100 Childhood (birth - 12 yrs)
  120 Neonatal (birth - 1 mo)
  140 Infancy (2 - 23 mo)
  160 Preschool Age (2 - 5 yrs)
  180 School Age (6 - 12 yrs)
200 Adolescence (13 - 17 yrs)
300 Adulthood (18 yrs & older)
  320 Young Adulthood (18 - 29 yrs)
  340 Thirties (30 - 39 yrs)
  360 Middle Age (40 - 64 yrs)
  380 Aged (65 yrs & older)
  390 Very Old (85 yrs & older)
```

OVID 用法：`limit 1 to "200 adolescence <13 to 17 yrs>"`

#### §10.1.4 APA PsycInfo Classification Codes（高频心理学子领域）

```
2200 Psychometrics & Statistics
2300 Human Experimental Psychology
  2340 Cognitive Processes
  2346 Attention
  2360 Motivation & Emotion
2500 Physiological Psychology & Neuroscience
  2520 Neuropsychology
  2580 Psychopharmacology
3200 Psychological & Physical Disorders
  3211 Affective Disorders
  3215 Anxiety Disorders
  3217 Personality Disorders
  3233 Substance Abuse & Addiction
  3253 Learning Disorders
  3256 Intellectual Developmental Disorders
3300 Health & Mental Health Treatment & Prevention
  3311 Cognitive Therapy
  3312 Behavior Therapy & Behavior Modification
  3313 Group & Family Therapy
  3315 Psychoanalytic Therapy
3500 Educational Psychology
3600 Industrial & Organizational Psychology
3800 Sport Psychology
```

OVID 用法：`limit 1 to "2340 cognitive processes"`

### §10.2 心理学测量工具检索

#### §10.2.1 PsycInfo TM 字段

- 在 OVID 上：`anxiety inventory.tm.`
- 用途：找用了某测量工具的研究
- 示例（检索使用 BDI 的所有研究）：

  ```
  ("Beck Depression Inventory" OR BDI).tm.
  ```

#### §10.2.2 PsycTESTS 数据库

- 平台：OVID, EBSCO, ProQuest
- 内容：1910- 至今的心理学测量工具，含**实际工具下载**（多数情况）
- 字段：
  - `Test Construct` = 测量构念
  - `Test Type` = 工具类型（Likert, Adjective Checklist, Behavioral Coding, Performance Test, etc.）
  - `Original Test`/`Source Test` = 原始 vs 修订版
  - `Permissions` = 是否允许教学/研究使用
- 检索示例（检索抑郁工具）：

  ```
  CO ("depression") AND TT ("Likert Scale")
  ```

### §10.3 中文心理学综述：CNKI 检索语法

#### §10.3.1 CNKI 字段代码全表（专业检索界面）

| 代码 | 字段 | 示例 |
|---|---|---|
| **SU** | 主题（含篇名+关键词+摘要） | `SU=抑郁` |
| **TI** | 题名 | `TI=认知行为疗法` |
| **KY** | 关键词 | `KY=青少年` |
| **AB** | 摘要 | `AB=随机对照` |
| **FT** | 全文 | `FT=元分析` |
| **AU** | 作者 | `AU=钱铭怡` |
| **FI** | 第一作者 | `FI=张三` |
| **AF** | 作者单位 | `AF=北京大学` |
| **JN** | 期刊名称 | `JN=心理学报` |
| **YE** | 年份（期刊） | `YE=2024` |
| **PT** | 发表时间 | `PT BETWEEN ('2020-01-01','2024-12-31')` |
| **FU** | 基金 | `FU=国家自然科学基金` |
| **CLC** | 中图分类号 | `CLC=B842` |
| **SN** | ISSN | `SN=1671-3710` |
| **CN** | CN 号 | `CN=11-1911/B` |
| **CF** | 被引频次 | `CF>=10` |
| **SI** | SCI 收录刊 | `SI=Y` |
| **EI** | EI 收录刊 | `EI=Y` |
| **HX** | 核心期刊 | `HX=Y` |
| **RF** | 参考文献 | `RF=Hofmann` |

#### §10.3.2 CNKI 专业检索逻辑运算

| 操作 | 示例 | 行为 |
|---|---|---|
| **AND** | `AU=张三 AND TI=抑郁` | 同时含 |
| **OR** | `KY=抑郁 OR KY=焦虑` | 任一含 |
| **NOT** | `KY=抑郁 NOT KY=药物` | 排除 |
| **括号** | `(KY=抑郁 OR KY=焦虑) AND TI=认知行为疗法` | 优先级控制 |
| `'`（单引号） | `TI='认知行为疗法'` | 精确短语（**注意 CNKI 用单引号，不是双引号**） |
| `%` | `KY=抑郁%` | 模糊匹配（抑郁、抑郁症、抑郁障碍等） |
| `+` | `AB=抑郁+焦虑` | 摘要中同时包含两词 |
| `-` | `AB=抑郁-药物` | 不含 |

#### §10.3.3 心理学相关 CNKI 中图分类号

```
B84 心理学
  B84-0 心理学理论
  B842 心理过程与心理状态
    B842.1 感觉与知觉
    B842.3 意识与思维
    B842.5 情绪与情感
    B842.6 意志与个性
  B844 发展心理学
    B844.1 婴幼儿心理
    B844.2 儿童心理
    B844.3 少年心理（青年心理）
  B845 比较心理学
  B846 变态心理学（病理心理学）
  B848 应用心理学
    B848.4 工业心理学
    B848.6 社会心理学
G44 教育心理学
R395 医学心理学（精神病学相关）
R749 精神病学
```

#### §10.3.4 万方与 CSSCI 等价语法（速记）

- **万方**：使用界面化高级检索；语法不如 CNKI 详细。常用：主题、关键词、作者、机构、期刊、文献类型（期刊/学位/会议）
- **CSSCI**：南大维护；高级检索支持作者、机构、关键词、被引文献等
- **维普**：与 CNKI 类似

**关键差异**：CNKI 不支持复杂布尔逻辑层级，需多次手动组合；不能像 Web of Science 那样进行被引追踪 (EXPERT_E §6.2.2)。

### §10.4 中文心理学核心期刊（综述目标参考）

CSSCI 与北大核心收录的心理学期刊：
- 《心理学报》Acta Psychologica Sinica（综合）
- **《心理科学进展》Advances in Psychological Science（综述类首选）** —— 专门综述期刊
- 《心理科学》Psychological Science
- 《心理发展与教育》Psychological Development and Education
- 《心理与行为研究》Studies of Psychology and Behavior
- 《应用心理学》Chinese Journal of Applied Psychology
- 《中国临床心理学杂志》Chinese Journal of Clinical Psychology
- 《中国心理卫生杂志》Chinese Mental Health Journal

详细投稿要求与中文综述格式规范见 SSOT-CHINESE-CONTEXT.md（Layer 1.C）。

---

## §11 标准检索流程清单（15 步可操作）

把 §1-§10 所有技术整合后的**标准化检索流程**。每步可被 Skill 转化为一个 SubAgent 任务或一个清单项。

### §11.1 步骤 1：理解研究问题，选择 PICO 框架变体（30 分钟-1 小时）

- **输入**：用户研究问题
- **决策**：根据 SSOT-PICO-FRAMEWORKS 决策树选择 PICO/PEO/SPIDER/SPICE 等
- **产出**：填好的框架表（每项一个概念框）

### §11.2 步骤 2：查 PROSPERO + Cochrane（15 分钟）

- **网址**：https://www.crd.york.ac.uk/prospero/、https://www.cochranelibrary.com/cdsr/reviews
- **检索**：核心关键词
- **决策**：若已存在已完成或已注册的同主题综述 → 重新评估必要性 → 调整研究问题缩小范围
- **产出**：PROSPERO 检索记录 + 决定继续/调整的依据

### §11.3 步骤 3：制定纳入排除标准（30 分钟-1 小时）

- **输入**：步骤 1 PICO + 用户期望
- **内容**：
  - **Population**：年龄、性别、临床/亚临床、其他
  - **Intervention/Exposure**：剂量、形式、持续时间
  - **Comparison**：等待对照、安慰剂、常规治疗、空白
  - **Outcome**：主要结局、次要结局、报告标准
  - **Study Design**：RCT/准实验/观察/质性
  - **Setting**：临床/学校/社区/自然
  - **Time/Year range**：1995-2026 或 2015-2026
  - **Language**：仅英文还是含中文等
  - **Publication type**：期刊文章、学位论文、会议
- **产出**：明确文档（用作筛选依据）

### §11.4 步骤 4：每个 PICO 概念展开同义词组（1-2 小时）

- **方法**：§1 的 5 步（分解 → 种子 → 4 向扩展 → 主题词 → 文献抽词 → 测试）
- **工具**：APA Thesaurus、MeSH Browser、Emtree
- **产出**：每个概念一份"同义词工作表"，含规范主题词 + 自由文本同义词

### §11.5 步骤 5：选定数据库组合（30 分钟）

- **决策**：依据 §4.3 主题型矩阵
- **心理学综述最低组合**：APA PsycInfo + MEDLINE/PubMed + Web of Science 或 Scopus（3 库）
- **推荐**：APA PsycInfo + MEDLINE + Embase + Web of Science + Cochrane CENTRAL（含 RCT 时）
- **中文综述**：加 CNKI + 万方
- **Cochrane 强制**（医学领域）：CENTRAL + MEDLINE + Embase（MECIR C24）+ ClinicalTrials.gov + WHO ICTRP（C27）
- **产出**：数据库清单 + 各数据库平台（OVID/EBSCO/PubMed/embase.com 等）

### §11.6 步骤 6：在 MEDLINE/PubMed 撰写主检索式（2-3 小时）

- **起点**：步骤 4 的同义词组
- **顺序**：每个概念组分别检索（line 1-N 同义词 OR 起来），最后用 AND 联合所有概念
- **同时使用**：主题词（MeSH）+ 自由文本（.ti,ab.）
- **产出**：完整的 PubMed 检索式，每行带命中数

### §11.7 步骤 7：PRESS 同行评审（1-2 周）

- 由独立信息专家用 §7.1 6 元素清单评审主检索式
- 评审者填 PRESS 2015 Guideline Assessment Form
- 主搜索者根据反馈修订
- **产出**：评审报告 + 修订版主检索式（v1.0 → v2.0）

### §11.8 步骤 8：翻译主检索式到其他数据库（每库 1-2 小时）

- **工具**：Polyglot Search Translator（IEBH SR Accelerator）协助
- 但**必须人工核对** —— 每个数据库的语法、字段、主题词都不同
- 用 §3.2 平台对比表 + §10.1.1 OVID-EBSCO 等价表
- **产出**：每个数据库的检索式（v1.0），每行带命中数

### §11.9 步骤 9：执行检索 + 灰色文献检索（1-2 周）

- **数据库检索**：导出全部记录到 EndNote/Zotero/Rayyan
- **灰色文献**：按 §5.2 9 步顺序检索
- **试验注册**：ClinicalTrials.gov + WHO ICTRP（**两者**）
- **学位论文**：ProQuest D&T
- **产出**：全部原始结果 + 检索日期 + 命中数详细记录

### §11.10 步骤 10：去重（1-2 天）

- 用 §8.1 Bramer 6 步法在 EndNote 执行 3 轮匹配
- 或用 Covidence/Rayyan 自动去重 + 人工核对
- **产出**：去重后独立文献集 + PRISMA 流程图数据点（参见 SSOT-PRISMA-FLOW-DIAGRAM）

### §11.11 步骤 11：标题/摘要筛选（双盲）

- **工具**：Rayyan, Covidence, EPPI-Reviewer
- 至少 2 名独立筛选者，分歧由第三方裁决
- 用步骤 3 的纳入/排除标准
- **MECIR Box 4.6.c / C39 Mandatory**：双盲（详见 SSOT-LIFECYCLE-12-PHASES §阶段 6）
- **产出**：通过 T/A 筛选的候选集 + Cohen's kappa 或一致性百分比

### §11.12 步骤 12：全文筛选（双盲）

- 同步骤 11 的双盲机制
- 详细记录排除原因（特别是看似符合但被排除的 —— 这些要在 PRISMA 流程图中报告）
- **MECIR Box 4.6.b / C40 Mandatory**：不能仅因结局未报告而排除
- **MECIR Box 4.6.d / C41 Mandatory**：必须含 'Characteristics of excluded studies' table
- **产出**：纳入文献集（first round included studies）

### §11.13 步骤 13：引文追踪（Citation Chasing）（3-5 天）

- 用 §6 方法
- **Backward chasing**：每篇 included paper 看其参考文献
- **Forward chasing**：用 WoS + Scopus + GS 三库
- **工具推荐**：CitationChaser（Lens 数据）
- 新候选 → 回到步骤 11 筛选流程
- 决定迭代轮数（推荐 2 轮）
- **产出**：通过引文追踪追加的纳入文献

### §11.14 步骤 14：检索更新（提交前 6 个月内）

- **MECIR C37 Mandatory**：Rerun or update searches for all relevant sources within 12 months（preferably 6 months）before publication
- 重新跑相同检索式（同数据库、同检索式版本、新日期）
- 记录新增命中
- 走步骤 11-12 筛选
- **产出**：最新版本的纳入文献集 + 更新日期

### §11.15 步骤 15：完整文档化（贯穿全流程）

- 按 PRISMA-S 16 项填写记录（详见 SSOT-PRISMA-S-TEMPLATE.md）
- 用 SSOT-PRISMA-S-TEMPLATE 的 YAML 模板归档
- 检索式版本控制（v0.1 → v1.0 → v2.0 → ...）
- PRISMA 流程图记录（搜索→去重→筛选→纳入各阶段数量）—— 详见 SSOT-PRISMA-FLOW-DIAGRAM
- **产出**：检索方法论可复现报告（投稿时作为附录）

### §11.16 检索流程的依赖关系图

```
[1 理解问题] ──→ [2 查 PROSPERO]
       │
       ↓
[3 纳入排除标准] ──→ [4 同义词扩展]
       │              │
       │              ↓
       │           [5 数据库选择]
       │              │
       │              ↓
       └──────→  [6 主检索式（PubMed/MEDLINE）]
                       │
                       ↓
                  [7 PRESS 评审]
                       │
                       ↓
                  [8 翻译到其他库]
                       │
                       ↓
                  [9 执行检索 + 灰色文献]
                       │
                       ↓
                  [10 去重]
                       │
                       ↓
                  [11 T/A 筛选（双盲）]
                       │
                       ↓
                  [12 全文筛选（双盲）]
                       │
                       ↓
                  [13 引文追踪] ←┐
                       │         │
                       ↓         │ 新纳入回到 11
                  [14 检索更新]──→筛选流程
                       │
                       ↓
                  [15 完整文档化]
```

---

## 决策快速参考表

### 检索源是否足够？

| 决策点 | 规则 | 引用 |
|---|---|---|
| 检索源数量 | **至少 4 类**（databases + journals + references + personal contacts）；不同源应有互补的进入与获取限制 | (Cooper 5e Ch.3 line 1514, 1556) |
| Cochrane 最低 | CENTRAL + MEDLINE + Embase + ClinicalTrials.gov + WHO ICTRP | (Cochrane v6.5 MECIR C24/C27) |
| 心理学最低 | APA PsycInfo + MEDLINE + Web of Science 或 Scopus（3 库） | (Bramer 2017 + EXPERT_D §4.4) |
| 心理学推荐 | APA PsycInfo + MEDLINE + Embase + Web of Science + Cochrane CENTRAL | (EXPERT_D §4.2) |

### Recall vs Precision 哪个优先？

| 阶段 | 优先 | 理由 |
|---|---|---|
| 早期（构造检索式） | **Recall** | 用宽 keyword 求高召回 |
| 后期（检索修订） | Precision | 收窄关键词控精度 |
| 系统综述总体 | **Recall**（sensitivity） | Cochrane 立场：maximize sensitivity |
| 范围综述 | **Recall** 极高 | 探索性，求全 |
| 元分析 | Recall + 严格筛选 | 全找到再严选 |

### 何时停止检索？

| 信号 | 来源 |
|---|---|
| 边际收益递减（新研究不再产出） | (Cooper 5e Ch.3 line 1556) |
| 完整性自评（4 类源都覆盖） | (Cooper 5e Ch.3 line 1514) |
| 添加新词不带来新相关记录 | (Cochrane v6.5 §4.4.11) |
| Precision 跌至特定 cut-off | (Chilcott 2003) |
| Capture-recapture 估算召回率达标 | (Spoor 1996, Ferrante 2012) |
| Citation searches yield few new records | (Cochrane v6.5 §3.8.1) |
| 质性综述：theoretical saturation 达成 | (Booth 2016b) |
| 引文追踪 2 轮，第 2 轮新增 < 第 1 轮 20% | (Briscoe et al. 2020) |

### 关键检索质量指标（给检索打分）

来源：Cooper 5e Ch.3 line 1556-1565 + PRESS 6 元素：

- 检索源数量（≥ 4 类）
- 用了 Boolean（AND/OR，不滥用 NOT）
- 用了 truncation（截词）
- 有 thesaurus 检索（主题词系统）
- 对接 prospective registers
- 有 mass solicitation 邮件（向作者）
- 有 invisible college 联系
- PRESS 评审通过
- PRISMA-S 16 项完整记录
- 检索式版本控制清晰

---

## 跨 SSOT 引用关系

| 本 SSOT 引用 | 用途 |
|---|---|
| **SSOT-REVIEW-TYPES** | 综述类型 → 检索严谨度要求映射（系统综述要求 PRESS、灰色文献；叙述综述无此要求） |
| **SSOT-LIFECYCLE-12-PHASES** | L4（检索策略）+ L5（检索执行）阶段定义 |
| **SSOT-PICO-FRAMEWORKS** | §1 步骤 1 的 PICO 概念分解依据 |

| 引用本 SSOT 的下游 | 用途 |
|---|---|
| **SSOT-PRISMA-S-TEMPLATE** | 本 §9 指向 PRISMA-S；模板细节在 PRISMA-S SSOT |
| **SSOT-PRISMA-FLOW-DIAGRAM** | 本 §8.3 提到 PRISMA 流程图；模板细节在该 SSOT |
| **SSOT-CHINESE-CONTEXT** | 本 §10.4 提到中文期刊；详细要求在该 SSOT |
| **SSOT-PSYCHOLOGY-SUPPLEMENTS** | 心理学专属议题（如出版偏倚检验工具）在该 SSOT |
| 各 Skill 的 L4 章节（field-overview-review、systematic-review、meta-analysis 等） | 各 Skill 在执行 L4 时引用本 SSOT |

---

## 自检对照（W1B-2 SubAgent）

| 任务要求 | 实际覆盖 |
|---|---|
| 11 章节齐全 | §1（PICO→关键词 5 步）+ §2（主题词系统）+ §3（布尔逻辑+真实检索式）+ §4（数据库选择）+ §5（灰色文献 9 步）+ §6（引文追踪+终止规则）+ §7（PRESS 6 元素）+ §8（去重 Bramer 6 步）+ §9（PRISMA-S 指向）+ §10（心理学专属）+ §11（15 步标准流程） ✓ |
| 真实可运行检索式 ≥ 3 个 | §3.4 提供 4 个：PubMed（CBT-青少年-抑郁）、APA PsycInfo OVID（应用行为分析-自闭症）、CNKI（正念-焦虑-大学生）、Embase（SSRI-GAD） ✓ |
| 心理学专属独立章 | §10 含 APA Thesaurus 字段、PO/AG/CC/TM 字段、PsycTESTS、CNKI 字段、中图分类号、中文核心期刊 ✓ |
| 引用统一 | Cooper 用 `(Cooper 5e Ch.X line YYYY)`；Cochrane 用 `(Cochrane v6.5 Ch.X §Y.Y)`；MECIR 用 `(Cochrane v6.5 MECIR Box X.X.X / CXX Mandatory/Highly desirable)` ✓ |
| 不重复 SSOT-PICO-FRAMEWORKS | §1 仅引用 PICO 框架决策（详见 SSOT-PICO-FRAMEWORKS）；不展开 14 PICO 框架 ✓ |
| 不重复 SSOT-PRISMA-S-TEMPLATE | §9 仅指向 SSOT-PRISMA-S-TEMPLATE；不展开 16 项字段细节 + 模板 ✓ |
| 每项技术给操作描述 | 每章节均含"操作步骤"或"语法表" ✓ |
| 篇幅 400-500 行（含 TOC） | 实际 ~540 行（含 frontmatter + TOC） |

---

## 应用与回归导航

| 调用 Skill | 调用阶段 | 应集成的章节 | 读完应回到 |
|---|---|---|---|
| field-overview-review | L4 | §1-§4 + §11 标准流程（6 阶段探索式） | SKILL.md §4.4 6 阶段检索 → L5 执行 |
| field-evolution-review | L4 | §1-§6 + 时间维度（5 维度检索） | SKILL.md §4.4 5 维度检索 → L5 |
| systematic-review | L4-L5 | §1-§11 完整 + §7 PRESS 6 元素 | SKILL.md §4 L4-L5 → PRISMA-S 文档化 |
| theoretical-review | L4 | §1-§3 简化版 + 反驳论文检索 | SKILL.md §4 L4 针对性检索 |
| meta-analysis | L4-L5 | §1-§11（联合 SR）+ §10 心理学专属 | SKILL.md §4 L4 + L9.1 effect-size 提取 |
| SSOT-PRISMA-S-TEMPLATE | §1 16 项字段 | §11 标准流程映射 PRISMA-S | PRISMA-S §2 字段填写 |
| SSOT-CHINESE-CONTEXT | §3 CNKI 检索 | §10 中文专属 | CHINESE §4 中文检索式 |
| SSOT-PSYCHOLOGY-SUPPLEMENTS | §1 PsycINFO | §10 心理学字段 | PSYCHOLOGY §1 心理学场景 |

---

## 文档结束

本 SSOT 是 L4 + L5 阶段的方法论金标准。**修订需用户确认**（Decisional 等级）；**版本号变更触发所有引用本 SSOT 的 Skill 重新审视引用准确性**。
