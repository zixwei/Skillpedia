# 提取/筛选校准 + 低置信清单 + 数值核对卡 —— 运行时协议

> 撰写：S6B 监督工作流 SubAgent（2026-06-23）｜ 分支 `step2-buildout`
> 权威级别：**Decisional**（监督模式 SP2/SP3/SP4 的运行时执行协议；S6B 独占新建 reference）
> 性质：把 13c §1（金标准校准 + 低置信清单 + 数值核对卡）+ 13c §2（筛选审核清单）从"字段级设计"做成 **"怎么真跑" 的运行时协议 + 生成规则**。
>
> **本协议不重抄 13c 的设计**——设计权威在 13c；本协议只回答：**用什么命令、在哪一步、产出哪个文件、verdict 怎么映射到档位、档位怎么变成 preflight 的阻断**。
>
> **谁读这份**：监督模式下 L6/L7 的 AI 生成端（生成清单/卡/校准报告）+ SP2/SP3/SP4 伴生 markdown 签核门的内容来源 + preflight 阻断门的 verdict 消费方。
>
> **阈值不另造**：所有 κ/ICC → 绿/黄/红档的阈值**全部引用** `meta-analysis/scripts/compute_kappa_icc.R` 的 `verdict_*` 函数（其阈值取自 13c §1.1/§2）。本协议不重新定义阈值，只规定"怎么把脚本算出的 verdict 接进工作流"。

---

## 0. 三件事，一条主线

教授要的不是"有个人审一下"，是三件能落地的事：

1. **先知道 AI 能信哪些字段**——人手编 10-20 篇金标准，AI 用同一套正式 prompt 也提一遍，程序按字段算两边对得有多齐，出一张"哪些字段能闭眼信、哪些得盯、哪些得全审"的表（SP3 校准）。
2. **放量后只审该审的**——绿档字段免审，只把"AI 自己没把握的 / 进计算的关键数字 / 两次提取对不上的 / 校准定为红档的"挑出来给人（SP4 低置信清单 + 数值核对卡）。
3. **关键判断点真拦得住**——κ/ICC 不是报个数就完，它直接决定放不放行：筛选 κ<0.40 程序判"重做"，下游就真启动不了（SP2/SP3 → preflight 阻断门）。

主线（贯穿 SP2/SP3/SP4）：**程序按规则算 verdict（红黄绿灯）→ 据 verdict 分档 → 红档/block 进强制人审或阻断下游 → 人在伴生 markdown 签字 → preflight 读签字 + 读 verdict 决定下游能不能跑。** 北极星 #2（红灯由 R 算）+ #4（风险分层不全审不随机抽）+ #5（结构性强制门）。

---

## 1. 一致性引擎是怎么算的（运行时事实，照此调用）

引擎 = `meta-analysis/scripts/compute_kappa_icc.R`。**只调用，不改。** 接口：

```bash
Rscript compute_kappa_icc.R --mode <screening|extraction> \
    --coder1 <csv> --coder2 <csv> [--key <对齐键列>] [--out <json>] \
    [--profile <strict|learning>]
```

- `--mode screening`：两编码者对每条记录的 include/exclude → 整体 Cohen's κ + 混淆矩阵 + κ 仪表盘 verdict。
- `--mode extraction`：宽表，每列一字段 → 分类字段算 κ、连续字段算 ICC(2,1)，**逐字段一行 verdict + tier**。
- `--key`：是**对齐键**（`study_id`/`record_id`），不是决策列。screening 决策列自动探测（`decision`/`include`...）。**陷阱**：不要把决策列名传给 `--key`，否则行被错折叠、κ 失真（见 fixtures/README §5）。
- `--out`：JSON 输出路径；同名 `.md` 摘要自动写到旁边。
- `--profile`：`strict`（默认）/ `learning`，切换红/绿档阈值（13c §1.1 双档线）。监督模式默认走 `strict`（继承严格模式方法学完整度）；学习模式选 `learning`。

引擎产出两件，本协议都要用：
- **JSON**（机器消费）：顶层 `overall_verdict`（`pass`/`caution`/`full_review`/`block`）+ `overall_action` + `items[]`（每项 `target`/`metric`/`value`/`tier`/`verdict`/`action`/`crossvalidation`）。preflight 读 `overall_verdict`。
- **Markdown**（人读摘要）：字段级分档表，是校准报告"字段级一致率分档表"的现成骨架。

**退出码语义（关键）**：引擎运行成功就退 0，**`verdict=block`/`full_review` 不改退出码**——阻断由下游 preflight 读 JSON 的 `overall_verdict` 决定，引擎只负责"算对 + 判档"。所以"算"和"拦"是两个独立动作：引擎算、preflight 拦。

---

## 2. κ/ICC → 绿/黄/红档 → preflight 阻断：映射链（闭合）

这是本协议的脊柱。一条链从"程序算出的数"走到"下游能不能跑"，每一段都引用既有实现，不另造。

### 2.1 verdict → 档位（引用引擎 `verdict_*` 函数，阈值不另造）

| 场景 | 引擎函数 | 阈值（取自 13c，引擎已实现） | verdict → 档位 |
|---|---|---|---|
| 筛选整体 κ | `verdict_screening_kappa` | κ≥.80 / .60-.80 / .40-.60 / <.40 | pass / caution / full_review / **block** |
| 提取-分类字段 κ | `verdict_extraction_kappa` | strict：κ<.70→红；κ达线且一致率(po)≥.98→绿；之间→黄。learning：.60 / .95 | full_review(红) / caution(黄) / pass(绿) |
| 提取-连续字段 ICC | `verdict_extraction_icc` | strict：ICC<.75→红；ICC≥.90→绿；之间→黄。learning：红线.60 | full_review(红) / caution(黄) / pass(绿) |
| 提取总判 | `aggregate_verdict` | 任一 block→block；否则任一 full_review→full_review；否则任一 caution→caution；全 pass→pass | overall_verdict |

> **绿/黄分界靠一致率(po)不只靠 κ**：引擎对分类字段同时输出 po，κ 达红档线之上还要 po≥绿档线才进绿，否则黄。这是 13c §1.1"一致率≥98%/95%"的落地，引擎已实现，本协议照用。

### 2.2 档位 → 放量动作（SP3/SP4）

- **绿档（pass）**：AI 可靠，放量后**免审**，只留痕。不进低置信清单。
- **黄档（caution）**：AI 较可靠，放量后**`certainty=low` 抽审**（命中 SP4 触发器 T1 才进清单）。
- **红档（full_review）**：AI 不可靠，放量后该字段**100% 人审**（命中 SP4 触发器 T4）+ 改 AI prompt 重校。
- **关键数值字段**（mean/SD/n/r/ES/方向 等，锁2 §2.3 清单）：**无论一致率多高都不进绿档**——一律走 §5 数值核对卡 100% 核对（SP4 触发器 T2）。这是引擎之外的硬规则：引擎给的绿档对关键数值字段被本协议**强制降级为"走数值核对卡"**（13c §1.1 line 129"关键数值字段无论一致率多高都不进绿档"）。

### 2.3 verdict → preflight 阻断（北极星 #5 结构性门）

preflight（`signoff_preflight.py`，本轮另一 SubAgent owner）按"硬约束先于软评"判定。本协议规定其**消费 κ/ICC JSON 的算法**：

| 签核点 | 硬检查（二元 fail，先评，不看签核状态直接拦） | 软门（签核检查） |
|---|---|---|
| **SP2** 筛选 | 读筛选 κ JSON：`overall_verdict == "block"`（κ<0.40）→ exit≠0，拦 L7（重做筛选） | `06a_screening_signoff.md` 的 `user_signoff.status != "signed"` → 拦 L7 |
| **SP3** 提取校准 | 读校准提取 κ/ICC JSON：`overall_verdict == "block"` → exit≠0（关键数值字段不达标/退化）；+ 关键数值字段精确匹配率<100% → exit≠0，拦 L7 放量 | `07a_calibration_report.md` 的 `user_signoff.status != "signed"` → 拦 L7 放量 |
| **SP4** 提取低置信 | 每篇数值核对卡每行必有 ✓/✗（缺则该篇未签核完成）→ exit≠0，该篇不进 L9.1 | `07b_extraction_signoff.md` 的 `user_signoff.status != "signed"` → 拦 L9.1 |

**链闭合检验**（本协议自证）：筛选 κ=0.24 → 引擎 `verdict_screening_kappa` 判 `block` → JSON `overall_verdict=block` → SP2 preflight 硬检查读到 block → exit≠0 → L7 启动不了。**每一段都有既有实现或既锁契约支撑，无断点。** 实跑证据见 §8。

> **`full_review` 与 `block` 的区别**（给 preflight）：`block`（筛选 κ<0.40）= 硬阻断，必须重做，连签核都不放行；`full_review`（提取有红档字段）= 不阻断"放量本身"，但红档字段那些值**必须 100% 进 SP4 人审清单**（不是免审），且校准报告须人签核"接受这些红档字段全审后放量"。即：block 拦的是"能不能进下一步"，full_review 拦的是"哪些字段能免审"。

---

## 3. SP3 金标准校准协议（运行时流程）

**目标**：放量前一次性回答教授"AI 哪些字段能信、准确率多少"，并据此定绿/黄/红档。

### 3.1 运行时步骤

```
Step 0  人手工编码 N_cal 篇金标准（N_cal=10-20）
          ↓ 用实验室编码表字段（SSOT-EXTRACTION-FIELDS，含 _page/_value/方向）
          ↓ 落 calibration/gold_<coder>.csv（宽表，每列一字段，study_id 对齐键）
Step 1  AI 用正式流程同 prompt 对同样 N_cal 篇双提取（A∥B + 仲裁）
          ↓ 落 calibration/ai_extraction.csv（仲裁后值，列名与金标准对齐）
Step 2  跑引擎算字段级一致率（人金标准 = coder1，AI 仲裁后 = coder2）
          Rscript compute_kappa_icc.R --mode extraction \
              --coder1 calibration/gold_human.csv \
              --coder2 calibration/ai_extraction.csv \
              --out decisions/07a_calibration.json --profile strict
          ↓ JSON items[] 每字段一行 verdict+tier；overall_verdict=总判
Step 3  据 verdict 生成 decisions/07a_calibration_report.md（结构见 §3.3）
          ↓ 引擎 .md 的字段级分档表直接填进报告"二、字段级一致率分档表"
Step 4  人看报告签核（07a 的 user_signoff）：
          - overall_verdict=block / 关键数值字段精确匹配率<100% → 不放行，改 prompt 重校（回 Step 1）
          - 否则 → 人签 signed → preflight 放行 L7 放量
```

> **命令里 coder1=人金标准、coder2=AI**：引擎对两份 CSV 对称，但语义上"金标准对 AI"="AI 偏离金标准多少"。两份列名必须一致（引擎按共有非元数据列逐字段算）。

### 3.2 verdict → 校准报告档位（引用 §2.1，不另造）

引擎 JSON 的 `items[].tier`（green/yellow/red）+ `verdict` 直接是报告分档表的"档位"列：
- `tier=green` / `verdict=pass` → **绿档·免审**（关键数值字段例外，见 §2.2 降级规则）。
- `tier=yellow` / `verdict=caution` → **黄档·certainty=low 抽审**。
- `tier=red` / `verdict=full_review` → **红档·放量后 100% 人审 + 改 prompt**。

报告"一、达标总判"那行 = JSON `overall_verdict` + `overall_action`：
- `overall_verdict ∈ {pass, caution}` 且关键数值字段精确匹配率=100% → **达标放量**。
- `overall_verdict ∈ {full_review, block}` → **未达标 / 含红档**：block 必重校；full_review 可放量但红档字段全审（人须签核接受）。

### 3.3 校准报告生成规则（07a 内容来源）

`decisions/07a_calibration_report.md`（模板 S4 已建脚手架，本协议定运行时内容来源 + 签核回写）：

| 报告段 | 内容来源（算法） |
|---|---|
| frontmatter `user_signoff` | 锁3 §3.3 schema，`signoff_point: SP3`，初始 `status: pending` |
| 一、达标总判 | JSON `overall_verdict` + `overall_action` + 关键数值字段精确匹配率（人金标准 vs AI 逐值精确比对，须 100%）|
| 二、字段级一致率分档表 | JSON `items[]` 逐行：`target`(字段) / `metric`(κ或ICC) / `value` / `tier`(档) / `action`(放量策略)。引擎 `.md` 已渲染此表，直接搬 |
| 三、红档根因 | 对 `tier=red` 字段：人/AI 看金标准与 AI 值的具体分歧（举 1-2 例）+ 根因 + 是否已改 prompt（13c §1.1 样例格式）|
| 四、放量负载预估 | 绿档字段数(免审 0 人工) / 黄档数×预计 low 比例 / 红档数+关键数值字段数(每篇必出) → 每篇人审时间估算 |

**给教授的"AI 准确率多少"答案**：就是"二、字段级一致率分档表"。它逐字段列出 AI 与人金标准对得有多齐（κ/ICC + 一致率），高一致字段免审、低一致字段全审，阈值由这张表的数据驱动，不是拍脑袋。汇报时直接给这张表 + 总判那行。

### 3.4 SP3 签核回写 + preflight

人看报告 → 在 07a 的 `user_signoff` 写 `status: signed` + `decision: 达标放量 / 改派` → preflight 读 07a：`overall_verdict=block` 或精确匹配率<100% → 硬检查 exit≠0（不看签核）；否则 `status != signed` → 软门 exit≠0。两关都过 → 放行 L7 正式放量。

---

## 4. SP4 低置信清单（生成规则）

**目标**：放量后每批，只把"该审的"挑进 `L7_human_review_queue.csv`，其余信任 AI（留痕可追溯）。绿档不进。

### 4.1 四触发器（硬门，任一命中即进清单）

| 触发器 | 判据 | 来源 |
|---|---|---|
| **T1 低置信** | AI 自标 `extraction_certainty=low`（含 sparse n<30、CI 跨零等防御触发）| L7 certainty CSV |
| **T2 关键数值** | 字段 ∈ 锁2 §2.3 数值核对卡清单（mean/SD/n/r/ES/方向...）→ **无条件进**（即便 certainty=high）→ 走 §5 核对卡 | 锁2 §2.3 |
| **T3 双提取分歧** | A/B 两份提取同 (study_id,字段) 值不同（字段级 κ<.70/ICC<.75 触发仲裁，或仲裁后仍标低确信）| L7 双提取 |
| **T4 红档字段** | §3 校准报告定为红档（`tier=red`）的字段 → 该研究该字段所有值无论 certainty | 07a 报告 |

> 黄档字段仅 T1（low）时进；绿档不进（免审，留 `extraction_final.csv` 可回溯）。

### 4.2 排序（硬门先于软排序，13c §0.3）

清单生成后排序：**命中多触发器 + 关键数值在最前**，污染传播范围大的（mean/SD/n 错→整条 ES 错）排前。人从上往下审，时间不够砍尾部低风险，不漏头部高风险。

### 4.3 CSV 列 schema（13c §1.2，逐列）

`review_id` / `study_id` / `field`(SSOT ID) / `ai_value`(仲裁后) / `agent_A_value` / `agent_B_value` / `certainty` / `trigger`(T1-T4,可多个) / **`page_anchor`**(锚点,强制) / **`source_quote`**(原文片段,强制) / **`source_snapshot`**(截图路径,数值类必附) / `risk_note`(一句话为什么审) / `human_decision`(留空:✓/✗改/?存疑) / `human_note`(留空)。

**锚点是一等字段（北极星 #3）**：每条带 `page_anchor`+`source_quote`+`source_snapshot`（S3 已在 schema 保 `_page`/`_quote`/`_snapshot`，锁2 §2.3）。人不必翻 PDF，三者把出处搬到眼前。

---

## 5. SP4 数值核对卡（生成规则）

**目标**：进 L9.1 计算的 mean/SD/n/r/方向"错一个污染全链"→ **100% 核对，但用截图对一眼做到不痛苦**。每篇一张 `L7_numeric_verify_<study_id>.md`。

### 5.1 哪些字段进卡（100% 核对，无例外）

锁2 §2.3 数值核对卡字段清单：`n_intervention, mean_intervention, sd_intervention, n_comparator, mean_comparator, sd_comparator, events_intervention, events_comparator, r_value, n_total, effect_size_value, t_or_F_value, p_value, direction_higher_is_better, reliability_xx, reliability_yy, range_restriction_type`。这些字段**不进绿档**（§2.2 降级规则），一律上卡。

### 5.2 卡结构 + AI ⚠ 预警（AI 生成端责任）

每张卡每个数值一行：`字段 | AI 值 | 原文锚点(页/表) | 原文截图(缩略图) | 原文片段(quote) | ✓/✗`。

**AI 生成时自检命中即在该行打 ⚠ 引导人眼**（锁2 §2.3 / 13c §1.3）：
- (a) 原文表头 SE/SD/CI 与录入字段名不符（如原文写 SE、录进 sd_intervention）；
- (b) 方向与同批多数研究相反；
- (c) n 在文中多处不一致；
- (d) 数值异常区间（如 SD>mean 的可疑比）。

### 5.3 硬约束（SP4 签核完成判据）

**每篇必出**（关键数值不抽样、不免审）；**卡上每行必须有 ✓/✗ 才算这篇签核完成**，否则 `extraction_final.csv` 不进 L9.1。这是 SP4 的硬检查（preflight 读：每篇卡有缺 ✓/✗ 的行 → exit≠0，该篇不放行），与 §2.3 SP4 行对齐。

### 5.4 与低置信清单的关系

数值核对卡 = §4 清单中所有 T2 项的"专用视图"——T2 项不在通用清单里逐条看，聚成一张卡集中扫（一张约 8-12 个数值，1-2 分钟）。

---

## 6. SP2 筛选审核清单（生成规则）

**目标**：双盲 AI 筛选 + κ 算完后，人**只审三类**：全部分歧 + 全部 uncertain + 排除项抽样。

### 6.1 κ 仪表盘（清单顶部，决定审多狠）

跑 `compute_kappa_icc.R --mode screening`（每阶段 stage1/stage2 各跑一次）→ JSON `items[0]`：κ + 95%CI + po(一致率) + 混淆矩阵 + `overall_verdict`。仪表盘显示：两位筛选员意见有多一致（κ）+ 多少条判反（混淆矩阵离对角）+ 程序判的档（verdict）。

### 6.2 触发器（哪些 record 进清单，13c §2 硬门）

| 触发器 | 判据 |
|---|---|
| **S1 双盲分歧** | A include / B exclude（或反）|
| **S2 全部 uncertain** | 任一 Agent 或仲裁标 unclear（不允许默认放过）|
| **S3 排除项抽样** | 双 Agent 都 exclude，按比例抽 |
| **S4 纳入项抽样**（可选,严格） | 双 Agent 都 include，低比例抽 |

**抽样比例按 κ 档位**（13c §2 / L6 §5.4，引擎 verdict 已对齐）：κ≥.80(pass) 抽 5%；.60≤κ<.80(caution) 抽 10%；.40≤κ<.60(full_review) 仲裁+重审纳排标准；**κ<.40(block) 不抽样、直接重做筛选**（= SP2 preflight 拦 L7）。

### 6.3 落盘 + 签核

清单 → `L6_human_review_queue.csv`（列 schema 见 13c §2：record_id/title/abstract_snippet/A·B 决策理由/仲裁/根因/trigger/争议 PICO/human_decision）。**签核载体 = 伴生 markdown** `decisions/06a_screening_signoff.md`（CSV 装不下 frontmatter，锁5 澄清补充）：持 `user_signoff: signoff_point: SP2` + κ 仪表摘要 + 指向 CSV。preflight 读 06a 的 `user_signoff.status` + 筛选 κ JSON 的 `overall_verdict`。

---

## 7. 与 SP2/SP4 伴生 markdown 签核门的关系（内容来源规定）

`06a_screening_signoff.md` / `07b_extraction_signoff.md`（骨架本轮另一 SubAgent 建）持 `user_signoff` + κ/数值完成度摘要。本协议**规定这些摘要的内容来源与算法**（它们引用本协议）：

| 伴生 markdown | 摘要字段 | 内容来源（算法） |
|---|---|---|
| `06a_screening_signoff.md`（SP2）| κ 仪表摘要 | 筛选 κ JSON：`items[0].value`(κ) + `po`(一致率) + 混淆矩阵离对角条数(判反数) + `overall_verdict`。人话标签：不报 κ/po 字母，说"两人判得一样 X%、Y 条判反、程序判：能过/先别过" |
| `06a`（SP2）| 待审量 | 清单分歧条数 + uncertain 条数 + 排除抽样条数（按 §6.2 κ 档位定抽样比例）|
| `07b_extraction_signoff.md`（SP4）| 数值核对完成度 | 本批所有 `L7_numeric_verify_*.md`：已签核篇数（每行都有 ✓/✗ 的篇）/ 总篇数；未完成篇列表 |
| `07b`（SP4）| 低置信清单摘要 | `L7_human_review_queue.csv` 待审条数 + 各触发器(T1-T4)命中数 + 已决策(✓/✗/?)条数 |

> **κ JSON 取哪些字段给 06a**：`overall_verdict`(定灯) + `items[0].value`/`po`/`n`/`confusion_matrix`(给人话摘要)。**不取** z/p/se（方法学噪声，CARD_NARRATIVE_VOICE §5 规定删）。
> **数值核对完成度算法**：完成度 = Σ(每行都有 ✓/✗ 的卡数) / Σ(应出卡的篇数)。100% 才允许 07b 签 signed（否则 preflight 硬检查拦）。

---

## 8. 实跑验证（核心证据，真跑确认）

环境：R 4.5.1 + irr 0.84.1 + psych 2.5.6（`compute_kappa_icc.R` 自报 sessionInfo）。fixture 落 `meta-analysis/scripts/fixtures/`，生成器 `gen_s6b_fixtures.R`（set.seed 固定，可复跑）。

### 场景 1 — 筛选 caution（既有 fixture，κ≈0.68）

```bash
Rscript compute_kappa_icc.R --mode screening \
  --coder1 fixtures/kappa_screening_known_coder1.csv \
  --coder2 fixtures/kappa_screening_known_coder2.csv --out /tmp/s1.json
# → κ=0.6800  overall_verdict=caution（0.60≤κ<0.80：仲裁全部分歧 + 排除项抽 10%）
#   po=0.84  混淆矩阵 inc/inc=20 exc/exc=22 判反 8 条  base vs irr 一致(2.7e-15)
```

### 场景 2 — 提取混档校准（新 fixture，绿/黄/红同表）

```bash
Rscript compute_kappa_icc.R --mode extraction \
  --coder1 fixtures/calib_extraction_coder1.csv \
  --coder2 fixtures/calib_extraction_coder2.csv --out /tmp/s2.json --profile strict
# → 5 字段  overall_verdict=full_review  红档=n_total, randomization_type
#   字段级分档表（引擎 .md 直出）：
#     mean_intervention   ICC=0.9996 → 绿(pass)        免审
#     sd_intervention     ICC=0.8462 → 黄(caution)     抽审
#     n_total             ICC=0.6742 → 红(full_review) 全审 + 改 prompt
#     direction_code      κ=0.8571 po=0.933 → 黄(caution)  抽审
#     randomization_type  κ=0.4545 po=0.733 → 红(full_review) 全审
#   全字段 base R vs irr/psych 一致；crossvalidation_passed=true
# profile=learning 同 fixture：n_total 由红(strict<.75)转黄(learning≥.60) → 阈值真切换
```

这张分档表就是教授"AI 准确率多少"的答案：逐字段列出 AI 与人金标准对得多齐，并自动判出哪些免审/抽审/全审。

### 场景 3 — 筛选 block（新 fixture，κ<0.40 → 阻断门真触发）★核心★

```bash
Rscript compute_kappa_icc.R --mode screening \
  --coder1 fixtures/kappa_block_coder1.csv \
  --coder2 fixtures/kappa_block_coder2.csv --out /tmp/s3.json
# → κ=0.2400  overall_verdict=block
#   action="一致性差（κ<0.40）：不抽样、不放行——重做筛选（修 prompt/纳排标准后重跑）"
#   po=0.62  19/50 判反  base vs irr 一致(2.0e-15)
```

**这证明 κ 作阻断门触发器是真的，不是只报数**：κ=0.24 < 0.40 → 引擎 `verdict_screening_kappa` 判 `block` → JSON `overall_verdict=block` → SP2 preflight 硬检查读到 block → exit≠0 → L7 启动不了。**映射链闭合**（§2.3），每段有既有实现支撑。

---

## 9. 给 AI 生成端的 voice 约束（面向人的部分）

本协议规定的"给人看"的产物——校准报告"达标总判"那行、低置信清单 `risk_note`、数值核对卡 ⚠ 预警、06a/07b 伴生 markdown 摘要——**全部按 `meta-analysis/scripts/CARD_NARRATIVE_VOICE.md` 写**（人话，零黑话）：

- 数字、红黄绿灯一个不改、不软化（`block` 就老实讲"先别过、得重做"，不写成"留意一下"）。
- 黑话不上人脸：κ→"两人判得有多一致"、ICC→"两次提取对得多齐"、verdict=block→"程序判：先别放行"、章节号/文件名/触发器编号/SSOT-ID 绝不上人脸。
- 删方法学噪声：z/p/pe/`σ²`/交叉验证偏差不给读者看。
- 红灯不软化：数值错→硬阻断那篇，明确"先卡住、这篇不进计算"，并用一句大白话讲清"为什么错一个就全错"（如"原文那栏写的是标准误，AI 当标准差抄了，后面算的效应量整条都错"）。

详见 CARD_NARRATIVE_VOICE §4 对照表 + §6 范例 E（数值核对卡右栏）。

---

## 10. 落地一览（对接 decisions/ 与签核点）

| 产物 | 落盘文件 | 签核点 | 签核载体 | preflight 消费 |
|---|---|---|---|---|
| 金标准校准报告 | `decisions/07a_calibration_report.md` | SP3 | 自身 frontmatter | `overall_verdict`(JSON) + 精确匹配率 + `user_signoff` |
| 低置信清单 | `L7_human_review_queue.csv` | SP4 | `decisions/07b_extraction_signoff.md` | `user_signoff`（07b）|
| 数值核对卡 | `L7_numeric_verify_<study_id>.md`（每篇）| SP4 | 同上 + 每行 ✓/✗ | 每篇每行有 ✓/✗ + `user_signoff`（07b）|
| 筛选审核清单 | `L6_human_review_queue.csv` | SP2 | `decisions/06a_screening_signoff.md` | `overall_verdict`(筛选 κ JSON) + `user_signoff`（06a）|

> 审计字段（贯穿）：人审写回统一记 SSOT X 类——`checked_by`/`check_date`/`X7_difficulty_flags`/`X8_notes`；`_page` 锚点全程强制；方向编码统一 `O7_direction_higher_is_better`（与教程编码表同口径，不另起炉灶）。

---

## 11. 自检对照（本协议是否达成目标）

| 自检项 | 达成 |
|---|---|
| 校准协议是"怎么跑"而非重抄设计？ | ✅ §3 给具体命令 + Step 0-4 + 07a 内容来源算法；阈值全引用引擎 `verdict_*`，不另造 |
| κ/ICC 作阻断门（非只报数）映射链闭合？ | ✅ §2 verdict→档→preflight 三段，每段引用既有实现；§8 场景3 实跑证 κ<0.40→block |
| 低置信清单四触发器 + 硬门先于软排序 + 锚点一等字段？ | ✅ §4（T1-T4 + 多触发器/关键数值在前排序 + page/quote/snapshot 强制 + CSV schema）|
| 数值核对卡 100% 核对 + ⚠ 预警 + 每行 ✓/✗ 硬检查？ | ✅ §5（锁2 §2.3 字段清单 + 四类 ⚠ + 每行 ✓/✗ 才算签核完成）|
| 筛选清单 κ 仪表盘 + S1-S4 + 抽样比例按 κ 档？ | ✅ §6 |
| 量化回答教授"AI 准确率多少"？ | ✅ §3.3 字段级分档表 = 答案；§8 场景2 实跑出真表 |
| 规定 06a/07b 摘要内容来源 + 算法？ | ✅ §7（κ JSON 取哪些字段 + 数值完成度算法）|
| 面向人的部分遵 CARD_NARRATIVE_VOICE？ | ✅ §9 |
| 不碰 owner 边界（不改引擎/preflight/06a07b 模板/SSOT/L7L9.1 本体）？ | ✅ 本协议=独立新 reference，只规定其他 owner 产物的内容来源 + 引用路径 |
