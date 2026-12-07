# 导出格式契约 —— 检索题录导出（executor 交回必读）

> 规范化自实战 34k 手册 §11「导出格式契约」。**权威**：主 Agent 去重脚本 `scripts/ingest_search_exports.py` 只认本契约的格式与字段。
> executor 每库导出前对照本契约确认；违约（黑名单格式 / 缺契约字段 / 命名违约）会被 `validate_exports.py` 挡在摄入前（exit≠0）。

---

## 1. 契约七字段（`ingest_search_exports.py` 读取的核心 schema）

去重/计数脚本的统一 schema 前 7 个是**不可破契约字段**（顺序、字段名锁死，`venue` 非 `journal`）：

| # | 字段 | 含义 | 谁产 |
|---|---|---|---|
| 1 | `record_id` | 记录唯一 id | **脚本自动生成**（executor 不填） |
| 2 | `title` | 题名 | 导出文件 |
| 3 | `authors` | 作者（多作者分隔） | 导出文件 |
| 4 | `year` | 出版/发表年 | 导出文件 |
| 5 | `venue` | 来源（＝期刊/刊名/会议；**注意不叫 journal**） | 导出文件 |
| 6 | `doi` | DOI | 导出文件 |
| 7 | `abstract` | 摘要（供 L6 筛选，务必保留） | 导出文件 |

**扩展字段**（有则一并读，无不致命）：`source_db`（executor 给的库标签，PRISMA-S Item 15 计数键）、`volume`、`issue`、`pages`、`url`、`pub_type`（文献类型）。

> **executor 责任 = 导出文件里 title / authors / year / venue / doi / abstract 六个字段齐全**（`record_id` 脚本生成）。最关键：title / authors / year / doi / abstract / 来源。**摘要缺失会削弱 L6 筛选**——首选含摘要的导出内容级。

---

## 2. 白名单格式（脚本可摄入，三选一）

脚本只认 **RIS（`.ris`）/ CSV（`.csv`/`.tsv`）/ BibTeX（`.bib`）** 三种。中文 CSV 有 utf-8-sig→gbk→gb18030 三级编码兜底（UTF-8 最稳）。

### 2.1 各格式字段对应

- **RIS**（英文库首选）：题名 `TI`/`T1`、作者 `AU`/`A1`（多作者多行）、年 `PY`/`Y1`、来源 `JF`/`JO`/`T2`、DOI `DO`/`DI`、摘要 `AB`/`N2`、卷 `VL`、期 `IS`、页 `SP`/`EP`、类型 `TY`、URL `UR`/`L1`/`L2`。
  → WoS/Scopus/PsycINFO/Embase/ProQuest 的「含摘要的 RIS / Full Record / Complete Reference」导出都满足。
- **CSV**（中文库首选）：脚本识别中英文列名（**表头含下列之一即可**）——
  - 题名：`题名`/`篇名`/`标题`/`title`/`article title`
  - 作者：`作者`/`authors`/`author full names`/`author`
  - 年：`出版年`/`发表时间`/`年`/`publication year`/`publication date`
  - 来源：`来源`/`期刊`/`刊名`/`文献来源`/`source title`/`journal`
  - DOI：`doi`/`di`
  - 摘要：`摘要`/`abstract`
  - 类型：`文献类型`/`document type`/`publication type`
  → CNKI/万方/VIP「自定义/Excel 导出 → 另存 CSV UTF-8」，务必勾选上述字段列。
- **BibTeX**（中文库次选）：`@article{... title=, author=, year=, journal=, doi=, abstract= ...}`。
  → CNKI/万方 BibTeX **常缺摘要/DOI**；要保住摘要供 L6，优先 CSV。

---

## 3. 黑名单格式（脚本解析不了，**务必避免**）

| 黑名单格式 | 典型标签/后缀 | 来源库常默认推 |
|---|---|---|
| NoteExpress | `.net`/`.nef` | CNKI/万方 |
| RefWorks | `RT`/`A1` 标签 | CNKI/万方 |
| EndNote refer/tagged | `.enw`（`%0 %A %T` 标签） | CNKI/万方/PsycINFO |
| CAJ-CITE | — | CNKI |
| NoteFirst | — | 万方 |
| 纯 PDF / Word 列表 | `.pdf`/`.docx` | 各库 |

CNKI/万方导出弹框**默认推 NoteExpress/RefWorks/EndNote/CAJ-CITE/NoteFirst**——**改选 CSV（自定义/Excel 另存）或 BibTeX**。

---

## 4. 命名铁律（喂 ingest 的 source_db 计数）

- 文件名：`L5_export_<db_id>_YYYYMMDD.<ext>`（`YYYYMMDD` = 实际检索日；来源 request.yaml `filename`）。
- source_db 标签：每库一个受控标签（来源 request.yaml `source_db_tag`），决定 PRISMA-S 各库计数（Item 15）。
- 命中 >单批上限时分批导出，多文件同源可一并摄入（或合并为 `..._combined.ris`）。

---

## 5. executor 交回前自查（对照 validate_exports 硬门）

- [ ] 格式在白名单（RIS/CSV/BibTeX），非黑名单。
- [ ] 契约六字段（title/authors/year/venue/doi/abstract）在导出内；摘要尽量保留。
- [ ] 文件名 + source_db 标签按 request.yaml。
- [ ] 中文 CSV 表头含 §2.1 可识别列名（UTF-8 最稳）。
- [ ] 英文库跑 7 种子校验（该在却缺→回报，见 hit_log_template）。
- [ ] 不去重、不筛选、不下全文（去重走主 Agent Bramer 6 步；全文在 L6 后）。

> 去重不是 executor 的活：跨库去重由主 Agent 用 `ingest_search_exports.py` 走 Bramer EndNote 6 步（DOI 全等→作者姓+年+标题严格→模糊标题→年+标题+期刊辅助→人工浏览），自动产 PRISMA-S Item 15/16 + 流程图 Identification 框。executor 只保证格式正确 + 命名 + 命中记录。
