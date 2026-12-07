---
ssot_id: SSOT-EXPERT-METHODOLOGY-INSIGHTS
version: 1.0.0
last_updated: 2026-04-28
authority: Decisional
layer: 1.A
authored_by: 主 Agent (专家补充)

references:
  hard_dependencies: []
  boundary_partners:
    - SSOT-AI-FAILURE-DEFENSES  # 同层 1.A 互引（双向） — 本 SSOT 关注方法论可实现性边界 + 教材冲突仲裁；SSOT-AI-FAILURE-DEFENSES 关注 LLM 失败模式防御。两者互补不重复（详见维度 3.1 引用）
  weak_references: []

cross_layer_consumers:
  - skill: field-overview-review
    stage: 跨阶段（仲裁参考）
    action: 教材冲突仲裁 / Whittemore 5 阶段 LLM 损耗披露
  - skill: field-evolution-review
    stage: 跨阶段（仲裁参考）
    action: 教材冲突仲裁 / Wong 6 步 LLM 模拟披露 / Cooper Step 5 LLM 编排
  - skill: literature-set-review
    stage: 跨阶段（仲裁参考）
    action: 教材冲突仲裁 / 路径 A/B 决策依据
  - skill: systematic-review
    stage: 跨阶段（仲裁参考）
    action: 教材冲突仲裁 / 学习模式简化点的方法学依据
  - skill: meta-analysis
    stage: 跨阶段（仲裁参考）
    action: 教材冲突仲裁 / 双人提取 LLM 编排 / Hunter-Schmidt artifact correction 立场
  - skill: theoretical-review
    stage: 跨阶段（仲裁参考）
    action: 教材冲突仲裁 / AI 推理原创性披露
  - ssot: SSOT-MODE-PROFILES
    section: §6
    purpose: 学习模式披露规则的方法论理由

purpose: 主 Agent 方法论判断与立场（5 维度）：LLM 框架可实现性边界 / 教材冲突仲裁 / Open Science 时代审查 / 研究生现实约束 / 与 SSOT-AI-FAILURE-DEFENSES 互补。
boundary: |
  本 SSOT 关注方法论的可实现性边界 + 教材冲突的仲裁立场 + 时代现实约束；不关注 LLM 失败模式（见 SSOT-AI-FAILURE-DEFENSES）。
  5 维度判断是 **Decisional** 的——所有引用本 SSOT 的 Skill 必须按这 5 维度立场执行，避免不同 Skill 各自发明答案导致用户体验割裂。
---

# SSOT-EXPERT-METHODOLOGY-INSIGHTS

> **使用判定**：此 SSOT 在以下任一条件成立时由综述 Skill 主动加载：
> (1) Cooper / Cochrane / JBI 等教材在某具体方法上观点冲突时（仲裁立场参考）
> (2) LLM 框架边界问题（教材方法在 LLM 实现下的损耗）
> (3) Open Science 时代审查（预注册披露 / 复制危机响应）
> 不在以上任一条件时，作为方法学参考但非阶段必读。

> **何时该读 / 读完回到哪**：
> - **何时该读**：仅在教材方法冲突 / LLM 损耗披露 / Open Science 审查时按需读；不需要无条件加载
> - **读完回到哪**：回到原阶段 SubAgent 工作上下文，将仲裁立场融入决策档案

**性质**：本 SSOT 承载主 Agent 的方法论判断与立场，不是教材的复述。教材（Cooper / Cochrane / JBI / Borenstein / Whittemore / Hart / Booth）都假设理想环境——团队、订阅多个数据库、具备统计支持、不限时长。这些假设在两类常见场景中都不成立：(1) LLM/SubAgent 框架下的自动化综述；(2) 心理学研究生独自完成的综述。本 SSOT 将这两类现实纳入显式判断。

**与 SSOT-AI-FAILURE-DEFENSES 的边界**：本 SSOT 关注**方法论的可实现性边界 + 教材冲突的仲裁立场 + 时代现实约束**；AI-FAILURE-DEFENSES 关注**4 类 LLM 失败模式的识别与防御机制**。两者互补，不重复。本 SSOT 维度 3.1 处仅做引用，不展开。

**5 维度判断在本 SSOT 中是 Decisional 的**——所有引用本 SSOT 的 Skill 必须按这 5 维度的立场执行，避免不同 Skill 各自发明答案导致用户体验割裂。

---

## 目录（TOC）

- 维度 1：LLM 框架下方法论的可实现性边界
  - 1.1 双盲筛选/双人提取的 LLM 实现规范
  - 1.2 方案预注册的 LLM 现实
  - 1.3 MCP 调用的局限与披露原则
  - 1.4 统计执行的 LLM 现实
- 维度 2：教材冲突仲裁立场（5 处冲突）
  - 2.1 JBI vs Cochrane 在范围综述上的定位
  - 2.2 APA JARS vs PRISMA 的 12 处条目差异
  - 2.3 Schmidt-Hunter vs Hedges-Olkin 元分析传统
  - 2.4 Whittemore 整合综述 vs PRISMA-ScR 范围综述
  - 2.5 trim-and-fill 的方法学地位
- 维度 3：教材没说但 AI 综述必须解决的问题
  - 3.1 LLM 综述的特定失败模式（引用 SSOT-AI-FAILURE-DEFENSES）
  - 3.2 SubAgent 任务粒度的设计原则
  - 3.3 教材引用的真实性核查
- 维度 4：心理学研究生的现实约束
  - 4.1 严格模式 vs 学习模式（与 SSOT-MODE-PROFILES 对接）
  - 4.2 数据库订阅有限的应对
  - 4.3 统计软件门槛
  - 4.4 课程截止时间紧
- 维度 5：Open Science 时代的额外审查
  - 5.1 复制危机对综述的冲击
  - 5.2 预注册声明强制
  - 5.3 p-curve / z-curve / RoBMA 的应用
  - 5.4 综述本身的预注册（Registered Reports for Reviews）
- 维度 6：本 SSOT 的演化机制

---

## 维度 1：LLM 框架下方法论的可实现性边界

教材假设的"双盲""独立性""预注册""完整 PRISMA"都在人类团队、多人协作、有时间预注册、有 R/SPSS 统计软件的前提下定义。LLM 框架下，每一项都需要重新定义"什么样算合规、什么样需要披露"。本维度给出落地规范。

### 1.1 双盲筛选/双人提取的 LLM 实现规范

#### 立场

LLM 框架下"双盲"**可以实现但必须显式披露其与人类双盲的差异**。两个 SubAgent 由同源 LLM 派生，独立性受限——不假装等同于两位独立的人类审稿者。

#### 操作规范

**两个独立 SubAgent 视为"两位独立审稿者"**，但必须满足三条约束：

1. **不同 Prompt（含不同视角侧重）**：两个 SubAgent 的 Prompt 不能复制粘贴。例如，一个聚焦"纳入条件是否满足"，另一个聚焦"是否存在排除信号"。视角差异是独立性的来源。
2. **第三方 SubAgent 仲裁**：当两个 SubAgent 判断不一致时，由第三方独立 SubAgent（同样使用不同 Prompt）做仲裁，不允许两个原 SubAgent 互相讨论。
3. **输出量化一致性**：必须输出 Cohen's κ 或 % agreement，作为方法学透明度的最低要求。

#### 强制披露

在 PRISMA-S 或方法论章节中加入以下声明（按场景调整中英文）：

> "本综述的双盲筛选/双人提取由 LLM SubAgent 实现。两个 SubAgent 由同源大模型派生，独立性受限于训练数据的同源性。Cohen's κ 解读时应打折扣——它反映的是不同 Prompt 下的判断稳定性，不等同于两位人类审稿者之间的独立判断一致性。"

**反对意见处理**：有人会说"这等于承认 LLM 双盲不算双盲，那为什么还做？"——回答：(1) 比单人单 SubAgent 更接近教材标准；(2) 不同 Prompt 强迫的视角差异可识别明显遗漏；(3) 显式披露使读者可据此校准信任度。完全不做或者假装等同人类，都是更差的选择。

#### 与教材的冲突

- **AMSTAR 2 项 5/6** 要求"双人独立筛选/提取"——LLM 框架下该项应判 "Partial Yes" 而非 "Yes"，并在 16 项总评中如实降级
- **PRISMA 2020 条目 5** 要求列出筛选者数量与独立性——LLM 框架下应写"由 N 个 SubAgent 各自独立完成"而不是简单填"2"

### 1.2 方案预注册的 LLM 现实

#### 立场

**强制声明状态，不强制实际注册**。即使未注册也必须声明"未注册"——这是 JARS / PRISMA / *Psychological Review* 的硬要求，与是否实际注册无关。

#### 实际门槛

预注册（PROSPERO / OSF Registries / "预见"）需要：
- 提前数月制定 protocol（与"用户当下要求出综述"冲突）
- 注册账号、跨平台资料填写（增加非技术门槛）
- 用户独自做综述时缺乏团队 review，protocol 质量较低

#### 操作规范

| 场景 | 预注册要求 | 必须披露 |
|---|---|---|
| 顶刊投稿（*Psychological Review*）| 强烈推荐已注册 | 注册 ID + 平台 |
| 中文核心期刊（《心理学报》《心理科学进展》）| 推荐"预见"平台 | 状态 |
| 课程作业 / 开题报告 | 不强制 | 状态（"未注册"也写） |
| 系统综述 / 元分析 | 投稿时强烈推荐 | 状态 |
| 叙述综述 / 理论综述 | 不要求 | 不强制声明 |

引用：JARS-Quant 2018 + PRISMA 2020 条目 24a + *Psychological Review* 政策（"Articles must state whether or not any work was preregistered"）

### 1.3 MCP 调用的局限与披露原则

#### 立场

**现有 MCP 覆盖度有限，必须在 PRISMA-S 中显式披露自动化检索范围 + 用户应做的补充检索**。

#### 当前 MCP 覆盖现状

| 数据库 | MCP 状态 | 覆盖度 |
|---|---|---|
| Semantic Scholar | 可用（已实测多陷阱，见 Memory） | 综合覆盖、心理学覆盖中等 |
| OpenAlex | 可用 | 综合覆盖 |
| **APA PsycInfo** | **无 MCP** | 心理学最关键库，必须用户外部检索 |
| **Web of Science** | 无 MCP | 引文追踪、SSCI 必备 |
| **Scopus** | 无 MCP | 引文追踪备选 |
| **CNKI / 万方 / 维普** | 无 MCP | 中文场景必备 |
| **PubMed/MEDLINE** | 部分（通过 NCBI E-utilities）| 临床/健康心理学必备 |
| **ProQuest Dissertations** | 无 MCP | 灰色文献（论文集） |
| **PsyArXiv** | 无 MCP | 心理学预印本 |

#### 操作规范

每个综述 Skill 在生成 PRISMA-S 模板时必须包含"自动化检索 vs 用户补充检索"的双轨记录：

```markdown
## Database Coverage Disclosure

**Automated MCP-based retrieval**:
- Semantic Scholar (via MCP): N records
- OpenAlex (via MCP): N records

**User-supplied supplementary retrieval (REQUIRED)**:
- [ ] APA PsycInfo: ____ records | retrieval date: ____
- [ ] Web of Science: ____ records | retrieval date: ____
- [ ] PubMed/MEDLINE: ____ records | retrieval date: ____
- [ ] CNKI (中文场景): ____ records | retrieval date: ____
- [ ] Other: ____

**Coverage Limitation Statement**:
This review's automated retrieval was limited to MCP-accessible databases (Semantic Scholar, OpenAlex). User-supplied supplementary retrieval covered databases without MCP coverage. The combined retrieval still may miss [field-specific gaps].
```

#### 必读联动

详细 PRISMA-S 16 项模板见 SSOT-PRISMA-S-TEMPLATE.md。本节定义的是 LLM 框架下的**披露原则**，不是模板细节。

### 1.4 统计执行的 LLM 现实

#### 立场（2026-06 改：本地真跑，覆盖旧"用户外部跑"——见项目决策）

**统计执行 = Claude Code 在本地 R 环境直接跑 `Rscript`**（meta-analysis 场景）。LLM 生成 R 代码后，由 Claude Code 本地真跑 metafor 等；原始输出（`summary()`/`warnings()`/`sessionInfo()`）原样入审计包；红黄绿灯由 `audit_parse.R` 从 `rma` 对象字段直接算出 flag JSON（**不让 LLM 读 summary 文本判数字**）。图表 = ma-plots 固定渲染器（四件套 forest/funnel/PRISMA/RoB，QC exit≠0）+ `ssci-plots`（通用统计图出口/样式底座）。保留内核：**不编造统计结果、可复现、人在签核点担责**；不假装"无需人审"——人审判断点、机器审执行。

#### 操作规范

- **代码生成 + 本地执行路径**：meta-analysis Skill 生成 R 代码模板（metafor / robumeta / clubSandwich / psychmeta / metaSEM / weightr / RoBMA），由 Claude Code 本地 `Rscript` 真跑（不再让用户复制到外部环境跑后回填）
- **原始输出留痕**：`summary()`/`warnings()`/`sessionInfo()` 原样进审计包（侧车文件 + 审核卡⑤段下钻），可复现
- **红灯由 R 算**：`audit_parse.R` 从 `rma` 对象算 flag JSON → `render_audit_card.R` 渲染审核卡，人在 7 签核点审"判断对不对"
- **诚实局限**：R 代码仍由 LLM 生成，可能有编译通过但结果错误的细微 bug；缓解 = 回归测试套件 + 原始输出可人工复核 + 至少一项敏感性分析 + 人审签核
- **图表**：四件套（forest / funnel / PRISMA / RoB）= ma-plots 固定渲染器（meta-analysis 内置，QC exit≠0）；路径模型图等通用统计图 = ssci-plots

#### 与 APA MARS 的冲突

APA MARS 要求 "statistical code and where it can be found (e.g., a supplement)"——LLM 生成的代码必须可获取。本 SSOT 立场：Skill 输出的 R 代码模板视为"代码可获取"的实现，用户在论文 Supplement 中提供本 Skill 生成的代码即合规。

---

## 维度 2：教材冲突仲裁立场

多本教材在多个具体方法论问题上观点不同。本维度给出主 Agent 的仲裁立场——所有 Skill 必须按此执行，避免不同 Skill 给出冲突答案。每条冲突给出立场 + 理由 + 执行方式。

### 2.1 冲突 2.1：JBI vs Cochrane 在范围综述上的定位

#### 冲突描述

- **JBI 立场**（JBI Manual 2024 Ch.10）：范围综述是**独立类型**，与系统综述并列，有自己的方法学（Arksey & O'Malley 2005 / Levac 2010 / Peters 2020 / PRISMA-ScR）
- **Cochrane 立场**：范围综述偏向系统综述的**前置工作**（scoping work），不视为独立产出形态

#### 主 Agent 仲裁

**采纳 JBI 立场**：范围综述是独立类型，有 PRISMA-ScR 报告标准，可作为最终产出。

#### 理由

1. **心理学场景下范围综述常作为独立产出**——特别是新兴交叉领域（如数字心理健康、AI 与心理学交叉），用户需要先做 scoping mapping 再决定是否值得做 systematic review
2. **PRISMA-ScR 已有正式报告标准**——这本身证明范围综述在国际方法学界已被承认为独立类型
3. **Grant & Booth 2009 的 14 类型分类**也将 scoping review 列为独立类型
4. **EXPERT_E §5 的心理学综述类型本土化**支持此立场

#### 执行方式

- `field-overview-review` Skill 提供"整合综述（Whittemore）+ 范围综述（PRISMA-ScR）"双路径
- SSOT-REVIEW-TYPES 决策树明示范围综述是独立类型
- SSOT-REPORTING-STANDARDS 提供 PRISMA-ScR 完整 22 项条目

### 2.2 冲突 2.2：APA JARS vs PRISMA 的 12 处条目差异

#### 冲突描述

详见 EXPERT_E §2.2 的 12 处差异列表。核心差异包括：

| # | 维度 | JARS | PRISMA |
|---|---|---|---|
| 1 | 假设分组 | 必须分 primary / secondary / exploratory | 不要求 |
| 2 | 心理测量学特征 | 强制（信度/效度） | 不要求 |
| 3 | 构念效度 | 强制讨论 | 不要求 |
| 4 | 测量误差伪迹校正 | 强制（Hunter-Schmidt 框架） | 不要求 |
| 5 | 理论框架 | 强制 | 仅要求 rationale |
| 6 | 元回归与调节 | 区分预设/事后 | 不区分 |
| 7 | 效应量 + CI | 绝对强制 | "if applicable" |
| 8 | 小样本校正 | 强制讨论 | 不强制 |
| 9 | 贝叶斯方法 | 明确支持 | 不专门论述 |
| 10 | 统计代码 | 绝对位置要求 | 措辞较弱 |
| 11 | 不利与有害效应 | 独立小节 | 仅要求报告 |
| 12 | APA 写作规范 | 强制 | 不约束 |

#### 主 Agent 仲裁

**心理学场景以 JARS 为准；非心理学场景以 PRISMA 为准**。

#### 理由

1. **JARS 是 PRISMA 的扩展**而不是替代——满足 JARS 自动满足 PRISMA 的多数条目
2. **APA 旗舰期刊**（特别是 *Psychological Review*）明确推荐 JARS
3. **心理学的测量学传统**（信度、效度、心理测量伪迹）使 JARS 的扩展条目不可省略
4. **非心理学场景**强行套 JARS 会增加用户负担（如要求心理测量学特征对一篇医学综述无意义）

#### 执行方式

- SSOT-REPORTING-STANDARDS.md 同时提供两套清单
- 用户场景路由：
  - 提到 APA / 心理学 / JARS / 量表 / 信度 / 效度 → JARS 套件
  - 默认 / 提到 Cochrane / 临床医学 → PRISMA 套件
  - 跨学科（如健康心理学）→ 推荐 JARS（含 PRISMA 子集）

### 2.3 冲突 2.3：Schmidt-Hunter vs Hedges-Olkin 元分析传统

#### 冲突描述

- **Schmidt-Hunter 传统**（Hunter & Schmidt 1990, 2004; Schmidt & Hunter 2015 / psychmeta R 包）：
  - 强调 artifact correction（信度衰减、范围限制、二分化、构念有效性不全）
  - bare-bones meta-analysis + 多种 artifact corrections
  - 心理学测量学起家，适合心理测量元分析

- **Hedges-Olkin 传统**（Hedges & Olkin 1985 / Borenstein 2e / metafor R 包）：
  - Hedges' g 小样本校正、固定/随机效应模型、I²/Q/τ²
  - 国际默认，适合干预效应元分析
  - Cochrane Handbook 主流

#### 主 Agent 仲裁

**默认 Hedges-Olkin（更通用）；心理测量元分析（量表元分析、信度概化）切换 Schmidt-Hunter**。

#### 理由

1. **Hedges-Olkin 是国际默认**——Cochrane Ch.10、PRISMA 假设、metafor 默认都是这套
2. **Schmidt-Hunter 有专属适用场景**——量表元分析、信度概化、相关性元分析（特别是工业组织心理学和教育心理学）需要 artifact correction
3. **两者不互斥**——可同时报告 Hedges-Olkin 主分析 + Schmidt-Hunter 敏感性分析

#### 执行方式

- meta-analysis Skill 提供两条路径
- 决策依据：**是否涉及量表的心理测量学**
  - 是 → Schmidt-Hunter（psychmeta）路径
  - 否 → Hedges-Olkin（metafor）路径
- 决策树（具体见 SSOT-EFFECT-SIZE-DECISION 末段）
- 详细 R 代码模板分两套

### 2.4 冲突 2.4：Whittemore 整合综述 vs PRISMA-ScR 范围综述

#### 冲突描述

- **Whittemore & Knafl (2005)**：5 阶段（problem identification / literature search / data evaluation / data analysis / presentation），数据分析子分 4 步（reduction / display / comparison / conclusion drawing）。允许跨范式整合（量化 + 质性）。
- **PRISMA-ScR**：22 条目报告标准，重点是检索透明度 + charting 可视化 + 叙述综合。允许跨范式但不强制整合。

**重叠点**：都允许跨范式整合，都不要求 RoB / GRADE，都用叙述综合方法。

**关键差异**：
- Whittemore 5 阶段更结构化（侧重方法步骤）
- PRISMA-ScR 报告标准更严（侧重报告条目）

#### 主 Agent 仲裁

**field-overview-review 的两条路径并存**：
- Whittemore 整合路径（侧重新概念整合、跨范式综合）
- PRISMA-ScR 范围路径（侧重 mapping、文献全景）

用户在 SKILL.md 顶层决策树中选择，不强制其一。

#### 理由

1. **两者目的不同**——整合综述追求"新概念合成"，范围综述追求"领域全景 mapping"
2. **用户场景多样**——硕士开题需要 mapping → 范围；博士论文需要理论建构 → 整合
3. **报告标准不强制冲突**——Whittemore 不规定报告条目，PRISMA-ScR 不规定方法步骤，可叠加

#### 执行方式

- field-overview-review SKILL.md 顶层决策树指明何时选哪条
- SSOT-REVIEW-TYPES.md 决策树明示两类的判断标准
- 选择信号：
  - 用户提到"整合""综合""理论建构""new conceptualization" → Whittemore
  - 用户提到"范围""mapping""scoping""了解领域全貌" → PRISMA-ScR

### 2.5 冲突 2.5：trim-and-fill 的方法学地位

#### 冲突描述

- **传统观点**（早期教材，Cochrane v5 时代）：trim-and-fill 是出版偏倚的标准检验
- **Cochrane v6.4+ 立场**（W0B4b §6 已识别）：Cochrane Ch.13 v6.4 在敏感性分析章节中**并未将 trim-and-fill 列为推荐方法**，已**实际降级**其地位
- **理由**（Cochrane v6.4+）：trim-and-fill 仅在异质性低且不对称完全归因于非报告偏倚时有效；其假设条件与现实严重不符，敏感性差，结论易误导

#### 主 Agent 仲裁

**保留 trim-and-fill 作为附加报告而非主要检验**。主要用：
- **Egger 回归检验**（连续效应量 / Mean Difference / Risk Difference，≥ 10 研究）
- **Harbord 检验**（odds ratio，≥ 10 研究）
- **Peters 检验**（OR 备选）
- **Selection Models**（Vevea & Hedges weight-function model，weightr R 包）—— 敏感性分析

#### 理由

1. **Cochrane v6.4+ 已显式降级**——继续推荐 trim-and-fill 为主分析与最新教材立场冲突
2. **心理学独有补充工具**（p-curve / p-uniform / PET-PEESE / RoBMA）比 trim-and-fill 更可靠
3. **trim-and-fill 仍有教学价值**——可作为附加报告说明出版偏倚检验的多角度

#### 执行方式

- SSOT-SYNTHESIS-METHODS.md 中标注此调整：
  - 主分析方法：Egger / Harbord / Peters（按效应量类型选）
  - 敏感性分析：selection models（weightr）+ p-curve / RoBMA（心理学场景）
  - 附加报告：trim-and-fill（明示其假设局限性）
- meta-analysis Skill 不默认调用 trim-and-fill；仅在用户明确要求时生成代码并附假设警告

---

## 维度 3：教材没说但 AI 综述必须解决的问题

教材的方法论假设是人类做综述。在 LLM/SubAgent 框架下，新增的失败模式、任务粒度、引用真实性核查等问题，教材未覆盖。本维度给出针对性策略。

### 3.1 LLM 综述的特定失败模式

详见 SSOT-AI-FAILURE-DEFENSES.md（4 类失败 + 防御）：
- 引用幻觉（编造看似合理的论文）
- 效应夸大（"r=0.3 = strong"）
- 置信幻觉（数据稀薄处过自信）
- 采样偏倚放大（训练数据偏向 → 检索文献偏向）

本 SSOT 不重复展开。引用 SSOT-AI-FAILURE-DEFENSES 即可获得操作级防御机制。

### 3.2 SubAgent 任务粒度的设计原则

#### 立场

**1 SubAgent = 1 SSOT 或 1 Skill 或 1 验证维度**——保持任务边界清晰、产出可独立校验、避免范围爆炸。

#### 反模式

- **不为节省 SubAgent 数量牺牲质量**：把多个 SSOT 塞给一个 SubAgent 表面节省 token，实际产出粗糙、相互妥协
- **不为最大并行牺牲依赖序**：忽略 SSOT 间引用关系强行并行，导致下游 SubAgent 引用上游"占位符"——产出错位

#### 正确做法

- 信息源穷尽：SubAgent 数量 = 独立信息源数量（参见 `multi-phase-quality-orchestration.md` 原则 1）
- 评审维度正交：每个评审 SubAgent 聚焦一个独立维度（原则 2）
- 综合是独立阶段：评审完后必有专门综合 SubAgent（原则 3）
- 执行遵循依赖序：定义共享标准的基础组件先完成（原则 4）
- 评审与执行的角色隔离：评审 SubAgent 与创建者完全不同（原则 5）

#### 执行方式

- 所有 Skill 内的 SubAgent 模板（subagent-templates.md）按本原则设计
- 每个 SubAgent 任务包含：必读路径 + 任务 + 输出契约 + 自检清单
- 主 Agent 派发前先识别依赖图

### 3.3 教材引用的真实性核查

#### 立场

**所有引用必须可追溯**（行号 / 章节 / DOI）；综述完成后必须全量 grep 真实性。

#### 反模式

- 凭训练知识给出引用（"Cohen 1988 说 d=0.5 是 medium effect"——此引用真实，但凭印象就可能写错版本号或页码）
- 模糊引用（"PRISMA 标准指出..."——不指明年版、条目、行号）
- 改写后忘记加引用源

#### 正确做法

| 引用类型 | 强制格式 |
|---|---|
| Cooper 5e | `(Cooper 5e Ch.X line YYYY)` 或 `(Cooper 5e p.YYY)` |
| Cochrane Handbook | `(Cochrane v6.5 Ch.X §Y.Y)` |
| PRISMA | `(PRISMA 2020 Item 16a)` |
| APA JARS | `(JARS-Quant Table 9 §Y)` |
| AMSTAR 2 | `(AMSTAR 2 Item N)` |
| GRADE | `(GRADE Handbook §X)` |
| 学术期刊 | DOI 必备 |

#### 执行方式

- 综述完成后由独立验证 SubAgent grep 全部教材引用
- 抽样验证：随机抽 10% 引用回原文核对
- 若引用无法追溯 → 删除该引用而不是保留含糊版本

#### 与 academic-reference-verification 的对接

参见全局规则 `academic-reference-verification.md`：所有学术引用必须通过 Semantic Scholar / OpenAlex / CrossRef 验证标题、作者、年份、期刊。AI 综述的引用真实性核查同时要求：教材引用 + 学术引用双重验证。

---

## 维度 4：心理学研究生的现实约束

教材都假设理想环境（团队、订阅多个数据库、统计支持、不限时长）。研究生独自做综述时，每条假设都不成立。本维度给出现实约束下的可执行规范。

### 4.1 严格模式 vs 学习模式（与 SSOT-MODE-PROFILES 对接）

#### 立场

每个综述 Skill 必须支持"严格模式"和"学习模式"两条路径，由用户在触发时显式声明或由 Skill 主动询问。

#### 模式定义

| 维度 | 严格模式 | 学习模式 |
|---|---|---|
| **适用场景** | 顶刊投稿基准 | 课程作业 / 开题报告 |
| **PRISMA 流程图** | 必备 | 必备 |
| **PRISMA-S 16 项** | 全部 | 至少 8 项核心 |
| **预注册** | 强烈推荐 | 不要求（声明状态即可） |
| **双盲筛选** | 全部步骤 LLM 双 SubAgent + Cohen's κ | 单 SubAgent + 抽样人工核查 |
| **双人提取** | 全部 LLM 双 SubAgent + 仲裁 | 单 SubAgent |
| **RoB 评估** | 完整（按设计选工具） | 简化为 3-4 关键项 |
| **GRADE** | 完整 5 降级 + 3 升级 | 跳过 |
| **AMSTAR 2 自评** | 完整 16 项 | 跳过 |
| **报告标准** | PRISMA 2020 27 项全部 + JARS（心理学） | PRISMA 核心 8-10 项 |

#### 执行方式

- 详细模式定义见 SSOT-MODE-PROFILES.md
- 本 SSOT 提供模式存在的**理由**与**用户场景判断**——SSOT-MODE-PROFILES 提供具体清单
- 学习模式必须在综述末尾披露：

> "本综述使用学习模式简化路径，跳过 [GRADE / AMSTAR 2 自评等]，简化 [RoB 评估]。如需投稿请改用严格模式重做。"

### 4.2 数据库订阅有限的应对

#### 立场

**优先用学校常用订阅库（APA PsycInfo + Google Scholar + CNKI）+ MCP 库（Semantic Scholar / OpenAlex）；缺其他库则在 PRISMA-S 中明示**。

#### 操作规范

| 场景 | 推荐策略 |
|---|---|
| 学校订阅 APA PsycInfo | 优先用，PsycInfo + Semantic Scholar 联合检索 |
| 学校订阅 Web of Science / Scopus | 用作引文追踪 |
| 学校订阅 CNKI | 中文场景必用 |
| 缺 PubMed/MEDLINE | 用 Semantic Scholar / OpenAlex 部分覆盖 |
| 缺 ProQuest Dissertations | 灰色文献用 PsyArXiv / OSF / Google Scholar 补 |

#### 披露要求

PRISMA-S 模板中：

> "Coverage Limitation: This review's database coverage was constrained by the user's institutional subscriptions. APA PsycInfo / [其他库] were retrieved through institutional access; [缺失库] were not directly retrieved but partial coverage was approximated through Semantic Scholar / OpenAlex aggregation."

### 4.3 统计软件门槛

#### 立场

**meta-analysis Skill 提供 R 代码模板 + 用户运行指引；不假设用户精通 R**。

#### 操作规范

- R 代码模板包含：
  - 包安装命令（`install.packages(c("metafor", "robumeta", ...))`）
  - 数据格式说明（输入 CSV 模板）
  - 完整运行步骤（注释每一行作用）
  - 常见错误与排查
- 产图：用户在 R 中导出锁定 CSV → forest / funnel 由 ma-plots 固定渲染器产出（meta-analysis SKILL §13.2）；路径模型图等通用统计图走 ssci-plots
- 提供"R 入门最小子集"：用户首次接触时的最小可运行示例

#### 与 APA MARS 对接

APA MARS 要求"statistical code and where it can be found"——本 SSOT 立场是 Skill 生成的代码即满足"代码可获取"，用户在论文 Supplement 中提供本 Skill 输出的代码 + 数据即合规。

### 4.4 课程截止时间紧

#### 立场

**提供"快速但合规"路径**：跳过预注册、跳过双盲、保留 PRISMA 流程图与基本筛选。在综述中显式披露简化点。

#### 操作规范

| 阶段 | 严格模式耗时 | 快速合规耗时 | 简化点 |
|---|---|---|---|
| L1 类型识别 | 0.5h | 0.1h | 用决策树快速定位 |
| L2 PICO 构造 | 1h | 0.5h | 单 SubAgent + 用户确认 |
| L3 预注册 | 1-3 day | 0 | 跳过，仅声明 |
| L4 检索策略 | 2h | 1h | PICO 直接生成关键词，跳过 PRESS 同行评审 |
| L5 检索执行 | 1h | 0.5h | 主用 MCP，缺库标注 |
| L6 筛选 | 4h | 1h | 单 SubAgent 筛选 + 抽样人工核查 |
| L7 提取 | 4h | 1.5h | 单 SubAgent + 关键字段优先 |
| L8 RoB | 2h | 0.5h | 简化 3-4 关键项 |
| L9 综合 | 4h | 2h | 叙述综合为主 |
| L10 GRADE | 1h | 0 | 跳过 |
| L11 写作 | 6-12h | 3-5h | 简化讨论部分 |
| L12 自评 | 1h | 0 | 跳过 AMSTAR 2 |

#### 披露要求

```markdown
## Method Limitations

This review was completed under time-constrained conditions (course assignment / preliminary protocol). The following methodological steps were simplified:
- [ ] No preregistration (status declared per JARS requirement)
- [ ] Single-reviewer screening (sampled human verification: N=__)
- [ ] Single-reviewer extraction
- [ ] Simplified RoB assessment (3-4 key items per study)
- [ ] No GRADE assessment
- [ ] No AMSTAR 2 self-assessment

For publication-quality submission, this review should be re-conducted under strict mode.
```

---

## 维度 5：Open Science 时代的额外审查

复制危机以来（2015 OSC, *Science*），心理学综述新增多个审查维度。教材（特别是早期版本）覆盖不全。本维度补充时代要求。

### 5.1 复制危机对综述的冲击

#### 关键标志

- **OSC 2015** (*Science*, 349, aac4716)：100 项心理学经典研究中仅 36-39% 成功复制
- **Many Labs 系列**（Klein et al. 2014, 2018）：多实验室同时复制
- **Camerer et al. 2018** (*Nature*)：21 项 Nature/Science 中仅 13 项复制成功
- **Registered Replication Reports** (*Perspectives on Psychological Science*)
- **NIH 严谨性与可重复性政策**（2020）

#### 心理学综述应否分析"复制成功率"？

**立场：至少披露纳入研究的预注册比例**。完整的复制成功率分析（如 z-curve）作为可选 Tier 2。

#### 操作规范

每个心理学综述（特别是元分析）必须报告：

| 维度 | 强制级别 |
|---|---|
| 纳入研究的预注册比例（% pre-registered）| [强制] *—心理学* |
| 复制研究 vs 原始研究的效应量比较（如可识别）| [推荐] |
| 数据/代码可获取性（% open data / open code）| [推荐] |
| z-curve 期望复制率（ERR）| [可选] *—Tier 2* |
| Many Labs 项目结果是否纳入 | [推荐] *—相关领域* |

#### 执行方式

- meta-analysis Skill 在 L9 综合阶段加入"复制证据"子章节
- 与 5.3 的 p-curve / z-curve 工具联动

### 5.2 预注册声明强制（与维度 1.2 对接）

#### 立场

**即使未注册也要声明**——这是 JARS / PRISMA 2020 / *Psychological Review* 的硬要求，不是本 SSOT 创造的规范。

#### 中文场景

"预见"平台（中国心理学会推动，psyrr.shu.edu.cn / yuju.cn）仍较新，可声明：
- "未在中文综述预注册平台注册"
- 或使用 OSF Registries（接受国际投稿，含中文支持）
- 或使用 PROSPERO（接受国际投稿）

#### 双层披露规范

```markdown
## Preregistration Statement

[选其一]

### A. Preregistered
"This review's protocol was pre-registered on [PROSPERO/OSF Registries/预见] before [data extraction/screening] began. Registration ID: [ID]. Stable link: [URL]. Any deviations from the pre-registered protocol are reported in [section/supplement]."

### B. Not Preregistered
"This review was not pre-registered. We followed [PRISMA 2020 / JARS-Quant] reporting guidelines for the final report."
```

注：本规范来自 *Psychological Review* 政策原文。

### 5.3 p-curve / z-curve / RoBMA 的应用

#### 立场

**meta-analysis Skill 必须支持**这些心理学独有工具。p-curve 用作出版偏倚检测的补充（非替代 funnel plot）。

#### 工具适用矩阵

| 工具 | 主要用途 | 适用条件 | R 包 |
|---|---|---|---|
| p-curve | evidential value 诊断 | 全部研究都报 p < .05 | dmetar::pcurve / app.p-curve.com |
| p-uniform / p-uniform* | 效应量校正（含偏倚） | 显著性研究为主 | puniform |
| PET-PEESE | 偏倚校正回归 | 异质性中等 | （手动 metafor）|
| Selection Models（Vevea-Hedges）| 建模发表选择 | 大样本（≥ 30 研究）| weightr |
| z-curve | 期望复制率 ERR | 含部分非显著研究 | zcurve |
| RoBMA | 贝叶斯模型平均 | 综合多种偏倚检测 | RoBMA |

#### 执行方式

- meta-analysis Skill 在 L9 综合阶段必须输出 ≥ 3 种心理学专用工具的结果（不只是 funnel plot + Egger）
- 工具组合推荐：p-curve（诊断）+ PET-PEESE（校正）+ Selection Models（敏感性分析）
- 替代 / 补充：RoBMA 提供贝叶斯综合（小样本场景表现稳健）

#### 与 funnel plot / Egger 的关系

不替代——funnel plot + Egger（连续）/ Harbord（OR）仍是基础。心理学专用工具是**补充**，特别在以下场景：
- 显著性研究偏多（p-curve 必备）
- 复制研究纳入（z-curve 必备）
- 跨学科证据综合（RoBMA 必备）

### 5.4 综述本身的预注册（Registered Reports for Reviews）

#### 立场

**Registered Reports for Reviews 兴起**。在 systematic-review Skill 中作为 Tier 2 推荐。

#### 现状

- 多个期刊（*Cortex*, *BMC Medicine*, *Royal Society Open Science*, *AIMS Public Health*）支持 Registered Reports for Reviews
- 协议（Stage 1）经同行评审后期刊承诺接受最终综述（Stage 2）—— 与传统综述不同
- *Psychological Review* 接受 Registered Reports

#### 操作规范

- systematic-review Skill 提供"Registered Report 路径"作为可选模式
- 协议应包含：
  - PICO 完整定义
  - 检索策略 + 数据库清单
  - 筛选 / 提取流程
  - 综合方法（RoB / GRADE 计划）
  - 偏离协议的处理预案
- 协议长度：3000-5000 词（不含检索策略附录）

#### 与 PRISMA-P 的关系

PRISMA-P 是协议报告标准，Registered Reports 是出版机制——两者可叠加。Registered Report 协议必须满足 PRISMA-P。

---

## 维度 6：本 SSOT 的演化机制

#### 立场

本 SSOT 的 5 维度判断会随实践积累迭代。**每 6 个月主 Agent 审视一次，用户反馈视为优先输入**。

#### 演化触发条件

- **MCP 覆盖度变化**：新 MCP 出现（如 PsycInfo MCP 上线）→ 维度 1.3 调整
- **教材新版**：Cooper 6e、Cochrane v7、JARS 更新 → 维度 2 仲裁立场可能变化
- **新失败模式发现**：实践中发现的 LLM 综述新失败 → 与 SSOT-AI-FAILURE-DEFENSES 同步更新
- **用户反馈**：用户在使用中发现的具体冲突 / 简化点 / 披露漏洞 → 优先纳入下一版

#### 版本演进规则

- 主版本号（如 1.0 → 2.0）：5 维度结构变化（新增维度 / 删除维度）
- 次版本号（如 1.0 → 1.1）：单一维度的立场调整、新增冲突、披露文本更新
- 修订号（如 1.0.0 → 1.0.1）：拼写、引用格式、行号修正

#### 与下游 Skill 的同步

每个引用本 SSOT 的 Skill 在 SKILL.md 顶层记录引用版本号：
```markdown
Methodology insights from SSOT-EXPERT-METHODOLOGY-INSIGHTS v1.0.0 are applied throughout this skill.
```

主 SSOT 升级时，主 Agent 同步检查所有下游 Skill 是否需要联动更新。

#### 用户反馈通道

- 用户在使用过程中发现立场冲突 / 披露漏洞 / 现实约束 → 直接报告
- 主 Agent 评估后纳入下一版 SSOT
- 重大变化（如维度 2 仲裁立场调整）需向所有用户披露

---

## 应用与回归导航

| 调用 Skill | 调用阶段 | 应集成的章节 | 读完应回到 |
|---|---|---|---|
| field-overview-review | L9 整合综述 | 维度 2.X Whittemore 5 阶段仲裁 + 维度 3 LLM 损耗披露 | SKILL.md §4 L9 整合写作 |
| field-evolution-review | L9 元叙事 | 维度 2.X Wong 6 步仲裁 + 维度 3 LLM 模拟披露 | SKILL.md §4 L9 元叙事综合 |
| literature-set-review | L0 / L1 | 维度 2.X 路径 A/B 仲裁 | SKILL.md §3 L0 自审 |
| systematic-review | L3 模式 | 维度 4 学习模式现实约束 + 维度 2 教材冲突 | SKILL.md §3 L3 模式决策 |
| meta-analysis | L9.1 / L9.2 | 维度 2 双人提取 + Hunter-Schmidt 立场 | SKILL.md §4.2 L9.1 双人提取编排 |
| theoretical-review | L11 论证 | 维度 3 AI 推理原创性披露 | SKILL.md §4 L11 论证写作 |
| SSOT-MODE-PROFILES | §6 披露规则 | 维度 4 现实约束理由 | MODE-PROFILES §6 学习模式披露 |

---

## 文档结束

**自检**：
- [x] 5 维度齐全（每维度独立成节）
- [x] 维度 2 教材冲突 5 处仲裁齐全（每条立场+理由+执行方式）
- [x] 与 SSOT-AI-FAILURE-DEFENSES 边界清晰（维度 3.1 仅引用不重复）
- [x] 与 SSOT-MODE-PROFILES 对接说明清晰（维度 4.1 提供理由，SSOT-MODE-PROFILES 提供清单）
- [x] 含 TOC（目录）
- [x] 标注 authored_by: 主 Agent (专家补充)
- [x] frontmatter 完整（C7 三字段类型分层 + cross_layer_consumers）
- [x] 使用判定块 + 应用与回归导航段（应用 C7）
