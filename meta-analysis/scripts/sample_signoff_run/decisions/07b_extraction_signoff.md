---
decision_id: 07b_extraction_signoff
phase: L7
authority: Decisional
numeric_verify_complete: true   # SP4 硬检查（preflight 读）：每篇数值核对卡每行已 ✓/✗、无未决行
card_viewer: ../cards/SP4_numeric_verify.html
user_signoff:
  status: pending          # 改成 signed 即放行；本 demo 初始 pending → preflight 拦下游
  signoff_point: SP4
  by: <签核人>
  date: <ISO 日期>
  decision: 低置信项已核 + 数值核对 100% 完成，冻结 extraction_final
  rework_reason: <仅 rejected 时填>
---
# 提取签核门 — 共情↔情绪识别（SP4）｜DEMO 实例

> 工作队列在 `L7_human_review_queue.csv` + `L7_numeric_verify_<study_id>.md`（本 demo 未铺真实队列）。
> numeric_verify_complete=true 为 demo 占位（无真实逐篇数值核对运行）。viewer：`../cards/SP4_numeric_verify.html`

## 一、数值核对完成度（硬检查；preflight 读 numeric_verify_complete）
- **numeric_verify_complete = `true`**（全部完成 → 过；任一未决 → false → 拦下游）

## 三、签字冻结（人审动作）
- [ ] numeric_verify_complete == true（硬检查）
- 签字人：__________ 日期：______