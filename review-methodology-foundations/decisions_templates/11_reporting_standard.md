<!--
================================================================================
模板：11 报告标准决策（11_reporting_standard.md）
================================================================================
性质：空白决策档案骨架，非实例。主 Agent L11 完成后拷贝填写 → 落盘 decisions/11_reporting_standard.md。
体例：decision-provenance.md §2。
★ 归属裁定（锁4 §4.4）：以元分析为终点的联合路径，MA 拥有 L9-L12 → 本档由 MA 产。
★ L11 写作前主 Agent 须二次验证：报告标准与 01_type_decision（含心理学判定）一致（decision-provenance §4/§5）。
================================================================================
-->
---
decision_id: 11_reporting_standard
phase: L11
created: YYYY-MM-DD
last_updated: YYYY-MM-DD
authority: Decisional
upstream_dependencies:
  - 01_type_decision（心理学判定 → JARS-Quant 加载）
  - 09_synthesis_decision
  - 10_grade_decision
downstream_consumers:
  - L11_reporting_subagent / writing-agent（章节结构 + 报告标准）
  - L12_self_assessment_subagent（合规核查）
user_signoff:
  status: pending
  signoff_point: "—（本档非 7 签核点之一；user_signoff 仅为 schema 统一占位，preflight 不在本档 gate signed 状态。注意：L11 终稿环节的真签核点是 SP6 结果解读 / SP7 引用终审，对应运行时 L11_claims_vs_data.md / L11_ref_verify_report.md）"
  by: <签核人>
  date: <ISO 日期>
  decision: <一句话拍板>
  rework_reason: <仅 rejected 时填>
---

# L11 报告标准决策

## 决策结论

- **报告标准组合**：<填写：PRISMA 2020 27 项 + APA MARS Table 9（JARS-Quant，心理学）+ 12 处差异 / 仅 PRISMA 2020（非心理学）>
- **中文场景叠加**：<填写：GB/T 7714-2015 引用 + 中文期刊格式（如适用）>
- **章节结构**：<填写：IMRaD + PRISMA 流程图 + 森林图/漏斗图 + SoF 表>
- **12 处差异**（心理学场景）：<填写：JARS-Quant 相对通用 PRISMA 的 12 处叠加项>

## 决策依据

- <填写：心理学判定（来自 01）→ 报告标准选择因果链>
- <填写：综合路径（来自 09）→ JARS-Quant/Qual/MM 选择>

## 上下游依赖

- **上游**：01_type_decision / 09_synthesis_decision / 10_grade_decision
- **下游必读本档**：L11 写作；L12 自评

## 决策校验

- [ ] 报告标准与 01 心理学判定一致（L11 写作前二次验证，decision-provenance §4/§5）
- [ ] PRISMA 2020 27 项核查表已规划
- [ ] 心理学场景 12 处差异已列（如适用）
- [ ] 中文场景 GB/T 7714 已叠加（如适用）

## 修订历史（仅当 last_updated ≠ created 时）

- YYYY-MM-DD：<修订内容> + <理由>

<!-- 签核点说明：本档非 7 签核点之一，user_signoff 仅 schema 占位。L11 终稿环节真受门控的是
     SP6（结果解读，运行时 L11_claims_vs_data.md，缺签阻断 L11 写作）+
     SP7（引用终审，运行时 L11_ref_verify_report.md，缺签阻断终稿交付），均非本决策档案。 -->
