---
ssot_id: SSOT-AMSTAR-2-CHECKLIST
version: 1.0.0
last_updated: 2026-04-28
authority: Decisional
layer: 1.B

references:
  hard_dependencies:
    - SSOT-LIFECYCLE-12-PHASES
  boundary_partners: []
  weak_references:
    - SSOT-METHODOLOGY-TERMINOLOGY

cross_layer_consumers:
  - skill: systematic-review
    stage: L12
    action: AMSTAR 2 16 项 + 7 关键域自评（严格模式必填）
  - skill: meta-analysis
    stage: L12
    action: 联合 SR 工作流的 AMSTAR 2 自评
  - skill: literature-set-review
    stage: L12 简化
    action: AMSTAR 2 子集自评（已有文献集场景）
  - skill: field-overview-review
    stage: 不强制
    action: 整合综述偶用；范围综述不适用
  - skill: field-evolution-review
    stage: 不强制
    action: 元叙事不适用
  - skill: theoretical-review
    stage: 不适用
    action: 理论综述无 AMSTAR 2 评估
  - ssot: SSOT-REPORTING-STANDARDS
    section: §6
    purpose: AMSTAR 2 自评在 L12 阶段映射
  - ssot: SSOT-ROB-TOOL-MAPPING
    section: §13
    purpose: AMSTAR 2 Item 9 RoB 评估 → ROB-TOOL-MAPPING 工具选择
  - ssot: SSOT-GRADE-FRAMEWORK
    section: §13
    purpose: AMSTAR 2 Item 13 GRADE → GRADE 框架

purpose: 综述方法学质量自评 AMSTAR 2 16 项 + 7 关键域 + 4 级置信度 + ROBIS 三阶段。
boundary: |
  本 SSOT 覆盖**综述方法学自评**（L12 阶段，仅 SR / MA 严格模式启用）；不覆盖单研究 RoB（见 SSOT-ROB-TOOL-MAPPING）、证据等级（见 SSOT-GRADE-FRAMEWORK）。
  学习模式简化点的"未达 AMSTAR 2 项 X"披露应用 C4 模板（写作披露原文）。
---

# SSOT-AMSTAR-2-CHECKLIST：综述方法学质量自评（AMSTAR 2 + ROBIS）

> **使用判定**：此 SSOT 在以下任一条件成立时由综述 Skill 主动加载：
> (1) systematic-review L12 阶段（AMSTAR 2 16 项自评）
> (2) meta-analysis L12 阶段（联合 SR 工作流时）
> (3) 学习模式简化点的"未达 AMSTAR 2 项 X"披露（应用 C4 模板）
> 仅 SR 严格模式 + MA 严格模式启用，其他 Skill 不需加载。

> **何时该读 / 读完回到哪**：
> - **何时该读**：SR/MA 在 L12 启动方法学自评读
> - **读完回到哪**：回到本 Skill SKILL.md §4 L12 派发 AMSTAR-Self-Assessor → L11 写作 Limitations 段

## 目录（TOC）

- [§0 用途与读法](#0-用途与读法)
- [§1 AMSTAR 2 完整 16 项条目](#1-amstar-2-完整-16-项条目)
- [§2 AMSTAR 2 七个关键域（Critical Domains）](#2-amstar-2-七个关键域critical-domains)
- [§3 AMSTAR 2 四级置信度评分逻辑（含决策算法）](#3-amstar-2-四级置信度评分逻辑含决策算法)
- [§4 AMSTAR 2 自评填空模板](#4-amstar-2-自评填空模板)
- [§5 ROBIS 三阶段评估流程](#5-robis-三阶段评估流程)
- [§6 AMSTAR 2 vs ROBIS 选择决策](#6-amstar-2-vs-robis-选择决策)
- [§7 AMSTAR 2 在 L12（自评）阶段的应用流程](#7-amstar-2-在-l12自评阶段的应用流程)
- [§8 与其他 SSOT 的对接清单](#8-与其他-ssot-的对接清单)
- [§9 引用与官方资源](#9-引用与官方资源)
- [§10 版本与维护](#10-版本与维护)

---

## 0. 用途与读法

### 0.1 本 SSOT 的角色

本文件是综述**方法学质量评估（AMSTAR 2）与综述偏倚风险评估（ROBIS）** 的单一事实来源。它定义：
- **AMSTAR 2 16 项完整条目**（含原文 + Yes/Partial Yes/No 判定标准）
- **7 个关键域（Critical Domains）**——决定整体置信度等级
- **4 级置信度评分**（High / Moderate / Low / Critically Low）的可执行决策算法
- **自评填空模板**——综述作者可直接拷贝填写
- **ROBIS 三阶段流程**——综述偏倚风险的独立评估路径
- **AMSTAR 2 vs ROBIS 选择决策**——何时用哪个工具

适用 SSOT-LIFECYCLE-12-PHASES 的 **L12（综述自评）** 阶段产出。

### 0.2 何时使用

- **强制使用 AMSTAR 2**：systematic-review、meta-analysis 必须在 L12 阶段完成 16 项自评，置信度等级写入综述讨论或附录
- **推荐使用 AMSTAR 2**：literature-set-review（基于已有文献集的综述也建议自评，标识方法学局限）
- **强制使用 ROBIS**：综述总览（review of reviews / umbrella review）评估子综述偏倚时
- **可选使用 ROBIS**：综述作者自查综述本身的偏倚机制（与 AMSTAR 2 互补）
- **不强制**：field-overview-review（探索式综述）、field-evolution-review（叙事性综述）、theoretical-review（理论综述）—— 这些综述类型不在 AMSTAR 2 / ROBIS 的设计目标范围内

### 0.3 与其他 SSOT 的边界

| SSOT | 角色 |
|---|---|
| **SSOT-AMSTAR-2-CHECKLIST**（本文）| 综述质量与偏倚自评工具 |
| **SSOT-ROB-TOOL-MAPPING** | 个体研究偏倚评估（RoB 2 / ROBINS-I 等）；与 AMSTAR 2 项 9 对接 |
| **SSOT-REPORTING-STANDARDS** | 综述类型 × 报告标准映射；AMSTAR 2 项 2 与 PRISMA-P 对接 |
| **SSOT-LIFECYCLE-12-PHASES** | L12 阶段的输入输出定义 |

---

## 1. AMSTAR 2 完整 16 项条目

**来源**：Shea BJ, Reeves BC, Wells G, et al. AMSTAR 2: a critical appraisal tool for systematic reviews that include randomised or non-randomised studies of healthcare interventions, or both. *BMJ* 2017;358:j4008. (PMID: 28935701)

**适用范围**：评估包含 **RCT 和/或 NRSI（非随机干预研究）** 的系统综述的方法学质量。**不适用**：诊断试验准确性元分析、IPD 元分析、网络元分析、范围综述、QES、预后因素综述（用 AMSTAR-PF, 2025）。

**响应选项**：每项答 Yes / Partial Yes（仅适用项 2/4/7/8/9）/ No；项 9/11/12/15 含特殊条件（如 "No meta-analysis conducted" / "Includes only RCTs"）。

---

### 项 1：Did the research questions and inclusion criteria for the review include the components of PICO?

> **原文**：Did the research questions and inclusion criteria for the review include the components of PICO?
> **中文**：综述的研究问题与纳入标准是否包含 PICO 各组件？

**For Yes**（必须全部满足）：
- Population（人群）
- Intervention（干预）
- Comparator group（对照）
- Outcome（结局）
- *推荐但非必备*：Timeframe for follow-up（随访时间）

**判定**：Yes / No
**关键域**：否

---

### 项 2 [**Critical Domain 1**]：Did the report of the review contain an explicit statement that the review methods were established prior to the conduct of the review and did the report justify any significant deviations from the protocol?

> **原文**：Did the report of the review contain an explicit statement that the review methods were established prior to the conduct of the review and did the report justify any significant deviations from the protocol?
> **中文**：综述报告是否明确声明了综述方法在执行前已确立，并说明对协议的任何重大偏离？

**For Partial Yes**（必须全部满足）：作者声明有书面协议或指南，包含全部 4 项：
- Review question(s)（综述问题）
- Search strategy（检索策略）
- Inclusion / exclusion criteria（纳入/排除标准）
- A risk of bias assessment（风险偏倚评估方案）

**For Yes**（除上述之外，还必须满足）：
- 协议已注册（如 PROSPERO / OSF / INPLASY）
- 协议含 meta-analysis / synthesis plan（如适用）
- 协议含 plan for investigating causes of heterogeneity

**判定**：Yes / Partial Yes / No
**关键域**：✅ **Critical Domain 1**（协议预注册）

---

### 项 3：Did the review authors explain their selection of the study designs for inclusion in the review?

> **原文**：Did the review authors explain their selection of the study designs for inclusion in the review?
> **中文**：综述作者是否解释了所纳入研究设计的选择？

**For Yes**（满足任一）：
- 解释了为什么仅纳入 RCTs
- 或：解释了为什么仅纳入 NRSI
- 或：解释了为什么同时纳入 RCTs 与 NRSI

**判定**：Yes / No
**关键域**：否

---

### 项 4 [**Critical Domain 2**]：Did the review authors use a comprehensive literature search strategy?

> **原文**：Did the review authors use a comprehensive literature search strategy?
> **中文**：综述作者是否使用了全面的文献检索策略？

**For Partial Yes**（必须全部满足）：
- 检索至少 2 个与研究问题相关的电子数据库
- 提供关键词和/或检索式
- 论证发表限制（如语言、日期）

**For Yes**（除上述之外，还必须满足全部以下）：
- 检索纳入研究的参考文献列表（backward citation chasing）
- 检索试验/研究注册库
- 包含/咨询了领域内的内容专家
- 如相关，检索灰色文献
- 检索在综述完成的 24 个月内进行

**判定**：Yes / Partial Yes / No
**关键域**：✅ **Critical Domain 2**（全面文献检索）

---

### 项 5：Did the review authors perform study selection in duplicate?

> **原文**：Did the review authors perform study selection in duplicate?
> **中文**：综述作者是否双人独立执行研究筛选？

**For Yes**（满足任一）：
- 至少两位审稿人独立达成纳入研究的共识
- 或：两位审稿人对样本研究达成良好一致（≥80%），其余由一位审稿人独立筛选

**判定**：Yes / No
**关键域**：否

---

### 项 6：Did the review authors perform data extraction in duplicate?

> **原文**：Did the review authors perform data extraction in duplicate?
> **中文**：综述作者是否双人独立提取数据？

**For Yes**（满足任一）：
- 至少两位审稿人达成纳入研究数据的提取共识
- 或：两位审稿人对样本研究提取数据并达成良好一致（≥80%），其余由一位审稿人独立提取

**判定**：Yes / No
**关键域**：否

---

### 项 7 [**Critical Domain 3**]：Did the review authors provide a list of excluded studies and justify the exclusions?

> **原文**：Did the review authors provide a list of excluded studies and justify the exclusions?
> **中文**：综述作者是否提供了排除研究列表并说明排除理由？

**For Partial Yes**：提供了已读全文但被排除的潜在相关研究列表
**For Yes**（除上述之外，还必须）：为每篇潜在相关研究的排除提供具体理由

**判定**：Yes / Partial Yes / No
**关键域**：✅ **Critical Domain 3**（排除研究的论证）

---

### 项 8：Did the review authors describe the included studies in adequate detail?

> **原文**：Did the review authors describe the included studies in adequate detail?
> **中文**：综述作者是否充分描述了纳入研究的细节？

**For Partial Yes**（必须全部满足）：
- 描述了人群
- 描述了干预
- 描述了对照
- 描述了结局
- 描述了研究设计

**For Yes**（除上述之外，还必须全部满足）：
- 详细描述人群（年龄、性别、地理、临床特征）
- 详细描述干预（含剂量）
- 详细描述对照（含剂量）
- 描述研究设置（setting）
- 描述随访时间

**判定**：Yes / Partial Yes / No
**关键域**：否

---

### 项 9 [**Critical Domain 4**]：Did the review authors use a satisfactory technique for assessing the risk of bias (RoB) in individual studies that were included in the review?

> **原文**：Did the review authors use a satisfactory technique for assessing the risk of bias (RoB) in individual studies that were included in the review?
> **中文**：综述作者是否使用了令人满意的技术评估纳入个体研究的偏倚风险？

**RCTs 部分**：
- **For Partial Yes**（必须全部）：评估了未隐藏分配（unconcealed allocation）+ 评估了缺乏盲法（对客观结局如全因死亡率不必）
- **For Yes**（除上述之外，还必须全部）：评估了分配序列非真随机 + 评估了选择性报告

**NRSI 部分**：
- **For Partial Yes**（必须全部）：评估了混杂（confounding）+ 评估了选择偏倚
- **For Yes**（除上述之外，还必须全部）：评估了暴露和结局的确定方法 + 评估了选择性报告

**判定**：Yes / Partial Yes / No / Includes only NRSI / Includes only RCTs
**关键域**：✅ **Critical Domain 4**（个体研究偏倚评估）
**对接**：参见 SSOT-ROB-TOOL-MAPPING 选择具体工具（RoB 2 / ROBINS-I 等）

---

### 项 10：Did the review authors report on the sources of funding for the studies included in the review?

> **原文**：Did the review authors report on the sources of funding for the studies included in the review?
> **中文**：综述作者是否报告了纳入研究的资助来源？

**For Yes**：报告了每篇纳入研究的资助来源（"作者寻找了但未报告"也合格）

**判定**：Yes / No
**关键域**：否

---

### 项 11 [**Critical Domain 5**]：If meta-analysis was performed did the review authors use appropriate methods for statistical combination of results?

> **原文**：If meta-analysis was performed did the review authors use appropriate methods for statistical combination of results?
> **中文**：如执行了元分析，综述作者是否使用了合适的统计合并方法？

**RCTs 部分（For Yes）**：
- 作者论证了 MA 合并合理性
- 使用合适加权技术
- 调整异质性
- 研究异质性来源

**NRSI 部分（For Yes）**：
- 作者论证了 MA 合并合理性
- 使用合适加权技术
- 统计合并 NRSI 时使用调整后效应（而非原始数据），或论证使用原始数据
- 分别报告 RCT 和 NRSI 的汇总估计

**判定**：Yes / No / No meta-analysis conducted
**关键域**：✅ **Critical Domain 5**（元分析方法学的恰当性）
**对接**：参见 SSOT-EFFECT-SIZE-DECISION + SSOT-SYNTHESIS-METHODS

---

### 项 12：If meta-analysis was performed, did the review authors assess the potential impact of RoB in individual studies on the results of the meta-analysis or other evidence synthesis?

> **原文**：If meta-analysis was performed, did the review authors assess the potential impact of RoB in individual studies on the results of the meta-analysis or other evidence synthesis?
> **中文**：如执行了元分析，综述作者是否评估了个体研究偏倚风险对元分析结果的潜在影响？

**For Yes**（满足任一）：
- 仅纳入低风险偏倚 RCTs
- 或：如包含中-高风险偏倚 RCT 或 NRSI，作者执行分析探索 RoB 对汇总估计的影响（如敏感性分析、亚组分析）

**判定**：Yes / No / No meta-analysis conducted
**关键域**：否

---

### 项 13 [**Critical Domain 6**]：Did the review authors account for RoB in individual studies when interpreting/discussing the results of the review?

> **原文**：Did the review authors account for RoB in individual studies when interpreting/discussing the results of the review?
> **中文**：综述作者在解释/讨论结果时，是否考虑了个体研究的偏倚风险？

**For Yes**（满足任一）：
- 仅纳入低风险偏倚 RCT
- 或：如包含中-高风险偏倚 RCT 或 NRSI，综述提供 RoB 对结果可能影响的讨论

**判定**：Yes / No
**关键域**：✅ **Critical Domain 6**（解释结果时考虑 RoB）

---

### 项 14：Did the review authors provide a satisfactory explanation for, and discussion of, any heterogeneity observed in the results of the review?

> **原文**：Did the review authors provide a satisfactory explanation for, and discussion of, any heterogeneity observed in the results of the review?
> **中文**：综述作者是否对结果中观察到的异质性提供了令人满意的解释与讨论？

**For Yes**（满足任一）：
- 结果无显著异质性
- 或：如有异质性，作者执行了来源调查并讨论了对结果的影响

**判定**：Yes / No
**关键域**：否

---

### 项 15 [**Critical Domain 7**]：If they performed quantitative synthesis did the review authors carry out an adequate investigation of publication bias (small study bias) and discuss its likely impact on the results of the review?

> **原文**：If they performed quantitative synthesis did the review authors carry out an adequate investigation of publication bias (small study bias) and discuss its likely impact on the results of the review?
> **中文**：如执行了定量综合，综述作者是否对发表偏倚（小样本偏倚）进行了充分调查并讨论其对结果的可能影响？

**For Yes**（必须全部）：
- 执行了图形或统计检验（如 funnel plot、Egger 检验、Begg 检验、trim-and-fill）
- 讨论了发表偏倚可能性与影响幅度

**判定**：Yes / No / No meta-analysis conducted
**关键域**：✅ **Critical Domain 7**（发表偏倚评估）
**对接**：参见 SSOT-SYNTHESIS-METHODS §出版偏倚检验

---

### 项 16：Did the review authors report any potential sources of conflict of interest, including any funding they received for conducting the review?

> **原文**：Did the review authors report any potential sources of conflict of interest, including any funding they received for conducting the review?
> **中文**：综述作者是否报告了任何潜在利益冲突来源，包括为执行综述所获得的资助？

**For Yes**（满足任一）：
- 作者声明无竞争利益
- 或：描述了资助来源和资金管理方式

**判定**：Yes / No
**关键域**：否

---

## 2. AMSTAR 2 七个关键域（Critical Domains）

**核心原则**：AMSTAR 2 不生成总分。**关键域中任何弱点会显著降低整体置信度等级**。一个高分综述如果在任何关键域失败，仍然只能被评为 Low 或 Critically Low。

| # | 项目 | 主题 | 失败的方法学含义 |
|---|---|---|---|
| **1** | 项 2 | 协议预注册 | 综述方向可能在结果出现后被调整，引入选择性报告偏倚 |
| **2** | 项 4 | 全面文献检索 | 可能遗漏相关研究，引入选择偏倚 |
| **3** | 项 7 | 排除研究的论证 | 排除决策不可追溯，可能引入选择偏倚 |
| **4** | 项 9 | 个体研究偏倚评估 | 综述结论无法考虑研究本身的偏倚 |
| **5** | 项 11 | 元分析方法的恰当性 | 不当合成可能产生误导性汇总估计 |
| **6** | 项 13 | 解释结果时考虑 RoB | 结论可能高估证据强度 |
| **7** | 项 15 | 发表偏倚评估 | 无法判断结果是否被未发表的负结果扭曲 |

---

## 3. AMSTAR 2 四级置信度评分逻辑（含决策算法）

### 3.1 四级置信度等级定义

| 等级 | 标准 | 含义 |
|---|---|---|
| **High（高置信度）** | 0 个或 1 个非关键弱点 + 0 个关键弱点 | 综述准确全面地概括了相关研究证据 |
| **Moderate（中置信度）** | 多于 1 个非关键弱点 + 0 个关键弱点 | 综述有不止一个弱点，但无关键缺陷；可以提供准确的研究证据综合 |
| **Low（低置信度）** | 1 个关键弱点（不论非关键弱点数量） | 综述可能没有提供准确全面的研究证据综合 |
| **Critically Low（极低置信度）** | 多于 1 个关键弱点（不论非关键弱点数量） | 综述不应被作为相关研究证据的准确全面综合来依赖 |

### 3.2 可执行决策算法

```
输入：16 项的判定结果（每项 Yes / Partial Yes / No / N/A）
输出：综述置信度等级（High / Moderate / Low / Critically Low）

步骤 1：识别"弱点"
  - 对项 2/4/7/8/9（含 Partial Yes 选项）：
      Yes → 不是弱点
      Partial Yes → 是弱点（非关键域为非关键弱点；关键域为关键弱点）
      No → 是弱点（非关键域为非关键弱点；关键域为关键弱点）
  - 对其他项（仅 Yes/No）：
      Yes → 不是弱点
      No → 是弱点（非关键域为非关键弱点；关键域为关键弱点）
  - 对含特殊选项的项（9/11/12/15）：
      "No meta-analysis conducted" / "Includes only RCTs" / "Includes only NRSI" → 视具体情境（不计入弱点）

步骤 2：分类弱点
  - 关键弱点 = 关键域（项 2、4、7、9、11、13、15）中的弱点
  - 非关键弱点 = 其他项（1、3、5、6、8、10、12、14、16）中的弱点

步骤 3：计算等级
  IF 关键弱点 == 0:
      IF 非关键弱点 ≤ 1:
          → High
      ELSE:
          → Moderate
  ELIF 关键弱点 == 1:
      → Low
  ELSE:  # 关键弱点 ≥ 2
      → Critically Low

步骤 4：输出等级 + 弱点清单
  - 列出所有关键弱点（项号 + 主题 + 改进建议）
  - 列出所有非关键弱点
  - 给出整体置信度等级
```

### 3.3 决策算法应用示例

**示例 1**：综述项 2 = Partial Yes（无 PROSPERO 注册）+ 项 4 = Yes + 项 7 = Yes + 项 9 = Yes + 项 11 = Yes + 项 13 = Yes + 项 15 = Yes，其他项均 Yes
→ 关键弱点 = 1（项 2 Partial Yes 视为关键弱点）；非关键弱点 = 0
→ **置信度 = Low**

**示例 2**：项 2 = Yes + 项 4 = Partial Yes（仅 1 个数据库未论证语言限制）+ 项 7 = No + 其他关键域 Yes
→ 关键弱点 = 2（项 4 + 项 7）；非关键弱点 = 0
→ **置信度 = Critically Low**

**示例 3**：所有 7 关键域 = Yes + 项 1 = Yes + 项 5 = No + 其他非关键项 Yes
→ 关键弱点 = 0；非关键弱点 = 1
→ **置信度 = High**

**示例 4**：所有 7 关键域 = Yes + 项 5 = No + 项 6 = No + 项 10 = No
→ 关键弱点 = 0；非关键弱点 = 3
→ **置信度 = Moderate**

### 3.4 关键警示

- **AMSTAR 2 不是分数**：16 个 Yes 中如果有 2 个关键域 No，置信度直接 Critically Low；不存在"扣分平均"的逻辑
- **关键域否决权**：1 个关键弱点 = Low，2 个关键弱点 = Critically Low（无视非关键域表现）
- **Partial Yes 计为弱点**：对项 2、4、7、9、11，Partial Yes 与 No 都计为弱点（虽程度不同，等级判定中不区分）

---

## 4. AMSTAR 2 自评填空模板

**用法**：综述作者在 L12（自评）阶段直接拷贝此模板填写。落盘为 `<review-name>-AMSTAR2-self-assessment.md`。

```markdown
# AMSTAR 2 Self-Assessment

**综述题目**：[填写综述完整标题]
**作者**：[填写]
**日期**：[YYYY-MM-DD]
**评估工具**：AMSTAR 2 (Shea et al. 2017, BMJ 358:j4008)
**评估者**：[姓名 + 是否为综述作者本人]

---

## 16 项逐条自评

| 项 | 主题 | 关键域 | 判定 | 证据/页码 | 改进建议（如非 Yes）|
|---|---|---|---|---|---|
| 1 | PICO 组件 | 否 | [Yes / No] | [§/页] | [若 No] |
| 2 | 协议预注册 | ✅ Critical 1 | [Yes / Partial Yes / No] | [PROSPERO ID 或 §] | [若 Partial/No] |
| 3 | 研究设计选择论证 | 否 | [Yes / No] | [§] | [若 No] |
| 4 | 全面检索 | ✅ Critical 2 | [Yes / Partial Yes / No] | [§ + 检索附录] | [若 Partial/No] |
| 5 | 双人筛选 | 否 | [Yes / No] | [§方法] | [若 No] |
| 6 | 双人提取 | 否 | [Yes / No] | [§方法] | [若 No] |
| 7 | 排除研究列表+理由 | ✅ Critical 3 | [Yes / Partial Yes / No] | [附录] | [若 Partial/No] |
| 8 | 纳入研究详细描述 | 否 | [Yes / Partial Yes / No] | [§结果 + 附录表] | [若 Partial/No] |
| 9 | 个体研究 RoB 评估 | ✅ Critical 4 | [Yes / Partial Yes / No / Only RCTs / Only NRSI] | [§方法 + RoB 表] | [若 Partial/No] |
| 10 | 纳入研究资助 | 否 | [Yes / No] | [附录] | [若 No] |
| 11 | 元分析方法恰当性 | ✅ Critical 5 | [Yes / No / No MA] | [§方法/结果] | [若 No] |
| 12 | RoB 对元分析影响评估 | 否 | [Yes / No / No MA] | [§敏感性分析] | [若 No] |
| 13 | 解释结果时考虑 RoB | ✅ Critical 6 | [Yes / No] | [§讨论] | [若 No] |
| 14 | 异质性解释与讨论 | 否 | [Yes / No] | [§结果/讨论] | [若 No] |
| 15 | 发表偏倚评估 | ✅ Critical 7 | [Yes / No / No MA] | [§ funnel plot / Egger] | [若 No] |
| 16 | 综述本身利益冲突 | 否 | [Yes / No] | [§声明] | [若 No] |

---

## 弱点汇总

**关键弱点（Critical Weaknesses）**：
- [项 X：主题：弱点描述：改进路径]
- [项 Y：……]

**非关键弱点（Non-Critical Weaknesses）**：
- [项 A：……]
- [项 B：……]

---

## 整体置信度等级（按 §3.2 决策算法）

- **关键弱点数**：[N]
- **非关键弱点数**：[M]
- **本综述 AMSTAR 2 置信度**：[High / Moderate / Low / Critically Low]

**置信度的方法学含义**：[根据 §3.1 表填入对应含义文字，让综述读者知道结论应被多大程度信赖]

---

## 改进路径（如非 High）

**短期**（综述发布前可修补的）：
- [项 X：行动项]

**长期**（需在更新版或后续综述中改进）：
- [项 Y：行动项]

---

## 评估者签名

**评估者**：[姓名 + 关系（综述作者/独立评估者）]
**日期**：[YYYY-MM-DD]
```

---

## 5. ROBIS 三阶段评估流程

**来源**：Whiting P, Savović J, Higgins JPT, et al. ROBIS: A new tool to assess risk of bias in systematic reviews was developed. *J Clin Epidemiol*. 2016;69:225-234. (PMID: 26092286)

**适用范围**：评估系统综述本身（而非纳入研究）的偏倚风险。涵盖 4 类综述：干预、诊断、预后、病因学（healthcare 设置内）。
**目标用户**：指南制订者、综述总览（review of reviews / umbrella review）作者、综述作者（自查或预防偏倚）。

### 5.1 Phase 1：评估相关性（Assessing Relevance，可选）

**用途**：用于综述总览（reviews of reviews）—— 判断现有综述是否回答了感兴趣的问题。

**核心问题**：
- 比对综述与目标问题（PICO / PIRT / PEO）
- "Does the question addressed by the review match the target question?"
- 判定：YES / NO / UNCLEAR

**跳过条件**：直接评估单一综述（非综述总览场景）时，可跳过此阶段直接进入 Phase 2。

### 5.2 Phase 2：识别综述过程中的关注（Identifying Concerns with the Review Process，必备）

包含 **4 个域**，每域含 5 个信号问题。每信号问题答 Yes / Probably Yes / Probably No / No / No Information。

#### Domain 1：Study Eligibility Criteria（研究合格性标准）

| 信号问题 | 内容 |
|---|---|
| 1.1 | 综述是否遵循预设目标和合格标准？ |
| 1.2 | 合格标准是否适合综述问题？ |
| 1.3 | 合格标准是否明确？ |
| 1.4 | 综述合格性的限制是否合适？ |
| 1.5 | 是否存在某些研究被合理排除的偏倚？ |

**域级判断**：Concerns regarding specification of study eligibility criteria → Low / High / Unclear

#### Domain 2：Identification and Selection of Studies（研究识别与选择）

| 信号问题 | 内容 |
|---|---|
| 2.1 | 信息源是否适合检索研究？ |
| 2.2 | 检索策略中的限制是否合理？ |
| 2.3 | 检索式中使用的方法是否合适（如 MeSH、subject headings）？ |
| 2.4 | 任何努力是否减少了识别相关研究中的错误？ |
| 2.5 | 任何努力是否减少了选择研究时的错误？ |

**域级判断**：Concerns regarding methods used to identify and/or select studies → Low / High / Unclear

#### Domain 3：Data Collection and Study Appraisal（数据收集与研究评估）

| 信号问题 | 内容 |
|---|---|
| 3.1 | 提取的数据是否合适回答综述问题？ |
| 3.2 | 是否使用了合适的数据收集方法？ |
| 3.3 | 个体研究的偏倚风险是否被评估？ |
| 3.4 | 任何努力是否减少了数据收集和研究评估的错误？ |
| 3.5 | 缺失数据/不可获取的数据是否合适处理？ |

**域级判断**：Concerns regarding methods used to collect data and appraise studies → Low / High / Unclear

#### Domain 4：Synthesis and Findings（合成与发现）

| 信号问题 | 内容 |
|---|---|
| 4.1 | 合成是否包含所有合格的研究？ |
| 4.2 | 合成是否使用了合适的方法？ |
| 4.3 | 合成是否记录了纳入研究中的偏倚？ |
| 4.4 | 是否考虑了合成中的统计假设？ |
| 4.5 | 综述结论是否考虑了合成结果可能的局限？ |

**域级判断**：Concerns regarding the synthesis and findings → Low / High / Unclear

### 5.3 Phase 3：综述偏倚风险整体判断（Judging Risk of Bias in the Review）

**总结 Phase 2 中各域关注水平**，再回答 3 个引导问题：

| # | 引导问题 | 响应 |
|---|---|---|
| **A** | 解释发现是否解决了 Phase 2 中的所有 Domains 1-4 关注？ | Y / PY / PN / N / NI |
| **B** | 是否合适考虑了识别研究与综述问题的相关性？ | Y / PY / PN / N / NI |
| **C** | 综述者是否避免了基于统计显著性强调结果？ | Y / PY / PN / N / NI |

**整体偏倚风险判断**：Low / High / Unclear

### 5.4 ROBIS 评分逻辑

- **不生成总分**
- Phase 2 各域中存在显著关注（"High"）会影响 Phase 3 整体判断
- **整体 RoB Low** 的条件：Phase 2 评估无关注 + 局限在讨论中得到处理 + 结论合适反映结果
- **整体 RoB High** 的条件：Phase 2 任一域为 High 且未在讨论中合适处理；或结论与证据不符

### 5.5 ROBIS 适用性边界

- **适用**：干预、诊断、预后、病因学综述（healthcare 设置）
- **不专门适用**：范围综述、质性证据综合（QES）、网络元分析（NMA）、IPD 元分析—— 虽然部分原则可借鉴
- **特点**：比 AMSTAR 2 更专注于综述本身的偏倚机制（AMSTAR 2 更强调质量保证流程）

---

## 6. AMSTAR 2 vs ROBIS 选择决策

### 6.1 工具比较

| 维度 | AMSTAR 2 | ROBIS |
|---|---|---|
| **目的** | 评估综述方法学质量 | 评估综述偏倚风险 |
| **结构** | 16 项简明问题（含 7 关键域） | 三阶段流程（4 个域 + 信号问题） |
| **易用性** | 较简单，更适合初学者 | 较复杂，需要熟悉综述方法学 |
| **评分** | 4 级置信度（High/Moderate/Low/Critically Low） | 3 级（Low/High/Unclear） |
| **生成总分** | 否 | 否 |
| **关键域否决** | 是（7 关键域决定整体等级） | 隐式（Phase 2 各域影响 Phase 3） |
| **工具发表** | BMJ 2017 | J Clin Epidemiol 2016 |
| **国际接受度** | 极高（被 NICE、Cochrane 引用） | 高（特别在指南开发中） |
| **适用综述类型** | RCT/NRSI 干预效果综述 | 干预/诊断/预后/病因学综述 |

### 6.2 选择决策树

```
问题：我要评估什么？

→ 综述方法学质量（关注流程是否到位）？
    → 综述类型是 RCT/NRSI 干预效果综述？
        → 是：用 AMSTAR 2 ✓
        → 否（诊断/预后/IPD/NMA/范围/QES）：选另一专用工具
            (AMSTAR-PF / QUADAS-C / 等)

→ 综述偏倚风险（关注综述本身是否引入偏倚）？
    → 综述属于 healthcare 设置（干预/诊断/预后/病因学）？
        → 是：用 ROBIS ✓
        → 否：参考 ROBIS 原则但需修改

→ 我在做综述总览（review of reviews / umbrella review）？
    → 强烈推荐 ROBIS（含 Phase 1 相关性评估）
    → 也可叠加 AMSTAR 2（互补视角）

→ 我是综述作者，希望自查同时改进综述？
    → 推荐先用 AMSTAR 2（结构清晰，便于改进路径定位）
    → 如时间允许，再用 ROBIS 互补审视偏倚来源
```

### 6.3 互补使用建议

AMSTAR 2 与 ROBIS **不冲突**，互补视角：
- **AMSTAR 2** 偏向"流程是否齐全"——质量保证视角
- **ROBIS** 偏向"机制是否产生偏倚"——风险评估视角
- **systematic-review / meta-analysis Skill** 在 L12 阶段**默认**使用 AMSTAR 2；如综述用于指南开发或综述总览，**叠加** ROBIS

---

## 7. AMSTAR 2 在 L12（自评）阶段的应用流程

### 7.1 L12 阶段总览（依 SSOT-LIFECYCLE-12-PHASES）

L12（综述自评）的输入：L11 综述全文 + L1-L10 全部产出
L12（综述自评）的输出：AMSTAR 2 自评结果 + 报告标准核查清单 + 改进路径

### 7.2 AMSTAR 2 自评工作流（5 步）

#### Step 1：准备评估材料（综述作者亲做）

收集：
- 综述全文（L11 产物）
- 协议注册号（L3 产物）
- 检索文档（L4-L5 产物，PRISMA-S 16 项）
- 流程图（L6 产物，PRISMA 2020）
- 提取表（L7 产物）
- RoB 评估表（L8 产物）
- 元分析输出（L9 产物，如适用）
- GRADE Summary of Findings（L10 产物，如适用）

#### Step 2：逐条判定 16 项（推荐由非作者评估者独立完成）

按 §1 的 16 项逐项判断 Yes / Partial Yes / No / 特殊选项。每项判定必须附证据（综述章节号或页码）。

**关键原则**：判定基于综述报告是否包含证据，而非作者是否实际执行。如方法学执行了但报告未写明，仍判 No。**这是 AMSTAR 2 的硬性规则**——综述不可核查的方法学等同于不存在。

#### Step 3：计算关键弱点与非关键弱点

依 §3.2 决策算法分类弱点。

#### Step 4：输出整体置信度等级

依 §3.2 决策算法计算 High / Moderate / Low / Critically Low。

#### Step 5：撰写改进路径与结果披露

- 在综述讨论或附录中披露 AMSTAR 2 自评结果（项级判定 + 整体等级）
- 列出关键弱点的方法学含义
- 区分短期可修补 vs 长期需后续改进的事项

### 7.3 SubAgent 模板（systematic-review / meta-analysis 调用）

```
你是 AMSTAR 2 自评 SubAgent。

必读：
- review-methodology-foundations/references/SSOT-AMSTAR-2-CHECKLIST.md（本文）
- 综述全文：[路径]
- 协议注册：[PROSPERO ID 或附件路径]
- 检索文档：[路径]
- RoB 评估表：[路径]

任务：
1. 按 SSOT-AMSTAR-2-CHECKLIST §1 的 16 项逐条判定
2. 每项判定附证据（综述章节号 + 引用文本）
3. 按 §3.2 决策算法计算整体置信度等级
4. 输出 §4 自评填空模板的填写版本

输出位置：[路径]/<review-name>-AMSTAR2-self-assessment.md

自检：
- 16 项是否全部判定？
- 关键域（项 2/4/7/9/11/13/15）是否标注？
- 整体置信度是否依算法计算？
- 弱点汇总是否分关键/非关键？
- 改进路径是否分短期/长期？
```

---

## 8. 与其他 SSOT 的对接清单

| 本 SSOT 涉及 | 对接 SSOT | 对接点 |
|---|---|---|
| 项 1（PICO） | SSOT-PICO-FRAMEWORKS | 14 个 PICO 系列与 PICO 各组件定义 |
| 项 2（协议预注册） | SSOT-LIFECYCLE-12-PHASES (L3) | PROSPERO/OSF 注册流程 + PRISMA-P 17 项 |
| 项 4（全面检索） | SSOT-SEARCH-STRATEGY | 6 步检索法 + 数据库选择 + 灰色文献 |
| 项 4（全面检索） | SSOT-PRISMA-S-TEMPLATE | PRISMA-S 16 项检索文档化 |
| 项 7（排除研究） | SSOT-PRISMA-FLOW-DIAGRAM | 流程图中"排除及理由"字段 |
| 项 9（个体研究 RoB） | SSOT-ROB-TOOL-MAPPING | 按设计选 RoB 2 / ROBINS-I / QUADAS-2 / NOS / JBI |
| 项 11/14（异质性 / 元分析方法） | SSOT-EFFECT-SIZE-DECISION | 效应量决策树 |
| 项 11/14（综合方法） | SSOT-SYNTHESIS-METHODS | 量化合成 + 异质性 + 敏感性分析 |
| 项 15（发表偏倚） | SSOT-SYNTHESIS-METHODS §出版偏倚 | funnel plot / Egger / trim-and-fill / p-curve / PET-PEESE |
| L12 自评流程 | SSOT-LIFECYCLE-12-PHASES (L12) | 自评作为 L12 阶段产物 |
| 报告 AMSTAR 2 自评 | SSOT-REPORTING-STANDARDS | AMSTAR 2 等级在综述讨论或附录的披露格式 |

---

## 9. 引用与官方资源

### 9.1 AMSTAR 2

**主引文**：
> Shea BJ, Reeves BC, Wells G, Thuku M, Hamel C, Moran J, Moher D, Tugwell P, Welch V, Kristjansson E, Henry DA. AMSTAR 2: a critical appraisal tool for systematic reviews that include randomised or non-randomised studies of healthcare interventions, or both. *BMJ* 2017;358:j4008. doi:10.1136/bmj.j4008. PMID: 28935701.

**官方资源**：
- 主站：https://amstar.ca/
- 检查清单：https://amstar.ca/Amstar_Checklist.php
- PDF 下载：https://amstar.ca/docs/AMSTAR-2.pdf

**新版本**：
- AMSTAR-PF（2025）：针对预后因素综述
- AMSTAR 2 对其他类型综述（RCT/NRSI 干预综述）仍是事实标准

### 9.2 ROBIS

**主引文**：
> Whiting P, Savović J, Higgins JPT, Caldwell DM, Reeves BC, Shea B, Davies P, Kleijnen J, Churchill R; ROBIS group. ROBIS: A new tool to assess risk of bias in systematic reviews was developed. *J Clin Epidemiol*. 2016;69:225-234. doi:10.1016/j.jclinepi.2015.06.005. PMID: 26092286.

**官方资源**：
- 主页：https://www.bristol.ac.uk/population-health-sciences/projects/robis/
- 工具页：https://www.bristol.ac.uk/population-health-sciences/projects/robis/robis-tool/
- 指南文档（PDF）：https://www.bristol.ac.uk/media-library/sites/social-community-medicine/robis/robisguidancedocument.pdf

### 9.3 引用格式（用于综述披露）

- AMSTAR 2 项级引用：`(AMSTAR 2 Item N)`，例如 `(AMSTAR 2 Item 2)`
- AMSTAR 2 关键域引用：`(AMSTAR 2 Critical Domain N)`，例如 `(AMSTAR 2 Critical Domain 4)`
- AMSTAR 2 整体等级引用：`(AMSTAR 2 confidence: High / Moderate / Low / Critically Low)`
- ROBIS 阶段引用：`(ROBIS Phase 2 Domain N)`，例如 `(ROBIS Phase 2 Domain 3)`
- ROBIS 整体等级引用：`(ROBIS overall RoB: Low / High / Unclear)`

---

## 10. 应用与回归导航

| 调用 Skill / SSOT | 调用阶段 / 章节 | 应集成的章节 | 读完应回到 |
|---|---|---|---|
| systematic-review | L12 | §1 16 项 + §2 7 关键域 + §3 4 级置信度 | SKILL.md §4 L12 派发 AMSTAR-Self-Assessor → L11 Limitations |
| meta-analysis | L12 | §1-§4（联合 SR） | SKILL.md §4 L12 → L11 写作 |
| literature-set-review | L12 简化 | §6 AMSTAR 2 vs ROBIS 选择 | SKILL.md §4 L12 简化自评 |
| SSOT-REPORTING-STANDARDS | §6 | §7 L12 阶段应用 | REPORTING §6 阶段映射 |
| SSOT-ROB-TOOL-MAPPING | §13 | §1 Item 9 RoB → ROB 工具 | ROB §13 跨工具 |
| SSOT-GRADE-FRAMEWORK | §13 | §1 Item 13 GRADE → GRADE 框架 | GRADE §1 起始等级 |

---

## 11. 版本与维护

- **版本**：1.0.0（2026-04-26）→ 1.0.1（2026-04-28，应用 C7 修缮）
- **维护人**：review-methodology-foundations Skill 维护者
- **更新触发**：
  - AMSTAR 2 官方发布修订（amstar.ca 监控）
  - ROBIS 官方发布修订（bristol.ac.uk/robis 监控）
  - 出现新的综述类型专用工具（如 AMSTAR-PF）
  - Wave 3 验证发现条目错漏
- **变更须知**：本 SSOT 是 systematic-review、meta-analysis 等多个 Skill 的引用源；任何修订需同步更新引用方的 SKILL.md 中的版本号
