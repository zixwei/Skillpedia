# APA 第七版参考文献格式规则

> 本文档供 ref-check Skill 的 SubAgent（解析器、格式化器、规则扫描器）使用。
> 所有规则基于 APA Publication Manual 第七版（2020）。
> 最后更新：2026-03-08

---

## 目录

1. [作者格式](#1-作者格式)
2. [年份格式](#2-年份格式)
3. [标题格式](#3-标题格式)
4. [期刊名格式](#4-期刊名格式)
5. [卷期页码格式](#5-卷期页码格式)
6. [DOI 格式](#6-doi-格式)
7. [特殊文献类型](#7-特殊文献类型)
8. [排序规则](#8-排序规则)
9. [标点符号规则](#9-标点符号规则)
10. [常见错误速查表](#10-常见错误速查表)

---

## 1. 作者格式

### 1.1 英文作者基本格式

姓在前，后接逗号，再接名的首字母（每个首字母后加句号）。多个名的首字母之间用空格分隔。

**正确：** `Smith, J. A.`
**错误：** `J. A. Smith` / `Smith J.A.` / `Smith, JA`

### 1.2 多作者连接

- **2 位作者：** 用 `, &` 连接。
  - **正确：** `Smith, J. A., & Lee, K.`
  - **错误：** `Smith, J. A. and Lee, K.` / `Smith, J. A. & Lee, K.`（`&` 前需有逗号）

- **3–20 位作者：** 全部列出，每位作者之间用逗号分隔，最后一位前用 `, &`。
  - **正确：** `Smith, J. A., Lee, K., & Wang, L.`
  - **错误：** `Smith, J. A., Lee, K. and Wang, L.`

- **21 位及以上作者：** 列出前 19 位，然后用 `. . .` （三个句号，每个句号间有空格），再列出最后一位。注意省略号前**不**加 `&`。
  - **正确：** `Author1, A., Author2, B., Author3, C., Author4, D., Author5, E., Author6, F., Author7, G., Author8, H., Author9, I., Author10, J., Author11, K., Author12, L., Author13, M., Author14, N., Author15, O., Author16, P., Author17, Q., Author18, R., Author19, S., . . . LastAuthor, Z.`
  - **错误：** 列出前 20 位再接省略号（应为前 19 位）
  - **错误：** 省略号写为 `...` 或 `…`（应为 `. . .`，三个句号间有空格）

### 1.3 中文作者格式

中文作者姓名全写（不缩写），多作者之间用逗号分隔，最后一位作者前用 `, &`。**不使用"和"或"与"**。

**正确：** `安心, 马海林, 韩布新, 刘冰, & 王妍.`
**错误：** `安心, 马海林, 韩布新, 刘冰和王妍.`
**错误：** `安心, 马海林, 韩布新, 刘冰, 王妍.`（缺少 `&`）

> **中英差异提示：** 中文作者不缩写名字，英文作者仅保留名首字母。两者在连接符号上一致（都用 `, &`）。

### 1.4 组织作者

组织名称完整写出。如果组织有常用缩写，首次在正文引用时写全称并加括号标注缩写，参考文献列表中**只写全称**。

**正确：** `World Health Organization.`
**错误：** `WHO.`

如果组织既是作者又是出版者，在出版者位置不再重复（APA 第七版取消了在出版者位置写"Author"的做法）。

### 1.5 同作者同年份的区分

当参考文献列表中存在**同一第一作者（或同一作者组合）同一年份**的多篇文献时，在年份后添加小写字母后缀 a, b, c...

**判定"同一作者"的标准：** 第一作者姓氏和名首字母完全一致。如果第一作者相同但合著者不同，则仍视为"同一第一作者"，需要添加后缀。

**正确：**
```
Zhang, X., & Zhang, J. (2023a). Consistent differences in brain structure...
Zhang, X., Xie, W., Liu, Y., ... (2023b). Brain structural and functional...
```

**错误：** 不同第一作者（如 Zhang, G. 和 Zhang, J.）共享同一年份时不应添加后缀。

后缀的排序依据见 [§8 排序规则](#8-排序规则)。

---

## 2. 年份格式

### 2.1 基本格式

年份用圆括号包围，后接句号。

**正确：** `(2024).`
**错误：** `2024.` / `[2024].` / `(2024)`（缺少句号）

### 2.2 特殊年份标注

| 情况 | 格式 | 示例 |
|------|------|------|
| 已接受未出版 | `(in press)` | `Smith, J. (in press).` |
| 无日期 | `(n.d.)` | `Smith, J. (n.d.).` |
| 年份范围 | `(2019–2023)` | `Smith, J. (2019–2023).` |
| 原作与译作 | `(原作年份/译作年份)` | `(1890/2020)` |

### 2.3 年份后缀规则

后缀字母 (a, b, c...) 的分配依据标题在参考文献列表中的排列顺序（按标题首个重要词的字母顺序）。

**正确：**
```
Gordon, C. L., Cobb, P. R., & Balasubramaniam, R. (2015a). Recruitment of the motor system...
Gordon, C. L., Cobb, P. R., & Balasubramaniam, R. (2015b). Sensorimotor links in rhythm...
```
（因为 "Recruitment" 在字母表中排在 "Sensorimotor" 之前）

> **注意：** 当同一第一作者同年份但合著者不同时，先按合著者姓氏排序（逐位比较第二作者、第三作者...），再分配后缀。

---

## 3. 标题格式

### 3.1 英文文章标题：Sentence case

英文文章标题和书籍标题使用 **sentence case**：仅第一个单词、冒号/破折号后的第一个单词、专有名词首字母大写，其余均小写。

**正确：** `Predicting "when" using the motor system's beta-band oscillations.`
**错误：** `Predicting "When" Using the Motor System's Beta-Band Oscillations.`（这是 Title Case，不适用于标题）

**冒号后规则：**
**正确：** `The brain at rest: A review of functional imaging studies.`
**错误：** `The brain at rest: a review of functional imaging studies.`（冒号后第一个词应大写）

**专有名词示例（保持大写）：**
- 地名：`Tibetan`, `Ladakh`, `MRI`
- 人名：`Bayesian`
- 缩写：`EEG`, `fMRI`, `BOLD`
- 特定量表/模型名：`Stroop`, `MOCA`

### 3.2 中文文章标题

中文标题**保持原样**，不做大小写转换。

**正确：** `高海拔驻留时间对注意网络的影响.`
**错误：** 对中文标题做任何字符修改

### 3.3 标题末尾标点

- 标题本身**不以句号结尾**（即标题文本中不包含句号）。
- 标题之后紧跟一个**句号**作为分隔符（这是条目的标点结构，不是标题本身的一部分）。
- **例外：** 如果标题本身以问号 `?` 或感叹号 `!` 结尾，则不再额外添加句号。

**正确：** `Effects of altitude on mood, behaviour and cognitive performance: A review.`（句号是分隔符）
**正确：** `Can music help? A meta-analysis of music interventions.`（标题以 `?` 结尾，不加句号）
**错误：** `Can music help? A meta-analysis of music interventions?.`（问号后多加了句号）
**错误：** `Effects of altitude on mood, behaviour and cognitive performance: A review`（缺少标题后的句号分隔符）

### 3.4 非英文标题的翻译

如果文献标题为非英文（如中文），且文献列表读者主要为英文读者，可在标题后用方括号提供英文翻译。但在中文学术论文的参考文献列表中引用中文文献时，**不需要**方括号翻译。

**中文论文引用中文文献：**
`高海拔驻留时间对注意网络的影响.`（不需翻译）

**英文论文引用中文文献（如需要）：**
`高海拔驻留时间对注意网络的影响 [Effects of high-altitude residence duration on attention networks].`

---

## 4. 期刊名格式

### 4.1 斜体

期刊名称使用**斜体**。在 Markdown 中用 `*期刊名*` 表示。

**正确：** `*Nature*`
**错误：** `Nature`（未斜体）

### 4.2 Title Case

期刊名使用 **Title Case**：每个实词（名词、动词、形容词、副词等）首字母大写，虚词（a, an, the, and, but, or, for, nor, in, on, at, to, of 等）**在非首位时**小写。

**正确：** `*Journal of Experimental Psychology*`
**错误：** `*Journal of experimental psychology*`（sentence case 不适用于期刊名）
**错误：** `*Journal Of Experimental Psychology*`（`Of` 是虚词，不应大写）

**中文期刊名保持原样：**
**正确：** `*心理学报*`
**正确：** `*中国临床心理学杂志*`

### 4.3 不缩写

APA 第七版要求参考文献列表中的期刊名称**完整写出**，不使用缩写。

**正确：** `*Frontiers in Human Neuroscience*`
**错误：** `*Front. Hum. Neurosci.*`

### 4.4 带附加信息的期刊名

某些期刊名在数据库中附带地区、前刊名等信息，应在参考文献列表中**去除**这些附加信息。

**正确：** `*British Journal of Psychology*`
**错误：** `*British Journal of Psychology (London, England : 1953)*`

---

## 5. 卷期页码格式

### 5.1 基本格式

格式为：`*卷号*(期号), 页码起–页码止`

- **卷号**使用斜体
- **期号**用圆括号包围，**不使用斜体**
- 卷号与期号之间**无空格**
- 页码范围使用 **en dash** (–)，而非短横线 (-)

**正确：** `*14*(4), 338–341`
**错误：** `*14* *(4)*, 338-341`（期号不应斜体；页码应用 en dash）
**错误：** `*14* (4), 338–341`（卷号与括号间不应有空格）

### 5.2 仅有卷号无期号

部分期刊不使用期号，此时只写卷号和页码。

**正确：** `*16*, 915995`
**错误：** `*16*(), 915995`（不应写空括号）

### 5.3 文章编号（无传统页码）

对于使用文章编号代替传统页码的期刊（如 *PLoS ONE*, *eLife*, *Frontiers* 系列等），直接写文章编号，不加"Article"前缀（除非文章编号不以字母开头，可能与页码混淆时）。

**正确：** `*8*(7), e68621`（PLoS ONE 的文章编号以 e 开头）
**正确：** `*8*, e46750`（eLife 文章编号）
**正确：** `*16*, Article 915995`（Frontiers 系列纯数字编号，加 Article 前缀避免与页码混淆）
**也正确：** `*16*, 915995`（Frontiers 系列纯数字编号也可直接写）

> **注意：** 不同期刊的文章编号格式不同，处理时需根据实际情况判断。如果编号前缀明确标识其为文章编号（如 e12345），可不加 Article；如果是纯数字，建议加 Article 以与页码区分。

### 5.4 特殊期号标注

部分期刊使用特殊期号格式（如 Pt A, Suppl 1），保持原样。

**正确：** `*1648*(Pt A), 243–249`

### 5.5 无卷无期

如果既无卷号也无期号（某些杂志或简报），直接在期刊名后写页码。

---

## 6. DOI 格式

### 6.1 基本格式

DOI 以 `https://doi.org/` 开头，后接 DOI 编号。

**正确：** `https://doi.org/10.1038/nature09613`
**错误：** `doi:10.1038/nature09613`（旧格式，APA 第七版要求 URL 格式）
**错误：** `http://dx.doi.org/10.1038/nature09613`（应使用 `https://doi.org/`）
**错误：** `DOI: 10.1038/nature09613`（不应加 `DOI:` 前缀）

### 6.2 DOI 末尾不加句号

DOI 是参考文献条目的最后一个元素时，**不在 DOI 之后加句号**。这是因为句号可能被误认为是 DOI 的一部分，导致链接失效。

**正确：** `...338–341. https://doi.org/10.1089/ham.2012.1091`
**错误：** `...338–341. https://doi.org/10.1089/ham.2012.1091.`（末尾多了句号）

### 6.3 大小写

DOI 编号中的字母统一使用**小写**。

**正确：** `https://doi.org/10.1113/jp276898`
**错误：** `https://doi.org/10.1113/JP276898`

> **实际操作说明：** DOI 本身是大小写不敏感的（即 `JP276898` 和 `jp276898` 解析到同一文献），但 APA 第七版建议保持小写以统一格式。在实际操作中，如果原始 DOI 包含大写字母，转为小写是推荐做法但非强制错误。

### 6.4 无 DOI 的文献

如果文献有 DOI，必须包含 DOI。如果文献没有 DOI：
- 从学术数据库访问的文献：不需要提供 URL
- 从网站直接获取的文献：提供 URL

---

## 7. 特殊文献类型

### 7.1 书籍

**格式：** `作者. (年份). *书名*. 出版社.`

书名使用**斜体**和 **sentence case**（英文）。

**英文书籍正确示例：**
```
Fraisse, P. (1956). *Les structures rythmiques*. Publications Universitaires de Louvain.
```

**中文书籍正确示例：**
```
格日力. (2015). *高原医学*. 北京大学医学出版社.
```

**错误示例：**
```
格日力. (2015). 高原医学. 北京大学医学出版社.
```
（书名未斜体）

> **APA 第七版变更：** 不再需要标注出版社所在城市。

### 7.2 书籍章节

**格式：** `章节作者. (年份). 章节标题. In 编者名 (Ed.), *书名* (pp. 页码起–页码止). 出版社.`

- 编者名格式为「名首字母 姓」（与作者格式相反），前面加 `In`
- 单个编者用 `(Ed.)`，多个编者用 `(Eds.)`
- 页码范围前用 `pp.`
- 如果有 DOI，加在最后

**正确：**
```
Smith, J. A. (2020). Chapter title in sentence case. In K. Lee & L. Wang (Eds.), *Book title in sentence case* (pp. 45–67). Publisher Name.
```

**错误：**
```
Smith, J. A. (2020). Chapter title in sentence case. In Lee, K. & Wang, L. (Eds.), *Book Title in Sentence Case* (pp. 45-67). Publisher Name.
```
（编者名格式错误——应为名在前姓在后；书名不应用 Title Case；页码应用 en dash）

### 7.3 博士/硕士论文

**格式：** `作者. (年份). *论文标题* [Doctoral dissertation, 授予机构]. 数据库名. URL/DOI`

- 论文标题使用**斜体**
- 方括号内标注文献类型和机构
- 博士论文：`[Doctoral dissertation, 机构名]`
- 硕士论文：`[Master's thesis, 机构名]`

**英文正确示例：**
```
Smith, J. A. (2019). *The role of rhythm in cognitive development* [Doctoral dissertation, University of California]. ProQuest Dissertations & Theses Global.
```

**中文正确示例：**
```
金鑫虹. (2019). *体育舞蹈运动元节奏感知的行为特征及其机制研究* [博士学位论文, 上海体育学院]. https://doi.org/10.27315/d.cnki.gstyx.2021.000028
```

**错误：**
```
金鑫虹. (2019). *体育舞蹈运动元节奏感知的行为特征及其机制研究* (博士学位论文, 上海体育学院).
```
（应使用方括号 `[]` 而非圆括号 `()`）

### 7.4 会议论文

**已发表的会议论文集中的论文（有期刊/书籍出处）：**

按期刊文章或书籍章节格式处理。

**会议演讲/海报（未正式出版）：**

**格式：** `作者. (年份, 月 日–日). *标题* [Conference presentation/Poster session]. 会议全称, 地点.`

**正确：**
```
Shi, B. (2017, August 20–25). *A timing model of auditory rhythm processing* [Conference presentation]. 39th Annual Meeting of the Cognitive Science Society, London, United Kingdom.
```

### 7.5 网页/在线文献

**格式：** `作者. (年份, 月 日). *标题*. 网站名. URL`

- 如果作者与网站名相同，省略网站名
- 标题使用斜体
- URL 末尾不加句号

**正确：**
```
World Health Organization. (2023, June 15). *Chronic respiratory diseases at high altitude*. https://www.who.int/example
```

---

## 8. 排序规则

### 8.1 总体排序

在本项目的参考文献中：**中文文献在前，英文文献在后**，分别排序。

- **中文文献：** 按第一作者姓的拼音字母顺序排列
- **英文文献：** 按第一作者姓的字母顺序排列

### 8.2 同作者多篇文献的排序

同一第一作者的多篇文献，按以下优先级排序：

1. **独著 → 合著**（独著在前）
2. **合著按第二作者姓排序**（第二作者相同则比第三作者，以此类推）
3. **同作者组合按年份升序**
4. **同作者组合同年份按标题排序**（见 §2.3），并添加 a/b/c 后缀

### 8.3 变音符号的排序

含变音符号的字母（如 ä, ö, ü, é）按其基础字母排序。

**正确排序：** Bachinger → Bächinger（都按 `Ba` 排列）
**错误：** 将 Bächinger 排到 B 组末尾或 Ba 之后

### 8.4 同一第一作者的后缀分配示例

当需要区分同一第一作者同年份的文献时：

```
Ma, H., Li, A., & Wang, B. (2015a). Alpha oscillations...
Ma, H., Zhang, C., & Chen, D. (2015b). Brain connectivity...
```

排序依据：先比较第二作者（Li < Zhang），所以 Li 的那篇为 `a`，Zhang 的那篇为 `b`。

---

## 9. 标点符号规则

### 9.1 总则

**所有文献条目（无论中文还是英文文献）均使用英文（半角）标点。** APA 格式是英文学术规范，参考文献列表中不使用中文标点。

### 9.2 条目内部标点结构

一条标准期刊文献的标点结构：

```
作者. (年份). 标题. *期刊名*, *卷*(期), 页码. DOI
```

每个主要元素后使用句号 `.` 分隔，具体为：
- 作者后：句号
- 年份圆括号后：句号
- 标题后：句号（标题以 `?` 或 `!` 结尾时除外）
- 期刊名后：逗号（不是句号）
- 卷期后：逗号
- 页码后：句号（如果是最后元素）；或页码后句号再接 DOI
- DOI 结尾：**不加句号**

### 9.3 逗号使用

- 作者之间用逗号分隔
- 最后一位作者前的 `&` 之前**有**逗号（即 Oxford comma / serial comma）
- 期刊名与卷号之间用逗号
- 卷期与页码之间用逗号

### 9.4 条目结尾规则

| 最后元素 | 结尾标点 | 示例 |
|---------|---------|------|
| DOI | 无标点 | `...https://doi.org/10.xxxx` |
| URL | 无标点 | `...https://www.example.com` |
| 页码 | 句号 | `...338–341.` |
| 出版社 | 句号 | `...北京大学医学出版社.` |
| 方括号说明 | 句号 | `...[Doctoral dissertation, MIT].` |

### 9.5 空格规则

- 逗号后有一个空格
- 句号后有一个空格
- `&` 前后各有一个空格（但 `&` 前有逗号，所以实际是 `, & `）
- 年份圆括号与前面的句号之间有一个空格
- DOI URL 前有一个空格（在句号之后）

---

## 10. 常见错误速查表

| # | 错误类型 | 错误示例 | 正确示例 | 说明 |
|---|---------|---------|---------|------|
| 1 | **标题误用 Title Case** | `Effects Of Altitude On Mood` | `Effects of altitude on mood` | 文章标题用 sentence case，仅期刊名用 Title Case |
| 2 | **参考文献列表中使用 et al.** | `Smith, J., et al. (2020).` | `Smith, J., Lee, K., & Wang, L. (2020).` | `et al.` 仅用于正文引用，参考文献列表中必须列出所有作者（21+ 除外） |
| 3 | **DOI 末尾加句号** | `https://doi.org/10.xxxx.` | `https://doi.org/10.xxxx` | DOI 结尾不加任何标点 |
| 4 | **期刊名缩写** | `*Front. Hum. Neurosci.*` | `*Frontiers in Human Neuroscience*` | 期刊名必须完整写出 |
| 5 | **页码用短横线** | `338-341` | `338–341` | 页码范围用 en dash (–)，不用短横线 (-) |
| 6 | **问号/叹号后多加句号** | `Can music help?.` | `Can music help?` | 标题以 `?` 或 `!` 结尾时不再加句号 |
| 7 | **期号斜体** | `*14**(4)*` | `*14*(4)` | 仅卷号斜体，期号括号及数字不斜体 |
| 8 | **中文作者用"等"省略** | `杨凌麟, 陈宇洁, 等.` | `杨凌麟, 陈宇洁, & 王怡.` | APA 参考文献列表不用"等"，20 人以内全部列出 |
| 9 | **中文文献用中文标点** | `安心，马海林，韩布新` | `安心, 马海林, 韩布新` | 参考文献列表统一使用英文标点 |
| 10 | **编者名格式错误** | `In Lee, K. (Ed.),` | `In K. Lee (Ed.),` | `In` 后编者名用「名首字母 姓」格式 |
| 11 | **缺少 & 符号** | `Smith, J., Lee, K., Wang, L.` | `Smith, J., Lee, K., & Wang, L.` | 最后一位作者前必须有 `, &` |
| 12 | **DOI 旧格式** | `doi:10.1038/xxx` | `https://doi.org/10.1038/xxx` | APA 第七版要求 URL 格式的 DOI |
| 13 | **书名未斜体** | `高原医学` | `*高原医学*` | 书名（含中文书名）必须使用斜体 |
| 14 | **卷号与期号间有空格** | `*14* (4)` | `*14*(4)` | 卷号与期号括号之间不留空格 |
| 15 | **不同第一作者误加年份后缀** | `Zhang, G. (2013a)` 和 `Zhang, J. (2013b)` | `Zhang, G. (2013)` 和 `Zhang, J. (2013)` | 只有同一第一作者（姓+名首字母完全一致）同年份才需后缀 |
| 16 | **省略号格式错误** | `Author19, S., ... LastAuthor, Z.` | `Author19, S., . . . LastAuthor, Z.` | APA 省略号为三个句号间有空格：`. . .` |
| 17 | **出版社前加城市** | `New York, NY: Publisher.` | `Publisher.` | APA 第七版不再需要出版社所在城市 |
| 18 | **博士论文用圆括号** | `(博士学位论文, 上海体育学院)` | `[博士学位论文, 上海体育学院]` | 文献类型标识使用方括号 |
| 19 | **21+ 作者省略前 20 位** | 列前 20 位 + `. . .` + 末位 | 列前 19 位 + `. . .` + 末位 | APA 第七版明确规定省略号前列 19 位作者 |
| 20 | **期刊名 sentence case** | `*Journal of experimental psychology*` | `*Journal of Experimental Psychology*` | 期刊名用 Title Case |

---

## 附录：完整格式模板

### A. 期刊文章（标准）

```
作者1, 名首字母., 作者2, 名首字母., & 作者3, 名首字母. (年份). 文章标题 sentence case. *期刊名 Title Case*, *卷*(期), 页码起–页码止. https://doi.org/xxxxx
```

**实际示例：**
```
Appelhans, B. M., & Luecken, L. J. (2006). Heart rate variability as an index of regulated emotional responding. *Review of General Psychology*, *10*(3), 229–240. https://doi.org/10.1037/1089-2680.10.3.229
```

### B. 书籍

```
作者. (年份). *书名 sentence case*. 出版社.
```

**实际示例：**
```
格日力. (2015). *高原医学*. 北京大学医学出版社.
```

### C. 博士论文

```
作者. (年份). *论文标题* [Doctoral dissertation/博士学位论文, 机构名]. 数据库/URL/DOI
```

**实际示例：**
```
金鑫虹. (2019). *体育舞蹈运动元节奏感知的行为特征及其机制研究* [博士学位论文, 上海体育学院]. https://doi.org/10.27315/d.cnki.gstyx.2021.000028
```

### D. 中文期刊文章

```
中文作者全名1, 中文作者全名2, & 中文作者全名3. (年份). 中文标题. *中文期刊名*, *卷*(期), 页码起–页码止. DOI（如有）
```

**实际示例：**
```
安心, 马海林, 韩布新, 刘冰, & 王妍. (2017). 高海拔驻留时间对注意网络的影响. *中国临床心理学杂志*, *25*(3), 502–506. https://doi.org/10.16128/j.cnki.1005-3611.2017.03.023
```

### E. 21+ 作者期刊文章

```
Author1, A., Author2, B., Author3, C., Author4, D., Author5, E., Author6, F., Author7, G., Author8, H., Author9, I., Author10, J., Author11, K., Author12, L., Author13, M., Author14, N., Author15, O., Author16, P., Author17, Q., Author18, R., Author19, S., . . . LastAuthor, Z. (年份). 标题. *期刊名*, *卷*(期), 页码. DOI
```
