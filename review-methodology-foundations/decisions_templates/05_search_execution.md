<!--
================================================================================
模板：05 检索执行决策（05_search_execution.md）
================================================================================
性质：空白决策档案骨架，非实例。主 Agent L5 完成后拷贝填写 → 落盘 decisions/05_search_execution.md。
体例：decision-provenance.md §2。SR 专属。
================================================================================
-->
---
decision_id: 05_search_execution
phase: L5
created: YYYY-MM-DD
last_updated: YYYY-MM-DD
authority: Decisional
upstream_dependencies:
  - 04_search_strategy
  - 04a_search_freeze_card（SP1 冻结后方可放量检索）
downstream_consumers:
  - L6_screening_subagent（final_records 进双盲筛选）
user_signoff:
  status: pending
  signoff_point: "—（本档非 7 签核点之一；user_signoff 仅为 schema 统一占位，preflight 不在本档 gate signed 状态）"
  by: <签核人>
  date: <ISO 日期>
  decision: <一句话拍板>
  rework_reason: <仅 rejected 时填>
---

# L5 检索执行决策

## 决策结论

- **PRISMA-S 16 项**（YAML）：<填写：逐项填写检索来源/日期/命中数>
- **逐库命中数**：<填写>
- **Bramer 6 步去重数**：<填写：去重前 → 去重后 → 各步去除数>
- **final_records 数**：<填写：进入 L6 筛选的去重后总数>

## 决策依据

- <填写：检索执行日期与可复现性记录>
- <填写：去重工具与策略>

## 上下游依赖

- **上游**：04_search_strategy（+ 04a 冻结许可）
- **下游必读本档**：L6 筛选

## 决策校验

- [ ] PRISMA-S 16 项无空缺
- [ ] 每库命中数 + 检索日期齐全
- [ ] Bramer 6 步去重数可复现
- [ ] 放量检索前 04a 冻结卡已签（SP1）

## 修订历史（仅当 last_updated ≠ created 时）

- YYYY-MM-DD：<修订内容> + <理由>

<!-- 签核点说明：本档非 7 签核点之一，user_signoff 仅 schema 占位，preflight 不 gate signed 状态。 -->
