---
ssot_id: SSOT-AI-FAILURE-DEFENSES
version: 1.0.0
last_updated: 2026-04-28
authority: Decisional
layer: 1.A
authored_by: 主 Agent (专家补充)

references:
  hard_dependencies: []
  boundary_partners:
    - SSOT-EXPERT-METHODOLOGY-INSIGHTS  # 同层 1.A 互引（双向） — EXPERT 关注教材方法的 LLM 实现可行性边界；本 SSOT 关注 LLM 失败模式防御。两者互补不重复
  weak_references: []

cross_layer_consumers:
  - skill: field-overview-review
    stage: 全阶段（强制激活）
    action: 4 类 LLM 失败模式防御（§6.2 集成矩阵 — 强 1/4，中 2/3）
  - skill: field-evolution-review
    stage: 全阶段（强制激活）
    action: 4 类失败防御（§6.2 — 强 1/4，中 2/3）
  - skill: literature-set-review
    stage: 全阶段（强制激活）
    action: 4 类失败防御（§6.2 — 强 1/2/3，中 4）
  - skill: systematic-review
    stage: 全阶段（强制激活）
    action: 4 类全部强防御（§6.2 + §6.3）
  - skill: meta-analysis
    stage: 全阶段（强制激活）
    action: 4 类全部强防御 + 失败 2/3 加强（§6.2 + §6.3）
  - skill: theoretical-review
    stage: 全阶段（强制激活）
    action: 强防御 1/3，中防御 2/4（§6.2 + §6.3）
  - ssot: SSOT-EXPERT-METHODOLOGY-INSIGHTS
    section: 引言
    purpose: 与本 SSOT 互引（双向） — EXPERT 关注方法论可实现性，本 SSOT 关注 LLM 失败模式

purpose: LLM 综述工作流的 4 类失败模式（引用幻觉 / 效应夸大 / 置信幻觉 / 采样偏倚放大）的识别与防御机制。全 6 Skill 强制激活的核心防御。
boundary: |
  本 SSOT 是**全 6 Skill 唯一无条件必读的 SSOT**。任何阶段任何 SubAgent 都应预设防御。
  与 SSOT-EXPERT-METHODOLOGY-INSIGHTS 的边界：本 SSOT 关注 LLM 特有失败模式（教材未预料）；EXPERT 关注教材方法的 LLM 框架可实现性边界。两者互补不重复。
---

# SSOT-AI-FAILURE-DEFENSES：LLM 综述失败模式与防御

> **使用判定**：此 SSOT 在以下任一条件成立时由综述 Skill 主动加载（**强制必读**）：
> (1) 主 Agent 启动任何综述 Skill 后立即加载（应用 C1 模板 §A.1 — 全 6 Skill 共享必读）
> (2) SubAgent 派发前自检（按 §6.2 矩阵确定本 Skill 的强防御项）
> (3) L11 写作阶段嵌入 4 类失败防御原文披露（应用 C4 模板）
> 这是**全 6 Skill 唯一无条件必读的 SSOT**——任何阶段任何 SubAgent 都应预设防御。

> **何时该读 / 读完回到哪**：
> - **何时该读**：主 Agent 启动后立即读（强制激活，不等待"何时加载"决策表）；任何 SubAgent 派发前主 Agent 应核对 §6.2 矩阵中本 Skill 的强防御项
> - **读完回到哪**：回到本 Skill SKILL.md §3 主 Agent 必读 → 启动 §4 工作流派发 SubAgent，每个 SubAgent prompt 嵌入对应防御机制

## 目录

- [章节 0：本 SSOT 用途](#章节-0本-ssot-用途)
- [章节 1：失败模式 1 — 引用幻觉（Citation Hallucination）](#章节-1失败模式-1--引用幻觉citation-hallucination)
- [章节 2：失败模式 2 — 效应夸大（Effect Magnitude Overinterpretation）](#章节-2失败模式-2--效应夸大effect-magnitude-overinterpretation)
- [章节 3：失败模式 3 — 置信幻觉（Overconfidence at Sparse Data）](#章节-3失败模式-3--置信幻觉overconfidence-at-sparse-data)
- [章节 4：失败模式 4 — 采样偏倚放大（Sampling Bias Amplification）](#章节-4失败模式-4--采样偏倚放大sampling-bias-amplification)
- [章节 5：与"四铁律"的对接](#章节-5与四铁律的对接)
- [章节 6：每个 Skill 应集成的防御清单](#章节-6每个-skill-应集成的防御清单)
- [章节 7：版本与维护](#章节-7版本与维护)
- [章节 8：失败模式 5 — 构念方向错配（Construct Direction Misalignment）](#章节-8失败模式-5--构念方向错配construct-direction-misalignment)（G4 增补）

---

## 章节 0：本 SSOT 用途

### 0.1 为什么需要这份 SSOT

主流综述方法学教材（Cooper 5e、Cochrane v6.5、JBI Manual、Booth 3e）全部假设**人类研究者**作为综述作者。教材讨论的偏倚源（出版偏倚、检索偏倚、提取偏倚）针对的是人类的认知与执行盲区，不覆盖大语言模型（LLM）特有的失败模式。

当我们用 AI 主持综述工作流时，会出现教材完全没预料到的新失败类型：
- **模型会编造看起来真实的论文**（人类不会随口虚构带 DOI 的引用）
- **模型会错误转换效应量术语**（人类阅读时一般能识别 r=0.3 不是"strong"）
- **模型在数据稀疏时不会自动降低置信度**（人类研究者面对 1-3 项研究通常会犹豫）
- **模型的训练数据偏向会被层层放大**（高引用、英文文献、特定作者群在最终综述中过表征）

这些失败不是"AI 能力还不够"的暂时性瑕疵——它们是 LLM 架构与训练范式的**结构性副作用**。即使当前可用的最强模型也会产生这些失败，区别仅是触发频率与隐蔽程度。

因此，每一个综述 Skill 都必须显式集成针对这 4 类失败的防御机制。本 SSOT 是所有 Skill 共享的防御标准。

### 0.2 与现有"四铁律"的关系

W0B7 PRES-002 记录的"四铁律"（铁律 1 只能用摘要中明确说的；铁律 2 不能放大或夸大；铁律 3 不能编造细节；铁律 4 不确定时用保守表达）是现有 3 个 Skill 共享的**写作阶段**核心防御。

四铁律是核心防御的精炼表达，本 SSOT 是**全流程系统化防御**——把四铁律的精神扩展到检索、筛选、提取、综合、写作、报告全部阶段，并补充对应的工具、阈值、SubAgent 编排细节。两者关系详见章节 5。

### 0.3 适用对象

本 SSOT 由以下角色必读：
- 所有 6 个综述 Skill 的设计者（Wave 2 改造/新建）
- 所有写作类 SubAgent（Writer / Evaluator / Synthesizer / Final-Agent）
- 所有验证类 SubAgent（Reviewer / Validator）
- Wave 3 验证维度 SubAgent（教材引用准确性 / 反模式回避）

### 0.4 文档结构

| 章节 | 内容 |
|---|---|
| 1 | 失败模式 1 — 引用幻觉 |
| 2 | 失败模式 2 — 效应夸大 |
| 3 | 失败模式 3 — 置信幻觉 |
| 4 | 失败模式 4 — 采样偏倚放大 |
| 5 | 与"四铁律"的对接 |
| 6 | 每个 Skill 应集成的防御清单 |
| 7 | 版本与维护 |
| 8 | 失败模式 5 — 构念方向错配（G4 增补；诊断面，配 RED-FLAG-LIFECYCLE 归档面 + 设计 9 计算面） |

---

## 章节 1：失败模式 1 — 引用幻觉（Citation Hallucination）

### 1.1 症状

LLM 在综述任务中输出**看起来真实但不存在的引用**。具体表现：

- **完全虚构的论文**：作者、标题、年份、期刊全是合成的，但符合该领域的命名习惯，肉眼难辨
- **真作者 + 虚构标题**：作者名是真实的，但他们没写过这篇论文（可能与作者真实研究主题相符）
- **真论文 + 错误元数据**：论文标题真实，但作者列表混淆、年份错位、期刊错配
- **伪造 DOI**：DOI 格式合规但 URL 无法解析（doi.org 返回 404）
- **错配数据**：摘要中提到的样本量、效应量、p 值与原文不符（"幻觉数据")

### 1.2 风险等级

**CRITICAL**（学术诚信致命）

后果：
- 单一虚构引用就足以让综述被期刊撤稿、让用户的开题或论文被否
- AI 综述工具的整个可信度会因一次虚构事件被全盘否定
- 用户基于虚构文献做出的研究规划会被持续误导

### 1.3 触发条件

引用幻觉在以下情境下显著加剧：

| 触发条件 | 机制 |
|---|---|
| 主题冷门 / 训练数据稀疏 | 模型缺少真实样本，"补全"倾向增强 |
| 用户明确要求"找近期文献"（< 2 年） | 训练数据截止到 2026-01，更新数据空白处易补全 |
| 用户要求大量引用（如 80+ 篇） | 凑数压力下模型不再严守"找不到就空缺"的原则 |
| Skill 没强制 MCP 验证 | 没有外部事实校验通道时纯生成 |
| 单一 SubAgent 检索 | 缺少交叉对账，单点失败 |
| Prompt 含"列出 N 篇关于 X 的论文"这种封闭命令 | 模型会"完成任务"而非诚实报告 |

### 1.4 识别信号

发现引用幻觉的事后特征：

| 信号 | 说明 |
|---|---|
| **DOI 不可解析** | `https://doi.org/<DOI>` 返回 404 或重定向到无关页 |
| **Google Scholar 0 命中** | 用完整标题搜索无任何匹配 |
| **作者名似是而非** | 名字风格符合领域但 Semantic Scholar 上找不到 author profile |
| **期刊名不存在** | 杜撰的期刊名（"Journal of XXX Research"）或卷期不一致 |
| **时间矛盾** | 引用了某理论提出之前的"应用研究" |
| **作者无该方向研究** | 真作者但其发表清单中无相关主题 |
| **元数据互相矛盾** | 标题与摘要主题不一致；作者机构与年份冲突 |

### 1.5 防御机制

防御 1.5.1 — **MCP 验证强制**（一级防御）

每篇引用必须经过 Semantic Scholar 或 OpenAlex MCP 验证存在性：
- 主键校验：通过 `paper_title_search` 或 `paper_relevance_search` 找到 paperId
- 元数据回填：从 MCP 回填 authors / venue / year，与综述中的引用比对
- DOI 验证：用 `paper_details(externalIds.DOI)` 二次确认
- **任何无法验证的引用必须删除**，不允许"基本可信"绕过

操作约束：
```
对每篇引用：
  1. 调用 paper_title_search(query=完整标题, fields="title,authors,year,venue,externalIds")
  2. 比对返回结果与综述引用条目
  3. 不匹配/无返回 → 标记为 SUSPECT
  4. SUSPECT 全部进入复核清单
```

防御 1.5.2 — **双盲 SubAgent 交叉对账**（二级防御）

不允许单一 SubAgent 决定引用清单。最低标准：

- **2 个独立 SubAgent**（不共享上下文）各自检索同一主题
- **比对引用清单交集**：交集中的论文优先采用
- **差集中的论文**进入"单源待复核"清单，必须通过额外验证才能入选
- 仅 1 个 SubAgent 找到的"高置信度引用"必须人工或主 Agent 重检

操作约束：
```
2-2-1 写作法 / Wave 检索结构已经有该机制
强化点：检索 SubAgent 之间禁止互相引用对方产出
```

防御 1.5.3 — **全量 grep 真实性**（三级防御）

综述写作完成后，主 Agent 用 paperId / DOI 在外部数据库做最后的全量验证：

```
对最终稿引用列表的每一条：
  - 取 paperId（如有）
  - 调用 paper_details(paperId) 取最终元数据
  - 比对正文中所有出现该引用处的细节是否一致
  - 任何不一致 → 删除该引用并触发 Fix-Agent 修缮
```

防御 1.5.4 — **引用元数据原样传递**（流程防御）

W0B7 PRES-005 已固化此原则：检索 SubAgent 必须把 MCP 返回的元数据**一字不改**传递给下游 SubAgent。禁止在筛选时"理解"或"加工"：
- 摘要不能被 SubAgent 重写或缩写后传递
- 作者列表不能被 SubAgent 截取或翻译
- 任何"为了下游方便"的预处理都禁止

机制：检索 SubAgent 输出的中间文档（stage*_metadata.md）保留原始 JSON 字段，仅可附加结构化分类标签。

防御 1.5.5 — **诚实空缺优于编造**（Prompt 级防御）

每个检索 SubAgent 的 prompt 必须包含：

> "如果在指定数据库中找不到符合主题的论文，必须明示'未找到符合条件的文献'。**不允许通过推测或'按主题应该存在的论文'来补全清单**。空缺好于幻觉。"

这条在 Prompt 中显式写出，避免 SubAgent 默认"凑齐 N 篇"的执行倾向。

### 1.6 失败时回退

发现引用幻觉时的回退路径：

```
Wave 3 / 终末验证 SubAgent 检测到 SUSPECT 引用
  ↓
主 Agent 评估 SUSPECT 数量
  ↓
  → 个别（1-2 篇）：删除该引用 + 用 Fix-Agent 修补失去引用的论述段落
  → 中量（3-10 篇）：删除 + 派遣补充检索 SubAgent 找替代论文
  → 大量（10+ 篇）：返回检索阶段重做（说明本主题训练数据可能稀疏）
```

补充检索 SubAgent 的 prompt 必须明示"以下主题先前出现过引用幻觉"，提高其谨慎度。

---

## 章节 2：失败模式 2 — 效应夸大（Effect Magnitude Overinterpretation）

### 2.1 症状

LLM 在描述统计结果时**系统性地夸大效应强度**：

- **形容词膨胀**：把 r = 0.3 描述为 "strong correlation"、把 d = 0.4 描述为 "large effect"
- **CI 忽视**：报告点估计但不报告 95% CI，或 CI 跨过零仍宣称"显著效应"
- **统计 vs 实际意义混淆**："p < 0.05" 等同于"重要发现"，忽视效应量本身可能微弱
- **趋势夸张**："a clear positive trend" 用在 r = 0.15 的弱关联上
- **元分析过度概括**：忽视高 I²（异质性）仍呈现合并效应作为主要结论

### 2.2 风险等级

**MAJOR**（结论失真）

后果：
- 误导用户对干预/相关的实际效力判断
- 综述的实践意义建议（"应在临床中采用此方法"）可能基于失真的效应解读
- 心理学领域的复制危机背景下，此类错误会被审稿人快速识破

### 2.3 触发条件

| 触发条件 | 机制 |
|---|---|
| 模型训练数据中常见 "strong / large / robust" 与 r/d 数值的错误同现 | 语言习得中的统计共现，不是真实知识 |
| Prompt 含"评估这些研究的影响力" | 引导模型用情感修辞而非冷静描述 |
| 综述类型为叙述综述（narrative） | 缺少统计严谨性的天然要求 |
| 字数压力大，需要"流畅的论述" | 模型偏好华丽形容词来维持文风 |
| 引用文本本身用了夸张语言 | 模型继承原文修辞 |

### 2.4 识别信号

| 信号 | 说明 |
|---|---|
| 形容词与 Cohen 1988 标准不匹配 | 用 "large" 描述 d < 0.5 |
| 报告点估计无 CI | 任何效应量未配 95% CI |
| 用"显著"代替"重要" | "the effect was significant" 而不说效应量大小 |
| 把"大样本下的小效应"包装成结论 | n=10000 时 r=0.05 仍是"effect" |
| 异质性 I² > 75% 但仍呈现合并效应 | 元分析中典型的过度合并 |
| 缺少限定语 | "X causes Y" 而不是 "X is associated with Y" |

### 2.5 防御机制

防御 2.5.1 — **效应量解读决策表**（强制使用）

所有 Skill 中涉及效应量解读时必须强制引用 **Cohen 1988** 标准：

| 效应量类型 | 小 (small) | 中 (medium) | 大 (large) |
|---|---|---|---|
| Cohen's d / Hedges' g | 0.20 | 0.50 | 0.80 |
| Pearson r | 0.10 | 0.30 | 0.50 |
| η² (eta-squared) | 0.01 | 0.06 | 0.14 |
| OR (Odds Ratio) | 1.5 | 2.5 | 4.3 |
| f² (Cohen's f²) | 0.02 | 0.15 | 0.35 |

**操作规则**：
- 综述中描述效应量的形容词必须从 Cohen 表中查得
- 引用 Cohen 1988 必须显式标注：（Cohen, 1988）
- 边界值（如 d=0.45）使用 "small-to-medium" 这类组合形容词，不四舍五入
- 心理学领域可参考 **Funder & Ozer 2019** 修订标准（更严格），由 Skill 显式声明使用哪套标准

完整决策表见 SSOT-EFFECT-SIZE-DECISION.md。本 SSOT 强调的是**写作时如何用词**。

防御 2.5.2 — **CI 强制报告**

所有效应量必须配 **95% 置信区间**：

```
正确："the meta-analysis found a small effect (d = 0.32, 95% CI [0.18, 0.46])"
错误："the meta-analysis found a moderate effect (d = 0.32)"  # 缺 CI + 形容词错
错误："the meta-analysis showed significant effects"  # 缺数值 + 缺 CI
```

例外：仅当原文献本身未报告 CI 时，需明示"原文未报告置信区间"作为局限。不允许"为了行文流畅"省略 CI。

防御 2.5.3 — **限定语强制库**（Hedging Vocabulary）

写作类 SubAgent 的 Prompt 中嵌入允许用词清单。模型的形容词必须从此集合中选择：

**允许（按强度递增）**：
- "trivial / negligible effect"
- "small effect" / "small-to-medium effect"
- "medium effect" / "moderate effect"
- "medium-to-large effect"
- "large effect"
- "very large effect"（仅当 d > 1.2 / r > 0.7 时）

**针对证据强度**：
- "preliminary evidence suggests..."（< 5 项研究）
- "limited evidence suggests..."（小样本或单一来源）
- "evidence is mixed..."（高异质性或冲突）
- "consistent evidence indicates..."（多项趋同）
- "strong evidence demonstrates..."（仅元分析或多项重复）

**禁用**（除非数据源明确支持）：
- "strong / robust / pronounced effect"（除非确认是大效应）
- "remarkable / striking finding"（情感色彩）
- "significant impact"（混淆统计与实际意义）
- "groundbreaking / pioneering"（W0B7 已禁用）

防御 2.5.4 — **反例库**（Negative Example Library）

写作 SubAgent 的 Prompt 中加入真实的过度解读案例作为 negative examples：

| 错误表述 | 正确表述 | 错误原因 |
|---|---|---|
| "X has a strong relationship with Y (r = 0.25)" | "X is weakly to moderately associated with Y (r = 0.25)" | r=0.25 是小到中 |
| "the intervention showed a large effect (d = 0.42)" | "the intervention showed a small-to-medium effect (d = 0.42, 95% CI [0.20, 0.64])" | d=0.42 是中等以下 |
| "results revealed a significant impact" | "results indicated a statistically significant association of small magnitude" | 统计 vs 实际混淆 |
| "the meta-analysis confirmed a moderate effect (k=3 studies)" | "the limited meta-analysis (k=3) suggests a possible moderate effect, requiring replication" | 3 项研究不能"confirm" |

防御 2.5.5 — **Reviewer-Expression 维度强化**

写作后验证 SubAgent（Review-Expression）必须显式检查：

- 每个效应量是否配了 CI？
- 形容词是否符合 Cohen 1988？
- 是否混淆了统计显著与实际意义？
- 限定语使用是否与证据强度匹配？

发现违规 → Fix-Expression-Agent 修缮（保留现有 Skill 的 Fix-Agent 机制）。

### 2.6 失败时回退

```
Review-Expression 标记效应量夸大
  ↓
Fix-Expression-Agent 接管（按 W0B7 PRES 中的修缮机制）
  ↓
针对每处违规：
  - 替换形容词为 Cohen 表中的对应词
  - 补充 CI（从原文献元数据回填）
  - 必要时改写整句以保持流畅
  ↓
再次提交 Review-Expression 验收
```

---

## 章节 3：失败模式 3 — 置信幻觉（Overconfidence at Sparse Data）

### 3.1 症状

LLM 在数据稀薄、证据不充分的情况下**仍输出过度自信的结论**：

- **少量研究即下结论**：基于 1-3 项研究就用 "establish / confirm / prove" 等强词
- **忽视局限性**：不讨论样本规模、研究设计的限制
- **过度概括**：把单一研究的发现描述为"普遍规律"
- **掩盖异质性**：I² > 75% 但仍呈现合并效应作为主要结论
- **跨情境外推**：将单一文化/单一年龄段的发现说成普适
- **缺少不确定性表达**：用"是"代替"可能"

### 3.2 风险等级

**MAJOR**（误导决策）

后果：
- 用户基于虚假的"证据已充分"判断做出研究决策（不再深挖、提前下结论）
- 心理学综述特别敏感——复制危机后期刊审稿人对置信表达的尺度极严格
- 政策类综述的过度自信会被引用到错误的实践建议中

### 3.3 触发条件

| 触发条件 | 机制 |
|---|---|
| 模型训练数据中 "evidence shows / studies confirm" 等强词高频出现 | 语言习得中的修辞惯性 |
| Prompt 含"总结主要发现" | 引导模型给出干净结论而非诚实表达不确定性 |
| 综述结构要求"明确结论"或"实践建议"章节 | 结构性压力 |
| 元分析合并出"显著结果"但研究数量少 | 模型不会自动降权小 k 值 |
| 用户为外行（如本科生） | 模型默认"简化、给出确定答案" |

### 3.4 识别信号

| 信号 | 说明 |
|---|---|
| **k < 5 的元分析用强词** | "establish / confirm / prove" 用于 < 5 项研究 |
| **I² > 50% 不讨论异质性** | 直接呈现合并效应作为主要结论 |
| **缺少 limitations 章节** | 综述全文无局限性讨论 |
| **GRADE 等级与表述不匹配** | GRADE Low/Very Low certainty 仍用 "evidence shows" |
| **样本特征单一却外推** | 仅西方大学生样本 → 外推到"人类" |
| **缺少 "may / might / could / suggests" 等限定语** | 全文几乎没有不确定性词 |
| **跨文化/年龄/性别外推** | 单一群体研究 → "普遍存在" |

### 3.5 防御机制

防御 3.5.1 — **数据稀薄触发限定语**

研究数 k 与允许的限定语强度挂钩：

| k（研究数） | 允许的限定强度 | 强制限定语 |
|---|---|---|
| k = 1 | 仅"single study suggests" | preliminary / a single study indicates |
| k = 2-4 | "limited evidence" | preliminary / limited evidence suggests |
| k = 5-9 | "emerging evidence" | emerging evidence suggests / appears to indicate |
| k = 10-19 | "moderate evidence" | evidence indicates / available studies suggest |
| k = 20+ | "consistent evidence" / "robust evidence" | （需配合低异质性） |

**操作规则**：写作 SubAgent 必须在每个论断前评估对应 k 值，并选择允许范围内的限定词。

防御 3.5.2 — **异质性披露强制**

I² 阈值与披露要求：

| I² 范围 | 解读 | 披露要求 |
|---|---|---|
| 0-25% | 低异质性 | 简要提及"无显著异质性" |
| 25-50% | 中等异质性 | 必须报告 + 简要讨论可能来源 |
| 50-75% | 显著异质性 | 必须报告 + 详细讨论调节变量分析 + 限定结论 |
| > 75% | 高异质性 | 必须报告 + 详细讨论 + **不允许**呈现合并效应作为主要结论 + 推荐改用 subgroup / meta-regression |

**操作规则**：所有元分析综述的写作 Prompt 必须包含 I² 检查清单。

防御 3.5.3 — **局限性段落强制**

每个综述必须含明确的 **Limitations / 局限性章节**，至少覆盖：

1. 检索局限：数据库覆盖范围、语言限制、灰色文献遗漏
2. 纳入研究局限：研究质量评分分布、样本异质性、地理/人口集中
3. 综合方法局限：异质性、合并方法选择、敏感性分析结果
4. 综述本身局限：单人提取（如适用）、AI 辅助产出的特殊声明

**操作规则**：每个写作类 SubAgent 在末稿前必须自检 Limitations 章节是否完整。Cooper 5e Step 6 也强调此章节。

防御 3.5.4 — **GRADE 等级影响表述**

按 GRADE 框架（详见 SSOT-GRADE-FRAMEWORK.md）的 4 等级证据强度，约束允许的表述：

| GRADE 等级 | 含义 | 允许的表述 |
|---|---|---|
| High | 进一步研究不太可能改变估计 | "evidence shows / confirms / demonstrates" |
| Moderate | 进一步研究可能改变估计 | "evidence indicates / suggests" |
| Low | 进一步研究很可能改变估计 | "limited evidence / preliminary evidence suggests" |
| Very Low | 任何估计都不确定 | "uncertain whether / available evidence is insufficient" |

**操作规则**：写作 SubAgent 必须在每个核心结论前查阅对应的 GRADE 评级，并选择匹配的表述。

防御 3.5.5 — **审查抽查**

Wave 3 验证维度（W3-2 / W3-3）必须抽查综述结论强度与证据等级的匹配度：

```
Wave 3 验证 SubAgent：
  - 抽样 5-10 个核心结论
  - 对每个：(1) 找出支撑研究数 k；(2) 查阅 I²；(3) 查阅 GRADE 等级
  - 比对实际表述是否符合本 SSOT 的限定要求
  - 任一不匹配 → 标记为 FAIL，回 Wave 2 修缮
```

### 3.6 失败时回退

```
Review-Logic / Wave 3 验证 SubAgent 标记置信夸大
  ↓
Fix-Expression-Agent 接管
  ↓
针对每处违规：
  - 查阅对应 k / I² / GRADE
  - 替换强词为允许的限定词
  - 必要时补充 limitations 段落
  ↓
再次提交 Review-Logic 验收
```

---

## 章节 4：失败模式 4 — 采样偏倚放大（Sampling Bias Amplification）

### 4.1 症状

LLM 训练数据本身就有**系统性偏倚**（英语为主、高引用论文为主、特定学术圈为主）。当 LLM 主持检索时，这些偏倚会被层层放大：

- **训练数据偏向 → 关键词召回偏向**：模型生成的搜索词倾向于高引文献的术语
- **召回偏向 → 筛选偏向**：模型熟悉的论文更容易被纳入
- **筛选偏向 → 综述偏向**：最终综述代表的是"模型熟悉的研究"而非"领域全貌"
- **作者集中**：综述大量引用少数高产作者，忽视新进研究者
- **语言集中**：仅英文文献，遗漏中文/西班牙文/德文等
- **时间集中**：模型训练截止前的高引文献过表征，最近 < 2 年研究稀疏
- **研究类型集中**：发表的研究过表征，灰色文献（毕业论文、注册报告、未发表数据）缺失

### 4.2 风险等级

**MAJOR**（系统性偏倚）

后果：
- 综述结论代表的不是"真实的研究领域"而是"被模型记住的部分"
- 元分析合并的效应量受出版偏倚和文化偏倚双重污染
- 跨文化心理学研究中此问题尤其严重（WEIRD 样本问题再次放大）
- 综述本身可能反映"研究者偏倚"而非"研究证据"

### 4.3 触发条件

| 触发条件 | 机制 |
|---|---|
| 仅检索 1-2 个英文数据库（PubMed, Web of Science） | 数据库本身有语言/学科偏倚 |
| 不检索灰色文献（ProQuest Dissertations, ClinicalTrials.gov, OSF） | 出版偏倚直接进入综述 |
| 不指定时间范围或仅查近 5 年 | 模型偏向训练数据中的"经典"论文 |
| 单一 SubAgent 独立检索 | 偏倚不被交叉发现 |
| 心理学领域不查中文数据库 | CNKI、万方未覆盖 → 中国研究遗漏 |
| 仅依赖关键词检索，无引文追踪 | 错过"叙事不同但内容相关"的论文 |
| 缺少手工补充检索 | 完全依赖模型的"自动化"召回 |

### 4.4 识别信号

| 信号 | 说明 |
|---|---|
| **数据库覆盖单一** | 仅 1-2 个数据库 |
| **缺灰色文献** | 引用清单全是已发表期刊论文 |
| **作者集中** | 前 5 位作者占引用 > 30% |
| **年份偏向** | 引用集中在 2010-2022，2024-2026 几乎为空 |
| **语言单一** | 综述声称覆盖某领域但全部英文文献 |
| **机构集中** | 引用机构集中在英美几所大学 |
| **研究设计集中** | 仅 RCT 或仅观察性研究，缺多元设计 |
| **预注册研究缺失** | 未引用任何注册报告（Registered Report） |

### 4.5 防御机制

防御 4.5.1 — **多数据库强制**（一级防御）

最低数据库要求按学科：

| 学科 | 最低数据库组合 |
|---|---|
| 心理学 | APA PsycInfo + PubMed + Web of Science |
| 心理学（含中文） | + CNKI + 万方 |
| 医学 | PubMed + Cochrane CENTRAL + Embase |
| 教育 | ERIC + APA PsycInfo + Web of Science |
| 跨学科 | Web of Science + Scopus + Google Scholar（补充） |

**操作规则**：
- Skill 的检索类 SubAgent Prompt 必须强制声明使用的数据库清单
- 数据库 < 最低要求时不允许进入下一阶段
- 详细映射见 SSOT-SEARCH-STRATEGY.md

防御 4.5.2 — **灰色文献强制**

每个综述必须显式检索灰色文献来源（至少其中之一）：

- **博士论文**：ProQuest Dissertations & Theses Global / 中国知网博硕论文
- **预印本**：PsyArXiv / OSF Preprints / SSRN
- **注册库**：ClinicalTrials.gov / OSF Registries / AsPredicted
- **会议论文**：Conference Proceedings Citation Index / specific conference proceedings
- **政策报告**：政府机构 / NGO 公开报告（如适用）

**操作规则**：
- 所有 systematic-review 与 meta-analysis Skill 强制要求灰色文献检索
- 其他 Skill 推荐但不强制（视主题成熟度）
- 灰色文献检索的失败必须在 Limitations 中显式声明

防御 4.5.3 — **反向触发负例**（Description 防过度触发）

每个 Skill 的 description 中明示**不适合的场景**：

> "如缺少 X 类型数据 → 不要使用本 Skill。如检索仅限于英文文献且涉及跨文化主题 → 推荐切换到 systematic-review 或追加 SSOT-CHINESE-CONTEXT 流程。"

防止用户在不适合场景中使用 Skill 时，模型勉强生成质量受损的综述。

防御 4.5.4 — **数据库覆盖披露**（PRISMA-S 强制）

所有 systematic-review 与 meta-analysis 必须填写 **PRISMA-S 16 项**：

- 用了哪些数据库（含具体名称、平台、版本）
- 检索时间窗
- 没用哪些数据库 + 为什么
- 灰色文献来源是否检索
- 同行评审检索策略是否做了 PRESS 评审

详见 SSOT-PRISMA-S-TEMPLATE.md。本 SSOT 强调的是**披露强制**——任何数据库的缺失必须显式说明，不允许默认隐藏。

防御 4.5.5 — **作者多样性检验**

写作前的纳入文献清单必须做作者分布检验：

```
计算前 5 作者占总引用数的比例：
  - < 30%：通过
  - 30-50%：警告，必须在 Limitations 中说明
  - > 50%：FAIL，回检索阶段补充检索（多样化关键词、追踪低引论文）
```

**操作规则**：检索阶段最后一个 SubAgent（Merge-Agent）必须做此检验。

防御 4.5.6 — **时间分布检验**

引用清单的年份分布检验：

```
计算最近 2 年（2024-2026）引用占比：
  - 主题为成熟领域：> 10% 通过
  - 主题为新兴领域：> 25% 通过
  - 不达标 → 必须显式补充近期检索（用 Semantic Scholar bulk_search 按 publicationDateOrYear 过滤）
```

防御 4.5.7 — **引文追踪强制**

不允许仅靠关键词检索。每个综述至少包含：

- **forward citation**：核心论文的被引文献追踪（找到引用了它的后续研究）
- **backward citation**：核心论文的参考文献追踪（找到它引用了哪些前作）
- **手工补充**：领域权威综述的参考文献清单全检索

通过引文追踪能发现关键词检索遗漏的"叙事不同但内容相关"的论文。

### 4.6 失败时回退

```
Review-Coverage / Wave 3 验证 SubAgent 标记采样偏倚
  ↓
主 Agent 评估偏倚类型与严重度
  ↓
  → 数据库不足：派遣补充检索 SubAgent，扩展数据库清单
  → 灰色文献缺失：派遣灰色文献专项 SubAgent
  → 作者集中：派遣"低引论文挖掘"SubAgent，重点检索新进研究者
  → 时间偏向：派遣最近 2 年专项 SubAgent
  → 语言偏向（中文场景）：派遣 CNKI 检索 SubAgent，引用 SSOT-CHINESE-CONTEXT
  ↓
新增检索结果合并入 final_metadata.md
  ↓
重启写作阶段（如已写完）或直接进入下一阶段
```

---

## 章节 5：与"四铁律"的对接

### 5.1 四铁律原文（W0B7 PRES-002）

```
铁律1：只能用摘要中明确说的
铁律2：不能放大或夸大
铁律3：不能编造细节
铁律4：不确定时用保守表达
```

### 5.2 四铁律与 4 类失败模式的对应

| 四铁律 | 对应失败模式 | 关系说明 |
|---|---|---|
| 铁律 3 不能编造细节 | **失败模式 1：引用幻觉** | 铁律 3 是核心，本 SSOT §1 是其全流程化（含检索、提取、写作三个阶段的防御工具） |
| 铁律 2 不能放大或夸大 | **失败模式 2：效应夸大** | 铁律 2 是核心，本 SSOT §2 增补 Cohen 决策表、CI 强制、限定语库等具体工具 |
| 铁律 4 不确定时用保守表达 | **失败模式 3：置信幻觉** | 铁律 4 是核心，本 SSOT §3 增补 k/I²/GRADE 三维阈值化执行规则 |
| 铁律 1 只能用摘要中明确说的 + 检索严谨 | **失败模式 4：采样偏倚放大** | 铁律 1 防写作阶段编造，本 SSOT §4 增补检索阶段的多数据库、灰色文献、引文追踪等防御 |

### 5.3 LS C-1 至 C-7 与 4 类失败的关系

literature-set-review 的 writing-constraints.md §1 已有 C-1 至 C-7 七条内容规则（W0B7 PRES-002 已归档）。它们是**四铁律的写作阶段细化版**：

| 四铁律 | LS 对应规则 | 本 SSOT 失败模式 |
|---|---|---|
| 铁律 1 | C-2 / C-7（基于数据源 + 可追溯） | 失败 1 + 失败 4 |
| 铁律 2 | C-5（不外推） | 失败 2 + 失败 3 |
| 铁律 3 | C-3（不添加） / C-6（无外部知识） | 失败 1 |
| 铁律 4 | （隐含；与 §6 缓和语言 + §13 动词强度配合） | 失败 3 |

**结论**：四铁律 + LS C-1~C-7 处理**写作阶段**的诚信防御。本 SSOT 处理**全流程**的诚信防御（含检索、筛选、提取、综合、写作、报告、自评）。两者互补，不冲突。

### 5.4 集成原则

每个新/改造 Skill 必须：

1. **保留四铁律原文**（不替换、不简化措辞——用户已熟悉）
2. **保留 LS C-1~C-7**（如适用，作为四铁律执行细则）
3. **新增本 SSOT 4 类失败的全流程防御**（章节 1-4）
4. **建立映射表**：在 Skill 的 SKILL.md 顶层声明"本 Skill 集成的失败防御机制"，明示采用了本 SSOT 的哪些章节

详见章节 6 的 Skill 集成清单。

---

## 章节 6：每个 Skill 应集成的防御清单

### 6.1 集成强度分级

每个 Skill 与每个失败模式的集成强度分三级：

- **强防御（CORE）**：必须显式实现该失败模式的全部防御机制，并在 SKILL.md 中独立章节呈现
- **中防御（INTEGRATED）**：必须实现核心机制，在 SKILL.md 中合并于其他章节
- **基础防御（BASELINE）**：仅需保留四铁律 + 引用本 SSOT 的链接

### 6.2 6 个 Skill 的集成矩阵

| Skill | 失败 1 引用幻觉 | 失败 2 效应夸大 | 失败 3 置信幻觉 | 失败 4 采样偏倚 |
|---|---|---|---|---|
| **field-overview-review** | 强（CORE） | 中（INTEGRATED） | 中（INTEGRATED） | 强（CORE） |
| **field-evolution-review** | 强（CORE） | 中（INTEGRATED） | 中（INTEGRATED） | 强（CORE） |
| **literature-set-review** | 强（CORE） | 强（CORE） | 强（CORE） | 中（INTEGRATED）|
| **systematic-review** | 强（CORE） | 强（CORE） | 强（CORE） | 强（CORE） |
| **meta-analysis** | 强（CORE） | 强（CORE） + 加强 | 强（CORE） + 加强 | 强（CORE） |
| **theoretical-review** | 强（CORE） | 中（INTEGRATED） | 强（CORE） | 中（INTEGRATED）|

### 6.3 各 Skill 的具体集成要求

**field-overview-review**：
- 强防御 1：6 阶段探索式检索易踩引用幻觉（探索阶段易补全）。强制 MCP 验证 + 双盲 SubAgent + 全量 grep
- 强防御 4：探索式检索本身有"被模型熟悉的论文主导"的风险。强制多数据库 + 引文追踪 + 作者多样性检验
- 中防御 2/3：写作阶段保留四铁律 + 集成限定语库 + 异质性披露（如有元分析片段）

**field-evolution-review**：
- 强防御 1：时间维度检索的特殊性使引用幻觉风险更高（"找近 2 年" 触发 Hallucination 加剧）。强制时间窗内的 MCP 验证 + 引文追踪
- 强防御 4：时间分布检验是 evolution review 的核心 —— 不允许某时段缺失。强制时间分布检验 + 灰色文献
- 中防御 2/3：写作阶段保留四铁律 + 集成限定语库

**literature-set-review**：
- 强防御 1/2/3：写作主导的 Skill，必须全部强防御。保留并扩展现有的 C-1~C-7 + 五级评判
- 中防御 4：检索由用户提供，但必须做"输入文献集质量自审"——评估文献集本身的偏倚（年份分布、作者集中度），在 Limitations 中显式披露

**systematic-review**：
- 4 类全部强防御。最严格的集成
- 失败 1：MCP 验证 + 双盲 + 全量 grep + PRISMA-S 16 项的检索披露
- 失败 2：Cohen 表 + CI 强制 + GRADE 等级匹配
- 失败 3：k/I²/GRADE 三维阈值化 + Limitations 章节强制 + AMSTAR 2 自评
- 失败 4：多数据库 + 灰色文献 + 作者多样性 + 时间分布 + 数据库披露

**meta-analysis**：
- 4 类全部强防御 + 失败 2/3 加强（统计敏感）
- 失败 2 加强：除 Cohen 表外，加 Funder & Ozer 2019 心理学严格标准；CI 强制延伸到所有 subgroup / meta-regression 结果
- 失败 3 加强：异质性 I² > 75% 强制不呈现合并效应；publication bias 必做清单 = funnel plot（contour-enhanced）+ 按效应量类型路由的回归检验（Egger / Peters / Harbord）+ 心理学场景补充 ≥ 1（p-curve / p-uniform* / PET-PEESE / selection models / RoBMA）；trim-and-fill 仅作敏感性分析，不在必做清单（Cochrane v6.5 已降级；与 meta-analysis L9.9 一致）；GRADE Low/Very Low 强制 limitations 段落
- 失败 4：在 systematic-review 基础上 + 心理学元分析 8 议题（RVE / 三层 / MASEM / Hunter-Schmidt）的偏倚控制

**theoretical-review**：
- 强防御 1/3，中防御 2/4
- 失败 1：理论综述常引用经典文献，引用幻觉率较低，但仍需 MCP 验证；强调元数据原样传递
- 失败 3：论证型综述最易过度自信。强制 GRADE 等级影响表述 + 限定语库 + Limitations 章节
- 中防御 2：理论综述对效应量讨论较少，保留四铁律 + 限定语库
- 中防御 4：理论综述的检索目标是关键论文，不需"全面性"，但仍需多数据库 + 引文追踪

### 6.4 应用与回归导航

| 调用 Skill | 调用阶段 | 应集成的章节 | 读完应回到 |
|---|---|---|---|
| field-overview-review | 全阶段 | §1 引用幻觉防御 + §4 采样偏倚防御 | SKILL.md §3 + §4 工作流派发 SubAgent |
| field-evolution-review | 全阶段 | §1 时间维度引用防御 + §4 时间分布检验 | SKILL.md §3 + §4 工作流 |
| literature-set-review | 全阶段 | §1/§2/§3 写作主导防御 + C-1~C-7 五级评判 | SKILL.md §3 + 阶段 4 写作 |
| systematic-review | 全阶段 | 4 类全部强防御 + L6 §6.1 双盲披露 | SKILL.md §3 + §4 各阶段 SubAgent |
| meta-analysis | 全阶段 | 4 类全部强防御 + 失败 2/3 加强 | SKILL.md §3 + §4.2 L9 各子阶段 |
| theoretical-review | 全阶段 | §1 + §3 论证型综述强防御 | SKILL.md §3 + L11 论证写作 |

---

## 章节 7：版本与维护

### 7.1 版本规则

- **当前版本**：1.0.0（2026-04-26 初版）
- **次要版本（1.0.x）**：拼写修正、链接更新、引用补全
- **小版本（1.x.0）**：新增防御机制、扩展失败模式（同一类的子模式）
- **主版本（x.0.0）**：新增失败模式类（4 类 → 5 类）、修改防御等级体系

### 7.2 维护周期

- **强制审视**：每 3-6 月一次
- **触发性更新**：以下情况立即触发审视
  - 用户报告新的失败案例
  - Wave 3 验证发现新的失败模式
  - 模型升级（主力执行模型更换版本）后旧防御失效
  - 学术界出现新的 AI 综述失败研究（如有人发表 LLM 综述错误率论文）

### 7.3 案例库扩展

随实际使用积累：
- **新案例**：被检测到的新型 hallucination / 夸大 / 置信幻觉 / 偏倚案例
- **入库格式**：失败模式分类 + 触发情境 + 检测信号 + 修复方法 + 经验教训
- **入库位置**：本 SSOT 附录（v1.x.0 时合并）

### 7.4 跨 SSOT 一致性

本 SSOT 与以下 SSOT 配套使用，更新时需同步检视：

- **SSOT-EFFECT-SIZE-DECISION.md**：效应量解读决策表（章节 2.5.1 引用）
- **SSOT-GRADE-FRAMEWORK.md**：GRADE 等级体系（章节 3.5.4 引用）
- **SSOT-SEARCH-STRATEGY.md**：检索方法论（章节 4.5.1 引用）
- **SSOT-PRISMA-S-TEMPLATE.md**：PRISMA-S 文档化（章节 4.5.4 引用）
- **SSOT-CHINESE-CONTEXT.md**：中文场景特殊（章节 4.5.1 / 4.6 引用）
- **SSOT-EXPERT-METHODOLOGY-INSIGHTS.md**：与本 SSOT 互引（双向）

### 7.5 引用本 SSOT 的方式

其他 Skill / SSOT 引用本 SSOT 的标准格式：

```markdown
参见 review-methodology-foundations/SSOT-AI-FAILURE-DEFENSES.md §<章节号>

例：
参见 review-methodology-foundations/SSOT-AI-FAILURE-DEFENSES.md §2.5.1（Cohen 决策表）
参见 review-methodology-foundations/SSOT-AI-FAILURE-DEFENSES.md §6.3（meta-analysis 集成要求）
```

---

## 章节 8：失败模式 5 — 构念方向错配（Construct Direction Misalignment）

> **本章为 G4 增补**（失败模式 5，编号接章节 7 之后以保章节 1-7 引用稳定）。治实战暴露的病根：
> 效应量的**构念方向**（哪一极代表"更多/更好"）靠执行 agent 自由发挥做对，是"不可复制的运气"而非底座防御。
> 方向红旗的**登记/回写/闭合**机制见 `RED-FLAG-LIFECYCLE.md`；1−ICC 类变换的**效应量计算侧**见
> `SSOT-EFFECT-SIZE-DECISION.md` 章节 4「设计 9」。本章负责**诊断面**（如何判方向），那两份负责**归档面/计算面**。

### 8.1 症状

LLM 在合并多研究效应量时，对"构念是不是同一个、方向是不是同一向"做出**看似合理但错误**的对齐。具体表现：

- **同名不同构念被强行合并**（jingle fallacy）：两份量表都叫"情绪调节"，实测的却是不同构念（一份测策略使用频率、一份测调节成功度），被当作同一结局池化。
- **异名同构念被漏并**（jangle fallacy）：一份叫"情绪粒度"、一份叫"情绪分化"、一份叫"negative emotion differentiation"，实为同一构念，却被当作三个不同结局分开、稀释了 k。
- **方向语义超出二元字段**：现有提取只记 `O7_direction_higher_is_better`（高=好？二元）。但有一类指标是**逆序**的——原始 ICC / 类内相关做情绪分化指标时，**数值越低=分化越好**。此时既不能简单 `×−1`（会破坏量纲/分布），也不能照抄，必须做 `1−ICC` 变换（见 §8.5.2）。二元字段装不下这个语义，agent 只填了"高=好=否"就以为处理完了。
- **已反向研究被再次反向**（double reversal）：某研究报告值**已经**是"高=更分化"取向，agent 看到"这是 ICC 类指标"就机械再做一次 1−ICC，方向翻转、效应符号全错。
- **反向计分量表未识别**：题项负向计分（reverse-scored）而未在纳排/提取时标注，导致方向错配混入池。

### 8.2 风险等级

**HIGH**（方法学致命，静默腐蚀）

后果：方向错 = 该研究效应量**符号全错**。一条符号翻转的效应量进池，会把真实的正效应拉向零甚至变负，
**静默污染合并估计与异质性**——且不像引用幻觉那样事后可查，符号错混在数值里，只有回原始量表方向核对才能发现。

### 8.3 触发条件

| 触发条件 | 机制 |
|---|---|
| 多量表测同一构念（scale heterogeneity） | 命名/计分方向不一，agent 靠字面命名对齐 |
| 用 ICC / 信度 / 一致性类"逆序指标"做效应量 | 越低=构念越强，与"高=好"直觉相反，易漏反向或错反向 |
| 中文 / 跨语言量表混入 | 构念名翻译不一致，jingle-jangle 高发 |
| 提取模板只有二元 `higher_is_better` 字段 | 装不下"逆序指标需变换"这类方向语义 |
| 同一作者/团队跨研究改量表版本 | 版本间计分方向可能翻转 |

### 8.4 识别信号

| 信号 | 说明 |
|---|---|
| **相关矩阵符号与文献预期相反** | 如"分化能力"应与精神病理**负相关**，某研究却报正相关 → 该研究方向可能相反或是逆序指标 |
| **描述统计量级与文献"哪一极更强"矛盾** | 如文献"负性比正性更易分化"，某研究 NED<PED → 可能方向反了 |
| **某研究效应量符号与同构念其他研究系统性相反** | 单研究符号离群 = 方向红旗 |
| **量表名/题项含 reverse/inverted/负向计分说明** | 明确的反向计分线索 |
| **指标是 ICC / 一致性 / 类内相关** | 逆序指标高发区，须专门核对"高值代表什么" |

### 8.5 防御机制 —— 构念方向映射协议（核心）

> 本协议是**原创操作化**（非教材复述），依据构念效度经典（Cronbach & Meehl, 1955, *Psychological Bulletin*, 52(4),
> 281–302, DOI 10.1037/h0040957；Campbell & Fiske, 1959, *Psychological Bulletin*, 56(2), 81–105,
> DOI 10.1037/h0046016）与 jingle-jangle 谬误传统（Thorndike, 1904；Kelley, 1927, *Interpretation of
> educational measurements*；Block, 1995, *Psychological Bulletin*, 117(2), 187–215,
> DOI 10.1037/0033-2909.117.2.187）。逆序指标黄金案例取自情绪分化文献（Erbas et al., 2014, *Cognition and
> Emotion*, 28(7), 1196–1213, DOI 10.1080/02699931.2013.875890）。

**协议触发点**：提取阶段每引入一份新量表 / 新指标时；L7 仲裁遇方向存疑时。任一方向判断产出一条**红旗账本 entry**
（`RED-FLAG-LIFECYCLE.md`），走 open→adjudicated→closed。

#### 8.5.1 jingle-jangle 判定（构念是不是同一个）

对拟合并的每两份量表/指标，**先判构念同一性，再谈方向**（顺序不可颠倒——构念不同则方向无从谈起）：

1. **提名义（nominal）不作数**：量表名称相同 ≠ 构念相同（jingle）；名称不同 ≠ 构念不同（jangle）。名称仅作起点。
2. **看操作定义 + 题项内容**：读原量表的构念定义与代表性题项，判断实测的是同一潜在构念还是不同侧面
   （如"情绪调节策略频率" vs "调节成功度"是两个构念，不可 jingle 合并）。
3. **看效度证据**：若原文报告与同族量表的收敛/区分效度（Campbell & Fiske 多质多法思路），据以佐证同一性。
4. **判定输出**：`same_construct ∈ {yes, no, uncertain}`。`uncertain` → 升红旗（`flag_type: construct_family`），
   回原文/量表手册裁决；仍不可判 → 该研究不进主池，走 unresolvable 三件套（§8.5.3/RED-FLAG-LIFECYCLE §4）。

> **反 jangle 漏并**：情绪"粒度(granularity) / 分化(differentiation) / 类内相关(ICC-based)"在情绪科学里是**同一构念的异名**
> （Erbas et al. 2014 明确三者可互换测量）——必须并入同一 synthesis family，不因命名不同而分池稀释 k（§8.5.4）。

#### 8.5.2 方向语义协议（超出二元 `higher_is_better` 字段）

构念同一后，判方向。方向不是二元"高=好"能装下的——分三类，每类处置不同：

| 方向类别 | 判据 | 处置 | 实战黄金案例 |
|---|---|---|---|
| **正向同向** | 数值越高=构念越强，且与合并方向一致 | 直接用，`resolution: confirmed`，`writeback` 记 `direction_reversed_applied=N` | embase-0081 |
| **需变换（逆序指标）** | 原始指标越低=构念越强（如**原始 ICC**：ICC 越低=情绪分化越好） | escalc **前**对 M_pre/M_post 做 **`1−ICC`**（SD 不变），**非简单 `×−1`**；`resolution: reversed`，`writeback` 记变换公式 | **wos-0130**（`escalc_SMCR_1minusICC`；计算侧见设计 9） |
| **已反向（勿再反向）** | 报告值**已经**是"高=更分化"取向 | **不得再做任何反向**；`resolution: confirmed`，`writeback` 明记"已反向 Y、L9.1 勿再 1−ICC" | **proquest-0028**（三重三角验证判定，见下） |

**为什么 `1−ICC` 而不是 `×−1`**：原始 ICC ∈ [0,1] 是逆序**有界**指标，`1−ICC` 把"低=好"翻成"高=好"且**保持 [0,1] 量纲与
SD**（SD 在 `1−x` 线性变换下不变）；`×−1` 会产生负值、破坏与其他"高=好"研究的可比性。这是逆序有界指标的正解，
效应量计算细节（SMCR 下 M 反向、SD 不变、ri 处理）见 `SSOT-EFFECT-SIZE-DECISION.md` 设计 9。

**"已反向勿再反向"的判定（三重三角验证，proquest-0028 蓝本）**：当原文**未明写**反向算法、但方向取向存疑时，
用三条独立证据三角验证，一致才判"已反向"：

1. **相关矩阵符号**：分化指标与精神病理（焦虑/抑郁/压力）的显著相关**方向**——若为负（越分化越少症状）则报告值已是"高=好"取向。
2. **描述统计量级**：与文献"哪一极更强"是否一致（如 NED>PED 契合"负性更易分化"）。
3. **全文构念框架**：作者是否通篇以"能力/越高越好"定向该指标。

三者一致 → `resolution: confirmed`（已反向），`extraction_certainty.direction = high`，同时 note "具体反向算法未声明"。
**任一不一致 / 不可判 → 不得默认，升红旗走 unresolvable**。

#### 8.5.3 反向量表 / 逆序指标的纳排裁决流程

```
遇到「方向可能相反」的研究：
  1. 回原始 PDF / 量表手册核方向（题项计分、构念定义、"高值代表什么"）
  2. 能判 →  正向同向 → confirmed（无需变换）
            逆序指标   → reversed（1−ICC 类变换；计算侧见设计 9）
            已反向     → confirmed（勿再反向；三重三角验证）
  3. 判不了（无量表方向说明 / 作者不可及 / 数值两可）→ resolution: unresolvable
       → 机器强制三件套（RED-FLAG-LIFECYCLE §4）：
           ① 双向敏感性（正/反两假设分别入池，报告主结论是否改变）
           ② 稿件披露（Methods/Limitations 如实说方向不可判 + 做了双向敏感性）
           ③ 权重>10% → 敏感性进正文（不能只塞附录）
```

> **纪律**：`unresolvable` 是合法结局，但**不是"判不了就不管"**——三件套是它的机器护栏。绝不允许因为方向难判
> 就静默按某一向入池（那正是静默腐蚀）。

#### 8.5.4 synthesis family 判定（哪些量表算同一合并池）

同一构念（§8.5.1）+ 同一方向（§8.5.2 已统一）+ 可同池的效应量量纲（见 `SSOT-EFFECT-SIZE-DECISION.md`：
raw-score metric 的 SMCR 与组间 SMD 同池；change-score metric 的 dz/SMCC 不与组间同池）→ 才是同一 **synthesis family**。

判定步骤：(1) 构念同一（jingle-jangle 过关）→ (2) 方向已统一为"高=更分化"→ (3) 效应量量纲兼容 → 三关全过才入同一主池；
任一不过 → 分池 / 敏感性 / 不进主分析（依 `SSOT-EFFECT-SIZE-DECISION.md` 优先序）。

### 8.6 失败时回退

- **方向存疑但已入池** → 立即从主池撤出，升红旗回 PDF 核；核不出 → unresolvable 三件套，不得默认某一向。
- **发现已做 double reversal** → 撤销一次反向，回写数据文件并在红旗账本 `writeback` 记正确状态（置 closed）。
- **jingle 误并** → 拆池；**jangle 漏并** → 并池并重算 k / 异质性。
- **凡红旗未走完生命周期** → `SP4b` 门在 SP4 签核前 exit≠0 拦下（`RED-FLAG-LIFECYCLE.md §6`），不靠人记得清零。

---

## 文档结束。本 SSOT 是 Decisional 文档，所有综述 Skill 强制集成。
