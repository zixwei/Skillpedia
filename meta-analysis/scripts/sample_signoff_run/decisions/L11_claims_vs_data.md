---
decision_id: L11_claims_vs_data
phase: L11
authority: Decisional
# claims-vs-data 非 audit 卡 → 引擎判 signoff_only（不做脚本红灯硬检查）；无需 audit_json 指针。
card_viewer: ../cards/claims_vs_data.html
user_signoff:
  status: pending          # 改成 signed 即放行；本 demo 初始 pending → preflight 拦下游
  signoff_point: SP6
  by: <签核人>
  date: <ISO 日期>
  decision: 主张已逐条链回数据；C5 因果说法已改为相关表述
  rework_reason: <仅 rejected 时填>
---
# 主张对照（claims-vs-data）— 共情↔情绪识别（SP6 第三产物）｜DEMO 实例

> 主张内容取自 13c 共情案例 illustrative；每条主张链回合并数据。viewer：`../cards/claims_vs_data.html`
> SP6 是多产物门（09.6 + 09.9 + 本档）：09.6/09.9 是 audit 卡走 audit 硬检查；本档是 claims-vs-data
>   非 audit 卡，引擎逐产物判为 signoff_only（只校验签核，不做脚本红灯硬检查）。三份都须 signed 才放行 L11。

## 主张-数据对照（节选）
- C1 共情对情绪识别中等正向效应 ✓（合并 0.33 [0.25, 0.41]）
- C5 因果说法 ✗ → 已改相关表述（这批含相关设计，不能下因果结论）

## 签字（人审动作）
- [ ] 全部主张已链回数据、无超数据主张
- 签字人：__________ 日期：______