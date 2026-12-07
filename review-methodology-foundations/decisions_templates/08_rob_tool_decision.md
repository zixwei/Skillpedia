<!--
================================================================================
模板：08 RoB 工具决策（08_rob_tool_decision.md）
================================================================================
性质：空白决策档案骨架，非实例。主 Agent L8 完成后拷贝填写 → 落盘 decisions/08_rob_tool_decision.md。
体例：decision-provenance.md §2。SR L8 与 MA 共用；独立 MA 入口必读（锁3 §3.2 = 01/02/07/08）。
================================================================================
-->
---
decision_id: 08_rob_tool_decision
phase: L8
created: YYYY-MM-DD
last_updated: YYYY-MM-DD
authority: Decisional
upstream_dependencies:
  - 07_data_types（按 study_design 字段选工具）
downstream_consumers:
  - L9_synthesis_subagent（RoB 进异质性/敏感性考量）
  - L10_grade_subagent（GRADE 降级依据）
  - L11_reporting_subagent
user_signoff:
  status: pending
  signoff_point: "—（本档非 7 签核点之一；user_signoff 仅为 schema 统一占位，preflight 不在本档 gate signed 状态）"
  by: <签核人>
  date: <ISO 日期>
  decision: <一句话拍板>
  rework_reason: <仅 rejected 时填>
---

# L8 RoB 工具决策

## 决策结论

- **RoB 工具选择**（按设计）：<填写：RoB 2（RCT）/ ROBINS-I（非随机）/ SCED→RoBiNT（单被试，非 SCRIBE）/ Metapsy 心理治疗扩展 / ...>
- **工具选择披露**：<填写：为何选此工具 + 是否适配心理学场景>
- **评估单元**：<填写：研究级 / 结局级>

## 决策依据

- <填写：07 数据类型中 study_design 字段值 → 工具映射>
- <填写：心理治疗场景 Metapsy 扩展适用性>

## 上下游依赖

- **上游**：07_data_types
- **下游必读本档**：L9 综合；L10 GRADE；L11

## 决策校验

- [ ] 工具与 study_design 匹配（SCED 用 RoBiNT 非 SCRIBE）
- [ ] 心理学/心理治疗场景已考虑 Metapsy 扩展
- [ ] 工具选择理由已披露

## 修订历史（仅当 last_updated ≠ created 时）

- YYYY-MM-DD：<修订内容> + <理由>

<!-- 签核点说明：本档非 7 签核点之一，user_signoff 仅 schema 占位，preflight 不 gate signed 状态。 -->
