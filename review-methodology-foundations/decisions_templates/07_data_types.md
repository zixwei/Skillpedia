<!--
================================================================================
模板：07 数据类型/提取字段决策（07_data_types.md）
================================================================================
性质：空白决策档案骨架，非实例。主 Agent L7 完成后拷贝填写 → 落盘 decisions/07_data_types.md。
体例：decision-provenance.md §2。SR L7 与 MA 共用；独立 MA 入口必读（锁3 §3.2 = 01/02/07/08）。
字段口径：决策结论的字段块对齐 INTERFACE_LOCKS 锁2 §2.2 study-level 输入契约（A-J 块）。
关联：放量前产 07a_calibration_report.md（SP3 金标准校准报告）；放量后产 L7_human_review_queue.csv
  + L7_numeric_verify_<study_id>.md（SP4）。
================================================================================
-->
---
decision_id: 07_data_types
phase: L7
created: YYYY-MM-DD
last_updated: YYYY-MM-DD
authority: Decisional
upstream_dependencies:
  - 01_type_decision
  - 02_research_question
  - 03_mode_decision
  - 06_screening_dual（SR 路径；独立 MA 入口此项可为"用户已自行完成 L1-L8"）
downstream_consumers:
  - L8_rob_tool_subagent（按 study_design 选 RoB 工具）
  - L9.1_effect_size_subagent（MA：效应量类型 + SE 反算 + unit-of-analysis）
user_signoff:
  status: pending
  signoff_point: "—（本档非 7 签核点之一；user_signoff 仅为 schema 统一占位，preflight 不在本档 gate signed 状态。注意：SP3 门控的是 07a_calibration_report.md，SP4 门控运行时 L7_human_review_queue.csv，均非本决策档案）"
  by: <签核人>
  date: <ISO 日期>
  decision: <一句话拍板>
  rework_reason: <仅 rejected 时填>
---

# L7 数据类型/提取字段决策

## 决策结论

- **数据类型选择器** `data_type`：<填写：continuous / dichotomous / correlation / count / time_to_event（决定哪个字段块必填 + L9.1 选 escalc measure）>
- **提取字段范围**（对齐锁2 §2.2 A-J 块，按 data_type 选填）：
  - A 身份链接：`study_id, effect_unit_id, first_author, year, outcome_domain, measurement_tool, timing_of_measurement`
  - C 连续型（若 continuous）：`n_intervention, mean_intervention, sd_intervention, n_comparator, mean_comparator, sd_comparator`
  - D 二分型（若 dichotomous）：`events_intervention, n_intervention, events_comparator, n_comparator`
  - E 相关型（若 correlation）：`r_value, n_total`
  - F 已报 ES+CI/SE：`effect_size_reported, effect_size_value, effect_size_ci_low, effect_size_ci_high, ci_level, se_reported, t_or_F_value, df, p_value`
  - G 方向：`direction_higher_is_better`
  - H 设计：`study_design, unit_of_analysis, cluster_icc, cluster_avg_size`
  - I 心理学校正（若 is_psychology）：`reliability_xx, reliability_yy, reliability_type, range_restriction_type, range_restriction_ratio`
  - J 编码者：`coder_id, extraction_date, extraction_certainty, difficulty_flags, notes`
- **证据锚点规则**：<填写：每数据列携带 `<col>_page / <col>_quote / <col>_snapshot`（锁2 §2.3 一等字段）>
- **双人提取 ICC/κ**：<填写>
- **LLM 双人披露**：<填写：是否 LLM 双提取 + 仲裁，已嵌入披露>

## 决策依据

- <填写：data_type 判定依据（原始报告统计量形式）>
- <填写：信度三层统一为 reliability_xx/reliability_yy（双字母，锁2 §2.2 注）>

## 上下游依赖

- **上游**：01 / 02 / 03 / 06（独立 MA 入口：用户已自行完成 L1-L8）
- **下游必读本档**：L8 RoB；L9.1 效应量计算

## 决策校验

- [ ] data_type 已定，对应字段块完整
- [ ] 每数值列携带 `_page`/`_quote`，数值核对卡字段携带 `_snapshot`
- [ ] 信度列统一用 `reliability_xx`/`reliability_yy`（双字母）
- [ ] 放量前 07a 金标准校准达标（SP3）
- [ ] 放量后低置信/数值核对清单已审（SP4），extraction_final.csv 方进 L9.1

## 修订历史（仅当 last_updated ≠ created 时）

- YYYY-MM-DD：<修订内容> + <理由>

<!-- 签核点说明：本决策档案非 7 签核点之一，user_signoff 仅 schema 占位。
     SP3 门控 07a_calibration_report.md（缺签阻断 L7 放量）；SP4 门控运行时
     L7_human_review_queue.csv + L7_numeric_verify_<study_id>.md（缺签阻断 L9.1）。均非本档。 -->
