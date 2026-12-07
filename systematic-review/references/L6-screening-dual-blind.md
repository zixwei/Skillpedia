---
ref_id: L6-screening-dual-blind
phase: L6 双盲筛选
upstream_section: SKILL.md §4.2.5 L6 双盲筛选（关键 LLM 防御 — 10/10 范本所在）
downstream_returns: 主 Agent 派发 screening-agent ×2 双盲 + arbitration-agent → L7 双人提取
loaded_when: 当主 Agent 派发双盲筛选 SubAgent 前（含 Cohen's κ 计算 + 仲裁）；当主 Agent 需要嵌入 L6 §6.1 双盲披露原文（W5-4 唯一 10/10 范本）到主稿 Methods 节时；当 κ < 0.40 触发重做筛选决策时
upstream_dependencies:
  - decisions/05_search_execution.md（L5 输出 final_records.csv + 总数）
  - decisions/02_research_question.md（PICO 三层 + 纳入排除标准）
  - decisions/03_mode_decision.md（严格双盲 vs 学习模式单 SubAgent + 抽样 20%）
  - review-methodology-foundations/references/SSOT-AI-FAILURE-DEFENSES.md §1.5（双盲交叉对账作为引用幻觉防御）
focus: SR L6 双盲筛选的 LLM 实现方案 + Cohen's κ 计算（含 W5_FIX_PLAN E.P1.3 阈值化决策：κ ≥ 0.6 / 0.4-0.6 / < 0.4）+ 仲裁 SubAgent 设计 + **强制披露原文（W5-4 唯一 10/10 范本，§6.1 完整保留，禁止修改）**。学习模式降级见 references/L3-mode-disclosures.md §2。
---

# L6: 双盲筛选（Cohen's κ + LLM 实现披露）

## 我是哪一步

L6 双盲筛选（在 L5 检索完成之后）。本阶段是 W5-4 评审中**唯一 10/10 范本**所在 — §6.1 LLM 双盲披露原文必须完整保留，作为其他 Skill 复刻基础。

## 读完回到哪

主 Agent 派发 screening-agent ×2（双盲并行）+ arbitration-agent（仲裁串行），完成后回到 SKILL.md §4.2.6 L7 双人提取（references/L7-extraction-dual.md）。

> **监督模式**（第三模式，目标质量=AI 初编 + 人在关键点签核到发表级）下，双盲筛选 SubAgent 的输出还要为 SP2 签核门**带好审核所需的料**（原文锚点、置信度分层、人话叙事），并产出 `L6_human_review_queue.csv` 队列。详见本文 §11"监督模式 AI 生成端"。

参见 review-methodology-foundations/SSOT-AI-FAILURE-DEFENSES.md §1.5（双盲交叉对账作为引用幻觉防御机制）+ AMSTAR 2 项 5（study selection in duplicate）。

本文件聚焦 LLM 实现的双盲方案 + Cohen's κ 计算 + 强制披露要求。

---

## 1. 双盲筛选的目的

systematic-review 强制双盲筛选（AMSTAR 2 项 5 Critical Domain 之一相关）：
- 减少单一 SubAgent / 单一研究者的判断偏倚
- 暴露纳入排除标准的歧义点
- 提供决策一致性的量化证据（Cohen's κ）

LLM 实现双盲与人类双盲的区别：
- 人类双盲：2 名独立研究者，各自不知对方决策
- LLM 双盲：2 个独立 SubAgent，prompt 不共享上下文，独立决策

systematic-review 在 LLM 流程中的双盲必须**显式披露**为 LLM 实现，不允许伪装为人类双盲。

---

## 2. 双盲筛选的两阶段流程

### 2.1 第一阶段：Title + Abstract 筛选

输入：L5 去重后的全部记录（含 title + abstract + 元数据）
输出：通过初筛的记录（用于第二阶段全文筛选）

### 2.2 第二阶段：Full-text 筛选

输入：第一阶段通过的记录（全文 PDF / HTML）
输出：最终纳入研究

每阶段都要双盲。

---

## 3. SubAgent 编排（双盲核心）

### 3.1 第一阶段双盲（Title + Abstract）

```
派 2 个独立筛选 SubAgent（同消息内并行）：
  - screening_agent_A: 不可见 agent_B 的 prompt 与产出
  - screening_agent_B: 不可见 agent_A 的 prompt 与产出
两者各自筛选 L5 去重后的全部记录
↓
主 Agent 收到两份决策 CSV（include/exclude/unclear + 排除理由）
↓
主 Agent 计算 Cohen's κ
↓
不一致项进入第三个 arbitration_agent（仲裁）
↓
arbitration_agent 输出最终决策 + 理由
```

### 3.2 第二阶段双盲（Full-text）

```
基于第一阶段通过的记录，派 2 个独立全文筛选 SubAgent
（编排同 §3.1，但输入是全文 PDF/HTML）
```

### 3.3 SubAgent 独立性约束

- 两个筛选 SubAgent 的 prompt 必须独立编写，不允许互相引用
- 两个 SubAgent 的产出文件路径必须不同（避免互相覆盖）
- 主 Agent 在派发时必须显式告知"对方 SubAgent 的存在与产出对你不可见"

### 3.4 仲裁 SubAgent 设计

仲裁 SubAgent 的任务：
- 接收两个筛选 SubAgent 不一致的记录列表
- 加载完整的纳入排除标准
- 对每条不一致记录给出最终决策 + 理由
- 不一致的根因（标准歧义 / agent 误判 / 元数据缺失）必须分类记录

仲裁 SubAgent 的 prompt 必读：
- L1-question-construction.md（含 PICO 三层与纳入排除标准）
- 本文件 §4 仲裁原则
- review-methodology-foundations/SSOT-AI-FAILURE-DEFENSES.md

---

## 4. 仲裁原则

### 4.1 仲裁优先级

| # | 优先级 | 原则 |
|---|---|---|
| 1 | 严格 | 任何 PICO 字段不匹配（如 P 不符）→ 排除 |
| 2 | 严格 | 任何报告类型不符（如 review、editorial、protocol）→ 排除 |
| 3 | 中等 | 元数据不完整（如缺 abstract）→ 检索全文确认 |
| 4 | 中等 | 标题歧义（如"depression"是否为 MDD）→ 检索全文确认 |
| 5 | 宽容 | 双 agent 都倾向 include 但理由不同 → include |
| 6 | 宽容 | 双 agent 都倾向 exclude 但理由不同 → exclude |

### 4.2 当仲裁 SubAgent 也不确定时

如果仲裁 SubAgent 判定为"不确定"，主 Agent 必须：
- 派发**第四个独立 SubAgent**（仲裁的仲裁，避免单点失误）
- 或者升级到用户决策
- 不允许默认 include/exclude（会引入系统偏差）

---

## 5. Cohen's κ 计算

### 5.1 Cohen's κ 公式

$$
\kappa = \frac{P_o - P_e}{1 - P_e}
$$

其中：
- $P_o$ = 观察到的一致性比例
- $P_e$ = 期望的偶然一致性比例

二分类（include/exclude）的 $P_e$：
$$
P_e = \frac{n_{A1} \cdot n_{B1} + n_{A0} \cdot n_{B0}}{N^2}
$$

其中 $n_{A1}$ = agent A 判 include 数，$n_{B1}$ = agent B 判 include 数，类推。

### 5.2 Cohen's κ 解读（Landis & Koch 1977）

| κ 值 | 解读 |
|---|---|
| < 0.00 | 低于偶然 |
| 0.00 - 0.20 | 微弱一致 |
| 0.21 - 0.40 | 一般一致 |
| 0.41 - 0.60 | 中度一致 |
| 0.61 - 0.80 | 较强一致 |
| 0.81 - 1.00 | 几乎完全一致 |

systematic-review 严格模式期望 κ ≥ 0.60；学习模式期望 κ ≥ 0.40。

### 5.3 κ 报告强制（PRISMA 2020 Item 8）

主稿 Methods 节"Selection Process"必含：
- 双盲筛选的实现（双 SubAgent + 仲裁 + LLM 披露）
- Cohen's κ 值（第一阶段 + 第二阶段分别报告）
- 不一致率（不一致数 / 总数）
- 仲裁后的最终决策记录路径

### 5.4 κ 阈值化决策（W5_FIX_PLAN E.P1.3）

| κ 值 | 决策 |
|---|---|
| κ ≥ 0.60（严格模式期望）/ ≥ 0.40（学习模式期望） | 仲裁不一致项即可，进入 L7 |
| 0.40 ≤ κ < 0.60 | **仲裁 + 重审 prompt**（检查纳入排除标准歧义，可能存在边界案例需精细化） |
| κ < 0.40（学习模式 < 0.20） | **重做筛选**（检查 SubAgent prompt 隔离失败 / 纳入排除标准歧义重大；不允许直接仲裁后进入 L7） |

如果 κ < 0.40：
- 不能直接进入下一阶段
- 主 Agent 必须分析不一致根因（标准歧义 / agent 误判 / 元数据问题 / SubAgent prompt 隔离失败）
- 修订纳入排除标准 → 重新筛选
- 重新计算 κ
- 写入 `decisions/06_screening_dual.md` 修订历史节

---

## 6. LLM 实现的强制披露（关键）

### 6.1 披露原文模板

主稿 Methods 节"Selection Process"必含以下披露（systematic-review 强制 — 用户拷贝以下 markdown 代码块即可用，W5.4 R7）：

```markdown
**Selection Process.** Title and abstract screening was performed in duplicate by two independent
LLM SubAgents (Agent A and Agent B), each receiving identical eligibility criteria but no access
to the other agent's decisions. Both agents were configured with the same large language model
(`[实际使用的模型名称与版本，按会话如实填写，例：Claude Fable 5]`) but operated as independent SubAgent instances within a multi-agent
orchestration framework. After initial screening, Cohen's κ was calculated to assess inter-agent
agreement (κ_stage1 = X.XX, indicating [interpretation per Landis & Koch 1977]).

Records with disagreement were independently arbitrated by a third LLM SubAgent (Arbitration Agent)
that received both agents' decisions plus the original eligibility criteria. Full-text screening
was performed using the same dual-blind procedure (κ_stage2 = X.XX). All screening decisions and
arbitration logs are available in [Supplementary Material X].

This dual-blind LLM screening procedure differs from traditional human dual-blind screening in two
respects: (1) all agents share the same underlying language model, which may introduce correlated
errors not present in human reviewer pairs; (2) the agents operate within a single orchestration
session, requiring strict prompt isolation to maintain independence. We implemented prompt isolation
by [details]. We acknowledge this limitation in the Discussion (Limitations section).
```

### 6.2 不允许的披露方式

不允许：
- "Two independent reviewers performed screening"（伪装为人类）
- "Screening was performed in duplicate"（不说明是 LLM 实现）
- 跳过披露（违反 W0B6 OQ-4）

### 6.3 在 Discussion / Limitations 中的进一步讨论

主稿 Discussion 节"Limitations"必含至少一段讨论 LLM 双盲的局限：
- 共享底层模型可能引入相关性误差（vs 人类双盲的独立性更强）
- LLM 在某些边缘案例（如未明确标注的预印本、混合方法研究）的判断可能系统性偏移
- 推荐用户在条件允许时增加人工抽样核查（如 5-10% 抽样）

---

## 7. 排除理由记录（PRISMA 2020 Item 17）

### 7.1 排除理由分类

第二阶段全文筛选的排除必须分类记录：

| 类别 | 含义 |
|---|---|
| Wrong population | P 字段不符 |
| Wrong intervention | I 字段不符 |
| Wrong comparator | C 字段不符 |
| Wrong outcome | O 字段不符 |
| Wrong study design | 设计类型不符（如 case report vs RCT）|
| No usable data | 报告不充分（无法提取数据）|
| Conference abstract / Protocol only | 仅会议摘要或 protocol，无完整研究 |
| Duplicate publication | 同一研究的重复报告 |
| Language exclusion | 语言不符 |
| Other | 其他（必须详细说明）|

每条排除记录写入 `excluded_studies_with_reasons.csv`。

### 7.2 排除研究列表的强制披露（AMSTAR 2 项 7）

systematic-review 严格模式必含**全文排除研究的完整列表 + 理由**（Supplementary Material）。这是 AMSTAR 2 Critical Domain 3 的核心要求。

学习模式可简化为汇总（按理由类别统计数量），但必须保留可复现的逻辑。

---

## 8. 严格 vs 学习模式差异

| 维度 | 严格模式 | 学习模式 |
|---|---|---|
| 双盲筛选 | 完整双盲（双 SubAgent + 仲裁）| 单 SubAgent + 抽样 20% 人工核查 |
| Cohen's κ | 第一 + 第二阶段都报告 | 仅汇总报告（如有抽样）|
| 排除研究列表 | 全文排除完整列表 + 理由 | 按理由类别汇总数量 |
| LLM 披露 | 完整披露段（§6.1）| 简化披露（说明单 agent + 抽样核查）|

---

## 9. PRISMA 流程图字段（Screening 阶段）

L6 完成后必须为 PRISMA 流程图填写以下字段（详见 SSOT-PRISMA-FLOW-DIAGRAM）：

| 字段 | L6 输出 |
|---|---|
| Records screened | 第一阶段筛选总数（去重后）|
| Records excluded after title/abstract | 第一阶段排除数 |
| Reports sought for retrieval | 第一阶段通过数（进入全文获取）|
| Reports not retrieved | 全文获取失败数 |
| Reports assessed for eligibility | 第二阶段筛选数 |
| Reports excluded with reasons | 第二阶段排除数 + 各类理由数 |
| Studies included in review | 最终纳入数 |

---

## 10. 自检（L6 落盘前）

主 Agent 进入 L7 前自检：

- [ ] 双盲筛选已实施（双 SubAgent + 仲裁），独立性已保持
- [ ] Cohen's κ 已计算（第一 + 第二阶段）
- [ ] κ ≥ 0.60（严格）或 ≥ 0.40（学习），否则已重新筛选
- [ ] 排除研究列表已记录（含分类理由，严格模式完整）
- [ ] 主稿 Methods 节"Selection Process"已写完整披露段（§6.1）
- [ ] PRISMA 流程图 Screening 阶段字段已填
- [ ] 仲裁记录已落盘 (`screening_log.csv` + `arbitration_log.md`)
- [ ] LLM 双盲的局限已写入 Discussion / Limitations
- [ ] **（监督模式）** §11 SP2 生成端已执行：折叠/展开 + 锚点 + 置信度分层 + `L6_human_review_queue.csv` 产出 + SP2 卡叙事按 voice 生成

---

## 11. 监督模式 AI 生成端（SP2 筛选签核门 — 第三模式专属）

> **本节只在监督模式（第三模式）下生效**。严格 / 学习模式不产 SP2 审核卡 / 队列；它们走 §10 自检即可。
> **段落隔离**：本节是 S6B 独占的"AI 生成端逻辑"段，**不改** §1-§10 任何既有内容（双盲编排 / κ 计算 / 披露原文 / 仲裁原则均字节不动）。
> 监督模式的脊柱、SP2 在 7 门中的位置、preflight 命令、平衡与上限规则 → 见 `review-methodology-foundations/references/SUPERVISED-MODE-GATES.md`（不在此重抄）。
> SP2 筛选清单的运行时生成规则（κ 仪表盘 / S1-S4 触发器 / 抽样比例按 κ 档 / CSV schema / 伴生 markdown 内容来源）→ 见 `review-methodology-foundations/references/EXTRACTION-CALIBRATION-PROTOCOL.md §6 + §7`（不在此重抄）。
> 审核卡叙事的 voice → 见 `meta-analysis/scripts/CARD_NARRATIVE_VOICE.md`（不在此重抄）。

监督模式要 AI 干粗活（双盲筛 + 算 κ）时**就把人审需要的料一次备齐**，否则真跑的 SP2 卡会再次 AI 味、人审无锚点要翻 PDF。双盲筛选 SubAgent + 主 Agent 收完两份决策、算完 κ 之后，按下面五件事产出 SP2 签核门的输入。

### 11.1 双路一致折叠 / 分歧·uncertain 展开（北极星#4，不全审不随机抽）

- 两个 SubAgent **判得一样**的条目（都 include 或都 exclude）→ **折叠**，不逐条递给人（绿区，自动放行、留痕可追溯）。
- 只把这三类**展开**进人审队列（§6.2 触发器 S1/S2/S3）：① 两人判反（S1 双盲分歧）；② 任一 Agent 或仲裁标 uncertain/unclear（S2，不允许默认放过）；③ 两人都 exclude 的按 κ 档抽样核（S3，比例见 EXTRACTION-CALIBRATION-PROTOCOL §6.2）。
- 这样人只面对"真该他拍板的"，不被一致项淹没（平衡：放手一致项 / 设门分歧项）。

### 11.2 每条带原文锚点 + 命中纳排关键词高亮引导（北极星#3）

队列里每条 record **必须带** `abstract_snippet`（摘要原文片段，把"凭什么这么判"的依据搬到人眼前），并对**命中纳入/排除标准的关键词做高亮引导**（如 PICO 的 P/I/O 词、设计类型词），让人一眼看到"两个 AI 是盯着哪句话做的判断、分歧卡在哪个标准上"。人不必翻原文，依据就在条目里。

### 11.3 置信度分层

每条标注两个 Agent + 仲裁的判断置信（高/中/低）+ 分歧根因分类（标准歧义 / agent 误判 / 元数据缺失，§4 已分类）。低置信 + 标准歧义类排在队列前面（污染范围大的先审），人时间不够时砍尾不漏头。

### 11.4 产 `L6_human_review_queue.csv` → SP2 签核门

- 队列文件 = `L6_human_review_queue.csv`（**仅** 分歧 + uncertain + 排除抽样，绿区不进；列 schema 引 EXTRACTION-CALIBRATION-PROTOCOL §6.3 / 13c §2）。
- 签核载体 = 伴生 markdown `decisions/06a_screening_signoff.md`（CSV 装不下 YAML frontmatter，INTERFACE_LOCKS 锁5 澄清补充）：持 `user_signoff: signoff_point: SP2` + κ 仪表摘要（两人判得一样 X%、Y 条判反、程序判灯）+ 指向队列 CSV。
- **真门**：派 L7 提取前，主 Agent 跑 `signoff_preflight.py --gate SP2`——硬检查读筛选 κ JSON 的 `overall_verdict`（κ<0.40=block→直接拦，重做筛选），软门读 06a 的 `user_signoff.status`（非 signed→拦）。命令见 SUPERVISED-MODE-GATES §2。不是 prompt 提醒，是脚本 exit≠0 拦住 L7。

### 11.5 生成 SP2 审核卡的 layer-③ 叙事（按 CARD_NARRATIVE_VOICE，喂 S6 渲染器）

主 Agent（或其派的叙事生成 SubAgent）**现生成** SP2 卡的 layer-③ 叙事 payload，喂 S6 渲染器 `buildCard('SP2', kappaJson, dict, narrative)` → `assemble()` 出自包含 HTML 卡（人打开它做判断）。叙事 schema（S6 handoff §5.2）= `{cardTitle, summary, stations[{num,kicker,title,narr,tone,bodyKind}], judgments[{n,prompt,rationale,evidence,disposition,choiceHint}]}`，全部**按 `CARD_NARRATIVE_VOICE.md` 写**：每站答"这步看什么 / 发现了什么[数字→所以呢] / 你要留意什么"，每判断答"我请你定什么 / 为何机器定不了得你来 / 接受打回各会怎样"，零黑话（κ/po/混淆矩阵都翻人话）。

**运行时叙事一致性（硬约束，防 RT-1）**：叙事里的每个数字（κ 值、判反条数、一致率、灯的结论）**逐一来自 `compute_kappa_icc.R` 的 JSON**，不另造、不软化——程序判了黄灯就老实讲"能过但分歧得你仲裁"，判了 block（红灯）就讲"先别过、得重做筛选"，**绝不**因为想让读者好受而软化成"留意一下即可"。渲染器不交叉核对叙事与数字，一致性靠生成端保证。

---

## 12. 验证式自动预筛（validated automated prescreen）标准流程（G5 追认④·公理 8 好偏离追认）

**背景（实战好偏离，予以追认）**：召回优先检索（recall-oriented）常带 ~80% 无构念词噪音（实战 23,626 条命中里绝大多数与研究问题构念无关），全量双盲筛选（每条 2×SubAgent）成本不可行。实战新增了一步规范外的"自动预筛"（用构念关键词规则把 23,626 → 4,715），经**双重假阴验证**（对被筛除集抽样，实战 0/200 + 0/120 假阴）+ Methods 显式披露后成立。**本节把它追认为标准流程**——它是**双盲筛选之前的可选前置步**，**不替代**双盲（§3）与全文双人硬点（§2.2 / SKILL §4.2.5）。

**三件套义务（缺一则预筛不成立）**：

1. **种子保全（seed preservation）**：预筛规则必须先对**已知纳入种子集**（L4 known-item testing 的种子文献）100% 保全——任一种子被预筛除 = 规则过严，必须回调放宽。
2. **双重假阴抽验（dual false-negative audit）**：对**被预筛除的集合**做两轮独立随机抽样（各 ≥100–200 条），由独立 SubAgent 按纳排标准复判，**假阴率必须为 0**（发现任一真阳被误筛 → 放宽规则重筛）。抽验结果落盘 `L5_prescreen_fn_audit.md`（两轮 n、假阴数、判据）。
3. **披露模板（强制嵌 Methods）**：主稿 Methods "Study Selection" 必显式披露：*"Prior to dual-blind screening, an automated keyword-based prescreen reduced N_raw records to N_prescreen; seed studies were retained at 100%, and two independent false-negative audits of the excluded set (n1, n2) yielded 0 missed includes."* **不披露 = 预筛不合规**（隐藏一步筛选 = AMSTAR 2 透明度失分）。

**边界**：预筛只做"明显构念无关"的粗过滤，判据是**构念关键词在场性**，**不做纳排实质判定**（实质判定是双盲筛选的职责）；被预筛除的不是"排除研究"（无需逐条排除理由，PRISMA 流程图记作 records removed before screening / automation），而是"未进入筛选流的噪音"——但其规模、种子保全、双重假阴抽验必须如上披露。
