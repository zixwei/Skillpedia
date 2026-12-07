---
ref_id: L7-extraction-dual
phase: L7 双人提取
upstream_section: SKILL.md §4.2.6 L7 双人提取（含 LLM 实现披露）
downstream_returns: 主 Agent 派发提取 SubAgent → L8 RoB 评估
loaded_when: 当主 Agent 派发双人提取 SubAgent 前；当 L7 提取完成需要计算 ICC/κ + 仲裁不一致项时
upstream_dependencies:
  - decisions/01_type_decision.md（systematic-review 类型确认）
  - decisions/02_research_question.md（PICO 三层 + 提取字段范围）
  - decisions/03_mode_decision.md（严格 vs 学习模式 → 双人 vs 单人）
  - review-methodology-foundations/references/SSOT-EXTRACTION-FIELDS.md（六大类完整字段）
  - review-methodology-foundations/references/SSOT-AI-FAILURE-DEFENSES.md §2 §3
focus: SR L7 双人提取的 LLM 实现 + 一致性指标（Cohen's κ / ICC）+ 仲裁原则 + LLM 双人披露原文（C4 三段体例）。学习模式降级为单 SubAgent + 抽样 20% 复核（披露见 references/L3-mode-disclosures.md §2）。
---

# L7: 双人提取（结构化字段 + 一致性 + 仲裁 + LLM 披露）

## 我是哪一步

L7 数据提取（在 L6 筛选完成、确定纳入研究之后）。本阶段强制双人提取（严格模式）+ Cohen's κ / ICC 报告 + LLM 双人披露原文。

## 读完回到哪

读完后主 Agent 派发 2 个独立 extraction-agent + 1 个 extraction-arbitration-agent。完成后回到 SKILL.md §4.2.7 L8 RoB 评估，并将 L7 字段映射对接 MA L9.1（如切换 meta-analysis）。

> **监督模式**（第三模式）下，提取还要做两件 §1-§10 不涉及的事：放量**前**用金标准校准回答"AI 哪些字段能信"（SP3），放量**后**为每批挑出该审的 + 给关键数值配截图锚点（SP4）。这些 AI 生成端逻辑（金标准校准接 `compute_kappa_icc.R` / 截图抓取 / ⚠ 预警 / 置信度分层 / 数值核对卡 / SP3·SP4 卡叙事）见本文 §11A"监督模式 AI 生成端"。

参见 review-methodology-foundations/SSOT-EXTRACTION-FIELDS.md（六大类完整字段定义）+ AMSTAR 2 项 6（data extraction in duplicate）。

本文件聚焦双人提取的 LLM 实现 + 一致性指标（Cohen's κ / ICC）+ 仲裁 + LLM 双人披露原文（W5_FIX_PLAN E.P0 应用 C4）。

---

## 1. 双人提取的目的

systematic-review 严格模式强制双人提取（AMSTAR 2 项 6）：
- 减少单一提取者的判断偏倚与录入错误
- 提供数据准确性的量化证据（一致性指标）
- 暴露字段定义的歧义点

LLM 实现双人提取与人类的区别：
- 人类双人：2 名研究员独立提取，对照后差异协商
- LLM 双人：2 个独立 SubAgent，prompt 不共享上下文，独立提取

systematic-review 在 LLM 流程中的双人提取必须**显式披露**为 LLM 实现（同 L6 双盲筛选）。

---

## 2. 提取字段六大类（SSOT-EXTRACTION-FIELDS）

参见 SSOT-EXTRACTION-FIELDS §2 完整字段定义。简化清单：

> **跨 Skill schema 对齐（W5.4 R10）**：当用户已通过 `literature-set-review` L7 完成提取，转 SR 后跳过 L4-L5 时，LS L7 字段映射本节六大类（R+P+I+C+O+M+X）参见 `literature-set-review/references/framework-design-guide.md` §1.0 LS L7 → SR L7 字段映射表。SR L7 → MA L9.1 字段映射参见本文 §11。


| 类 | 字段范围 | 必备字段示例 |
|---|---|---|
| **R**（报告特征） | 报告本身的元数据 | first_author, year, journal, country, language, study_id |
| **P**（参与者特征） | 样本特征 | n_total, age_mean, age_range, sex_distribution, diagnosis, inclusion_criteria, recruitment_setting |
| **I**（干预/暴露特征） | TIDieR 12 项框架 | intervention_name, dose, frequency, duration, provider, mode, theoretical_basis |
| **C**（比较组特征） | 对照组定义 | comparator_type, comparator_dose, blinding |
| **O**（结局特征） | 5 元素 + 测量 | outcome_name, measurement_tool, time_point, statistical_results（n, mean, SD, CI, p） |
| **M**（方法学特征） | 设计与质量 | study_design, randomization_method, allocation_concealment, blinding, attrition |
| **X**（编码者特征，独立类）| 编码过程元数据 | coder_id, coding_date, certainty_level（high/medium/low）|

systematic-review 严格模式必含 R + P + I + C + O + M 六大类全部必备字段。学习模式可简化（保留 R + P + I + O 关键字段 + M 的 study_design）。

---

## 3. SubAgent 编排（双人提取核心）

### 3.1 编排结构

```
派 2 个独立提取 SubAgent（同消息内并行）：
  - extraction_agent_A: 不可见 agent_B 的 prompt 与产出
  - extraction_agent_B: 不可见 agent_A 的 prompt 与产出
两者各自提取所有纳入研究的全部字段
↓
主 Agent 收到两份 extraction CSV
↓
主 Agent 计算一致性指标（分类字段 → Cohen's κ；连续字段 → ICC）
↓
不一致项进入第三个 arbitration_agent（仲裁）
↓
arbitration_agent 输出最终决策 + 理由
```

### 3.2 提取 SubAgent 必读

每个提取 SubAgent prompt 必含：
- L6 阶段输出的纳入研究列表 + 全文 PDF/HTML
- review-methodology-foundations/SSOT-EXTRACTION-FIELDS.md
- review-methodology-foundations/SSOT-AI-FAILURE-DEFENSES.md（防效应夸大）
- 本文件 §2 字段清单
- 标准化提取表模板（CSV 格式，每个字段一列）

### 3.3 提取 SubAgent 输出契约

- `L7_extraction_<agentID>.csv`：每行 1 个研究，每列 1 个字段
- `L7_extraction_log_<agentID>.md`：提取过程日志（疑难字段、缺失数据处理）
- `L7_extraction_certainty_<agentID>.csv`：每个字段的提取置信度（high/medium/low）

提取 SubAgent 不允许：
- 加工或推断（如 mean+SD 不报但有 95% CI 时，可记录原始 CI 但不擅自反算）
- 翻译数值（如不允许把 mg 转成 g 而不显式标注）
- 跳过缺失字段（必须明示 "not reported" 或 "NR"）

---

## 4. 一致性指标计算

### 4.1 分类字段 → Cohen's κ

适用：study_design, randomization_method, allocation_concealment, blinding, etc.

公式同 L6 §5.1。

阈值（同 L6 §5.2，Landis & Koch 1977）：
- 严格模式期望 κ ≥ 0.70（提取一般要比筛选更高）
- 学习模式期望 κ ≥ 0.50

### 4.2 连续字段 → ICC（Intraclass Correlation Coefficient）

适用：n, mean, SD, age, follow-up duration, etc.

ICC(2,1) 公式（双向随机效应，单测量）：
$$
ICC(2,1) = \frac{MS_{between} - MS_{within}}{MS_{between} + (k-1) \cdot MS_{within} + k \cdot (MS_{rater} - MS_{within}) / n}
$$

阈值（Koo & Li 2016 *J Chiropr Med*）：
- < 0.50：差
- 0.50-0.75：中
- 0.75-0.90：好
- > 0.90：优

systematic-review 严格模式期望 ICC ≥ 0.75；学习模式期望 ICC ≥ 0.50。

### 4.3 当一致性较低时

如果 κ < 0.50（连续字段 ICC < 0.50）：
- 不能直接进入 L8
- 主 Agent 必须分析不一致根因（字段定义歧义 / agent 判断偏移 / 数据报告不充分）
- 修订字段定义 → 重新提取
- 重新计算一致性

### 4.4 一致性报告（PRISMA 2020 Item 9）

主稿 Methods 节"Data Collection Process"必含：
- 双人提取的实现（双 SubAgent + 仲裁 + LLM 披露）
- 关键分类字段的 κ
- 关键连续字段的 ICC
- 仲裁后的最终决策记录路径

---

## 5. 仲裁原则

### 5.1 仲裁优先级

| # | 原则 |
|---|---|
| 1 | 原始报告明示数据 → 直接采用原始 |
| 2 | 原始数据可读取但格式不同（如表格 vs 正文）→ 采用更精确的版本 |
| 3 | 数据缺失但可从相关字段反算（如 SE → SD = SE × √n）→ 显式标注反算来源 |
| 4 | 数据缺失且不可反算 → 记录为 NR（Not Reported），不允许猜测 |
| 5 | 双 agent 数据不一致但都来自报告 → 检索原报告精确位置（页码/表格号）确认 |

### 5.2 当仲裁 SubAgent 也不确定时

- 派发**第四个独立 SubAgent**（仲裁的仲裁）
- 或者升级到用户决策
- 不允许默认使用任意一个 agent 的版本

---

## 6. AI 失败防御（L7 阶段强化）

详见 review-methodology-foundations/SSOT-AI-FAILURE-DEFENSES.md §2（效应夸大防御）+ §3（置信幻觉防御）。

### 6.1 效应夸大防御

提取 SubAgent prompt 必含：
- 不允许"形容词膨胀"（"r=0.3" 写为 "moderate-to-large effect"）
- 必须报告 95% CI（如原文有）
- 必须报告 p 值精确数值（不写"p < 0.05"如原文有具体值）
- 必须区分主要/次要/事后 outcome（防止把次要发现写成核心结果）

### 6.2 置信幻觉防御

提取 SubAgent prompt 必含：
- 数据稀疏（n < 30）时必须显式标注
- CI 跨过零或无效时必须显式标注
- 不允许用"strongly supports"等强语气总结单项研究
- 字段提取置信度（high/medium/low）必须填，作为下游 RoB / GRADE 的输入

---

## 7. 风险偏倚字段的特殊处理

### 7.1 RoB 信息提取（L8 准备）

L7 阶段提取必含 M 类（方法学特征）字段，作为 L8 RoB 评估的输入：

| 字段 | RoB 2 域映射 | ROBINS-I 域映射 |
|---|---|---|
| randomization_method | Domain 1 | — |
| allocation_concealment | Domain 1 | — |
| baseline_balance | — | Domain 1（混杂偏倚）|
| participant_blinding | Domain 2 | — |
| outcome_assessor_blinding | Domain 4 | Domain 6 |
| missing_data_handling | Domain 3 | Domain 5 |
| protocol_registration | Domain 5 | Domain 7 |
| sensitivity_analyses | Domain 5 | Domain 7 |

### 7.2 RoB 字段不允许由提取 SubAgent 直接评分

提取 SubAgent 只提取**事实**（如"randomization 由计算机生成"），不直接给 RoB 评分（如不直接判断 Domain 1 = "Low risk"）。RoB 评分由 L8 阶段独立的 RoB SubAgent 完成。

---

## 8. 严格 vs 学习模式差异

| 维度 | 严格模式 | 学习模式 |
|---|---|---|
| 双人提取 | 双 SubAgent + 仲裁 | 单 SubAgent + 抽样 20% 复核 |
| 字段范围 | 六大类全字段（R+P+I+C+O+M）| R+P+I+O 关键 + M 的 study_design |
| 一致性指标 | κ + ICC 完整报告 | 抽样一致性汇总 |
| 提取置信度 | 每字段标注 | 仅疑难字段标注 |

---

## 9. PRISMA 流程图 + 数据展示准备

L7 完成后输出：
- `L7_extraction_final.csv`：仲裁后的最终提取数据
- `L7_extraction_consistency.md`：一致性指标报告
- `L7_study_characteristics_table.md`：纳入研究特征表（PRISMA 2020 Item 17 需要）

---

## 10. 双人提取的诚实披露（应用 C4 三段体例，复刻 L6 §6.1 范本）

主稿 Methods 节"Data Collection Process"必含以下完整披露原文（用户拷贝以下 markdown 代码块即可用，W5.4 R7）：

```markdown
**Data Collection.** Data extraction was performed in duplicate by two independent
LLM SubAgents (Extractor A and Extractor B), each receiving identical extraction
field definitions per SSOT-EXTRACTION-FIELDS but no access to the other agent's
output. Both agents were configured with the same large language model
(`[实际使用的模型名称与版本，按会话如实填写，例：Claude Fable 5]`) but operated as
independent SubAgent instances within a multi-agent orchestration framework with
strict prompt isolation.

After parallel extraction, inter-agent agreement was computed at the field level:
Cohen's κ for categorical fields (e.g., study_design, randomization_method) and ICC
for continuous fields (e.g., n, mean, SD). Fields with κ < 0.6 or ICC < 0.75 were
routed to a third LLM SubAgent (Extraction Arbitration Agent) that received both
agents' values plus the original full text and arbitrated based on §5 (Arbitration
Priorities). All extraction logs, agreement metrics, and arbitration records are
available in [Supplementary Material X].

This dual-agent LLM extraction differs from traditional human dual-extractor pairs
in three respects: (1) all agents share the same underlying language model, which
may introduce correlated errors not present in human extractor pairs (e.g., both
agents misreading the same notation systematically); (2) the agents operate within
a single orchestration session, requiring strict prompt isolation to maintain
independence; (3) Cohen's κ on extraction field-level agreement may underestimate
true reliability when both agents make the same systematic error, since the metric
assumes independence of errors. We mitigated (1) by computing field-level (not
study-level) κ and flagging κ < 0.6 fields for arbitration; (2) by ensuring
Extractor A and Extractor B prompts are independently composed (not derived from
a single template with substitution); (3) by reporting all arbitration logs as
Supplementary Material for reader-led audit. We acknowledge this LLM-mediated
dual extraction as a methodological deviation from human dual extraction in the
Discussion (Limitations section), and recommend that high-stakes systematic reviews
(e.g., for clinical guideline development) supplement this with human re-extraction
on a stratified sample.
```

### 10.1 不允许的披露方式

不允许：
- "Data extraction was performed in duplicate"（不说明是 LLM 实现）
- "Two independent reviewers extracted data"（伪装为人类）
- 跳过披露（违反 W0B6 + AMSTAR 2 项 6）

### 10.2 在 Discussion / Limitations 中的进一步讨论

主稿 Discussion 节"Limitations"必含至少一段讨论 LLM 双人提取的局限：
- 共享底层模型可能引入相关性误差
- 复杂数值/单位转换的边缘案例（如 IQR vs SD vs SE 的反算）可能存在系统偏差
- 推荐用户在条件允许时增加人工抽样核查（如 5-10% 全文复核）

---

## 上游数据通道：PDF → 结构化 markdown + 证据锚点 + 合规获取（S3 WP-B）

> 关 BK-3。本节是 L7 提取**之前**的上游：把纳入研究的 PDF 合规取回 → 转结构化
> markdown → 派生证据锚点（`_page`/`_quote`/`_snapshot`，INTERFACE_LOCKS 锁2 §2.3），
> 让数值核对卡（13c §1.3）"人不必翻 PDF"。本节只管"把数据 + 出处搬到人眼前"的通道，
> **不改 §11 字段映射、不碰 AI 生成端逻辑**。

### A. PDF 合规获取 SOP（paper-downloader-portable，强制合规模式）

发表型系统综述/元分析对全文获取有合规底线：**实验室一律加合规 flag，禁 Sci-Hub。**

```bash
# 推荐：OA + 机构 HTTP（订阅校园网内多数论文走这条），跳过 Playwright + Sci-Hub。
# 失败 DOI 自动写到 <out_dir>/manual_to_download.md（带可点击人工下载链接）。
python3 scripts/scihub_downloader.py <out_dir> --manual-fallback <doi1> [doi2] ...

# 更严：仅开放获取（任何非自由可得的进 manual_to_download.md）。
python3 scripts/scihub_downloader.py <out_dir> --oa-only <doi1> [doi2] ...

# 双保险显式禁 Sci-Hub（发表场景不可用）：
python3 scripts/scihub_downloader.py <out_dir> --manual-fallback --no-scihub <doi> ...
```

- **知网（CNKI）/ 付费墙手动下载 → 归档两步（写死）**：① 浏览器手动触发下载、等 PDF 落盘
  → ② `python3 scripts/scan_download_folder.py --hours 6 --keywords literature,cnki
  --finder-tags literature,cnki` 把它折进规范论文库。
- **诚实**：付费墙文献需人工/机构访问，**不是"全自动获取"**——失败 DOI 进
  `manual_to_download.md`，人工补齐后再归档。

### B. PDF → 结构化 markdown + content_list.json（document-to-markdown 接入）

锚点（`_page`/`_snapshot`）的命根子是 MinerU 的 `content_list.json`（每块带 `page_idx`
+ `bbox`；表块还带 `table_caption` / `table_body`(HTML) / 已裁好的表区域截图 `img_path`）。
干净 `.md` 里**一个页号都没有**——页/坐标信息只活在 `content_list.json`。

**STEP 0 — 解析 `$MINERU_SKILL_HOME`**（卫星 SKILL.md 的 bootstrap，每会话一次）：

```bash
for _r in ~/.claude/skills ~/.codex/skills ~/.agents/skills ~/.config/opencode/skills \
          ~/.cursor/skills ~/.config/goose/skills ./.claude/skills ./.codex/skills ./.agents/skills; do
  _sh="$_r/document-to-markdown/scripts/skill_home.py"
  [ -f "$_sh" ] && { eval "$(python3 "$_sh" --bash)"; break; }
done
# MinerU token 前置：~/.config/mineru/token 或 MINERU_API_KEY 环境变量。
```

**STEP 1 — 选定路由：用 sanctioned `convert.py`，再读它持久化的 content_list.json。**

```bash
# 跑卫星推荐的一条命令（产干净 .md；--work-dir 默认 <out-dir>/_work 且 persists for resume）
python3 "$MINERU_SKILL_HOME/scripts/convert.py" "<study.pdf>" --out-dir "<study_dir>"
# 锚点源就在它持久化的 _work 里（不绕过卫星）：
#   <study_dir>/_work/mineru/results/<part-stem>/content_list.json
#   <study_dir>/_work/mineru/results/<part-stem>/layout.json   （= middle.json，含 page_size）
#   <study_dir>/_work/mineru/results/<part-stem>/images/        （MinerU 已裁的表/图截图）
```

> **路由实证依据（源码核验 2026-06-20，记录于 derive_anchors.py docstring）**：`convert.py`
> 跑完后 `content_list.json` **存活**于 `_work/.../results/<stem>/`——`merge_md.py` 只 READ
> `full.md`+`images/`、从不删 content_list.json；`convert.py` 唯一清理是删 deliverable 目录
> 的 `<name>.md.*.bak`、**不碰 `_work/`**；`run_mineru.py` 的 `z.extractall()` 把整个 ZIP
> 解到 results/<stem>/ 且无人删。故首选这条**不绕过卫星、不 silent bypass**的"有文档诚实通道"。
> **退路**（仅当 `_work` 被自定义清理 / 想跳过 clean·prune·level 步骤时）：直接跑子脚本
> `run_mineru.py --files "<study.pdf>" --work-dir "<work>" --model vlm` 当 OCR 层，content_list
> 落 `<work>/results/<stem>/`，字段相同。无论哪条，content_list.json 即锚点源。
> 注：卫星 SKILL.md 一般禁止手跑子脚本（避免破坏 convert.py 的原子依赖链）；此处仅在首选路由
> 不可用时用 run_mineru.py 作 OCR 层，理由=锚点命根子，且不改写 `~/.claude/skills/`。

### C. 锚点派生规则（derive_anchors.py，离线可测脚本）

落点：`skills/systematic-review/scripts/derive_anchors.py`（读 content_list.json →
产 per-table/per-page 锚点 JSON；表号正则/页偏移/坐标系陷阱都封进脚本，比散文规范更不易漂）。

```bash
python3 skills/systematic-review/scripts/derive_anchors.py \
  --content-list "<study_dir>/_work/mineru/results/<stem>/content_list.json" \
  --study-id S001 \
  --layout "<study_dir>/_work/mineru/results/<stem>/layout.json" \
  --snap-dir snap --part-offset 0 --out anchors.json
```

派生逻辑（每块 → 锚点）：

| 块类型 | `_page` | `_quote` | `_snapshot` |
|---|---|---|---|
| **table** | `page_idx+1+part偏移` → 页号；`table_caption` 正则 `Tab(?:le)?\.?\s*([0-9IVX]+)` 抽表号 → 拼 **"p.N Table M"** | `table_caption` + `table_body`(HTML→文本) | `img_path`（**MinerU 已裁好的表截图，白送**）复制为 `snap/<study_id>_<loc>.png` |
| text / equation | 只给 **"p.N"**（正文无表号） | 命中数值的块文本 | None（MinerU 不裁正文，降级；见下） |

**表级锚点 MinerU 直供；per-statistic 行级锚点由 AI 在 `table_body` HTML 里定位**——这正好
喂数值核对卡：每个核对字段的 `_snapshot` = 该表 MinerU 裁切图、`_page` = "p.N Table M"、
`_quote` = 原文 HTML 片段，把"人翻 PDF 找数字"变成"AI 把数字 + 表截图 + 原文搬到人眼前"。

> **块→列绑定交接 S6（锁2 §2.3）**：derive_anchors 产**表块级**锚点（每块一条 `{_page,
> _quote, _snapshot}`），不是 schema 的 `<col>_page`/`<col>_quote`/`<col>_snapshot`。把表块锚点
> 按列展开成 `<col>_*`（**同一张表的各数值列共享该表块锚点**）是 **S6 提取端**读 anchors.json
> 后的活，本上游通道到表块为止。

### D. 诚实降级清单（**不许把降级写成"已解决"**）

- **per-statistic 行级页锚拿不到** → MinerU 把表当整块（一个 `table_body` HTML），不给
  单元格坐标。只承诺 per-table（表号+页号）+ 表截图；行内定位靠 AI 读 HTML。per-table
  已满足锁2 §2.3 "p.6 Table 2" 粒度 + 人审"一键定位"。
- **正文（无表）的数值** → MinerU 不为正文句单独裁图 → snapshot 降级为按 bbox 自裁
  （次选）或整页截图（兜底）；derive_anchors 默认不自裁、标 None + 降级说明。
- **印刷页码 ≠ PDF 物理页** → `_page` 默认给 **PDF 物理页号**；印刷页码=可选增强（需解析页眉）。
- **PDF >200 页被切** → `page_idx` 每 part 从 0 重起 → 用 `--part-offset` 补回（或强制单文件
  ≤200 页通道回避）。
- **坐标系**：本 build 的 bbox 是 **PDF point 坐标**（非官方文档说的 0-1000）→ 自裁图必须从
  `layout.json` 读该页 `page_size` 缩放，**禁写死 ÷1000**。
- **付费墙 / 知网** → 需人工/机构访问，失败 DOI 进 `manual_to_download.md`，**非全自动获取**。

---

## 11. SR L7 → MA L9.1 字段映射表（对接 L9.1 §8.2 **输入契约**，INTERFACE_LOCKS 锁2 §2.2）

如果 L9 切换 meta-analysis Skill（应用 SKILL.md §4.2.8 决策表），SR L7 提取数据需对接 MA **L9.1 §8.2 输入契约**（study-level 原始统计量，INTERFACE_LOCKS 锁2 §2.2 的 A–J 字段块）。

> **★ 三层职责钉死（INTERFACE_LOCKS 锁2 §2.0）——本表右列 = 输入层，不是计算层、不是输出层：**
> **L9.1 负责把本契约的原始统计量经 `escalc()` 算成 `ES_observed/SE`（及 R-ready `L9.1_effect_sizes.csv` 的 `yi/vi/sei`、`ES_corrected/SE_corrected`）；L7 只提供原始量，不提供也无法提供这些计算后产物。**
> 故本表右列**严禁出现** L9.1 §8.3 输出列（`ES_observed / SE / ES_corrected / SE_corrected / formula_used / unit_of_analysis_adjustment / zero_events_handling`）与 R-ready csv 的 `yi / vi / sei`——它们是 L9.1 算出来的，不是 L7 提取的。把它们写进右列 = BK-2 错层回归。
> 三层关系：**§8.2 输入（原始量，本表右列）→ `escalc()` 计算 → §8.3 输出（`ES_observed/SE/...`）+ R-ready `yi/vi/sei`**，三者层级不同。

**映射规则**（左列 = SR L7 六大类 R/P/I/C/O/M/X 字段；右列 = 锁2 §2.2 输入契约列 + SSOT ID；行粒度 = 一行一 effect unit = study_id × outcome × timepoint × comparison，锁2 §2.1）：

| SR L7 六大类字段 | MA L9.1 §8.2 输入契约列（锁2 §2.2，含 SSOT ID） | 备注 |
|---|---|---|
| R.study_id | `study_id`（R1） | 直接映射；综述者分配 |
| （L7 派生）每行唯一标识 | `effect_unit_id`（新增） | study × outcome × time × comp，下游 `effect_id` 之源（**非** L9.1 计算产物）|
| R.first_author | `first_author`（R2） | 标签用（不再拼接进 study_id）|
| R.year | `year`（R3） | 4 位整数 |
| O.outcome_name | `outcome_domain`（O1） | 直接映射（**右列名是 `outcome_domain`，不是裸 `outcome`**）|
| O.measurement_tool | `measurement_tool`（O2） | 量表名；心理学信度概化前置 |
| O.time_point | `timing_of_measurement`（O5） | 多时点时必填（区分行）|
| （L7 据 O 类判定）数据类型 | `data_type`（enum） | `continuous`/`dichotomous`/`correlation`/`count`/`time_to_event`，决定下面哪块必填 + L9.1 选 escalc measure |
| O.statistical_results.n / mean / SD（干预组，连续型）| `n_intervention`（O14）/ `mean_intervention`（O15）/ `sd_intervention`（O16）| ⚠ `sd_*` 是 SD **不是 SE**；连续型 6 列缺一不可 |
| O.statistical_results.n / mean / SD（对照组，连续型）| `n_comparator`（O17）/ `mean_comparator`（O18）/ `sd_comparator`（O19）| 同上 |
| O.statistical_results.events / total（二分型）| `events_intervention`（O20）/ `n_intervention`（O14）/ `events_comparator`（O21）/ `n_comparator`（O17）| 四元组缺一不可（§11.1）；`n_*`=分母（非事件数=n−events）|
| O.statistical_results.r + N（相关型）| `r_value`（O26）/ `n_total`（P2 n_analyzed）| 心理学 Pilot 主用；相关型无组别拆分 |
| O.statistical_results 已报 ES + CI/SE | `effect_size_reported`（O25）/ `effect_size_value`（O26）/ `effect_size_ci_low`（O27）/ `effect_size_ci_high`（O28）/ `ci_level`（新增）/ `se_reported`（E3_se）/ `t_or_F_value`（O22）/ `df`（O23）/ `p_value`（O24）| 供 L9.1 反算 SE 或直接用已算好 ES；⚠ `ci_level` 易漏（§11.1 陷阱），不填默认 95% 会致 90%/99% CI 反算系统性错 |
| O（结局方向） | `direction_higher_is_better`（O7） | `yes`/`no`/`unclear`；L9.1 据此统一 SMD/r 方向（必要时 ×−1），错则合并符号整体反 |
| M.study_design | `study_design`（M1） | RCT/quasi/cohort/case-control/cross-sectional/single-subject/…；决定 RoB 工具 + 设计同质性检验 |
| M（分析单元）| `unit_of_analysis`（M9）/ `cluster_icc`（新增）/ `cluster_avg_size`（新增）| `individual`/`cluster`/`body_part`；cluster 设计时 ICC + 平均簇大小供 L9.1 做 DE 校正（**DE 校正本身在 L9.1，L7 只提供 ICC/m̄ 原始量**）|
| **新增（心理学强制）** reliability（X 量表）| `reliability_xx`（HS1_rxx） | 自变量/构念 X 信度（不允许 NR；缺则进文献级抽样校正）|
| **新增（心理学强制）** reliability（Y 量表）| `reliability_yy`（HS2_ryy） | 因变量/构念 Y 信度 |
| **新增（心理学强制）** 信度系数类型 | `reliability_type`（RG1） | `alpha`/`omega`/`icc`/`test_retest`/`split_half` |
| **新增（心理学强制）** 范围限制类型 | `range_restriction_type`（HS3） | `case_II_direct`/`case_IV_indirect`/`case_V`/`none`（**右列名是 `range_restriction_type`+`range_restriction_ratio`，不是 §8.3 输出的 `range_restriction_case`**）|
| **新增（心理学强制）** 范围限制比 | `range_restriction_ratio`（HS4） | U = SD_total / SD_restricted |
| X.coder_id | `coder_id`（X1） | 双人提取来源记录 |
| X.coding_date | `extraction_date`（X3） | |
| X.certainty_level | `extraction_certainty`（新增，对接 L7 certainty） | `high`/`medium`/`low`；进 SP4 低置信清单触发器 T1 |
| X（歧义点 / 自由记录）| `difficulty_flags`（X7）/ `notes`（X8） | 供仲裁 / 自由记录 |

**证据锚点伴随元字段（一等字段，锁2 §2.3，非事后附注）**：每个"数据承载列"必须携带 3 个伴随元字段 `<列名>_page` / `<列名>_quote` / `<列名>_snapshot`（如 `mean_intervention_page` / `mean_intervention_quote` / `mean_intervention_snapshot`）。`_page`/`_quote` 全部数据列必备；`_snapshot` 对"数值核对卡字段"（`n_intervention, mean_intervention, sd_intervention, n_comparator, mean_comparator, sd_comparator, events_intervention, events_comparator, r_value, n_total, effect_size_value, t_or_F_value, p_value, direction_higher_is_better, reliability_xx, reliability_yy, range_restriction_type`）必备。锚点的上游来源（PDF→content_list.json→derive_anchors）见本文"上游数据通道（S3 WP-B）"段；表块锚点→`<col>_*` 的逐列绑定由 S6 提取端落地。

### 11.1 关键约束（避免 SR ↔ MA 字段错位）

- **★ 输入层 ≠ 输出层**：本映射右列只放 L9.1 §8.2 **输入**契约（原始统计量）。L9.1 §8.3 的 `ES_observed/SE/ES_corrected/SE_corrected/formula_used/unit_of_analysis_adjustment/zero_events_handling` 与 R-ready csv 的 `yi/vi/sei` 是 L9.1 **`escalc()` 计算后**产物，**绝不出现在本表右列**（出现即 BK-2 错层回归）。
- **心理学场景**：`reliability_xx` / `reliability_yy` / `reliability_type` / `range_restriction_type` / `range_restriction_ratio` **必须显式提取**（不允许 NR；如原文未报告，进入 Hunter-Schmidt 文献级抽样校正流程）。信度列名统一为**双字母** `reliability_xx`/`reliability_yy`（对齐 §8.3 输出 + R 脚本，锁2 §2.2 注）。
- **SE 反算属 L9.1 不属 L7**：L7 提取 `t_or_F_value` / `df` / `p_value` / `effect_size_ci_low/high` / `ci_level` / `se_reported` 这些**原始量**；由 **L9.1** 按 SSOT-EFFECT-SIZE-DECISION §3 公式反算 SE 并显式标注公式来源。⚠ `ci_level` 必填（默认 95）——L9.1 反算时 90%CI 用 3.29、99%CI 用 5.15，漏此字段=SE 反算系统性错。
- **二分变量**：`events_intervention` / `n_intervention` / `events_comparator` / `n_comparator` 四元组必须完整（缺一不可）；`n_*` 是分母（总数），非事件数。
- **MA L9.1 实际使用**：SR L7 提取完成后输出 `L7_to_MA_field_mapping.md` 落盘 → MA L9.1 effect-size-extraction-agent 读取本契约的原始量，经 `escalc()` 算成 `L9.1_effect_sizes.csv`（含 `yi/vi/sei`/`ES_observed`/`SE`）。

详见 meta-analysis Skill `references/L9.1-effect-size-extraction.md` §8.2 输入契约 + INTERFACE_LOCKS 锁2 §2.2。

---

## 11A. 监督模式 AI 生成端（SP3 校准 + SP4 低置信/数值核对 — 第三模式专属）

> 编号 `11A`（紧接 §11 字段映射、位于 §12 自检前），以保持 §11(S4)/§12 既有编号不变、不与之碰撞。

> **本节只在监督模式（第三模式）下生效**。严格 / 学习模式走 §12 自检即可，不产校准报告 / 低置信清单 / 数值核对卡。
> **段落隔离**：本节是 S6B 独占的"AI 生成端 + 金标准/截图锚点"段，**不改**任何既有内容 —— §6 AI 失败防御、§10 双人提取披露原文、§11 SR L7→MA L9.1 字段映射表（S4 owned）、"上游数据通道：PDF→结构化 markdown（S3 WP-B）"段（S3 owned）**均字节不动**。本节只新增"放量前怎么校准、放量后怎么挑该审的"的生成逻辑，建在 §11 字段契约 + 上游通道锚点之上。
> 监督模式脊柱、SP3/SP4 在 7 门中的位置、preflight 命令、平衡与队列上限 → 见 `review-methodology-foundations/references/SUPERVISED-MODE-GATES.md`（不重抄）。
> SP3 校准协议、SP4 四触发器 / 数值核对卡运行时生成规则、κ/ICC→绿黄红档→preflight 阻断映射链、伴生 markdown 内容来源 → 见 `review-methodology-foundations/references/EXTRACTION-CALIBRATION-PROTOCOL.md`（**本节引用它，不重抄阈值/流程**；所有 κ/ICC→档阈值取自 `meta-analysis/scripts/compute_kappa_icc.R` 的 `verdict_*` 函数）。
> 审核卡叙事 voice → 见 `meta-analysis/scripts/CARD_NARRATIVE_VOICE.md`（不重抄）。

监督模式要 AI 干提取这件粗活时**就把人审需要的料备齐**，否则放量后真跑的卡会再次 AI 味、人核数字要翻 PDF。生成端要落地六件事：

### 11A.1 金标准校准（SP3，放量前一次性，接 `compute_kappa_icc.R`）

回答教授"AI 哪些字段能信、准确率多少"，并据此定绿/黄/红档：人手编 10-20 篇金标准 → AI 用正式流程同 prompt 双提取 → 跑引擎算**字段级**一致率（分类字段 κ、连续字段 ICC(2,1)）→ 引擎据阈值判每字段绿/黄/红档 + 总判 `overall_verdict`。

```bash
Rscript meta-analysis/scripts/compute_kappa_icc.R --mode extraction \
    --coder1 calibration/gold_human.csv --coder2 calibration/ai_extraction.csv \
    --out decisions/07a_calibration.json --profile strict
```

产物 = SP3 gate `decisions/07a_calibration_report.md`（"字段级一致率分档表"就是给教授的"准确率多少"答案：逐字段列 AI 与人金标准对得多齐 + 自动判免审/抽审/全审）。**完整 Step 0-4 流程 + 07a 内容来源算法 + 档位含义见 EXTRACTION-CALIBRATION-PROTOCOL §3**（本节不重抄）。

- **绿档·免审**（关键数值字段例外，见 §11A.2）/ **黄档·抽审**（certainty=low 命中才进 SP4）/ **红档·100% 人审 + 改 prompt 重校**。
- **κ/ICC 是阻断门触发器，不是只报数**：`overall_verdict==block`（关键数值字段不达标/退化）或关键数值精确匹配率<100% → SP3 preflight 硬检查 exit≠0，拦 L7 放量。映射链闭合证据见 EXTRACTION-CALIBRATION-PROTOCOL §2 + §8。

### 11A.2 截图抓取 + 原文锚点（北极星#3，锁2 §2.3）

进 L9.1 计算的**数值字段**（§11 表里 `_snapshot` 强制覆盖的那 17 个：n/mean/SD/事件四元组/r/ES/t-F-p/方向/信度/范围限制）**强制抓原文截图区域**存 `snap/<study_id>_<loc>.png`，并带原文锚点 `_page`（"p.N Table M"）/ `_quote`（含数值上下文的原文片段）。截图源 = 上游通道 derive_anchors 产的表块锚点（MinerU 白送的表裁切图），**按列展开**绑到 `<col>_snapshot`/`<col>_page`/`<col>_quote`（同一张表的各数值列共享该表块锚点——这正是 §11 表注 + 上游通道段所说"块→列绑定由 S6 提取端落地"的活）。人核数字时一眼对账，不翻 PDF。

### 11A.3 ⚠ 预警（4 条，AI 提取时自检命中即在该单元打 ⚠ 引导人眼）

- (a) 原文表头 **SE/SD/CI 与录入字段名不符**（如原文写 SE、录进 `sd_intervention`——这是最致命的，会让整条效应量算错）；
- (b) **方向与同批多数研究相反**；
- (c) **n 在文中多处不一致**；
- (d) **数值异常区间**（如 SD>mean 的可疑比）。

### 11A.4 置信度分层

每行自标 `extraction_certainty`（high/medium/low，对接 §11 表 X.certainty_level 字段）。含 §6.2 防御触发（n<30 稀疏、CI 跨零）→ 标 low。low → 命中 SP4 触发器 T1 进低置信清单。

### 11A.5 产 SP4 两件队列 → SP4 签核门

- **`L7_human_review_queue.csv`**（低置信清单，放量后每批）：只汇四触发器命中项 —— T1 低置信 / T2 关键数值（无条件进，即便 certainty=high → 走数值核对卡）/ T3 双提取分歧 / T4 校准红档字段。绿档不进（免审留痕）。每条带 `page_anchor`+`source_quote`+`source_snapshot`（一等字段，强制）+ `risk_note`（一句话为什么审）。排序：命中多触发器 + 关键数值在最前。**列 schema + 触发器判据见 EXTRACTION-CALIBRATION-PROTOCOL §4**。
- **`L7_numeric_verify_<study_id>.md`**（数值核对卡，**每篇必出**）：进 L9.1 计算的数值 100% 核对，每行 `字段 | AI 值 | 原文锚点 | 原文截图缩略图 | 原文片段 | ✓/✗` + §11A.3 的 ⚠。**每行必须有 ✓/✗ 才算这篇签核完成**，否则该篇不进 L9.1（SP4 硬检查）。生成规则见 EXTRACTION-CALIBRATION-PROTOCOL §5。
- 签核载体 = 伴生 markdown `decisions/07b_extraction_signoff.md`（持 `user_signoff: signoff_point: SP4` + 数值核对完成度摘要 + 低置信清单触发器命中数 + 指向两件队列；锁5 澄清补充）。
- **真门**：派 L9.1 前主 Agent 跑 `signoff_preflight.py --gate SP4`——硬检查读"每篇数值核对卡每行有 ✓/✗"（缺则该篇不放行），软门读 07b 的 `user_signoff.status`。同样：派 L7 放量前先过 SP3 preflight。命令见 SUPERVISED-MODE-GATES §2。

### 11A.6 生成 SP3/SP4 审核卡的 layer-③ 叙事（按 CARD_NARRATIVE_VOICE，喂 S6 渲染器）

SP3（校准报告卡）+ SP4（低置信清单 / 数值核对卡）的 layer-③ 叙事 payload 由生成端**现生成**，喂 `buildCard('SP3'|'SP4', dataSource, dict, narrative)` → `assemble()`。schema = S6 handoff §5.2，全部按 CARD_NARRATIVE_VOICE 写：零黑话（ICC→"两次提取对得多齐"、verdict→红黄绿灯含义、字段名→人话），每判断答"请你定什么 / 为何归你 / 接受打回各怎样"。

**运行时叙事一致性（硬约束，防 RT-1）**：叙事里的每个数字（字段级 κ/ICC、一致率、绿黄红档、AI 值、灯的结论）**逐一来自 R/脚本 JSON**，不另造、不软化。数值核对卡尤其要硬：关键数字错（如 SE 当 SD 抄）→ 明确"这篇先卡住、不进计算"，并用一句大白话讲清"为什么错一个就全错"，**绝不**软化成"留意一下"（CARD_NARRATIVE_VOICE §6 范例 E 是锚）。渲染器不交叉核对叙事与数字，一致性靠生成端保证。

---

## 12. 自检（L7 落盘前）

主 Agent 进入 L8 前自检：

- [ ] 双人提取已实施（双 SubAgent + 仲裁），独立性已保持
- [ ] 一致性指标已计算（分类 κ + 连续 ICC）
- [ ] κ ≥ 0.70（严格）或 ≥ 0.50（学习），ICC ≥ 0.75（严格）或 ≥ 0.50（学习）
- [ ] 不一致项已仲裁，最终数据落盘 `L7_extraction_final.csv`
- [ ] 提取置信度已记录
- [ ] 主稿 Methods 节"Data Collection Process"已写完整披露段（§10）
- [ ] M 类字段已为 L8 RoB 评估准备完整
- [ ] AI 失败防御（效应夸大 / 置信幻觉）已实施
- [ ] 元数据原样传递（PRES-005）已遵守
- [ ] 如计划切换 meta-analysis：SR L7 → MA L9.1 字段映射表已生成（§11）+ reliability/range_restriction 字段已显式提取（心理学场景）
- [ ] **（监督模式）** §11A 生成端已执行：SP3 金标准校准接 `compute_kappa_icc.R`（放量前）+ 关键数值字段截图锚点 + ⚠ 预警 4 条 + 置信度分层 + `L7_human_review_queue.csv` + 每篇 `L7_numeric_verify_*.md`（每行 ✓/✗）+ SP3/SP4 卡叙事按 voice 生成；派 L7 放量前过 SP3 preflight、派 L9.1 前过 SP4 preflight
