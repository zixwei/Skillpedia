<!--
================================================================================
模板：07b 提取签核门（07b_extraction_signoff.md）—— SP4 签核点伴生 markdown
================================================================================
性质：本文件是**空白审核产物骨架**，不是实例。
  锁5 澄清段（S6B 2026-06-23，用户授权）：SP4 落盘产物是 CSV 队列
  `L7_human_review_queue.csv` + 每篇数值核对卡 `L7_numeric_verify_<study_id>.md`，
  CSV 装不下 YAML frontmatter。故 SP4 的 user_signoff 由本**伴生 markdown 签核门**
  承载——CSV/numeric md 仍是工作队列，本档持签核 + 数值核对完成度摘要 + 指向队列。
  preflight 读本档 user_signoff.status（与 SP1/SP3/SP5/SP6 同构，markdown frontmatter）。

  主 Agent 在 L7 放量提取后每批：拷贝本骨架 → 填低置信清单/数值核对完成度 →
  落盘 decisions/07b_extraction_signoff.md → 提交人审（逐项核对低置信 + 关键数值后冻结 extraction_final）。
  实例由 S6/S8 运行时在 decisions/ 产出（路径不同，不覆盖本模板）。
体例：仿 04a/07a；数值核对卡 / 低置信清单内容生成规则由本轮
  EXTRACTION-CALIBRATION-PROTOCOL.md 规定，本档只建 frontmatter + 骨架 + 指向它。
★★ 本档是 7 签核点之一（SP4 提取低置信度全审）。user_signoff 非 signed 时
   preflight 阻断对应下游 L9.1 效应量计算（锁3 §3.4 / 锁5）。
================================================================================
-->
---
decision_id: 07b_extraction_signoff
phase: L7
created: YYYY-MM-DD
last_updated: YYYY-MM-DD
authority: Decisional
# ── 硬检查指针 / 标志（additive，S6B 设计；preflight 据此判数值核对完成度）──
# numeric_verify_complete: 每篇数值核对卡（L7_numeric_verify_<study_id>.md）每行
#   是否都已 ✓/✗、无未决行。SP4 硬检查 = numeric_verify_complete == true。
#   主 Agent 汇总全部 L7_numeric_verify_*.md 后回填此标志（true/false）。
numeric_verify_complete: false
# ── G1 结构化决策块 additive（锁3 additive · 设计规格 §4/§10；全 additive，不改 user_signoff 三态语义）──
# 单一源头：本门判断点写在 <basename>.decision_block.json，gate(e)段散文与 AskUserQuestion payload 同出此源、hash 锁源。
# 运行时：主 Agent 拷 07b_extraction_signoff.decision_block.template.json → 去 .template → 据本 run 数据改判断点 → 签核助手 emit 回填 question_hash。
decision_block: 07b_extraction_signoff.decision_block.json   # 顶层：块指针（相对本 decisions/ 目录）
question_hash: PENDING          # 顶层 = sha256(canonical(块))；签核助手 emit 时回填，勿手填/勿手改
presented_via: <pending>        # 顶层：terminal|card|both；record 回填（勿手填）
evidence_opened: <pending>      # 顶层：true|false；record 回填（人是否打开过审核文档下钻）
upstream_dependencies:
  - 07_data_types（提取字段范围 + 数值核对卡字段）
  - 07a_calibration_report（SP3 校准定档 → 红/黄/绿档放量策略）
  - L7_human_review_queue.csv（低置信/分歧/关键数值/红档工作队列）
  - L7_numeric_verify_<study_id>.md（每篇数值核对卡）
downstream_consumers:
  - L9.1_effect_size_subagent（extraction_final 冻结后方可进 L9.1 计算）
user_signoff:
  status: pending
  signoff_point: SP4
  by: <签核人>
  date: <ISO 日期>
  decision: <一句话拍板，如"低置信 23 项已核 + 数值核对 100% 完成，冻结 extraction_final">
  presented_question: <pending> # record 回填：实际呈现给人的问题快照（呈现记录，锁3 additive）
  rework_reason: <仅 rejected 时填，如"S007 mean/SD 截图与录入不符，回 L7 重提">
---

# 提取签核门 — <项目名>（SP4）

> 放量提取后每批的低置信清单 + 数值核对完成度签核冻结档。工作队列在
> `L7_human_review_queue.csv` + `L7_numeric_verify_<study_id>.md`，本档持签核标记。
> **低置信逐项核对 + 关键数值 100% 核对 + 签字后方可冻结 extraction_final 进 L9.1。**

## (a) 这道门守什么关（先读一句）

这是提取的**冻结点**：每篇研究抄进来的那些数字（样本量、均值、标准差、效应量、方向）就在这里定死，定死后直接进效应量计算。机器已经用第三遍对抗式核对（独立 Verifier 逐篇回原始 PDF 抄印刷值再比）抓过一遍错；但**抓出来的修正要不要接受、方向可疑的研究算不算数，得你这个懂数据的人拍板**——冻结后改一个数，后面全线重算。所以这一关你背书的是数据的"最后一道人眼"。（本段是背景导语，不设硬门。）

> 下面 **一→二 是这道门给你的证据面**：(b) AI 做了什么（放量提取 + 第三遍对抗式数值核对）、(c) 红黄绿硬检查（每篇核对卡每行有 ✓/✗、`numeric_verify_complete==true` 是二元硬门）、(d) 本门专属证据（核对卡 + 低置信队列）都在这里；看完跳到 **(e) 你要拍板**。

## 一、数值核对完成度（硬检查；preflight 读 numeric_verify_complete）

> 数值核对卡的生成规则 + 每行 ✓/✗ 口径见 `EXTRACTION-CALIBRATION-PROTOCOL.md`（数值核对卡段）。
> 进 L9.1 计算的 mean/SD/n/r/方向 100% 核对，截图对一眼 + AI ⚠ 预警；
> **每行必有 ✓/✗ 才算签核完成**（锁2 §2.3 数值核对卡字段；北极星#3 原文锚点）。

- 本批数值核对卡数：<n> 篇（每篇 = 一份 `L7_numeric_verify_<study_id>.md`）
- 已完成（每行 ✓/✗ 无未决）：<m> / <n> 篇
- **numeric_verify_complete = `<true | false>`**（全部完成→true；任一未决→false→拦下游）
- 发现 ✗（数值不符）篇数：<x> → 这些回 L7 重提（不进 L9.1）

## 二、低置信清单摘要（指向 CSV，本档不重列）

> 只汇四类（T1 低置信 / T2 关键数值 / T3 双提取分歧 / T4 红档字段），其余信任 AI（留痕）。
> 绿档字段不进清单（校准定档免审）。每条带 page_anchor + source_quote + source_snapshot（锁2 §2.3）。

- T1 低置信（certainty=low）：<a> 项
- T2 关键数值（走数值核对卡）：<b> 项
- T3 双提取分歧（仲裁）：<c> 项
- T4 红档字段（SP3 定红→100% 全审）：<d> 项
- **审核面上限**（防橡皮图章，SUPERVISED-MODE-GATES）：每批低置信条数上限 <U>；
  超限 → 收紧上游（提高 AI 置信阈值 / 增派预处理重抽），不把长清单甩给人。

## 三、本轮抓出并已应用的修正（请复核确认；喂判断点 1）★带证据 + 影响量化 + 回滚★

> 体例照 07b 实战标杆（`.../decisions/07b_extraction_signoff.md §三`）：每处修正 = **改了什么 + 证据 + 影响量化 + 可回滚**。
> 回滚一条命令：备份 `02_工作产出/L7_extraction_consensus.v1.backup.csv`（放量前先建）。把 T1-T4 队列压成"少数真决策 + 已修一览"递到人面前（防橡皮图章；其余为留痕，可按需审计核对卡）。

| # | study_id | 修正（改了什么） | 证据（原文锚点） | 影响量化 | 回滚 |
|---|---|---|---|---|---|
| 1 | <wos-0095> | <F 误录进 stat_t(6.14) → 改 stat_F=6.14, stat_t=空> | <正文 p.12「F(1,76)=6.14」；√6.14=2.48=Table2 回归 t（F=t² 铁证）> | <若当 t 用效应高估 ~2.5×> → **必修** | <backup.csv 恢复> |
| 2 | <study_id> | <...> | <page + quote> | <对 ES/方差/权重的具体影响> | <一条命令> |

## 四、(e) 你要拍板（源自结构化决策块，非本档手写）

> 本段是 `07b_extraction_signoff.decision_block.json` 的**散文视图**——判断点唯一源头是那个块，
> 签核助手 `signoff_ask.py emit` 从**同一个块**生成 AskUserQuestion 提问，`question_hash` 锁源
> 保证终端提问与此处逐字同源（设计规格 §3）。判断点 2 按本 run 裁剪：无方向可疑研究时 emit 时删。

**判断点 1 · 提取冻结**
- 我请你定的是：**数值核对全部完成 + §三 修正已复核，冻不冻结 `extraction_final` 进 L9.1**。
- 为什么得你来：第三遍对抗式核对是脚本/Verifier 做的，但那几处修正（如把 F 当 t 会让效应高估 ~2.5×）要不要接受、有没有漏，得你过一眼再冻结——冻结后进计算，改一个数全线重算。
- 选「冻结放行」→ 接受修正表、冻结 extraction_final、放行 L8 RoB + L9.1；选「打回重提」→ 某修正存疑/发现新 ✗，回 L7 重提。
- 证据（点开看）：`02_工作产出/L7_numeric_verify`（每篇核对卡）+ `02_工作产出/L7_extraction_consensus.v1.backup.csv`（回滚）。
- Agent 建议：数值核对完成且修正证据充分时建议**冻结**——知情建议，不替你签。

**★判断点 2 · 反向构念载荷裁决（如反向 RDEES）★**（本门载荷性判断的黄金范式；按本 run 裁剪）
- 我请你定的是：**几篇量表方向与本 MA 相反的研究**（报告"干预后下降"却当疗效）**怎么处理**——排除 / 留敏感性层 / 打回。
- 为什么得你来：机器能算出这几篇在"高=更好"口径下是大负效应，但**"这是真负效应，还是构念方向错配 / 计分错误"要回原文逐篇看**（如某篇 post 均值低于量表理论下限 = 数据完整性违例，另一篇量表自定义"高=更复杂"却把大降称"改善"= 方向自相矛盾）——这是测量效度的载荷性判断，机器给不了，只有你能定它们进不进主分析。
- 三个**真实分叉选项**（配后果，非橡皮图章）：
  - 「排违例留敏感」→ 数据完整性违例的**整篇排除**（PRISMA 记"全文获得但因数据完整性排除该 ES"）；方向矛盾但数据干净的**留敏感性层、不再机械反向、L11 显式披露构念方向错配**；主分析不含。**（推荐：区分"客观数据问题"与"解读问题"，最稳）**
  - 「全部排除」→ 几篇均判构念错配全部排除，最干净但丢掉可讨论证据。
  - 「打回复核」→ 对方向证据不放心，回 L7 verify 补条目数 / 计分细节再裁。
- 证据（点开看）：`02_工作产出/L7_verify_V6.md`（§4 逐篇①条目范围 ②方向定义原文 ③前后走向 ④论文是否当疗效 ⑤floor 核）。

> **每个判断点自带"先打开审核文档再定"出口**（块 `open_audit_option: true`）：选它 = 先下钻看证据，**不算签**，签核助手重新发问。

## 五、(f) 签核块（由签核助手 record 回填，勿手填）

> ⚠ **不要手动打勾、不要手写 `user_signoff.status: signed`。** 本门签核只能经
> `signoff_ask.py --gate-file 07b_extraction_signoff.md record ...` 写入——它回填裁决 +
> frontmatter 三字段（`presented_via`/`evidence_opened`/`presented_question`）+ 时刻。
> 手写会被 preflight 三字段完备校验判为"签了但记录不全"（exit 1）。

- 签核状态：见 frontmatter `user_signoff.status`（record 前恒为 `pending`）
- 判断点 1（提取冻结）裁决：_（record 回填）_
- 判断点 2（反向构念载荷裁决）裁决：_（record 回填，含各篇分层去向）_
- 签核人 / 日期 / 一句话决定：_（record 回填 `by` / `date` / `decision`）_
- 硬门自检（**preflight 另算，不靠手勾**）：`numeric_verify_complete == true`（任一核对卡有未决行不签）· 关键数值 ✗ 项已回 L7 重提复核 · `L7_human_review_queue.csv` T1-T4 已核对/仲裁回写 extraction_final.csv

<!-- ── 签核点门控说明（本档是 SP4 真签核门）─────────────────────────────────
  本档 user_signoff.signoff_point = SP4（锁5 澄清段：CSV 签核点伴生 markdown）。
  preflight 语义（锁3 §3.3/§3.4 + signoff_preflight.py）：
    L9.1 效应量计算派发前，主 Agent 跑：
      python signoff_preflight.py --decisions-dir decisions/ --gate SP4
    判定顺序（硬约束先于软评，不可调换）：
      1. 本档缺失                              → exit 3（视作未签）
      2. 硬检查 numeric_verify_complete != true → exit 2（数值核对未完，直接拦，不看签核状态）
      3. user_signoff.status != signed          → exit 1（缺 SP4 签核，阻断 L9.1）
      4. 全过                                    → exit 0（放行 L9.1）
    $?≠0 即停，不得派发 L9.1。rejected → 阻断 + 触发回 L7 重提（重提后新版 status 重置 pending）。
-->
