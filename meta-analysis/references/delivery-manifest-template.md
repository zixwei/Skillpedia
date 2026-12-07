---
ref_id: DELIVERY-MANIFEST-TEMPLATE
phase: L12 交付打包（交付清单 manifest 生成模板）
upstream_section: meta-analysis/SKILL.md §12.4 L12 交付打包步骤（SR 侧入口=systematic-review/SKILL.md §12 打包指针）
downstream_returns: <run>/03_交付/00_交付清单_manifest.md（交付包索引 + 待用户处理项汇总，投稿操作者的单一入口）
loaded_when: L12 交付打包时（MA 与纯 SR 路径皆消费；本模板住 meta-analysis 被 systematic-review 引用——跨 skill 归属陷阱，路径以 SSOT-INDEX resolver 为准）
upstream_dependencies:
  - manuscript-typeset 输出（投稿四件 docx/PDF man/PDF jou/干净 md + 三附件 BUILD_NOTES/PLACEHOLDERS/STRIP_REPORT）
  - meta-analysis/scripts/plots/（forest/funnel/prisma_flow/rob_traffic 固定渲染器；契约=prisma-flow-contract.md + rob-figure-contract.md）
  - review-methodology-foundations/references/SIGNING-AUTHOR-AUDIT-PACKAGE.md（00_审核入口.md 的分离互链对象）
  - review-methodology-foundations/references/THREE-STRUCTURE-MAP.md（三结构对照——动本模板节结构前必读）
focus: 五节结构模板（交付物一句话表 / 图表清单+名值绑定抽查 / 待用户处理项三分类【占位·知悉·核对】/ 数据与代码可获得性 / 质量印章+载荷性结论保守表述）
---

# DELIVERY-MANIFEST-TEMPLATE — L12 交付清单（manifest）模板

## 我是哪一步 / 我治什么病

`00_交付清单_manifest.md` 是交付包的索引 + 待用户处理项汇总，落 `<run>/03_交付/`，受众=**投稿操作**。实战那份结构很好的交付清单是**临场发明**（产品面 grep `manifest|交付清单|打包` 0 命中），其"待用户处理项三分类（占位/知悉/核对）"是署名人的 to-do 界面、本产品最值得固化的交互发明之一——不模板化则下次运行归零。本模板把它逐节固化。

- **谁产出/何时**：MA 路径 = `meta-analysis/SKILL.md` §12.4（L12 交付打包步骤）按本模板生成；**纯 SR 路径（无 MA）同样消费本模板**（入口=`systematic-review/SKILL.md` §12 打包指针）。
- **结构地位**：manifest 五节是三套人面结构之一（gate 六段 / 审核站五栏 / manifest 五节，职责正交、服务不同时点与受众）。**动本模板节结构之前必读** `review-methodology-foundations/references/THREE-STRUCTURE-MAP.md`——三结构禁止被"统一 schema"或去重。

## 生成纪律（六条，先读再填）

1. **五节结构不增不减**（§1 交付物清单 / §2 图表清单 / §3 待用户处理项 / §4 数据与代码可获得性声明 / §5 质量印章）。节标题照模板本体；新增内容进对应节内子块，不开第六节。
2. **三分类 = 逐条标签轴**：§3 每条待办前置 `【占位】`/`【知悉】`/`【核对】` 标签——**占位**=必须由用户填的空；**知悉**=用户知道即可、不阻断投稿；**核对**=须用户人工确认的疑点。节结构仍按 3a/3b/3c 分组（3a 以占位为主、3b 以核对+知悉为主、3c=可选升级），但类别归属以逐条标签为准，不靠节推断。
3. **§3a ↔ PLACEHOLDERS.md 对照勾稽**：manuscript-typeset 产出的 `PLACEHOLDERS.md` 的**全部条目**必须在 §3a 各有一条对应待办行，生成时逐条对照，不许漏（PLACEHOLDERS 有 N 条 → §3a 至少 N 条【占位】行）。
4. **§5 印章从签核事实生成（公理5）**：每个印章短语必须能指到一个落盘事实源（preflight 退出码与签核 frontmatter / 引用核验报告计数 / AMSTAR 自评产物 / GRADE SoF 产物）；措辞强度**单调不超过**事实；**未执行=未验证，不写已通过**；有 override 也如实写。
5. **§2 labels 纪律（第三类检查）**：凡带 study 标签的图，labels 必须从特征表/ID 对照卡**机械生成并落盘**（**禁手造**）；"显示名↔study_id↔数值三方一致"抽查记录必填——这是版式 QC 与数值核对之外的第三类检查。详见 `meta-analysis/SKILL.md` §13.2。
6. **分离互链**：本清单与 `00_审核入口.md`（G2 署名人审核包入口）是**两个 `00_` 文件、分离互链**——manifest=投稿物索引（受众=投稿操作），审核入口=署名人终审动线（受众=署名人）。各给对方一行链接，**勿合并**（边界与回链义务见 `review-methodology-foundations/references/SIGNING-AUTHOR-AUDIT-PACKAGE.md` §1/§8）。

---

## 模板本体（按节照填；占位符一律 `<...>`）

### §0 头部固定字段

**填什么/从哪来**：项目=终稿标题；目标期刊定位=一句话定位（如"国际 SSCI（英文，APA 7）"），不必是具体刊名；生成日期/版本=本次打包；预注册行=注册平台+prospective/retrospective+DOI+注册时点相对检索筛选的先后（如实，不许美化时序）。定位语与命名/复制纪律两行照抄。互链行指向同目录审核入口。

```markdown
# 00 交付清单 / Delivery Manifest

**项目**：<终稿标题>
**目标期刊定位**：<一句话定位>｜**生成日期**：<YYYY-MM-DD>｜**版本**：v<N>.<M>
**预注册**：<注册平台（如 OSF Registries / PROSPERO）>，<prospective|retrospective>，**DOI <预注册 DOI>**（<注册日期>，<检索与筛选之前|之后——如实>）

> 本清单是交付包索引 + 待用户处理项汇总。`03_交付/` 为四区结构中的交付区；所有交付物按命名规范 `[name]_v[N].[M].[ext]`。`02_工作产出/` 原件全部保留（本轮为复制非移动）。
> 署名人终审请走 [`00_审核入口.md`](00_审核入口.md)（与本清单分离互链：本清单=投稿物索引，审核入口=署名人终审动线；两文件勿合并）。
```

### §1 交付物清单（每件一句话说明）

**填什么/从哪来**：每件交付物一行——名称（按 `[name]_v[N].[M].[ext]`）+ 一句话说明 + 源文件（`02_工作产出/` 内原件）。**manuscript-typeset 默认投稿四件 + 三附件的登记行不可省**（L12 默认交付，不待用户追加；由 `typeset.py --request <typeset_request.yaml> --outdir <dir>` 一次产出；缺 xelatex 时按契约降级为 docx+md 两件，此时如实登记实产件数并注明 BUILD_NOTES 已声明降级）。

```markdown
## 1. 交付物清单（每件一句话说明）

| # | 交付物 | 一句话说明 | 源（02_工作产出/） |
|---|---|---|---|
| 1 | **Manuscript_<主题>_v<N>.<M>.md** | 终稿全文（IMRaD，约 <字数> 词），claims 受 SP6 claims-vs-data 表硬约束 | L11_final.md |
| 2 | **Manuscript_<主题>_v<N>.<M>.docx** | 投稿 docx（typeset 四件之一：pandoc + APA7 reference-docx，行号/双倍行距） | typeset 输出 |
| 3 | **Manuscript_<主题>_v<N>.<M>_man.pdf** | 投稿 PDF（typeset 四件之一：apa7 manuscript 模式） | typeset 输出 |
| 4 | **Manuscript_<主题>_v<N>.<M>_jou.pdf** | 排版预览 PDF（typeset 四件之一：apa7 journal 双栏模式） | typeset 输出 |
| 5 | **Manuscript_<主题>_v<N>.<M>_clean.md** | 干净 md（typeset 四件之一：内部痕迹已剥离） | typeset 输出 |
| 6 | **BUILD_NOTES.md / PLACEHOLDERS.md / STRIP_REPORT.md** | typeset 三附件：忠实性声明+每件质量状态 / 占位符清单（§3a 勾稽源）/ 剥离报告 | typeset 输出 |
| 7 | **Table1_study_characteristics_v<N>.<M>.md** | 纳入 <k_total> 项研究特征表（人群/N/干预/对照/设计/结局/RoB 等列） | L11_Table1_characteristics.md |
| 8 | **Table2_SoF_GRADE_v<N>.<M>.md** | Summary-of-Findings + GRADE 证据确定性表（<结局清单>） | L10_SoF_table.md |
| 9 | **References_verified_v<N>.<M>.md** | SP7 多源核验后的参考文献表（含 DOI），内附"待用户开放项"note | L11_references_verified.md |
| 10 | **AMSTAR2_self_assessment_v<N>.<M>.md** | AMSTAR 2 自评（16 项+7 关键域+4 级置信度）＜可选：+ ROBIS＞ | L12_amstar2_self_assessment.md |
| 11 | **Supplement_excluded_studies_with_reasons_v<N>.<M>.md** | PRISMA 16a/16b + AMSTAR Item 7：全文排除逐条理由 + 流程数对齐 PRISMA 图 | 汇总 L6_ftscreen_* / L6_final_eligibility |
| 12 | **Supplement_supervised_workflow_and_AI_disclosure_v<N>.<M>.md** | 监督模式 + AI 披露档：七门各审什么 + 签核记录 + AI/人分工 | 汇总 decisions/ 各 signoff |
| 13 | **figures/**（各图 PNG + PDF 各一） | 见 §2 | scripts/plots/ 渲染输出 |

> 注：`03_交付/` 内另有 <过程性"用户用"文档，如操作手册/待补清单>（中文过程文档，非投稿交付物），保留以备审计。
```

### §2 图表清单（figures/）

**填什么/从哪来**：图行=渲染器产物（`meta-analysis/scripts/plots/` 四固定命令：forest/funnel/prisma_flow/rob_traffic；QC exit≠0 不落盘；缺渲染器=阻断交付图并报告，**绝不回退现场写渲染代码**）。"本轮是否重出"列如实记录本次打包是否重渲及原因。表后四条记录：**名值绑定抽查（必填）**、图-文一致性、重出记录、备份/回滚。

```markdown
## 2. 图表清单（figures/）

| 图 | 内容 | 本轮是否重出 |
|---|---|---|
| **Fig1_PRISMA_flow** | PRISMA 2020 流程图（<总检索数> 筛 → <k_total> 纳入；含各排除支计数） | <否（未改）|是（原因）> |
| **Fig2_forest_<outcome_A>** | <结局A> 森林图（k=<k>，g=<0.xx> [<lo>,<hi>]，I²=<xx>%＜可选：,PI[<lo>,<hi>]＞） | <是|否> |
| **Fig<N>_funnel_<outcome_A>** | <结局A> 等高线漏斗图（Egger b₀=<x.xx>, p=<.xx>） | <是|否> |
| **Fig<N>_rob_traffic_light** | RoB 交通灯（<工具A> <n> 行＜可选：+ <工具B> <n> 行＞） | <是|否> |

- **名值绑定抽查记录（必填——凡带 study 标签的图）**：labels 文件=<路径，如 forest_labels_<outcome>.csv>，机械来源=<特征表/ID 对照卡路径（禁手造）>；抽 <N≥5> 行核"显示名↔study_id↔数值"三方一致：<结果：N/N 全对 | 发现并修复的错位逐条>。
- **图-文一致性已核**：<Manuscript/Table/References 与图中 study 名、年份、统计值的一致性核验结果；无残留旧值>。
- **重出记录**（本轮有重出时必填）：<改了什么（labels/数据/样式）→ 重跑哪条渲染命令 → 输出统计与锁定值逐位一致的核验结果 + 肉眼核验条目>。
- **备份**（重出覆盖旧图时必填）：旧图整目录备份于 <路径>（回滚：<一条命令>）。
```

### §3 待用户处理项（占位 / 知悉 / 核对）

**填什么/从哪来**：3a=投稿元信息占位，**逐条对照 typeset `PLACEHOLDERS.md` 全覆盖**（生成纪律 3）；3b=引用核验报告（SP7）尾部 open items 转写，逐条带【核对】或【知悉】标签；3c=可选打包升级项（如 AMSTAR 升级路径），非阻断。每条一个复选框，投稿前逐条处理。

```markdown
## 3. 待用户处理项（占位 / 知悉 / 核对）— 投稿前请逐条处理

### 3a. 投稿元信息占位（Manuscript Author Note 中为占位符；对照 PLACEHOLDERS.md 全覆盖，不许漏）
- [ ] 【占位】**通讯作者**（姓名 / 单位 / 邮箱）
- [ ] 【占位】**资助来源 Funding**（无则写 "no specific funding"）
- [ ] 【占位】**利益冲突 COI**（现稿为 <默认声明措辞>，请确认）
- [ ] 【占位】**作者署名 / 单位 / ORCID**
- [ ] 【占位】<PLACEHOLDERS.md 其余条目，逐条列出>

### 3b. 文献题录待补 / 待核（详见 References_verified 末 "Open items" note）
- [ ] 【核对】<record_id> **第一作者姓名 NR**：抽取阶段多源未取到 → 请从 <原库> 补（现稿以 "Author NR (<year>)" 占位；题名 + DOI 已确认真实）。
- [ ] 【核对】<record_id> **年份/文献类型分歧**（如在线期刊版 vs 学位论文版）：现稿锁 <year_A>（与 in-text/表一致）；数据库记录为 <year_B> → 请确认以哪一版定稿并统一。
- [ ] 【知悉】<record_id> **advance online → 印刷版变更**：现稿引 <year_A>（已锁 in-text/表/图）；超出 SP7 改动范围，仅作知悉；若升印刷版须 Manuscript + Table + 图 + References 四处同步。
- [ ] 【知悉】<record_id 清单> **无 DOI 文献**（中文/灰色文献等）：任何来源均无 DOI，保留题录，知悉即可。

> 区分提醒（如有同作者近似条目）：<作者 (yearA)>=<角色A，如引言引用的既有综述>；<作者 (yearB)>=<角色B，如纳入的实证研究>。两者不同，勿合并。

### 3c. 报告打包（可选，提升 AMSTAR/可读性，非阻断）
- [ ] 【知悉】Table 1 增加 <已提取未上表列，如参与者年龄 M/SD 与 %女>（→ AMSTAR Item 8 由 Partial Yes 升 Yes）。
- [ ] 【知悉】Table 1 增加**纳入研究资助来源**列（→ AMSTAR Item 10 升满足）。
- [ ] 【知悉】文档化**领域专家咨询**（如已执行 → AMSTAR Item 4 升 Yes）。
```

### §4 数据与代码可获得性声明（建议写入 Manuscript）

**填什么/从哪来**：预注册行同头部；数据/代码/审计轨迹各一条，路径=运行目录**实存**文件（登记前逐一确认在场，不列不存在的路径）；末条=投稿前公开存放建议。

```markdown
## 4. 数据与代码可获得性声明（建议写入 Manuscript）

- **预注册**：研究方案与纳排标准已 <prospective|retrospective> 注册于 <注册平台>，**DOI <预注册 DOI>**（<检索与筛选之前|之后——如实>）。
- **数据**：去标识的逐研究提取数据集（`02_工作产出/L7_extraction_final.csv`）、效应量文件（`L9/L9.1_effect_sizes.csv`）、RoB 评分（`L8_rob/rob_summary.csv`）、逐 cell 结果（`L9/cells/`、`L9/plots/*.csv`）可于发表时在 <公开存放平台> 公开存放。
- **代码**：全部统计由本地 **R（metafor 及配套包）** 运行；制图为固定渲染器（`meta-analysis/scripts/plots/`）+ 锁定 CSV；分析脚本与图数据可一并存放，确保可复现。
- **筛选/提取审计轨迹**：双盲筛选、双人提取、双人 RoB、对抗式数值核对的逐条留痕（`L6_ftscreen_*`、`L7_numeric_verify/`、`sidecar/*.json`）可按期刊要求提供。
- 建议投稿前在 <平台> 项目页（与注册同一 namespace）创建 "Data & Materials" 组件并上传上述文件，正文 Data Availability 段落给出链接。
```

### §5 质量印章（一句话）

**填什么/从哪来**：一句话印章 + 载荷性结论子块。印章各短语的事实源（生成纪律 4，公理5）——七门签核状态=各门 preflight 最终退出码 + `decisions/` 签核 frontmatter；引用核验计数=SP7 核验报告；AMSTAR/GRADE=对应自评/SoF 产物。**未跑的门/未做的评估如实写"未执行"，不写已通过**；载荷性结论从终稿已签核 claims **保守转写**（受 SP6 claims-vs-data 表约束，不新造更强措辞，限定语随敏感性边界如实）。

```markdown
## 5. 质量印章（一句话）

> **<X> 门全签（SP1–SP7，所有 preflight exit 0、无 override——如实；有未跑/override 逐门写明）** ｜ **引用核验：<N> 条多源核验，<未处理红项计数；0 则写 0 引用幻觉并注明假红已逐条证伪>** ｜ **AMSTAR 2 = <评级>（报告驱动：<触发关键域>；<本包已补件引起的升级路径，如实>）** ｜ **GRADE = <结局A> <评级> / <结局B> <评级>（<降级原因域清单>）** ｜ ＜可选：**ROBIS = <评级>**（与 AMSTAR 差异=两工具互补点）＞。

**载荷性结论（保守表述）**：<主结局效应方向+量级（g=<0.xx>）+ 稳健性边界（如：排除高 RoB 后降至 g=<0.xx> <是否显著>）；不同测量家族/来源的效应差异及处理（如自评效应显著大于客观测量→如实标注并说明权重处理）；亚组/调节结论的 exploratory 限定（各组 k<5 时必标）；一句话点明本研究的核心实证论点>。
```

---

## 维护说明

- **节结构变更**：五节结构与三分类标签轴是锁定发明（实战验证的交互界面）——增删节/改三分类语义之前必读 `review-methodology-foundations/references/THREE-STRUCTURE-MAP.md` 并走变更评审，禁止以"统一 schema/去重"为由改结构。
- **与审核入口的边界**：本模板只产投稿物索引；署名人审核动线归 `SIGNING-AUTHOR-AUDIT-PACKAGE.md`（G2）。两文件分离互链，职责不迁移。
- **SSOT-INDEX 登记提示（主 Agent 收口登记，勿自行改 resolver）**：契约名=`delivery-manifest-template.md`（住 `meta-analysis/references/`）；一句话职责=L12 交付清单五节生成模板；消费方=MA SKILL §12.4 + SR SKILL §12（跨 skill 引用→ resolver §B 陷阱行，同 FULLTEXT-RECEIPT-FORMAT 模式）。
