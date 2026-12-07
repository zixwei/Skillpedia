---
decision_id: 04a_search_freeze_card
phase: L4
authority: Decisional
seed_recall: 100          # SP1 硬检查（preflight 读）：种子召回率 100%（5/5）→ 过
card_viewer: ../cards/SP1_search_freeze.html   # 对应 HTML 审核卡
user_signoff:
  status: pending          # 改成 signed 即放行；本 demo 初始 pending → preflight 拦下游
  signoff_point: SP1
  by: <签核人>
  date: <ISO 日期>
  decision: 种子召回 100% + 纳排无歧义，冻结放量
  rework_reason: <仅 rejected 时填>
---
# 检索冻结卡 — 共情↔情绪识别（SP1）｜DEMO 实例

> 数据性质：检索式/种子为 13c 共情案例 illustrative 内容（本 demo 无真实检索运行）；
> seed_recall=100 是 SP1 硬检查的真门可演值。审核卡 viewer：`../cards/SP1_search_freeze.html`

## 块 B：种子召回测试（硬检查；preflight 读 seed_recall）
- 召回率 = 命中种子 / 总种子 = 5/5 = **100%**
- 判定：召回率 = 100% → 检索式无漏，可冻结（< 100% 则二元 fail，先于纳排软审）

## 签字冻结（人审动作）
- [ ] 块 B 种子召回率 = 100%（硬检查）
- 冻结人签字：__________ 日期：______