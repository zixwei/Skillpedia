<!--
================================================================================
模板：06a 筛选签核门（06a_screening_signoff.md）—— SP2 签核点伴生 markdown
================================================================================
性质：本文件是**空白审核产物骨架**，不是实例。
  锁5 澄清段（S6B 2026-06-23，用户授权）：SP2 落盘产物是 CSV 队列
  `L6_human_review_queue.csv`（写回 `screening_final.csv`），CSV 装不下 YAML
  frontmatter。故 SP2 的 user_signoff 由本**伴生 markdown 签核门**承载——
  CSV 仍是工作队列，本档持签核 + κ 仪表摘要 + 指向队列 CSV。
  preflight 读本档 user_signoff.status（与 SP1/SP3/SP5/SP6 同构，markdown frontmatter）。

  主 Agent 在 L6 双盲筛选 + κ 算完后：拷贝本骨架 → 填 κ 仪表/分歧统计 →
  落盘 decisions/06a_screening_signoff.md → 提交人审签字（仲裁分歧后冻结 screening_final）。
  实例由 S6/S8 运行时在 decisions/ 产出（路径不同，不覆盖本模板）。
体例：仿 04a/07a；κ 仪表内容生成规则由本轮 EXTRACTION-CALIBRATION-PROTOCOL.md 规定，
  本档只建 frontmatter + 骨架 + 指向它，不写校准协议内容。
★★ 本档是 7 签核点之一（SP2 筛选分歧/抽样）。user_signoff 非 signed 时
   preflight 阻断对应下游 L7 提取（锁3 §3.4 / 锁5）。
================================================================================
-->
---
decision_id: 06a_screening_signoff
phase: L6
created: YYYY-MM-DD
last_updated: YYYY-MM-DD
authority: Decisional
# ── 硬检查指针（additive，S6B 设计；preflight 据此定位 κ JSON）─────────────
# kappa_json: 指向 compute_kappa_icc.R --mode screening 产的筛选一致性 JSON
#   （含顶层 overall_verdict）。SP2 硬检查 = overall_verdict != "block"（κ<0.40→block）。
#   路径相对本 decisions/ 目录解析；也可用 preflight CLI --json 覆盖。
kappa_json: ./L6_kappa_screening.json
# ── 全文层 κ 指针（U-16 additive；全文筛=双人，preflight SP2 起步 WARN、SR SKILL 升硬点后 FAIL）──
# fulltext_kappa_json: ./L6_kappa_fulltext.json   # 缺则 WARN 起步（设计规格 §7.5/§11）
# ── G1 结构化决策块 additive（锁3 additive · 设计规格 §4/§10；全 additive，不改 user_signoff 三态语义）──
# 单一源头：本门判断点写在 <basename>.decision_block.json，gate(e)段散文与 AskUserQuestion payload 同出此源、hash 锁源。
# 运行时：主 Agent 拷 06a_screening_signoff.decision_block.template.json → 去 .template → 据本 run 数据改判断点 → 签核助手 emit 回填 question_hash。
decision_block: 06a_screening_signoff.decision_block.json    # 顶层：块指针（相对本 decisions/ 目录）
question_hash: PENDING          # 顶层 = sha256(canonical(块))；签核助手 emit 时回填，勿手填/勿手改
presented_via: <pending>        # 顶层：terminal|card|both；record 回填（勿手填）
evidence_opened: <pending>      # 顶层：true|false；record 回填（人是否打开过审核文档下钻）
upstream_dependencies:
  - 06_screening_dual（双盲筛选决策 + 仲裁）
  - L6_human_review_queue.csv（分歧/抽样工作队列）
downstream_consumers:
  - L7_extraction_subagent（screening_final 冻结后方可提取）
user_signoff:
  status: pending
  signoff_point: SP2
  by: <签核人>
  date: <ISO 日期>
  decision: <一句话拍板，如"κ=0.82 达标 + 分歧已仲裁，冻结 screening_final 放行 L7">
  presented_question: <pending> # record 回填：实际呈现给人的问题快照（呈现记录，锁3 additive）
  rework_reason: <仅 rejected 时填，如"κ=0.38<0.40，纳排标准歧义，改 prompt 重筛">
---

# 筛选签核门 — <项目名>（SP2）

> 双盲筛选一致性 + 分歧仲裁的签核冻结档。CSV 队列在 `L6_human_review_queue.csv`，
> 本档持签核标记 + κ 仪表摘要。**仲裁分歧 + 签字后方可冻结 screening_final 进 L7。**

## (a) 这道门守什么关（先读一句）

这是筛选的**定稿点**：哪几篇文献进下一步（提取），哪几篇被排除，在这里钉死。两位筛选员各自独立筛、机器算了他们意见有多一致（κ）；但**一致 ≠ 一定对**——两人可能用同一套错口径一致地筛错。所以这一关你要背书的是：分歧仲裁得对不对、排除的那些是不是真该排。冻结后进提取，**排错一篇就永久丢了它的证据**。（本段是背景导语，不设硬门。）

> 下面 **一→二 是这道门给你的证据面**：(b) AI 做了什么（双盲筛 + 算 κ + 列分歧）、(c) 红黄绿硬检查（κ `overall_verdict` ≠ block 是二元硬门）、(d) 本门专属证据（κ 仪表 + 分歧/抽样队列）都在这里；看完跳到 **(e) 你要拍板**。

## 一、κ 仪表摘要（先看这行；数字由 compute_kappa_icc.R 算，人不重判）

> 完整 κ 仪表 / 混淆矩阵见 `kappa_json` 指向的 JSON + 其同名 `.md`。
> κ 仪表的生成规则 + 阈值口径见 `EXTRACTION-CALIBRATION-PROTOCOL.md`（筛选 κ 仪表段）。

- 整体 Cohen's κ = <X.XX>　95%CI [<lb>, <ub>]　（n=<N> 条，<c> 类决策）
- overall_verdict = `<pass | caution | full_review | block>`（13c §2 / L6 §5.4 阈值门）
- **硬检查（preflight 读）**：overall_verdict != block → 过；= block（κ<0.40）→ 拦下游，重做筛选
- 后果（R 已替你判）：<verdict 对应 action，如"κ≥0.80：仲裁分歧即可，排除项抽 5%">

## 二、分歧 / 抽样队列（指向 CSV，本档不重列）

- 分歧待仲裁条数：<n>（→ `L6_human_review_queue.csv` 中 conflict 行）
- 排除项抽样条数：<m>（抽样比例按 verdict：pass 5% / caution 10%）
- 低置信 uncertain 条数：<u>
- **审核面上限**（防橡皮图章，SUPERVISED-MODE-GATES）：分歧+uncertain+抽样合计上限 <U>；
  超限 → 收紧上游过滤（提高 AI 置信阈值 / 增派 AI 预处理），不把长清单甩给人。

## 三、(e) 你要拍板（源自结构化决策块，非本档手写）

> 本段是 `06a_screening_signoff.decision_block.json` 的**散文视图**——判断点唯一源头是那个块，
> 签核助手 `signoff_ask.py emit` 从**同一个块**生成 AskUserQuestion 提问，`question_hash` 锁源保证
> 终端提问与此处逐字同源（设计规格 §3）。判断点 2（反向构念）按本 run 裁剪：无方向可疑研究时 emit 时删。

**判断点 1 · 筛选放行**
- 我请你定的是：**双盲一致性达标 + 分歧已仲裁，放不放行冻结 `screening_final` 进 L7 提取**。
- 为什么得你来：κ 是机器算的一致性，但"分歧仲裁得对不对、被排除的是不是真该排"是纳排标准落到具体文献上的判断，机器只按规则走，边界案例得你判。
- 选「放行提取」→ 冻结 screening_final、仲裁写回、放行 L7；选「打回重筛」→ κ<0.40 或纳排歧义，改 prompt/细化纳排重筛。
- 证据（点开看）：`kappa_json` 指向的 κ 仪表 JSON + 全文层 κ（U-16）+ `L6_human_review_queue.csv` 分歧队列。
- Agent 建议：视 verdict 而定（`pass` 且分歧已仲裁 → 建议**放行**）——知情建议，不替你签。

**判断点 2 · 反向构念**（按本 run 裁剪；无方向可疑研究时删）
- 我请你定的是：**筛出的方向可疑研究**（如反向量表把"下降"当疗效）**先隔离到哪一层**。
- 为什么得你来：有些研究量表方向与本 MA 相反（"高分"当症状而非能力）；机器能标出方向字段，但"这是真反向效应还是计分/标注错误"要看全文原文，是载荷性判断——它决定这篇进不进主分析。
- 选「隔离敏感」→ 标风险、隔离敏感性层、L7 查评分再定；选「暂纳待查」→ 标红旗留 SP4 连同数值一并裁；选「直接排除」→ 已确证数据完整性违例才排。
- 证据（点开看）：`L6_human_review_queue.csv`（方向可疑行）。

> **每个判断点自带"先打开审核文档再定"出口**（块 `open_audit_option: true`）：选它 = 先下钻看证据，**不算签**，签核助手重新发问。

## 四、(f) 签核块（由签核助手 record 回填，勿手填）

> ⚠ **不要手动打勾、不要手写 `user_signoff.status: signed`。** 本门签核只能经
> `signoff_ask.py --gate-file 06a_screening_signoff.md record ...` 写入——它回填裁决 +
> frontmatter 三字段（`presented_via`/`evidence_opened`/`presented_question`）+ 时刻。
> 手写会被 preflight 三字段完备校验判为"签了但记录不全"（exit 1）。

- 签核状态：见 frontmatter `user_signoff.status`（record 前恒为 `pending`）
- 判断点 1（筛选放行）裁决：_（record 回填）_
- 判断点 2（反向构念）裁决：_（record 回填）_
- 签核人 / 日期 / 一句话决定：_（record 回填 `by` / `date` / `decision`）_
- 硬门自检（**preflight 另算，不靠手勾**）：κ `overall_verdict` ≠ block · `L6_human_review_queue.csv` 分歧项已仲裁回写 screening_final.csv · 排除项抽样已抽审无系统性误排

<!-- ── 签核点门控说明（本档是 SP2 真签核门）─────────────────────────────────
  本档 user_signoff.signoff_point = SP2（锁5 澄清段：CSV 签核点伴生 markdown）。
  preflight 语义（锁3 §3.3/§3.4 + signoff_preflight.py）：
    L7 提取派发前，主 Agent 跑：
      python signoff_preflight.py --decisions-dir decisions/ --gate SP2
    判定顺序（硬约束先于软评，不可调换）：
      1. 本档缺失            → exit 3（视作未签）
      2. 硬检查 κ overall_verdict==block（kappa_json 读）→ exit 2（不看签核状态直接拦）
      3. user_signoff.status != signed（pending/缺失/rejected）→ exit 1（缺 SP2 签核，阻断 L7）
      4. 全过                → exit 0（放行 L7）
    $?≠0 即停，不得派发 L7。rejected → 阻断 + 触发重筛（重筛后新版 status 重置 pending）。
-->
