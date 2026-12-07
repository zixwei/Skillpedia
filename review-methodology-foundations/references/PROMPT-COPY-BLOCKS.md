---
role: 派发 prompt 复制块库（PROMPT COPY-BLOCKS）—— 监督模式「必读投放」的构造性保证载体（G5 §2.2 主方案）。
usage: 主 Agent 派发某阶段 SubAgent 时，把「§A 全阶段共享底座块」+ 该阶段专属块**整段复制进 SubAgent 的 prompt 文本**——关键载荷由此出现在 prompt 里（填空题），不依赖 SubAgent 自行去开深文件（选择题=实战被跳 39% 的病根）。
consumed_by: meta-analysis / systematic-review SKILL.md §6/§8（各阶段行给"最高危载荷一句 + 本库 §X + 绝对 Read-path"）。
scope: 本库只承载"每阶段必读复制块"；全文操作细节（模板/代码/完整契约）在各下钻路径原文件；启动整体载荷摘要见 LAUNCH-DIGEST.md。
version: v1.0（G5，2026-07-04，step3-productization）
---

# 派发 prompt 复制块库（PROMPT COPY-BLOCKS）—— 必读投放的构造性保证

> **权威级别：Referential**（操作载体；载荷真源=各下钻原文件 + LAUNCH-DIGEST）。路径纪律见 §0。

---

## §0 机制与使用说明（给整合它的主 Agent）

**病根（实战实测）**：一个 reference 文件被不被读，100% 取决于主 Agent 派发 SubAgent 的 prompt 是否点名它——没被点名的文件，没有任何 SubAgent 自发去读。所以关键载荷不能靠 agent 自觉（**选择题**），要靠**内容直接进 prompt**（**填空题**=构造性保证）。

**每块用法**：主 Agent 派发某阶段 SubAgent 时，把「§A 全阶段共享底座块」+ 该阶段专属块**整段复制进 SubAgent 的 prompt 文本**。这样关键载荷**出现在 prompt 里**，SubAgent 读不读那个深文件不再决定成败；深潜下钻路径用于取全文操作细节（模板/代码/完整契约）。

**路径纪律（G4 教训）**：所有下钻路径写**根锚定路径**——以 `<skill>` 占位符表示该 skill 的安装根目录（如 `<meta-analysis>` = meta-analysis skill 根、`<review-methodology-foundations>` = 该 skill 根），使用时解析为你环境中该 skill 的实际根目录；严禁写裸相对 `skills/`（在存在独立部署副本的环境下会指向不确定 / 错误的位置）。此约定与 §13.4「命令中 `<skill>` = 该 skill 根目录」同构。

**关键路径陷阱（一次命中）**：**L10 GRADE 的 `L10-grade.md` 住在 `systematic-review/references/`，`meta-analysis/references/` 下不存在该文件**（已实测 `ls` 确认）。MA 的 L10 GRADE-Agent 也必须 Read SR 侧路径。

**决策档案纪律（§2.4 禁令）**：复制块与决策档案模板**不含任何自证式「[ ] 已读 <文件>」勾选栏**（实测已发生虚假勾选）。阅读保障走本复制块（构造性），不靠 agent 自勾。

---

## §A 全阶段共享底座块 —— 每次派发任何 SubAgent 都整段前置进 prompt

**方法学诚信底座（本块已含关键条款，勿另行去读三件套全文）**：
- 四铁律（全流程红线）：① 只用摘要/原文明说的；② 不放大不夸大；③ 不编造细节；④ 不确定时用保守表达。
- 引用幻觉防御（CRITICAL）：每条引用经 Semantic Scholar/OpenAlex 验证存在性 + 元数据回填比对；**任何无法验证的引用必须删除**；**诚实空缺优于编造，不推测补全**。
- Cohen 1988 效应量实体表（查表即用，禁指针化）：d/g 小 0.20 中 0.50 大 0.80；r 0.10/0.30/0.50；η² 0.01/0.06/0.14；OR 1.5/2.5/4.3；f² 0.02/0.15/0.35；"very large" 仅 d>1.2 或 r>0.7；边界值用组合词（small-to-medium）不四舍五入；形容词必须从表查得。
- k→限定语阈值：k=1 single suggests；2-4 limited；5-9 emerging；10-19 moderate；20+ consistent/robust（需配低异质）。
- **构念方向协议（G4，方向错=该研究效应量符号全错、静默污染合并估计）**：① **先判构念同一再判方向**（名同≠构念同，看操作定义+效度）；情绪 粒度/分化/ICC 是**同构念异名**，必并入同一 synthesis family，勿因命名分池稀释 k。② 方向三类：正向同向→confirmed；逆序指标（原始 ICC 越低=越好）→escalc 前对 M 做 **`1−ICC`（SD 不变），非 ×−1**，记 reversed；已反向（报告值已"高=更好"）→**不得再反向**。③ 判不了→`resolution:unresolvable`→机器强制三件套：双向敏感性 + 稿件披露 + **权重>10% 的敏感性必进正文**；红旗未走完生命周期 SP4b 门 exit≠0 拦。
- 下钻（仅取全文/公式推导）：Read `<review-methodology-foundations>/references/SSOT-AI-FAILURE-DEFENSES.md`（四铁律 §5.1 :671；引用防御 §1 :165/:218；Cohen 表 §2 :288；k 限定语 §3 :430；构念方向 §8 :889/:903/:927）。

---

## §B MA 阶段复制块

### 派发 Effect-Size-Extractor（L9.1 效应量提取，第一可执行步骤）复制块 —— 整段进 SubAgent prompt
**必读+载荷（本块已含关键条款，深潜下钻用路径）**：
- 关键载荷：5 决策树（D1 二分/D2 连续/D3 有序/D4 计数/D5 生存）→ 逐一配 SE 反算公式（7 式）+ 8 unit-of-analysis + 零事件处理；连续变量默认 Hedges' g（小样本无偏，非可选）。
- 关键载荷：**单组前后测（设计9，G4）**：SMCR 同池 / SMCC 不同池；配对 r（ri）四级顺位插补；逆序指标 1−ICC；同池优先序（分开合成>同池）；计算式见 SSOT 设计9。
- 关键载荷：数据提取阶段**强制记录每研究每量表信度（α/ω）**（Hunter-Schmidt 校正前置字段），缺失不得静默。
- 全文下钻：Read `<meta-analysis>/references/L9.1-effect-size-extraction.md`（5 决策树+7 SE 反算+双人提取）+ `<review-methodology-foundations>/references/SSOT-EFFECT-SIZE-DECISION.md`（**设计9 单组前后测 §4.10**）。
- 决策档案：读本轮规划文档 + `decisions/01_type_decision.md`/`02_pico`/`07`/`08`（缺则阻断）；联合路径另读 `decisions/09_synthesis_decision.md`（≠"推荐切 MA"则阻断）。

### 派发 Correction-Agent（L9.2 效应量校正）复制块 —— 整段进 SubAgent prompt
**必读+载荷**：
- 关键载荷：Hedges' g 校正默认（N<60 关键）；心理学量表另做 Hunter-Schmidt artifact correction —— X 衰减 `r'=r/√(rxx)`、Y 衰减 `r'=r/√(ryy)` + range restriction(Case II/IV/V) + dichotomization。
- 关键载荷：**过度校正放大噪音**；attenuation 后 CI 更宽，不单独判显著；α<0.5 或 >0.99 极端信度→排除+sensitivity；无信度→不校正+披露+Bare-bones（Correction-Agent 决策表）。
- 全文下钻：Read `<meta-analysis>/references/L9.1-effect-size-extraction.md` §3 + `<meta-analysis>/references/L9-psychology-special.md`（H-S 议题4 + Correction-Agent 决策表 :221-239）。
- 决策档案：读本轮规划文档 + `decisions/01`/`08` + 同阶段 `decisions/09.x_audit` 卡。

### 派发 Dependency-Agent（L9.3 依赖性处理，k 阈值决策）复制块 —— 整段进 SubAgent prompt
**必读+载荷**：
- 关键载荷（前沿③，硬阻断）：**k<5 → 不允许 RVE / 不允许三层**，强行则阻断，降级"单研究叙述 + sensitivity 单独报告"（A 级替代）。
- 关键载荷：**RVE k≥5**（必 clubSandwich CR2 小样本校正；5≤k<10 须 Limitations 披露；k≥20 标准）；**三层 k≥20**（5≤k<20 允许但谨慎+FE sensitivity）；MASEM k≥10。
- 关键载荷：CHE working model（G4）默认 rho=0.6，CR2 必用（研究<40 否则 I 类错误膨胀）；ICC<0.05 三层退化两层改 RE。
- 全文下钻：Read `<meta-analysis>/references/L9-psychology-special.md`（k 阈值表 :116-119/:144-148；RVE/三层陷阱 :121/:150）+ SSOT-PSYCHOLOGY-SUPPLEMENTS §2.1.1（CHE 落地四步 :326-354）。
- 决策档案：读本轮规划文档 + `decisions/01`/`08` + 同阶段 `decisions/09.x_audit` 卡。

### 派发 Model-Selection-Agent（L9.4 固定/随机效应模型选择）复制块 —— 整段进 SubAgent prompt
**必读+载荷**：
- 关键载荷：**默认 RE**（FE 仅在干预真无效假设下）；**绝不能仅凭 Q 检验显著与否选 FE/RE**。
- 关键载荷：τ² 估计器 REML 默认（DL 非最优）；**HKSJ CI**（τ²>0 且 k>2 时优于 Wald）；k=2-4 → FE+RE 双 sensitivity（不机械套阈值）。
- 关键载荷：k≥5 → RE 推荐 + **必报 95% PI**；合并前必需变换：r→Fisher's z (atanh) 再合并、OR/RR→log 再合并。
- 全文下钻：Read `<meta-analysis>/references/L9.4-fixed-random-models.md`（FE/RE 决策树 + τ² 估计器 + HKSJ + k=2-4 决策表 + 默认 RE 诚实披露 C4 三段）。
- 决策档案：读本轮规划文档 + `decisions/01`/`08` + 同阶段 `decisions/09.4_audit`（或 09.4 决策档）。

### 派发 Heterogeneity-Agent（L9.5 异质性检验）复制块 —— 整段进 SubAgent prompt
**必读+载荷**：
- 关键载荷：4 指标全报 —— Q（χ²，k-1，**P=0.10 阈值**）+ I²((Q-df)/Q) + τ² + **95% PI `M±t_{k-1}×√(τ²+SE(M)²)`（k≥5 必报，心理学必报）**。
- 关键载荷（前沿④，硬红线）：**I²>75% 不允许仅呈现合并效应作为主结论**（改 subgroup/meta-reg）；**I²>90% 完全禁止合并** + 强制 subgroup/meta-regression/SWiM/Popay + Limitations 显式披露"因异质性极端未呈现合并效应"。I²>75% 禁用 "evidence shows/confirms" 强词。
- 关键载荷：I²>50% 强制至少 1 个异质性策略；leave-one-out 触发 = 单研究权重>30% 或合并 ES 跨零 → L9.8 必报。
- 全文下钻：Read `<meta-analysis>/references/L9.5-heterogeneity.md`（I² 披露阶梯 :53-59；PI 公式 :89；leave-one-out :128）。
- 决策档案：读本轮规划文档 + `decisions/01`/`08` + 同阶段 `decisions/09.5_audit`（或 09.5 决策档）。

### 派发 Subgroup-Agent（L9.6）+ Metaregression-Agent（L9.7）复制块 —— 整段进 SubAgent prompt（可并行）
**必读+载荷**：
- 关键载荷：**k≥10 才做**（每分类特征需 ≥10 项观察）；**预设 vs 事后必须显式区分**（JARS Table 9；事后标 exploratory，禁 HARKing）。
- 关键载荷：**必须用正式统计检验比较子组间（MECIR C67），不允许仅比较子组内 P 值**；推荐 random-effects-based 子组差异检验；呈现子组内+全局双视角；ICEMAN 6 维度解读。
- 关键载荷：meta-regression 比率类（OR/RR）**必须 log-transformed**；J 子组用 J-1 dummy；MECIR C68 预指定 Mandatory。
- 全文下钻：Read `<meta-analysis>/references/L9.6-subgroup-metaregression.md`（k≥10 + ICEMAN + 预设vs事后）。
- 决策档案：读本轮规划文档 + `decisions/01`/`08` + 同阶段 `decisions/09.x_audit` 卡。

### 派发 Sensitivity-Agent（L9.8 敏感性分析，串行于 L9.5 之后）复制块 —— 整段进 SubAgent prompt
**必读+载荷**：
- 关键载荷：Leave-one-out + FE vs RE vs HKSJ + 不同 τ² 估计器 + 不同 effect measure + 排除高 RoB 复算；**Sensitivity≠Subgroup**。
- 关键载荷：**串行于 L9.5 之后**（依赖 L9.5 已定模型基线，不与 L9.5 并行）；可与 L9.9 并行；触发同 L9.5（权重>30% 或跨零）。
- 关键载荷：构念方向 unresolvable 场景的双向敏感性、权重>10% 敏感性进正文（见 §A 构念方向协议）在本阶段落地。
- 全文下钻：Read `<meta-analysis>/references/L9.5-heterogeneity.md`（leave-one-out :128-139）+ `<review-methodology-foundations>/references/SSOT-SYNTHESIS-METHODS.md`（sensitivity 节点清单 :361-374）。
- 决策档案：读本轮规划文档 + `decisions/01`/`08` + 同阶段 `decisions/09.x_audit` 卡。

### 派发 PublicationBias-Agent（L9.9 出版偏倚）复制块 —— 整段进 SubAgent prompt
**必读+载荷**：
- 关键载荷（前沿①，强制路由）：**依赖效应量（L9.3 判定三层 rma.mv / RVE）→ 发表偏差必须用 Egger-MLMA（`scripts/egger_mlma.R`，样本量基精度作 moderator），禁单水平 Egger/Harbord/Peters/puni_star/PET-PEESE**（独立性破坏，Type I error 膨胀）；**完整两轨+预测因子陷阱+CLI+JSON 契约在 L9.9:82-129，必须逐字读取**（决策树只给用/不用，落地契约在此）。
- 关键载荷：预测因子按 effect_measure 选、**绝不用原始 sei**：r/ZCOR→`1/n_total`；SMD/d/g→`sqrt((n1+n2)/(n1*n2))`；OR/RR/HR→`1/n_total`；MD/RD→sei。单尾 **α=0.10**；k_studies<10 不作正式结论（5≤k<10 标 exploratory）；结论必带"**不显著≠无发表偏差**"。
- 关键载荷（前沿②）：**trim-and-fill 已被 Cochrane v6.5 降级**，不默认用；如用**仅作敏感性分析、明示假设**，非主分析。独立结构：funnel(contour-enhanced 默认) + Egger（**禁 OR/SMD**）；**k<10 所有不对称检验不可信，不跑**；心理学补充≥1（p-curve k_sig≥5 / PET-PEESE k≥10 / RoBMA）；RoBMA 缺 JAGS→降级 puni_star+PET-PEESE，**未执行禁写"已通过/已跑"**。
- 全文下钻：Read `<meta-analysis>/references/L9.9-publication-bias.md`（**Egger-MLMA 全协议 :82-129**；PET-PEESE 条件序列 :168-198；RoBMA 降级 :202-239；trim-fill :260-271）。
- 决策档案：读本轮规划文档 + `decisions/01`/`08` + 依赖 `09.4`/`09.5` 结论。

### 派发 GRADE-Agent（L10 GRADE 证据等级）复制块 —— 整段进 SubAgent prompt
**必读+载荷**：
- 关键路径陷阱：**`L10-grade.md` 住在 `systematic-review/references/`，`meta-analysis/references/` 下不存在**（实测确认）；MA 的 L10 也读 SR 侧路径。
- 关键载荷（红线）：**"研究数少"不能当 imprecision 理由**（Ch.14 §14.1.6.10 禁），须用 **OIS（最优信息量）计算式**判定不精确；升级前必先完成 5 项降级评估；**NRSI 起始 High 后降两级**。
- 关键载荷：GRADE 评 body of evidence，**不评单研究**；SoF 表关键结局 ≤7 个；GRADE→表述：High shows/confirms；Moderate indicates/suggests；Low limited/preliminary；Very Low uncertain。
- 全文下钻：Read `<systematic-review>/references/L10-grade.md`（**住 SR，非 MA**）+ `<review-methodology-foundations>/references/SSOT-GRADE-FRAMEWORK.md`（**OIS 计算式**）。
- 决策档案：读本轮规划文档 + `decisions/01` + 各 `09.x_audit`（结局层证据链）。

### 派发 Write-Agent（L11 报告，APA MARS + PRISMA 2020 + 分章交叉互评）复制块 —— 整段进 SubAgent prompt
**必读+载荷**：
- 关键载荷：明示遵循的报告标准（APA MARS Table 9 13 章节 + PRISMA 2020 27 条）；**APA MARS/JARS-Quant 12 处差异**（心理学场景由 01_type 心理学判定触发）：假设三分、心理测量学特征、构念效度、测量误差伪迹、moderator vs subgroup、效应量+CI 强制、Hedges 校正、Bayesian 先验、代码路径、不利效应独立小节等。
- 关键载荷（强制报告项）：每效应量必配 **95% CI**；加权 ES 必配 **预测区间**；**Method 首句强制产出预注册声明 A/B**（未注册也需显式声明，禁沉默）；**Adverse and Harmful Effects 独立小节**（即使无也 "none reported"）；APA 统计符号斜体（M,SD,t,F,r,p,d,g 斜体；α,β,η²,ω² 正体）。
- 关键载荷（追认2）：长稿（≥12k 词）可用分章 writer（Intro/Methods/Results/Discussion）变体，但**必须补对撞机制：章间交叉互评 + 集成一致性核对**（替代 2-2-1 双稿对撞）；PRISMA 24-27（注册/支持/利益冲突/数据可获取性）不遗漏。
- 全文下钻：Read `<meta-analysis>/references/L11-mars-reporting.md`（MARS 13 章节 + JARS-Quant 12 差异）。
- 决策档案：读本轮规划文档 + `decisions/01`（心理学/期刊判定）+ 全部 `09.x_audit`（结论↔数据勾稽）。

---

## §C SR 阶段复制块

### 派发 screening-agent ×2（双盲）+ arbitration-agent（L6 筛选）复制块 —— 整段进 SubAgent prompt
**必读+载荷**：
- 关键载荷（硬点）：**全文筛=双人独立双盲**（单 SubAgent 筛选违反"两位独立审稿人" P-012 = AMSTAR 2 项7 Critical）；必列排除全文及理由。
- 关键载荷（κ 阈值）：Cohen's κ 由**脚本算**（不靠 LLM 读）；**κ≥0.60 → 第三方仲裁**；**0.40-0.60 → 重审**；**<0.40 → 重做**；低基率事件用 PABAK。
- 关键载荷（追认4）：validated automated prescreen 为标准流程 —— 种子全保全 + 双重假阴抽验 + 披露模板嵌 Methods；**不替代全文双人硬点**。
- 全文下钻：Read `<systematic-review>/references/L6-screening-dual-blind.md`（κ 阈值 §5.4 + 双盲编排 + 自动预筛新节）。
- 决策档案：读本轮规划文档 + `decisions/01_type`/`02_pico`/`03_protocol`（纳排标准协议固化，筛选时新增标准=误用）。

### 派发 extraction-agent ×2（双人）+ extraction-arbitration-agent（L7 提取）复制块 —— 整段进 SubAgent prompt
**必读+载荷**：
- 关键载荷（硬点+阈值）：**双人独立编码**（单 SubAgent 提取 = P-015 违规）；nominal 字段 **Cohen's κ≥0.7**、continuous 字段 **ICC**；提取冲突走仲裁。
- 关键载荷（8 类信息全覆盖 + 心理学字段强制）：ES+variance+n+**reliability(α/ω)**+construct validity+design+moderators；`preregistered_y/n`、`study_type: original/replication`、`data_code_availability` 字段；高推断字段做信度；缺失统计联系作者，不静默。
- 全文下钻：Read `<systematic-review>/references/L7-extraction-dual.md`（双人 κ/ICC + 8 类信息 + 心理测量字段）。
- 决策档案：读本轮规划文档 + `decisions/01`/`02`/`03`。

### 派发 rob-assessment-agent（L8 偏倚风险）复制块 —— 整段进 SubAgent prompt
**必读+载荷**：
- 关键载荷（工具×设计必配，错配=错）：**RCT→RoB 2**（心理治疗+Metapsy 24SQ）；**NRSI/quasi→ROBINS-I**（不能 RoB 2 评 NRSI）；**单被试 SCED→SCED/RoBiNT（15 项，非 SCRIBE）**；**单组前后测→ROBINS-I UBA（before-after，非 Reeves）**；量表→COSMIN RoB 2.0；横断→JBI/AXIS；质性→CASP/JBI；fMRI→COBIDAS。
- 关键载荷：ROBINS-I 做**整体判断**不当质量量表逐项打分；**必须做研究层×outcome 层两级**（只做研究层=错）；双人独立评估。
- 全文下钻：Read `<systematic-review>/references/L8-rob-assessment.md` + `<review-methodology-foundations>/references/SSOT-ROB-TOOL-MAPPING.md`（9 类设计×工具决策表）。
- 决策档案：读本轮规划文档 + `decisions/01`（综述/设计类型）+ `03_protocol`（RoB 计划）。

### 派发 synthesis-agent（L9 综合，SWiM/Popay 路径）复制块 —— 整段进 SubAgent prompt
**必读+载荷**：
- 关键载荷（红线）：**基于统计显著性的 vote counting = Cochrane 明令禁止（unacceptable）**；计票只能按**效应方向**（sign test 二项检验），禁 "3 of 10 studies"/"most studies" 非正式计票（违反 SWiM Item 3）。
- 关键载荷：无法做元分析时**必须同时报 PRISMA 2020 + SWiM 9 项**；结构化报告**不按 study ID 字母序**，按 RoB/规模/GRADE 分组；效应标准化；禁"我们做了叙述综合"笼统表述（须显式声明用了哪种方法）。
- 关键载荷（何时切 MA）：效应估计+方差全可提取→候选元分析；<2 研究→structured reporting + 扩大 PICO；I²>75%+方向相反不足以单独作为放弃 MA 的理由。
- 全文下钻：Read `<systematic-review>/references/L9-synthesis-swim.md`（SWiM 9 项 + Popay + vote count 禁令）。
- 决策档案：读本轮规划文档 + `decisions/01`/`02` + `09_synthesis_decision.md`（切 MA vs 留 SR 结论）。

### 派发 grade-assessment-agent（SR L10 GRADE）复制块 —— 整段进 SubAgent prompt
**必读+载荷**：
- 关键路径陷阱：`L10-grade.md` 住 `systematic-review/references/`（本 skill 内），一次命中。
- 关键载荷：**"研究数少"不能当 imprecision**（应用 **OIS 计算式**）；升级前必先 5 降级；NRSI 起始 High 降两级；GRADE 评 body of evidence 不评单研究；SoF 关键结局 ≤7；GRADE→表述 High shows/Moderate suggests/Low preliminary/Very Low uncertain。
- 全文下钻：Read `<systematic-review>/references/L10-grade.md` + `<review-methodology-foundations>/references/SSOT-GRADE-FRAMEWORK.md`（OIS 计算式）。
- 决策档案：读本轮规划文档 + `decisions/01` + 结局层证据链。

### 派发 writing-agent + reporting-agent + prisma-flow-agent + writing-process-archive-agent（SR L11 报告）复制块 —— 整段进 SubAgent prompt
**必读+载荷**：
- 关键载荷：明示报告标准（PRISMA 2020 27 项）；**PRISMA 24-27 不遗漏**（注册/支持/利益冲突/数据可获取性）；PRISMA 流程图 4 阶段完整 + Cohen's κ 报告 + 排除全文表。
- 关键载荷：每综述含 Limitations ≥4 维（检索/纳入研究/综合方法/综述本身含 AI 辅助声明）；置信表述按证据强度限定（k 与 GRADE 匹配，见 §A k→限定语）；字数纪律见 SSOT-WORDCOUNT-RULES（默认 12k 字/下限 8k），不硬凑。
- 全文下钻：Read `<systematic-review>/references/L11-prisma-reporting.md`（PRISMA 27 项 + 学习模式 5 简化点披露）。
- 决策档案：读本轮规划文档 + `decisions/01` + `03_protocol`（协议↔终稿对账，偏离必记）。

---

## §D 决策档案必读块速查（§3.3，主 Agent 按阶段选）

| 阶段 | 角色 | 决策档案（读本轮规划文档 + 下列） |
|---|---|---|
| MA L9.1 | Effect-Size-Extractor | 01/02/07/08（+ 联合 09_synthesis 切换结论） |
| MA L9.2-L9.8 | Correction/Dependency/Model/Heterogeneity/Subgroup/Metareg/Sensitivity | 01/08 + 同阶段 09.x_audit 卡 |
| MA L9.9 | PublicationBias-Agent | 01/08 + 09.4/09.5 结论 |
| MA L10 | GRADE-Agent | 01 + 各 09.x_audit |
| MA L11 | Write-Agent | 01 + 全部 09.x_audit |
| SR L6 | screening ×2 + arbitration | 01/02/03 |
| SR L7 | extraction ×2 + arbitration | 01/02/03 |
| SR L8 | rob-assessment-agent | 01 + 03 |
| SR L9 | synthesis-agent | 01/02 + 09_synthesis |
| SR L10 | grade-assessment-agent | 01 + 结局层证据链 |
| SR L11 | writing/reporting/prisma-flow/archive | 01 + 03 |

> **决策档案纪律**：`09.x_audit` 审核卡在场即视为该阶段决策档到位（追认3）；追认1 = 规划文档=上下文容器（规划文档必须内嵌决策档指针，复制块作构造性底线）。**禁自证式「[ ] 已读」勾选**（§2.4）。
