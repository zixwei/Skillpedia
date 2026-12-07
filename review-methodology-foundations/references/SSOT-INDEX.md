# SSOT-INDEX：全库 file-resolver + SSOT 索引

> **用途**：本文件是横跨 **3 个 skill**（`review-methodology-foundations` + `meta-analysis` + `systematic-review`）`references/` 目录下**全部 `.md` 文件**的解析表。任何 agent 用"阶段编号（L1-L12）"或"关键词"就能一次命中该文件的**唯一正确路径**，消除"跨 skill 文件归属"这一认知陷阱（实战两次 wrong-path 故障的根治：L10-grade / SUPERVISED-MODE-GATES 被按调用者的阶段直觉猜到错误 skill 目录下）。
>
> **消费方**：① `meta-analysis/SKILL.md` §8 + `systematic-review/SKILL.md` §8（reference 定位指针指向本表）；② 主 Agent 派发 SubAgent 时的 **prompt 复制块**（复制块里的 Read 路径从本 resolver 取，保证一次命中）。
>
> **路径写法约定（G4 wrong-path 教训）**：
> - 本表全部用 **skill-根相对路径**，形如 `systematic-review/references/L10-grade.md`。
> - 复制块把路径交给 SubAgent 时，**展开为根锚定路径**：以 `<skill>` 占位符表示该 skill 的安装根目录（解析为该 skill 根在你环境中的实际位置）
>   → 例：`<systematic-review>/references/L10-grade.md`。
> - **严禁**写裸相对 `skills/…`（在存在独立部署副本的环境下会指向不确定 / 错误的位置）——路径须根锚定到该 skill 根。此约定与 §13.4「命令中 `<skill>` = 该 skill 根目录」同构。
>
> **覆盖校验**：本表 §A 覆盖 **65** 个条目 = 三目录 **64** 个 `.md` 文件（foundations **29** 含本 INDEX 自身 + G6 新增 OUTSOURCING-HANDOFF-PATTERN + **G9 新增 THREE-STRUCTURE-MAP** / meta-analysis **15** 含 G6 新增 FULLTEXT-RECEIPT-FORMAT + G7 新增 prisma-flow-contract + rob-figure-contract + **G9 新增 delivery-manifest-template** / systematic-review 20 含 G6 新增 db-quirks + request-pack-search 束 3 md + request-pack-fulltext 束 1 md）**+ 1 个域外被引契约条目**（`manuscript-typeset/references/MANUSCRIPT-INPUT-CONTRACT.md`——G8 条件义务由 G9 触发：MA/SR SKILL §13.4/§12.4 引用成立即入表，标注域外；manuscript-typeset 其余 references 仍不入，见文末维护说明）。request-pack-* 束以**目录行**登记（束内 export_contract/hit_log_template/executor-contract/fulltext_execution_prompt 等 .md 经目录行可达）。新增、重命名、删除任一 reference 文件时**必须同步本表**（见文末维护说明）。

---

## §A 全库 file-resolver 表

> 列 = `阶段 / 关键词`｜`文件名`｜`所在 skill`｜`skill-根相对路径`。按阶段 **L1 → L12**，再 **跨阶段 / 监督门 / 底座索引** 分组。
> `所在 skill` 三值：`foundations`（=`review-methodology-foundations`）/ `meta-analysis` / `systematic-review`。

### L1 · 综述类型识别 / 篇幅

| 阶段 / 关键词 | 文件名 | 所在 skill | skill-根相对路径 |
|---|---|---|---|
| L1 综述类型定义 / 定位决策树（5 问） | `SSOT-REVIEW-TYPES.md` | foundations | `review-methodology-foundations/references/SSOT-REVIEW-TYPES.md` |
| L1 类型识别 4 项判定矩阵 + L2 PICO 构造（SR 执行） | `L1-question-construction.md` | systematic-review | `systematic-review/references/L1-question-construction.md` |
| L1 / L11 字数公式 · 篇幅规则 | `SSOT-WORDCOUNT-RULES.md` | foundations | `review-methodology-foundations/references/SSOT-WORDCOUNT-RULES.md` |

### L2 · 研究问题 / PICO 框架

| 阶段 / 关键词 | 文件名 | 所在 skill | skill-根相对路径 |
|---|---|---|---|
| L2 PICO 系列 14 框架 + Cochrane 三层 PICO + 同义词扩展 | `SSOT-PICO-FRAMEWORKS.md` | foundations | `review-methodology-foundations/references/SSOT-PICO-FRAMEWORKS.md` |
| L2 PICO 严格构造（SR 执行；与 L1 同文件） | `L1-question-construction.md` | systematic-review | `systematic-review/references/L1-question-construction.md` |

### L3 · 协议注册 / 模式

| 阶段 / 关键词 | 文件名 | 所在 skill | skill-根相对路径 |
|---|---|---|---|
| L3 严格 vs 学习模式对照 + 简化点披露规则 | `SSOT-MODE-PROFILES.md` | foundations | `review-methodology-foundations/references/SSOT-MODE-PROFILES.md` |
| L3 协议预注册（PROSPERO/OSF；**文件名 L2 但服务 L3 阶段**） | `L2-protocol-registration.md` | systematic-review | `systematic-review/references/L2-protocol-registration.md` |
| L3→L11 学习模式 5 简化点诚实披露原文模板 | `L3-mode-disclosures.md` | systematic-review | `systematic-review/references/L3-mode-disclosures.md` |

### L4 · 检索策略

| 阶段 / 关键词 | 文件名 | 所在 skill | skill-根相对路径 |
|---|---|---|---|
| L4 检索金标准（数据库矩阵 / 检索式 / 去重 / 引文追踪 / 灰色文献） | `SSOT-SEARCH-STRATEGY.md` | foundations | `review-methodology-foundations/references/SSOT-SEARCH-STRATEGY.md` |
| L4 检索策略设计（SR 执行；PRESS + 布尔串构造） | `L4-search-protocol.md` | systematic-review | `systematic-review/references/L4-search-protocol.md` |

### L5 · 检索执行 / PRISMA-S

| 阶段 / 关键词 | 文件名 | 所在 skill | skill-根相对路径 |
|---|---|---|---|
| L5 PRISMA-S 16 项检索报告文档化模板 | `SSOT-PRISMA-S-TEMPLATE.md` | foundations | `review-methodology-foundations/references/SSOT-PRISMA-S-TEMPLATE.md` |
| L5 检索执行（SR；Bramer 6 步去重 + 引文追踪 + 灰色文献） | `L5-prisma-s-execution.md` | systematic-review | `systematic-review/references/L5-prisma-s-execution.md` |
| L4→L5 检索执行外包模式（五件套契约 · 可插拔 executor · G6） | `OUTSOURCING-HANDOFF-PATTERN.md` | foundations | `review-methodology-foundations/references/OUTSOURCING-HANDOFF-PATTERN.md` |
| L5 检索请求包模板束（request.template.yaml + export_contract + hit_log + executor-contract；渲染器 `scripts/render_search_pack.py`；G6） | `request-pack-search/`（目录束） | systematic-review | `systematic-review/references/request-pack-search/` |
| L5 逐库导出陷阱知识库（14 库；渲染器融合进人读卡；G6） | `db-quirks.md` | systematic-review | `systematic-review/references/db-quirks.md` |

### L6 · 筛选 / PRISMA 流程图

| 阶段 / 关键词 | 文件名 | 所在 skill | skill-根相对路径 |
|---|---|---|---|
| L6 / L11 PRISMA 2020 流程图字段与模板（含 PRISMA-ScR） | `SSOT-PRISMA-FLOW-DIAGRAM.md` | foundations | `review-methodology-foundations/references/SSOT-PRISMA-FLOW-DIAGRAM.md` |
| L6 双盲筛选 + Cohen's κ + 仲裁（SR；W5-4 10/10 披露范本） | `L6-screening-dual-blind.md` | systematic-review | `systematic-review/references/L6-screening-dual-blind.md` |

### L7 · 数据提取

| 阶段 / 关键词 | 文件名 | 所在 skill | skill-根相对路径 |
|---|---|---|---|
| L7 提取字段六大类（R/P/I/C/O/M/X）+ 双人提取流程 | `SSOT-EXTRACTION-FIELDS.md` | foundations | `review-methodology-foundations/references/SSOT-EXTRACTION-FIELDS.md` |
| L7 双人提取（SR；ICC/κ + 仲裁） | `L7-extraction-dual.md` | systematic-review | `systematic-review/references/L7-extraction-dual.md` |
| L6/L7 提取·筛选校准 + 低置信清单 + 数值核对卡（监督 SP2/SP3/SP4 运行时协议） | `EXTRACTION-CALIBRATION-PROTOCOL.md` | foundations | `review-methodology-foundations/references/EXTRACTION-CALIBRATION-PROTOCOL.md` |
| L6→L7 全文获取+转换请求包模板束（download_list.template.csv + download_policy.template.yaml + fulltext_execution_prompt.md；G6） | `request-pack-fulltext/`（目录束） | systematic-review | `systematic-review/references/request-pack-fulltext/` |
| L6→L7 全文回执格式契约（顶部人话摘要 + 8 字段机读回执；`validate_fulltext.py` 校验对象；G6 · **住 MA 被 SR 引用**见 §B） | `FULLTEXT-RECEIPT-FORMAT.md` | meta-analysis | `meta-analysis/references/FULLTEXT-RECEIPT-FORMAT.md` |

### L8 · 风险偏倚（RoB）

| 阶段 / 关键词 | 文件名 | 所在 skill | skill-根相对路径 |
|---|---|---|---|
| L8 RoB 工具映射（10 设计 × RoB2/ROBINS-I/NOS/JBI/CASP/COSMIN…） | `SSOT-ROB-TOOL-MAPPING.md` | foundations | `review-methodology-foundations/references/SSOT-ROB-TOOL-MAPPING.md` |
| L8 RoB 评估（SR；按设计选工具 + SCED/RoBiNT 单被试） | `L8-rob-assessment.md` | systematic-review | `systematic-review/references/L8-rob-assessment.md` |

### L9 · 综合 / 定量合并（Meta-Analysis）

| 阶段 / 关键词 | 文件名 | 所在 skill | skill-根相对路径 |
|---|---|---|---|
| L9 综合方法选择（MA / SWiM / 叙述）+ 合并模型 + 异质性框架 | `SSOT-SYNTHESIS-METHODS.md` | foundations | `review-methodology-foundations/references/SSOT-SYNTHESIS-METHODS.md` |
| L9.1 效应量选择/计算决策树 + SE 反算 + Hedges' g + 单组前后测（设计9） | `SSOT-EFFECT-SIZE-DECISION.md` | foundations | `review-methodology-foundations/references/SSOT-EFFECT-SIZE-DECISION.md` |
| L8-L11 心理学补充 8 议题（RVE/三层/MASEM/HS/RG/p-curve/PET-PEESE/RoBMA） | `SSOT-PSYCHOLOGY-SUPPLEMENTS.md` | foundations | `review-methodology-foundations/references/SSOT-PSYCHOLOGY-SUPPLEMENTS.md` |
| L9 综合决策（SR；切 MA 阈值表 + SWiM 9 项 + Popay 4 元素） | `L9-synthesis-swim.md` | systematic-review | `systematic-review/references/L9-synthesis-swim.md` |
| L9.1 效应量提取（MA 执行；类型/SE 反算/unit-of-analysis/HS 校正） | `L9.1-effect-size-extraction.md` | meta-analysis | `meta-analysis/references/L9.1-effect-size-extraction.md` |
| L9.4 FE/RE/HKSJ 模型选择 + τ² 估计器 + k=2-4 处理 | `L9.4-fixed-random-models.md` | meta-analysis | `meta-analysis/references/L9.4-fixed-random-models.md` |
| L9.5 异质性（I²>75% 阻断 / 是否升级 subgroup） | `L9.5-heterogeneity.md` | meta-analysis | `meta-analysis/references/L9.5-heterogeneity.md` |
| L9.6 / L9.7 子组分析 + meta-regression（k ≥ 10） | `L9.6-subgroup-metaregression.md` | meta-analysis | `meta-analysis/references/L9.6-subgroup-metaregression.md` |
| L9.9 出版偏倚（funnel/Egger/PET-PEESE/p-curve/RoBMA；k ≥ 10） | `L9.9-publication-bias.md` | meta-analysis | `meta-analysis/references/L9.9-publication-bias.md` |
| L9.2/L9.3/L9.9/L9.10 心理学专项（8 议题决策，MA 侧） | `L9-psychology-special.md` | meta-analysis | `meta-analysis/references/L9-psychology-special.md` |
| L9.X R 代码模板（metafor/robumeta/clubSandwich/metaSEM/psychmeta…） | `L9-r-code-templates.md` | meta-analysis | `meta-analysis/references/L9-r-code-templates.md` |

### L10 · GRADE 证据等级

| 阶段 / 关键词 | 文件名 | 所在 skill | skill-根相对路径 |
|---|---|---|---|
| L10 GRADE 框架 SSOT（5 降 + 3 升 + SoF + CERQual；**概念底座**） | `SSOT-GRADE-FRAMEWORK.md` | foundations | `review-methodology-foundations/references/SSOT-GRADE-FRAMEWORK.md` |
| **L10 GRADE 阶段执行文件（关键词 "L10-grade" / "GRADE"）** | `L10-grade.md` | **systematic-review** | **`systematic-review/references/L10-grade.md`** |

> ⚠️ **`L10-grade.md` 只此一份，在 `systematic-review/` 下**。**meta-analysis 无自己的 L10 文件**——MA 工作流进入 L10 时借用此 SR 文件（见 §B 陷阱 #1）。别猜 `meta-analysis/references/L10-grade.md`（不存在）。

### L11 · 写作 + 报告

| 阶段 / 关键词 | 文件名 | 所在 skill | skill-根相对路径 |
|---|---|---|---|
| L11 综述类型 × 报告标准映射（PRISMA / PRISMA-ScR / RAMESES / APA JARS） | `SSOT-REPORTING-STANDARDS.md` | foundations | `review-methodology-foundations/references/SSOT-REPORTING-STANDARDS.md` |
| L4 / L11 中文场景（CNKI/万方/维普检索 · GB/T 7714 混排 · 中文期刊政策） | `SSOT-CHINESE-CONTEXT.md` | foundations | `review-methodology-foundations/references/SSOT-CHINESE-CONTEXT.md` |
| L11 SR 报告（PRISMA 2020 27 条 + 流程图 + 写作过程存档） | `L11-prisma-reporting.md` | systematic-review | `systematic-review/references/L11-prisma-reporting.md` |
| L11 MA 报告（APA MARS Table 9 + PRISMA 2020 + JARS-Quant 12 差异） | `L11-mars-reporting.md` | meta-analysis | `meta-analysis/references/L11-mars-reporting.md` |
| L11 PRISMA 流程图输入契约（counts YAML；列归属声明 databases/registers/other_methods；薄包装 `PRISMA2020` R 包；G7 渲染器 `scripts/plots/prisma_flow.py` 消费） | `prisma-flow-contract.md` | meta-analysis | `meta-analysis/references/prisma-flow-contract.md` |
| L11 RoB 图件输入契约（domains CSV；RoB2/ROBINS-I 双面板；weighted bar 禁静默混权；薄包装 `robvis` R 包；G7 渲染器 `scripts/plots/rob_traffic.py` 消费） | `rob-figure-contract.md` | meta-analysis | `meta-analysis/references/rob-figure-contract.md` |

> ⚠️ **L11 双文件不要混**：MA 走 `meta-analysis/references/L11-mars-reporting.md`（MARS）；SR 走 `systematic-review/references/L11-prisma-reporting.md`（PRISMA 27 条）。`L11-prisma-reporting.md` **不在 meta-analysis 下**（见 §B 陷阱 #2）。

### L12 · 综述自评（AMSTAR 2）

| 阶段 / 关键词 | 文件名 | 所在 skill | skill-根相对路径 |
|---|---|---|---|
| L12 AMSTAR 2 16 项 7 关键域 + ROBIS 自评 | `SSOT-AMSTAR-2-CHECKLIST.md` | foundations | `review-methodology-foundations/references/SSOT-AMSTAR-2-CHECKLIST.md` |
| **L12 AMSTAR 2 阶段执行文件（关键词 "L12-amstar2"）** | `L12-amstar2-self-assessment.md` | **systematic-review** | **`systematic-review/references/L12-amstar2-self-assessment.md`** |
| L12 交付打包 交付清单 manifest 五节模板（关键词 "manifest / 交付清单 / 打包"；**住 MA 被 SR 引用**见 §B #10；G9） | `delivery-manifest-template.md` | meta-analysis | `meta-analysis/references/delivery-manifest-template.md` |
| L12 投稿四件排版调用契约（`typeset_request.yaml` 字段权威；**域外**：住独立 skill manuscript-typeset，被 MA/SR SKILL §13.4 引用（§12.4 经 §13.4 间接），见 §B #11；G9 登记） | `MANUSCRIPT-INPUT-CONTRACT.md` | **manuscript-typeset（域外）** | `manuscript-typeset/references/MANUSCRIPT-INPUT-CONTRACT.md` |

> ⚠️ **`L12-amstar2-self-assessment.md` 只此一份，在 `systematic-review/` 下**。**meta-analysis 无自己的 L12 文件**——MA 工作流进入 L12 时借用此 SR 文件（见 §B 陷阱 #3）。

### 跨阶段 · 全阶段必读 / 术语 / 仲裁 / 决策档案 / 模板

| 阶段 / 关键词 | 文件名 | 所在 skill | skill-根相对路径 |
|---|---|---|---|
| **启动即必读（≤10k · G5）** 三件套载荷摘要 + §1.2-18 前沿条款六表 | `LAUNCH-DIGEST.md` | foundations | `review-methodology-foundations/references/LAUNCH-DIGEST.md` |
| 全阶段（三件套全文，降级按需下钻）LLM 4 类失败模式 + 防御等级 + §8 构念方向协议 | `SSOT-AI-FAILURE-DEFENSES.md` | foundations | `review-methodology-foundations/references/SSOT-AI-FAILURE-DEFENSES.md` |
| 全阶段（启动即必读）12 阶段 L1-L12 统一定义与定位 | `SSOT-LIFECYCLE-12-PHASES.md` | foundations | `review-methodology-foundations/references/SSOT-LIFECYCLE-12-PHASES.md` |
| 全阶段 方法学术语统一定义 | `SSOT-METHODOLOGY-TERMINOLOGY.md` | foundations | `review-methodology-foundations/references/SSOT-METHODOLOGY-TERMINOLOGY.md` |
| 全阶段 教材（Cooper/Cochrane/JBI）冲突仲裁 + LLM 可行性边界 | `SSOT-EXPERT-METHODOLOGY-INSIGHTS.md` | foundations | `review-methodology-foundations/references/SSOT-EXPERT-METHODOLOGY-INSIGHTS.md` |
| 跨阶段 决策档案读写规则（MA 侧） | `decision-provenance.md` | meta-analysis | `meta-analysis/references/decision-provenance.md` |
| 跨阶段 决策档案读写规则（SR 侧） | `decision-provenance.md` | systematic-review | `systematic-review/references/decision-provenance.md` |
| 跨阶段 质控（Review-Agent 派发前必读；4 类防御全流程，MA 侧） | `quality-control.md` | meta-analysis | `meta-analysis/references/quality-control.md` |
| 跨阶段 质控（阶段交接交叉对账 + 终端核查，SR 侧） | `quality-control.md` | systematic-review | `systematic-review/references/quality-control.md` |
| 跨阶段 SubAgent 任务模板（MA 侧，6 段角色） | `subagent-templates.md` | meta-analysis | `meta-analysis/references/subagent-templates.md` |
| 跨阶段 SubAgent 任务模板（SR 侧） | `subagent-templates.md` | systematic-review | `systematic-review/references/subagent-templates.md` |
| **跨阶段 派发 prompt 复制块库（G5 · 填空题投放，两 SKILL §6 消费）** | `PROMPT-COPY-BLOCKS.md` | foundations | `review-methodology-foundations/references/PROMPT-COPY-BLOCKS.md` |

### 监督门 / 审核包 / 红旗（Supervised mode & audit）

| 阶段 / 关键词 | 文件名 | 所在 skill | skill-根相对路径 |
|---|---|---|---|
| 监督模式 7 签核门操作契约（被 MA/SR SKILL §9 引用） | `SUPERVISED-MODE-GATES.md` | foundations | `review-methodology-foundations/references/SUPERVISED-MODE-GATES.md` |
| 红旗生命周期机制（公理 4；preflight SP4b 门契约 + redflag_ledger 数据模型） | `RED-FLAG-LIFECYCLE.md` | foundations | `review-methodology-foundations/references/RED-FLAG-LIFECYCLE.md` |
| L12.5 署名人审核包规范（事后从 0 独立走查；audit_package.py 配套） | `SIGNING-AUTHOR-AUDIT-PACKAGE.md` | foundations | `review-methodology-foundations/references/SIGNING-AUTHOR-AUDIT-PACKAGE.md` |
| 三结构对照表（gate 六段 a-f / 审核站五栏 / manifest 五节；职责正交 + 两次独立签署勿去重；**动任一结构 schema 前必读**；G9） | `THREE-STRUCTURE-MAP.md` | foundations | `review-methodology-foundations/references/THREE-STRUCTURE-MAP.md` |

### 底座索引（本文件自身）

| 阶段 / 关键词 | 文件名 | 所在 skill | skill-根相对路径 |
|---|---|---|---|
| 全库 file-resolver + 20-SSOT 索引（本表） | `SSOT-INDEX.md` | foundations | `review-methodology-foundations/references/SSOT-INDEX.md` |

---

## §B 跨 skill 陷阱明示表（病根根治）

> 专列"**物理位置 ≠ 引用者阶段编号直觉**"的文件——agent 会按"自己当前在哪个 skill / 阶段编号属于哪个 skill"去猜路径，猜错就是实战两次 wrong-path 故障（`File does not exist`）。**每行给"错径（agent 易猜）→ 正径（唯一正确）"。查到本表任一文件，一律以"正径"为准。**

| # | 文件 | 触发场景（谁去引用） | 错径（agent 易猜，**不存在 / 错**） | ✅ 正径（唯一正确） |
|---|---|---|---|---|
| 1 | `L10-grade.md` | MA 工作流走到 **L10 GRADE**（MA 无自己的 L10 文件，借 SR） | `meta-analysis/references/L10-grade.md` | `systematic-review/references/L10-grade.md` |
| 2 | `L11-prisma-reporting.md` | MA/SR 走 **L11**，PRISMA 27 条报告在 SR（MA 自己的 L11 是 `L11-mars-reporting.md`） | `meta-analysis/references/L11-prisma-reporting.md` | `systematic-review/references/L11-prisma-reporting.md` |
| 3 | `L12-amstar2-self-assessment.md` | MA 工作流走到 **L12 AMSTAR 2**（MA 无自己的 L12 文件，借 SR） | `meta-analysis/references/L12-amstar2-self-assessment.md` | `systematic-review/references/L12-amstar2-self-assessment.md` |
| 4 | `SUPERVISED-MODE-GATES.md` | MA/SR SKILL §9 监督模式引用（住底座，非住业务 skill） | `meta-analysis/references/SUPERVISED-MODE-GATES.md` · `systematic-review/references/SUPERVISED-MODE-GATES.md` | `review-methodology-foundations/references/SUPERVISED-MODE-GATES.md` |
| 5 | `RED-FLAG-LIFECYCLE.md` | 红旗账本 / SP4b 门（住底座） | `meta-analysis/references/RED-FLAG-LIFECYCLE.md` · `systematic-review/references/RED-FLAG-LIFECYCLE.md` | `review-methodology-foundations/references/RED-FLAG-LIFECYCLE.md` |
| 6 | `SIGNING-AUTHOR-AUDIT-PACKAGE.md` | L12.5 署名人审核包（住底座） | `meta-analysis/references/SIGNING-AUTHOR-AUDIT-PACKAGE.md` · `systematic-review/references/SIGNING-AUTHOR-AUDIT-PACKAGE.md` | `review-methodology-foundations/references/SIGNING-AUTHOR-AUDIT-PACKAGE.md` |
| 7 | **全部 `SSOT-*.md`**（20 个，见 §C） | MA/SR SKILL §8 在任意阶段引用某 SSOT（住底座，两 skill 共库） | `<当前 skill>/references/SSOT-XXX.md`（如 `systematic-review/references/SSOT-GRADE-FRAMEWORK.md`） | `review-methodology-foundations/references/SSOT-XXX.md` |
| 8 | `EXTRACTION-CALIBRATION-PROTOCOL.md` | 监督模式 L6/L7 校准协议（住底座，非住 SR 尽管服务 L6/L7） | `systematic-review/references/EXTRACTION-CALIBRATION-PROTOCOL.md` | `review-methodology-foundations/references/EXTRACTION-CALIBRATION-PROTOCOL.md` |
| 9 | `FULLTEXT-RECEIPT-FORMAT.md` | SR L6→L7 全文执行 Prompt / `validate_fulltext.py` 引用回执契约（**反向陷阱：住 MA，被 SR 引用**——蓝图指定回执格式规范放 MA reference） | `systematic-review/references/FULLTEXT-RECEIPT-FORMAT.md` | `meta-analysis/references/FULLTEXT-RECEIPT-FORMAT.md` |
| 10 | `delivery-manifest-template.md` | 纯 SR 路径 L12 交付打包产 manifest（SR SKILL §12 尾指针）——**反向陷阱：住 MA，被 SR 引用**（L12 归 MA·锁4 §4.4，模板随 L12 落 MA；G9） | `systematic-review/references/delivery-manifest-template.md` | `meta-analysis/references/delivery-manifest-template.md` |
| 11 | `MANUSCRIPT-INPUT-CONTRACT.md` | MA/SR L12 打包调 manuscript-typeset 产投稿四件（SKILL §13.4；§12.4 经其间接）——**域外陷阱：住独立 skill manuscript-typeset**，不在三目录内（该 skill 其余 references 自含不入本表；G9） | `meta-analysis/references/MANUSCRIPT-INPUT-CONTRACT.md` · `review-methodology-foundations/references/MANUSCRIPT-INPUT-CONTRACT.md` | `manuscript-typeset/references/MANUSCRIPT-INPUT-CONTRACT.md` |

**一句话规则**：**除 `L1..L12` 开头的阶段执行文件、`decision-provenance` / `quality-control` / `subagent-templates`（这些各自住 MA 与 SR 两份）之外，其余（全部 `SSOT-*` + 4 个非 SSOT 底座文件）一律住 `review-methodology-foundations/references/`。** 阶段执行文件里 `L10-grade` / `L11-prisma-reporting` / `L12-amstar2-self-assessment` **只住 SR**，MA 借用（MA 只有到 L9.x 与 `L11-mars-reporting` 为止的自有阶段文件）。

---

## §C foundations 20-SSOT 索引（SSOT 子集视图）

> §A 已含全库解析表（当前 65 条目）；本节保留原 `review-methodology-foundations` 的 **20 个 SSOT** 专用视图（文件名｜一句话用途｜主要消费阶段），供只需 SSOT 层的旧引用（两 SKILL.md §8 / §15.4）定位。**条目数：20**（与目录 SSOT 文件数一致；不含本 `SSOT-INDEX.md` 自身、不含 8 个非 SSOT 底座文件）。全部路径前缀 = `review-methodology-foundations/references/`。

| # | 文件名 | 一句话用途 | 主要消费阶段 |
|---|---|---|---|
| 1 | `SSOT-AI-FAILURE-DEFENSES.md` | LLM 综述 4 类失败模式（引用幻觉/效应夸大/置信幻觉/采样偏倚）与防御等级 + 各 Skill 集成矩阵 | 全阶段（启动即必读） |
| 2 | `SSOT-AMSTAR-2-CHECKLIST.md` | AMSTAR 2 16 项 7 关键域 + ROBIS 综述方法学质量自评 | L12 |
| 3 | `SSOT-CHINESE-CONTEXT.md` | 中文场景特殊要求（CNKI/万方/维普检索、GB/T 7714 混排、中文期刊投稿政策） | 中文场景全阶段（L4 / L11 为主） |
| 4 | `SSOT-EFFECT-SIZE-DECISION.md` | 效应量选择与计算决策（类型决策树、SE 反算、Hedges' g、零事件处理、阈值解读） | L9.1（切 MA 时） |
| 5 | `SSOT-EXPERT-METHODOLOGY-INSIGHTS.md` | 教材（Cooper/Cochrane/JBI）观点冲突仲裁立场 + 教材方法在 LLM 实现下的可行性边界 | 全阶段（仲裁场景按需） |
| 6 | `SSOT-EXTRACTION-FIELDS.md` | 结构化数据提取字段六大类（R/P/I/C/O/M/X）+ 双人提取流程 | L7 |
| 7 | `SSOT-GRADE-FRAMEWORK.md` | GRADE 证据等级评估（5 降级 + 3 升级 + SoF 表 + CERQual） | L10 |
| 8 | `SSOT-LIFECYCLE-12-PHASES.md` | 综述方法论 12 阶段（L1-L12）统一定义与阶段定位 | 全阶段（启动即必读） |
| 9 | `SSOT-METHODOLOGY-TERMINOLOGY.md` | 跨 Skill / 跨阶段方法学术语统一定义 | 全阶段（按需） |
| 10 | `SSOT-MODE-PROFILES.md` | 严格模式 vs 学习模式完整对照 + 简化点披露规则 | L3 |
| 11 | `SSOT-PICO-FRAMEWORKS.md` | 研究问题构造框架（PICO 系列 14 框架 + Cochrane 三层 PICO + 同义词扩展） | L2 |
| 12 | `SSOT-PRISMA-FLOW-DIAGRAM.md` | PRISMA 2020 流程图字段定义与模板（含 PRISMA-ScR） | L6 / L11 |
| 13 | `SSOT-PRISMA-S-TEMPLATE.md` | PRISMA-S 16 项检索报告文档化模板 | L5 |
| 14 | `SSOT-PSYCHOLOGY-SUPPLEMENTS.md` | 心理学场景补充（8 议题：RVE/三层/MASEM/Hunter-Schmidt/RG/p-curve/PET-PEESE/RoBMA + 复制危机响应） | 心理学场景（L8-L11 为主） |
| 15 | `SSOT-REPORTING-STANDARDS.md` | 综述类型 × 报告标准映射（PRISMA / PRISMA-ScR / RAMESES / APA JARS） | L11 |
| 16 | `SSOT-REVIEW-TYPES.md` | 综述类型定义与定位决策树（5 问决策） | L1 |
| 17 | `SSOT-ROB-TOOL-MAPPING.md` | 风险偏倚评估工具映射（10 类研究设计 × RoB 2/ROBINS-I/NOS/JBI/CASP/COSMIN 等） | L8 |
| 18 | `SSOT-SEARCH-STRATEGY.md` | 检索方法论金标准（数据库矩阵、检索式构造、去重、引文追踪、灰色文献） | L4 |
| 19 | `SSOT-SYNTHESIS-METHODS.md` | 综合方法选择（meta-analysis / SWiM / 叙述综合）+ 合并模型与异质性框架 | L9 |
| 20 | `SSOT-WORDCOUNT-RULES.md` | 综述字数公式与篇幅规则（按综述类型 × 文献数 + 严重不匹配阈值） | L1 / L11 |

> **foundations 目录内的 8 个非 SSOT 文件**（不计入上表 20 条，但在 §A 已解析；G9 修正：`OUTSOURCING-HANDOFF-PATTERN.md` 自 G6 起漏列本脚注，本次补齐并核算术 29 = 1 INDEX + 20 SSOT + 8 非 SSOT）：`EXTRACTION-CALIBRATION-PROTOCOL.md`（监督 SP2/3/4 运行时协议）、`RED-FLAG-LIFECYCLE.md`（红旗生命周期 / SP4b 门）、`SIGNING-AUTHOR-AUDIT-PACKAGE.md`（L12.5 审核包）、`SUPERVISED-MODE-GATES.md`（监督 7 门契约）、`LAUNCH-DIGEST.md`（G5 启动即必读 ≤10k）、`PROMPT-COPY-BLOCKS.md`（G5 派发复制块库）、`OUTSOURCING-HANDOFF-PATTERN.md`（G6 外包模式层）、`THREE-STRUCTURE-MAP.md`（G9 三结构对照表）。

---

## 维护说明

- **同步义务**：新增 / 重命名 / 删除 `review-methodology-foundations` / `meta-analysis` / `systematic-review` 任一 `references/*.md` 文件时，**必须同步更新本 resolver**（§A 表 + 若属跨 skill 陷阱则 §B 表 + 若为 SSOT 则 §C 表 + 顶部覆盖校验数）。保持 §A 覆盖数 = 三目录 `.md` 文件实测总数 + 域外被引契约条目数（当前 65 = 64 + 1；G9 新增 `delivery-manifest-template.md` + `THREE-STRUCTURE-MAP.md` + 域外登记 `MANUSCRIPT-INPUT-CONTRACT.md`；G7 新增 `prisma-flow-contract.md` + `rob-figure-contract.md`；G6 新增 `OUTSOURCING-HANDOFF-PATTERN.md` + `db-quirks.md` + `FULLTEXT-RECEIPT-FORMAT.md` + request-pack-search 束 3 md + request-pack-fulltext 束 1 md；G5 曾 53）。
- **§C 条目数不变式**：§C = foundations 目录 SSOT 文件数（当前 20，不含 `SSOT-INDEX.md` 自身与 8 个非 SSOT 底座文件；算术自检 29 = 1 + 20 + 8）。
- **范围边界（G8 立 · G9 条件触发）**：本 resolver 覆盖 review 语料三目录（foundations/meta-analysis/systematic-review）的 `references/`，治它们之间的跨 skill wrong-path。独立 skill `manuscript-typeset`（G8）**原则上不在范围**（`references/` 自含）。**G8 预留的条件已由 G9 触发**：MA/SR SKILL §13.4 现引用 `manuscript-typeset/references/MANUSCRIPT-INPUT-CONTRACT.md`（typeset_request.yaml 字段权威；§12.4 经 §13.4 间接），故**仅该一份**以"域外被引契约"条目入 §A（L12 组）+ §B #11；manuscript-typeset 其余 references（FIDELITY-DISCIPLINE / STRIP-RULES-SPEC / TYPESET-BUILD-NOTES-PATTERN）仍自含不入（非遗漏）。
- **路径纪律**：新增行一律 skill-根相对路径；跨 skill 归属存疑时优先登记进 §B。**任何 agent 读文件前，用 §A/§B 解析一次正确路径，绝不按"当前 skill + 阶段编号"直觉拼路径。**
- **沿革**：2026-06-10 修复轮以 20-SSOT 索引形态初建（修复 F16 断链）；2026-07-04 G5 扩为全库 file-resolver（治跨 skill wrong-path 病根，§2.3 设计规格）。
