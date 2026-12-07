<!--
================================================================================
模板：04 检索策略决策（04_search_strategy.md）
================================================================================
性质：空白决策档案骨架，非实例。主 Agent L4 完成后拷贝填写 → 落盘 decisions/04_search_strategy.md。
体例：decision-provenance.md §2。SR 专属（独立 MA 入口通常无 L4，由用户在入口外完成）。
关联：本档定稿 + 种子召回 100% 后，产 04a_search_freeze_card.md（SP1 签核点冻结卡）。
================================================================================
-->
---
decision_id: 04_search_strategy
phase: L4
created: YYYY-MM-DD
last_updated: YYYY-MM-DD
authority: Decisional
upstream_dependencies:
  - 01_type_decision
  - 02_research_question
  - 03_mode_decision
downstream_consumers:
  - L5_search_execution_subagent（PRISMA-S 16 项填写）
  - 04a_search_freeze_card（SP1 冻结卡引用本档检索式）
user_signoff:
  status: pending
  signoff_point: "—（本档非 7 签核点之一；user_signoff 仅为 schema 统一占位，preflight 不在本档 gate signed 状态。注意：真正受 SP1 门控的是 04a_search_freeze_card.md，非本档）"
  by: <签核人>
  date: <ISO 日期>
  decision: <一句话拍板>
  rework_reason: <仅 rejected 时填>
---

# L4 检索策略决策

## 决策结论

- **数据库列表**：<填写：严格 ≥4 库 / 学习 ≥2 库，逐库列出>
- **检索 string**（逐库）：<填写：每库完整检索式 + 字段限制>
- **PRESS 同行评议计划**：<填写：是否做 PRESS / 评议人>
- **灰色文献策略**：<填写：试验注册库 / 学位论文 / 会议录等>

## 决策依据

- <填写：数据库选择依据（覆盖领域 + 语言 + 灰色文献）>
- <填写：检索式同义词来源（02 同义词组）>

## 上下游依赖

- **上游**：01_type_decision / 02_research_question / 03_mode_decision
- **下游必读本档**：L5 检索执行；04a 检索冻结卡

## 决策校验

- [ ] 数据库数量符合模式要求（严格 ≥4 / 学习 ≥2）
- [ ] 每库检索式完整可复现（含字段限制）
- [ ] 灰色文献策略已定
- [ ] 已规划种子文献集（known-item testing，进 04a 冻结卡块 B）

## 修订历史（仅当 last_updated ≠ created 时）

- YYYY-MM-DD：<修订内容> + <理由>

<!-- 签核点说明：本档（决策档案）非 7 签核点之一，user_signoff 仅 schema 占位。
     真正受 SP1 门控的是衍生的审核产物 04a_search_freeze_card.md（缺签阻断 L5+L6，锁3 §3.4）。 -->
