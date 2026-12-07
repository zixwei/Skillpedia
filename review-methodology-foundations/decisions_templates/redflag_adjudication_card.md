<!--
================================================================================
模板：红旗裁决门卡（redflag_adjudication_card.md）—— G4 红旗生命周期机制
================================================================================
性质：本文件是**空白审核产物骨架**，不是实例。**每当一条红旗（构念方向错配等）需要人裁决时**拷贝本骨架 →
  填入红旗详情（study_id / flag_type / 存疑什么）→ 人裁决三选一（confirmed / reversed / unresolvable）→
  record 后据裁决**写入 redflag_ledger.yaml 一条 flags[] entry**（shape 见 RED-FLAG-LIFECYCLE.md §5），
  并**回写数据文件**（confirmed/reversed 填 writeback；unresolvable 填三件套）后把该 entry 的 state 置 closed。
  一条红旗一张卡；多条红旗多张卡（文件名带 study_id 区分，不覆盖）。
体例：04a 六段骨架 a-f + 结构化决策块同源呈现（与 change_point_card 同范式）。
★★ 本档是 **G4 红旗裁决决策面**——红旗的**当场归档 + 回写 + 闭合**决策。它本身不是编号 SP 门、
   不单独进 preflight exit-code；其产物 redflag_ledger.yaml 由 **SP4b 红旗闭合门**消费
   （SP4b 强制"全部红旗 closed 且合规"）。核心不变量：裁决后**回写数据文件 + 置 closed**，治 U-32 stale。
方向判据（confirmed/reversed/unresolvable 怎么选）见 SSOT-AI-FAILURE-DEFENSES.md 章节 8 构念方向映射协议；
1−ICC 类变换的效应量计算侧见 SSOT-EFFECT-SIZE-DECISION.md 设计 9。
================================================================================
-->
---
decision_id: redflag_adjudication_card
phase: L7                                  # 红旗裁决属 L7 提取仲裁层（SP4 签核前须清零）
created: YYYY-MM-DD
last_updated: YYYY-MM-DD
authority: Decisional
# ── 红旗归档产物指针（G4）──
ledger_file: redflag_ledger.yaml           # 本卡 record 后写入的红旗账本（一条 flags[] entry，shape=RED-FLAG-LIFECYCLE.md §5）
study_id: <study_id>                        # 本红旗针对的研究，如 proquest-0028
flag_type: <flag_type>                      # direction_mismatch | direction_reversal_needed | construct_family | reverse_scale | ...
# ── G1 结构化决策块 additive（同源呈现）──
decision_block: redflag_adjudication_card.decision_block.json
question_hash: PENDING          # 顶层 = sha256(canonical(块))；签核助手 emit 回填（可选增强）
presented_via: <pending>        # terminal|card|both；record 回填
evidence_opened: <pending>      # true|false；record 回填
upstream_dependencies:
  - <原始 PDF / 量表手册（方向核对的一手依据）>
  - <触发红旗的决策档，如 decisions/07_data_types.md / L7 提取分歧>
downstream_consumers:
  - redflag_ledger.yaml（本卡产物；SP4b 红旗闭合门消费——强制 open=0 + 三件套）
  - L9.1 效应量计算（reversed→施 1−ICC；confirmed→勿再反向）
user_signoff:
  status: pending
  signoff_point: redflag-adjudication   # G4 红旗裁决（非编号 SP；不进 SP1-SP7 preflight 真值表）
  by: <签核人>
  date: <ISO 日期>
  decision: <一句话拍板，如"三重三角验证一致→已反向 confirmed，L9.1 勿再 1−ICC">
  presented_question: <pending>
  rework_reason: <仅 rejected 时填>
---

# 红旗裁决门 — <study_id> 的 <flag_type>（<项目名>）

> 待 <姓名> 裁定｜裁定日期：<填写>｜**裁决后回写数据文件 + 置 closed，不留 stale note**

## (a) 这道门守什么关（先读一句）

这是**红旗的裁决 + 归档点**：某研究的构念方向存疑（比如它的分化指标是原始 ICC，越低=越分化，和"高=更分化"的合并方向相反；
或者报告值到底反没反向说不清），**当下就停一步**，回原始 PDF / 量表核方向，裁定它走哪条路——方向本就对（confirmed，勿再变换）、
需要 1−ICC 类变换（reversed）、还是回 PDF 也判不了（unresolvable，走三件套护栏）。实战病根就是这道门缺生命周期：
proquest-0028 明明已经三角验证裁定"方向已对、勿再反向"，红旗却没回写关闭，下游读到过期 note 被误导。这道门把"判了"
**当场**变成账本里一条**回写 + 闭合**的记录。（本段是背景导语，不设硬门。）

> 下面 **块 A→B 是这道门给你的证据面**：(b) 红旗详情（哪个研究、什么指标、存疑什么）、(c) 三态裁决规则
> （confirmed/reversed/unresolvable 各自判据 + 三重三角验证 + 为什么 1−ICC 不是 ×−1）都在这里；看完，跳到 **(e) 你要拍板**。

## 块 A：红旗详情（存疑什么）

| 项 | 内容 |
|---|---|
| 研究（study_id） | <如 proquest-0028> |
| 红旗类型（flag_type） | <如 direction_mismatch / direction_reversal_needed> |
| 存疑的指标 | <如 ICC 类情绪分化指标（逆序）/ 某量表方向> |
| 存疑内容 | <如 报告值是否已取向"高=更分化"？若已对则 L9.1 勿再 1−ICC> |
| 升起层（raised_by） | <如 L7 提取仲裁> |
| 一手依据 | <如 原始 PDF p.X/Table Y；量表手册> |

## 块 B：三态裁决规则（confirmed / reversed / unresolvable 怎么选，衔接章节 8 构念方向协议）

> 规则不是选气氛，是看**方向到底是哪一向 + 判不判得了**（衔接 `SSOT-AI-FAILURE-DEFENSES.md` §8.5.2）：

- **方向本就与合并同向** → 直接用 → `resolution: confirmed`，`writeback` 记 `direction_reversed_applied=N`。
- **逆序指标（原始 ICC 越低=越分化）** → escalc **前**做 **`1−ICC`**（SD 不变，**非 `×−1`**）→ `resolution: reversed`，
  `writeback` 记变换公式（如 `escalc_SMCR_1minusICC`；计算侧见设计 9）。
- **报告值已反向（高=更分化）但原文未明写算法** → **三重三角验证**（① 相关矩阵符号 ② 描述统计量级 ③ 全文构念框架），
  三者一致才判 **已反向** → `resolution: confirmed`，`writeback` 明记"已反向 Y、L9.1 勿再 1−ICC"。任一不一致 → 转 unresolvable。
- **回 PDF / 联系作者仍判不了** → `resolution: unresolvable`（合法出口）→ **机器强制三件套**：① 双向敏感性 ② 稿件披露
  ③ 权重>10% 时敏感性进正文（`RED-FLAG-LIFECYCLE.md §4`）。绝不因判不了就默认某一向静默入池。

> **关键**：无论走哪条，本卡 record 后都写一条 `redflag_ledger.yaml` flags[] entry，并**回写数据文件**
> （confirmed/reversed 填 writeback；unresolvable 填三件套）后把 state 置 **closed**。SP4b 红旗闭合门会核：
> "全部红旗是否 closed 且合规"——任何停在 open/adjudicated、缺回写、unresolvable 缺三件套的红旗 → SP4b HARDFAIL。

## (e) 你要拍板（源自结构化决策块，非本档手写）

> 本段是 `redflag_adjudication_card.decision_block.json` 的散文视图——判断点唯一源头是那个块，签核助手
> `signoff_ask.py emit` 从同一块生成 AskUserQuestion 提问。

**判断点 1 · 红旗方向裁决三选一**
- 我请你定的是：研究 **<study_id>** 的 **<flag_type>** 走 **confirmed（方向已对/勿再变换）** / **reversed（需 1−ICC 类变换）**
  / **unresolvable（判不了，走三件套）**。
- 为什么得你来：机器能标"这是 ICC 类逆序指标""某研究符号离群"，但"报告值到底反没反向、要不要 1−ICC、还是回 PDF 也判不了"
  是你回一手材料 + 三角验证的判断——且必须**当场**定并**回写关闭**，不能拖成 stale note。
- 选「confirmed」→ 方向本就对，勿再变换，writeback 记 direction_reversed_applied；选「reversed」→ 施 1−ICC 类变换，
  writeback 记变换公式；选「unresolvable」→ 走三件套（双向敏感性 + 披露 + 权重>10%进正文）。
- 证据（点开看）：`<原始 PDF 页/表>` + 块 A 红旗详情 + `<量表手册 / 触发决策档>`。

> **"先打开审核文档再定"出口 + 打回自由**同 04a（`open_audit_option: true`）：下钻不算裁定。

## (f) 签核块（由签核助手 record 回填，勿手填）

> ⚠ **不要手写 `user_signoff.status: signed`。** 经 `signoff_ask.py --gate-file redflag_adjudication_card.md record ...`
> 写入；record 后据裁决**写 `redflag_ledger.yaml` 一条 flags[] entry**（`resolution` = confirmed | reversed | unresolvable），
> **回写数据文件**后把该 entry 的 `state` 置 **closed**。

- 签核状态：见 frontmatter `user_signoff.status`（record 前恒为 `pending`）
- 判断点 1（红旗方向裁决三选一）裁决：_（record 回填：confirmed / reversed / unresolvable）_
- 签核人 / 日期 / 一句话决定：_（record 回填 `by` / `date` / `decision`）_
- 归档自检：ledger entry 已写（`study_id`/`flag_type`/`state`/`resolution` 齐）· **confirmed/reversed**：`writeback`
  （data_file/field/value）已填且数据文件确已回写 · **unresolvable**：三件套（双向敏感性/稿件披露/权重>10%正文敏感性）齐 ·
  该 entry `state` 已置 `closed`

<!-- ── 门控说明（本档是 G4 红旗裁决门，非编号 SP 门）───────────────────────────
  本档不单独进 preflight exit-code 真值表（signoff_point=redflag-adjudication，非 SP1-SP7/SP1b/SP6b/SP4b 门卡）。
  其强制是【间接】的：本卡 record → 写 redflag_ledger.yaml entry + 回写数据文件 + 置 closed → SP4b 红旗闭合门
    强制"全部红旗 closed 且合规"，未闭合/缺回写/unresolvable 缺三件套 → SP4b HARDFAIL（exit 2）。
  故本门的价值 = 让"红旗裁决"当场留痕成可回写、可闭合的账本条目，使 SP4b 有据可核——治实战病根 U-32
    （proquest-0028 已裁决却未回写关闭，stale note 误导下游）。
  核心纪律：裁决后**回写数据文件 + 置 closed**，不留 adjudicated 悬空态；一条红旗一张卡（文件名带 study_id 区分）。
-->
