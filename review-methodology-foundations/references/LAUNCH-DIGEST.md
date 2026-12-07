---
role: 启动即必读（launch digest）——本文件替代"启动即必读三件套"（SSOT-LIFECYCLE-12-PHASES + SSOT-METHODOLOGY-TERMINOLOGY + SSOT-AI-FAILURE-DEFENSES，≈72k 字符）成为 meta-analysis / systematic-review 两 Skill 的启动必读。读完这一份即掌握全流程载荷红线与查表阈值。
scope: 只搬"载荷条款"（数值阈值 / 路由规则 / 公式 / 红线 / 强制报告项 / 协议步骤 / 机读字段 / 失败模式检测+处置）；叙述（为什么 / 教材版本 / 历史沿革 / 纯定义）不进本文件，留原文件。
downgrade: 三件套全文 + 深层 SSOT / L9 文件全部降级为"按需下钻"——每节末尾给下钻指针（→文件名[:行]），需操作细节/公式推导/代码/教材冲突时再打开。
audit: 每条载荷带来源锚点（文件:行，行号为该文件在其所属 skill 的 references/ 下的行号），供载荷零丢失审计追溯。
version: v1.0（G5，2026-07-04，step3-productization）
---

# 元分析 / 系统综述 · 启动载荷摘要（LAUNCH DIGEST）

> 这一份是"启动即必读"。深细节按各节末「下钻」指针取原文件。锚点无前缀者=`review-methodology-foundations/references/` 下文件。

## 0. 四铁律（全流程学术诚信基线，一字不删）

1 只能用摘要中明确说的｜2 不能放大或夸大｜3 不能编造细节｜4 不确定时用保守表达。（AI-FAILURE:671-676）

## 1. 12 阶段质量门槛 + 失败红线（LIFECYCLE）

- **串行 + 类型路由**：L1→…→L12 严格串行不可跳序；**7 类综述×12 阶段路由矩阵**决定每类必跑/跳过哪些阶段（范围综述用 PCC；质性用 PICo/SPIDER+CASP/JBI+CERQual+ENTREQ；理论综述跳 L5/L6/L8/L10）——**错判综述类型=跑错整条流程**。（LIFECYCLE:265-273）
- **协议偏离必记 + 禁 HARKing**：任何反馈循环导致的协议偏离**必须显式记录**（原版本/修订内容/时间/原因/是否影响 RoB）；**事后把假设 exploratory→primary 严禁**。（LIFECYCLE:320）实战病根"注册↔终稿对账缺失"正是此条失守。
- **L6 筛选**：双人独立筛选（禁单 SubAgent）+ 列排除全文及理由（AMSTAR2 项7=Critical）；κ 阈值化：≥0.60 仲裁 / 0.40-0.60 重审 / <0.40 重做。（LIFECYCLE:188；L6-screening §5.4）
- **L7 提取**：双人 **κ≥0.7** + 8 类信息全覆盖 + 高推断字段做信度 + 缺失数据联系作者。（LIFECYCLE:200）
- **L8 RoB**：工具必须匹配设计——**不能 RoB2 评 NRSI；单被试用 SCED/RoBiNT；须做 outcome 层非仅研究层**。（LIFECYCLE:210）
- **L9 红线四连**：**I²>75% 仍用 fixed effect 禁 / 基于统计显著性的 vote count 禁（Cochrane Ch.12）/ K≥10 强制出版偏倚检验 / 心理学元分析必报 95% 预测区间**。（LIFECYCLE:221）
- **L9 模型/综合红线**：**禁仅凭 Q 检验显著与否选 FE/RE**（k≥5 推荐 RE、τ² 用 REML、CI 用 HKSJ）；**子组间比较必须用正式统计检验**（禁仅比子组内 P 值，MECIR C67）；meta-regression **k<10 不予考虑**、每协变量≥10 研究；95% PI 公式 `M ± t_{k−1}×√(τ²+SE²)`。（SYNTHESIS:244/254/324/340；L9.5:31-36）
- **L10 GRADE 红线**：**"研究数少"不能当 imprecision 理由（应用 OIS）；升级前必先做 5 项降级评估；NRSI 起始 High 须降两级**。（LIFECYCLE:232）
- **合并前必需变换**：r→Fisher's z（z=atanh(r)）再合并；OR/RR→log 再合并；**研究数 k<5 用 REML/HKSJ 不用 DerSimonian-Laird**；k<4 不报 PI；k<10 不解读漏斗图/不用 Egger。（TERMINOLOGY:539/546/570/602/686/694）

下钻→ SSOT-LIFECYCLE-12-PHASES.md（12 阶段门槛全表 §5 + 失败模式）/ SSOT-METHODOLOGY-TERMINOLOGY.md（75 术语标准定义）

## 2. 四类 LLM 失败模式防御（AI-FAILURE）

**① 引用幻觉（CRITICAL·学术诚信）**：每篇引用经 Semantic Scholar/OpenAlex 验存在性 + 元数据回填比对 + DOI 二次确认；**任何无法验证的引用必须删除**（不许"基本可信"绕过）；找不到就明示"未找到符合条件的文献"，**诚实空缺优于编造，不推测补全**；MCP 元数据一字不改传下游。回退：SUSPECT 1-2 篇→删+补段；3-10→删+补检索；10+→回检索重做。（:165/:209/:218/:228）

**② 效应夸大（MAJOR）**：形容词必从 Cohen 表查得，边界值用组合词（"small-to-medium"）不四舍五入；"very large" **仅 d>1.2 / r>0.7**；**所有效应量必配 95% CI**（仅原文未报时作局限）；**禁用** strong/robust/remarkable/"significant impact"/groundbreaking。

表①·Cohen 1988 效应量解读（强制查表；:288）
| 类型 | 小 | 中 | 大 |
|---|---|---|---|
| d / g | 0.20 | 0.50 | 0.80 |
| r | 0.10 | 0.30 | 0.50 |
| η² | 0.01 | 0.06 | 0.14 |
| OR | 1.5 | 2.5 | 4.3 |
| f² | 0.02 | 0.15 | 0.35 |

**③ 置信幻觉（MAJOR）**：k 挂钩限定语、I² 挂钩披露、GRADE 挂钩表述；每综述含 Limitations（≥4 维：检索/纳入研究/综合方法/综述本身含 AI 辅助声明）。

表②·k→证据限定语（:430）
| k | 限定语 |
|---|---|
| 1 | single study suggests |
| 2-4 | limited evidence |
| 5-9 | emerging evidence |
| 10-19 | moderate evidence |
| 20+ | consistent/robust（需配低异质） |

表③·I²→异质性披露（:444；L9.5:53-59）
| I² | 处置 |
|---|---|
| 0-25 | 简提"无显著异质性" |
| 25-50 | 必报+简讨来源 |
| 50-75 | 必报+详论调节变量+限定结论 |
| >75 | 不允许仅呈现合并效应为主结论，改 subgroup/meta-reg；禁 "evidence shows/confirms" |
| >90 | **完全禁止合并** + 强制 subgroup/meta-reg/SWiM/Popay + Limitations 显式披露 |

表④·GRADE 等级→表述（:468）
| 等级 | 允许表述 |
|---|---|
| High | shows / confirms / demonstrates |
| Moderate | indicates / suggests |
| Low | limited / preliminary suggests |
| Very Low | uncertain whether / insufficient |

**④ 采样偏倚（MAJOR）**：多数据库强制，**低于最低组合不允许进入下一阶段**；灰色文献≥1 来源（SR+MA 强制，失败须 Limitations 声明）；PRISMA-S 16 项披露；引文追踪（forward+backward+权威综述参考文献手检）。作者前 5 占比 <30% 通过 / 30-50% 警告须 Limitations / **>50% FAIL 回检索**；近 2 年占比 成熟领域>10% / 新兴>25%。

表⑤·学科×最低数据库组合（:561）
| 学科 | 最低组合 |
|---|---|
| 心理学 | PsycInfo + PubMed + WoS |
| 心理学(含中文) | + CNKI + 万方 |
| 医学 | PubMed + Cochrane CENTRAL + Embase |
| 教育 | ERIC + PsycInfo + WoS |
| 跨学科 | WoS + Scopus + Google Scholar |

下钻→ SSOT-AI-FAILURE-DEFENSES.md（识别信号表 / 限定语强制库 / 反例库 / 回退路由全文）

## 3. 构念方向协议（AI-FAILURE §8·G4；方向错=该研究效应量符号全错、静默污染合并估计）

- **先判构念同一，再谈方向**（顺序不可颠倒）：名同≠构念同——看操作定义+题项内容+效度证据，输出 `same_construct∈{yes,no,uncertain}`；uncertain→升红旗回原文裁决，仍不可判→不进主池走 unresolvable。**情绪 粒度(granularity)/分化(differentiation)/类内相关(ICC-based) 是同一构念异名（Erbas 2014），必并入同一 synthesis family，勿因命名不同分池稀释 k**。（:889/:900）

表⑥·方向语义三类（构念同一后判；:903-911）
| 类别 | 判据 | 处置 |
|---|---|---|
| 正向同向 | 越高=构念越强且与合并向一致 | 直接用；resolution:confirmed，writeback direction_reversed_applied=N |
| 需变换(逆序) | 原始越低=构念越强（如原始 ICC） | escalc **前**做 **1−ICC**（SD 不变），**非 ×−1**；resolution:reversed 记变换公式 |
| 已反向(勿再反向) | 报告值已是"高=更分化"取向 | **不得再做任何反向**；resolution:confirmed，明记"已反向、L9.1 勿再 1−ICC" |

- **为什么 1−ICC 而非 ×−1**：原始 ICC∈[0,1] 是逆序有界指标，1−ICC 翻向且保 [0,1] 量纲与 SD（SD 在 1−x 线性变换下不变）；×−1 产负值破坏可比性。计算细节见设计 9。
- **"已反向"三重三角验证**（proquest-0028 蓝本，原文未明写反向算法时）：①相关矩阵符号 ②描述统计量级 ③全文构念框架；三者一致→confirmed(direction=high)，任一不一致/不可判→升红旗。
- **unresolvable 机器强制三件套**（RED-FLAG-LIFECYCLE §4）：①双向敏感性（正/反两假设分别入池报主结论是否变）②稿件披露（Methods/Limitations 如实说方向不可判）③**权重>10%→敏感性进正文**（不塞附录）。凡红旗未走完生命周期→**SP4b 门在 SP4 签核前 exit≠0 拦下**（不靠人记得清零）。（:927/:953）

下钻→ SSOT-AI-FAILURE-DEFENSES.md §8 / RED-FLAG-LIFECYCLE.md / SSOT-EFFECT-SIZE-DECISION.md 设计 9

## 4. 四条前沿条款（比多数已发表元分析更严，零丢失·一字核）

**① Egger-MLMA 强制路由**：L9.3 判为依赖结构（效应量路由三层 rma.mv / RVE）→ 发表偏差检验**必须**用 Egger-MLMA（`scripts/egger_mlma.R`，样本量基精度作 moderator），**不用**单水平 Egger/Harbord/Peters/puni_star/PET-PEESE（依赖破坏独立性假设→Type I error 膨胀）；功效低（Egger 仅约 23.6% 条件下 power≥.80）→结论必带"**不显著≠无偏倚**"。（Fernández-Castilla 2021, DOI 10.1080/00220973.2019.1582470；Rodgers & Pustejovsky 2021, DOI 10.1037/met0000300）**完整落地契约（两轨 rma.mv+RVE 代码 / 按 effect_measure 选预测因子陷阱表 / 单尾 α=0.10 / k_studies<10 不作正式结论 / CLI / JSON 字段）只在 `meta-analysis/references/L9.9-publication-bias.md:82-129`——只抓决策树会丢整个落地面，必须下钻取。**

**② trim-and-fill 降级**：Cochrane v6.5 Ch.13 §13.3.5.6 未将其列为推荐；**不应默认使用**；如使用**仅作敏感性分析、非主分析，且明示假设**（异质性低+不对称完全归因非报告偏倚）；高异质不用。（SSOT-SYNTHESIS-METHODS:960-969/1014；L9.9:260-271）

**③ k<5 禁 RVE / 禁三层**：k<5→**阻断**（不产出 RVE/三层结果）→降级"单研究叙述 + sensitivity 单独报告"（A 级替代路径）；5≤k<20→允许 + 必须 clubSandwich CR2 小样本校正（k<10 须 Limitations 披露）；k≥20→标准实施。（meta-analysis/references/L9-psychology-special.md:116-119/144-148；W5_FIX_PLAN F.P1.6）

**④ I²>90% 禁池化**：见表③——>90% **完全禁止合并** + 强制 subgroup/meta-reg/SWiM/Popay + Limitations 披露；>75% 不得以合并效应为主结论；>50% 强制至少 1 个异质性策略。（meta-analysis/references/L9.5-heterogeneity.md:59；Cochrane v6.5 Ch.10）

下钻→ L9-psychology-special.md / L9.9-publication-bias.md / L9.5-heterogeneity.md / SSOT-SYNTHESIS-METHODS.md §10

## 5. 深层高危（缺了做错，操作细节下钻）

- **心理学 8 议题启用阈值**：RVE k≥5(必 CR2) / 三层 k≥20(嵌套明确) / MASEM k≥10 / Hunter-Schmidt(量表信度衰减 `r'=r/√rxx`) / 信度概化(**效应量=信度系数本身**，α/ω 不做 Fisher z、ICC 才需) / p-curve k_sig≥5(test of interest 非 omnibus) / PET-PEESE ≥10(Egger p<0.10；**PET 不显著→报 PET 截距为校正估计、禁回退未校正 RE**) / RoBMA(需 JAGS，缺则**自动降级 puni_star+PET-PEESE，未执行禁写"已通过"**)。（L9-psychology-special；SYNTHESIS §11）
- **CHE working model（G4）**：心理学多为混合依赖→默认 **CHE=三层+RVE(CR2) 融合非二选一**；**rho=0.6 默认**（敏感性 0.4/0.6/0.8）；**研究<40 必用 CR2**（CR0/CR1 SE 偏小、I 类错误膨胀）；`vcalc`→`rma.mv(~1|study/es)`→`conf_int(vcov="CR2")`。（SSOT-PSYCHOLOGY-SUPPLEMENTS:318-354）
- **单组前后测设计 9（G4）**：SMCR 同池 / SMCC 不同池；ri 四级顺位插补；1−ICC 逆序；分开合成优先于同池。下钻→ SSOT-EFFECT-SIZE-DECISION.md 设计 9。
- **综合方法路由**：N<2→仅结构化报告（不得包装为 meta-analysis）；效应+方差全可提取→候选 MA；仅方向→vote counting(按效应方向、**非**显著性；基于显著性计票 Cochrane 明令禁止)；无法做 MA→**必同时报 PRISMA 2020 + SWiM 9 项**（禁只说"做了叙述综合"）。（SYNTHESIS §1/§5）

下钻→ SSOT-PSYCHOLOGY-SUPPLEMENTS.md / SSOT-SYNTHESIS-METHODS.md / L9-psychology-special.md
