<!--
================================================================================
模板：06 双盲筛选决策（06_screening_dual.md）
================================================================================
性质：空白决策档案骨架，非实例。主 Agent L6 完成后拷贝填写 → 落盘 decisions/06_screening_dual.md。
体例：decision-provenance.md §2。SR 专属。
关联：本档对应 SP2 签核点（筛选分歧/抽样），审核产物落盘为运行时 L6_human_review_queue.csv
  （写回 screening_final.csv）。SP2 缺签阻断 L7（锁5）。
================================================================================
-->
---
decision_id: 06_screening_dual
phase: L6
created: YYYY-MM-DD
last_updated: YYYY-MM-DD
authority: Decisional
upstream_dependencies:
  - 01_type_decision
  - 02_research_question
  - 03_mode_decision
  - 05_search_execution
downstream_consumers:
  - L7_extraction_subagent（screening_final.csv 定稿后方可提取）
user_signoff:
  status: pending
  signoff_point: "—（本档非 7 签核点之一；user_signoff 仅为 schema 统一占位，preflight 不在本档 gate signed 状态。注意：SP2 门控的是运行时 L6_human_review_queue.csv，非本决策档案）"
  by: <签核人>
  date: <ISO 日期>
  decision: <一句话拍板>
  rework_reason: <仅 rejected 时填>
---

# L6 双盲筛选决策

## 决策结论

- **双盲 Cohen's κ**（脚本算）：<填写：阶段1 题摘 / 阶段2 全文 各 κ>
- **仲裁记录**：<填写：分歧数 + 仲裁结果摘要 → 见 L6_human_review_queue.csv>
- **排除研究分类**：<填写：各排除理由分类计数>
- **最终纳入数**：<填写：进入 L7 提取的纳入研究数>

## 决策依据

- <填写：κ 阈值判定（L6 §5.4：κ≥0.60 仲裁即可 / 0.40-0.60 重审标准 / <0.40 重做）>
- <填写：排除抽样比例（按 κ 档 5-10%）>

## 上下游依赖

- **上游**：01 / 02 / 03 / 05
- **下游必读本档**：L7 提取

## 决策校验

- [ ] κ 由脚本算（非心算）
- [ ] 全部分歧项 + uncertain 已仲裁
- [ ] 排除项已按比例抽样复核
- [ ] SP2 审核清单（L6_human_review_queue.csv）已签，screening_final.csv 定稿

## 修订历史（仅当 last_updated ≠ created 时）

- YYYY-MM-DD：<修订内容> + <理由>

<!-- 签核点说明：本决策档案非 7 签核点之一，user_signoff 仅 schema 占位。
     真正受 SP2 门控的是运行时审核产物 L6_human_review_queue.csv（缺签阻断 L7，锁5）。 -->
