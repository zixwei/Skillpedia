---
ref_id: L2-protocol-registration
phase: L3 协议预注册
upstream_section: SKILL.md §4.2.3 L3 协议预注册（强制声明）
downstream_returns: 主 Agent 派发 protocol-registration-agent → L4 检索策略
loaded_when: 当主 Agent 进入 L3 协议起草、需要决定严格 vs 学习模式时；当 L1 4 项判定矩阵结论需要确认协议状态时
upstream_dependencies:
  - decisions/01_type_decision.md（systematic-review 类型 + 模式建议）
  - decisions/03_mode_decision.md（最终模式选择）
  - review-methodology-foundations/references/SSOT-REPORTING-STANDARDS.md §1.2.2 PRISMA-P 17 项
focus: SR L3 协议预注册的强制规则（即使未注册也必须声明状态）+ PROSPERO / OSF / PRECISE-CHINA 注册流程 + PRISMA-P 17 项核查清单 + 严格 vs 学习模式差异（学习模式跳过但必须按 references/L3-mode-disclosures.md §5 披露）。
---

# L3: 协议预注册（PROSPERO / OSF / "预见"）

## 我是哪一步

L3 协议预注册（在 L1 + L2 完成后）。strict mode 下推荐注册（Tier 2）；学习模式跳过但必须声明状态（违反则 AMSTAR 2 项 2 Critical Domain 1 失败 → 自评最高 Low）。

## 读完回到哪

主 Agent 派发 protocol-registration-agent，完成后回到 SKILL.md §4.2.4 L4 检索策略（references/L4-search-protocol.md）。

参见 review-methodology-foundations/SSOT-REPORTING-STANDARDS.md §1.2.2 PRISMA-P 17 项条目。

---

## 1. 强制规则：声明协议状态（W0B6 OQ-2 选项 B）

无论是否完成正式注册，主稿 Methods 节必须有"Protocol and Registration"小节，显式声明：

### 1.1 已注册情形

```
**Protocol and Registration.** This systematic review was registered in [PROSPERO/OSF/PRECISE-CHINA] on [日期]
(registration number: [CRD420XXXXXXXX]). The full protocol is available at [URL]. Any deviations from
the registered protocol are documented in Appendix [X] with justification.
```

### 1.2 未注册情形

```
**Protocol and Registration.** This systematic review was not formally registered in PROSPERO, OSF, or
PRECISE-CHINA. The protocol was drafted on [日期] prior to the literature search and is available
on request from the corresponding author. Major modifications during the review process are documented
in Appendix [X].
```

### 1.3 后注册情形（Retrospective Registration）

```
**Protocol and Registration.** This systematic review was registered post hoc in PROSPERO on [日期]
(registration number: [CRD420XXXXXXXX]) after the literature search was completed. We acknowledge
this is a deviation from PRISMA-P best practice. The original draft protocol is dated [日期] and
available on request. Subsequent modifications are documented in Appendix [X].
```

不允许默不作声跳过协议状态——这是 AMSTAR 2 项 2（Critical Domain 1）失败的最常见原因。

---

## 2. PROSPERO 注册流程

### 2.1 适用对象

PROSPERO（Prospective Register of Systematic Reviews）适用：
- 健康相关 systematic review（含心理健康）
- 受公共健康影响的非健康主题（如教育干预对心理健康的影响）
- 不适用纯方法学综述、纯理论综述

### 2.2 注册步骤

1. 访问 PROSPERO 网站（https://www.crd.york.ac.uk/prospero/）
2. 注册账号（机构邮箱）
3. 填写 22 字段（详见 §3）
4. 提交后通常 1-2 周审核
5. 获得注册号 CRD42XXXXXXXX
6. 在主稿 Methods 引用注册号

### 2.3 PROSPERO 22 字段（与 PRISMA-P 17 项映射）

| PROSPERO 字段 | PRISMA-P Item | 必填 |
|---|---|---|
| 1. Review title | 1a | 是 |
| 2. Original or updated review | — | 是 |
| 3. Anticipated/actual start date | — | 是 |
| 4. Anticipated completion date | — | 是 |
| 5. Stage of review at time of submission | — | 是 |
| 6. Named contact | 5b | 是 |
| 7. Named contact email | — | 是 |
| 8. Organisational affiliation | 5c | 是 |
| 9. Review team members | 5a | 是 |
| 10. Funding sources/sponsors | 5d | 是 |
| 11. Conflicts of interest | 5e | 是 |
| 12. Collaborators | — | 否 |
| 13. Review question | 6 | 是 |
| 14. Searches | 9 | 是 |
| 15. URL to search strategy | — | 否 |
| 16. Condition or domain being studied | 8a | 是 |
| 17. Participants/population | 8a | 是 |
| 18. Intervention(s), exposure(s) | 8a | 是 |
| 19. Comparator(s)/control | 8a | 是 |
| 20. Types of study to be included | 8a | 是 |
| 21. Context | 8a | 否 |
| 22. Main outcome(s) | 8b | 是 |

### 2.4 注册后修订规则

PROSPERO 允许修订，但必须：
- 每次修订标注日期
- 重要修订（PICO 变更、纳入排除变更）必须在主稿 Limitations 中显式列出
- 检索完成后再修订属于"重大偏离"，需在 Discussion 节解释

---

## 3. OSF 注册流程（替代或补充 PROSPERO）

OSF Registries（https://osf.io/registries/）适用：
- 心理学综述（推荐）
- 社会科学综述
- 跨学科综述
- 不适合 PROSPERO 的非健康主题

### 3.1 OSF 优势

- 接受跨学科主题
- 支持多种预注册模板（PRISMA-P / OSF Standard / OSF Open-Ended）
- 支持文件附件（搜索策略、提取表模板）
- 自动生成 DOI

### 3.2 推荐模板

systematic-review 推荐使用 OSF 的"Systematic Review Registration"模板（基于 PRISMA-P 17 项）。或使用"OSF Open-Ended Registration"灵活填写。

---

## 4. PRECISE-CHINA / "预见" 平台（中文场景）

参见 review-methodology-foundations/SSOT-CHINESE-CONTEXT.md。

中文系统综述可注册到：
- PRECISE-CHINA（http://www.precise-china.com/）
- 与 PROSPERO 的字段大致对应
- 接受中文填写

中文学位论文 / 中文期刊投稿可双重注册（PRECISE-CHINA + PROSPERO/OSF），但不允许重复注册同一综述。

---

## 5. PRISMA-P 17 项核查清单（不论是否注册）

主 Agent 在 L3 阶段必须用此清单核查协议草稿（即使不正式注册）：

| Item | 内容 | 完成情况 |
|---|---|---|
| 1a | Title — Identification（标识为 systematic review） | [ ] |
| 1b | Title — Update（如更新综述） | [ ] |
| 2 | Registration（已注册号或声明状态） | [ ] |
| 3a | Authors — Contact | [ ] |
| 3b | Authors — Contributions | [ ] |
| 4 | Amendments（如已注册） | [ ] |
| 5a | Support — Sources | [ ] |
| 5b | Support — Sponsor | [ ] |
| 5c | Support — Role of sponsor or funder | [ ] |
| 6 | Rationale | [ ] |
| 7 | Objectives | [ ] |
| 8a | Eligibility criteria — PICO | [ ] |
| 8b | Eligibility criteria — Report types | [ ] |
| 9 | Information sources | [ ] |
| 10 | Search strategy | [ ] |
| 11a | Study records — Data management | [ ] |
| 11b | Study records — Selection process | [ ] |
| 11c | Study records — Data collection process | [ ] |
| 12 | Data items | [ ] |
| 13 | Outcomes and prioritization | [ ] |
| 14 | Risk of bias in individual studies | [ ] |
| 15a | Data synthesis — Synthesis method | [ ] |
| 15b | Data synthesis — Subgroup planning | [ ] |
| 15c | Data synthesis — Sensitivity analysis | [ ] |
| 15d | Data synthesis — Combination type | [ ] |
| 16 | Meta-bias(es) | [ ] |
| 17 | Confidence in cumulative evidence | [ ] |

注：项 11a-11c / 15a-15d 是子项，不计入"17 项"主条目。

---

## 6. 严格 vs 学习模式差异

| 维度 | 严格模式 | 学习模式 |
|---|---|---|
| 注册 | 推荐（Tier 2，PROSPERO/OSF/PRECISE-CHINA）| 跳过（声明未注册即可）|
| 协议草稿 | 完整 PRISMA-P 17 项 | 简化（核心 8 项：title、PICO、information sources、search strategy、selection process、data items、RoB tool、synthesis method）|
| 协议修订记录 | 详细（每次修订日期 + 理由） | 简略（重大修订列出即可）|
| 主稿声明 | 必含 Registration 小节 | 必含 Registration 小节（学习模式也强制） |

学习模式的"跳过注册"必须在 Methods 节显式披露，不允许伪装为已注册。

---

## 7. 自检（L3 落盘前）

主 Agent 进入 L4 前自检：

- [ ] 已与用户确认是否注册（如注册，注册号已记录）
- [ ] 协议草稿（即使不注册）已对照 PRISMA-P 17 项核查
- [ ] 主稿 Methods 已预留"Protocol and Registration"小节
- [ ] 注册号 / 状态声明已对应 §1.1 / §1.2 / §1.3 模板写入
- [ ] 心理学场景已考虑 OSF（推荐）；中文场景已考虑 PRECISE-CHINA
- [ ] 学习模式（如选择）已显式披露简化点

---

## 8. 注册内容门 + 变更时点门（监督模式 · G3 对账门家族 additive）

> **本节 additive**（G3，2026-07-03，分支 `step3-productization`）。不改 §1-§7 现行内容——§2.3（PROSPERO 22 字段）/ §5（PRISMA-P 17 项）是本节承诺清单的**投影源**，§2.4（注册后修订规则）是变更时点门的**衔接规则**，本节引它们、不重写。
> **上级权威**：`01_working/step3_实战复盘与产品化/10_Step3产品化蓝图_v1.1.md §5-G3` + `G3_execution/G3_设计规格.md`（冻结契约）。引擎实现 = `review-methodology-foundations/scripts/registration_reconcile.py`（G3 新建）。

**病根（实战钉死）**：注册的三水平主合成模型被降级为两水平，一路走到投稿终稿，**流程里根本没有"注册↔终稿对账"这道门**，甚至终稿写出"no amendments"。这两道门把"你注册时承诺了什么"从散落在协议草稿里的**记忆比对**，变成一份**结构化、可机读、日后逐字段对账**的清单，并让承诺变更**当场**归档。

### 8.1 注册内容门（预注册提交前）—— SP1b

**做什么**：预注册提交前，协议核心承诺清单**显式签核冻结**。

**承诺清单 = 注册平台字段 schema 的机读投影（不手挑）**：清单来自 §2.3 PROSPERO 22 字段 + §5 PRISMA-P 17 项的**机读投影**（**不发明新方法学**，投影源就是本文现行章节），由 L3 协议起草 agent 从协议**同源产出**（非人凭记忆手挑几项）。字段与 SCHEMA 对齐（设计规格 §3）：

- **P0 四项（载荷权重最高，任一占位即硬门 fail）**：`primary_synthesis_model`（主合成模型，PRISMA-P 15a）· `primary_outcome`（主结局，13）· `moderator_hierarchy`（调节层级 prespecified vs exploratory，15b/15d）· `eligibility`（纳排 PICOS，8a/8b）。
- **P1 字段（缺失 WARN，不硬拦）**：`search_sources`（检索源清单，9）· `effect_metric`（12/15）· `sensitivity_plan`（15c）· `pb_plan`（16）· `rob_tool`（14）。
- **`search_sources` 必含检索源全清单**：手挑主模型/主结局/调节层级/纳排四项**连 `search_sources` 字段都没有**，检索源偏离（如注册含 PsycINFO 但执行缺失）在对账时**结构上抓不到**。schema 投影清单含此字段，才使这类偏离**可被浮现/对账**——这就是 schema 投影 vs 手挑清单的必要性。

**kickoff 对账 section（折叠进本门，不做独立仪式）**：用户定靶文档（如 `00_选题背景与定靶.md`）的每条要求逐条标 `disposition` 三态——**履行（fulfilled）/ 降级（downgraded）/ 推迟（deferred）**；**降级/推迟必须显式呈现给用户签核**（`presented: true`），有降级/推迟但未呈现 → 硬门 fail。例：定靶要求"把干预类型做成核心调节变量"，因 k 有限被方法学性降级为 exploratory，此降级**必须摆到用户面前**，不得默默改掉。

**产物**：`registration_commitments.yaml`（承诺清单，L3 协议起草 agent 同源产出，人签；shape 见设计规格 §4.1）。

**强制点（哪个脚本/exit-code 强制它，公理1）**：`registration_reconcile.py validate-commitments` → `registration_commitments_verdict.json`（`schema_complete` / `p0_all_filled` / `search_sources_present` / `kickoff_present` / `kickoff_unpresented_downgrades`）；`signoff_preflight.py --gate SP1b` 消费此 verdict。判定顺序恒 **缺文件(3) > validate ok:false(2) > user_signoff 未签(1) > PASS(0)**。gate 卡 = `decisions_templates/SP1b_registration_content_card.md`（人签，六段骨架 a-f + 结构化决策块同源呈现）。SP1b 是 **G3 additive 扩展门，独立 main-branch，不改 SP1-SP7 七门语义**。

### 8.2 变更时点门（注册后承诺变更时当场触发）

**做什么**：注册后一旦发生承诺变更（如 SP5 降级主合成模型），**当场**触发二选一决策，**不等 SP7 秋后算账**：

- **检索/提取前变更** → 还来得及进注册册 → **提交注册 amendment**（衔接 §2.4：每次修订标日期）。`resolution: amendment`。
- **分析后变更**（数据已见、结果已出）→ 不能再改注册册 → **记入 deviations 账本 + 终稿"Deviations from the registered protocol"小节如实列出**（衔接 §2.4：检索完成后修订属"重大偏离"，须在 Discussion/Limitations 解释）。`resolution: deviation-declared`。

**产物**：`deviations_ledger.yaml`（变更当场记入；每条 entry 含 `field/change/when_gate/resolution/rationale/manuscript_disclosure`；shape 见设计规格 §4.3）。gate 卡 = `decisions_templates/change_point_card.md`（一次变更一张卡，人审二选一后 record 写 ledger 条目）。

**强制点**：变更时点门本身不是编号 SP 门（不进 preflight exit-code 真值表）；其强制是**间接**的——ledger 条目由 **SP6b 注册↔Methods 对账门**消费，SP6b 反向强制"终稿相对注册的偏离必须有 ledger 覆盖 + 终稿 Deviations 小节承接"，无覆盖的偏离 → SP6b HARDFAIL。这治实战病根 F-N3（实战当时**无** deviations_ledger，变更无处归档、无处对账，终稿才会写出"no amendments")。

> **诚实边界**：这两道门只保证"注册↔终稿的断言-事实错位可被机器浮现/拦截"，**不保证**方法学降级本身对错——降级可辩护（k 不足降三水平为敏感性是方法学正确），门拦的是**"改了却说没改"**（否认降级），不是"改了"本身。

