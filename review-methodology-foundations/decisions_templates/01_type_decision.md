<!--
================================================================================
模板：01 综述类型/路径决策（01_type_decision.md）
================================================================================
性质：本文件是**空白决策档案骨架**，不是决策实例。主 Agent 在 L1 完成后
  拷贝本骨架 → 填入真实结论 → 落盘到用户工作目录 decisions/01_type_decision.md。
  实例由 S6/S8 运行时在 decisions/ 产出（路径不同，不覆盖本模板）。
体例：遵 decision-provenance.md §2（决策结论 / 依据 / 上下游 / 校验）。
SR/MA 共用：本档 SR L1 与 MA L1 同名同义；联合路径 SR 产、MA 只读复用（锁4 N-1/N-2）。
================================================================================
-->
---
decision_id: 01_type_decision
phase: L1
created: YYYY-MM-DD
last_updated: YYYY-MM-DD
authority: Decisional
upstream_dependencies:
  - 用户输入 / 阶段 0（L1 是入口，通常无上游决策）
downstream_consumers:
  - L4_search_strategy_subagent（SR）
  - L6_screening_subagent
  - L7_extraction_subagent
  - L9.1_effect_size_subagent（MA，必读 01）
  - L9_synthesis_subagent（含全部 L9 子阶段）
  - L11_reporting_subagent（心理学判定 → JARS-Quant 加载）
  - L12_self_assessment_subagent
# ── G5 additive（保字段砍报表 · 禁自证已读；蓝图 §5-G5 / 设计规格 §2.4）──
#   required_readings = 本阶段「规定应读」的机读声明（供未来审计留数据），是**声明性**的（该读什么），
#   不是**自证性**的（agent 声称读了——R3 实测该自证已被攻破）。阅读保障不靠本字段，靠 LAUNCH-DIGEST
#   （启动即必读，覆盖 LIFECYCLE/TERMINOLOGY/AI-FAILURE 三件套载荷）+ 派发 prompt 复制块的构造性保证。
#   差异表渲染（规定必读 vs 实际被读）延期 v2 账本。preflight 只一行 WARN 计数（`--gate readings`）。
required_readings:
  - SSOT-REVIEW-TYPES.md            # L1 综述类型决策树
  - LAUNCH-DIGEST.md                # 启动即必读（三件套载荷摘要 + 前沿条款）
user_signoff:
  status: pending
  signoff_point: "—（本档非 7 签核点之一；user_signoff 仅为 schema 统一占位，preflight 不在本档 gate signed 状态）"
  by: <签核人>
  date: <ISO 日期>
  decision: <一句话拍板>
  rework_reason: <仅 rejected 时填>
---

# L1 综述类型/路径决策

## 决策结论

- **综述类型**：<填写：meta-analysis / systematic-review / scoping / ...>
- **路径选择**：<填写：combined_with_sr（联合 SR L1-L8 + MA L9-L12）/ standalone（独立 MA L9-L12，用户已自行完成 L1-L8）>
- **心理学判定**：<填写：true / false>（关键 — 决定 L11 是否加载 JARS-Quant Table 9 + 12 处差异）

## 关键决策字段（结构化）

```yaml
review_type: <meta-analysis / systematic-review>
path: combined_with_sr / standalone   # 区分联合入口 vs 独立 MA 入口（关键判别字段）
mode: strict / learning
psychology_context: true / false   # 触发词：心理学构念 / 量表 / APA / JARS / 复制危机 / Big Five / 等
chinese_context: true / false
data_types: <来自 07 数据类型决策档案>
synthesis_method: FE / RE / RVE / three-level / MASEM
reporting_standard: <APA-JARS-Quant-Table-9 + PRISMA-2020 + 12-处差异（心理学）/ 仅 PRISMA-2020（非心理学）>
```

> ★ `path` 字段是独立 MA 入口的判别依据：`standalone` 时主 Agent 须确认 `01/02/07/08`
>   均已由本入口引导填好（缺则 preflight 阻断 L9.1，锁3 §3.2 / 锁1 BK-1）。

## 决策依据

- <填写：输入信号 1，如已读 SSOT-REVIEW-TYPES 判定为元分析>
- <填写：输入信号 2，如 4 项判定矩阵结果 4/4>

## 上下游依赖

- **上游**：<无 / L1 是入口>
- **下游必读本档**：L9 全部 SubAgent / L11 SubAgent / L12 SubAgent（独立 MA 入口下，L9.1 必读本档作 is_psychology 等外部决策标志来源）

## 决策校验

<!-- G5（禁自证已读，R3 实锤）：已删除原「[ ] 已读 SSOT-X」三行自证式勾选栏——实战审计实测
     此类自勾已被攻破（本档 decisions/01 曾出现虚假「[x] 已读 SSOT-LIFECYCLE-12-PHASES」，
     而 99 份 transcript 中该文件零访问）。「规定应读什么」见 frontmatter `required_readings`（声明性机读字段）；
     阅读保障走 LAUNCH-DIGEST（启动即必读）+ 派发复制块的构造性保证（内容进 prompt，不靠 agent 自证）。
     下列仅保留可客观核验的决策校验项。 -->
- [ ] `path` 字段已明确（combined_with_sr / standalone）
- [ ] 决策依据已记录
- [ ] **心理学判定与 L11 报告标准一致**（关键）

## 修订历史（仅当 last_updated ≠ created 时）

- YYYY-MM-DD：<修订内容> + <理由>

<!-- 签核点说明：本档非 7 签核点之一。frontmatter 的 user_signoff 仅为 schema 统一占位，
     preflight 不在本档 gate `signed` 状态。本档的「存在性 + 填写完整性」才是 MA 入口/下游必读门
     （独立 MA 入口缺 01 → preflight 阻断 L9.1），但不施加 user_signoff signed-gate。 -->
