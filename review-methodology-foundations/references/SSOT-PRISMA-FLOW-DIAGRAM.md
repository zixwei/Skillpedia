---
ssot_id: SSOT-PRISMA-FLOW-DIAGRAM
version: 1.0.0
last_updated: 2026-04-28
authority: Decisional
layer: 1.B

references:
  hard_dependencies:
    - SSOT-LIFECYCLE-12-PHASES
  boundary_partners: []
  weak_references:
    - SSOT-PRISMA-S-TEMPLATE

cross_layer_consumers:
  - skill: systematic-review
    stage: L6 / L11
    action: PRISMA 2020 流程图（4 阶段计数 + 排除理由）
  - skill: meta-analysis
    stage: L11
    action: 联合 SR 工作流的 PRISMA 2020 流程图
  - skill: field-overview-review
    stage: 路径 B
    action: PRISMA-ScR 流程图（范围综述）
  - skill: field-evolution-review
    stage: 路径 B
    action: 元叙事综合流程图
  - skill: literature-set-review
    stage: 不强制
    action: （已有文献集，通常不画 PRISMA 流程图）
  - skill: theoretical-review
    stage: 不强制
    action: （理论综述无 PRISMA 流程图要求）
  - ssot: SSOT-PRISMA-S-TEMPLATE
    section: §1
    purpose: 检索结果计数对接 Identification 框
  - ssot: SSOT-REPORTING-STANDARDS
    section: §3 Item 16a
    purpose: PRISMA 2020 报告标准 Item 16a 流程图

purpose: PRISMA 2020 流程图四阶段（Identification/Screening/Eligibility/Included）字段定义、计数规则、Markdown/Mermaid/ASCII 模板，以及 PRISMA-ScR 流程图差异。
boundary: |
  本 SSOT 覆盖**流程图绘制**（4 阶段计数与可视化）；不覆盖检索过程文档化（见 SSOT-PRISMA-S-TEMPLATE 弱引用——Identification 框计数从 PRISMA-S Item 15-16 来）。
  探索式综述（无 PRISMA-S 要求）不强制本 SSOT；仅 SR / MA / FO 路径 B / FE 路径 B 适用。
---

# SSOT-PRISMA-FLOW-DIAGRAM：PRISMA 2020 流程图字段与模板

> **使用判定**：此 SSOT 在以下任一条件成立时由综述 Skill 主动加载：
> (1) systematic-review L6 / L11 阶段绘制 PRISMA 2020 流程图（4 阶段计数）
> (2) scoping review 路径 B 同样需要 PRISMA-ScR 流程图
> (3) FO 升级到 SR / LS 切到 SR 时流程图字段对齐
> 探索式综述（无 PRISMA-S 要求）不需要本 SSOT。

> **何时该读 / 读完回到哪**：
> - **何时该读**：SR/MA 在 L6 筛选完成后读；L11 写作阶段绘制流程图时回读
> - **读完回到哪**：回到本 Skill SKILL.md §4 L11 写作 → 嵌入 Methods 节流程图

## 目录（TOC）

- [§0 用途与读法](#0-用途与读法)
- [§1 PRISMA 2020 流程图四阶段总览](#1-prisma-2020-流程图四阶段总览)
- [§2 各阶段计数字段定义](#2-各阶段计数字段定义)
- [§3 文字模板（Markdown 表格）](#3-文字模板markdown-表格)
- [§4 Mermaid 模板（可视化）](#4-mermaid-模板可视化)
- [§5 ASCII 模板（fallback）](#5-ascii-模板fallback)
- [§6 PRISMA 2020 vs 2009 流程图差异](#6-prisma-2020-vs-2009-流程图差异)
- [§7 PRISMA-ScR 流程图（范围综述差异）](#7-prisma-scr-流程图范围综述差异)
- [§8 与其他 SSOT 的对接清单](#8-与其他-ssot-的对接清单)
- [§9 版本与维护](#9-版本与维护)

---

## 0. 用途与读法

### 0.1 本 SSOT 的角色

本文件是 **PRISMA 2020 流程图（Flow Diagram）** 的单一事实来源。涵盖：4 阶段字段定义、计数项规范、文字/Mermaid/ASCII 三种模板、PRISMA 2020 vs 2009 差异、PRISMA-ScR（范围综述）差异。

适用 SSOT-LIFECYCLE-12-PHASES 的 **L6（筛选纳入）** 阶段产出，及 **L11（写作报告）** 阶段引用 (PRISMA 2020 Item 16a)。

### 0.2 何时使用

- **强制使用**：systematic-review、meta-analysis 必须包含完整 PRISMA 2020 流程图 (PRISMA 2020 Item 16a)
- **推荐使用**：field-overview-review（采取 scoping 路径时用 PRISMA-ScR 流程图）、field-evolution-review、literature-set-review
- **不强制**：theoretical-review（理论综述不强制流程图）

### 0.3 与功能层 SSOT 的边界

| SSOT | 角色 |
|---|---|
| **SSOT-PRISMA-FLOW-DIAGRAM**（本文） | 流程图字段定义 + 三种模板 |
| **SSOT-PRISMA-S-TEMPLATE** | 检索环节文档化（16 项），与本流程图的 Identification 阶段对接 |
| **SSOT-REPORTING-STANDARDS** | 综述类型 × 报告标准映射，含哪类综述强制流程图 |
| **SSOT-LIFECYCLE-12-PHASES** | L6 阶段的输入输出定义 |

---

## 1. PRISMA 2020 流程图四阶段总览

PRISMA 2020 流程图分为 **4 个阶段**，区分**新综述（new review）**与**更新综述（updated review）** (PRISMA 2020 Item 16a)。

| 阶段 | 英文名 | 核心动作 | 关键计数 |
|---|---|---|---|
| **1. Identification** | Identification | 从所有信息源识别记录 | 数据库记录数、登记库记录数、其他方法识别数 |
| **2. Screening** | Screening | 去重 + 题录筛选 + 全文检索 | 去重数、自动化排除数、筛选总数、排除数、未获取全文数 |
| **3. Eligibility** | Eligibility（在 PRISMA 2020 中合并入 Screening 列）| 全文合格性评估 | 全文评估数、按理由排除数 |
| **4. Included** | Included | 纳入综述/合成 | 纳入研究数、纳入报告数 |

**注意 (PRISMA 2020)**：PRISMA 2020 流程图将 Eligibility 列与 Screening 合并，把"reports assessed for eligibility"放在 Screening 列底部。逻辑上仍是 4 阶段，但视觉上为 3 列（Identification / Screening + Eligibility / Included）。本 SSOT 沿用官方"4 阶段"语义命名以保持术语一致。

---

## 2. 各阶段计数字段定义

所有字段名严格按 PRISMA 2020 官方版本 (PRISMA 2020 Item 16a；https://www.prisma-statement.org/prisma-2020-flow-diagram)。**不允许任意改写。**

### 2.1 Identification 阶段字段

| 字段（官方英文） | 中文 | 必填 | 说明 |
|---|---|---|---|
| Records identified from databases | 从数据库识别的记录数 | 是 | 列出每个数据库（PsycInfo、PubMed、Scopus 等）及其命中数 |
| Records identified from registers | 从登记库识别的记录数 | 是 | 试验注册库（ClinicalTrials.gov 等） |
| Records identified from websites | 从网站识别的记录数 | 仅"其他方法"使用 | 与数据库分支并列的另一来源分支 |
| Records identified from organisations | 从机构识别的记录数 | 仅"其他方法"使用 | 联系组织/作者获取 |
| Records identified from citation searching | 通过引文追踪识别的记录数 | 仅"其他方法"使用 | 雪球/前向后向引文追踪 |

### 2.2 Screening 阶段字段

| 字段（官方英文） | 中文 | 必填 | 说明 |
|---|---|---|---|
| Duplicate records removed | 去除的重复记录数 | 是 | 例如使用 Bramer 6 步法 / EndNote 去重后剔除 |
| Records marked as ineligible by automation tools | 自动化工具标记为不合格的记录数 | 是（PRISMA 2020 新增） | 如 Rayyan 自动排除、ML 分类器 |
| Records removed for other reasons | 其他原因去除的记录数 | 是 | 如非英文/中文（如适用预设语言限制） |
| Records screened | 筛选的记录数 | 是 | 题录（标题/摘要）筛选总数 = 识别数 - 去重数 - 自动化排除数 - 其他 |
| Records excluded | 排除的记录数 | 是 | 题录筛选后排除数 |
| Reports sought for retrieval | 寻求获取全文的报告数 | 是 | 题录筛选后通过的待全文评估数 |
| Reports not retrieved | 未获取的报告数 | 是 | 因数据库订阅、馆际互借失败等无法获取全文 |
| Reports assessed for eligibility | 评估合格性的报告数 | 是 | 实际进入全文评估 = sought - not retrieved |
| Reports excluded（with reasons） | 排除的报告数（含理由）| 是 | 全文评估后排除，**必须列出每条理由及对应数量** (PRISMA 2020 Item 16b) |

### 2.3 Eligibility 阶段字段

PRISMA 2020 把 Eligibility 视觉上并入 Screening 列底部。计数项即 §2.2 中的 `Reports assessed for eligibility` 与 `Reports excluded`。

### 2.4 Included 阶段字段

| 字段（官方英文） | 中文 | 必填 | 说明 |
|---|---|---|---|
| Studies included in review | 纳入综述的研究数 | 是 | "研究"层面（不同报告可能描述同一研究） |
| Reports of included studies | 纳入研究的报告数 | 是 | "报告"层面（一项研究可能对应多份报告，如主报告 + 长期随访） (PRISMA 2020 区分 study vs report) |

### 2.5 更新综述（Updated review）特有字段

针对更新综述，PRISMA 2020 提供专用模板，额外区分：

| 字段 | 说明 |
|---|---|
| Studies included in previous version | 上一版综述纳入的研究数 |
| Reports of studies included in previous version | 上一版纳入研究对应的报告数 |
| New studies included | 本次更新新纳入的研究数 |
| Total studies included in updated review | 更新版总纳入研究数 |
| Studies from previous version no longer eligible | 上一版纳入但本次更新已不合格的研究数（含理由） |

---

## 3. 文字模板（Markdown 表格）

适用于不便插入图形的报告环境。**所有计数字段必须填写实际数字，不留 `n=__`**。

### 3.1 新综述模板

| 阶段 | 字段 | 数量 | 备注 |
|---|---|---|---|
| **Identification** | Records identified from databases | n=___ | PsycInfo n=___; PubMed n=___; Scopus n=___ |
|  | Records identified from registers | n=___ | ClinicalTrials.gov n=___ |
|  | Records identified from other methods（websites）| n=___ | 来源:___ |
|  | Records identified from other methods（organisations）| n=___ | 联系:___ |
|  | Records identified from other methods（citation searching）| n=___ | 雪球追踪 |
| **Screening** | Duplicate records removed | n=___ | 工具:___（如 EndNote） |
|  | Records marked as ineligible by automation tools | n=___ | 工具:___（如 Rayyan） |
|  | Records removed for other reasons | n=___ | 理由:___ |
|  | Records screened | n=___ |  |
|  | Records excluded（after title/abstract screening）| n=___ |  |
|  | Reports sought for retrieval | n=___ |  |
|  | Reports not retrieved | n=___ | 理由:___ |
| **Eligibility** | Reports assessed for eligibility | n=___ |  |
|  | Reports excluded（with reasons）| n=___ | **逐条列出**：理由 1（n=___）、理由 2（n=___）、…… |
| **Included** | Studies included in review | n=___ |  |
|  | Reports of included studies | n=___ |  |

### 3.2 排除理由列表（Reports excluded）

PRISMA 2020 Item 16b 强制要求，全文阶段排除的报告必须按理由分类计数：

| 排除理由 | 数量 |
|---|---|
| Wrong population / participants | n=___ |
| Wrong intervention / exposure | n=___ |
| Wrong comparator | n=___ |
| Wrong outcome | n=___ |
| Wrong study design | n=___ |
| Conference abstract only（无全文）| n=___ |
| Duplicate of included study | n=___ |
| Other（具体说明）| n=___ |

---

## 4. Mermaid 模板（可视化）

可直接拷贝到 Markdown 文档（GitHub、Obsidian、VS Code Markdown Preview 均渲染）。**已验证语法正确。**

### 4.1 新综述 Mermaid 模板

```mermaid
flowchart TD
    A1["Records identified from databases<br/>(n = ___)"] --> B1
    A2["Records identified from registers<br/>(n = ___)"] --> B1
    A3["Records identified from other methods:<br/>Websites (n = ___)<br/>Organisations (n = ___)<br/>Citation searching (n = ___)"] --> B6

    B1["Records before screening<br/>(n = ___)"] --> B2["Duplicate records removed (n = ___)<br/>Records marked ineligible by automation tools (n = ___)<br/>Records removed for other reasons (n = ___)"]
    B2 --> B3["Records screened<br/>(n = ___)"]
    B3 --> B4["Records excluded<br/>(n = ___)"]
    B3 --> B5["Reports sought for retrieval<br/>(n = ___)"]
    B5 --> B7["Reports not retrieved<br/>(n = ___)"]
    B5 --> B6["Reports assessed for eligibility<br/>(n = ___)"]
    B6 --> B8["Reports excluded with reasons:<br/>Reason 1 (n = ___)<br/>Reason 2 (n = ___)<br/>Reason 3 (n = ___)"]
    B6 --> C1["Studies included in review<br/>(n = ___)<br/>Reports of included studies (n = ___)"]

    classDef identification fill:#e3f2fd,stroke:#1976d2
    classDef screening fill:#fff3e0,stroke:#f57c00
    classDef included fill:#e8f5e9,stroke:#388e3c
    class A1,A2,A3 identification
    class B1,B2,B3,B4,B5,B6,B7,B8 screening
    class C1 included
```

### 4.2 更新综述 Mermaid 模板（含上一版对接）

```mermaid
flowchart TD
    P1["Studies included in previous version (n = ___)<br/>Reports of studies in previous version (n = ___)"] --> M1
    A1["Records identified from databases<br/>(new search since last version, n = ___)"] --> B1
    A2["Records identified from registers<br/>(n = ___)"] --> B1
    A3["Records from other methods<br/>(n = ___)"] --> B6

    B1["Records before screening (n = ___)"] --> B2["Duplicates removed (n = ___)<br/>Automation excluded (n = ___)<br/>Other (n = ___)"]
    B2 --> B3["Records screened (n = ___)"]
    B3 --> B4["Records excluded (n = ___)"]
    B3 --> B5["Reports sought (n = ___)"]
    B5 --> B7["Reports not retrieved (n = ___)"]
    B5 --> B6["Reports assessed for eligibility (n = ___)"]
    B6 --> B8["Reports excluded with reasons (n = ___)"]
    B6 --> M1["New studies included (n = ___)"]
    M1 --> M2["Total studies in updated review (n = ___)<br/>Studies from previous version no longer eligible (n = ___)"]

    classDef previous fill:#f3e5f5,stroke:#7b1fa2
    classDef new fill:#e3f2fd,stroke:#1976d2
    classDef merged fill:#e8f5e9,stroke:#388e3c
    class P1 previous
    class A1,A2,A3,B1,B2,B3,B4,B5,B6,B7,B8 new
    class M1,M2 merged
```

### 4.3 渲染验证清单

- [ ] Mermaid 语法版本：`flowchart TD`（PRISMA 顶到底布局，与官方一致）
- [ ] 节点 ID 唯一（A1/A2/.../C1）
- [ ] 字段名严格按 PRISMA 2020 官方英文
- [ ] HTML `<br/>` 软换行（Mermaid 兼容）
- [ ] 引号 `"..."` 包裹含特殊字符的标签

---

## 5. ASCII 模板（fallback）

适用于纯文本场景（终端、不渲染 Mermaid 的旧 Markdown 渲染器、邮件）。

### 5.1 新综述 ASCII 模板

```
┌─────────────────────────────────────────────────────────────┐
│  IDENTIFICATION                                             │
├─────────────────────────────────────────────────────────────┤
│  Records identified from:                                   │
│    Databases (n = ___)                                      │
│      └ PsycInfo (n=___), PubMed (n=___), Scopus (n=___)     │
│    Registers (n = ___)                                      │
│  Records identified from other methods:                     │
│    Websites (n = ___)                                       │
│    Organisations (n = ___)                                  │
│    Citation searching (n = ___)                             │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│  SCREENING                                                  │
├─────────────────────────────────────────────────────────────┤
│  Records removed before screening:                          │
│    Duplicate records removed (n = ___)                      │
│    Records marked as ineligible by automation tools (n=___) │
│    Records removed for other reasons (n = ___)              │
│                              │                              │
│                              ▼                              │
│  Records screened (n = ___)                                 │
│      └→ Records excluded (n = ___)                          │
│                              │                              │
│                              ▼                              │
│  Reports sought for retrieval (n = ___)                     │
│      └→ Reports not retrieved (n = ___)                     │
│                              │                              │
│                              ▼                              │
│  Reports assessed for eligibility (n = ___)                 │
│      └→ Reports excluded, with reasons (n = ___):           │
│           Reason 1 (n = ___)                                │
│           Reason 2 (n = ___)                                │
│           Reason 3 (n = ___)                                │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│  INCLUDED                                                   │
├─────────────────────────────────────────────────────────────┤
│  Studies included in review (n = ___)                       │
│  Reports of included studies (n = ___)                      │
└─────────────────────────────────────────────────────────────┘
```

### 5.2 选择建议

| 场景 | 推荐模板 |
|---|---|
| 期刊投稿（要求矢量图）| 用 PRISMA 官方 Shiny App / Word 模板生成 PNG/SVG |
| GitHub README / 在线文档 | Mermaid 模板（自动渲染） |
| 终端输出 / 邮件 / 纯文本 | ASCII 模板 |
| 报告附录补充 | Markdown 表格（§3.1） |

---

## 6. PRISMA 2020 vs 2009 流程图差异

PRISMA 2020 流程图相对 2009 版有 **5 处关键变化** (PRISMA 2020 Item 16a)：

| # | 差异 | 2009 版 | 2020 版 |
|---|---|---|---|
| 1 | 信息源分支 | 仅 "Records identified through database searching" + "Additional records identified through other sources" | 拆分为 **数据库 / 登记库** 两分支，"其他方法"细分为 **网站 / 机构 / 引文追踪** 三子分支 |
| 2 | 自动化工具 | 无 | **新增** "Records marked as ineligible by automation tools"（反映 ML/AI 辅助筛选普及） |
| 3 | 全文获取失败 | 无 | **新增** "Reports not retrieved"（区分"未获取"与"获取后排除"） |
| 4 | 研究 vs 报告 | "Studies included in qualitative/quantitative synthesis" | 区分 **Studies included** 与 **Reports of included studies**（同一研究可能多份报告） |
| 5 | 更新综述 | 无专用模板 | **新增** 更新综述模板（含 previous version 对接） |

**实操影响**：从 2009 版迁移到 2020 版时，需重新核对并补充自动化排除数、未获取报告数、研究/报告区分数据。仅修改图标题不构成"使用 PRISMA 2020"。

---

## 7. PRISMA-ScR 流程图（范围综述差异）

范围综述（scoping review）使用 **PRISMA-ScR** 而非 PRISMA 2020 (PRISMA-ScR Item 14；Tricco et al., *Ann Intern Med* 2018;169:467)。

### 7.1 关键差异

| 维度 | PRISMA 2020 | PRISMA-ScR |
|---|---|---|
| **流程图强制度** | 强制（Item 16a）| 推荐（"理想流程图"，Item 14）|
| **术语** | extraction（提取）| **charting**（绘制、归类） |
| **质量评估** | RoB（必备 Item 11+18）| critical appraisal（**可选** Item 12+16）|
| **排除理由要求** | 全文排除必须列理由（Item 16b）| 各阶段排除理由"建议"列出，非强制 |
| **"研究" vs "报告"区分** | 强制区分 | 用 "sources of evidence"（不限于研究）|

### 7.2 PRISMA-ScR 流程图字段调整

PRISMA-ScR 流程图复用 PRISMA 2020 的 4 阶段骨架，但替换以下术语：

| PRISMA 2020 字段 | PRISMA-ScR 替换字段 |
|---|---|
| Studies included in review | **Sources of evidence included in review** |
| Reports of included studies | **Sources of evidence included**（不区分研究 vs 报告，因含非研究证据如政策文件、专家意见）|
| Reports excluded with reasons | **Sources of evidence excluded** |

### 7.3 范围综述使用决策

| 情境 | 用哪个流程图 |
|---|---|
| 严格 PRISMA 系统综述 / 元分析 | PRISMA 2020 |
| 范围综述 / 证据图谱（evidence map） | PRISMA-ScR |
| 整合综述（integrative review，Whittemore 法）| **可用** PRISMA 2020（推荐）或 PRISMA-ScR（如重在地图证据）|
| 叙述综述（traditional narrative review）| 不强制，但**推荐**用 PRISMA-ScR 以提升透明度 |
| 理论综述（theoretical review）| 不强制，可省略 |

详见 SSOT-REVIEW-TYPES §综述类型决策树。

### 7.4 PRISMA-ScR 2024 更新提示

PRISMA-ScR 2024 更新版正在制订（截至 2026-04-26 尚未正式发布），预计反映 PRISMA 2020 流程图框架与近年 scoping 方法学进展。**当前以 2018 版为准**，关注官方公告。

---

## 8. 与其他 SSOT 的对接清单

| 对接 SSOT | 对接点 | 引用规范 |
|---|---|---|
| **SSOT-LIFECYCLE-12-PHASES** | L6（筛选纳入）阶段产出本流程图 | "L6 输出包含 PRISMA 2020 流程图（参见 SSOT-PRISMA-FLOW-DIAGRAM §3-§5）" |
| **SSOT-PRISMA-S-TEMPLATE** | Identification 阶段计数对应 PRISMA-S 项 15（Total records）+ 项 16（Deduplication）| "数据库命中数填入流程图前先在 PRISMA-S 项 15 文档化" |
| **SSOT-REPORTING-STANDARDS** | 综述类型映射决定使用 2020 / ScR / NMA 中哪个流程图变体 | "查 SSOT-REPORTING-STANDARDS §综述类型 × 流程图标准" |
| **SSOT-REVIEW-TYPES** | 综述类型决策树决定流程图变体 | "范围综述路径请用 PRISMA-ScR 流程图" |
| **systematic-review Skill** | L6 + L11 模板引用本文 | "SKILL.md 中给出 Mermaid 模板占位 + 链接本 SSOT" |
| **meta-analysis Skill** | L6 + L11 + 最终图 = 内置 ma-plots `prisma_flow.py` 固定命令渲染（counts YAML 契约 `meta-analysis/references/prisma-flow-contract.md`，QC exit≠0；MA SKILL §13.2/§13.4） | 同上 |

---

## 9. 版本与维护

### 9.1 版本

- **当前版本**：1.0.0
- **基础**：PRISMA 2020 (Page et al., *BMJ* 2021;372:n71；Item 16a) + PRISMA-ScR 2018 (Tricco et al., *Ann Intern Med* 2018;169:467)
- **官方资源**：
  - PRISMA 2020 流程图：https://www.prisma-statement.org/prisma-2020-flow-diagram （Shiny App + Word/PDF 模板）
  - PRISMA-ScR：https://www.prisma-statement.org/scoping

### 9.2 更新触发

- PRISMA 2020 官方更新（如出 PRISMA 2025）→ 主版本号 +1
- PRISMA-ScR 2024 正式发布 → 次版本号 +1，§7 章节内容刷新
- 新增 PRISMA 扩展（NMA / IPD / DTA / Equity）的流程图变体 → 增订 §10（变体附录）

### 9.3 自检清单（Skill 引用本 SSOT 前）

- [ ] 使用流程图变体与综述类型匹配（systematic→2020；scoping→ScR）？
- [ ] 所有计数字段已填实际数字（无遗留 `n=___`）？
- [ ] 全文排除已按 Item 16b 列理由及对应数量？
- [ ] 区分了研究（studies）与报告（reports）？
- [ ] 选用模板形式（Mermaid / ASCII / 表格 / 官方矢量）与发布渠道匹配？
- [ ] 对更新综述，已对接上一版数据？

---

## §10 应用与回归导航

| 调用 Skill | 调用阶段 | 应集成的章节 | 读完应回到 |
|---|---|---|---|
| systematic-review | L6 / L11 | §1-§5 完整模板 | SKILL.md §4 L6 筛选 → L11 写作 |
| meta-analysis | L11 | §1-§5（联合 SR） | SKILL.md §4 L11 → forest plot |
| field-overview-review | 路径 B | §7 PRISMA-ScR | SKILL.md §4.3 路径 B 范围综述 |
| field-evolution-review | 路径 B | §1 + 时间分布展示 | SKILL.md §4.3 元叙事综合 |
| SSOT-PRISMA-S-TEMPLATE | §1 | Identification 计数对接 | PRISMA-S §16 字段填写 |
| SSOT-REPORTING-STANDARDS | §3 Item 16a | PRISMA 2020 报告标准 | REPORTING §4 Methods 节嵌入 |

---

## 文档结束。引用本 SSOT 时请使用：`参见 review-methodology-foundations/SSOT-PRISMA-FLOW-DIAGRAM.md §N`。
