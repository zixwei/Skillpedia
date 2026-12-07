<!--
================================================================================
模板：10 GRADE 决策（10_grade_decision.md）
================================================================================
性质：空白决策档案骨架，非实例。主 Agent L10 完成后拷贝填写 → 落盘 decisions/10_grade_decision.md。
体例：decision-provenance.md §2。
★ 归属裁定（锁4 §4.4）：以元分析为终点的联合路径，MA 拥有 L9-L12 → 本档由 MA 产（非 SR 回填）。
  纯 SR 路径（无 MA）则由 SR 产。
================================================================================
-->
---
decision_id: 10_grade_decision
phase: L10
created: YYYY-MM-DD
last_updated: YYYY-MM-DD
authority: Decisional
upstream_dependencies:
  - 09_synthesis_decision
  - 08_rob_tool_decision
downstream_consumers:
  - L11_reporting_subagent（GRADE 证据等级进结论）
  - L12_self_assessment_subagent
user_signoff:
  status: pending
  signoff_point: "—（本档非 7 签核点之一；user_signoff 仅为 schema 统一占位，preflight 不在本档 gate signed 状态）"
  by: <签核人>
  date: <ISO 日期>
  decision: <一句话拍板>
  rework_reason: <仅 rejected 时填>
---

# L10 GRADE 决策

## 决策结论

- **5 项降级评估**：<填写：偏倚风险 / 不一致性 / 间接性 / 不精确性 / 发表偏差，各降几级>
- **3 项升级评估**：<填写：大效应 / 剂量反应 / 混杂削弱效应>
- **证据等级**：<填写：高 / 中 / 低 / 极低>
- **SoF 表**（如启用）：<填写>

## 决策依据

- <填写：各降级/升级理由（链到 RoB、I²、CI 宽度、发表偏差结论）>

## 上下游依赖

- **上游**：09_synthesis_decision / 08_rob_tool_decision
- **下游必读本档**：L11 写作；L12 自评

## 决策校验

- [ ] 5 降 3 升逐项评估
- [ ] 证据等级与各项一致
- [ ] 降级理由链到具体数据（RoB/I²/CI/PB）
- [ ] 联合路径下本档由 MA 产（锁4 §4.4）

## 修订历史（仅当 last_updated ≠ created 时）

- YYYY-MM-DD：<修订内容> + <理由>

<!-- 签核点说明：本档非 7 签核点之一，user_signoff 仅 schema 占位，preflight 不 gate signed 状态。 -->
