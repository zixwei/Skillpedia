---
decision_id: L11_ref_verify_report
phase: L11
authority: Decisional
verify_json: ./L11_ref_verify_report.json   # SP7 硬检查：verify_http.py 真跑（无 RED → 过）
card_viewer: ../cards/SP7_citation_verify.html
user_signoff:
  status: pending          # 改成 signed 即放行；本 demo 初始 pending → preflight 拦下游
  signoff_point: SP7
  by: <签核人>
  date: <ISO 日期>
  decision: 引用核验无红项（无疑幻觉引用），放行终稿交付
  rework_reason: <仅 rejected 时填>
---
# 引用核验报告 — 共情↔情绪识别（SP7）｜DEMO 实例

> 引用核验由 verify_http.py 算（真跑 live CrossRef）。
> viewer：`../cards/SP7_citation_verify.html`

## 核验结果（硬检查 preflight 读 verify_json）
- 共 2 条引用；RED（疑幻觉）= **0** 条
- **硬检查**：无 RED → 过；有 RED → 拦终稿交付（不允许保留未确认引用）

## 签字（人审动作）
- [ ] verify_http 无未处理红项（硬检查）
- 签字人：__________ 日期：______