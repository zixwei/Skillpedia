<!--
================================================================================
模板：09 综合方法决策（09_synthesis_decision.md）
================================================================================
性质：空白决策档案骨架，非实例。主 Agent L9 完成后拷贝填写 → 落盘 decisions/09_synthesis_decision.md。
体例：decision-provenance.md §2。
★ SR 与 MA 同名同义共用档（锁4 §4.3 N-2）：联合路径 SR 在 L9 产它（含"是否切 MA"结论），
  MA 接力只读不覆盖，当"是否进 MA + 模型族"输入；MA 从 09.1 续编子阶段档（N-3）。
关联：N-4 阻断门（锁4 §4.3）——进 MA L9.1 前必读本档：切换结论≠"推荐切 MA"则阻断。
================================================================================
-->
---
decision_id: 09_synthesis_decision
phase: L9
created: YYYY-MM-DD
last_updated: YYYY-MM-DD
authority: Decisional
upstream_dependencies:
  - 01_type_decision
  - 02_research_question
  - 03_mode_decision
  - 07_data_types
  - 08_rob_tool_decision
downstream_consumers:
  - L9.1_effect_size_subagent（MA：是否进 MA + 推荐模型族）
  - L10_grade_subagent
  - L11_reporting_subagent
user_signoff:
  status: pending
  signoff_point: "—（本档非 7 签核点之一；user_signoff 仅为 schema 统一占位，preflight 不在本档 gate signed 状态）"
  by: <签核人>
  date: <ISO 日期>
  decision: <一句话拍板>
  rework_reason: <仅 rejected 时填>
---

# L9 综合方法决策

## 决策结论

- **综合方法**：<填写：FE / RE / RVE / three-level（三层）/ MASEM / SWiM-Popay（定性）>
- **切换 MA 决策**：<填写：推荐切 MA / 不推荐切 MA（k 不足 / 异质性过高 → 定性综合）>
- **k 阈值依据**：<填写：k≥? 才合并；k=1/2 不元分析；k=3-4 强制 FE+RE 双跑>
- **异质性指标计划**：<填写：I²/Q/τ²/95% PI 预期处置>

## 决策依据

- <填写：纳入研究数 k 与数据类型>
- <填写：依赖结构（多 outcome/多时点/多对照 → RVE/三层）>

## 上下游依赖

- **上游**：01 / 02 / 03 / 07 / 08
- **下游必读本档**：L9.1（MA 接力，N-4 阻断门）；L10；L11

## 决策校验

- [ ] 综合方法与 k 阈值一致
- [ ] 切换 MA 结论明确（N-4 门：≠"推荐切 MA"则下游阻断）
- [ ] 依赖结构已评估（决定 RVE/三层）
- [ ] 联合路径下本档由 SR 产、MA 只读不覆盖（N-2）

## 修订历史（仅当 last_updated ≠ created 时）

- YYYY-MM-DD：<修订内容> + <理由>

<!-- 签核点说明：本档非 7 签核点之一，user_signoff 仅 schema 占位，preflight 不 gate signed 状态。
     注意：本档的「切换 MA 结论」受 N-4 阻断门约束（锁4 §4.3），但那是「内容门」（结论≠推荐切MA则阻断），
     与 user_signoff signed-gate 是不同机制，不要混淆。 -->
