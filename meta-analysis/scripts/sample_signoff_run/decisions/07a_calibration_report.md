---
decision_id: 07a_calibration_report
phase: L7
authority: Decisional
kappa_json: ./L7_calib_extraction.json   # SP3 硬检查(a)：compute_kappa_icc.R extraction 真跑（overall_verdict != block）
key_numeric_match: 100                    # SP3 硬检查(b)：关键数值精确匹配率（demo 占位 100%）
card_viewer: ../cards/SP3_calibration_pass.html
user_signoff:
  status: pending          # 改成 signed 即放行；本 demo 初始 pending → preflight 拦下游
  signoff_point: SP3
  by: <签核人>
  date: <ISO 日期>
  decision: 加权一致率达标 + 关键数值 100%，放量
  rework_reason: <仅 rejected 时填>
---
# 金标准校准报告 — 共情↔情绪识别（SP3）｜DEMO 实例

> 字段级一致率/ICC 由 compute_kappa_icc.R 算（真跑 icc_extraction_known 夹具）；
> key_numeric_match=100 为 demo 占位（无真实金标准逐字对比运行）。viewer：`../cards/SP3_calibration_pass.html`

## 一、达标总判（硬检查 preflight 读）
- 提取一致性 overall_verdict = `pass`（!= block → 硬检查(a)过）
- 关键数值字段精确匹配率：100%（达标线 100% → 硬检查(b)过；demo 占位）

## 五、达标判定（签核动作）
- [ ] overall_verdict != block 且关键数值精确匹配 = 100%（硬检查）
- 签核人：__________ 日期：______