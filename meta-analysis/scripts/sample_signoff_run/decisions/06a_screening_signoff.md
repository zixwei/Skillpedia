---
decision_id: 06a_screening_signoff
phase: L6
authority: Decisional
kappa_json: ./L6_kappa_screening.json   # SP2 硬检查：compute_kappa_icc.R screening 真跑（overall_verdict）
card_viewer: ../cards/SP2_screening_caution.html
user_signoff:
  status: pending          # 改成 signed 即放行；本 demo 初始 pending → preflight 拦下游
  signoff_point: SP2
  by: <签核人>
  date: <ISO 日期>
  decision: κ=0.68 caution 达标 + 分歧已仲裁，冻结 screening_final 放行 L7
  rework_reason: <仅 rejected 时填>
---
# 筛选签核门 — 共情↔情绪识别（SP2）｜DEMO 实例

> CSV 队列在 `L6_human_review_queue.csv`（本 demo 未铺真实队列），本档持签核 + κ 仪表。
> κ 数字由 compute_kappa_icc.R 算（真跑），人不重判。viewer：`../cards/SP2_screening_caution.html`

## 一、κ 仪表摘要（数字由 compute_kappa_icc.R 算）
- 整体 Cohen's κ = 0.68（n=1 条）
- overall_verdict = `caution`
- **硬检查（preflight 读 kappa_json）**：overall_verdict != block → 过；= block（κ<0.40）→ 拦下游

## 三、签字冻结（人审动作）
- [ ] κ overall_verdict ≠ block（硬检查）
- 签字人：__________ 日期：______