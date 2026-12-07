---
ref_id: THREE-STRUCTURE-MAP
phase: 跨阶段（运行中 SP 门 → L12 交付打包 → L12.5 终审）
loaded_when: 修改三结构（gate 六段骨架 / 审核站五栏 / manifest 五节）任一者的 schema 之前——维护者必读
focus: 三结构对照（职责/服务时点/受众/数据来源/强制机制，段栏节名逐字）+ 防漂移注记（禁统一 schema / 禁去重两次签署）
---

# THREE-STRUCTURE-MAP — gate 六段 / 审核站五栏 / manifest 五节 三结构对照表（R5-A11）

## 用途与消费方

三套人面结构长得像（都有教育导语、都有证据链接、都有签字/待办），但服务**三个不同时点与受众**，职责正交、不打架。本表把三者的名称、来源与强制机制放进一页，**防未来维护者把交叠当漂移去"修复"**。消费方：任何要动三结构任一 schema 的维护者（动结构前必读）；三处规范互链——G1 侧 `SUPERVISED-MODE-GATES.md`、G2 侧 `SIGNING-AUTHOR-AUDIT-PACKAGE.md` §8、G9 侧 `meta-analysis/references/delivery-manifest-template.md`。

## 结构级对照

| 维度 | gate 六段骨架（a-f） | 审核站五栏 | manifest 五节 |
|---|---|---|---|
| 职责 | 运行中**单决策**的知情确认（门内拍板） | 署名人**终审动线**（事后从 0 独立走查） | **交付索引**（投稿物 + 待用户处理项汇总） |
| 服务时点 | 运行中（SP1–SP7 各不可逆点） | L12.5（交付硬门，L12 之后、宣布交付完成之前） | L12（交付打包投稿） |
| 受众 | 签核人 | 署名人 | 投稿操作者 |
| 载体 | `decisions/<gate>.md`（唯一人面审核文档） | `03_交付/00_审核入口.md` + `审核包/` | `03_交付/00_交付清单_manifest.md` |
| 强制机制 | `signoff_preflight.py --gate SPn` exit≠0 阻断下游派发（判定顺序：缺文件3 > 硬检查2 > 签核1 > 放行0；G1 additive：question_hash 同源 / 证据完备 / 叙事 lint / 三字段） | `audit_package.py check`（证据指针在场 + mtime 新鲜度 + 签字页非全空）+ `signoff_preflight.py --gate L12.5` 硬门 | **无硬门 = 模板纪律**（生成义务：§3a↔PLACEHOLDERS 对照勾稽、§5 印章措辞≤签核事实、§2 名值绑定抽查必填） |

## 成员级对照（段/栏/节名与权威文件逐字一致，勿转述改名）

### gate 六段骨架 a-f（权威：`SUPERVISED-MODE-GATES.md` §0/§0.5；逐段定义锁于 INTERFACE_LOCKS 锁5 G1 段【工作区上级锁文档】）

| 段 | 名（逐字） | 数据来源 |
|---|---|---|
| (a) | 这道门守什么关 | 2-3 句教育导语（authored；**不设 exit-code 硬门**，公理1 作用域） |
| (b) | AI 做了什么 | 模型设定 + 脚本溯源 |
| (c) | 红黄绿 | 自动标红：flag JSON→灯（红灯由 R 算，非 LLM 读 summary 文本） |
| (d) | 本门专属证据 | 关键结果 + 交叉核对 + 可下钻；判断点引用的图/表文件**生成时必存在，否则不出卡** |
| (e) | 你要拍板 | 结构化决策块 `decisions/<gate-basename>.decision_block.json`（单一源头；(e)段散文与 AskUserQuestion payload 双渲染同源，`question_hash` 锁源） |
| (f) | 签核块 | `signoff_ask.py record` 回填（signed + 三字段 + 时刻，不留模板态；agent 不许手写 signed） |

### 审核站五栏（权威：`SIGNING-AUTHOR-AUDIT-PACKAGE.md` §2）

| 栏 | 名（逐字） | 数据来源 |
|---|---|---|
| ① | 守什么关 | `_audit_content.json` authored narrative（机读单源，`audit_package.py build` 渲染） |
| ② | 审什么 | `_audit_content.json`（站点 + A/B/C 分类） |
| ③ | 证据在哪 | 与 gate(d)段 / `decision_block.json` `evidence_refs` **同源路径**（单一证据源，从 gates 抽取不另建）+ 每链接附核查动作 |
| ④ | AI 自查与最不确定处 | `_audit_content.json`（照 07b (e)段标杆：诚实自曝薄弱点） |
| ⑤ | 预计耗时 + 签字栏 | 负担预算（content.json 汇总）+ 三级签字页（人填/record 填）→ 机械决定 `_disclosure.md` 披露措辞（公理5） |

### manifest 五节（权威：`meta-analysis/references/delivery-manifest-template.md`）

| 节 | 名（逐字） | 数据来源 |
|---|---|---|
| §1 | 交付物清单（每件一句话说明） | 交付区实物 + manuscript-typeset 投稿四件与三附件（BUILD_NOTES / PLACEHOLDERS / STRIP_REPORT） |
| §2 | 图表清单（figures/） | 固定渲染器产物（`meta-analysis/scripts/plots/`）+ labels 机械来源（特征表/ID 对照卡，禁手造）+ 名值绑定抽查记录 |
| §3 | 待用户处理项（占位 / 知悉 / 核对）— 投稿前请逐条处理 | typeset `PLACEHOLDERS.md`（3a 全覆盖勾稽）+ SP7 核验报告 open items（3b）+ AMSTAR 可选升级项（3c） |
| §4 | 数据与代码可获得性声明（建议写入 Manuscript） | 运行目录实存数据/脚本路径 + 预注册 DOI |
| §5 | 质量印章（一句话）＋"载荷性结论（保守表述）"子块 | 签核事实：各门 preflight 退出码 + `decisions/` 签核 frontmatter + SP7 核验计数 + AMSTAR/GRADE 产物（措辞≤事实，未执行=未验证不写已通过） |

## 防漂移注记（维护红线，显式）

1. **三结构职责正交——禁止"统一 schema"或去重。** 交叠（教育导语在 gate(a)/站①都出现、证据链接在 gate(d)/站③都出现）是**渐进披露的正常形态**，不是冗余缺陷。强行统一 = 一个 schema 服务三个受众的混装——D 审计已证明**混装受众正是"没人读"的根因**。未来维护者不得以"重复/该合并"为由收敛三结构。
2. **gate(f) 签核块 vs 审核站签字栏 = 两次独立签署，勿去重。** 前者=运行中门内拍板（知情确认），后者=事后终审背书（独立走查）——不是重复，是**正向冗余，必须保留**（R5-A11 原话级：两次独立签署，不是重复）。
3. **同源 ≠ 同 schema。** 三结构的合法收敛只有"数据同源"：站③证据链接与 gate(d) 段解析到相同产物路径（单一证据源）；manifest §5 与 gate 签核 frontmatter 读同一批事实。收敛发生在**数据来源层**，不发生在**结构层**。

## 三份权威文件（skill-根相对路径）

- `review-methodology-foundations/references/SUPERVISED-MODE-GATES.md`（gate 六段骨架 a-f + 七门表；逐段定义的上级锁=INTERFACE_LOCKS 锁5 G1 段，工作区文档非 skill 内文件——本表已转录逐字段名）
- `review-methodology-foundations/references/SIGNING-AUTHOR-AUDIT-PACKAGE.md`（审核站五栏 §2 + 三级签字页 §4 + 三结构边界 §8）
- `meta-analysis/references/delivery-manifest-template.md`（manifest 五节模板 + 生成纪律）

> SSOT-INDEX 登记提示（主 Agent 收口登记，勿自行改 resolver）：本文件住 `review-methodology-foundations/references/`；一句话职责=三结构对照与防漂移红线；消费方=三结构任一维护者（动 schema 前必读）。
