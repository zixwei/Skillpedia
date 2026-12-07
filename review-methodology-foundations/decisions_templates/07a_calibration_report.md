<!--
================================================================================
模板：07a 金标准校准报告（07a_calibration_report.md）—— SP3 签核点产物
================================================================================
性质：本文件是**空白审核产物骨架**，不是实例。主 Agent 在 L7 正式放量提取前
  拷贝本骨架 → 填入金标准一致率/分档/根因 → 落盘 decisions/07a_calibration_report.md → 提交人审定红/黄/绿档。
  实例由 S6/S8 运行时在 decisions/ 产出（路径不同，不覆盖本模板）。
体例：13c §1.1 金标准校准协议 + 校准报告（达标总判 / 字段级一致率分档表 / 红档根因 / 放量负载预估）。
★★ 本档是 7 签核点之一（SP3 提取放量前校准）。user_signoff 非 signed 时
   preflight 阻断对应下游 L7 正式放量提取（锁3 §3.4 / 锁5）。未达标不得放量。
================================================================================
-->
---
decision_id: 07a_calibration_report
phase: L7
created: YYYY-MM-DD
last_updated: YYYY-MM-DD
authority: Decisional
# ── 硬检查标志（additive；preflight SP3 读 key_numeric_match，100=关键数值精确匹配通过）──
# 现行 signoff_preflight.py hardcheck_calibration 读本字段；此前 07a 模板未预声明（G1-TPL 发现的空白，
# 照 07b 的 numeric_verify_complete 预声明惯例补齐）。放量前主 Agent 据校准结果回填真实百分数。
key_numeric_match: <填写：关键数值精确匹配率，如 100>
# ── G1 结构化决策块 additive（锁3 additive · 设计规格 §4/§10；全 additive，不改 user_signoff 三态语义）──
# 单一源头：本门判断点写在 <basename>.decision_block.json，gate(e)段散文与 AskUserQuestion payload 同出此源、hash 锁源。
# 运行时：主 Agent 拷 07a_calibration_report.decision_block.template.json → 去 .template → 据本 run 数据改判断点 → 签核助手 emit 回填 question_hash。
decision_block: 07a_calibration_report.decision_block.json   # 顶层：块指针（相对本 decisions/ 目录）
question_hash: PENDING          # 顶层 = sha256(canonical(块))；签核助手 emit 时回填，勿手填/勿手改
presented_via: <pending>        # 顶层：terminal|card|both；record 回填（勿手填）
evidence_opened: <pending>      # 顶层：true|false；record 回填（人是否打开过审核文档下钻）
upstream_dependencies:
  - 07_data_types（提取字段范围 + 信度 + 数值核对卡字段）
  - 02_research_question（PICO → 提取字段口径）
downstream_consumers:
  - L7_extraction_subagent（正式放量提取，达标后方可放量）
user_signoff:
  status: pending
  signoff_point: SP3
  by: <签核人>
  date: <ISO 日期>
  decision: <一句话拍板，如"加权一致率达标 + 关键数值 100%，放量">
  presented_question: <pending> # record 回填：实际呈现给人的问题快照（呈现记录，锁3 additive）
  rework_reason: <仅 rejected 时填，如"O16 SD/SE 混淆未达标，改 prompt 重校">
---

# 金标准校准报告 — <项目名>（SP3）

> 金标准集：人工编码 <N_cal> 篇（<study_id 列表>）｜编码人：<姓名>｜日期：YYYY-MM-DD
> AI 配置：<模型名版本>，双提取 A/B + 仲裁｜校准轮次：第 <k> 轮

## (a) 这道门守什么关（先读一句）

这是**放量前的试跑对表**：先让 AI 提一小批你已经手工编好答案的文献，看它提得准不准，再决定敢不敢放它去提全部。机器把 AI 的答案和你的标准答案逐字段比出一致率；但**"这个准度够不够、敢不敢放量"是拿人力换机器的赌注**——放量后绿档字段就没人再逐字看了，机器错了也没人拦。所以这一关你背书的是：达标线够不够、哪些字段可以信着免审。（本段是背景导语，不设硬门。）

> 下面 **一→四 是这道门给你的证据面**：(b) AI 做了什么（试跑提取 + 与金标准比对）、(c) 红黄绿硬检查（关键数值精确匹配 = 100% + 整体一致率达标是二元硬门）、(d) 本门专属证据（分档表 + 根因 + 负载预估）都在这里；看完跳到 **(e) 你要拍板**。

## 一、达标总判（先看这行）

- 整体字段加权一致率：<XX>%（达标线 <严格 90% / 学习 80%>）→ **<达标放量 / 未达标，需改 prompt 重校>**
- 关键数值字段（mean/SD/n/ES/方向）精确匹配率：<XX>%（达标线 100%）→ **<通过 / 不通过>**
- 红档字段数：<n> 个（这些字段放量后将 100% 人审）

## 二、字段级一致率分档表

| 字段(SSOT ID) | 类型 | AI-人一致率 | κ/ICC | 不一致数/总数 | 档位 | 放量策略 |
|---|---|---|---|---|---|---|
| <R2_first_author> | <分类> | <%> | <—> | <0/N> | <绿> | <免审> |
| <P1_n_randomized> | <连续> | <%> | <ICC> | <m/N> | <黄> | <certainty=low 抽审> |
| <O15_mean_intervention> | <数值> | <%> | <—> | <m/N> | <红*> | <全审(走数值核对卡)> |
| <O7_direction_higher_is_better> | <分类> | <%> | <κ> | <m/N> | <红> | <全审(方向错→符号反)> |

> 红* = 一致率虽高但属关键数值，强制走数值核对卡（不免审）。
> 分档阈值见 13c §1.1：绿（≥98%/≥95% 且无关键数值）/ 黄（抽审）/ 红（<90%或κ<0.70或ICC<0.75 全审）。

## 三、红档字段根因分析（为什么 AI 在这些字段不可靠）

| 字段 | 典型错法（举 1-2 例） | 根因 | 是否已改 prompt |
|---|---|---|---|
| <O16_sd_intervention> | <AI 把 SE 当 SD 抄（S00x）> | <原文 SE/SD 标注混乱> | <是→prompt 加"SE≠SD 核对表头"> |
| <O7_direction> | <反向量表 AI 默认高分=好> | <缺方向核对步骤> | <是→prompt 加方向强制确认> |

## 四、放量后审核负载预估

- 绿档免审字段：<n> 个 → 0 人工
- 黄档抽审字段：<n> 个 × 预计 low 比例 <X>% → 每 100 篇约 <m> 项待审
- 红档全审字段：<n> 个 → 每篇必出 <n> 项待审（含关键数值，走数值核对卡）
- 预估每篇人审时间：<t> 分钟

## 五、(e) 你要拍板（源自结构化决策块，非本档手写）

> 本段是 `07a_calibration_report.decision_block.json` 的**散文视图**——判断点唯一源头是那个块，
> 签核助手 `signoff_ask.py emit` 从**同一个块**生成 AskUserQuestion 提问，`question_hash` 锁源
> 保证终端提问与此处逐字同源（设计规格 §3）。

**判断点 1 · 校准放量**
- 我请你定的是：**整体一致率达标 + 关键数值精确匹配 100%，放不放量正式提取**。
- 为什么得你来：一致率是机器比出来的，但"达标线本身够不够、这个模型能不能信着放量提 N 篇"是拿人力换机器的赌注——放量后没人再逐字看绿档字段。
- 选「达标放量」→ 按红/黄/绿档策略放量（绿档免审、红档全审）；选「打回重校」→ 关键数值<100% 或整体<达标线，改 prompt 重校。
- 证据（点开看）：本档 §二 字段级一致率分档表 + §三 红档根因。
- Agent 建议：达标时建议**放量**——知情建议，不替你签。

**判断点 2 · 免审边界**
- 我请你定的是：**接受把哪些字段判为绿档、放量后免人审**。
- 为什么得你来：绿档=机器提得准到不用人再看；免审省人力，但万一某绿档字段其实机器常错，错误会一路带进计算没人拦——"信到什么程度"是你的风险偏好。
- 选「接受免审」→ 绿档 0 人审、黄档抽审、红档全审；选「收紧红档」→ 把某高风险字段提到红档全审；选「打回重校」→ 对分档不放心，扩金标准集重校。
- 证据（点开看）：本档 §二 分档表 + §四 审核负载预估。

> **每个判断点自带"先打开审核文档再定"出口**（块 `open_audit_option: true`）：选它 = 先下钻看证据，**不算签**，签核助手重新发问。

## 六、(f) 签核块（由签核助手 record 回填，勿手填）

> ⚠ **不要手动打勾、不要手写 `user_signoff.status: signed`。** 本门签核只能经
> `signoff_ask.py --gate-file 07a_calibration_report.md record ...` 写入——它回填裁决 +
> frontmatter 三字段（`presented_via`/`evidence_opened`/`presented_question`）+ 时刻。
> 手写会被 preflight 三字段完备校验判为"签了但记录不全"（exit 1）。

- 签核状态：见 frontmatter `user_signoff.status`（record 前恒为 `pending`）
- 判断点 1（校准放量）裁决：_（record 回填）_
- 判断点 2（免审边界）裁决：_（record 回填）_
- 签核人 / 日期 / 一句话决定：_（record 回填 `by` / `date` / `decision`）_
- 硬门自检（**preflight 另算，不靠手勾**）：整体加权一致率 ≥ 达标线 · 关键数值字段精确匹配率 = 100%（错一个就重校，frontmatter `key_numeric_match`）· 红/黄/绿档已定放量策略明确 · 未达标项已改 prompt 并重校

<!-- ── 签核点门控说明（本档是 SP3 真签核门）─────────────────────────────────
  本档 user_signoff.signoff_point = SP3。preflight 语义（锁3 §3.3/§3.4，给 S6 实现）：
    L7 正式放量提取启动前，读本档 → 解析 user_signoff.status →
    非 `signed`（pending/缺失/rejected）即 exit≠0 / 拒绝执行（阻断 L7 放量）。
    rejected → 阻断 + 触发改 prompt 重校准（重校后新版 status 重置 pending）。
  硬约束先于软评：关键数值精确匹配率<100% / 整体一致率<达标线 是二元 fail，
    先于"红/黄/绿档划分是否合理"的软审。
-->
