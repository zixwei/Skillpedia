<!--
================================================================================
模板：SP1b 注册内容门卡（SP1b_registration_content_card.md）—— G3 对账门家族
================================================================================
性质：本文件是**空白审核产物骨架**，不是实例。主 Agent 在 L3 协议起草完成、承诺清单
  （registration_commitments.yaml）由起草 agent 从协议**同源投影产出**后，拷贝本骨架 →
  据本 run validate-commitments verdict + 承诺清单填入 (a)-(f) → 落盘
  decisions/SP1b_registration_content_card.md → 提交人审签字冻结、随后预注册。
  实例由运行时在 decisions/ 产出（路径不同，不覆盖本模板）。
体例：04a 检索冻结卡（六段骨架 a-f + 结构化决策块同源呈现，锁5 G1 段）。
★★ 本档是 **G3 additive 扩展门 SP1b**（注册内容门，预注册提交前）——独立 main-branch
   run_sp1b，**不进 SP1-SP7 七门语义**（GATES 扩展门族段登记）。preflight 硬门：
   registration_reconcile.py validate-commitments verdict ok:false → exit 2；
   user_signoff.status != signed → exit 1（详见下方门控说明）。
================================================================================
-->
---
decision_id: SP1b_registration_content_card
phase: L3
created: YYYY-MM-DD
last_updated: YYYY-MM-DD
authority: Decisional
# ── 承诺清单 + 机检 verdict 指针（G3 additive）──
commitments_file: registration_commitments.yaml           # 承诺清单（协议起草 agent 同源投影，非人手挑）
commitments_verdict: registration_commitments_verdict.json # validate-commitments 机检 verdict（preflight 硬门读它）
# ── G1 结构化决策块 additive（同源呈现；对 SP1b 为【可选增强】，run_sp1b 不硬性依赖 hash）──
# run_sp1b 硬门 = validate verdict(ok) + 签核软门(user_signoff.status)；question_hash/证据 exists 为可选增强，
# 缺失不阻断 SP1b（设计规格 §6：G1 增强校验对 SP1b 为可选，不作硬前提）。
decision_block: SP1b_registration_content_card.decision_block.json
question_hash: PENDING          # 顶层 = sha256(canonical(块))；签核助手 signoff_ask.py emit 时回填（可选增强）
presented_via: <pending>        # terminal|card|both；record 回填
evidence_opened: <pending>      # true|false；record 回填
upstream_dependencies:
  - L3_protocol_draft（协议核心承诺来源；registration_commitments.yaml 从此结构化投影）
  - 00_选题背景与定靶（kickoff 对账 section 的定靶要求来源）
downstream_consumers:
  - 预注册提交 / 正式注册（承诺冻结后方可提交）
  - SP6b 注册↔Methods 对账门（本清单 = 对账的注册侧 SSOT）
user_signoff:
  status: pending
  signoff_point: SP1b
  by: <签核人>
  date: <ISO 日期>
  decision: <一句话拍板，如"承诺清单完备、四项 P0 非占位、干预类型降级已确认，冻结预注册">
  presented_question: <pending> # record 回填：实际呈现给人的问题快照
  rework_reason: <仅 rejected 时填，如"search_sources 缺 PsycINFO，补齐重投影">
---

# 注册内容门 — <项目名>（SP1b）

> 待 <姓名> 签字冻结｜冻结日期：<填写>｜**冻结后改承诺须走变更时点门（amendment 或记入 deviations 账本）**

## (a) 这道门守什么关（先读一句）

这是**预注册提交前的承诺冻结点**：把"主合成模型是什么、主结局是什么、哪些调节是预设的哪些是探索性的、纳排边界"这些**将写进注册平台、日后要被拿来对账**的核心承诺钉死。实战教训是——注册写了"三水平主模型"，终稿却降级成两水平，一路走到投稿都没被对上账，甚至写出"no amendments"。这道门就是让"你注册时到底承诺了什么"变成一份**结构化、可机读、日后能逐字段对账**的清单，而不是散落在协议草稿里凭记忆比对。（本段是背景导语，不设硬门。）

> 下面 **块 A→C 是这道门给你的证据面**：(b) AI 做了什么（从协议**同源投影**出承诺清单 + 跑 validate-commitments 机检）、(c) 红黄绿硬检查（schema 完备 + P0 四项非占位 + kickoff 三态齐 是二元硬门，由 validate-commitments verdict 算）、(d) 本门专属证据（承诺清单 + kickoff 对账表）都在这里；看完证据，跳到 **(e) 你要拍板**。

## 块 A：P0 四项核心承诺（主模型/主结局/调节层级/纳排 —— 载荷权重最高）

> 投影自 `registration_commitments.yaml`（协议起草 agent 从 L3 协议**同源产出**，非人手挑）。四项标 **P0**：任一占位 → validate-commitments `p0_all_filled:false` → 硬门 fail。

| schema_field（PRISMA-P） | 承诺（value） | P0 | 是否占位 |
|---|---|---|---|
| `primary_synthesis_model`（15a 合成方法） | <如 three-level random-effects model + HKSJ; Hedges g> | ✅ | <✓非占位/✗> |
| `primary_outcome`（13 结局） | <如 differentiation/granularity index change (NED Family-I primary)> | ✅ | <✓/✗> |
| `moderator_hierarchy`（15b/15d 调节层级） | <prespecified: …; exploratory: …> | ✅ | <✓/✗> |
| `eligibility`（8a/8b PICOS 纳排） | <PICOS: …> | ✅ | <✓/✗> |

## 块 B：全字段 schema 完备性（含检索源 —— ④ PsycINFO 类偏离能被浮现的前提）★人审核心★

> 承诺清单 = 注册平台字段 schema（PROSPERO 22 / PRISMA-P 17）的**机读投影**，**不是手挑四项**。P1 字段缺失 → WARN（不硬拦）；但 `search_sources` 缺失会让检索源偏离（如 PsycINFO 缺失）在 SP6b 对账时**结构上抓不到**——故强烈建议填全。这正是"schema 投影 vs 手挑清单"的必要性：手挑主模型/主结局/调节层级/纳排四项**连 `search_sources` 字段都没有**，检索源偏离无从浮现。

| schema_field | 承诺（value） | P0 | 在场 |
|---|---|---|---|
| `search_sources`（9 检索源） | <["PsycINFO", "MEDLINE/PubMed", "Web of Science", …]> | — | <✓含 PsycINFO/✗> |
| `effect_metric`（12/15 效应量度量） | <Hedges g (SMD/SMCR/SMCC)> | — | <✓/✗> |
| `sensitivity_plan`（15c 敏感性计划） | <LOO; estimator; …> | — | <✓/✗> |
| `pb_plan`（16 发表偏倚计划） | <Egger/PET-PEESE/p-uniform*, k>=10> | — | <✓/✗> |
| `rob_tool`（14 RoB 工具） | <RoB2 (RCT) / ROBINS-I (NRSI)> | — | <✓/✗> |

**机检结果（validate-commitments verdict 摘要，preflight 硬门另算不靠手勾）**：
`schema_complete` = <true/false> · `p0_all_filled` = <true/false>（缺项：<p0_missing>）· `search_sources_present` = <true/false> · `kickoff_present` = <true/false> · `kickoff_unpresented_downgrades` = <[] / 非空即 fail>

## 块 C：kickoff 对账 section（定靶要求逐条：履行/降级/推迟 —— 降级必须显式呈现）

> 折叠进本门（不做独立仪式）。用户定靶文档（`00_选题背景与定靶.md`）里的每条要求，标 `disposition` 三态之一。**降级/推迟必须 `presented: true`**（呈现给你）；有 `downgraded/deferred` 但 `presented:false` → validate `kickoff_unpresented_downgrades` 非空 → 硬门 fail。

| 定靶要求（requirement） | 出处 | 处置（disposition） | 降级到/理由 | 已呈现 |
|---|---|---|---|---|
| <如 把【干预类型】做成核心调节变量> | <00_选题背景与定靶.md:28> | <fulfilled/downgraded/deferred> | <如 exploratory (S3/H4, k-limited)；k=13、干预 5 类结构性欠功效> | <true/false> |
| <如 检索后尽早核实真实 k> | <…:23> | <deferred> | <用户本人选"等题录齐一次筛"> | <true/false> |
| <如 三水平随机效应 + 预注册 + PRISMA 全流程> | <…质量标准> | <fulfilled> | — | — |

## (e) 你要拍板（源自结构化决策块，非本档手写）

> 本段是 `SP1b_registration_content_card.decision_block.json` 的**散文视图**——判断点的唯一源头是那个块，
> 这里只把它讲成人话。签核助手 `signoff_ask.py emit` 从**同一个块**生成 AskUserQuestion 提问。
> 判断点内容按本 run 实际裁剪。

**判断点 1 · 承诺清单冻结**
- 我请你定的是：**这份承诺清单如实反映你要预注册的协议吗**、接不接受冻结并预注册。
- 为什么得你来：字段完备/P0 占位/降级是否呈现是脚本能算的；但"这四项承诺本身对不对、清单写全了没"得你这个定题的人拍。
- 选「接受冻结」→ 冻结清单、预注册，此后改承诺须走变更时点门；选「打回改清单」→ 退回 L3 补齐/改正（如 P0 占位、search_sources 缺失），validate 重跑通过后重签。
- 证据（点开看）：`decisions/registration_commitments.yaml` + `decisions/registration_commitments_verdict.json` + 本档块 A/B/C。
- Agent 建议：**接受冻结**（机检 ok:true 时）——这是基于清单结构完备的知情建议，不替你签。

**判断点 2 · kickoff 降级确认**（按本 run 裁剪；无降级项时删）
- 我请你定的是：kickoff 里被标为**降级/推迟**的定靶要求（如干预类型→exploratory），你确认接受吗。
- 为什么得你来：降级是方法学性的（k 有限/功效不足），但"认不认这个降级、要不要坚持原承诺"是载荷判断——降级必须摆到你面前。
- 选「确认降级」→ 处置入 commitments，后续 Methods/终稿须与此一致；选「坚持原承诺」→ 退回重做设计或补功效论证。
- 证据（点开看）：本档块 C kickoff 对账表。

> **每个判断点自带"先打开审核文档再定"出口**（块 `open_audit_option: true`）：选它 = 你要先下钻看证据，**不算签**，签核助手会重新发问。打回自由同理，随时可退。

## (f) 签核块（由签核助手 record 回填，勿手填）

> ⚠ **不要在这里手动打勾、也不要手写 `user_signoff.status: signed`。** 本门签核只能经
> `signoff_ask.py --gate-file SP1b_registration_content_card.md record ...` 写入。
> （SP1b 的 question_hash 校验为可选增强，run_sp1b 不硬性依赖；但签核仍须走 record 通道，agent 不许手写 signed。）

- 签核状态：见 frontmatter `user_signoff.status`（record 前恒为 `pending`）
- 判断点 1（承诺清单冻结）裁决：_（record 回填）_
- 判断点 2（kickoff 降级确认）裁决：_（record 回填）_
- 签核人 / 日期 / 一句话决定：_（record 回填 `by` / `date` / `decision`）_
- 硬门自检（**preflight 另算，不靠手勾**）：validate-commitments `ok:true`（schema 完备 · P0 四项非占位 · search_sources 在场 · kickoff 三态齐、无未呈现降级）

<!-- ── 签核点门控说明（本档是 SP1b 注册内容门，G3 additive 扩展门）─────────────
  本档 user_signoff.signoff_point = SP1b。preflight 语义（设计规格 §6，run_sp1b 独立 main-branch）：
    判定顺序恒 缺文件(3) > 硬检查(2) > 签核(1) > PASS(0)（与 SP1-SP7/L12.5 同一不变量）。
    · 缺卡 / 缺 registration_commitments.yaml / 缺 verdict → exit 3
    · validate-commitments verdict `ok:false`（schema 不全 / P0 占位 / search_sources 缺 / kickoff 未呈现降级）→ exit 2
    · user_signoff.status != signed（pending/缺失/rejected）→ exit 1
    · 全过 → exit 0（放行预注册提交）
  run_sp1b **不进 GATES/HARD_CHECKS dict、不走 run_gate/evaluate_artifact**（完全隔离于 SP1-SP7，如 L12.5 隔离范式）。
  硬约束先于软评：承诺清单结构完备（validate ok）是二元硬门，先于"承诺内容合不合理"的软审。
  命令：python signoff_preflight.py --decisions-dir decisions/ --gate SP1b
-->
