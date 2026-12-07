---
ref_id: decision-provenance
phase: 跨阶段共用（不属于单一 12 阶段）
upstream_section: SKILL.md §3.3 跨阶段决策档案规则
downstream_returns: SKILL.md §4 工作流（决策档案如何在 12 阶段中流转）
loaded_when: 主 Agent 在工作流任何阶段需要写入或查询决策档案时
upstream_dependencies:
  - SKILL.md §3 主 Agent 角色与责任
  - SSOT-LIFECYCLE-12-PHASES.md
  - SSOT-AI-FAILURE-DEFENSES.md
focus: 决策档案机制说明（机制层文档，非阶段文档）。本文不是决策档案的实例，实例位于用户工作目录的 decisions/ 子目录。
---

# 跨阶段决策档案机制（Decision Provenance）

## 我是哪一步

本文件不属于任何 12 阶段的具体阶段。它是**全 12 阶段共用的决策传递基础设施**。每阶段 SubAgent 必读其对应的决策档案；主 Agent 在阶段完成后写入决策档案。

## 读完回到哪

- 主 Agent 读完后回到 SKILL.md §4 派发当前阶段 SubAgent（含必读 decisions/0N_*.md 的指引）
- SubAgent 读完后按本任务执行；如有新决策则建议主 Agent 写入对应决策档案

---

## 1. 决策档案的 13 类（按阶段对应，MA 完整版）

| 决策类别 | 文件名 | 对应阶段 | 内容 |
|---|---|---|---|
| 类型/路径 | 01_type_decision.md | L1 | **关键 — 含心理学场景判定**（决定 L11 是否加载 JARS-Quant Table 9 + 12 处差异）|
| 研究问题 | 02_research_question.md | L2 | PICO + 效应量预设 |
| 模式 | 03_mode_decision.md | L3 | 严格 vs 学习 + 4 项判定结果 |
| 数据类型 | 07_data_types.md | L7 | 双人提取字段 + 信度 + n + RoB |
| RoB 工具 | 08_rob_tool_decision.md | L8 | RoB 工具（含 Metapsy 心理治疗扩展）|
| 综合方法 | 09_synthesis_decision.md | L9 | FE / RE / RVE / 三层 / MASEM 选择 + k 阈值依据 |
| 效应量 | 09.1_effect_size.md | L9.1 | 效应量类型 + SE 反算 + unit-of-analysis |
| 模型选择 | 09.4_model_selection.md | L9.4 | FE vs RE + τ² 估计器 + HKSJ 决策 |
| 异质性 | 09.5_heterogeneity.md | L9.5 | I² / Q / τ² / 95% PI + 阻断信号 |
| 子组 | 09.6_subgroup.md | L9.6 | k ≥ 10 启用 + 预设 vs 事后 |
| 出版偏倚 | 09.9_publication_bias.md | L9.9 | 工具组合 + k < 10 时不可用披露 |
| GRADE | 10_grade_decision.md | L10 | 5 降级 + 3 升级 |
| 报告标准 | 11_reporting_standard.md | L11 | APA MARS Table 9 + PRISMA 2020 + 12 处差异（心理学场景叠加）|

---

## 2. 决策档案标准结构（YAML frontmatter + 正文）

每个决策档案为独立 md 文件（≤ 100 行），结构如下：

```markdown
---
decision_id: 01_type_decision
phase: L1
created: <ISO 日期>
last_updated: <ISO 日期>
authority: Decisional（本决策档案绑定后续阶段执行）
upstream_dependencies:  # 本决策依赖哪些前置决策
  - <无>（L1 是入口）
downstream_consumers:  # 哪些阶段必读本决策
  - L9_synthesis_subagent（含全部 L9 子阶段）
  - L11_reporting_subagent
  - L12_self_assessment_subagent
---

# L1 综述类型决策

## 决策结论

- **综述类型**：meta-analysis
- **路径选择**：联合 SR L1-L8 + MA L9-L12（or 独立 MA L9-L12）
- **心理学判定**：true / false（关键 — 决定 JARS-Quant 加载）

## 关键决策字段（结构化）

```yaml
review_type: meta-analysis
path: combined_with_sr / standalone
mode: strict / learning
psychology_context: true / false  # 含触发词：心理学构念 / 量表 / APA / JARS / 复制危机 / Big Five / 等
chinese_context: true / false
data_types: <来自 L7 决策档案>
synthesis_method: FE / RE / RVE / three-level / MASEM
reporting_standard: APA-JARS-Quant-Table-9 + PRISMA-2020 + 12-处差异（心理学）or 仅 PRISMA-2020（非心理学）
```

## 上下游依赖

- **上游**：<无 / L1 是入口>
- **下游必读本档**：L9 全部 SubAgent / L11 SubAgent / L12 SubAgent

## 决策校验

- [ ] 已读 SSOT-REVIEW-TYPES.md（确认是元分析）
- [ ] 已读 SSOT-LIFECYCLE-12-PHASES.md
- [ ] 已读 SSOT-AI-FAILURE-DEFENSES.md（4 类全部）
- [ ] 决策依据已记录
- [ ] **心理学判定与 L11 报告标准一致**（关键）

## 不一致处理

如果后续阶段 SubAgent 发现本决策与执行实际相矛盾（如 L9 阶段发现数据无法做元分析但 L1 决定为 meta-analysis），主 Agent 必须：
1. 阻断当前阶段
2. 重新评估 L1 决策
3. 更新本决策档案（last_updated + 新增"修订历史"节）
4. 重新派发受影响的下游阶段 SubAgent
```

---

## 3. 决策档案的"消费者-生产者"映射（MA 完整版）

| 消费者阶段 | 必读决策档案 | 用途 |
|---|---|---|
| L7 双人提取（如本任务从 L1 起独立做）| 02 PICO + 01 类型 | 提取字段范围 |
| L8 RoB | 07 数据类型 | RoB 工具选择（含 Metapsy） |
| L9.1 效应量 | **01 类型 + 02 PICO + 07 数据类型 + 08 RoB**（4 个）| 效应量类型 + SE 反算 + unit-of-analysis |
| L9.2 校正 | 09.1 效应量 + 01 类型（心理学判定）| Hedges' g / Hunter-Schmidt 应用决策 |
| L9.3 依赖性 | 09.1 + 07 | 依赖结构 + k 阈值（k < 5 不允许 RVE / 三层）|
| L9.4 模型选择 | 09.1 + 09.3 | FE/RE + τ² 估计器 + HKSJ + k=2-4 决策 |
| L9.5 异质性 | 09.4 + 01（心理学判定）| 95% PI（k < 5 + 心理学场景显式标注）|
| L9.6 子组 | 09.5 + 02 PICO | k ≥ 10 启用 + 预设 vs 事后 |
| L9.9 出版偏倚 | 09.4 + 09.5 + 01（心理学判定）| 心理学补充（p-curve / PET-PEESE / RoBMA）+ k < 10 不可用披露 |
| L10 GRADE | 09 综合 + 08 RoB | GRADE 5 降级 |
| L11 写作 | **01 + 02 + 03 + 09 + 10 + 11**（6 个）| 报告标准 + 章节结构 + 心理学叠加 |
| L12 自评 | **全部 13 类** | AMSTAR 2 / 报告标准合规 |

**关键约束**（W5-1 案例 A）：L1 心理学判定 → L11 SubAgent 必读 decisions/01_type_decision.md → 决定加载 JARS-Quant Table 9。L1 心理学判定缺失 → L11 加载错误报告标准 → 整篇综述方向错误。

---

## 4. 不一致处理流程

如发现 SubAgent 当前任务与决策档案矛盾：
1. SubAgent 立即停止当前任务，写"待主 Agent 仲裁"到 `<阶段>_inconsistency_report.md`
2. 主 Agent 读取冲突报告 + 重新评估上游决策
3. 主 Agent 修订决策档案（last_updated + "修订历史"节）
4. 重新派发 SubAgent

**典型 MA 场景**：
- L1 决定 meta-analysis → L9.1 阶段发现 k = 1（无法合并）→ 阻断 + L1 修订为 systematic-review（仅定性）+ 转 SR Skill
- L1 决定非心理学 → L9.2 阶段发现是心理学量表（BDI 等）→ 阻断 + L1 心理学判定改为 true → 重新派 L11（加载 JARS-Quant）
- L9.4 决定 RE → L9.5 发现 I² > 90% → 阻断 + L9 综合方法改为 SWiM/Popay（不允许合并）

---

## 5. 主 Agent 在 L11 写作前的二次验证

L11 写作 SubAgent 派发前，主 Agent 必须**二次验证**：当前 L11 SubAgent 计划的报告标准与 decisions/01_type_decision.md（含心理学判定）+ decisions/11_reporting_standard.md 一致。

| L1 决策 | L11 必须用的报告标准 |
|---|---|
| meta-analysis + 心理学场景 | APA MARS Table 9（JARS-Quant）+ PRISMA 2020 + 12 处差异 |
| meta-analysis + 非心理学 | PRISMA 2020 + APA MARS（无 12 处差异叠加） |
| meta-analysis + 中文场景 | APA MARS / PRISMA 2020 + GB/T 7714（中英文混合）|

不一致即**阻断**写作派发，主 Agent 必须修订决策档案后重新派发。

---

## 6. 自检（主 Agent 在阶段切换时必查）

- [ ] 当前阶段对应的决策档案是否已被本 SubAgent 必读
- [ ] 决策档案的 last_updated 是否在合理时间窗（避免读到过期决策）
- [ ] 决策档案的 authority 是否为 Decisional（不是 Referential）
- [ ] 决策档案的 downstream_consumers 是否含本阶段（一致性核查）
- [ ] L11 写作前是否已进行报告标准的二次验证（含心理学判定一致性）
- [ ] 心理学判定 → JARS-Quant 加载的因果链已落地

---

**文件结束。本文是机制说明；实例位于用户工作目录的 decisions/ 子目录。**
