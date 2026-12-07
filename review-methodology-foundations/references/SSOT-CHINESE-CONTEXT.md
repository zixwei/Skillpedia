---
ssot_id: SSOT-CHINESE-CONTEXT
version: 1.0.0
last_updated: 2026-04-28
authority: Decisional
layer: 1.C

references:
  hard_dependencies:
    - SSOT-SEARCH-STRATEGY  # CNKI/万方/维普 检索的母 SSOT
    - SSOT-REPORTING-STANDARDS  # APA 7 报告标准的母 SSOT
    - SSOT-LIFECYCLE-12-PHASES
  boundary_partners: []
  weak_references:
    - SSOT-REVIEW-TYPES
    - SSOT-PSYCHOLOGY-SUPPLEMENTS

cross_layer_consumers:
  - skill: field-overview-review
    stage: 中文场景
    action: 中文检索（CNKI/万方/维普）+ 中文综述写作
  - skill: field-evolution-review
    stage: 中文场景
    action: 中文研究发展史（含 CNKI 历史文献）
  - skill: literature-set-review
    stage: 中文场景
    action: 中文已有文献集 + GB/T 7714 引用
  - skill: systematic-review
    stage: 中文场景
    action: 中文 SR + GB/T 7714 + 中文期刊偏好
  - skill: meta-analysis
    stage: 中文场景
    action: 中文元分析 + 中文核心期刊投稿
  - skill: theoretical-review
    stage: 中文场景
    action: 中文理论综述 + 《心理科学进展》偏好

purpose: 中文（中国大陆）场景下心理学综述的检索、引用、期刊投稿、中英文双语处理的金标准。
boundary: |
  中文场景下本 SSOT 必读，因为 SSOT-REPORTING-STANDARDS（APA 7）+ SSOT-SEARCH-STRATEGY（英文数据库）不覆盖以下中文专属要点：
  (1) GB/T 7714-2015 引用格式（替代 APA 7）
  (2) CNKI/万方/维普/CBM 中文数据库语法
  (3) 中文心理学三大期刊（《心理学报》《心理科学进展》《心理科学》）投稿要求
  (4) 中英文混排参考文献规则
  (5) 中文核心期刊对叙述综述的偏好政策
  非中文场景下不加载本 SSOT；MCP 中文检索回退路径决策见本 SSOT §1。

sources:
  - EXPERT_E_psychology_specifics.md §6（三大中文核心期刊投稿指南实测）
  - EXPERT_D_search_methodology.md §10.4（CNKI 字段全表 + 检索式范例）
  - GB/T 7714-2015《信息与文献 参考文献著录规则》（国家标准）
  - APA Publication Manual 7th edition Ch.9-10
  - 《心理学报》、《心理科学进展》、《心理科学》、《心理与行为研究》、《心理学探新》官方投稿指南
---

# SSOT-CHINESE-CONTEXT：中文场景特殊要求

> **使用判定**：此 SSOT 在以下任一条件成立时由综述 Skill 主动加载：
> (1) 用户输入含中文关键词或中文文献为主
> (2) 投稿中文期刊（《心理学报》《心理科学进展》《管理世界》《中华流行病学杂志》等）
> (3) 引用格式需求 GB/T 7714-2015（替代 APA 7）
> (4) MCP 中文检索回退路径决策（应用 C2 模板 §B.1 — 切到 paper-search-pro 等）
> 非中文场景不加载本 SSOT。

> **何时该读 / 读完回到哪**：
> - **何时该读**：中文场景的 L4 检索 / L11 写作 / L12 自评（跨阶段）；MCP 中文检索回退时回读
> - **读完回到哪**：回到本 Skill SKILL.md §3 主 Agent 角色 → 中文场景下派发各阶段 SubAgent 时嵌入中文专属 prompt

**Authority Level**: Decisional（与同 Layer 1.C SSOT 冲突时升级用户；与 Layer 1.A/1.B SSOT 冲突时以高 Layer 为准）
**适用阶段**：跨阶段（影响 L4 检索策略 / L11 写作报告 / L12 自评）—— 详见 `SSOT-LIFECYCLE-12-PHASES.md`
**适用场景**：用户文献涉及中文文献、目标期刊为中文核心期刊、或综述语言为中文的所有综述任务

**与其他 SSOT 的边界**：
- 通用检索方法（PICO、布尔、主题词）→ `SSOT-SEARCH-STRATEGY.md`（本表仅补充中文专属）
- 通用报告标准（PRISMA、APA JARS）→ `SSOT-REPORTING-STANDARDS.md`（本表仅补充中文期刊强制度）
- 心理学专属方法（RVE、p-curve、Hunter-Schmidt 等）→ `SSOT-PSYCHOLOGY-SUPPLEMENTS.md`

---

## 目录（TOC）

| 章节 | 标题 | 关键内容 |
|---|---|---|
| §1 | CNKI 检索语法（自包含简化版 + 完整范例） | 字段全表 + 逻辑运算 + 真实可运行检索式 |
| §2 | 万方 / 维普 / CSSCI 数据库（与 CNKI 异同） | 三库适用场景 + 等价语法 + 互补策略 |
| §3 | GB/T 7714-2015 引用格式（5 类文献） | 期刊文章 / 专著 / 学位论文 / 会议论文 / 网络资源 |
| §4 | GB/T 7714-2015 vs APA 7 字段级差异表 | 12 处差异具体到字段 |
| §5 | 五大中文核心期刊综述要求 | 心理学报 / 心理科学进展 / 心理科学 / 心理与行为研究 / 心理学探新 |
| §6 | 中英文混合文献处理 | 中文文献的英文 PI 字段 + 跨语言同义词组 |
| §7 | 中英文心理学概念映射（30+ 概念） | 概念译名 + 英文对照 + 易错点 |
| §8 | 中文期刊对综述类型的偏好政策 | 不接受叙述综述的核心期刊清单 + 接受类型 |
| §9 | 中文文献质量评估（RoB 特化） | 自称随机≠真随机 + 学位论文偏倚画像 + NI 处理 |
| §10 | 与 SSOT-SEARCH-STRATEGY / SSOT-REPORTING-STANDARDS 的对接清单 |
| §11 | 自检 |

---

## §1 CNKI 检索语法（自包含简化版 + 完整范例）

> **完整字段全表与运算符细节见** `SSOT-SEARCH-STRATEGY.md §10.3`。本节提供中文场景**自包含**的最低可执行知识，以保证只读本 SSOT 也能完成 CNKI 主检索。

### §1.1 CNKI 专业检索界面：字段限定符（核心 12 个）

| 代码 | 字段 | 示例 | 备注 |
|---|---|---|---|
| `SU` | 主题（含篇名+关键词+摘要） | `SU=抑郁` | **主用**字段（最宽召回） |
| `TI` | 题名 | `TI=认知行为疗法` | 高精确，低召回 |
| `KY` | 关键词 | `KY=青少年` | 中等精确 |
| `AB` | 摘要 | `AB=随机对照` | 用于检验 |
| `FT` | 全文 | `FT=元分析` | 召回最广，噪声最大 |
| `AU` | 作者 | `AU=钱铭怡` | 学者追踪 |
| `AF` | 作者单位 | `AF=北京大学` | 机构追踪 |
| `JN` | 期刊名称 | `JN=心理学报` | 期刊定位 |
| `PT` | 发表时间 | `PT BETWEEN ('2020-01-01','2024-12-31')` | 区间限定 |
| `CLC` | 中图分类号 | `CLC=B842` | 学科限定（见 §1.3） |
| `HX` | 核心期刊 | `HX=Y` | 北大核心限定 |
| `SI` | SCI 收录 | `SI=Y` | SCI/SSCI 限定 |

完整 21 字段表见 `SSOT-SEARCH-STRATEGY.md §10.3.1`。

### §1.2 CNKI 逻辑运算（与国际数据库的关键差异）

| 运算符 | CNKI 用法 | 与 PubMed/OVID 的差异 |
|---|---|---|
| AND | `AU=张三 AND TI=抑郁` | 同 |
| OR | `KY=抑郁 OR KY=焦虑` | 同 |
| NOT | `KY=抑郁 NOT KY=药物` | 同 |
| 括号 | `(KY=抑郁 OR KY=焦虑) AND TI=认知行为` | 同 |
| **精确短语** | `TI='认知行为疗法'`（**单引号**） | 国际数据库通常用双引号；CNKI 用**单引号**——常见错误源 |
| 模糊匹配 | `KY=抑郁%`（匹配抑郁、抑郁症、抑郁障碍） | 同 PubMed 的 `*` 截词 |
| 邻近 `+` | `AB=抑郁+焦虑`（同时包含两词） | 国际平台用 `ADJn`/`NEAR` |
| 排除 `-` | `AB=抑郁-药物` | 同 NOT，但句法更短 |

**CNKI 三大局限性**（影响检索可复现性）：
1. 不支持复杂多层布尔嵌套——超过 3-4 层括号需手动多次组合再合并
2. 不支持像 Web of Science 那样的"被引追踪"——引文追踪需通过 CSSCI 完成
3. 不支持像 OVID 那样的"逐行命中数"显示——需复制每行单独运行查看命中

### §1.3 心理学相关 CNKI 中图分类号（CLC 字段）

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

`CLC=B84%` 即可覆盖整个心理学一级类目。

### §1.4 真实可运行检索式范例（完整、非占位符）

**研究问题**：正念干预对中国大学生焦虑的效果

**完整 CNKI 专业检索式**：

```
((SU=正念 OR SU=冥想 OR SU=mindfulness OR SU=正念冥想 OR SU=正念干预) AND
 (SU=焦虑 OR SU=焦虑障碍 OR SU=焦虑症 OR SU=广泛性焦虑) AND
 (SU=大学生 OR SU=本科生 OR KY=高校学生 OR KY=研究生)) AND
 (CLC=B84% OR CLC=R395 OR CLC=G44%) AND
 PT BETWEEN ('2015-01-01','2026-04-26') AND
 (HX=Y OR SI=Y)
```

**记录要求**（PRISMA-S 字段对接）：
- 检索日期：2026-04-26
- 数据库：中国知网 CNKI（cnki.net），界面：专业检索
- 限定：北大核心 / SCI / SSCI 收录
- 文献类型：期刊文章
- 命中数：[执行后填入]
- 检索人：[填入]
- 同行评审：是/否（如做 PRESS 同行评审）

详细 PRISMA-S 16 字段见 `SSOT-PRISMA-S-TEMPLATE.md`。

---

## §2 万方 / 维普 / CSSCI 数据库（与 CNKI 异同）

### §2.1 三大中文数据库速查

| 数据库 | 主要内容 | 与 CNKI 的关键差异 | 适用场景 |
|---|---|---|---|
| **CNKI（中国知网）** | 期刊、博硕士论文、会议论文、报纸；覆盖最全 | 主用 | 默认主检索数据库 |
| **万方数据**（wanfangdata.com.cn） | 期刊、博硕士论文（独家收录部分）、会议、专利、标准 | 学位论文优势；语法不如 CNKI 详细 | 补充学位论文、标准文献 |
| **维普中文期刊网**（cqvip.com） | 期刊（文摘库优势） | 与 CNKI 类似但覆盖略小 | 补充检索（去重前合并） |
| **CSSCI**（南京大学维护） | 中文社科引文索引（仅期刊文章+引文关系） | 唯一支持**被引追踪**的中文数据库 | 引文追踪、影响力评估 |

### §2.2 等价语法速记

| 操作 | CNKI | 万方 | 维普 |
|---|---|---|---|
| 主题 | `SU=` | "主题"字段 | "题名或关键词" |
| 题名 | `TI=` | "题名" | "题名" |
| 作者 | `AU=` | "作者" | "作者" |
| 单位 | `AF=` | "作者单位" | "机构" |
| 期刊 | `JN=` | "期刊名称" | "刊名" |
| 时间 | `PT BETWEEN` | 时间范围下拉 | 时间范围下拉 |
| 核心限定 | `HX=Y` | "核心期刊"复选 | "中文核心"复选 |

万方和维普以**界面化高级检索**为主，专业检索语法不如 CNKI 工程化——执行系统综述检索时建议在 CNKI 完成主检索后，在万方/维普做**补充检索**+ 去重。

### §2.3 中文系统综述的最小数据库组合

参见 `SSOT-SEARCH-STRATEGY.md §4.2` 的"中文心理学综述"行：

- **最低组合**：CNKI + 万方（覆盖 95%+ 中文心理学期刊与学位论文）
- **完整组合**：CNKI + 万方 + 维普 + CSSCI（被引追踪）
- **中外混合**：上述 + APA PsycInfo + Web of Science（中文+英文）

去重方法：先在 CNKI 完成主检索 → 万方/维普以核心关键词补检索 → 导入 EndNote/Zotero → 用 Bramer 6 步去重（详见 `SSOT-SEARCH-STRATEGY.md §8.1`）。

---

## §3 GB/T 7714-2015 引用格式（5 类文献）

GB/T 7714-2015《信息与文献 参考文献著录规则》是中国国家标准，规定了中文（含英文混排）参考文献的著录格式。以下为 5 类常见文献的标准格式。

### §3.1 期刊文章

**格式**：

```
[序号] 主要责任者. 题名[J]. 刊名, 年份, 卷(期): 起止页码. DOI（可选）.
```

**中文范例**：

```
[1] 钱铭怡, 张光健, 罗珊红, 等. 大学生心理健康量表的编制[J]. 心理学报, 2002, 34(4): 387-393.
```

**英文范例（GB/T 7714 著录）**：

```
[2] HOFMANN S G, ASNAANI A, VONK I J J, et al. The efficacy of cognitive behavioral therapy: A review of meta-analyses[J]. Cognitive Therapy and Research, 2012, 36(5): 427-440.
```

**关键字段**：
- `[J]` = 期刊文献标识码（必含）
- 作者姓全大写、名首字母大写（外文姓在前，名缩写）
- 多于 3 位作者时，列前 3 位 + "等"（中）/ "et al."（英）
- 卷号正体（**与 APA 不同——APA 用斜体卷号**）

### §3.2 专著

**格式**：

```
[序号] 主要责任者. 书名[M]. 版本（首版略）. 出版地: 出版者, 出版年: 起止页码.
```

**中文范例**：

```
[3] 彭聃龄. 普通心理学[M]. 4 版. 北京: 北京师范大学出版社, 2012: 234-256.
```

**英文范例**：

```
[4] SCHMIDT F L, HUNTER J E. Methods of meta-analysis: Correcting error and bias in research findings[M]. 3rd ed. Thousand Oaks, CA: Sage, 2015: 102-150.
```

**关键字段**：
- `[M]` = 专著标识码
- 版本：首版省略；2 版后必含
- 出版地（中文不加省份）

### §3.3 学位论文

**格式**：

```
[序号] 主要责任者. 题名[D]. 保存地: 保存者, 年份.
```

**中文范例**：

```
[5] 张伟. 大学生焦虑的认知行为团体干预研究[D]. 北京: 北京大学, 2018.
```

**英文范例**：

```
[6] SMITH J A. Mindfulness and emotion regulation in college students[D]. Cambridge, MA: Harvard University, 2019.
```

**关键字段**：
- `[D]` = 学位论文标识码
- 保存地 = 学位授予机构所在地
- 不区分博士 / 硕士（但摘要可注明）

### §3.4 会议论文

**格式（论文集）**：

```
[序号] 主要责任者. 题名[C]//论文集主编. 论文集名. 出版地: 出版者, 出版年: 起止页码.
```

**会议论文（未结集出版）**：

```
[序号] 主要责任者. 题名[C/OL]. 会议名, 召开地, 召开年.
```

**中文范例**：

```
[7] 李华. 数字疗法在抑郁治疗中的应用[C]//中国心理学会. 第二十二届全国心理学学术会议论文集. 长沙: 中国心理学会, 2019: 234-238.
```

**关键字段**：
- `[C]` = 会议论文集
- 主从关系用 `//`（前为单篇文章，后为论文集）

### §3.5 网络资源（电子文献）

**格式**：

```
[序号] 主要责任者. 题名[文献类型/载体类型]. 出版地: 出版者, 出版年(更新或修改日期)[引用日期]. 获取与访问路径.
```

**中文范例**：

```
[8] 中国心理学会. 心理学家伦理守则[EB/OL]. 北京: 中国心理学会, 2018-12-25[2026-04-26]. https://www.cpsbeijing.org/CN/news/news_more.aspx?lcid=84.
```

**英文范例**：

```
[9] American Psychological Association. APA Style 7th Edition[EB/OL]. (2020)[2026-04-26]. https://apastyle.apa.org/.
```

**关键字段**：
- `[EB/OL]` = 网络电子资源（Electronic Bulletin / Online）
- `[J/OL]` = 网络期刊
- 必含**引用日期**（方括号内，2026-04-26 格式）—— 与 APA 7 不同（APA 7 仅在内容易变时要求 retrieved date）

---

## §4 GB/T 7714-2015 vs APA 7 字段级差异表

| 维度 | APA 7 | GB/T 7714-2015 | 差异等级 |
|---|---|---|---|
| **作者-年份引用** | (Hofmann et al., 2012) 文中括注 | [1] 上标方括号顺序编号 / 著者-出版年制（两选一） | **结构差异** |
| **多作者列出规则** | 文中：1-2 位列出，3+ 位首作者+et al.；列表中：≤20 位全列、21+ 位前 19+...+末位 | 文中：[序号]；列表中：≤3 位全列、4+ 位前 3+ 等 | **数量阈值不同** |
| **卷号格式** | *34*(4)—— **斜体** | 34(4)—— **正体** | 字段级 |
| **期刊名格式** | *Cognitive Therapy and Research*—— **斜体** | 心理学报 —— 正体（中文）/ Cognitive Therapy and Research —— 斜体（外文，中国实践） | 中外文分别处理 |
| **DOI 处理** | https://doi.org/10.xxx/xxx | DOI: 10.xxx/xxx 或 [DOI] | 前缀差异 |
| **作者姓名大小写（英文）** | Hofmann, S. G., Asnaani, A. | HOFMANN S G, ASNAANI A —— **姓全大写** | 大小写差异 |
| **页码连字符** | 427–440 —— **en dash** | 427-440 —— **hyphen** | 排版差异 |
| **et al. 用法** | "et al."（斜体可选） | 中文文献："等"（正体）/ 英文文献："et al."（正体） | 中外文区别 |
| **文献类型标识** | 无 | [J] / [M] / [D] / [C] / [EB/OL] **必含** | 强制差异 |
| **版本（专著）** | (3rd ed.) | 3 版 / 3rd ed. | 中外文区别 |
| **出版地** | Thousand Oaks, CA | 加州: 圣奥克斯（中文译）/ Thousand Oaks, CA（保留外文） | 翻译策略 |
| **引用日期（网络）** | 仅内容易变时需 retrieved date | **强制**：[2026-04-26] | 强制度不同 |

**对 Skill 的执行启示**：
- 中文核心期刊（《心理学报》《心理科学进展》《心理科学》）目前**多采用 APA 7 著者-年份制 + 斜体卷号**（混合格式），但参考文献条目要求中文文献按 GB/T 7714 著录、英文文献按 APA 7 著录
- 投稿前**必查目标期刊投稿指南**——三大期刊各自有细微差异
- 中外混排参考文献排序规则（详见 §6）

---

## §5 五大中文核心期刊综述要求

来源：直接访问期刊投稿指南（2026 年 4 月最新核查）

### §5.1 《心理学报》Acta Psychologica Sinica

**主办**：中国心理学会、中科院心理研究所
**频率**：月刊
**期刊定位**：原创实证研究为主

**接受类型**：
- 原创性研究报告
- 元分析（无参考文献数量限制）
- 综述（**仅特约或权威**——一般综述不接受）
- 量表编制（**仅原创构念**——不接受单纯西方量表汉化）

**特殊要求**：
- 摘要：中文 300 字、英文 1 页 4 段约 500 词（**长摘要要求**）
- 参考文献：≤ 50 条（**元分析、综述无此限制**）
- 引言、讨论：分别 ≤ 3500 字
- **必填**：14 项《论文自检报告》（详见 §5.6）；元分析有专门版本
- 预注册：支持"预见"平台 yuju.cn / psyrr.shu.edu.cn
- 数据存缴：建议使用心理科学数据银行

**官网**：xb.psych.ac.cn

### §5.2 《心理科学进展》Advances in Psychological Science

**主办**：中科院心理研究所
**频率**：月刊
**期刊定位**：**专门的综述期刊**——不接受研究报告

**栏目**：
- 主编特邀
- 研究构想（基于已获资助的 NSFC 项目）
- **元分析**（独立栏目）
- 研究前沿
- 研究方法

**特殊要求**：
1. 文题 ≤ 20 字，**必须以科学问题作为文题**——禁用"研究综述、进展、回顾与展望、述评"
2. 摘要 ~200 字，**不要写空话**
3. 关键词 3-5 个
4. 标题层级仅限**三级**（1 / 1.1 / 1.1.1）
5. 三线表，禁用竖线
6. **强制**：投稿前填写《综述论文自我检查报告》并粘贴到首页
7. 元分析栏目稿件需填写《元分析论文自检报告》
8. 研究构想栏目稿件需填写《研究构想栏目论文自检报告》
9. 预注册：建议使用"预见"平台

**特殊判定**：元分析稿件需要"具体的理论贡献或对澄清某一争议有贡献"——**不接受单纯的量化整合**。

**官网**：journal.psych.ac.cn/xlkxjz

### §5.3 《心理科学》Psychological Science（华东师大）

**主办**：中国心理学会、华东师范大学
**频率**：双月刊

**特殊要求**：
- **不接受**一般性综述、元分析与量表编制——综述性稿件应为前沿领域、内容新颖、有自己观点
- 摘要 300-500 字（全英文稿件 500-1,000 字长摘要）
- 长英文摘要 600-1,000 词
- 字数 ≤ 12,000 字
- **2026 年 1 月 1 日起**：不再接受以一次性问卷量表测量收集数据、以中介调节分析为核心证据的稿件（除非新颖概念或巨大被试量）
- 组间设计每组 ≥ 50 人（强烈建议）

**官网**：jps.ecnu.edu.cn

### §5.4 《心理与行为研究》Studies of Psychology and Behavior

**主办**：天津师范大学
**频率**：双月刊

**接受类型**：
- 原创实证研究
- 综述（接受系统综述、元分析；一般综述需有较强理论贡献）
- 量表编制（含量表的中国化修订）

**特殊要求**：
- 中文摘要 300 字左右
- 英文摘要 200-300 词
- 关键词 3-6 个
- 字数 ≤ 12,000 字
- 引言部分文献回顾要求体现历史脉络
- 参考文献 GB/T 7714（中文）+ APA 7（英文）混排

**官网**：journal.tjnu.edu.cn

### §5.5 《心理学探新》Psychological Exploration

**主办**：江西师范大学
**频率**：双月刊

**接受类型**：
- 原创实证研究
- 综述（接受系统综述、整合综述、元分析、理论综述）
- 量表编制
- **特点**：相对其他四刊**更接受理论综述与新颖思辨性文章**

**特殊要求**：
- 中文摘要 200-300 字
- 关键词 3-5 个
- 字数 ≤ 10,000 字
- 引言部分需有清晰研究问题
- 参考文献 GB/T 7714 + APA 7 混排

**官网**：xlxtx.jxnu.edu.cn

### §5.6 《心理学报》14 项自检报告（核心质量清单）

来源：rlrw.nju.edu.cn 转载

1. 与同类研究相比，本研究的**创新性贡献**是什么？
2. 是否使用了与其他论文相同的数据/变量？
3. 国内期刊是否发表过同类研究？是否引用？
4. **问题提出**部分文献回顾是否完备？历史脉络是否清晰？
5. 是否存在**共同方法偏差**？是否检验？
6. 文后参考文献与文中引用是否**一一对应**？
7. 参考文献格式是否规范（GB/T 7714 + APA 7 混排）？
8. 参考文献是否以**近 5 年**文献为主？
9. **英文摘要**是否是大摘要（500 词左右）？
10. 实验材料/量表/问卷是否附在文后？
11. 使用他人量表是否得到授权？
12. 是否对照投稿指南**逐项检查**？
13. 是否请同事进行**挑剔性阅读**？
14. 作者信息是否删除（**双盲审稿**要求）？

**Skill 应用**：综述提交中文核心期刊前，由 SubAgent 按此 14 项做自检；任何"否"项需修订或注明理由。

### §5.7 五大期刊综述类型接受度速查表

| 期刊 | 系统综述 | 元分析 | 整合综述 | 叙述综述 | 理论综述 |
|---|:-:|:-:|:-:|:-:|:-:|
| 心理学报 | △（仅特约） | ✓ | △（仅特约） | ✗ | △（仅特约） |
| 心理科学进展 | ✓ | ✓（专栏） | ✓ | △ | ✓ |
| 心理科学 | ✓ | ✗ | △ | ✗ | ✓（需新颖） |
| 心理与行为研究 | ✓ | ✓ | ✓ | △（需理论贡献） | ✓ |
| 心理学探新 | ✓ | ✓ | ✓ | ✓ | ✓ |

✓ = 接受；△ = 有条件接受；✗ = 明确不接受

详见 §8 关于"中文核心期刊对叙述综述的偏好"。

---

## §6 中英文混合文献处理

### §6.1 中文文献的英文 PI（Parallel Information）字段

中文文献在国际数据库（PubMed、Web of Science、Scopus）中通常有英文译名（题名/作者/单位）作为"Parallel Information"字段。检索中文心理学综述时：

| 中文文献 | 中国数据库（CNKI） | 国际数据库（Web of Science） |
|---|---|---|
| 题名 | 中文原题 | English Translated Title (PI) |
| 作者 | 中文姓名 | Pinyin or English Name (e.g., ZHANG Houcan) |
| 单位 | 中文机构名 | English Affiliation (e.g., Peking University) |
| 期刊名 | 心理学报 | Acta Psychologica Sinica |
| 关键词 | 中文关键词 | English Keywords |

**实操建议**：构建中文心理学综述检索时，**两套关键词同步**：
- CNKI 主检索：用中文关键词
- Web of Science / PsycInfo：用英文 PI 与 Pinyin 作者名（如 `AU=ZHANG H` 检索张姓中国作者）

### §6.2 跨语言同义词组（一概念 → 中英双语词组）

为保证召回率，每个核心概念在中文与英文两端**同时**展开同义词组。范例：

| 概念 | 中文同义词组 | 英文同义词组 |
|---|---|---|
| 抑郁 | 抑郁、抑郁症、抑郁障碍、抑郁症状、重度抑郁 | depression, depressive symptoms, depressive disorder, major depression, MDD |
| 焦虑 | 焦虑、焦虑障碍、焦虑症、焦虑症状、广泛性焦虑、社交焦虑 | anxiety, anxiety disorder, anxiety symptoms, generalized anxiety, social anxiety, GAD |
| 正念 | 正念、正念冥想、正念干预、正念减压、MBSR | mindfulness, mindfulness meditation, mindfulness-based intervention, MBSR, MBCT |
| 认知行为疗法 | 认知行为疗法、CBT、认知治疗、行为治疗 | cognitive behavioral therapy, CBT, cognitive therapy, behavioral therapy |
| 主观幸福感 | 主观幸福感、生活满意度、积极情绪、心理幸福感 | subjective well-being, life satisfaction, positive affect, psychological well-being |
| 共同方法偏差 | 共同方法偏差、同源偏差、CMV、CMB | common method bias, common method variance, CMV, CMB |

**操作技术**：在 EndNote/Zotero 中，把同一概念的中英文文献**合并**为一个 group，方便综述写作时跨语言对照。

### §6.3 中文 / 英文参考文献排序规则

中文核心期刊的参考文献列表通常采用以下排序规则（《心理学报》《心理科学进展》实践）：

1. **中文文献在前，英文文献在后**（部分期刊允许混排）
2. 中文文献按**第一作者姓拼音字母**排序（如 张 → ZHANG，按 Z 排）
3. 英文文献按**第一作者姓字母**排序
4. 同作者多篇按**年份升序**

部分期刊允许"中外混排，按字母统一排序"——以投稿指南为准。

---

## §7 中英文心理学概念映射（30+ 概念）

中文心理学综述涉及英文文献时，必须建立**精确**的概念映射。以下为 30+ 高频概念的中英对照与易错点。

### §7.1 临床与异常心理学（10 条）

| 中文概念 | 英文 | 易错点 |
|---|---|---|
| 抑郁 | depression / depressive disorder | 不要用 sadness（情绪态≠诊断） |
| 焦虑 | anxiety / anxiety disorder | 不要用 worry（worry 仅指特征） |
| 创伤后应激障碍 | posttraumatic stress disorder, PTSD | 不要简写为 trauma |
| 强迫症 | obsessive-compulsive disorder, OCD | 不要用 obsession 替代 |
| 双相障碍 | bipolar disorder | 不要用 manic depression（旧称） |
| 认知行为疗法 | cognitive behavioral therapy, CBT | 注意 CBT 是缩写主称 |
| 正念 | mindfulness | 不要用 attention（注意）替代 |
| 心理弹性 | resilience | 不要用 elasticity（物理术语） |
| 心理韧性 | resilience（同上）/ hardiness | 区分使用语境 |
| 应激 | stress | 不要用 pressure（一般性压力） |

### §7.2 社会与人格心理学（10 条）

| 中文概念 | 英文 | 易错点 |
|---|---|---|
| 自尊 | self-esteem | 不是 self-respect（语义略不同） |
| 自我效能 | self-efficacy | Bandura 专有术语；不是 self-confidence |
| 自我控制 | self-control / self-regulation | self-regulation 范围更广 |
| 主观幸福感 | subjective well-being, SWB | 不是 happiness（happiness 仅 hedonic 部分） |
| 心理幸福感 | psychological well-being, PWB | 与 SWB 区分（Ryff 6 维度模型） |
| 内隐 | implicit | 不要用 unconscious（精神分析术语） |
| 外显 | explicit | 不要用 conscious |
| 人格特质 | personality trait / personality traits | 不要用 character（性格，更狭窄） |
| 大五人格 | Big Five / Five-Factor Model, FFM | 注意 FFM 与 Big Five 等价 |
| 集体主义/个人主义 | collectivism / individualism | Hofstede 经典维度 |

### §7.3 认知与发展心理学（10 条）

| 中文概念 | 英文 | 易错点 |
|---|---|---|
| 工作记忆 | working memory | 不要用 short-term memory（短时记忆，更狭窄） |
| 执行功能 | executive function / executive functioning | 复数 functions 也常见 |
| 注意 | attention | 区分 attention（广义）/ alertness（警觉） |
| 元认知 | metacognition | 不要用 self-awareness |
| 心理理论 | theory of mind, ToM | 专有术语 |
| 认知负荷 | cognitive load | Sweller 专有术语 |
| 流畅性 | fluency | 区分 fluency（流畅）/ flexibility（灵活） |
| 依恋 | attachment | Bowlby/Ainsworth 经典概念 |
| 心理健康 | mental health | 不要用 psychological health（不通用） |
| 情绪调节 | emotion regulation | Gross 经典模型 |

### §7.4 研究方法与统计（10+ 条）

| 中文概念 | 英文 | 易错点 |
|---|---|---|
| 元分析 | meta-analysis | 不是 meta-study |
| 系统综述 | systematic review | 不是 systematic literature review（虽常混用） |
| 整合综述 | integrative review | Whittemore 专有术语 |
| 叙述综述 | narrative review | 不是 review article（review article 是泛称） |
| 调节中介 | moderated mediation | 注意词序——modeator 在前 |
| 中介调节 | mediated moderation | 注意词序——mediator 在前 |
| 调节变量 | moderator variable | 不是 modulator |
| 中介变量 | mediator variable | 不是 mediating variable（语法不当） |
| 共同方法偏差 | common method bias / CMB; common method variance / CMV | 周浩 龙立荣 (2004) 是中文经典文献 |
| 效应量 | effect size | 不是 effect strength |
| 异质性 | heterogeneity | 不是 diversity |
| 出版偏倚 | publication bias | 不要用 publication bias 描述选择性发表 |
| 信度概化 | reliability generalization, RG | 专有术语 |
| 效度概化 | validity generalization, VG | 专有术语 |
| 结构方程模型 | structural equation modeling, SEM | 不是 structural equation model（可作单数）|
| 验证性因子分析 | confirmatory factor analysis, CFA | 不是 confirmation factor analysis |
| 探索性因子分析 | exploratory factor analysis, EFA | 注意 EFA / CFA 区分 |
| 多层模型 | multilevel modeling, HLM | 也称 hierarchical linear modeling |

**总计 40+ 概念**——为综述写作时跨语言对照的核心词表。

---

## §8 中文期刊对综述类型的偏好政策

### §8.1 关键政策事实

中文核心心理学期刊对综述类型有明确偏好，与国际期刊政策**显著不同**：

| 综述类型 | 国际期刊（主流） | 中文核心期刊（主流） |
|---|---|---|
| 系统综述 | 接受 | **接受** |
| 元分析 | 接受 | **接受** |
| 整合综述 | 接受 | **接受**（特别《心理科学进展》） |
| 理论综述 | 接受（如 *Psychological Review*） | **接受**（特别《心理学探新》《心理科学进展》） |
| **叙述综述（一般综述）** | 接受（如 *Annual Review*） | **大多数核心期刊不接受** |

### §8.2 不接受叙述综述的核心期刊（明确）

- 《心理学报》：明确"不接受一般性研究综述——除非特约或极具权威"
- 《心理科学》：明确"综述性稿件应为前沿领域、内容新颖、有自己观点"——拒绝纯描述性叙述综述
- 《心理科学进展》：虽然是综述期刊，但要求"以科学问题作为文题"——禁用"研究综述、进展、回顾与展望、述评"等词作为标题——本质上拒绝传统叙述综述的形式

### §8.3 例外场景（叙述综述仍有市场的场景）

- **学位论文文献综述章节**：博士开题报告、硕士毕业论文的"文献综述"通常允许叙述综述（不强制系统检索协议）
- **课程论文/期刊邀稿**：大学课程的"文献综述"作业通常按叙述综述写
- **研究构想与立项**：NSFC 立项书的文献评述可为叙述综述
- **理论性综述**（《心理学探新》、《心理科学进展》"研究方法"栏目接受）

### §8.4 实操建议

**对 Skill 用户的建议**：
- 若目标是中文核心期刊投稿 → 优先选择**系统综述/元分析/整合综述/理论综述**类型
- 若目标是学位论文章节/课程作业 → 叙述综述可行，但建议提升为整合综述
- 若已有叙述综述初稿想投核心期刊 → 重构为整合综述（添加 Whittemore 5 阶段流程 + 系统化纳入排除标准）

**Skill 决策对接**：参见 `SSOT-REVIEW-TYPES.md` 的综述类型决策树——若用户语境含"中文核心期刊投稿"+"叙述综述"，Skill 应**主动提示**改用整合综述或系统综述。

---

## §9 中文文献质量评估（RoB 特化 —— 中文文献专属偏倚风险）

> **为何单列**：通用 RoB 工具（RoB 2 / ROBINS-I / JBI，详见 `SSOT-ROB-TOOL-MAPPING.md` + `SSOT-PSYCHOLOGY-SUPPLEMENTS.md §3`）默认"研究报告的方法学信息可信且基本完整"。中文文献（尤其 CNKI 期刊文与学位论文）系统性地偏离这两个前提：术语"随机"常名不副实、方法学报告完整度普遍偏低。本节给中文场景在 **L7 提取 / L8 偏倚评估**阶段的**专属特化规则**——不替代通用工具，而是给通用工具喂入正确的判定输入。
> **适用阶段**：L6 去重 / L7 数据提取 / L8 风险偏倚评估（中文文献占比高时必用）。

### §9.1 "自称随机" ≠ 真随机（中文 RCT 的头号偏倚源）

**事实基座**：Wu 等（2009）对 7 种中文期刊 2235 篇自称"随机对照试验"的文献逐篇电话回访，追问随机化的**实际实现方式**，结果仅约 **7%（207 篇）**为真正的随机序列生成；其余大量"随机"实为**按就诊/入院顺序分组、按单双号或床号分组、按就诊先后交替分配、按病房或班级整群分配**——这些都是伪随机（quasi-random）或非随机分配。

> Wu, T., Li, Y., Bian, Z., Liu, G., & Moher, D. (2009). Randomized trials published in some Chinese journals: How many are randomized? *Trials, 10*, 46. https://doi.org/10.1186/1745-6215-10-46

**操作规则**（写进 L7 提取 + L8 RoB 的随机化域判定）：
1. **"随机"一词不作为随机序列生成的充分证据**——中文文献命中"随机分为两组"时，`sequence_generation` 字段**默认置 NI（见 §9.3），不得默认判低风险**。
2. **回读原文找实现证据**：只有明确写出随机数字表 / 计算机随机 / 随机区组 / 抽签 + 分配隐藏（不透明信封 / 中心随机）时，才可判"低风险"。
3. **识别伪随机关键词** → 判高风险（RoB 2 D1 随机化域 / ROBINS-I 混杂域）：按顺序 / 按入院先后 / 按单双号 / 按床号 / 按就诊日期 / 交替分配 / 按班级或病房（整群）分组。
4. **联系作者是最后手段而非首选**：Wu 等的电话核实说明相当比例可经问询澄清，但综述规模下应先按"报告即证据"判定、把不确定研究显式记为 NI，再在敏感性分析中处理（真随机子集 vs 全部纳入两版对照）。

### §9.2 学位论文的偏倚画像（硕博论文 ≠ 期刊文）

中文学位论文（CNKI/万方独家收录量大，是灰色文献主力）有区别于期刊文的**系统性偏倚画像**，L8 评估须按以下特点调整期望——**不因"是学位论文"整体升/降级，而是分维度校准**：

| 维度 | 学位论文典型情况 | RoB / 提取处理 |
|---|---|---|
| **报告详尽度** | 通常**优于**同主题期刊文（篇幅不受版面限制，方法/量表/流程更全） | 常可从论文正文补全期刊版缺失的方法学信息——同一研究**优先取学位论文版**做提取 |
| **同行评审** | **无外部同行评审**（仅答辩委员会内部评审） | 不因"未正式发表"自动降级；但发表偏倚维度须注明其未经期刊评审 |
| **一稿多发** | 学位论文常拆分为 1–N 篇期刊文发表 | **去重关键**：核对作者/样本/数据，学位论文与其衍生期刊文视为**同一研究只计一次**（取信息最全者为 primary，见 §9.3） |
| **统计规范** | 参差较大——部分缺效应量/CI、样本量交代不清 | 缺失量按 `SSOT-EFFECT-SIZE-DECISION` 反算；无法反算入 NI |
| **选择性报告** | 未预注册比例极高 | 结局报告偏倚域默认"有疑虑（some concerns）"起评 |

### §9.3 报告完整度低时的 NI（No Information）处理

CNKI 期刊文（尤其早年、非核心刊）方法学信息缺失是常态。**缺失 ≠ 低风险，也 ≠ 高风险**——须显式编码为 **NI（No Information）**，杜绝"沉默即合格"的静默偏倚。

**NI 编码规则**：
1. **提取阶段三态取值**：结构化编码表对每个 RoB 相关字段（随机化 / 分配隐藏 / 盲法 / 缺失数据 / 结局测量 / 选择性报告）设 `低风险 / 高风险 / NI` 三态；证据不足一律 NI，**禁止把"未提及"默认判低风险**。
2. **RoB 汇总映射**：
   - **RoB 2**：某域证据不足 → 该域判 **"some concerns"**（RoB 2 无独立 NI 档），并在支持性判断栏注明"原文未报告"。
   - **ROBINS-I**：证据不足 → 判 **"No information"** 档（ROBINS-I 原生支持 NI）。
3. **NI 不参与"低风险"计数**：任一关键域为 NI 的研究，整体不得评为"低风险总体偏倚"。
4. **NI 的下游动作**：
   - 敏感性分析：**排除高 NI 研究**重跑主效应，与全纳入版对照（NI 是否驱动结论）。
   - GRADE：大量 NI → risk-of-bias 域降级理由之一。
   - 披露：正文明确"k 篇因原文方法学报告缺失编码为 NI，其偏倚不可确证"。
5. **回读优先**：把期刊文判 NI 前，先查是否有同研究的学位论文版（§9.2）可补全信息，再定 NI。

### §9.4 与通用 RoB 工具的接口

| 通用环节 | 中文特化输入 |
|---|---|
| RoB 2 D1（随机化过程） | §9.1 伪随机识别 → "随机"默认 NI/high 而非 low |
| ROBINS-I 混杂域 | §9.1 按序/按班分组 = 非随机分配的混杂高风险 |
| 结局报告偏倚 | §9.2 学位论文未预注册 → some concerns 起评 |
| 全域 NI 档 | §9.3 三态编码 → ROBINS-I 原生 NI / RoB 2 some concerns |
| 去重（L6） | §9.2 学位论文 ↔ 衍生期刊文同研究只计一次 |

**红线**：本节仅在**中文文献**的偏倚判定上特化通用工具的**输入**，不改通用工具的域结构与判定档次定义（那属 `SSOT-ROB-TOOL-MAPPING.md` 的最终解释权）。

---

## §10 与 SSOT-SEARCH-STRATEGY / SSOT-REPORTING-STANDARDS 的对接清单

### §10.1 与 SSOT-SEARCH-STRATEGY 的关系

| SSOT-SEARCH-STRATEGY 章节 | 本 SSOT 补充内容 |
|---|---|
| §1 PICO → 关键词 | §6.2（跨语言同义词组）+ §7（中英概念映射） |
| §3 布尔逻辑构造 | §1.2（CNKI 单引号差异、`+`、`-` 运算符差异） |
| §3.4 真实可运行检索式 | §1.4（CNKI 完整可运行检索式） |
| §4 数据库选择 | §2.1-§2.3（中文数据库矩阵） |
| §6 引文追踪 | CSSCI 是中文唯一支持被引追踪的数据库（见 §2.1） |
| §10 心理学专属（CNKI 概要） | §1（CNKI 自包含简化版）+ §3-§5（GB/T 7714 + 中文期刊） |

**冲突解决**：本 SSOT 的中文检索内容若与 SSOT-SEARCH-STRATEGY §10 不一致，以本 SSOT 为准（本 SSOT 是 Layer 1.C，但仅在中文专属内容上有最终解释权——与 §A3 SSOT 排序原则一致）。

### §10.2 与 SSOT-REPORTING-STANDARDS 的关系

| SSOT-REPORTING-STANDARDS 章节 | 本 SSOT 补充内容 |
|---|---|
| §3 APA JARS vs PRISMA | §4（GB/T 7714 vs APA 7） |
| §4 期刊强制度评估 | §5（五大中文期刊投稿要求） |
| §5 心理学专属选择 | §5.7（综述类型 × 中文期刊接受度速查） |

### §10.3 与 SSOT-PSYCHOLOGY-SUPPLEMENTS 的关系

中文心理学综述的方法论扩展（如 RVE、Hunter-Schmidt、p-curve）参见 `SSOT-PSYCHOLOGY-SUPPLEMENTS.md`。本 SSOT 仅覆盖中文场景特殊性，不重复定义心理学方法学。

### §10.4 与 SSOT-REVIEW-TYPES 的关系

中文期刊对综述类型的偏好政策（§8）影响 `SSOT-REVIEW-TYPES.md` 的决策树——若用户目标是中文核心期刊投稿，决策树应在"叙述综述"分支提示重构为整合/系统综述。

---

## §11 自检

| 自检项 | 实现 |
|---|---|
| CNKI 完整字段限定符（≥10 个） | §1.1 给出 12 个核心字段 + 完整 21 字段引用 SSOT-SEARCH-STRATEGY §10.3.1 ✓ |
| 真实 CNKI 检索式（非占位符，可运行） | §1.4 给出"正念干预对中国大学生焦虑"完整检索式（5 行布尔嵌套 + CLC 限定 + 时间限定 + 核心限定）✓ |
| 万方、维普简介（与 CNKI 异同） | §2.1（速查表）+ §2.2（等价语法）+ §2.3（最小数据库组合）✓ |
| GB/T 7714-2015 引用格式 5 类 | §3.1（期刊文章）+ §3.2（专著）+ §3.3（学位论文）+ §3.4（会议论文）+ §3.5（网络资源）每类含中英范例 ✓ |
| GB/T 7714 vs APA 7 字段级差异 | §4 给出 12 处差异（卷号、姓名大小写、et al.、文献类型标识等）✓ |
| 中文核心期刊投稿要求（5 刊） | §5 覆盖《心理学报》《心理科学进展》《心理科学》《心理与行为研究》《心理学探新》全部 ✓ |
| 14 项《心理学报》自检报告 | §5.6 全文列出 ✓ |
| 中英文混合文献处理 | §6.1（PI 字段）+ §6.2（跨语言同义词组示例 6 个核心概念）+ §6.3（排序规则）✓ |
| 中英心理学概念映射 ≥ 30 条 | §7 给出 40+ 条（临床 10 + 社会人格 10 + 认知发展 10 + 方法统计 10+）✓ |
| 中文期刊对叙述综述的偏好政策 | §8.1（速查表）+ §8.2（明确不接受清单）+ §8.3（例外场景）+ §8.4（实操建议）✓ |
| 中文文献质量评估（RoB 特化） | §9.1（自称随机≠真随机，Wu 2009）+ §9.2（学位论文偏倚画像）+ §9.3（NI 三态处理）+ §9.4（与通用 RoB 工具接口）✓ |
| 与 SSOT-SEARCH-STRATEGY 的对接 | §10.1 表格化对接（6 章节）✓ |
| 与 SSOT-REPORTING-STANDARDS 的对接 | §10.2 表格化对接（3 章节）✓ |

**Layer 1.C 合规**：
- [x] frontmatter 中 layer: 1.C ✓
- [x] references 引用 SSOT-SEARCH-STRATEGY 与 SSOT-REPORTING-STANDARDS（任务要求）+ SSOT-REVIEW-TYPES、SSOT-LIFECYCLE-12-PHASES、SSOT-PSYCHOLOGY-SUPPLEMENTS（必要的跨 SSOT 关联）✓
- [x] 不重复定义其他 SSOT 已覆盖内容（CNKI 字段全表引用 SSOT-SEARCH-STRATEGY §10.3.1，仅自包含核心 12 字段）✓

**信息源依据**：
- §1（CNKI 语法）：EXPERT_D §10.4
- §2（万方/维普/CSSCI）：EXPERT_D §10.4.5 + 实地核查
- §3-§4（GB/T 7714）：GB/T 7714-2015 国家标准 + APA Publication Manual 7th ed.
- §5（五大期刊要求）：EXPERT_E §6.1（《心理学报》《心理科学进展》《心理科学》） + 直接核查《心理与行为研究》《心理学探新》官方投稿指南
- §5.6（14 项自检）：rlrw.nju.edu.cn 转载《心理学报》自检报告（EXPERT_E §6.3）
- §6-§7（中英处理）：EXPERT_E §6.2.3 + 心理学专业术语扩展
- §8（综述类型偏好）：EXPERT_E §6.1 + §5.3（叙述综述与课程文献综述）
- §9（中文文献质量评估）：Wu et al. 2009 *Trials* 10:46（DOI 10.1186/1745-6215-10-46，中文自称随机核实）+ Cochrane RoB 2 / ROBINS-I 三态偏倚框架（原创中文场景操作化）

---

---

## §12 应用与回归导航

| 调用 Skill / SSOT | 调用阶段 / 章节 | 应集成的章节 | 读完应回到 |
|---|---|---|---|
| field-overview-review | 中文场景 L4 + L11 | §1 CNKI 检索 + §3 GB/T 7714 + §5 期刊偏好 | SKILL.md §4 L4 中文检索 → L11 写作 |
| field-evolution-review | 中文场景 L4 + L11 | §1-§2 检索 + §3-§4 引用 | SKILL.md §4 L4 + L11 |
| literature-set-review | 中文场景 L11 | §3-§4 GB/T 7714 + §6 中英混排 | SKILL.md §4 L11 写作 |
| systematic-review | 中文场景 L4 + L11 | §1-§5 完整 + §8 期刊偏好 | SKILL.md §4 L4 + L11 |
| meta-analysis | 中文场景 L11 | §3-§5 引用 + §8 期刊偏好 | SKILL.md §4 L11 |
| theoretical-review | 中文场景 | §5《心理科学进展》偏好 + §6 中英处理 | SKILL.md §4 L11 论证写作 |
| SSOT-SEARCH-STRATEGY | §10 中文专属 | §1-§2 中文数据库语法（被引用） | SEARCH §10 心理学专属 |
| SSOT-REPORTING-STANDARDS | §5 心理学 | §3-§4 GB/T 7714（替代 APA 7） | REPORTING §5 中文期刊 |

---

**文档结束**。Skill 中触发本 SSOT 加载的关键词：中文综述、CNKI、心理学报、心理科学进展、GB/T 7714、中英文混排参考文献、中文核心期刊、《心理科学》、《心理与行为研究》、《心理学探新》、中文期刊投稿。

Wave 5.2.2-A 修缮：应用 C7 frontmatter 三字段类型分层 + 使用判定块 + 应用与回归导航 + boundary 改"必读触发"措辞。
