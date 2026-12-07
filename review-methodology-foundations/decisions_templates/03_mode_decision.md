<!--
================================================================================
模板：03 模式决策（03_mode_decision.md）
================================================================================
性质：空白决策档案骨架，非实例。主 Agent L3 完成后拷贝填写 → 落盘 decisions/03_mode_decision.md。
体例：decision-provenance.md §2。SR L3 与 MA 共用（联合路径 MA 只读复用）。
================================================================================
-->
---
decision_id: 03_mode_decision
phase: L3
created: YYYY-MM-DD
last_updated: YYYY-MM-DD
authority: Decisional
upstream_dependencies:
  - 01_type_decision
  - 02_research_question
downstream_consumers:
  - L4_search_strategy_subagent（严格 ≥4 库 / 学习 ≥2 库）
  - L6_screening_subagent（双盲是否降级）
  - L7_extraction_subagent（双人是否降级）
  - L11_reporting_subagent（简化点披露）
user_signoff:
  status: pending
  signoff_point: "—（本档非 7 签核点之一；user_signoff 仅为 schema 统一占位，preflight 不在本档 gate signed 状态）"
  by: <签核人>
  date: <ISO 日期>
  decision: <一句话拍板>
  rework_reason: <仅 rejected 时填>
---

# L3 模式决策

## 决策结论

- **模式**：<填写：strict（严格）/ learning（学习）/ supervised（监督，人审在环）>
- **4 项判定结果**：<填写：判定矩阵 4/4 / 3/4 / 2/4 / 1/4 对应>
- **简化点清单**（学习模式时）：<填写：哪些环节简化 + 简化方式>

## 决策依据

- <填写：判定矩阵各项打分>
- <填写：模式选择与资源/时间约束的权衡>

## 上下游依赖

- **上游**：01_type_decision / 02_research_question
- **下游必读本档**：L4 / L6 / L7 / L11

## 决策校验

- [ ] 4 项判定矩阵已完成
- [ ] 模式与判定结果一致
- [ ] 简化点已逐条记录（学习模式）+ 将在 L11 披露
- [ ] 监督模式时，已规划 7 签核点（锁5）落地

## 修订历史（仅当 last_updated ≠ created 时）

- YYYY-MM-DD：<修订内容> + <理由>

<!-- 签核点说明：本档非 7 签核点之一。user_signoff 仅 schema 占位，preflight 不 gate signed 状态。 -->
