---
ref_id: decision-provenance
phase: 跨阶段共用（不属于单一 12 阶段）
upstream_section: SKILL.md §3.3 跨阶段决策档案规则
downstream_returns: SKILL.md §4 工作流（决策档案如何在 12 阶段中流转）
loaded_when: 主 Agent 在工作流任何阶段需要写入或查询决策档案时
upstream_dependencies:
  - SKILL.md §3.3 主 Agent 角色（决策档案规则）
  - review-methodology-foundations/references/SSOT-LIFECYCLE-12-PHASES.md
focus: SR 跨阶段决策档案机制说明（机制层文档，非阶段文档）。每阶段产出结束时，主 Agent 写入对应决策档案；下游 SubAgent 必读对应决策档案。
---

# SR 跨阶段决策档案机制（Decision Provenance）

## 我是哪一步

本文件不属于任何 12 阶段的具体阶段。它是 **SR 全 12 阶段共用的决策传递基础设施**。每阶段 SubAgent 必读其对应的决策档案；主 Agent 在阶段完成后写入决策档案。

## 读完回到哪

- **主 Agent**：读完后回到 SKILL.md §4 派发当前阶段 SubAgent（含必读 `decisions/0N_*.md` 的指引）
- **SubAgent**：读完后按本任务执行，结束时如有新决策则建议主 Agent 写入对应决策档案

---

## 1. SR 完整 11 类决策档案

| 决策类别 | 文件名 | 阶段 | 内容 |
|---|---|---|---|
| 类型/路径 | `01_type_decision.md` | L1 | systematic-review 类型确认 + 4 项判定矩阵结果（4/4 / 3/4 / 2/4 / 1/4）+ 模式建议 |
| 研究问题 | `02_research_question.md` | L2 | 三层 PICO（Review/Synthesis/Included）+ FINER + 同义词组 |
| 模式 | `03_mode_decision.md` | L3 | 严格 vs 学习模式 + 4 项判定结果对应 + 简化点清单 |
| 检索策略 | `04_search_strategy.md` | L4 | 数据库列表 + 检索 string + PRESS 计划 + 灰色文献 |
| 检索执行 | `05_search_execution.md` | L5 | PRISMA-S 16 项 YAML + 命中数 + Bramer 6 步去重数 |
| 双盲筛选 | `06_screening_dual.md` | L6 | 双盲 κ + 仲裁记录 + 排除研究分类 + 最终纳入数 |
| 数据类型 | `07_data_types.md` | L7 | 双人提取字段 + ICC/κ + LLM 双人披露已嵌入 |
| RoB 工具 | `08_rob_tool_decision.md` | L8 | 按设计选 RoB 工具（**SCED/RoBiNT 而非 SCRIBE**）+ 工具选择披露已嵌入 |
| 综合方法 | `09_synthesis_decision.md` | L9 | 综合方法（含切换 MA 阈值决策表的实际选择路径）+ 异质性指标 |
| GRADE | `10_grade_decision.md` | L10 | GRADE 5 降 + 3 升评估 + SoF 表（如启用）|
| 报告标准 | `11_reporting_standard.md` | L11 | PRISMA 2020 27 项核查 + APA MARS 心理学叠加（如适用）|

---

## 2. 决策档案标准结构（YAML frontmatter + 正文）

每个决策档案使用统一结构：

```markdown
---
decision_id: <如 01_type_decision>
phase: <如 L1>
created: <ISO 日期>
last_updated: <ISO 日期>
authority: Decisional（绑定后续阶段执行）
upstream_dependencies:
  - <如 用户输入 / 阶段 0>
downstream_consumers:
  - L9_synthesis_subagent
  - L11_reporting_subagent / writing-agent
  - L12_self_assessment_subagent
---

# L<N> <决策名>

## 决策结论

- **关键字段 1**：<具体值>
- **关键字段 2**：<具体值>

## 决策依据

- <输入信号 1>
- <输入信号 2>

## 上下游依赖

- **上游**：<列出>
- **下游必读本档**：<L9 / L11 / L12 SubAgent>

## 决策校验

- [ ] 已读 SSOT-<X>
- [ ] 决策结论与本 Skill 适用范围一致
- [ ] 关键字段无空缺

## 修订历史（仅当 last_updated ≠ created 时）

- YYYY-MM-DD：<修订内容> + <理由>
```

---

## 3. SR 决策档案的"消费者-生产者"映射

| 消费者阶段 | 必读决策档案 | 用途 |
|---|---|---|
| L4 检索策略 | 01 类型 + 02 PICO + 03 模式 | 决定数据库 + 检索式（严格 ≥ 4 库；学习 ≥ 2 库） |
| L5 检索执行 | 04 检索策略 | PRISMA-S 16 项填写 |
| L6 筛选 | 02 PICO + 01 类型 + 03 模式 | 纳入排除标准 + 双盲是否降级 |
| L7 提取 | 02 PICO + 01 类型 + 03 模式 | 提取字段范围 + 双人是否降级 |
| L8 RoB | 07 数据类型（含 study_design 字段） | RoB 工具选择（SCED/RoBiNT 而非 SCRIBE） |
| L9 综合 | **01 + 02 + 03 + 07 + 08（5 个）** | 综合方法选择 + 异质性应对 + 切换 MA 决策 |
| L10 GRADE | 09 综合 + 08 RoB | GRADE 5 降级 |
| L11 写作 | **01 + 02 + 03 + 09 + 10 + 11（6 个）** | 报告标准 + 章节结构 + 简化点披露 |
| L12 自评 | **全部 11 类** | AMSTAR 2 / 报告标准合规 |

---

## 4. L11 写作前主 Agent 二次验证

L11 写作 SubAgent 派发前，主 Agent 必须验证：

- 当前 L11 SubAgent 计划的报告标准与 `01_type_decision.md` + `11_reporting_standard.md` 一致
- SR 必为 **PRISMA 2020 27 项**
- 心理学场景叠加 **APA JARS-Quant Table 9（MARS）/ JARS-Qual Table 2 / JARS-MM Table 1**（按 L9 综合路径）
- 中文场景叠加 **GB/T 7714-2015 引用格式 + 中文期刊格式**

不一致即**阻断**写作派发，主 Agent 必须修订决策档案后重新派发。

---

## 5. 不一致处理流程

如发现 SubAgent 当前任务与决策档案矛盾（如 L9 阶段发现数据无法做 meta-analysis 但 L1 决定为可元分析）：

1. SubAgent 立即停止当前任务，写"待主 Agent 仲裁"
2. 主 Agent 读取冲突报告 + 重新评估上游决策
3. 主 Agent 修订决策档案（last_updated + "修订历史"节）
4. 重新派发受影响的下游 SubAgent

---

## 6. 决策档案的"轻量"约束

每个决策档案 ≤ 100 行（决策结论 + 依据 + 下游消费者，不复制 SSOT 内容）。这避免主 Agent 上下文淹没。

---

## 7. 自检（主 Agent 在阶段切换时必查）

- [ ] 当前阶段对应的决策档案是否已被本 SubAgent 必读
- [ ] 决策档案的 `last_updated` 是否在合理时间窗
- [ ] 决策档案的 `authority` 是否为 Decisional（不是 Referential）
- [ ] 决策档案的 `downstream_consumers` 是否含本阶段
- [ ] L11 写作前是否已进行报告标准的二次验证（§4）
