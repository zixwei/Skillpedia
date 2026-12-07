---
ref_id: FULLTEXT-RECEIPT-FORMAT
phase: L6→L9 交接（全文语料回执契约）
upstream_section: SKILL.md §4.2 L9.1 效应量提取上游 — 全文语料消费面
downstream_returns: L9.1 提取 SubAgent 消费 MD + 按锚点回 PDF 关键页
loaded_when: 当主 Agent 生成/校验全文获取请求包的回执，或 L9.1 提取前需确认全文语料合规与消费纪律时
upstream_dependencies:
  - systematic-review/references/request-pack-fulltext/fulltext_execution_prompt.md（执行 Prompt，产出本回执）
  - systematic-review/references/request-pack-fulltext/download_policy.template.yaml（channel_whitelist 枚举来源）
  - systematic-review/scripts/validate_fulltext.py（本回执的机读校验门：默认扫 MD 质量；传 `--receipt` 追加渠道纪律合规门）
focus: 回执两态序列化（人读 md + 机读 csv）+ 8 字段契约 + 数据完整性须知 + 消费纪律（走 MD 复核回 PDF）
---

# FULLTEXT-RECEIPT-FORMAT — 全文语料回执格式契约

## 我是哪一步 / 我治什么病

全文获取+转换外包给可插拔执行器（人/CC session/Codex/skill）后，执行器把结果**规范化回填**成本契约定义的回执，主管线（`validate_fulltext.py` 硬门 + L9.1 提取 SubAgent）据此消费。

本契约把实战里那份高质量但**手写、无受控字段**的 `00_文献清单与使用说明.md` 规范化，补三样实战缺的：**① 实际渠道受控枚举**（治 U-08 渠道不可追溯）、**② 转换质量标记**（治 U-51 proquest-0028 空 cell 洞无质量门）、**③ 页码锚点在场声明**（治实战漏保 content_list.json 致页级锚不可派生）。

## 回执 = 两态序列化（内容一致，用途不同）

外包执行器交付**两份**回执，同一套字段，序列化不同：

1. **人读回执 `02_全文MD/00_文献清单与使用说明.md`** —— 顶部人话摘要 + 每篇一行表 + 数据完整性须知 + 消费纪律。给人/主 Agent 读。蓝本 = 实战 `00_文献清单与使用说明.md`。
2. **机读回执 `02_全文MD/fulltext_receipt.csv`** —— 严格 8 列，供 `validate_fulltext.py` 直接解析取 record_id 花名册 + 执行器自报质量（脚本会**独立重扫 MD 复核**，不盲信自报）。

> 为什么两份：沿外包交接包"机读清单 + 人读卡"二元哲学——机读给硬门稳定解析，人读给人零门槛照做。两份字段同名同序，**零新发明字段**。

---

## §1 机读回执 `fulltext_receipt.csv`（8 列契约，validate_fulltext 解析目标）

列（顺序固定，表头必须一致）：

```
record_id,status,channel,pdf_path,md_path,anchors,md_quality,fail_reason
```

| 字段 | 取值 | 说明 |
|---|---|---|
| `record_id` | study_id（全局唯一，如 `wos-0130`） | = 下载清单 study_id；PDF/MD 子目录同名 |
| `status` | `got` / `failed` / `skipped` | skipped 典型 = 注册库条目（无全文 PDF） |
| `channel` | **受控白名单枚举**（下方 §3） | Sci-Hub 得到的必标 `scihub`；`allow_scihub:false` 时出现 scihub = 违规 |
| `pdf_path` | `01_原始PDF/<id>.pdf` 或 空 | 相对 delivery_root |
| `md_path` | `02_全文MD/<id>/<id>.md` 或 空 | 相对 delivery_root |
| `anchors` | `02_全文MD/<id>/anchors.json` 路径（首选）/ `content_list.json` 路径 / `none(降级)` | none = 页级锚不可派生，消费面降级（WARN，非 fail） |
| `md_quality` | `ok` / `flagged:<原因>` / `na` | 见 §2；na = 非 got 或非单篇实证全文（注册页等） |
| `fail_reason` | 自由文本 | `status≠got` **必填** |

CSV 写法：含逗号/中文的字段用双引号包裹（与实战导出 CSV 一致），UTF-8。

### 负例锚点（validate_fulltext 必须抓到，验收②）
- `proquest-0028`：MD 里 Table 2 的 NED/PED 两行被 OCR 丢成空 `<tr></tr>`（9 空行 + 1 条 OCR sentinel 元噪声）。执行器**若已目视发现**填 `md_quality=flagged:empty_table_rows`；即使执行器没发现，`validate_fulltext.py` 也会独立重扫抓到并降级。
- `googlescholar-0016`：26 空行，同规则被抓 = 正例（证明门真非编）。

---

## §2 `md_quality` 取值规则（对齐 validate_fulltext §3.7 抽检）

- `ok` —— 转换器 qc 干净，无空表行、无 OCR sentinel 串。
- `flagged:<原因>` —— 命中真洞或软警告，`<原因>` 用受控标签：
  - `empty_table_rows` —— 存在结构性空表行 `<tr>\s*</tr>`（OCR 掉行；**不是**合法空单元格 `<td></td>`）。
  - `ocr_sentinel` —— MD 含 OCR 元噪声串（如 `no legible text` / `correct OCR output is an empty string`）。
  - `layout_softwarn` —— 仅排版层软警告（装订线分隔标题/目录重复；正文表图完整）。
  - `web_nav_leak` —— 开头混入数据库网页导航文字（如 cnki-0219，跳过开头几行即可）。
- `na` —— status≠got，或该篇非单篇实证全文（注册页/会议摘要合辑/预览/在审稿——无可提取数据表）。

> **区分纪律（validate_fulltext 命根）**：`<td></td>`（合法空单元格，χ²/P 值列本就空，遍地都是）**绝不当洞**；只有空**行** `<tr></tr>`（结构性掉行）+ OCR sentinel 串才是真洞。表检测用 `<table`（OCR 产 HTML 表），不是 `|`。

---

## §3 `channel` 受控白名单（治 U-08 渠道不可追溯）

取值 = `download_policy.yaml` 的 `channel_whitelist`（单一权威来源）：

`publisher_oa` / `institutional` / `oa_repository` / `unpaywall` / `author_request` / `interlibrary_loan` / `scihub` / `manual_other`

- **每篇逐一如实登记**实际获取渠道——实战病根是 `method="doi-pipeline/OA-scihub"` 一坨、事后分不清哪些经了 Sci-Hub。
- 执行 Prompt 的**两遍法**（`allow_scihub:true` 时先非 Sci-Hub、再 Sci-Hub-only 重试剩余）在构造上保证每篇来源可判定。
- `scihub` 只有 `allow_scihub:true`（生成期预先点头）才允许出现；`false` 时回执含 scihub = 违规。
- **机读强制（渠道纪律门，可选启用）**：`python3 validate_fulltext.py --delivery-dir <dir> --receipt <fulltext_receipt.csv> [--policy <download_policy.yaml>]` 启用渠道合规门——**超白名单渠道** 或 **`allow_scihub:false` 却出现 `channel=scihub`** → **exit 1（版权红线硬 fail，`--warn-only` 不降）**；`status=got` 但渠道空 → WARN（渠道不可追溯）。**不传 `--receipt` 时脚本仅扫 MD 质量、不校验渠道**——此时渠道纪律靠执行器如实登记（执行 Prompt 两遍法保证可判定）+ 署名人审核核对，非机器强制。

---

## §4 人读回执 `00_文献清单与使用说明.md` 结构（蓝本 = 实战交付）

四段固定：

### ① 顶部人话摘要
一句话交代语料：共 N 条全文记录 / 最近更新日期 / 成功·失败·跳过计数 / 需注意项条数。

### ② 数据完整性须知（提取前务必先读）
把执行器发现的语料级坑显式列出，供 L9.1 提取避免误计：
- **重复文件** —— 同一 PDF 的 md5 相同（实战 `cnki-0843 == cnki-0357`），**只计一项研究**，指明保留哪个。
- **非「单篇实证全文」** —— 逐条列 record_id + 实际性质 + 说明：
  - 试验注册页（无结果数据）
  - 会议摘要合辑（整本；目标条目仅其中一条，需文内定位）
  - 会议主旨/海报摘要（数据极少/以图为主）
  - 学位论文预览版（带 PREVIEW 水印，**非完整全文**）
  - 在审稿 manuscript（尚未正式发表）
- **题域契合度待纳排确认**（仅提示，非排除结论）。
- **排版小提示** —— 开头网页导航文字（跳过前几行）；qc 软警告（仅排版层，正文表图完整）。

### ③ 文献清单表
每篇一行：record_id / 类型 / 语言 / 页数 / 标题 / 标记（✅ 单篇实证全文；⚠️ 见须知）。

### ④ 转换与核验说明（透明披露）
转换管线（document-to-markdown / MinerU vlm OCR）；已核验项；**未做的边界**（未逐字校对 OCR，关键数值须回 PDF 复核）。

---

## §5 消费纪律（L9.1 提取 SubAgent 必须遵守 —— 主管线消费面）

**阅读/检索走 MD，复核关键数字回 PDF。** MD 由 OCR 管线生成，正文结构与表格完整，但个别字符/数字可能有 OCR 误差：

1. **默认消费 MD**（`02_全文MD/<id>/<id>.md`）做检索、通读、定位。**整本读 PDF 降为例外。**
2. **按锚点回 PDF 关键页**：提取效应量（M/SD/N/t/F/r/d/p 等）时，用 `anchors.json` 的 per-table（表号+页号）锚点跳到 `01_原始PDF/<id>.pdf` 对应页复核该数值。
3. `md_quality=flagged:empty_table_rows` 的篇目（如 proquest-0028）——**该表数据必回原 PDF 取数**，MD 的空表行不可信。
4. `anchors=none(降级)` 的篇目——页级锚不可派生，只有章节锚（`#` 标题）+ 表锚（`<table>`），回 PDF 定位靠章节/表号，粒度降级但可用。

> 这条纪律把"保留 PDF 平行目录"的实战设计形式化——PDF 不是冗余，是 OCR 语料的**复核基准**。
