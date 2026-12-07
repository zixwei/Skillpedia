# RED-FLAG-LIFECYCLE：红旗生命周期机制（公理 4 完整版）

> **性质**：Decisional 机制规范 + 机读契约。红旗账本（`redflag_ledger.yaml`）的数据模型、状态机、闭合要件、
> 与 preflight `SP4b` 门的契约都在此定义。G4 新建（2026-07-04）。
> **配套**：`scripts/signoff_preflight.py` 的 `run_sp4b`（门实现）+ `scripts/fixtures/g4_redflags/`（回放素材）
> + `decisions_templates/redflag_adjudication_card.md`（裁决决策面）+ `SSOT-AI-FAILURE-DEFENSES.md` 章节 8
> （构念方向错配失败模式=方向红旗的主要来源）。

---

## 1. 为什么需要这份机制（实战病根 U-32）

红旗（red flag）= 提取 / 效应量阶段浮现的、若判断错就会**静默腐蚀合并估计**的存疑点。最典型的是**构念方向错配**
（某研究的分化得分方向与合并方向相反、原始 ICC 是逆序指标、反向计分量表未识别——见 §8 构念方向协议）。

实战里红旗**有升起、有裁决，却没有生命周期**：

- proquest-0028（Sudit）的 ICC 方向红旗，L7 已回 PDF 做三重三角验证、裁定"报告值已取向高=更分化、L9.1 勿再 1−ICC"
  （见 `L7_arbitration.md` 裁决 1）——**但这条红旗停在"已裁决"，没有回写到数据文件、没有关闭**。
- 结果：下游代码 / 审计员读到的仍是"方向存疑"的过期 note（**stale note**），要么误做二次反向（符号全错），
  要么在审计时把一个**已解决**的问题当成**未解决**重新纠结。

**病根 = 红旗缺三样东西**：(1) 明确的状态机（升起→裁决→关闭）；(2) 裁决后**回写数据文件**的强制；
(3) "无法裁决"这一合法结局的**机器强制护栏**（不能因为"判不了"就装作没看见）。

该机制把这三样补全，并由 preflight `SP4b` 在 **SP4 签核前**（裁决属 L7 层，SP4 是提取全审签核点）强制"红旗全闭"。

---

## 2. 状态机

```
        raise                adjudicate                writeback+close
 (无) ─────────▶ open ─────────────────▶ adjudicated ─────────────────▶ closed
                  │                          │                             ▲
                  │  裁决记录 resolution      │  回写数据文件 / 三件套        │
                  └──────────────────────────┴─────────────────────────────┘
                            SP4b 只放行「全部 closed 且合规」
```

| 状态 | 含义 | SP4b 判定 |
|---|---|---|
| `open` | 红旗已升起，尚未裁决 | **拦**（未裁决，L7 层未清零） |
| `adjudicated` | 已裁决（`resolution` 已定），但**尚未回写数据文件 / 未关闭** | **拦**（U-32 stale 病根正卡在这一步） |
| `closed` | 已裁决 **且** 已回写数据文件（或 unresolvable 三件套齐） | **放行**（若合规） |

> **关键设计**：`adjudicated` 与 `closed` 分开，正是为治 U-32——"裁决了"不等于"处理完了"。只有回写数据文件
> （confirmed/reversed）或三件套在场（unresolvable），红旗才配 `closed`。任何停在 `open` 或 `adjudicated`
> 的红旗都会被 SP4b 拦下，精确报出是哪一条、卡在哪一步。

---

## 3. resolution 三态（`adjudicated` / `closed` 时必填）

| resolution | 含义 | 闭合要件（机器强制） |
|---|---|---|
| `confirmed` | 方向 / 判断**本就正确，不再变换**（如 proquest-0028：报告值已高=更分化，L9.1 勿再 1−ICC） | `writeback`（data_file + field + value，证明已回写反向登记/数据文件） |
| `reversed` | 需**变换后**方正确（如 wos-0130：原始 ICC → escalc 前 1−ICC；效应量计算侧见设计 9） | `writeback`（data_file + field + value，证明变换已落到代码/数据文件） |
| `unresolvable` | 回 PDF 后仍**无法裁决**（无量表方向说明 / 作者不可及 / 数值两可）——**合法结局** | **三件套**（见 §4） |

> `confirmed` vs `reversed` 的区别是**要不要变换**，不是"对/错"。两者都要求 `writeback`——治 stale 假闭：
> `closed` 若无回写证据，等于"说处理了但没证据"，SP4b 视作 stale 假闭并拦下。

---

## 4. unresolvable 三件套（机器强制护栏）

`unresolvable` 是合法出口，但**不是免死金牌**。一个方向判不了的红旗若权重不小，可能翻转主结论——所以机器强制三件套：

| 件 | 字段 | 强制性 |
|---|---|---|
| ① 双向敏感性 | `bidirectional_sensitivity` | **无条件必填**：正向/反向两假设分别入池，报告主结论是否改变 |
| ② 稿件披露 | `manuscript_disclosure` | **无条件必填**：Methods/Limitations 如实披露该研究方向不可判 + 做了双向敏感性 |
| ③ 权重>10% 时敏感性进正文 | `study_weight_pct` + `maintext_sensitivity` | **条件必填**：`study_weight_pct` 须可解析；若 > 10% 则 `maintext_sensitivity` 必填（敏感性结果进 Results 正文，不能只塞附录） |

> 阈值 10% = 该机制默认（`_RF_MAINTEXT_WEIGHT_THRESHOLD`，可随项目调）。语义：一个权重超过 1/10 的研究若方向不可判，
> 其双向敏感性对读者判断主结论稳健性是**正文级信息**，不允许降格到附录。`study_weight_pct` 缺失/不可解析 → fail-closed
> 拦下（无权重则无法判"是否进正文"）。

---

## 5. 账本 YAML schema + 条目模板

**文件**：`decisions/redflag_ledger.yaml`（run 侧 SSOT；SP4b 按固定名 `redflag_ledger.yaml` 读）。
**顶层**：`schema_version`（"1.0"）+ `run_id`（可选）+ `flags`（列表；**零红旗也须显式 `flags: []`**——见 §6 缺账本≠零红旗）。

```yaml
schema_version: "1.0"
run_id: <run 标识（可选）>
flags:
  - study_id: <研究 ID，如 proquest-0028>       # 必填（缺 → 红旗无法追溯，fail-closed 拦）
    flag_type: <红旗类型>                          # direction_mismatch | direction_reversal_needed |
                                                   #   construct_family | reverse_scale | numeric_uncertainty | ...
    raised_by: <升起层，如 L7>                     # 谁/哪一层升起（追溯用）
    raised_at: <ISO 日期>
    description: <一句话：这条红旗存疑什么>
    state: closed                                  # open | adjudicated | closed
    resolution: confirmed                          # confirmed | reversed | unresolvable（state≥adjudicated 时必填）
    adjudication:                                   # 裁决记录（人决策留痕）
      method: <裁决方法，如"三重三角验证">
      evidence: <PDF 页/表锚点等证据>
      adjudicated_by: <裁决者/文档，如 L7_arbitration>
      adjudicated_at: <ISO 日期>
    # ── confirmed / reversed 必填：回写证据（治 U-32 stale）──
    writeback:
      data_file: <回写到的数据文件，如 "L9.1_effect_sizes_A.R"（reversed）/ "decisions/07_data_types.md 反向登记"（confirmed）>
      field: <回写的字段名，如 direction_reversed_applied / formula>
      value: <回写的值，如 "Y" / "escalc_SMCR_1minusICC">
    # ── unresolvable 必填：三件套（见 §4；上面 writeback 不填）──
    # unresolvable_triplet:
    #   bidirectional_sensitivity: <双向敏感性描述/指针>
    #   manuscript_disclosure: <稿件披露位置/文本>
    #   study_weight_pct: <该研究在合并中的权重%，数值>
    #   maintext_sensitivity: <权重>10% 时：敏感性进正文的位置（否则可省）>
```

> 金样例见 `scripts/fixtures/g4_redflags/ledger_golden_compliant.yaml`（proquest-0028 confirmed + wos-0130 reversed
> + 干净例）。裁决决策面（六段 + 结构化决策块同源）见 `decisions_templates/redflag_adjudication_card.md`——
> 该卡 record 后据裁决**写一条 flags[] entry** 并把 state 置 `closed`（回写后）。

**输入健壮性规范（SP4b fail-closed 三则；Codex 载荷复核加固）**：
1. **零红旗须写 `flags: []`（显式空列表），不接受裸 `flags:`（null）**——键在场但值 null 无法区分"确认零红旗" vs "起头忘填"，SP4b 对 null 判 fail-closed exit2。
2. **`study_weight_pct` 支持百分数或比例两种写法**：`22` / `22%` = 22%；`0.22`（0<v≤1）= 视作比例自动 ×100 = 22%。fail-safe 方向——比例误当百分数只会把小研究**多**要一次正文敏感性（无害），绝不把 22% 读成 0.22% 而漏掉"权重>10% 敏感性进正文"强制。
3. **回写证据 / 三件套字段不接受占位 token**：`TODO`/`TBD`/`N/A`/`-`/`____`/`待填` 等假占位一律视同缺失（fail-closed），须填真实回写位置 / 敏感性描述 / 披露文本。

---

## 6. preflight `SP4b` 门契约（机读）

**调用**：`python3 signoff_preflight.py --decisions-dir <run>/decisions --gate SP4b`
**性质**：**纯硬门**（无签核软门——裁决记录本身即人决策；SP4 的人签由 `07b_extraction_signoff.md` 承载）。
**落点**：SP4（提取低置信度全审）签核前——裁决属 L7 层，签核前红旗须清零。
**隔离**：独立 main-branch（`run_sp4b`），**不进 GATES/HARD_CHECKS、不走 run_gate/evaluate_artifact、不改 SP4
既有 numeric_verify 逻辑**（复刻 G2 L12.5 / G3 SP1b/SP6b 隔离范式）。

| exit | 语义 |
|---|---|
| `3` | 缺 `redflag_ledger.yaml`——**无法证明红旗已分诊**（缺账本 ≠ 零红旗：零红旗也须显式 `flags: []`） |
| `2` | 账本解析失败 / 无可用读取器 / 形状非法（**fail-closed**：无法验证即不放行）；**或**任一红旗未闭合（open / 裁决未回写 / 缺回写证据 / unresolvable 缺三件套 / 条目形状坏）——精确报出是哪条、卡在哪 |
| `0` | 全部红旗 `closed` 且合规（confirmed/reversed 已回写；unresolvable 三件套齐）→ 放行 SP4 签核 → L9.1 |

> **诚实边界**：SP4b 强制"红旗有生命周期且走完"，**不裁定裁决本身对错**（裁决对错是 L7 人审 + 三角验证的职责）。
> 它堵的是"红旗升了没人闭 / 闭了没回写 / 判不了装没看见"这一类**流程性静默失败**，不是"方向到底该不该反"的判断。

---

## 7. 与构念方向协议的关系

红旗的**主要来源**是构念方向错配（见 `SSOT-AI-FAILURE-DEFENSES.md` 章节 8）：jingle-jangle 误并/漏并、
方向语义超二元字段（1−ICC 类逆序指标）、反向量表、synthesis family 判定。构念方向协议告诉你**如何判**一条方向红旗；
该机制告诉你判完之后**如何登记、回写、关闭**，以及"判不了"时的护栏。两者一上一下：协议是**诊断面**，账本是**归档面**。

- 方向红旗的 `resolution` 语义直接对应协议 §8.5.2：`confirmed`=方向已对不再变换（proquest-0028）；
  `reversed`=需 1−ICC 类变换（wos-0130，计算侧见 SSOT-EFFECT-SIZE-DECISION 设计 9）；`unresolvable`=方向不可判走三件套。

---

## 文档结束。本文档是 Decisional 机读契约；`redflag_ledger.yaml` 的字段语义以本文档为唯一真源。
