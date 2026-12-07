---
ref_id: quality-control
phase: 跨阶段（贯穿 L1-L12）
upstream_section: SKILL.md §14.3 跨阶段交叉对账（PRES-004 多角度验证保留）
downstream_returns: 主 Agent 在阶段交接处派发 cross_check_agent；最终阶段派发 final_quality_check_agent
loaded_when: 当主 Agent 派发任何 Review-Agent 前；当主要阶段（L4/L5/L6/L7/L10/L11/L12）交接时需要交叉对账；当终端核查阶段需要 4 类 LLM 失败防御全流程审查时
upstream_dependencies:
  - SKILL.md §14.3
  - review-methodology-foundations/references/SSOT-AI-FAILURE-DEFENSES.md（4 类失败防御）
  - 各阶段产出文件（cross-check 必读上下游产出）
focus: SR 质量控制机制 — 4 类 LLM 失败防御（引用幻觉 / 效应夸大 / 置信幻觉 / 采样偏倚）的全流程实施映射 + 9 个阶段间交叉对账（L2→L4 / L4→L5 / L5→L6 / L6→L7 / L7→L8 / L8→L10 / L9→L10 / L10→L11 / L11→L12）+ 多角度验证（检索后 3 维 + 写作后 4 维）+ 终端 final_quality_check_agent + 反例库。
---

# 质量控制（多角度验证 + 跨阶段交叉对账）

## 我是哪一步

跨阶段质量保证（贯穿 L1-L12）。本文件不属于任何单一阶段，而是 12 阶段共用的质量基础设施。

## 读完回到哪

主 Agent 在主要阶段交接处派发 cross_check_agent；终端阶段派发 final_quality_check_agent。每次回退都要记录原因 + 修订内容（避免循环修缮）。

本文件聚焦 systematic-review 的质量控制机制：4 类 LLM 失败防御的全流程实施 + 阶段间交叉对账 + 终端验证。

---

## 1. 4 类 LLM 失败防御的全流程映射

参见 review-methodology-foundations/SSOT-AI-FAILURE-DEFENSES.md。每个失败模式在 12 阶段的实施点：

| 失败 | L1-L3 | L4-L5 | L6 | L7 | L8 | L9 | L10 | L11 | L12 |
|---|---|---|---|---|---|---|---|---|---|
| 引用幻觉 | — | MCP 验证 + 元数据原样 | 双盲交叉对账 | — | — | 综合时不编造数据 | — | 全量 grep | 自评不美化 |
| 效应夸大 | — | — | — | 提取不形容词膨胀 | RoB 不"按需调整" | 综合不夸大 | GRADE 不"按需调整" | 主稿限定语强制 | — |
| 置信幻觉 | — | — | — | 字段置信度标 | RoB "No information"路径 | 数据稀疏限定语 | GRADE 置信度标 | 主稿限定语 | — |
| 采样偏倚放大 | — | 多数据库 + 灰色文献 | 排除研究记录 | — | RoB 异质性 | 异质性探究 | Indirectness 评估 | Discussion 限制 | 自评诚实 |

---

## 2. 阶段间交叉对账（防漏防错）

### 2.1 L2 → L4 对账

PICO 字段是否覆盖到检索 string？
- L2 输出：PICO 三层 + 同义词组
- L4 输出：每数据库 string
- 对账：每个 PICO 字段（P/I/C/O）是否都在 string 中体现？

派 reviewer SubAgent 做对账，输出 `cross_check_l2_l4.md`。

### 2.2 L4 → L5 对账

L4 设计的 string 是否在 L5 实际执行？
- L4 输出：检索策略
- L5 输出：实际命中数 + PRISMA-S Item 8（实际 string）
- 对账：实际 string 是否与 L4 设计一致？是否有 ad hoc 修改？

### 2.3 L5 → L6 对账

L5 去重后记录数 = L6 筛选输入数？
- L5 输出：final_records.csv
- L6 输入：screening_input
- 对账：record_id 集合是否一致？

### 2.4 L6 → L7 对账

L6 最终 included 数 = L7 提取输入数？
- L6 输出：screening_final_stage2 中 decision = include
- L7 输入：纳入研究列表
- 对账：study_id 集合是否一致？

### 2.5 L7 → L8 对账

L7 提取的 M 类字段是否充分支持 L8 RoB 评估？
- L7 输出：extraction_final.csv（M 类字段）
- L8 输入：M 类字段 + 全文
- 对账：每篇研究的 RoB 关键字段是否完整？缺失字段是否标 NR？

### 2.6 L8 → L10 对账

L8 RoB 评估是否对接到 L10 GRADE 的 Risk of Bias 降级？
- L8 输出：rob_summary_table.md
- L10 输入：RoB 概况
- 对账：每关键 outcome 的 GRADE Risk of Bias 降级是否对应 L8 RoB 综合？

### 2.7 L9 → L10 对账

L9 综合的异质性 + 综合方法是否对接 L10 GRADE 的 Inconsistency / Imprecision？
- L9 输出：synthesis_results.md（异质性 + 方法）
- L10 输入：综合结果
- 对账：GRADE Inconsistency 评估是否对应 L9 异质性指标？

### 2.8 L10 → L11 对账

L10 GRADE 评估是否在 L11 主稿 Results / Discussion 节充分体现？
- L10 输出：grade_assessment + summary_of_findings
- L11 输出：主稿
- 对账：每关键 outcome 的 GRADE 等级是否在主稿 Results 节呈现？SoF 表是否完整？

### 2.9 L11 → L12 对账

L11 主稿是否覆盖 L12 AMSTAR 2 全部 16 项？
- L11 输出：完整主稿
- L12 输入：主稿
- 对账：AMSTAR 2 16 项每项是否在主稿中能找到对应内容？

---

## 3. SubAgent 编排（阶段间交叉对账）

### 3.1 SubAgent 设计

派独立的 cross_check_agent（不参与 L1-L11 创建）：
- 在主要阶段交接处运行
- 输入：前后阶段的产出文件
- 输出：对账结果（PASS / WARN / FAIL）+ 修订建议

### 3.2 SubAgent 编排时机

```
L4 完成 → 派 cross_check (L2 → L4)
L5 完成 → 派 cross_check (L4 → L5 + L5 → L6 准备)
L6 完成 → 派 cross_check (L5 → L6 + L6 → L7 准备)
L7 完成 → 派 cross_check (L6 → L7 + L7 → L8 准备)
L10 完成 → 派 cross_check (L8 → L10 + L9 → L10)
L11 完成 → 派 cross_check (L10 → L11)
L12 完成 → 派 final_quality_check（综合所有对账结果）
```

### 3.3 SubAgent 输出契约

- `cross_check_<stage>.md`：对账结果 + 修订建议
- 不通过的对账 → 主 Agent 派 Fix-Agent 修订前置阶段产出 → 重做后续阶段

---

## 4. 多角度验证（systematic-review 改造方法保留）

W0B7 PRES-004（多角度验证机制）要求保留。systematic-review 的多角度验证：

### 4.1 检索后 3 维验证（L5 完成后）

- 维度 1：覆盖度（key seminal studies 是否被检索到？）
- 维度 2：精确度（命中记录中相关比例？）
- 维度 3：可复现性（PRISMA-S 16 项填写完整？）

### 4.2 写作后 4 维验证（L11 完成后）

- 维度 1：PRISMA 2020 27 条覆盖
- 维度 2：引用真实性（全量 MCP 验证）
- 维度 3：限定语强制（高异质 / 数据稀疏处的语气）
- 维度 4：双盲 / 双人提取的诚实披露

派独立的 validation_agent SubAgent 做这些验证。

---

## 5. 终端验证（L12 完成后的最终核查）

### 5.1 final_quality_check_agent

```
你是 systematic-review 的终端质量核查 SubAgent。

**任务**：对完整产出做最终质量核查。

**关键**：你是全新 SubAgent，对整个综述以"外部审计者"视角评估。

**强制必读**：
- systematic-review/SKILL.md
- systematic-review/references/quality-control.md
- review-methodology-foundations/references/SSOT-AI-FAILURE-DEFENSES.md
- 全部 L1-L12 产出
- 主稿 manuscript.md

**任务详情**：
1. PRISMA 2020 27 条最终核查
2. AMSTAR 2 16 项最终核查
3. 4 类 LLM 失败防御实施核查
4. 阶段间交叉对账结果汇总
5. 引用真实性最终核查（全量 MCP 验证）

**输出契约**：
- <工作目录>/工作产出/final_quality_check.md
- 含：通过项 / 警告项 / 失败项 + 修订建议
```

### 5.2 终端核查不通过时

- 失败项必须修订 → 派 Fix-Agent → 重核查
- 警告项 → 用户决策（可接受或修订）
- 通过项 → 准备交付

---

## 6. 用户最终确认

终端核查通过后，主 Agent 向用户报告：

| 报告内容 | 来源 |
|---|---|
| 综述类型 | L1 |
| 三层 PICO | L2 |
| 协议状态 | L3 |
| 检索数据库 + 命中数 | L4-L5 |
| 筛选一致性（κ）| L6 |
| 提取一致性（κ + ICC）| L7 |
| RoB 综合表 | L8 |
| 综合方法 + 主要结果 | L9 |
| 关键 outcome 的 GRADE 等级 | L10 |
| 字数 | L11 |
| AMSTAR 2 自评等级 | L12 |
| 终端核查结果 | final_quality_check |

由用户决定是否进入 Wave 4 部署或继续修缮。

---

## 7. 失败回退路径

| 失败类型 | 回退 |
|---|---|
| L5 检索覆盖度不足（漏 seminal studies）| 回 L4 修订 string → 重新 L5 |
| L6 κ < 阈值 | 回 L1+L2 修订纳入排除标准 → 重新 L6 |
| L7 一致性低 | 回 L6 + 修订字段定义 → 重新 L7 |
| L8 工具选择不当 | 重选工具 → 重新 L8 |
| L10 GRADE 多 outcome 都 Very Low | 评估 L4 检索质量 + L8 RoB；可能本研究问题证据基础确实薄弱 |
| L12 AMSTAR 2 Critically Low | 识别关键弱点（CD 1-7 哪个失败）→ 修缮对应阶段 |

每次回退都要记录原因 + 修订内容，避免循环修缮。

---

## 8. AI 失败防御的"反例库"

systematic-review SubAgent 必须避免的反例（来自 SSOT-AI-FAILURE-DEFENSES）：

### 8.1 引用幻觉反例

- ✗ "Smith et al. (2023) found that CBT reduced depression by 40%"（论文不存在或数字编造）
- ✓ "Smith et al. (2023) reported a SMD of -0.42 (95% CI: -0.61, -0.23) for depression symptoms"（基于 MCP 验证 + 原文数据）

### 8.2 效应夸大反例

- ✗ "Strong evidence supports CBT for adolescent depression (r = 0.3)"
- ✓ "Moderate evidence suggests CBT reduces depression symptoms (g = 0.42, 95% CI: 0.21-0.63), though effect size is modest"

### 8.3 置信幻觉反例

- ✗ "CBT is highly effective for school-based delivery (k = 3 studies)"
- ✓ "Limited evidence (k = 3 studies, all with Some Concerns RoB) preliminarily suggests CBT may be effective in school settings, though firm conclusions are not warranted"

### 8.4 采样偏倚放大反例

- ✗ 仅检索 PsycINFO + Google Scholar 就声称"comprehensive search"
- ✓ "Search strategy included MEDLINE / PsycINFO / EMBASE / CENTRAL + grey literature (ClinicalTrials.gov, OpenGrey) + citation tracking. Limitations: only English and Chinese sources included; non-WEIRD populations may be underrepresented"

---

## 9. 自检（终端验证完成前）

主 Agent 完成全部 12 阶段后自检：

- [ ] 所有阶段间交叉对账已 PASS
- [ ] 多角度验证（检索后 3 维 + 写作后 4 维）已 PASS
- [ ] 终端核查已 PASS
- [ ] 4 类 LLM 失败防御实施记录完整
- [ ] 反例库的反模式未出现在主稿
- [ ] AMSTAR 2 自评等级 ≥ Moderate（严格模式）
- [ ] 全部交付物清单（references/L12-amstar2-self-assessment.md §9）已落盘
- [ ] 已向用户报告并等待确认进入 Wave 4 部署
