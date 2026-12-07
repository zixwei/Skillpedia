# Manuscript Typeset — Input Contract (`typeset_request.yaml`)

**权威 = 本文件。** 上游写作 Skill(元分析 L11/L12、系统综述、empirical-imrad-writing 等)或用户产一份 `typeset_request.yaml`,`typeset.py` 据此排版。**G9 集成接线以本契约为准。** 与 `SKILL.md` 冲突时,本文件对字段细节权威;与 G8 spec §3 冲突时,报告主 Agent(spec 为上游 Decisional)。

排版层**只读不改**:本契约描述的所有内容(数字 / 引用 / claim)一律**保真透传**,忠实性由 `fidelity_check` 强制门守护(见 `FIDELITY-DISCIPLINE.md`)。上游负责内容与引用核验;本 Skill 不回头改内容。

---

## 1. 完整 schema(v1)

```yaml
# ============ 必填 ============
manuscript: path/to/manuscript.md      # 正文 md(YAML 头可选,见 §3)
outputs: [docx, pdf_man, pdf_jou, md]  # 请求的输出集(子集合法;见 §6)
template_family: apa7                   # apa7 | generic  (v1 二选一;见 §7)

# ============ 元数据(request 优先;manuscript.md YAML 头兜底;二者皆缺→占位符) ============
metadata:
  title: "..."
  short_title: "..."                    # = running head / apa7 shorttitle / jou leftheader
  authors:                              # 缺→[Author Name]/[Institutional Affiliation] 占位
    - {name: "...", affiliation: "..."}
  author_note: "..."                    # 可含 ORCID/注册/资助/COI;缺→占位模板
  abstract: "..."                       # 缺→从 md 抽取 ## Abstract 段(若有)
  keywords: [...]

# ============ 参考文献(默认档;见 §4) ============
references:
  mode: faithful                        # v1 唯一支持;faithful=保真渲染 SP7 核验 md,不走 citeproc
  source: path/to/References_verified.md
  groups: auto                          # auto=按 md 内 `## ` 组标题分组;或显式列出组名

# ============ 表格(faithful pandoc 或 raw_tex 直通;见 §5) ============
tables:
  - {label: "Table 1", md: path/to/Table1.md, wide: true}     # wide→landscape+scriptsize 包裹
  - {label: "Table 2", raw_tex: path/to/table2.tex}           # 上游已工程化/本地化,原样直通

# ============ 图(见 §5.3) ============
figures:
  - {label: "Figure 1", file: figures/Fig1.png, caption: "...", note: "..."}
  # 顺序即呈现顺序;末置;caption/note 可选

# ============ 内部痕迹剥离(可选;见 §8) ============
strip_rules: path/to/strip_rules.yaml   # 缺→不剥离(但仍产空剥离报告声明"未配置")

# ============ docx 行号(可选;见 §9) ============
docx_line_numbers: true                 # true→OOXML 注入;false/缺→BUILD_NOTES 声明"Word 中一键开启"
```

---

## 2. 必填三字段

| 字段 | 类型 | 说明 |
|---|---|---|
| `manuscript` | path | 正文 md。IMRaD 标题层级见 §3.3。缺 / 空 → `exit 3`(无正文可排)。 |
| `outputs` | list | `docx` / `pdf_man` / `pdf_jou` / `md` 的任意非空子集(见 §6)。 |
| `template_family` | enum | `apa7`(man+jou)或 `generic`(单栏兜底)。v1 二选一;其他期刊族 = v2。 |

`request` 缺任一必填字段 / 指向的文件缺失 → `exit 1`(契约错,硬 fail)。

---

## 3. `manuscript.md` 约定

### 3.1 YAML 头(可选新约定)
md 顶部若有 `---` frontmatter,识别:`title` / `short_title` / `authors` / `abstract` / `keywords` / `author_note`。**这是给独立入口(用户手上一篇 md)的便利兜底**——写作 Skill 走成稿出口时,元数据通常在 `request.metadata` 里(实战 md 无 YAML 头,元数据在 tex 驱动里)。

### 3.2 元数据覆盖规则(request 赢)
```
request.metadata.<字段>  存在 → 用它
否则  manuscript.md YAML 头.<字段>  存在 → 用它
否则  → 占位符([Author Name] / [Institutional Affiliation] / Author Note 模板)
```
`abstract` 特例:request 与 YAML 头皆缺 → 从 md 抽 `## Abstract` 段(若有)。所有落到占位符的字段进 `PLACEHOLDERS.md`,PDF/docx 内清楚标记待用户填。

### 3.3 IMRaD 标题层级(faithful body)
| md 标记 | 语义 | 渲染 |
|---|---|---|
| `#` | 手稿标题 | **不**渲染为 body 标题(apa7 走 title page / 重复标题机制) |
| `##` | L1 章(Method / Results / Discussion) | apa7 居中加粗 |
| `###` | L2 子节 | 左对齐加粗 |
| `####` | L3 子子节 | 左对齐加粗斜体 |
pandoc 转换后 apa7 类自动套 APA 标题格式;Introduction 无标题(正文接重复标题之后)。

---

## 4. references(默认档 = 保真渲染)

- `mode: faithful` = **v1 唯一支持**。上游 **SP7 核验过的 md 参考列表 → 保真渲染**:解析 md → hanging-indent tex(man 0.5in / jou 0.18in)。**不引入 citeproc、不走 .bib**——避开"已核验 APA 文本 → .bib 结构化"这步无核验再转换,保住 0 幻觉链(理由见 SKILL.md §5 / R5-A10)。
- `source` = md 参考文件路径。
- `groups`:
  - `auto` = 按 md 内 `## 组标题` 分组(如 `## Cited Works` / `## Included Studies` / `## Study Excluded`);无组标题 → 单组平铺。
  - 或显式列出组名(list),按此序渲染。
- **中文题录**:romanized author + English title + `[原文中文题]` 经 xeCJK 渲染,0 缺字(CJK 由 unicode-map + Songti SC 保障)。
- **DOI**:body font(`\urlstyle{same}`)+ 无彩色链接框(`hidelinks`)。
- **author-date 锁定边界**:默认档**只服务 author-date 制期刊(APA 系)**。编号制(Vancouver/AMA)须 CSL 档 = **v2**(见 SKILL.md §5)。

---

## 5. tables 与 figures

### 5.1 tables 双形态(二选一,每条一种)
| 形态 | 字段 | 语义 | 何时用 |
|---|---|---|---|
| **faithful pandoc** | `md: <path>` | md 表 → pandoc → tex,字节保真 | 上游只有 md 表,交给引擎转 |
| **raw_tex 直通** | `raw_tex: <path>` | 上游已工程化 / 本地化的 tex,**原样直通** | 复杂表(landscape 已调、中→英已本地化)——本 Skill **绝不自译**(违忠实性),本地化由上游提供 |

- `label`:表标签(如 `"Table 1"`),必填。
- `wide: true`(仅 `md:` 形态):触发 **landscape + scriptsize** 包裹(宽表如 12 列×28 行)。`raw_tex:` 形态的宽表工程已在上游 tex 内,不需 `wide`。

### 5.2 表本地化红线
若上游 md 表是中文而投稿要英文(如 GRADE SoF 表):**本 Skill 不自动翻译**。上游产已本地化的 tex(数字逐字 verbatim,英文措辞取自手稿自己签核过的英文叙述,不引入新 claim),走 `raw_tex:` 直通。自译 = 违忠实性,禁止。

### 5.3 figures
- `file`:图文件(PNG / PDF)。`label` 必填;`caption` / `note` 可选。
- **顺序即呈现顺序;全部末置**(References 后,Table → Figure 序,各自独立页)——配合模板 `floatsintext` + de-float 末置结构,得确定顺序。

---

## 6. outputs 与产物

| `outputs` 项 | 产物 | 引擎 |
|---|---|---|
| `docx` | 投稿版 docx(双倍行距 / 行号[可选] / 图表分离末置 / APA7 样式) | pandoc + reference-apa7.docx |
| `pdf_man` | 投稿版 PDF(apa7 man:双倍行距 + 行号 + 图表末置) | XeLaTeX |
| `pdf_jou` | 发表预览 PDF(apa7 jou 双栏) | XeLaTeX |
| `md` | 原 md 保留(strip 后的干净版) | 恒等(strip 后) |

**每次必产三附件**(不受 `outputs` 影响):`BUILD_NOTES.md` / `PLACEHOLDERS.md` / `STRIP_REPORT.md`(模板见 `TYPESET-BUILD-NOTES-PATTERN.md`)。

`template_family: generic` 时 `pdf_man` / `pdf_jou` 用 generic 单栏 article 模板兜底(无 apa7 类依赖)。

---

## 7. template_family

- `apa7`:man(投稿)+ jou(发表预览)双模板。man = 双倍行距 + 行号 + 图表末置;jou = 双栏 + `\leftheader` + 悬挂缩进 0.18in + 宽内容 `\onecolumn` 末置。覆盖心理学 / 社科主战场。
- `generic`:通用单栏 article,无 apa7 类依赖(某些环境无 apa7 类时的兜底)。
- 其他期刊族(Elsevier / 双栏会刊)= `scripts/templates/<family>/` **空槽位**,v2 按真实需求填,v1 不预填。

---

## 8. strip_rules(可选)

- 指向 `strip_rules.yaml`,剥离内部过程痕迹(gate codes / corpus ID / 过程顶注),**保留**方法学披露(如 Method 里的 `SP1–SP7 sign-off gates`)。schema 见 `STRIP-RULES-SPEC.md`。
- **剥离范围 = 全部排版输入件**(正文 + 参考 + 表格)。样本痕迹常在参考与表格而非正文(`SP7 §3c` 在 References、`papersearchpro-1628` 在 Table 1 ID 列)。
- 缺 `strip_rules` → 恒等复制 + 报告声明"未配置"(不阻塞)。
- **安全断言**:被删 span 不得含数字 / 引用 token,违规 `exit 2`。

---

## 9. docx_line_numbers(可选)

- `true` → docx 走 stdlib OOXML 注入 `w:lnNumType`(连续行号,供同行评审)。
- `false` / 缺 → 不注入;`BUILD_NOTES.md` 诚实声明"Word 中 布局→行号 一键开启"(不假装完美)。
- 仅影响 docx;PDF man 模式行号由 LaTeX `lineno` 原生提供,jou 模式不含行号。

---

## 10. 与 spec §3 的一致性声明

本契约 schema **逐字段对齐 G8 spec §3**(必填三字段 / metadata 覆盖规则 / references 默认档 / tables 双形态 / figures 末置 / strip_rules / docx_line_numbers)。补充的操作细节(§2 退出码映射、§3.2 覆盖伪码、§5.2 本地化红线、§6 产物×引擎表)是对 spec §3 的**展开而非偏离**,与 spec §4-§9 相互印证。发现任何与 spec 的接口矛盾 → 报告主 Agent,不 silent 改。
