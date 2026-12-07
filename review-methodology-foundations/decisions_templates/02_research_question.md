<!--
================================================================================
模板：02 研究问题决策（02_research_question.md）
================================================================================
性质：空白决策档案骨架，非实例。主 Agent L2 完成后拷贝填写 → 落盘 decisions/02_research_question.md。
体例：decision-provenance.md §2。SR L2 与 MA 共用（联合路径 MA 只读复用）。
================================================================================
-->
---
decision_id: 02_research_question
phase: L2
created: YYYY-MM-DD
last_updated: YYYY-MM-DD
authority: Decisional
upstream_dependencies:
  - 01_type_decision（综述类型 + 心理学判定）
downstream_consumers:
  - L4_search_strategy_subagent（SR：数据库 + 检索式同义词组）
  - L6_screening_subagent（纳入排除标准）
  - L7_extraction_subagent（提取字段范围）
  - L9.1_effect_size_subagent（MA：PICO + 效应量预设）
  - L9.6_subgroup_subagent（预设调节变量）
  - L11_reporting_subagent
user_signoff:
  status: pending
  signoff_point: "—（本档非 7 签核点之一；user_signoff 仅为 schema 统一占位，preflight 不在本档 gate signed 状态）"
  by: <签核人>
  date: <ISO 日期>
  decision: <一句话拍板>
  rework_reason: <仅 rejected 时填>
---

# L2 研究问题决策

## 决策结论

- **三层 PICO**：
  - Review PICO：<填写：P/I/C/O 各维度>
  - Synthesis PICO：<填写>
  - Included-study PICO：<填写>
- **FINER 评估**：<填写：可行/有趣/新颖/伦理/相关>
- **效应量预设**（MA）：<填写：预期效应量类型，如 SMD / r→z / OR>
- **同义词组**（SR 检索用）：<填写：每个 PICO 字段的同义词扩展>

## 决策依据

- <填写：研究问题来源与边界判断>
- <填写：PICO 各维度的纳排理由>

## 上下游依赖

- **上游**：01_type_decision
- **下游必读本档**：L4 / L6 / L7（SR）；L9.1 / L9.6（MA）；L11

## 决策校验

- [ ] 三层 PICO 各维度无空缺
- [ ] FINER 五项已评估
- [ ] 效应量预设与 data_types 一致（MA）
- [ ] 同义词组覆盖 P/I/C/O 关键术语（SR）

## 修订历史（仅当 last_updated ≠ created 时）

- YYYY-MM-DD：<修订内容> + <理由>

<!-- 签核点说明：本档非 7 签核点之一。user_signoff 仅 schema 占位，preflight 不 gate signed 状态。
     本档的存在性 + 填写完整性是下游必读门，但不施加 user_signoff signed-gate。 -->
