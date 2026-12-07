<!--
================================================================================
模板：变更时点门卡（change_point_card.md）—— G3 对账门家族
================================================================================
性质：本文件是**空白审核产物骨架**，不是实例。**注册后承诺发生变更时当场**（不等 SP7 秋后
  算账）拷贝本骨架 → 填入变更详情（field / 原承诺 / 变更后 / 发生时点 when_gate）→ 落盘
  decisions/change_point_<field>_<when_gate>.md → 人审二选一（amendment vs deviation）→
  record 后据裁决**写入 deviations_ledger.yaml 一条 entry**（shape 见设计规格 §4.3）。
  一次变更一张卡；多次变更多张卡（文件名带 field/when_gate 区分，不覆盖）。
体例：04a 六段骨架 a-f + 结构化决策块同源呈现。
★★ 本档是 **G3 additive 变更时点门**——承诺变更的**当场归档**决策面。它本身不是编号 SP 门、
   不单独进 preflight exit-code；其产物 deviations_ledger.yaml 由 **SP6b 对账门**消费
   （SP6b 反向强制"有偏离必须有 ledger 覆盖"）。核心不变量：变更**当场**归档，绝不等 SP7。
================================================================================
-->
---
decision_id: change_point_card
phase: <变更发生的时点，如 SP5>
created: YYYY-MM-DD
last_updated: YYYY-MM-DD
authority: Decisional
# ── 变更归档产物指针（G3 additive）──
ledger_file: deviations_ledger.yaml       # 本卡 record 后写入的偏离账本（一条 entry，shape=设计规格 §4.3）
changed_field: <field>                     # 变更的 schema key，如 primary_synthesis_model
when_gate: <when_gate>                      # 变更发生的门/时点，如 SP5
# ── G1 结构化决策块 additive（同源呈现）──
decision_block: change_point_card.decision_block.json
question_hash: PENDING          # 顶层 = sha256(canonical(块))；签核助手 emit 回填（可选增强）
presented_via: <pending>        # terminal|card|both；record 回填
evidence_opened: <pending>      # true|false；record 回填
upstream_dependencies:
  - registration_commitments.yaml（被变更的注册承诺 SSOT）
  - <变更触发的决策档，如 decisions/09_synthesis_decision.md / 09.4_audit.md>
downstream_consumers:
  - deviations_ledger.yaml（本卡产物；SP6b 对账门消费——偏离覆盖检测）
  - 终稿 "Deviations from the registered protocol" 小节（deviation-declared 路径的承接位置，T1 U-06 写）
user_signoff:
  status: pending
  signoff_point: change-point       # G3 变更时点门（非编号 SP；不进 SP1-SP7 preflight 真值表）
  by: <签核人>
  date: <ISO 日期>
  decision: <一句话拍板，如"分析后降级 → 记入 deviations 账本，终稿 Deviations 小节承接">
  presented_question: <pending>
  rework_reason: <仅 rejected 时填>
---

# 变更时点门 — <field> 于 <when_gate> 变更（<项目名>）

> 待 <姓名> 当场裁定｜裁定日期：<填写>｜**变更当场归档，不等 SP7 秋后算账**

## (a) 这道门守什么关（先读一句）

这是**注册承诺变更的当场归档点**：注册后只要有一个核心承诺变了（比如 SP5 把三水平主模型降级成两水平），**当下就停一步**，决定这个变更走哪条路——是"检索/提取前的变更，还来得及提交注册 amendment"，还是"分析后的变更，只能如实记入 deviations 账本、终稿列出"。实战病根就是没有这道门：变更悄悄发生、无人归档，一路走到终稿还写着"no amendments"，注册说 A 实际做 B 却无处对账。这道门把"改了"这件事**当场**变成一条可追溯的账本记录。（本段是背景导语，不设硬门。）

> 下面 **块 A→B 是这道门给你的证据面**：(b)(d) 变更详情（改了哪个 field、原承诺 vs 变更后、发生在哪个时点）、(c) 时点规则（amendment vs deviation 由变更发生的时点决定）都在这里；看完，跳到 **(e) 你要拍板**。

## 块 A：变更详情（改了什么）

| 项 | 内容 |
|---|---|
| 变更字段（schema key） | <如 `primary_synthesis_model`> |
| 原注册承诺 | <如 three-level random-effects model（registration_commitments.yaml 值）> |
| 变更后实际 | <如 two-level RE（post 单 ES/study 主分析）；three-level 降为敏感性> |
| 发生时点（when_gate） | <如 SP5 模型定档时> |
| 佐证/理由 | <如 k=13<20；σ²within=0 佐证三水平无增信息> |
| 触发决策档 | <如 decisions/09.4_audit.md> |

## 块 B：时点规则（amendment vs deviation 由"何时变"决定，衔接 L2 §2.4）

> 规则不是选气氛，是看变更**发生在流程哪一步**（衔接 `L2-protocol-registration.md §2.4` 注册后修订规则）：

- **检索/提取前变更** → 还能进注册册 → **提交 amendment**（向平台提交修订、标日期）。`resolution: amendment`。
- **分析后变更**（数据已见、结果已出）→ 不能再改注册册 → **记入 deviations 账本 + 终稿 Deviations 小节如实列出**。`resolution: deviation-declared`。

> **关键**：无论走哪条，本卡 record 后都写一条 `deviations_ledger.yaml` entry（含 `field/change/when_gate/resolution/rationale/manuscript_disclosure`）。SP6b 对账门会核："终稿相对注册的偏离，是否都有 ledger 条目覆盖 + Deviations 小节承接"——没覆盖的偏离 → SP6b HARDFAIL。

## (e) 你要拍板（源自结构化决策块，非本档手写）

> 本段是 `change_point_card.decision_block.json` 的散文视图——判断点唯一源头是那个块，签核助手
> `signoff_ask.py emit` 从同一块生成 AskUserQuestion 提问。

**判断点 1 · 变更归档二选一**
- 我请你定的是：承诺 **<field>** 在 **<when_gate>** 变了，这个变更走 **提交 amendment** 还是 **记入 deviations 账本**。
- 为什么得你来：时点规则（前/后）机器能标，但"这次变更算方法学优化还是偏离、要不要向平台提交修订"是你对研究完整性的判断——且必须**当场**定，不能拖到 SP7。
- 选「提交 amendment」→ 检索/提取前变更，提交注册修订，ledger 记 amendment；选「记入偏离账本」→ 分析后变更，记入 ledger（deviation-declared）+ 终稿 Deviations 小节承接。
- 证据（点开看）：`decisions/registration_commitments.yaml`（原承诺）+ 块 A 变更详情 + <触发决策档>。

> **"先打开审核文档再定"出口 + 打回自由**同 04a（`open_audit_option: true`）：下钻不算裁定。

## (f) 签核块（由签核助手 record 回填，勿手填）

> ⚠ **不要手写 `user_signoff.status: signed`。** 经 `signoff_ask.py --gate-file change_point_card.md record ...`
> 写入；record 后据裁决**写 `deviations_ledger.yaml` 一条 entry**（`resolution` = amendment | deviation-declared）。

- 签核状态：见 frontmatter `user_signoff.status`（record 前恒为 `pending`）
- 判断点 1（变更归档二选一）裁决：_（record 回填：amendment / deviation-declared）_
- 签核人 / 日期 / 一句话决定：_（record 回填 `by` / `date` / `decision`）_
- 归档自检：ledger entry 已写（`field`/`change`/`when_gate`/`resolution`/`rationale`/`manuscript_disclosure` 齐）· deviation-declared 时终稿承接位置已指定

<!-- ── 门控说明（本档是 G3 变更时点门，非编号 SP 门）───────────────────────────
  本档不单独进 preflight exit-code 真值表（signoff_point=change-point，非 SP1-SP7/SP1b/SP6b）。
  其强制是【间接】的：本卡 record → 写 deviations_ledger.yaml entry → SP6b 对账门 reconcile
    检测"终稿偏离是否都有 ledger 覆盖"，未覆盖偏离 → SP6b HARDFAIL（exit 2）。
  故本门的价值 = 让"承诺变更"当场留痕成 ledger 条目，使 SP6b 有据可对——治实战病根 F-N3
    （实战当时无 deviations_ledger，变更无处归档、无处对账）。
  核心纪律：变更**当场**开卡归档，不等 SP7；一次变更一张卡（文件名带 field/when_gate 区分）。
-->
