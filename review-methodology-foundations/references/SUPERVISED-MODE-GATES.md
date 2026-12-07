# SUPERVISED-MODE-GATES —— 监督模式 7 签核门操作契约（权威）

> 作者：S6B 监督工作流 Session ｜ 日期：2026-06-23 ｜ 分支：`step2-buildout`
> 权威级别：**Decisional**（监督模式门控操作契约）
> 被引用：SSOT-MODE-PROFILES §1.4（监督模式定义）+ meta-analysis SKILL §9 + systematic-review SKILL §9。
> 配套实现：`scripts/signoff_preflight.py`（真门引擎）+ `decisions_templates/`（7 签核门 gate artifact 模板）。
>
> **一句话**：监督模式 = 严格模式的方法学完整度 **+** 人在 7 个不可逆点做关键判断，
> 且每个判断由**脚本强制门**（preflight exit≠0）守护——不是 prompt 提醒，是真门。

---

## 0. 横切规则（监督模式的脊柱 —— 最重要的一条）

**监督模式下，每个签核点后的下游阶段派发前，主 Agent 必须先跑 `signoff_preflight.py`；
`exit≠0` 即阻断，不得派发下游 SubAgent。** 这是真门（脚本读 `user_signoff` + 硬检查算红灯），
不是 prompt 级"提醒人审一下"。用户红线：**"有个口但没人真审 = 假门。"**

**卡/gate 合一模型（G1 vNext，2026-07-03，取代旧「两件产物」模型 —— 见 §0.5 + INTERFACE_LOCKS 锁5 G1 段）**：
- **唯一人面审核文档 = gate markdown**（`decisions/` 下，六段骨架 a-f，frontmatter 带 `user_signoff` + G1 additive 字段）。preflight 读它。
- **HTML 卡（`render_card_html.mjs`）= 可选增强视图**（自包含、零 node 依赖；缺失 preflight WARN 非 FAIL）。红灯/数字仍由 R 算（北极星#2），HTML 只人话化呈现（不改判）。
- **为什么合一**：实战证明「卡(人)+gate(机)」两件产物的强制不对称（gate 有 preflight、卡零强制）→ HTML 卡零渲染、AskUserQuestion 沦为野生第三通道、人审层坍缩。D6③ 卡/gate 合一。

人流程闭环（G1 vNext）：`signoff_ask.py emit`（从决策块出 AskUserQuestion payload）→ 人看 gate + 答题 → `signoff_ask.py record`（回填 signed + 三字段 + (f)段）→ preflight 读 gate（校验 hash/证据/叙事/三字段）决定放行/阻断。**agent 不许手写 signed、不许手打 payload**。

---

## 0.5 G1 结构化决策块强制链 + 监督模式两段式哲学（vNext，2026-07-03）

> 病根（实战钉死）：工程门全真跑，但**凡 preflight 咬的规范全发生、凡不咬的全塌缩**——人审材料由执行 agent 现编终端摘要、预标推荐、signed 由 agent 代写、判断点全模板态、甚至「判断点要求看漏斗图而全 run 无任何漏斗图」。G1 把「人看什么、怎么看、看了什么才算签」变成机器可强制的事实。

### 0.5.1 监督模式两段式哲学（D6 用户裁定，写进规范）

监督模式 = **运行中知情确认 + 事后审核包独立走查**两段，各司其职：
- **运行中的门 = 心流优先的知情确认**：保留「(推荐)」预标（Agent 基于用户不掌握的知识给的**知情建议**，是价值不是偏误）+ 理由 + 后果 + 「打开审核文档」下钻 + 打回自由。**不做负样本注入**（§6.2 维持 opt-in-off）、**不加考验人的摩擦**（上次「一次性跑完」的心流是 feature 不是 bug）。
- **事后的真人类审核 = 署名人经审核包从 0 独立走查**（G2 署名人审核包 / L12.5 硬门）——这才是「独立判断」发生的地方。
- **G1 的全部强制力指向 Agent 侧真实性**（Agent 给人看的必须是真的：同源呈现 / 证据存在 / 叙事不与数字矛盾），**不指向「逼人独立判断」**。披露措辞按两段式如实生成：`in-run informed confirmations with drill-down access + post-hoc independent audit via structured audit package`。

### 0.5.2 单一源头 + 双渲染 + hash 锁源

每门的人类判断点 = **结构化决策块**（`decisions/<gate-basename>.decision_block.json`，schema：`points[{id, header≤12, question_text, why_you 教育句, options[{label, consequence, recommended?}], evidence_refs}]` + `open_audit_option`）。**gate markdown 的 (e) 段散文与 AskUserQuestion payload 由同一块双渲染，`question_hash`=`decision_block_util.compute_hash(块)` 锁源**——不是「B 抄 A 再验哈希」，是「A、B 同出一源，哈希锁源」（公理2 彻底版）。

- **签核助手 `signoff_ask.py` 是唯一合规提问/回填通道**：`emit`（读块→算并回填 question_hash→打印 AskUserQuestion payload）/ `record`（校验答案→回填 signed + 三字段 + (f)段）/ `verify-hash`。
- **hash 只由 Python 算**（`render_audit_card.R` 只写 `question_hash: PENDING`，签核助手回填真值）——避免跨语言序列化漂移。
- **四条 hash 护栏**：①规范化（canonical=sort_keys+去空白，排版不改 hash）②多轮合法（打回重问=重生成块→新 hash，一门多轮合法）③UI 长度（emitter 校验 AskUserQuestion 硬约束，写不出=不能合规呈现，早失败）④一条命令重生成（否则 agent 理性回避重问）。

### 0.5.3 五条硬规则（写进本规范，preflight 咬得住）

| # | 硬规则 | 强制机制（`signoff_preflight.py` G1 additive，有 `decision_block` 指针的门才生效） |
|---|---|---|
| 1 | **同源呈现** | signed 门 `question_hash` 必 == `compute_hash(现块)`；否则 exit 2（agent 现编摘要→hash 对不上→拦）。signed 却 PENDING = 疑手写绕过签核助手 → exit 2。 |
| 2 | **证据完备断言** | 判断点 `evidence_refs` 引用的图/表/文件**生成时 + preflight 时**逐条查在场；缺任一 → 不出卡 / exit 2（治「看不存在的 funnel 图」）。 |
| 3 | **叙事-数值自洽 lint** | 方向词（归零/撑不住）仅当校正值真向 0 大幅收缩可用；③自动标红与④交叉核对同指标不得反向；`narrative_lint.py` render + preflight 双跑，FAIL → exit 2。 |
| 4 | **覆盖对齐** | 每判断点须在本卡内找到支撑数据；进论文头条 claim 的 cell（如 RDEES）必有专属门产物；子组卡必含子组数据；条件性判断点按实际 run 裁剪。**L11 期加「Abstract 扫描发现无卡 cell→补卡门」**（SP5/6 时刻 Abstract 尚不存在，规则挂 L11 不悬空）。 |
| 5 | **三字段机读披露** | `presented_via`/`evidence_opened`/`decision`/`presented_question` 非占位（signed 时）；它们是两段式披露的机读事实源，Supplement 人审强度措辞由它们生成（不由 agent 措辞决定）。缺 → exit 1。 |

> **公理1 作用域**：新校验只对**有 `decision_block` 指针的信任链载荷门**加 exit-code；(a) 段教育导语、方法学叙述**不设硬门**。**载荷门必带 `decision_block` 指针**（= 进入 G1 强制链的开关）。
> **公理8 好偏离通道不堵**：自动预筛这类好偏离在新体系下仍能发生——落决策档 + 最近签核门显式呈现 + 事后追认/回滚；hook 只被动记录呈现事实，不拦截任何工具调用。

### 0.5.4 AskUserQuestion 适配（emit 侧两条工程约束）

- **逃逸项名额**：AskUserQuestion 每题 ≤4 选项。「打开审核文档」下钻项占一位 → **块侧 options 收敛 ≤3 给逃逸项留位**（04a/06a/07a/07b 现均 2-3 选项）；若块已 4 选项，逃逸退化为系统 "Other" 自由文本出口（record 侧仍检出下钻并拒签）。
- **why_you 呈现**：AskUserQuestion 无 rationale 原生字段 → `emit` 后主 Agent **先讲 why_you（教育句）+ evidence 下钻，再调 AskUserQuestion**。`question` 字段必 == 块 `question_text` 逐字（why_you 别折进 question，否则 hook 假 MISMATCH）。
- **「打开审核文档」= 下钻不算签**：用户选它 → 主 Agent 重新 emit 发问，不写 signed。

### 0.5.5 威胁模型边界（诚实声明——强制链保证什么、不保证什么）

**G1 强制链 = 防「塌缩」的合规棘轮，不是防「恶意」的防篡改封条。** 这条边界必须对用户说清（公理5 诚实披露精神）：
- **保证（防塌缩）**：agent 图省事**现编终端摘要 / 照抄模板 / 代写 signed** 会被拦——现编→`question_hash` 对不上现块（exit 2）；手写 signed 却留 PENDING→exit 2；判断点引用不存在的图→exit 2；叙事与数字矛盾→exit 2。这治的是实战真实病根（懒惰照抄，非恶意）。
- **不保证（不防恶意伪造）**：一个**完全对抗**的 agent 若自造一个自洽的决策块（写自利问题）、自算正确 hash（`decision_block_util` 是公开的）、手填三字段、evidence 指向真实存在文件 → preflight 会放行。`question_hash` 只锁**完整性**（签后未被篡改），不锁**真实性**（块确来自真实呈现）。真实性的唯一机器锚是 PreToolUse hook 的 `core_hash` sidecar——而它是**增强级 WARN**（§9.1）。
- **两段式兜底**：这条边界正是「事后署名人审核包」（G2/L12.5）存在的理由——真正的独立人类审核在事后从 0 走查，不依赖运行中强制链防住一个说谎的 agent。
- **可选加固（v2，需用户决策，勿擅升）**：①preflight 增校验 (f) 正文非模板态（堵「手写 frontmatter signed 但 (f) 留模板态」的懒惰旁路）；②hook `core_hash` MISMATCH 从 WARN 升 FAIL（E4，待 hook 普及）。二者都提高对抗成本但不改变「防塌缩非防恶意」的本质。

---

## 1. 7 签核门权威表（与 INTERFACE_LOCKS 锁5 §3.4 + signoff_preflight.py 真值表逐字一致）

| 门 | 名称 / 触发时机 | 审核卡（viewer，S6 渲染器产） | gate artifact（markdown，preflight 读） | 下游阻断 | 硬检查触发器（二元 fail，先于签核） |
|---|---|---|---|---|---|
| **SP1** | 检索+纳排冻结｜L4 检索式定稿、种子召回 100% 后 | 检索冻结卡（13c §3） | `decisions/04a_search_freeze_card.md` | L5 检索执行 + L6 筛选 | 种子召回率 = 100%（卡 frontmatter `seed_recall`） |
| **SP2** | 筛选分歧/抽样｜L6 双盲筛选 + κ 算完 | 筛选审核清单（13c §2） | `decisions/06a_screening_signoff.md`（伴生；队列 `L6_human_review_queue.csv`） | L7 提取 | κ `overall_verdict` ≠ block（`kappa_json` 指向 compute_kappa_icc.R JSON） |
| **SP3** | 提取放量前校准｜L7 正式提取前 | 金标准校准报告（13c §1.1） | `decisions/07a_calibration_report.md` | L7 正式放量提取 | 关键数值精确匹配 = 100%（`key_numeric_match`）+ `overall_verdict` ≠ block |
| **SP4** | 提取低置信全审｜L7 放量后每批 | 低置信清单 + 数值核对卡（13c §1.2/§1.3） | `decisions/07b_extraction_signoff.md`（伴生；队列 `L7_human_review_queue.csv` + `L7_numeric_verify_*.md`） | L9.1 效应量计算 | 每篇数值核对卡每行有 ✓/✗、无未决（`numeric_verify_complete`==true） |
| **SP5** | 模型+异质性+依赖｜L9.4/9.5/9.3 跑完 | R 统计审核卡（13b §2.1/2.2 + 六段） | `decisions/09.4_audit.md` + `decisions/09.5_audit.md`（多产物门） | L9.6 子组 + L9.8 敏感性 + L9.9 发表偏差 | audit JSON 无 RUN_*/DATA_* 红 + 有 sessionInfo + exit_code==0（`audit_json`） |
| **SP6** | 解读+调节+PB+敏感性｜L9.6/9.8/9.9 跑完 | R 统计审核卡 + claims-vs-data（13b §2.3-2.5 / 13c §4.1） | `decisions/09.6_audit.md` + `decisions/09.9_audit.md` + `L11_claims_vs_data.md`（多产物门，**逐产物按类型硬检查**） | L11 写作 | **两 audit 卡**（09.6/09.9）= audit 硬检查（无 RUN_*/DATA_* 红 + sessionInfo + exit_code==0，各自 `audit_json`）；**`L11_claims_vs_data.md` = signoff_only**（claims 对不对是人审决策，不做 audit 硬检查、不读 `audit_json`，只软门校 `status==signed`） |
| **SP7** | 引用终审｜L11 终稿出 | 引用 HTTP 核验报告（13c §4.2） | `L11_ref_verify_report.md` | 终稿交付/定稿 | verify_http 无未处理红项（疑幻觉引用；`verify_json`） |

> 签核点编号 = **SP1..SP7**（锁 §0.3，与筛选触发器 S1-S4/T1-T4、Session S2-S8 消歧）。
> **多产物门（SP5/SP6）硬检查是【逐产物按其类型】做的，不是门级一刀切**：每个产物自带硬检查类型——
> audit 卡（09.4/09.5/09.6/09.9_audit）→ audit 硬检查（读各自 `audit_json`）；
> `L11_claims_vs_data.md` → **signoff_only**（claims 是人审决策，不做 audit 硬检查；**绝不因缺 `audit_json` 而 fail**，避免"假红"把无需 audit 的产物拦死）。
> 整门判定：**所有**对应 markdown 都须 signed + 各自类型硬检查过，任一不过即拦整门。
> 通用原则：某产物不需要某 JSON 时，缺指针**不算硬失败**；只有"该产物类型硬检查确实需要某 JSON 而它缺失"才 fail（既不假绿、也不假红）。

---

## 1.5 扩展门族（G3 additive：SP1b 注册内容门 + SP6b 注册↔Methods 对账门）

> **本节 additive**（G3，2026-07-03，分支 `step3-productization`）。§0.5 / §1 七门表**不动**。上级权威：`10_Step3产品化蓝图_v1.1.md §5-G3` + `G3_execution/G3_设计规格.md`（冻结契约）。
> **SP1b / SP6b 是 G3 additive 扩展门，均为独立 main-branch（`run_sp1b` / `run_sp6b`，不进 GATES/HARD_CHECKS dict、不走 `run_gate`/`evaluate_artifact`），完全隔离于 SP1-SP7 七门语义**（复刻 L12.5 隔离范式）。引擎 = `scripts/registration_reconcile.py`（G3 新建；对账逻辑集中于此，preflight 只做薄消费）。
> **为什么加这两门**：实战注册的三水平主模型降级为两水平、一路到终稿都没对上账、甚至写出"no amendments"——**流程里根本没有"注册↔终稿对账"这道门**。SP1b 冻结"注册时承诺了什么"，SP6b 核"终稿做的与注册承诺是否对得上"。

| 门 | 名称 / 触发时机 | 产物（gate artifact + 侧车/verdict） | 下游阻断 | 硬检查触发器（二元 fail，先于签核） |
|---|---|---|---|---|
| **SP1b** | 注册内容门｜**预注册提交前**（L3 协议起草、承诺清单同源投影后） | `decisions/SP1b_registration_content_card.md`（人签，六段 a-f + 决策块）+ `registration_commitments.yaml`（承诺清单）+ `registration_commitments_verdict.json`（`commitments_verdict` 指针） | 预注册提交 / 正式注册（承诺未冻结不得提交） | `validate-commitments` verdict `ok:false`（`schema_complete:false` / `p0_all_filled:false` / `kickoff_present:false` / `kickoff_unpresented_downgrades` 非空） |
| **SP6b** | 注册↔Methods 对账门｜**SP7 前**（L11 终稿出后、引用终审前） | `Deviations_table.md`（人读偏离表）+ `registration_reconcile_verdict.json`（`reconcile_verdict` 指针）+ `disclosure_reconcile_verdict.json`（`disclosure_verdict` 指针，可选） | SP7 引用终审 / 终稿定稿交付 | 任一 verdict `ok:false`：`uncovered_deviations` 非空 / `conformance_contradiction.contradiction:true` / `disclosure-check` `normalized_match:false` / `abstract_assertions` 有 `needs_limiter!=none 且 limiter_present:false`（**纯硬门，无独立签核软门**） |

**门内不变量（与 SP1-SP7 同一脊柱）**：
- **SP1b** 有签核软门（人签承诺清单）：判定顺序恒 **缺文件(3) > validate ok:false(2) > `user_signoff.status`!=signed(1) > PASS(0)**。签核软门为 `run_sp1b` 内联读 `user_signoff.status`（不复用 G1 `evaluate_artifact`；`question_hash` 等 G1 增强校验对 SP1b 为**可选**，不作硬前提）。
- **SP6b** 是**纯硬门**（对账是机器事实、无独立签核）：判定顺序恒 **缺文件(3) > 任一 ok:false(2) > PASS(0)**。**claims 扩围的机器强制在此折叠**（SP6b 已读 `methods_claims`）——注册符合性断言矛盾（`conformance_contradiction`）+ 流程描述过声（`disclosure-check`）+ Abstract 缺限定语（`abstract_assertions`）三类硬拦全在 SP6b，**不碰 SP6 / `run_gate`**。
- **变更时点门**（`decisions_templates/change_point_card.md`）不是编号 SP 门、不进 preflight 真值表；其产物 `deviations_ledger.yaml` 由 SP6b `reconcile` 反向强制"偏离必须有 ledger 覆盖"。详见 `systematic-review/references/L2-protocol-registration.md §8` + `meta-analysis/references/L11-mars-reporting.md §8.5-8.7`。

**preflight 命令示例（照 §2 体例，派下游前跑，$?≠0 即停）**：

```bash
PREFLIGHT=skills/review-methodology-foundations/scripts/signoff_preflight.py
RECON=skills/review-methodology-foundations/scripts/registration_reconcile.py
# 三子命令：位置参数 + --out-dir（verdict JSON / 偏离表按设计规格 §5 命名落 --out-dir）。

# ── SP1b（预注册提交前）──
# 1) 机检承诺清单（协议起草 agent 已同源产出 registration_commitments.yaml）→ registration_commitments_verdict.json
python "$RECON" validate-commitments decisions/registration_commitments.yaml --out-dir decisions/
# 2) 人签 SP1b 卡（走 signoff_ask.py record 通道，agent 不许手写 signed）
# 3) preflight（提交预注册前跑）
python "$PREFLIGHT" --decisions-dir decisions/ --gate SP1b || { echo "SP1b 未过，不得提交预注册"; exit 1; }

# ── SP6b（L11 终稿出后、SP7 前）──
# 1) 对账：commitments(注册侧) vs methods_claims(Methods 侧，L11 writer 从 decisions/ 同源产出)
#    [+ 可选 deviations_ledger.yaml，第三位置参 → 偏离覆盖检测] → registration_reconcile_verdict.json + Deviations_table.md
python "$RECON" reconcile decisions/registration_commitments.yaml decisions/methods_claims.yaml \
       decisions/deviations_ledger.yaml --out-dir decisions/
# 2) 披露勾稽（可选）：_disclosure.md vs methods_claims.human_oversight_disclosure 规范化 diff → disclosure_reconcile_verdict.json
python "$RECON" disclosure-check 03_交付/审核包/_disclosure.md decisions/methods_claims.yaml --out-dir decisions/
# 3) preflight（派 SP7 / 定稿前跑）——纯硬门
python "$PREFLIGHT" --decisions-dir decisions/ --gate SP6b || { echo "SP6b 未过，不得进 SP7 / 定稿"; exit 1; }
```

---

## 2. 每门 preflight 命令示例（派下游前跑，$?≠0 即停）

所有命令在 run 目录（`decisions/` 的父目录）执行，`signoff_preflight.py` 在
`skills/review-methodology-foundations/scripts/`。硬检查所需 JSON 路径由 gate markdown
frontmatter 的指针字段（`kappa_json`/`audit_json`/`verify_json`）定位，或用 `--json` 覆盖。

### 2.0 G1 签核完整命令流（vNext：emit → 答题 → record → 渲染 → preflight）

```bash
SCR=skills/review-methodology-foundations/scripts
ASK=$SCR/signoff_ask.py
PREFLIGHT=$SCR/signoff_preflight.py
RAC=skills/meta-analysis/scripts/render_audit_card.R

# ── 统计门（SP5/SP6）：先渲染卡（emit 决策块 + 六段），L9.9 必带真实 funnel 图 ──
#   render 自动回填 gate frontmatter 全部 preflight 所需字段（audit_json / decision_block /
#   question_hash: PENDING / presented_via / evidence_opened 占位）——无需主 Agent 手补指针
#   （治实战『decisions/decisions/』类手动指针 bug）。故本命令流可直接 copy-paste，无中间手工步。
Rscript "$RAC" --json 02_工作产出/L9/cells/NED_famI_flags.json --phase L9.9 \
        --out decisions/09.9_audit.md \
        --funnel 03_交付/figures/Fig5_funnel_NED.png   # ★ L9.9 必带：图物理存在才配问「看图」，缺则渲染 fail

# ── 所有门通用：签核助手是唯一合规提问/回填通道 ──
# 1) emit：读决策块 → 回填 question_hash → 打印 AskUserQuestion payload（主 Agent 逐字传给工具）
python "$ASK" --gate-file decisions/09.9_audit.md emit
#    主 Agent：先口头讲 why_you（教育句）+ 提供 evidence 下钻，再用打印的 payload 调 AskUserQuestion 工具。
#    用户选「打开审核文档」= 下钻，不算签 → 重新 emit 发问。

# 2) record：把用户答案回填为 signed + 三字段 + (f)段（唯一写 signed 的通道；agent 不许手写 signed）
python "$ASK" --gate-file decisions/09.9_audit.md record \
        --answers answers.json --evidence-opened true \
        --by "<署名人>" --decision "<一句话拍板>"

# 3) preflight：派下游前跑（校验 hash/证据/叙事/三字段 + 原有硬检查/签核）
python "$PREFLIGHT" --decisions-dir decisions/ --gate SP6 \
        --askui-capture-dir "$CLAUDE_PROJECT_DIR/.askui_captures" \
        || { echo "SP6 未过，停"; exit 1; }
#    --askui-capture-dir 可省（默认按 CLAUDE_PROJECT_DIR / walk-up 解析 hook 捕获池）；hook 三态全 WARN 不改判定。
```

### 2.1 每门 preflight 命令示例（派下游前跑，$?≠0 即停）

```bash
PREFLIGHT=skills/review-methodology-foundations/scripts/signoff_preflight.py

# SP1（派 L5/L6 前）
python "$PREFLIGHT" --decisions-dir decisions/ --gate SP1 || { echo "SP1 未过，停"; exit 1; }

# SP2（派 L7 前）—— 硬检查读 06a frontmatter 的 kappa_json
python "$PREFLIGHT" --decisions-dir decisions/ --gate SP2 || { echo "SP2 未过，停"; exit 1; }

# SP3（派 L7 放量前）
python "$PREFLIGHT" --decisions-dir decisions/ --gate SP3 || { echo "SP3 未过，停"; exit 1; }

# SP4（派 L9.1 前）
python "$PREFLIGHT" --decisions-dir decisions/ --gate SP4 || { echo "SP4 未过，停"; exit 1; }

# SP5（派 L9.6/9.8/9.9 前）—— 多产物门，09.4_audit + 09.5_audit 都须过
python "$PREFLIGHT" --decisions-dir decisions/ --gate SP5 || { echo "SP5 未过，停"; exit 1; }

# SP6（派 L11 前）—— 09.6_audit + 09.9_audit（audit 硬检查）+ L11_claims_vs_data（signoff_only）都须过
python "$PREFLIGHT" --decisions-dir decisions/ --gate SP6 || { echo "SP6 未过，停"; exit 1; }

# SP7（终稿交付前）
python "$PREFLIGHT" --decisions-dir decisions/ --gate SP7 || { echo "SP7 未过，停"; exit 1; }

# 用 --json 覆盖硬检查 JSON 路径（gate frontmatter 未填指针时）
python "$PREFLIGHT" --decisions-dir decisions/ --gate SP5 --json sidecar/L9.5_flags.json
```

---

## 3. preflight 退出码语义（供下游 Bash `$?` 消费）

| 退出码 | 含义 | 触发 | 主 Agent 动作 |
|---|---|---|---|
| **0** | 放行 | signed + 硬检查通过 | 派发下游 |
| **1** | 未签 / rejected（软门未过） | `user_signoff.status` != signed（pending/缺失/rejected） | 停；rejected → 触发本环节重做（重做后新版 status 重置 pending） |
| **2** | 硬检查 fail（二元） | 红灯/可复现性/κ block/召回<100%/引用红 等 | 停；**不看签核状态**——红灯由 R/脚本算，先于软审（北极星#2） |
| **3** | gate 文件缺失 | gate artifact 不存在 | 停（视作未签）；先产出 gate markdown |
| **4** | 用法/参数错 | `--decisions-dir` 非目录等 | 修命令 |

**判定顺序（硬约束先于软评，锁3 §3.3 — 不可调换）**：
文件缺失(3) → 硬检查(2) → 签核(1) → 放行(0)。硬检查命中即拦，**不看签核状态**——
即使人签了 signed，只要 audit 红灯/κ=block/召回不足/引用红，照拦不误（防"人盲签放行带病结果"）。

---

## 4. 在 SubAgent prompt 里如何引用门控

派任何**跨签核点下游阶段**的 SubAgent 前，主 Agent 在自己的编排里跑 preflight（不是让 SubAgent 跑——
SubAgent 一旦被派出就已越过门）。在 SubAgent prompt 里写明上游门已过的前提即可，例如：

> 「本任务是 L7 提取放量。前置门 SP3（07a_calibration_report.md）已由主 Agent 跑 preflight 确认 signed +
> 校准硬检查通过（exit 0）。若你发现校准数据异常，停下回报主 Agent，不要自行放量。」

横切口径（写进监督模式总编排，不写进 S5 独占的 L9.9 / S4 的 SKILL §4.2——owner 边界）：
**"派 X 前 Bash 跑 `signoff_preflight.py --gate <SPn>`，`$?`≠0 则停，不派 X。"**

---

## 5. 平衡原则落地（放手 vs 设真门 —— 自评锚点，规划 §8 表）

监督模式的第二条不变量：**两边都不过拟合**。既不处处拦人审，也不放任 Agent 自动跑过关键判断。

| 放手（不拦人审，能自动过就放手） | 设真门（人必审，关键不可逆点） |
|---|---|
| 绿档字段免审（SP3 校准定档） | SP1-SP7 七个不可逆冻结点 |
| κ/ICC verdict=pass 且无红灯 → 无人审队列 | 双提取分歧（T3）/ 低置信（T1）/ 关键数值（T2）/ 红档（T4） |
| 双盲一致项自动放行（折叠，不展开给人） | 统计卡红/黄灯（R 算） |
| 可逆中间产物不设门（北极星#7） | 主张超数据 / 黄红引用 |
|  | 审核面有上限（超限收紧上游，不甩长清单） |

判据：**这个判断点可逆吗？** 可逆 → 倾向放手（错了能改）；不可逆（冻结检索式/筛选定稿/放量/进计算/进终稿/定稿）
→ 设真门。**红灯由 R 算，不由人/LLM 软化**（北极星#2；红灯命中即硬 fail，签核也救不回）。

---

## 6. 审核面上限 + 防橡皮图章（北极星#6 / 13a §4.2）

防橡皮图章三反模式（13a §4.2）：**rubber-stamping**（无脑点接受）、**complacency**（看多了麻木）、
**batching**（长清单一次性扫）。缓解机制：

### 6.1 每门队列上限（超限 → 收紧上游，不甩长清单）

队列超上限**不是"让人审更多"，而是"上游过滤没做好"的信号** → 收紧上游过滤（提高 AI 置信阈值 /
增派 AI 预处理 / 重抽），把待审量压回上限内。建议上限口径（可据项目规模微调，写进 run 配置）：

| 门 | 队列上限口径（建议） | 超限动作 |
|---|---|---|
| SP2 | 分歧 + uncertain + 抽样合计 ≤ 总记录的 ~15%（或绝对 ≤ 50 条/批） | 提高筛选 AI 置信阈值 / 精细化纳排标准重筛 |
| SP4 | 每批低置信（T1-T4）条数 ≤ ~30 项 | 提高提取 AI 置信阈值 / 增派预处理 / 缩小批量 |
| SP5/SP6 | 统计卡判断点恒定 1-3 个/卡（审核卡六段⑥本就上限 3） | 已结构性上限，无需额外收紧 |
| SP7 | 人只审 (黄+红+unverified)（verify_http 已自动放行全绿） | 红项多 → 回查引用来源质量 |

### 6.2 负样本注入（opt-in，默认关 —— D6 裁定：运行中不用）

> **D6 用户裁定（2026-07-03，写进规范）**：监督模式**运行中的门不做负样本注入、不加考验人的摩擦**（两段式哲学 §0.5.1：运行中=心流优先的知情确认，「独立判断」发生在事后审核包 G2/L12.5，不在运行中）。故该机制**维持 spec-only / opt-in-off 原状**，本规范任何位置**不得出现「默认 on」**。它保留为一个文档化的、纯审核质量监控用的可选开关（如未来 dogfood 需标定签字含金量时由用户显式开），默认关闭。

偶发在队列注入**已知错误项**检测无脑点确认（验人是否真在审）。**默认关闭**——若追踪不严会污染数据。
契约：
- **默认 off**；提供 opt-in 开关（run 配置 / CLI 标志），文档化即可，不强制开。
- 注入项**永久标记**（如 `_injected_negative: true`），可追溯。
- **注入项绝不进最终数据**（不进 screening_final / extraction_final / 任何合并计算）——硬约束。
- 用途纯属审核质量监控（人若把注入的已知错误点成"接受"→ 该审核员在橡皮图章，回收重审）。

---

## 7. 用户面解释（人话，CARD_NARRATIVE_VOICE 精神）

给教授/审核员看的一句话：

> 「AI 把检索、筛选、提取、统计、写作都先做了一遍。在 7 个关键的、改了就得重来的节点上，
> 它停下来给你一张为这个节点定制的卡——卡上红灯是程序自己算的（不是 AI 嘴说的），
> 数字旁边是人话解释。你看一眼，同意就签字放行，不同意就打回让它重做。
> 不签字，下一步根本跑不起来——这不是提醒，是程序拦着。
> 能自动过的（双方一致、绿档字段）它就自己过了，不烦你；只有真该你拍板的才递到你面前，
> 而且每次递的量有上限，不会甩你一张读不完的长清单。」

---

## 8. 与 INTERFACE_LOCKS 一致性自检

- [x] 7 门 gate artifact 文件名 = 锁5 总表 + 锁5 澄清段（SP2→06a、SP4→07b 伴生 markdown）。
- [x] 缺签阻断下游 = 锁3 §3.4 逐点。
- [x] 硬检查触发器 = 锁5 §3.4 + 锁1（RUN_*/DATA_*/sessionInfo/exit_code）+ compute_kappa_icc.R（overall_verdict）+ verify_http（红项 exit 1）。
- [x] 判定顺序硬约束先于软评 = 锁3 §3.3。
- [x] user_signoff 三态 pending/signed/rejected = 锁3 §3.3。
- [x] ~~两件产物模型~~ → **卡/gate 合一模型**（G1 vNext §0.5；唯一人面文档=gate markdown，HTML 卡=可选增强）= 锁5 G1 段。
- [x] 多产物门逐产物按类型硬检查（WS-F 集成测试缺陷修复）：audit 卡→audit 硬检查、claims-vs-data→signoff_only，
      不因缺 audit_json 假红；既不假绿也不假红。test_signoff_preflight.py S13/S14/S15 实跑证。
- [x] **G1 强制链**（§0.5）：同源 hash（question_hash）/证据完备/叙事 lint/三字段 = 锁3 §3.3 G1 additive 段；六段骨架 a-f = 锁5 G1 段。test_signoff_preflight.py 16→25 场景（S16-S21 负例三连+三字段+向后兼容+hook 三态）+ S8 pilot 不回归实跑证。

---

## 9. G1 运行操作补充（vNext，2026-07-03）

### 9.1 PreToolUse hook（增强级真强制点；缺失 WARN 非 FAIL）
- 配置随 skill 发布：`scripts/hooks/settings.hooks.snippet.json`（matcher=AskUserQuestion → `capture_askui.py`），用户合并进 `settings.json`（步骤见 `scripts/hooks/README.md`）。
- 机制：hook 捕获 AskUserQuestion 真实入参 → 内容寻址捕获池 `$CLAUDE_PROJECT_DIR/.askui_captures/`（hook 不知 gate，靠 `core_hash` 反查）；preflight 用块派生同一 `core_hash` 找匹配。**恒 exit 0、被动记录、不拦截任何工具调用**（公理8）。
- 强制力：preflight 三态 MATCH/MISMATCH/ABSENT **全 WARN，不改退出码**（记录级 hash/三字段已治病根）；G10 doctor 查 hook 在位（`askui_sidecar_util.py doctor`）。**升 FAIL 需用户显式决策，勿擅升**。
- 覆盖边界（诚实）：抓得住 question 文本被改（正是「agent 现编」病根）/header/option label 改增删/题序改；不覆盖 option description/why_you/「(推荐)」是否被删（后者由 emit/记录级把关）。

### 9.2 运行数据手术留痕（U-36，一行规则）
运行中对已冻结数据的手术（改共识 CSV / 改 verify 裁定 / 任何绕过双人流程的数据改动）**必须留痕为决策档或 sidecar**（含改了什么/证据/回滚命令，照 07b §三修正表体例），**禁 silent 手术**。固定脚本的执行（audit_parse/preflight 类）不属手术；「改共识值」类属手术，须留痕。

### 9.3 SP2 伴生人审队列 → G2 接线
`L6_human_review_queue.csv`（双盲筛选分歧/抽样工作队列）= SP2 签核时随 06a 一并呈现；preflight 只确认其在场（缺→WARN，重组不重采）。**接线**：该队列 → **G2 署名人审核包的审核站 B 类**（分歧仲裁 / 抽样复核工作项）的输入。preflight 不消费队列内容（内容对错是人审决策，非脚本红灯）。

### 9.4 全文层双人（U-16，与 SR SKILL 主文协同）
SP2 preflight additive 读 06a `fulltext_kappa_json` 指针（全文筛=双人的 κ）：缺指针/文件/verdict=block **WARN 起步**（不拦存量门）。**SR SKILL 主文已把「全文筛=双人」升为与标题/摘要双盲同级的方法学硬点**；preflight WARN→FAIL 的机械升级为独立决策（E4 渐进，未来随 hook 普及或 SR 强制统一升）。
