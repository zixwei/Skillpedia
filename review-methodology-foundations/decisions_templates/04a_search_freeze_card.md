<!--
================================================================================
模板：04a 检索冻结卡（04a_search_freeze_card.md）—— SP1 签核点产物
================================================================================
性质：本文件是**空白审核产物骨架**，不是实例。主 Agent 在 L4 检索式定稿 + 种子召回 100% 后
  拷贝本骨架 → 填入真实检索式/种子/纳排 → 落盘 decisions/04a_search_freeze_card.md → 提交人审签字冻结。
  实例由 S6/S8 运行时在 decisions/ 产出（路径不同，不覆盖本模板）。
体例：13c §3 检索冻结卡（块 A 检索式 / 块 B 种子召回测试 / 块 C 纳排标准）。
★★ 本档是 7 签核点之一（SP1 检索+纳排冻结）。user_signoff 非 signed 时
   preflight 阻断对应下游 L5+L6（锁3 §3.4 / 锁5）。冻结后改检索式需重跑全流程。
================================================================================
-->
---
decision_id: 04a_search_freeze_card
phase: L4
created: YYYY-MM-DD
last_updated: YYYY-MM-DD
authority: Decisional
# ── G1 结构化决策块 additive（锁3 additive · 设计规格 §4/§10；全 additive，不改 user_signoff 三态语义）──
# 单一源头：本门判断点写在 <basename>.decision_block.json，gate(e)段散文与 AskUserQuestion payload 同出此源、hash 锁源。
# 运行时：主 Agent 拷 04a_search_freeze_card.decision_block.template.json → 去掉 .template → 据本 run 数据改判断点内容 → 签核助手 emit 回填 question_hash。
decision_block: 04a_search_freeze_card.decision_block.json   # 顶层：块指针（相对本 decisions/ 目录）
question_hash: PENDING          # 顶层 = sha256(canonical(块))；签核助手 signoff_ask.py emit 时回填，勿手填/勿手改
presented_via: <pending>        # 顶层：terminal|card|both；签核助手 record 回填（勿手填）
evidence_opened: <pending>      # 顶层：true|false；record 回填（人是否打开过审核文档下钻）
upstream_dependencies:
  - 04_search_strategy（检索式来源）
  - 02_research_question（PICO → 纳排标准）
downstream_consumers:
  - L5_search_execution_subagent（冻结后方可放量检索）
  - L6_screening_subagent（纳排标准冻结后方可筛选）
user_signoff:
  status: pending
  signoff_point: SP1
  by: <签核人>
  date: <ISO 日期>
  decision: <一句话拍板，如"种子召回 100% + 纳排无歧义，冻结放量">
  presented_question: <pending> # record 回填：实际呈现给人的问题快照（呈现记录，锁3 additive）
  rework_reason: <仅 rejected 时填，如"种子漏 Lee2022，补同义词重测">
---

# 检索冻结卡 — <项目名>（SP1）

> 待 <姓名> 签字冻结｜冻结日期：<填写>｜**冻结后改检索式需重跑全流程**

## (a) 这道门守什么关（先读一句）

这是检索的**冻结点**：把"去哪些库、用什么词、纳谁排谁"钉死。钉死之后放量检索、筛选才开始跑——**冻结后再改检索式，前面全部重来**。所以这一关不是走形式，是你在替整篇综述的"证据地基"背书：地基漏了一块，后面盖得再好也是缺的。（本段是背景导语，不设硬门。）

> 下面 **块 A→C 是这道门给你的证据面**：(b) AI 做了什么（跑了检索式定稿 + 种子召回 + PRESS）、(c) 红黄绿硬检查（块 B 的种子召回率 = 100% 是二元硬门）、(d) 本门专属证据（三块表）都在这里；看完证据，跳到 **(e) 你要拍板**。

## 块 A：检索式（逐库，PRISMA-S 可复现）

| 库 | 检索式（完整） | 字段限制 | 命中数 | 检索日期 |
|---|---|---|---|---|
| <Web of Science> | <TS=(...)> | <TS> | <填写> | YYYY-MM-DD |
| <PsycINFO> | <SU.EXACT(...)> | <SU> | <填写> | YYYY-MM-DD |
| <CNKI 知网> | <主题=(...)> | <主题> | <填写> | YYYY-MM-DD |
| <OpenAlex/S2 补> | <...> | — | <填写> | YYYY-MM-DD |

## 块 B：种子召回测试（known-item testing）★人审核心★

> 已知必中的 N 篇标杆文献，检验当前检索式是否都能捞到（须含本领域奠基 + 新近高引 + 中文各覆盖，≥5 篇）。

| 种子文献 | 应在哪库 | 是否被检出 | 若漏，原因 |
|---|---|---|---|
| <Smith 2019 (领域奠基)> | <WoS/PsycINFO> | <✓/✗> | <填写> |
| <Zhang 2021 (中文核心)> | <CNKI> | <✓/✗> | <填写> |
| <Lee 2022 (新近高引)> | <WoS> | <✓/✗> | <填写> |

- 召回率 = 命中种子 / 总种子 = <X/N>
- **判定**：召回率 < 100% → 检索式有漏，补同义词后重测，**不得冻结**

## 块 C：纳入排除标准（PICO 锁定）

| 维度 | 纳入 | 排除 |
|---|---|---|
| P 参与者 | <填写> | <填写> |
| I 干预/暴露 | <填写> | <填写> |
| C 对照 | <填写> | <填写> |
| O 结局 | <填写> | <填写> |
| 设计 | <填写> | <填写> |
| 语言 | <中/英> | <其他> |

## (e) 你要拍板（源自结构化决策块，非本档手写）

> 本段是 `04a_search_freeze_card.decision_block.json` 的**散文视图**——判断点的唯一源头是那个块，
> 这里只把它讲成人话。签核助手 `signoff_ask.py emit` 从**同一个块**生成 AskUserQuestion 提问，
> `question_hash` 锁源保证"你在终端看到的问题"与"这里印的问题"逐字同源（设计规格 §3 核心不变量）。
> 判断点内容按本 run 实际裁剪（如无边界设计争议，判断点 2 由 emit 时据实删）。

**判断点 1 · 检索冻结**
- 我请你定的是：**种子召回 100% + PRESS 已过，接不接受把当前检索策略冻结**、放行放量检索与筛选。
- 为什么得你来：召回率和 PRESS 是清单能算的；但"种子集是否真代表这个领域的边界、有没有漏掉某个子方向"得你这个懂领域的人拍——机器不知道你心里那几篇奠基文献。
- 选「接受冻结」→ 冻结检索式、放行 L5+L6，此后改式需重跑全流程；选「打回改式」→ 退回 L4 补同义词/改检索式重测。
- 证据（点开看）：`decisions/04_search_strategy.md` + 本档块 B 种子召回表。
- Agent 建议：**接受冻结**（种子 100% + PRESS 过时）——这是基于流程状态的知情建议，不替你签。

**判断点 2 · 纳排边界**（按本 run 裁剪；无边界争议时删）
- 我请你定的是：**非 RCT 的准实验设计（单组前后测）要不要纳入**本 MA。
- 为什么得你来：放宽设计能多纳研究但引入选择偏倚；机器能标出哪些是准实验，但"这个 MA 要不要这类证据"是你的研究问题边界。
- 选「仅 RCT」→ 样本更纯、纳入研究数更小；选「纳准实验」→ 进敏感性层、RoB 标设计风险；选「打回细化」→ 回 02/04 细化 PICO。
- 证据（点开看）：`decisions/02_research_question.md`。

> **每个判断点自带"先打开审核文档再定"出口**（块 `open_audit_option: true`）：选它 = 你要先下钻看证据，**不算签**，签核助手会重新发问。打回自由同理，随时可退。

## (f) 签核块（由签核助手 record 回填，勿手填）

> ⚠ **不要在这里手动打勾、也不要手写 `user_signoff.status: signed`。** 本门签核只能经
> `signoff_ask.py --gate-file 04a_search_freeze_card.md record ...` 写入——它校验答案与块对应后，
> 回填下面裁决 + frontmatter 三字段（`presented_via`/`evidence_opened`/`presented_question`）+ 时刻。
> 手写会被 preflight 三字段完备校验判为"签了但记录不全 = 没真按流程签"（exit 1）。

- 签核状态：见 frontmatter `user_signoff.status`（record 前恒为 `pending`）
- 判断点 1（检索冻结）裁决：_（record 回填）_
- 判断点 2（纳排边界）裁决：_（record 回填）_
- 签核人 / 日期 / 一句话决定：_（record 回填 `by` / `date` / `decision`）_
- 硬门自检（**preflight 另算，不靠手勾**）：种子召回率 = 100%（块 B）· 检索式逐库可复现含检索日期（块 A，PRISMA-S Item 7/14/15）· PICO 无歧义、字段齐（块 C）

<!-- ── 签核点门控说明（本档是 SP1 真签核门）─────────────────────────────────
  本档 user_signoff.signoff_point = SP1。preflight 语义（锁3 §3.3/§3.4，给 S6 实现）：
    下游 L5 检索执行 / L6 筛选启动前，读本档 → 解析 user_signoff.status →
    非 `signed`（pending/缺失/rejected）即 exit≠0 / 拒绝执行（阻断 L5+L6）。
    rejected → 阻断 + 触发检索式重做（补同义词重测后新版 status 重置 pending）。
  硬约束先于软评：种子召回率<100% 是二元 fail，先于"纳排是否合理"的软审。
-->
