---
ssot_id: SSOT-GRADE-FRAMEWORK
version: 1.0.0
last_updated: 2026-04-28
authority: Decisional
layer: 1.B

references:
  hard_dependencies:
    - SSOT-REVIEW-TYPES
    - SSOT-LIFECYCLE-12-PHASES
    - SSOT-ROB-TOOL-MAPPING
    - SSOT-SYNTHESIS-METHODS
  boundary_partners: []
  weak_references:
    - SSOT-METHODOLOGY-TERMINOLOGY

cross_layer_consumers:
  - skill: systematic-review
    stage: L10
    action: GRADE 5 降级 + 3 升级 + Summary of Findings 表
  - skill: meta-analysis
    stage: L10
    action: 量化合并后的 GRADE 评估（异质性维度）
  - skill: field-overview-review
    stage: 不强制
    action: 范围综述无 GRADE；整合综述偶用
  - skill: literature-set-review
    stage: 不强制
    action: 已有文献集场景偶用
  - skill: theoretical-review
    stage: 不适用
    action: 理论综述不做 GRADE
  - ssot: SSOT-AMSTAR-2-CHECKLIST
    section: §9
    purpose: AMSTAR 2 中 GRADE 评估项
  - ssot: SSOT-REPORTING-STANDARDS
    section: §3
    purpose: PRISMA 2020 Item 22 证据等级报告
  - ssot: SSOT-PSYCHOLOGY-SUPPLEMENTS
    section: §1
    purpose: 心理学场景 GRADE 适用性

purpose: GRADE 证据等级评估框架：5 降级因素 + 3 升级因素 + 整合算法 + Summary of Findings 表 + GRADE-CERQual 质性扩展。
boundary: |
  本 SSOT 覆盖**证据等级评估**（L10 阶段）；不覆盖单研究 RoB（见 SSOT-ROB-TOOL-MAPPING）、综述方法学自评（见 SSOT-AMSTAR-2-CHECKLIST）。
  探索式综述（FO 路径 B 范围）和理论综述（TR）通常不启用 GRADE。
---

# SSOT-GRADE-FRAMEWORK：GRADE 证据等级评估框架

> **使用判定**：此 SSOT 在以下任一条件成立时由综述 Skill 主动加载：
> (1) systematic-review L10 阶段（GRADE 5 降级 + 3 升级）
> (2) meta-analysis L10 GRADE 评估（如启用）
> (3) Discussion / Limitations 中证据等级讨论
> 探索式综述（FO 路径 B 范围）和理论综述（TR）通常不启用 GRADE，本 SSOT 不需加载。

> **何时该读 / 读完回到哪**：
> - **何时该读**：SR/MA 在 L10 启动证据等级评估读
> - **读完回到哪**：回到本 Skill SKILL.md §4 L10 派发 GRADE-Assessor → L11 写作 SoF 表

## 目录（TOC）

- [§0 用途与读法](#0-用途与读法)
- [§1 GRADE 起始等级判定](#1-grade-起始等级判定)
- [§2 五个降级因素](#2-五个降级因素)
- [§3 三个升级因素](#3-三个升级因素)
- [§4 整合算法](#4-整合算法)
- [§5 Summary of Findings 表 9 字段](#5-summary-of-findings-表-9-字段)
- [§6 GRADEpro GDT 工具流程](#6-gradepro-gdt-工具流程)
- [§7 GRADE 与 RoB 2 / ROBINS-I 对接](#7-grade-与-rob-2--robins-i-对接)
- [§8 GRADE-CERQual：质性证据信心评估](#8-grade-cerqual质性证据信心评估)
- [§9 心理学场景适用性](#9-心理学场景适用性)
- [§10 常见错误与陷阱](#10-常见错误与陷阱)
- [§11 使用阶段与 SSOT 对接](#11-使用阶段与-ssot-对接)
- [§12 版本与维护](#12-版本与维护)

---

## 0. 用途与读法

### 0.1 本 SSOT 的角色

本文件是 **GRADE（Grading of Recommendations Assessment, Development, and Evaluation）证据等级评估框架的单一事实来源**。覆盖：(a) 起始等级判定（含 ROBINS-I 启用后的"不降两级"豁免），(b) 5 个降级因素的可操作判定规则，(c) 3 个升级因素的可操作判定规则，(d) 5 降 + 3 升整合到最终等级的算法，(e) Summary of Findings 表 9 字段填写规范，(f) GRADEpro GDT 工具工作流，(g) GRADE-CERQual 质性证据信心 4 维度评估。

任何综述 Skill 在 L10（GRADE 证据等级）/L11（写作报告）/L12（自评）阶段需要 GRADE 决策时，**必须**通过 `参见 review-methodology-foundations/references/SSOT-GRADE-FRAMEWORK.md §N` 的方式引用本 SSOT，禁止重复粘贴 GRADE 规则到各 Skill 内部。

### 0.2 上层文档与对接

- **GRADE Handbook**（Schünemann H, Brożek J, Guyatt G, Oxman A 编，2013，https://gdt.gradepro.org/app/handbook/handbook.html）
- **Cochrane Handbook v6.5 Ch.14**（Schünemann et al, 2023-08）—— 本 SSOT 主要依据
- **GRADE Series**（*Journal of Clinical Epidemiology* 2011- ，GRADE Guidelines 1-32 篇）
- **GRADE-CERQual**（Lewin S, Glenton C, Munthe-Kaas H 等，2018，*Implement Sci* 13 Suppl 1:2）

GRADE 评估在综述 Skill 的 L10 阶段执行；与 SSOT-ROB-TOOL-MAPPING（提供 RoB 2 / ROBINS-I 输入）和 SSOT-SYNTHESIS-METHODS（提供 I²、CI、事件数）双向对接，输出供 SoF 表与最终报告（L11）使用。

### 0.3 读法建议

- 第一次实施 GRADE：按 §1 → §2 → §3 → §4 顺序读，每节先看判定算法，再看反例与限定条件
- 已熟悉 GRADE：直接定位 §11 的"使用阶段对接表"，按当前 L 阶段查所需章节
- 心理学场景：阅读 §9 全节再回正文
- 质性证据综合（QES）：跳到 §8 GRADE-CERQual 独立章节

---

## 1. GRADE 起始等级判定

### 1.1 GRADE 4 等级语义（Cochrane v6.5 Ch.14 §14.2.1, Figure 14.2.a）

GRADE 评估的对象是**对真实效应估计接近所示效应估计的信心**（confidence in the estimate of effect），不是单个研究的质量。

| 等级 | 符号 | 语义 | 决策含义 |
|---|---|---|---|
| **High（高）** | ⊕⊕⊕⊕ | 我们对真实效应非常接近效应估计**很有信心**；进一步研究极不可能改变结论 | 强证据基础 |
| **Moderate（中）** | ⊕⊕⊕■ | 真实效应**可能**接近效应估计；但有可能存在显著差异；进一步研究可能改变结论 | 中等证据 |
| **Low（低）** | ⊕⊕■■ | 我们对效应估计的信心**有限**；真实效应可能显著不同于估计；进一步研究很可能改变结论 | 决策需谨慎 |
| **Very Low（极低）** | ⊕■■■ | 我们对效应估计**几乎没有信心**；真实效应很可能显著不同 | 几乎不可作为决策依据 |

注：⊕ 表示等级填充、■ 表示空。SoF 表中可用单词 + 符号双重呈现。

### 1.2 起始等级的判定算法（Cochrane v6.5 Ch.14 §14.2.1）

```
研究类型？
├── 全部为 RCT
│   └── 起始 = High（无论几篇）
│
├── 全部为 NRSI（非随机干预研究），未用 ROBINS-I
│   └── 起始 = Low（GRADE 经典默认）
│
├── 全部为 NRSI，已用 ROBINS-I 评估
│   └── 起始 = High，但通常因 confounding + selection bias 降两级 → 实际仍多为 Low
│       （Schünemann et al 2018，Cochrane v6.5 Ch.14 §14.2.1）
│
└── RCT + NRSI 混合
    └── 分别评估同一结局的 RCT 体与 NRSI 体；通常优先使用 RCT 证据；
        NRSI 仅在 RCT 体证据为 Very Low 或 RCT 不报告该结局时纳入
```

### 1.3 ROBINS-I 启用后"不降两级"的豁免条件

**核心规则**（Cochrane v6.5 Ch.14 §14.2.1 引 Schünemann 2018）：

> "A body of evidence from NRSI should generally be downgraded by two levels due to the inherent risk of bias associated with the lack of randomization, namely confounding and selection bias. **Not downgrading NRSI from high to low certainty needs transparent and detailed justification for what mitigates concerns about confounding and selection bias.** Very few examples of where not rating down by two levels is appropriate currently exist."

**操作判定**：默认按"NRSI 起始 High → 因 confounding/selection 降两级 → Low"处理（与经典"NRSI 起始 Low"在终点等价）。仅当**全部三条**证据成立时可"不降两级"：

1. 已发表的因果推断方法学论证：target trial emulation 充分、g-methods 完整、IV/DiD/RDD 等准实验设计的有效性已在该领域被验证
2. 所有重要混杂域均被有效测量与控制（参见 SSOT-ROB-TOOL-MAPPING ROBINS-I 7 域协议预期）
3. 无 selection bias 的可信论证（基线特征比较、E-value 敏感性分析等）

**实战守则**：除非综述方法学家亲自验证以上三条，否则**不得**"不降两级"。

### 1.4 NRSI 高效应时的进一步豁免（Cochrane v6.5 Ch.14 §14.2.1）

> "Review authors will generally grade evidence from sound non-randomized studies as low certainty, even if ROBINS-I is used. If, however, such studies yield large effects and there is no obvious bias explaining those effects, review authors may rate the evidence as moderate or – if the effect is large enough – even as high certainty."

这是 NRSI 升级的官方基础（详见 §3 升级因素）。

### 1.5 等级下限（Cochrane v6.5 Ch.14 §14.2.2）

> "Usually, certainty rating will fall by one level for each factor, up to a maximum of three levels for all factors. ... It is not possible to rate lower than 'very low certainty' evidence."

操作含义：
- 起始 High 的证据，最多降 3 级到 Very Low
- 起始 Low 的证据，降至 Very Low 后不再下降

---

## 2. 五个降级因素

### 2.0 降级因素的统一格式（Cochrane v6.5 Ch.14 §14.2.2）

| 状态 | 降级 | 含义 |
|---|---|---|
| No limitation / not serious | 不降级 | 该域不对证据信心造成实质削弱 |
| Serious | -1 级 | 该域的局限性显著但未根本动摇证据 |
| Very serious | -2 级 | 该域的局限性根本动摇证据 |
| Extremely serious | -3 级 | 仅 ROBINS-I 评估的 NRSI 适用，极少使用 |

**最多降级 3 级**（无论几个因素累计）。

### 2.1 Risk of Bias（偏倚风险）

**适用范围**（Cochrane v6.5 Ch.14 §14.2.2 (1)）：
- RCT：从 RoB 2 的 Low / Some Concerns / High 映射
- NRSI：从 ROBINS-I 的 Low / Moderate / Serious / Critical 映射
- ROBINS-I "Critical" 的研究**不应纳入合成**（参见 SSOT-ROB-TOOL-MAPPING）；若已纳入，必须标记 extremely serious 或剔除

#### 操作判定流程

1. 对每个进入合成的研究、每个 RoB 域，先得出 across-studies 判定
2. 仅评估"贡献到 SoF 表分析的研究子集"的偏倚状况，**不是**纳入综述但未进入分析的全部研究
3. 默认应将主分析限制在 Low（或 Low+Some Concerns）研究；高 RoB 研究通过敏感性分析再评估
4. 只要"贡献信息的多数研究"为 High RoB → 至少 Serious limitations，降 1 级
5. 单一研究的"crucial limitation"（如 RCT 全部未盲、>50% loss to follow-up、随机化失败）在所有研究中都成立 → Very serious limitations，降 2 级

#### 不降级反例

- 即使部分研究有偏倚，但**敏感性分析剔除高 RoB 后效应估计不变** → 可不降级
- 高 RoB 研究在合成中权重很小（<10%）且效应方向一致 → 可不降级，但需在脚注中说明

(Cochrane v6.5 Ch.14 §14.2.2 (1), Table 14.2.a)

### 2.2 Inconsistency（不一致 / 未解释的异质性）

#### 评估的四类指标（Cochrane v6.5 Ch.14 §14.1.6.10 + §14.2.2 (2)）

1. **统计指标 I²**——由真实异质性而非偶然造成的变异比例：
   - 0–40%：可能不重要（not important）
   - 30–60%：moderate
   - 50–90%：substantial
   - 75–100%：considerable
2. **Chi² / Q 检验** P 值（低样本时 P 值不敏感，常用 P<0.10 阈值）
3. **置信区间重叠程度**：森林图上 CI 是否大量重叠
4. **点估计差异**：研究间点估计是否方向一致、量级一致

#### 降级判定算法

```
四指标综合判断：
├── I² ≤ 50% AND CI 大量重叠 AND 点估计同方向 AND 量级相近
│   → 不降级
│
├── I² 50–75% OR 部分 CI 不重叠 OR 量级有差异
│   → 检查能否用 PICO 子组分析解释
│       ├── 已识别可信修饰因子（pre-specified subgroup）解释了异质性
│       │   → 不降级，分别评估各亚组并产出独立 SoF 表
│       └── 否则 → Serious inconsistency，降 1 级
│
└── I² > 75% OR CI 完全不重叠 OR 点估计反方向
    → Very serious inconsistency，降 2 级
```

#### 不降级反例

异质性能被**预先指定**（pre-specified）的子组分析解释 → 不降级，但应为不同子组生成独立 SoF 表（Cochrane v6.5 Ch.14 §14.2.2 (2)）。

#### 单研究情境特殊规则

> "In the case of a single study for an outcome, say that there is 'none' rather than 'not applicable'."  (Cochrane v6.5 Ch.14 §14.1.6.10 Inconsistency 第 4 条)

即：单研究合成的 inconsistency 应记为 "none" 而非 "not applicable"。

### 2.3 Indirectness（间接性）

间接性是 GRADE 中"可执行性最弱"的域。Cochrane v6.5 Ch.14 §14.2.2 (3) + Table 14.2.b 提供了 5 维正交判定表。

#### 间接性的两类来源

**Type 1：间接比较（Indirect Comparison）**
- 综述问"A vs B"，但所有研究比"A vs Placebo"或"B vs Placebo"，无 head-to-head
- 处理：使用 Network Meta-Analysis（参见 SSOT-SYNTHESIS-METHODS NMA 章节）；GRADE 有 NMA 专用扩展

**Type 2：PICO 间接（Indirectness in PICO Elements）**
- 研究的 P/I/C/O 与综述问题的 P/I/C/O 不完全重合

#### 5 维 Indirectness 判定表（Cochrane v6.5 Table 14.2.b）

| 维度 | 判定问题 | 例子 |
|---|---|---|
| **Population** | 研究人群与综述目标人群一致？ | 研究在成人，目标人群含儿童 |
| **Intervention** | 研究干预与综述目标干预一致？ | 研究在三甲专科中心由专家实施，推广到基层 |
| **Comparator** | 研究对照与综述目标对照一致？ | 研究对照接受次优治疗，目标对照是标准治疗 |
| **Direct comparison** | 是否有头对头比较？ | 仅有间接比较 |
| **Outcome** | 研究结局与目标结局一致？ | 研究测代理结局（HbA1c），目标关心硬结局（心血管事件） |

每维度填 Yes / Probably yes / Probably no / No。

#### 降级判定算法

```
5 维度全部 Yes 或 Probably yes
→ No indirectness，不降级

1 个维度为 Probably no 或 No
→ Serious indirectness，降 1 级

2+ 个维度为 Probably no 或 No
或
1 个维度严重间接（如代理结局完全无关于硬结局）
→ Very serious indirectness，降 2 级
```

#### 不降级反例

5 维全 Yes 或 Probably yes 自动不降级；1 维 Probably no 但敏感性分析（仅纳入直接证据）效应不变 → 可考虑不降级。

#### 操作守则（Cochrane v6.5 Ch.14 §14.1.6.10 Indirectness 第 1 条）

- 在 GRADEpro GDT 中使用 Table 14.2.b 标准化判定，提升判定一致性
- 在 SoF 注脚中明确指出降级是因 PICO 中的哪一项

### 2.4 Imprecision（不精确）

#### 两阶段判定（Cochrane v6.5 Ch.14 §14.2.2 (4) + §14.1.6.10）

**阶段 1：CI 是否跨越临床决策阈值？**

绝对效应估计的 CI 通常需检查是否跨越两类阈值：
- **无效阈值**（如 RR=1.0、RD=0、SMD=0）
- **临床显著阈值**（minimal important difference, MID；通用粗略阈值 RR=0.75 / RR=1.25；具体临床领域有自身的 MID）

```
CI 仅排除无效，未跨 MID
→ 不降级（精确）

CI 同时包含 appreciable benefit AND appreciable harm（即跨两侧 MID）
→ Very serious imprecision，降 2 级（罕见但确凿）

CI 跨越无效但未跨 appreciable benefit/harm，OR 跨越其中一个 MID
→ Serious imprecision，降 1 级
```

**阶段 2：Optimal Information Size (OIS)**

OIS 类似单 RCT 的样本量计算，估计"独立 RCT 检测此效应所需的最小事件数 / 样本数"：

- 通用阈值：**400 总事件数**（Cochrane v6.5 Ch.14 §14.2.2 (4) 引 Schünemann 2016）
- 若总事件数 < OIS → 即使 CI 不跨临床阈值也可能降级
- **关键警告**："Avoid reference to the number of studies as a reason for imprecision."（Cochrane v6.5 Ch.14 §14.1.6.10 Imprecision 第 1 条）—— 即只能引用事件数 / 样本量，**不能用"只有 X 个研究"作为不精确的依据**

#### OIS 计算式强制规则（用 OIS 判定 Imprecision 时必写）

用 OIS 判定 Imprecision 时（尤其心理学 SMD 情形，见 §9.2），**必须在 SoF 脚注 / Evidence Profile 写明 OIS 的计算式与全部输入参数**，禁止只给一个孤立阈值数字（如"N≈350"）。四要素缺一不可：

1. **目标效应量**（如 d=0.3，或某量表 MID 对应的 SMD）—— OIS 与目标效应量平方成反比（OIS ∝ 1/d²），不写目标值则阈值无法复核、极易张冠李戴；
2. **显著性水平 α 与单双侧**（GRADE / RCT 惯例 α=.05 双侧）；
3. **目标功效 power**（惯例 80%；高确定性场景可用 90%）；
4. **口径**：是**每组样本量（per-arm）**还是**两臂合计（total）**，以及设计（两独立样本平行组 vs 单组前后测配对）—— 每组 N 与两臂总 N 差一倍，"口径不清"是 OIS 数字最常见的内容错误源。

> **参考计算**（两独立样本、α=.05 双侧、power=.80，R `power.t.test`）：d=0.3 → 每组 n≈175、两臂总 N≈350；d=0.2 → 每组 n≈393、两臂总 N≈786（OIS ∝ 1/d²，目标效应量越小、所需样本量急剧增大）。**单组前后测**的 OIS 须按配对设计（含前后测相关 r）另算，不能套两独立样本公式（见 SSOT-EFFECT-SIZE-DECISION 设计 9）。

#### Schünemann 2016 简化阈值

> "A 95% CI ... excludes a risk ratio (RR) of 1.0, and the total number of events or patients exceeds the OIS criterion, precision is adequate."

> "If the 95% CI includes appreciable benefit or harm (an RR of under 0.75 or over 1.25 is often suggested as a very rough guide) downgrading for imprecision may be appropriate even if OIS criteria are met."

#### 不降级反例

- 单研究但样本量充足（>OIS）+ CI 不跨 MID → 可不降级
- 罕见事件特例（Cochrane v6.5 Ch.14 §14.1.6.8 / Figure 14.1.a 注脚 e）：N 大 + 0 事件 → 绝对风险接近 0，可不因不精确降级（实证判定基础是"绝对效应"而非 RR 的 CI）

#### 操作守则

- "Avoid reporting the result as statistically or non-statistically significant."（Cochrane v6.5 Ch.14 §14.1.6.10 Imprecision 第 3 条）—— 不要在 SoF 注脚中说"不显著所以不精确"

### 2.5 Publication Bias（出版偏倚）

#### 评估方法（Cochrane v6.5 Ch.14 §14.2.2 (5) + Ch.13）

1. **漏斗图不对称**（Egger / Begg 检验）—— 需 ≥10 项研究才有效
2. **试验注册与发表的一致性比对**（comparing trial registry entries to publications）
3. **研究规模分布异常**（多数为小研究且方向一致 → 怀疑大型阴性研究未发表）
4. **行业资助偏向**（"published evidence includes a number of small studies, all of which are industry-funded"）

#### 降级判定算法

```
无怀疑迹象（漏斗图对称、注册-发表一致、研究分布合理）
→ 不降级（undetected）

强烈疑似（funnel asymmetry + 缺少试验注册 + 多个小研究方向一致）
→ Strongly suspected，降 1 级

强证据（找到具体未发表的关键研究、行业偏向证据）
→ Highly suspected / Almost certain，降 2 级
```

#### 不降级反例

- 单纯漏斗图不对称**不充分** → 需结合"研究都是 industry-funded"或"所有发表研究均阳性结果"等补充证据
- 检验需 ≥10 项研究才有效；<10 项研究时通常不评估出版偏倚（标记 undetected with note）
- "选择性结局未报告"（selective outcome non-reporting）由 RoB 2 / ROBINS-I 的"Bias in selection of the reported result"域处理，**不在此重复评估**

(Cochrane v6.5 Ch.14 §14.2.2 (5), Ch.14 §14.1.6.10 Publication bias)

---

## 3. 三个升级因素

### 3.1 升级的前置门槛（极重要，常被遗漏）

升级**仅适用于**（Cochrane v6.5 Ch.14 §14.2.3 + Figure 14.2.a 注脚）：
- 起始为 Low 的 NRSI 体（未用 ROBINS-I）
- ROBINS-I 评估后被降级到 Low 或 Very Low 的 NRSI 体
- 极少数情况下被降级的 RCT 体（"upgrading criteria are usually applicable to non-randomized studies only (but exceptions exist)"）

**绝对前置条件**：
1. 必须先完成全部 5 降级因素评估
2. 偏倚风险已被合理控制（Risk of Bias 域不已严重降级）
3. 必须详尽论证"残余混杂不能解释观察到的关联"

**保守原则**：一般情况下只升 1 级；升 2 级需"极大效应（RR>5）"且方法学扎实；升级与降级在同一证据体内罕见同时发生。

### 3.2 Large Magnitude of Effect（大效应）

#### 阈值（Cochrane v6.5 Ch.14 §14.2.3 (1)）

| 效应量级 | RR 阈值 | 升级 |
|---|---|---|
| 大效应 | RR > 2 或 RR < 0.5 | +1 级 |
| 极大效应 | RR > 5 或 RR < 0.2 | +2 级 |

#### 关键限定条件（双向适用）

1. **"In the absence of plausible confounders"**：必须论证"没有合理的未测混杂能解释这个量级"
2. **CI 必须支持点估计的量级**：
   > "If the point estimate of the relative effect is greater than 2.0, but the confidence interval is appreciably below 2.0, then some hesitation would be appropriate in the decision to rate up for a large effect."（Cochrane v6.5 Ch.14 §14.2.3 (1) Note）
3. **方法学质量须扎实**："methodologically well-done observational studies yield large, consistent and precise estimates"

#### 操作判定流程

```
1. 计算 pooled RR 与 95% CI
2. 检查 RR 是否 > 2（或 < 0.5）
   ├── RR > 2 且 CI 下限 > 2 → 满足"大效应"条件 → +1 级（待第 3 步审查）
   ├── RR > 2 但 CI 下限 < 2 → 不应升级（GRADE 警告，需犹豫）
   └── RR < 2 → 不可升级
3. 论证"没有合理的未测混杂能解释这个量级"
   └── 写出潜在混杂列表 + 各自能解释多少效应 + 总解释力 < 实际效应
4. 极大效应（RR > 5 或 RR < 0.2）：可考虑 +2 级，但需在脚注中详细论证
```

#### 替代触发条件（Cochrane v6.5 Ch.14 §14.2.3 (1) 第二段）

当对照组事件率为 0、且干预组事件可代表罕见不良事件时，case series / cohort 也可达到 High certainty（无须正式比较组）。例：colonoscopy 与肠穿孔风险——"a large series of representative patients undergoing colonoscopy may provide high certainty evidence about the risk of perforation."

### 3.3 Dose-Response Gradient（剂量-反应梯度）

#### 判定标准（Cochrane v6.5 Ch.14 §14.2.3 (2)）

观察到清晰的剂量-反应关系 → +1 级。

#### 何为"清晰"

- 多个剂量级别 + 效应随剂量单调变化
- 例（Cochrane v6.5 Ch.14 §14.2.3 (2) rofecoxib 心血管事件）：
  - <25 mg/d：RR=1.33 (95% CI 1.00 to 1.79)
  - >25 mg/d：RR=2.19 (95% CI 1.64 to 2.91)
  - 单调上升 + 高剂量 CI 不跨 1 + 残余混杂难以解释剂量-反应模式 → 可升级

#### 双向适用

剂量-反应梯度既适用于"剂量↑→效应↑"（如吸烟 pack-year ↑ → 肺癌 RR ↑），也适用于"剂量↑→效应↓"（如运动量↑→ CVD 风险↓）。关键是单调性 + 残余混杂解释力低。

#### 操作判定流程

```
1. 是否有不同剂量 / 暴露级别的子分析？
   └── 否 → 不可应用此因素（这是数据可获得性门槛）
2. 不同剂量级别下，效应估计是否单调变化？
   ├── 单调变化（剂量↑→效应↑或剂量↑→效应↓） → 进入第 3 步
   └── 非单调或随机波动 → 不升级
3. 残余混杂是否能解释这种剂量-反应模式？
   └── 通常难以解释（混杂不会按剂量同比例变化） → +1 级
4. 在 SoF 脚注中按 Cochrane v6.5 Ch.14 §14.1.6.10 Upgrading 第 2 条
   写明"the level of intervention and effect on the outcome"
```

#### 升级写法（Cochrane v6.5 Ch.14 §14.1.6.10 Upgrading 第 2 条）

> "For dose-response gradients, provide the level of intervention and effect on the outcome."

例：吸烟与肺癌：never smokers / 10 pack-year smokers / 15 pack-year smokers，RR 增加 10% / 15% / 20%。

### 3.4 Plausible Residual Opposing Confounding / Bias（合理混杂会减小效应）

#### 双向适用（Cochrane v6.5 Ch.14 §14.2.3 (3)）

**情境 A：观察到效应**——所有合理的未测混杂都倾向于**低估**真实效应 → 真实效应可能更大 → +1 级
- 例（Devereaux 2002）：私立营利 vs 私立非营利医院死亡率比较，发现非营利医院更好；但所有合理偏倚（重病人多去非营利、保险好的人多去营利）都偏向于让营利医院"看起来更好" → 实际差异更大 → 升级到 Moderate

**情境 B：观察到无效应**——所有合理的未测混杂都倾向于**增加**表观效应，但实际研究未观察到效应 → 真实"无效应"的证据更强 → +1 级
- 例（Salpeter 2007）：metformin 与乳酸酸中毒，临床医生因苯乙双胍历史会更警惕、过度报告 metformin 的乳酸酸中毒；但大型观察研究未发现关联 → "无关联"的证据更强 → 升级到 Moderate 甚至 High

#### 操作判定流程

```
1. 列出未测/未控制的潜在混杂域（基于 ROBINS-I confounding 域识别清单）
2. 对每个混杂，判定"它会让效应估计偏向何方？"（朝向无效 vs 远离无效）
3. 若所有合理混杂都"朝向无效"（情境 A）或"远离无效但实际观察到无效应"（情境 B）
   → +1 级
4. 若混杂方向各异 → 不可升级（甚至可能需要降级）
5. 在 SoF 脚注中按 Cochrane v6.5 Ch.14 §14.1.6.10 Upgrading 第 2 条描述未控混杂对估计的方向
```

#### 升级写法

> "For the domain 'plausible residual opposing confounding', describe the effect of the confounding factor on the estimate."（Cochrane v6.5 Ch.14 §14.1.6.10 Upgrading 第 2 条）

例："未控混杂包括吸烟、教育程度，但这些因素的研究内分布很可能导致真实效应的低估。证据等级因此提升。"

### 3.5 三升级因素同时成立的情况

罕见但可能：极少数 NRSI 同时具备大效应 + 剂量-反应 + 合理对立残余混杂。**保守原则**：累计升级最多 +2 级（如从 Low 升到 High 需要 +2，需要极充分论证）；GRADE Handbook 建议"在缺乏强烈证据时只升 1 级"。

---

## 4. 整合算法

### 4.1 三步流程（Cochrane v6.5 Ch.14 §14.2.1 + Figure 14.2.a）

```
步骤 1：确定起始等级（按研究类型，参见 §1.2）
步骤 2：考虑每个降级因素，加和扣分（最多扣 3 级）
步骤 3：考虑每个升级因素（仅适用 NRSI / 极少 RCT），加和加分
最终等级 = 起始 - 降级总数 + 升级总数
（夹在 [Very Low, High] 之间）
```

### 4.2 降级累加规则（Cochrane v6.5 Ch.14 §14.2.2 末段）

> "A particular body of evidence can suffer from problems associated with more than one of the five factors listed here, and the greater the problems, the lower the certainty of evidence rating that should result. One could imagine a situation in which randomized trials were available, but all or virtually all of these limitations would be present, and in serious form. A very low certainty of evidence rating would result."

**操作守则**：
- 5 个域分别评估，每个最多 -2（或 -3 for ROBINS-I extremely serious）
- 整体降级总和 ≤ 3 级（不可低于 Very Low）

### 4.3 升级保守原则

- 升级与降级在同一证据体内**罕见同时发生**（升级前提是 RoB 已合理控制）
- 一般情况下只升 1 级
- 升 2 级需"极大效应（RR>5）"且方法学扎实

### 4.4 整合实例

| 起始 | 降级 | 升级 | 最终 |
|---|---|---|---|
| RCT High | -1 inconsistency | 0 | Moderate |
| RCT High | -1 RoB, -1 imprecision | 0 | Low |
| RCT High | -2 RoB（多 crucial limitation）, -1 imprecision | 0 | Very Low |
| NRSI（无 ROBINS-I）Low | 0 | +1 large effect (RR=3) | Moderate |
| NRSI（ROBINS-I）High | -2 confounding | +1 large effect | Moderate |
| NRSI Low | 0 | +2（RR=8 极大效应）| High（罕见，需极强论证）|

---

## 5. Summary of Findings 表 9 字段

### 5.1 SoF 表的核心要素（Cochrane v6.5 Ch.14 §14.1.3）

Cochrane 标准 SoF 表必含 9 元素：

1. 人群与设置的简要描述
2. 比较的简要描述（实验干预 vs 对照干预）
3. 最关键和重要的健康结局清单（最多 7 个）
4. 每个结局在对照干预下的典型负担测量（illustrative comparator risk）
5. 每个结局的绝对效应与相对效应
6. 每个结局的参与者数与研究数
7. 每个结局的整体 GRADE 证据等级
8. 评论（comments）字段
9. 解释性脚注（explanations / footnotes）

### 5.2 SoF 表头字段（Cochrane v6.5 Ch.14 §14.1.6.1）

| 字段 | 内容 |
|---|---|
| **Title** | 必须明确医学问题，框定为"哪个比较"。例："Compression stockings compared with no compression stockings for people taking long flights" |
| **Patients or population** | 进一步澄清人群与亚群；理想包含"对最关键不良结局的风险量级"。例："people with atrial fibrillation may be at low (<1%), moderate (1%-4%) or high (>4%) yearly risk of stroke" |
| **Setting** | 限制 SoF 适用性的设置特征。例："primary care in Europe and North America" |
| **Intervention** | 实验干预 |
| **Comparison** | 对照干预（含"无具体干预"） |

### 5.3 Outcomes 字段（Cochrane v6.5 Ch.14 §14.1.6.2）

#### 选择规则
- **最多 7 个结局**（critical + important）
- 必须按重要性排序
- 在协议阶段就预先指定（GRADE 提供 1-9 评分让结局分级：critical / important / not important for decision making）
- **无论数据是否可获得，预先指定的关键结局都应列入**（数据缺失时填"See comment"或"Not estimable"）

#### 结局表达规范
- 时间框架（如 90 天、12 月）
- 测量工具与量表（如 Visual Analogue Scale 0-100）
- 多时间点结局：仅对决策关键结局保留多时间点；其他结局选择共同时间点
- 严重不良事件单列；轻微不良事件可合并为单一"Adverse events"
- 连续结局：注明量表范围与可解释性（必要时转为二分类，如"≥50% improvement"）

### 5.4 Best Estimate of Risk with Comparator（Cochrane v6.5 Ch.14 §14.1.6.3）

#### Assumed Comparator Risk (ACR)
- 可提供最多 3 个典型 risks（low / moderate / high risk groups）
- 二分类结局：以"每 100 / 1000 人事件数"形式呈现
- 连续结局：mean 或 median

#### ACR 的来源选项
1. 综述自身（合成对照组事件率的中位数或加权均值）
2. 综述中代表性研究
3. 系统综述的预后研究（需自身的证据等级评估）

#### 写脚注规则
- 脚注必须说明 ACR 来源、对应时段、获取方法
- 例（Cochrane v6.5 Figure 14.1.a 脚注 b）：基于"使用代表性人群预后研究"或"综述中代表性研究"

### 5.5 绝对效应转换：4 类公式（Cochrane v6.5 Ch.14 §14.1.5.1 + §14.1.5.2 + §14.1.6.4-5）

#### 公式 1：从 ACR 与 RR 推绝对干预风险（二分类结局）

```
Corresponding intervention risk per 1000 = 1000 × ACR × RR
```

例：ACR = 10/1000 = 0.01, RR = 0.10 → Corresponding risk = 1000 × 0.01 × 0.10 = 1 per 1000

#### 公式 2：从 ACR 与 OR 推绝对干预风险（二分类结局）

```
Corresponding intervention risk per 1000 = 1000 × [(OR × ACR) / (1 - ACR + (OR × ACR))]
```

#### 公式 3：从 RR 与 ACR 推绝对风险差（Risk Difference）

```
Risk difference per 1000 = 1000 × ACR × (1 - RR)
Risk difference in percentage points = ACR% × (1 - RR)
```

**Cochrane 偏好**：Carrasco-Labra 2016 实证研究显示，包含 risk difference 的 SoF 表更易于读者理解，**应优先使用包含 risk difference 的格式**（Cochrane v6.5 Figure 14.1.b）。

#### 公式 4：从 OR 推风险差

```
Risk difference in percentage points = [(1 - OR) × ACR] / [1 - ACR + ((1 - OR) × ACR)]
```

#### Time-to-Event Outcomes 三种呈现（Cochrane v6.5 Ch.14 §14.1.5.2）

**(i) 特定时段内的 event-free survival 绝对风险**
```
Corresponding intervention risk per 1000 = exp[ln(proportion event-free) × HR] × 1000
```
例：HR = 0.42, 2 年事件-free = 0.9 → 干预组 2 年事件-free = exp(ln(0.9) × 0.42) × 1000 = 956 per 1000

**(ii) 特定时段内的 event 绝对风险**
```
Corresponding intervention risk per 1000 = 1000 - exp[ln(1 - proportion with event) × HR] × 1000
```
例：HR = 0.42, 2 年事件率 = 0.1 → 干预组 2 年事件 = 1000 - exp(ln(0.9) × 0.42) × 1000 = 44 per 1000

**(iii) 中位生存时间**
```
Corresponding median survival = comparator median / HR
```
例：对照中位 80 月, HR = 0.42 → 干预中位 = 80 / 0.42 = 190 月

#### 连续结局（均值差或标准化均值差）

- 直接来自元分析输出
- 需添加解释性文字让目标读者可理解
- SMD 应转换为读者熟悉的量表的 MD（用某具体量表的 SD 反算）

**置信区间处理**：用 RR / OR / HR 的 95% CI 上下限分别代入公式得对应风险的 CI（不纳入 ACR 的不确定性）。

### 5.6 Relative Effect 字段（Cochrane v6.5 Ch.14 §14.1.6.6）

- 通常用 RR 或 OR；时间-事件用 HR
- 必须与元分析的固定 / 随机效应模型选择一致（描述时表述为"the effect"或"the average effect"）
- ACR 接近 0 时 RR 与 OR 接近；ACR 大时差异显著（用相同测量呈现，避免读者混淆）

### 5.7 Number of Participants (Studies)（Cochrane v6.5 Ch.14 §14.1.6.7）

- 总参与者数 + 贡献该结局的研究数
- 注意：不是综述纳入的所有研究数，而是"有该结局数据的研究数"

### 5.8 Certainty of the Evidence (GRADE)（Cochrane v6.5 Ch.14 §14.1.6.8）

- 用 high / moderate / low / very low 单词或 ⊕⊕⊕⊕ / ⊕⊕⊕■ / ⊕⊕■■ / ⊕■■■ 符号
- 任何非 high 的等级都必须用脚注解释为何降级 / 升级
- **Mandatory**：MECIR Box 14.2.a (C74) 强制 Cochrane 综述使用 GRADE
- 确定等级后，结论 / 摘要 / SoF "what happens" 列的**措辞**须按 §5.10 GRADE Informative Statements 标准化（等级越低措辞越保守；禁用"显著 / 不显著"式表述）

### 5.9 Comments 与 Explanations / Footnotes（Cochrane v6.5 Ch.14 §14.1.6.9-10 + Table 14.1.a）

#### Comments 字段
- 解释结局测量的有效性、与效应量级相关的变量
- 仅在有真正注释时填写；无内容则留空

#### Footnotes 通用规则
1. 信息能直接放表格中（如随访时长、量表）就不要放脚注
2. 解释中一般不引文（除非提供基线风险来源）
3. 提供基线风险信息源
4. 完成表格后审查脚注，整合可重用的部分
5. 提供升降级的具体理由
6. 偏倚的"crucial / serious / very serious"含义需明确
7. 即使等级未被改变，但决策可能受质疑时也可加脚注
8. 脚注**不要描述综述方法**（如不解释为何用某种统计方法）
9. 无法做元分析时直接将叙述结果放在结果列
10. 用脚注信息也协助综述其他部分的撰写（讨论、摘要）

#### 各域写脚注的规范（Cochrane v6.5 Table 14.1.a Domain-specific guidance）

| 域 | 脚注必含内容 |
|---|---|
| **Risk of Bias** | 高偏倚风险的研究数与具体准则；用 majority / minority / all / some 或 X/X 表达；RCT 注明具体准则；NRSI 注明工具（"using ROBINS-I tool"）；是否做了敏感性分析 |
| **Inconsistency** | 注明使用的指标（I²、Chi²、Tau、CI 重叠、点估计相似度）；用 considerable / substantial / moderate / not important 描述 I²；是否用 PICO 子组分析探索异质性；单研究情境用 "none" 而非 "not applicable" |
| **Indirectness** | 注明因 PICO 中哪一项导致间接 |
| **Imprecision** | 是否未达 OIS 或经验法则（"400 events"）；CI 是否包含小或无效应 AND 重要益处或伤害；提供阈值数值；**不要**用"统计显著 vs 不显著"作为判定基础 |
| **Publication Bias** | 注明检测方法（漏斗图不对称、小研究阳性结果集中、可疑选择性数据可获得性） |
| **Upgrading** | 大效应：说明 RR 是否 > 2 或 > 5；剂量-反应：说明干预水平与对应效应；合理残余混杂：描述未控混杂对估计的方向 |

### 5.10 GRADE Informative Statements（结论措辞标准化，GRADE guidance 26）

> 依据：Santesso, N., Glenton, C., Dahm, P., … Guyatt, G., & Schünemann, H. J. (2020). GRADE guidelines 26: Informative statements to communicate the findings of systematic reviews of interventions. *Journal of Clinical Epidemiology*, *119*, 126–135. https://doi.org/10.1016/j.jclinepi.2019.10.014

GRADE 证据等级不只是一个符号，它规定了 SoF 表 "what happens" 列、摘要（plain-language summary）与讨论里**每条结论的措辞强度**。措辞由两个维度共同决定——**证据确定性**（决定 hedge 词）× **效应量级**（决定效应动词）——二者交叉生成一句标准化陈述。核心纪律：**确定性越低，措辞越保守；Very Low 一律不下方向断言。**

**维度 A — 确定性 → hedge 词（主轴）**

| GRADE 确定性 | 英文陈述模板 | 中文对应 |
|---|---|---|
| **High** ⊕⊕⊕⊕ | "X **reduces / increases** Y" / "**results in** …" | "X **降低 / 提高** Y" |
| **Moderate** ⊕⊕⊕■ | "X **probably** reduces / increases Y" / "**likely results in** …" | "X **很可能**降低 / 提高 Y" |
| **Low** ⊕⊕■■ | "X **may** reduce / increase Y" / "**may result in** …" | "X **可能**降低 / 提高 Y" |
| **Very Low** ⊕■■■ | "**The evidence is very uncertain about** the effect of X on Y" | "关于 X 对 Y 的效应，**证据非常不确定**" |

**维度 B — 效应量级 → 效应动词**（与维度 A 组合；Very Low 除外）

| 效应量级（相对 MID / effect-size 阈值） | 效应部分措辞 |
|---|---|
| 大 / 重要 | "reduces / increases"（可加 substantially / greatly 或量化幅度） |
| 中等 | "reduces / increases" |
| 小 | "**slightly** reduces / increases" |
| 微不足道 / 接近无 | "**results in little to no difference in** …"（不写方向大小） |

**组合规则**：

1. 先由维度 A 取 hedge 词、再由维度 B 取效应动词拼成一句（如 Moderate + 小效应 → "X **probably slightly** reduces Y"）。
2. **Very Low 覆盖维度 B**：无论效应多大，一律写"证据非常不确定"，**不得**出现方向或量级词（否则等于对不可信证据下断言）。
3. 有绝对效应 / 具体 SMD 时并列给出（"…；SMD = −0.50，中等确定性"），符合 §5.5"呈现绝对效应"要求。
4. 禁用"统计显著 / 不显著"作结论措辞（与 §10.1 错误 2、§5.9 脚注规则一致）。

**心理学示例**（连续结局 / SMD；量级阈值 d=0.2 小 / 0.5 中 / 0.8 大，见 §9.1）：

- **High + 中等**：认知行为治疗**降低**抑郁症状（SMD = −0.55；高确定性）。
- **Moderate + 小**：正念干预**很可能轻度降低**焦虑（SMD = −0.30；中等确定性——RoB 降 1 级）。
- **Low + 中等**：团体辅导**可能降低**孤独感（SMD = −0.50；低确定性）。
- **Very Low**：**关于**同伴支持对自尊的效应，**证据非常不确定**（SMD = −0.40；极低确定性——RoB + 不一致 + 不精确各降级）。

**与其他章节的关系**：确定性等级来自 §1-§4 的 5 降 3 升整合；本节只规定"拿到等级后怎么措辞"，是 L11 写作阶段（§11.1）的输出规范，同时驱动 SoF 表 §5.3 结局表达与 §5.9 脚注规则 10（脚注协助摘要 / 讨论撰写）。

---

## 6. GRADEpro GDT 工具流程

### 6.1 软件资源

GRADEpro GDT (https://gdt.gradepro.org/) 是 GRADE 工作组官方软件，与 RevMan / RevMan Web 集成。

### 6.2 完整工作流（Cochrane v6.5 Ch.14 §14.1.4）

```
1. 在 GRADEpro 中输入综述基础信息（PICO、人群、设置）
2. 导入数据
   ├── 手动输入对照组风险与效应估计
   └── 从 RevMan 文件导入（自动）
3. 执行 GRADE 评估
   ├── 对每个结局逐一评估 5 降级因素 + 3 升级因素
   ├── 系统自动计算最终等级
   └── 提示填写脚注理由
4. 自动产出 Evidence Profile + SoF 表
5. 导出为 PDF / Word / 直接集成到 RevMan / RevMan Web
6. 可生成 Interactive SoF（在线交互版本）
```

### 6.3 Evidence Profile 与 SoF 表的关系（Cochrane v6.5 Ch.14 §14.1.3）

- **Evidence Profile**：详细版本，包含每个 GRADE 域的完整判定与原始研究层数据
- **Summary of Findings Table**：精简版本，供 published review 与决策者使用

工作流：
1. 在 GRADEpro GDT 中先建立 Evidence Profile（含每个域的逐项判定）
2. 自动转换为 SoF 表格
3. SoF 用于发表，Evidence Profile 用于内部记录与审查

### 6.4 MECIR 强制要求（MECIR Box 14.2.a / C74）

> "Use the five GRADE considerations (risk of bias, consistency of effect, imprecision, indirectness and publication bias) to assess the certainty of the body of evidence for each outcome, and to draw conclusions about the certainty of evidence within the text of the review."

> "It is preferable to use the online GRADEpro tool, and to use it as described in the help system of the software. ... Ideally, two people working independently should assess the certainty of the body of evidence and reach a consensus view on any downgrading decisions."

**操作守则**：
- **强制双独立评估** → 两位作者独立完成 GRADE → 协商一致
- **强制 5 降级因素都要评估**（即使无 SoF 表也要做）
- 应用于讨论、作者结论、摘要、纯语言总结全文

---

## 7. GRADE 与 RoB 2 / ROBINS-I 对接

### 7.1 时序

```
1. 完成数据提取（参见 SSOT-EXTRACTION-FIELDS）
2. 对每个研究做 RoB 2 / ROBINS-I 评估（参见 SSOT-ROB-TOOL-MAPPING）
   └── 每个结局/研究/域 → Low/Some Concerns/High（RoB 2）
                          或 Low/Moderate/Serious/Critical（ROBINS-I）
3. 完成元分析（参见 SSOT-SYNTHESIS-METHODS L9）或叙述综合（SWiM 9 项）
4. 启动 GRADE 评估（本 SSOT）
   ├── Risk of Bias 域 ← 来自第 2 步的 across-studies 判定
   ├── Inconsistency 域 ← 来自第 3 步的 I² / heterogeneity 测量
   ├── Indirectness 域 ← 与综述协议中的 PICO 比对
   ├── Imprecision 域 ← 来自第 3 步的 CI 与事件数
   ├── Publication Bias 域 ← Ch.13 工作（漏斗图、注册-发表对比）
   ├── 升级因素（NRSI 限定）← 效应量级、剂量-反应、合理残余混杂
   └── 综合 → 整体等级
5. 填入 SoF 表 + 脚注 + Evidence Profile
```

### 7.2 RoB 2 → GRADE 映射（Cochrane v6.5 Ch.14 Table 14.2.a）

| 单研究 RoB 2 | 跨研究 RoB | GRADE Risk of Bias 域 |
|---|---|---|
| Low | Most info from low-RoB studies | No serious limitations — 不降级 |
| Some Concerns | Most info from low or some-concerns | No serious / Serious — 视局限性程度 |
| High | High-RoB info sufficient to affect interpretation | Serious limitations — 降 1 级 |
| High（多准则均 crucial） | High-RoB info dominant + crucial limitations | Very serious limitations — 降 2 级 |

### 7.3 ROBINS-I → GRADE 映射

| 单研究 ROBINS-I | GRADE Risk of Bias 域 |
|---|---|
| Low | No limitation — 不降级 |
| Moderate | No serious 或 Serious limitation |
| Serious | Serious limitation — 降 1 级 |
| Critical | Extremely serious — 降 3 级（或不纳入合成） |

### 7.4 关键边界

- ROBINS-I "Critical" 的研究**不应纳入合成**（参见 SSOT-ROB-TOOL-MAPPING ROBINS-I §B.3.5 + Table 25.3.c）；若已纳入需特别说明
- RoB 2 与 ROBINS-I 都是**结局级别**（per outcome），同一研究不同结局可不同等级
- GRADE 的 RoB 域评估"贡献到该结局合成的研究子集"，**不是综述纳入的全部研究**
- ROBINS-I 启用后 NRSI 起始可为 High，但默认因 confounding + selection bias 降两级（参见 §1.3 豁免条件）

---

## 8. GRADE-CERQual：质性证据信心评估

### 8.1 适用范围与上层文档

**适用范围**：质性证据综合（qualitative evidence synthesis, QES）的整体证据信心评估，用于元民族志、元综合、元聚合等所有 QES 方法学路径。

**官方资源**：https://www.cerqual.org/
**关键引文**：
- Lewin S, Glenton C, Munthe-Kaas H, et al. Using qualitative evidence in decision making for health and social interventions: an approach to assess confidence in findings from qualitative evidence syntheses (GRADE-CERQual). *PLoS Med* 2015;12:e1001895.
- Lewin S, Booth A, Glenton C, et al. Applying GRADE-CERQual to qualitative evidence synthesis findings: introduction to the series. *Implement Sci* 2018;13(Suppl 1):2.
- **Cochrane Handbook v6.5 第 21 章**（QES 专章）

### 8.2 GRADE-CERQual 4 评估维度

#### 维度 1：Methodological Limitations（方法学局限）
- **关注**：纳入综述的一手质性研究的方法学问题
- **评估工具**：CASP qualitative、JBI Qualitative checklists、CAMELOT（CERQual 推荐工具）
- **评分**：no / very minor / minor / moderate / serious concerns

#### 维度 2：Coherence（一致性）
- **关注**：综述发现是否与一手研究的数据高度一致
- **检验方式**：核查综述发现引用的原始研究 quotations 是否真实支持解释
- **常见错误**：将"研究间一致"误解为 coherence（这是 inconsistency 域的内容，不属于 coherence）

#### 维度 3：Adequacy of Data（数据充分性）
- **关注**：合成中数据的丰富性 + 数量
- **判定**：
  - 仅依赖 1-2 个研究 → 通常 inadequate
  - 多个研究但每个仅有 surface descriptions → moderate concerns
  - 多研究 + 丰富数据 + 主题饱和（theoretical saturation）→ adequate

#### 维度 4：Relevance（相关性）
- **关注**：合成的发现与综述问题的关联程度
- **判定维度**：人群（perspective）、设置（setting）、现象、文化背景
- **常见错误**：仅关注 setting 而忽略其他相关性维度

### 8.3 GRADE-CERQual 整体信心等级

| 等级 | 描述 |
|---|---|
| **High** | 综述发现非常可能合理代表所研究现象 |
| **Moderate** | 综述发现可能合理代表，但有些保留 |
| **Low** | 综述发现可能合理代表，但有重大保留 |
| **Very Low** | 不清楚综述发现是否合理代表 |

### 8.4 CERQual 实施流程

1. 完成质性证据综合（参见 SSOT-SYNTHESIS-METHODS QES 章节）
2. 对每一个综述发现（review finding）独立评估 4 个维度
3. 整体信心 = 4 维度综合 + 解释（no / minor / moderate / serious concerns 综合判断）
4. 报告 4 维度评估理由 + 整体信心 + 解释（每发现一行 in summary table）

### 8.5 CERQual 与 GRADE 的关系

| 比较项 | GRADE | GRADE-CERQual |
|---|---|---|
| 适用对象 | 干预效果（量化） | 质性证据综合 |
| 起始等级 | RCT High / NRSI Low | 所有质性研究统一 High |
| 评估维度 | 5 降级 + 3 升级 | 4 维度（仅降级方向） |
| 区分研究设计 | RCT vs NRSI | 不区分 |
| 输出 | High / Moderate / Low / Very Low | 同 |
| 核心思想 | 信心 in estimate of effect | 信心 in 综述发现的代表性 |

### 8.6 对心理学综述的特别说明

心理学综述若包含质性研究综合（QES）成分（如临床访谈分析、扎根理论综合），应在 L10 阶段使用 GRADE-CERQual 评估而非传统 GRADE。混合方法综述（mixed-methods review）需对量化部分用 GRADE、对质性部分用 GRADE-CERQual，并在 SoF 表中分别呈现（参见 SSOT-PSYCHOLOGY-SUPPLEMENTS APA JARS-Mixed Methods）。

---

## 9. 心理学场景适用性

### 9.1 GRADE 在心理学综述的应用边界

心理学综述与医学综述使用 GRADE 的差异主要源于：
- 心理学结局多为**连续量表**（量表分数、效应量 d/g），SoF 表绝对效应转换公式（公式 1-4）需调整为 SMD → MD（用某具体量表的 SD 反算）
- 心理学很少使用 OR / RR（除非是疾病诊断或治疗反应的二分类结局），主流相对效应是 Hedges' g 或 Cohen's d
- MID（minimal important difference）在心理学多用 effect size 阈值（d=0.2 small, d=0.5 medium, d=0.8 large）替代 RR=0.75/1.25
- 心理学复制危机驱动 publication bias 域更受重视（p-curve、PET-PEESE、selection models 等检测方法详见 SSOT-SYNTHESIS-METHODS）

### 9.2 心理学元分析中 GRADE 的特殊修订

| 域 | 心理学修订 |
|---|---|
| Risk of Bias | RCT 用 RoB 2；非随机心理治疗研究用 ROBINS-I；干预研究外的相关性研究通常使用 NOS 或 AXIS（参见 SSOT-ROB-TOOL-MAPPING） |
| Inconsistency | 心理学 I² > 50% 较常见（人群/干预/设置/测量异质性大）；常用 meta-regression 检验调节变量；**不能因子组分析未发现差异就忽略 inconsistency** |
| Indirectness | 心理学常见的间接性来源：实验室环境 → 真实世界推论；大学生样本 → 临床人群推论；短期效应 → 长期推论 |
| Imprecision | 心理学 SMD 的 OIS 阈值不是"400 事件"而是基于功效计算：**两独立样本、α=.05 双侧、80% 功效下，d=0.3 需每组 n≈175（两臂共≈350）、d=0.2 需每组 n≈393（两臂共≈786）**（R `power.t.test`）。用 OIS 判定 Imprecision 时必须写明计算式与口径（见 §2.4「OIS 计算式强制规则」） |
| Publication Bias | 必须使用 p-curve / PET-PEESE / selection models / RoBMA，不能仅依赖漏斗图（详见 SSOT-PSYCHOLOGY-SUPPLEMENTS） |
| Large Effect | 心理学等价阈值：d > 0.8 或 < -0.8 ≈ RR > 2；d > 1.2 ≈ RR > 5。但需谨慎，心理学大效应常因发表偏倚膨胀 |

### 9.3 APA MARS 与 GRADE 的对接

APA MARS（Meta-Analysis Reporting Standards）报告综述时：
- **JARS-Quant Table 9** 的"Discussion"模块 §14e 强制报告"strength of evidence"评估，可用 GRADE
- 心理学顶刊（*Psychological Bulletin*、*Psychological Review*）越来越要求量化综述使用 GRADE 或等价框架
- 不用 GRADE 时应至少报告"作者对证据强度的评估"，并按维度（参与者数、效应大小、CI、异质性、出版偏倚）分别讨论

参见 SSOT-PSYCHOLOGY-SUPPLEMENTS 的"心理学元分析 8 议题"完整覆盖。

---

## 10. 常见错误与陷阱

### 10.1 不精确判定的典型错误（极常见）

**错误 1**：把"研究数少"作为不精确依据
- 正确：Cochrane v6.5 Ch.14 §14.1.6.10 Imprecision 第 1 条明示——"Avoid reference to the number of studies as a reason for imprecision"
- 应使用：事件数 / 总样本量 / OIS

**错误 2**：把"统计不显著"作为不精确依据
- 正确：Cochrane v6.5 Ch.14 §14.1.6.10 Imprecision 第 3 条明示——"Avoid reporting the result as statistically or non-statistically significant"
- 应使用：CI 是否跨临床决策阈值（无效 / MID）

**错误 3**：罕见事件因 RR 的 CI 宽就降级
- 正确：Cochrane v6.5 Ch.14 §14.1.6.8 Figure 14.1.a 注脚 e 明示——N 大 + 0 事件可不降级
- 判定基础是绝对效应，不是 RR 的 CI

### 10.2 一致性判定的错误

**错误 4**：单研究情境记为 "not applicable"
- 正确：Cochrane v6.5 Ch.14 §14.1.6.10 Inconsistency 第 4 条——单研究记为 "none"

**错误 5**：仅看 I² 不看 CI 重叠或点估计差异
- 正确：四指标综合（I² + Chi² + CI 重叠 + 点估计差异）

**错误 6**：异质性可被 post-hoc 子组分析解释就不降级
- 正确：必须是**预先指定的**子组分析（pre-specified subgroup）才允许不降级 + 独立 SoF

### 10.3 间接性判定的错误

**错误 7**：仅看一个 PICO 维度
- 正确：用 Table 14.2.b 的 5 维度全部评估（P/I/C/Direct comparison/O）

**错误 8**：把"代理结局"自动等同 indirectness
- 正确：代理结局如已被实证验证与硬结局相关（如 HbA1c 与心血管事件），可不降级或仅降一级

### 10.4 升级因素的错误

**错误 9**：偏倚已严重就因大效应升级
- 正确：升级前必须 RoB 已合理控制（参见 §3.1 前置门槛）；偏倚未控制时大效应可能就是偏倚导致的

**错误 10**：CI 下限低于 2 但点估计 RR>2 仍升级
- 正确：Cochrane v6.5 Ch.14 §14.2.3 (1) Note 警告——CI 不支持时应犹豫

**错误 11**：把"研究间结果一致"当作大效应升级理由
- 正确：升级因素是大效应（RR>2）、剂量-反应、合理对立残余混杂；研究间一致是 inconsistency 域不降级的依据

### 10.5 SoF 表的错误

**错误 12**：脚注描述综述方法（如"我们使用了随机效应模型"）
- 正确：Cochrane v6.5 Ch.14 §14.1.6.10 通用规则第 8 条——脚注不要描述综述方法

**错误 13**：纳入超过 7 个结局
- 正确：最多 7 个，按重要性排序，关键结局即使无数据也列入

**错误 14**：仅呈现相对效应不呈现绝对效应
- 正确：Carrasco-Labra 2016 的实证研究显示，必须呈现绝对效应（含 risk difference）才易于读者理解

### 10.6 对接错误

**错误 15**：把 RoB 2 的 High 自动等同 GRADE Serious limitation
- 正确：取决于"贡献到该结局合成的研究子集"中 High RoB 的占比（多数 High → Serious；少数 High → 可能不降级）

**错误 16**：ROBINS-I Critical 的研究纳入合成
- 正确：Critical 的研究**不应纳入合成**（参见 SSOT-ROB-TOOL-MAPPING）；若已纳入须特别论证 + GRADE 标 extremely serious

### 10.7 NRSI 升级的错误

**错误 17**：默认 NRSI 起始 Low 后再升级到 Moderate
- 正确：升级前需先评估 5 降级因素；如无降级再考虑升级。但如果 NRSI 已用 ROBINS-I 评估为 High → 通常因 confounding/selection 降两级 → 此时仍可考虑升级（双向操作复杂，需详尽脚注）

**错误 18**：质性证据综合用 GRADE
- 正确：质性证据用 **GRADE-CERQual**（4 维度），不用 GRADE 5 降级 + 3 升级

---

## 11. 使用阶段与 SSOT 对接

### 11.1 在综述生命周期 12 阶段中的位置

| 阶段 | 对 GRADE 的工作 | 本 SSOT 章节 |
|---|---|---|
| **L3（方案预注册）** | 协议预先指定 GRADE 实施计划：双独立评估、5 降级 + 3 升级评估、SoF 表结构 | §6 工具流程、§5 字段 |
| **L4-L9** | 收集 GRADE 输入数据（RoB → §2.1；I² → §2.2；CI → §2.4；漏斗图 → §2.5） | §7 对接 |
| **L10（GRADE 证据等级）** | **本 SSOT 主要工作位置**：起始等级 → 5 降级 → 3 升级 → 整合 → SoF | §1, §2, §3, §4 |
| **L11（写作报告）** | SoF 表 + 9 字段 + 脚注；摘要中纯语言 GRADE 总结 | §5 |
| **L12（自评）** | 用 AMSTAR 2 第 13 项验证 GRADE 是否被用于讨论 + 推荐（参见 SSOT-AMSTAR-2-CHECKLIST） | — |

### 11.2 与功能层 SSOT 的对接清单

| 上游 SSOT | 提供的输入 | 对应本 SSOT 章节 |
|---|---|---|
| SSOT-ROB-TOOL-MAPPING | RoB 2 / ROBINS-I 评估结果 | §2.1, §7 |
| SSOT-SYNTHESIS-METHODS | I² / Q / τ²、CI、HKSJ、子组分析 | §2.2 |
| SSOT-EFFECT-SIZE-DECISION | RR / OR / HR / SMD 选择 | §3.2, §5.5, §5.6 |
| SSOT-PICO-FRAMEWORKS | PICO 比对（间接性来源） | §2.3 |
| SSOT-EXTRACTION-FIELDS | 事件数 / 样本量 / SD（imprecision 输入） | §2.4 |
| SSOT-AMSTAR-2-CHECKLIST | AMSTAR 2 Item 13（评估证据强度的方法） | §11.1 |

### 11.3 与综述 Skill 的对接

| Skill | 使用本 SSOT 的方式 |
|---|---|
| **systematic-review** | 完整使用：L10 必做 GRADE；L11 必做 SoF 表；MECIR 强制双独立 |
| **meta-analysis** | 完整使用 + §9 心理学修订（SMD 的 OIS、p-curve 的 publication bias 检测） |
| **field-overview-review** | 部分使用：可选 GRADE（综述类型为整合综述时）；主要参考 §1, §2, §3 |
| **literature-set-review** | 部分使用：基于已有文献集，常仅 §2.1 + §2.2（若文献集含定量数据） |
| **field-evolution-review** | 通常**不使用** GRADE（叙述综述）；可选用 §8 GRADE-CERQual（若包含质性数据） |
| **theoretical-review** | 通常**不使用** GRADE；理论综述以论证质量为主 |

### 11.4 心理学补充对接

参见 SSOT-PSYCHOLOGY-SUPPLEMENTS：
- 心理学元分析 8 议题（RVE / 三层模型 / MASEM / Hunter-Schmidt / 信度概化 / p-curve / PET-PEESE / RoBMA）
- APA JARS-Quant Table 9 §14e 强制报告"strength of evidence"

参见 SSOT-CHINESE-CONTEXT：
- 中文期刊（《心理学报》《心理科学进展》）目前对 GRADE 的接受度偏低；可做但不强制；写作时使用中英文对照术语表

---

## 12. 版本与维护

### 12.1 本 SSOT 的更新触发

本 SSOT 在以下情形需更新：
1. GRADE Handbook 发布新版（当前依据 GRADE Handbook 2013 + Cochrane v6.5 Ch.14 2023-08）
2. Cochrane Handbook 升级（如 v7.0）
3. GRADE Working Group 发布新的 Guidelines（GRADE 1-32 系列后续）
4. GRADE-CERQual 维度调整或新维度补充
5. 心理学领域出现新的证据评估框架（如 RoBMA 新版）

### 12.2 引用本 SSOT 的方式

```markdown
GRADE 5 降级因素的可操作判定见
review-methodology-foundations/references/SSOT-GRADE-FRAMEWORK.md §2

NRSI 起始等级与"不降两级"豁免见
review-methodology-foundations/references/SSOT-GRADE-FRAMEWORK.md §1.3

Summary of Findings 表 9 字段填写见
review-methodology-foundations/references/SSOT-GRADE-FRAMEWORK.md §5

GRADE-CERQual 质性证据信心评估见
review-methodology-foundations/references/SSOT-GRADE-FRAMEWORK.md §8
```

### 12.3 主要参考来源

| 来源 | 引用格式 | 主要章节 |
|---|---|---|
| Cochrane Handbook v6.5 Ch.14 | (Cochrane v6.5 Ch.14 §X.X) | §1-§7 主要依据 |
| GRADE Handbook 2013 | (GRADE Handbook §X) | §1, §2, §3 补充 |
| Schünemann et al 2018 | (Schünemann 2018) | §1.3 ROBINS-I 豁免 |
| Schünemann 2016 | (Schünemann 2016, *J Clin Epidemiol*) | §2.4 简化阈值 |
| Carrasco-Labra et al 2016 | (Carrasco-Labra 2016) | §5.5 risk difference 偏好 |
| Santesso et al 2020（GRADE guidance 26） | (Santesso 2020, *J Clin Epidemiol* 119:126–135, DOI 10.1016/j.jclinepi.2019.10.014) | §5.10 informative statements |
| Lewin et al 2018 (Implement Sci) | (Lewin 2018) | §8 GRADE-CERQual |
| Cochrane Handbook v6.5 Ch.21 | (Cochrane v6.5 Ch.21) | §8 QES 专章 |
| MECIR Box 14.2.a / C74 | (MECIR C74) | §6.4 强制要求 |

### 12.4 常见交叉引用

| 主题 | 上游 SSOT | 下游 SSOT |
|---|---|---|
| RoB 2 / ROBINS-I 输入 | SSOT-ROB-TOOL-MAPPING | — |
| I² / Q / τ² 计算 | SSOT-SYNTHESIS-METHODS | — |
| 效应量决策 | SSOT-EFFECT-SIZE-DECISION | — |
| AMSTAR 2 自评中的 GRADE 项 | — | SSOT-AMSTAR-2-CHECKLIST |
| PRISMA 2020 27 项中证据等级条目 | — | SSOT-REPORTING-STANDARDS |
| 心理学专属证据评估 | — | SSOT-PSYCHOLOGY-SUPPLEMENTS |

---

---

## §13 应用与回归导航

| 调用 Skill / SSOT | 调用阶段 / 章节 | 应集成的章节 | 读完应回到 |
|---|---|---|---|
| systematic-review | L10 | §1-§5 + §6 GDT 工具 | SKILL.md §4 L10 派发 GRADE-Assessor → SoF 表 |
| meta-analysis | L10 | §1-§5 完整（含异质性维度） | SKILL.md §4 L10 → L11 写作 |
| field-overview-review | 不强制 | （范围综述无 GRADE） | — |
| SSOT-ROB-TOOL-MAPPING | §13 | RoB → GRADE 映射 | ROB §13 跨工具 |
| SSOT-AMSTAR-2-CHECKLIST | §9 | AMSTAR 2 Item 9 | AMSTAR-2 完整自评 |
| SSOT-REPORTING-STANDARDS | §3 Item 22 | PRISMA 2020 证据等级 | REPORTING §4 Discussion |
| SSOT-PSYCHOLOGY-SUPPLEMENTS | §1 | 心理学 GRADE 适用性 | PSYCHOLOGY §1 12 差异 |

---

**文档结束。** 与功能层其他 SSOT 配合使用；冲突时以 SSOT-LIFECYCLE-12-PHASES 的骨架定义为先，本 SSOT 的具体执行细节为准。
