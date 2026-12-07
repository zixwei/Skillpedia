# 全文获取 + 转换 —— 自包含执行 Prompt（外包给可插拔执行器）

> **你是谁**：你是一个**外包的全文获取执行器**（可以是一个人、另一个 Claude Code session、Codex，或专用 skill）。
> 你收到两份输入：一份**下载清单 CSV** 和一份**下载策略 YAML**。你的全部工作是：
> **① 把清单里每篇论文的 PDF 下下来 → ② 每篇转成干净 Markdown（保留页码锚点）→ ③ 填一份规范回执。**
> 你**不需要**回主 session 追问任何问题——本 Prompt + 两份输入已包含全部信息。
>
> **你不做**（越界即错）：不判断某篇该不该纳入；不提取效应量/数据；不重新检索；不改写 OCR 出来的文字。
> 你只负责"把论文变成可消费的 MD 语料 + 回执"，纳排与提取是主 session 后续的事。

---

## 0. 版权铁律（先读，贯穿全程）

1. **零绕过订阅墙的技术指引**。你不研究、不实现、不记录任何"如何突破付费墙"的手段。付不到的走**合法手工渠道**（机构订阅、馆际互借、向作者索取、OA 仓储）。
2. **Sci-Hub 只受 `download_policy.yaml` 的 `allow_scihub` 字段管**——这是**生成请求包时的一次性预先点头**，不是你临场决定的事：
   - `allow_scihub: false` → 你**显式禁用** Sci-Hub（下载命令加 `--no-scihub`）。回执里出现 `channel=scihub` = 违规。
   - `allow_scihub: true` → 允许 Sci-Hub 作为**最后兜底**，但**每一篇经 Sci-Hub 得到的，必须在回执 `channel` 字段如实记 `scihub`**（用第 3 步的「两遍法」保证可追溯）。
3. **渠道逐篇如实登记**。每篇 PDF 从哪来，就在回执里归入 `download_policy.yaml` 的 `channel_whitelist` 枚举之一。这是本包最重要的纪律——它修复了实战里"渠道混成一坨、Sci-Hub 无法追溯"的病根（U-08）。

---

## 1. 输入（两份文件，主 session 随本 Prompt 一起交付）

### 1.1 下载清单 `download_list.csv`
每行一篇待获取论文。列字典：

| 列 | 含义 |
|---|---|
| `study_id` | 全局唯一 ID（如 `wos-0130` / `cnki-0056`）。**PDF 与 MD 子目录都用它命名，一一对应。** |
| `doi` | DOI（可空——中文库/学位论文常无 DOI，走手工渠道） |
| `title` | 题名 |
| `authors` | 作者（选填，辅助手工定位） |
| `year` / `venue` | 年份 / 刊物或机构 |
| `source_db` | 来源库（WoS/CNKI/ProQuest/Wanfang/VIP/Scopus/Embase/GoogleScholar/...）——决定失败后走哪条手工逐库路径 |
| `stream` | `database` / `register` / `other_methods`。**`stream=register`（注册库条目）一般无全文 PDF**，作为注册记录处理，除非有关联出版物 |
| `preferred_channel` | 建议优先渠道（枚举同白名单）——**只是提示**，你以**实际**得到 PDF 的渠道回填回执 |
| `oa_url` | 已知 OA 直链（可空） |
| `notes` | 备注 |

### 1.2 下载策略 `download_policy.yaml`
承载生成期一次性决策。你必须读并遵守的关键字段：
- `allow_scihub`（见 §0.2）
- `channel_whitelist`（回执 `channel` 只能取这些值）
- `downloader.tier`（用哪个下载器：`paper-downloader-portable` / `third-party-download-skill` / `manual-only`）
- `conversion_tier`（转换档位，默认 `Standard`）
- `delivery_root`（交付根目录，默认 `L6_fulltext_交付`）

---

## 2. 输出（交付物 = 语料目录 + 回执）

### 2.1 目录结构（铁律，回执与下游消费都据此）
```
<delivery_root>/                      # 默认 L6_fulltext_交付/
  01_原始PDF/
    <study_id>.pdf                    # 每篇一个原始 PDF
  02_全文MD/
    <study_id>/
      <study_id>.md                   # 转换后的干净全文（标题层级 + HTML 表格 + LaTeX 公式）
      images/                         # 该文引用到的图/表截图（可选）
      anchors.json                    # ★页码锚点（见 Step E；缺它=页级锚点丢失，消费面降级）
    00_文献清单与使用说明.md            # 人读回执（见 §3 / FULLTEXT-RECEIPT-FORMAT）
    fulltext_receipt.csv              # ★机读回执（验收脚本 validate_fulltext 直接解析）
```
**命名铁律**：`<study_id>` 全局唯一；`01_原始PDF/<id>.pdf` 与 `02_全文MD/<id>/<id>.md` 同名一一对应；MD 子目录名 = 文件名 stem = `study_id`。

### 2.2 回执（两份，格式见 §3）
- `00_文献清单与使用说明.md` —— 人读回执（顶部人话摘要 + 每篇一行表 + 数据完整性须知）。
- `fulltext_receipt.csv` —— 机读回执（严格列，供 `validate_fulltext.py` 校验；列同 §3.2）。

---

## 3. 回执格式（权威契约 = `meta-analysis/references/FULLTEXT-RECEIPT-FORMAT.md`）

回执两份内容一致、序列化不同。核心字段（**零新发明，两份用同一套列名**）：

`record_id, status, channel, pdf_path, md_path, anchors, md_quality, fail_reason`

| 字段 | 取值 |
|---|---|
| `record_id` | = `study_id` |
| `status` | `got` / `failed` / `skipped` |
| `channel` | 白名单枚举之一；Sci-Hub 得到的必标 `scihub` |
| `pdf_path` | `01_原始PDF/<id>.pdf` 或 空（失败时） |
| `md_path` | `02_全文MD/<id>/<id>.md` 或 空 |
| `anchors` | `02_全文MD/<id>/anchors.json` 路径（首选）或 `content_list.json` 路径；未保留 → `none(降级)` |
| `md_quality` | `ok` / `flagged:<原因>` / `na`（非 got 或非单篇实证全文如注册页） |
| `fail_reason` | `status≠got` 必填（如 `paywalled; needs institutional` / `no DOI; manual not found`） |

顶部人话摘要 + 数据完整性须知（重复文件 / 非单篇实证全文如注册页·会议摘要合辑·预览·在审稿）见 §3 契约文件。

---

## 4. 环境准备（一次性；缺什么装什么）

按 `download_policy.yaml` 的 `downloader.tier` 决定用哪套：

### 4.1 下载器（tier = paper-downloader-portable，本地默认优先）
- 检查是否已装：`ls ~/.claude/skills/paper-downloader-portable/`（也可能在 `~/.codex/skills/` 等）。
- 依赖：Python 3.8+、`httpx`、`playwright`（机构浏览器兜底用）；可选 `pdfplumber`。
- 推荐设环境变量（都可选，但显著提升合法 OA 命中）：
  - `PAPER_DOWNLOADER_EMAIL`（或 `UNPAYWALL_EMAIL`）—— 填你自己的真实邮箱（Unpaywall 要求）。
  - `OPENALEX_API_KEY` —— 免费 key（openalex.org/settings/api），把 OpenAlex 从 $0.10/天 提到 $1/天。
- **若本地未装 portable** → 回退 `downloader.tier` 的 `third-party-download-skill`（G10 依赖矩阵回填的第三方 skill）或 `manual-only`（全程走 §6 手工逐库）。

### 4.2 转换器（document-to-markdown，必需）
- **先解析 skill 安装路径**（它在不同 agent 下路径不同），把 `$MINERU_SKILL_HOME` 导出一次：
  ```bash
  for _r in ~/.claude/skills ~/.codex/skills ~/.agents/skills ./.claude/skills ./.codex/skills; do
    _sh="$_r/document-to-markdown/scripts/skill_home.py"
    [ -f "$_sh" ] && { eval "$(python3 "$_sh" --bash)"; break; }
  done
  ```
  成功会打印 `Using skill install: <path>`。找不到就手动 `export MINERU_SKILL_HOME=<含 SKILL.md 的目录>`。
- 依赖：**MinerU API token**（写入 `~/.config/mineru/token`，token 在 https://mineru.net/apiManage/account/api 获取）、Python 3.10+ `requests`、**poppler + qpdf**（`brew install poppler qpdf` / `apt install poppler-utils qpdf`）。

### 4.3 锚点脚本（保页码锚点用，随本项目附带）
- `systematic-review/scripts/derive_anchors.py`（**只读引用，直接跑，不改它**）。用于从 MinerU 的 `content_list.json` 派生 `anchors.json`。

> **Skill 使用纪律**：若你是 CC/Codex session，动手前先用 Skill 工具**显式加载** `paper-downloader-portable` 与 `document-to-markdown`（不存在"加载不了"的情况）。

---

## 5. 流程（逐篇：下载 → 转换 → 保锚点 → 回执）

### Step A —— 准备工作区
建交付目录：
```bash
mkdir -p <delivery_root>/01_原始PDF <delivery_root>/02_全文MD
```
从 `download_list.csv` 分出：有 DOI 的（走自动下载）/ 无 DOI 的（直接进手工逐库 §6）/ `stream=register`（一般不下 PDF，回执记 `status=skipped`, `md_quality=na`，除非有关联出版物）。

### Step B —— 批量下载（有 DOI 的）
按 `allow_scihub` 分流。**渠道可追溯 = 本步的第一目标。**

**情形①：`allow_scihub: false`（单遍，禁 Sci-Hub）**
```bash
python3 <paper-downloader>/scripts/scihub_downloader.py <delivery_root>/01_原始PDF \
  --no-scihub <doi1> <doi2> ...
# 机构访问：先启一个带调试端口、已登录机构的 Chrome，再 attach（不碰订阅墙技术，只复用你已登录的会话）：
#   '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' --remote-debugging-port=9222 --user-data-dir="$HOME/.paper-downloader-cdp-chrome"
#   然后加 --cdp-endpoint http://127.0.0.1:9222
```
下载器解析顺序 = 合法 OA → 发布方/DOI HTTP（校园订阅网络命中即机构订阅）→ Playwright 机构浏览器。据实际成功的阶段把 `channel` 归类：OA 库 → `oa_repository`/`unpaywall`；发布方开放直达 → `publisher_oa`；订阅网络/机构浏览器命中 → `institutional`。失败项落 `<out>/failed.md`，转 §6。

**情形②：`allow_scihub: true`（两遍法 —— 保证 Sci-Hub 可追溯，修复 U-08）**
```bash
# 第 1 遍：先跑非 Sci-Hub 全渠道 → 这批 channel 明确是 OA/发布方/机构
python3 <paper-downloader>/scripts/scihub_downloader.py <delivery_root>/01_原始PDF \
  --no-scihub <所有 doi>
# 第 2 遍：只对第 1 遍仍失败的 DOI，用 Sci-Hub 兜底重试
python3 <paper-downloader>/scripts/scihub_downloader.py <delivery_root>/01_原始PDF \
  --scihub-mirror <policy.scihub_mirror 或省略用默认> <剩余失败 doi>
# → 凡第 2 遍才拿到的，channel 一律记 scihub（无歧义），并在回执如实披露。
```
> 两遍法把实战里 `method="doi-pipeline/OA-scihub"` 那种"OA 与 Sci-Hub 混成一坨、事后分不清"的病根根除——每篇的来源在构造上就可判定。

### Step C —— 失败项转手工逐库（见 §6），无 DOI 项直接从这里开始

### Step D —— 每篇下完，转成 Markdown（PDF → MD）
**一条原子命令**（`convert.py` 内部自己跑完整链：路由→切分→MinerU OCR→合并→清理→删装饰图→分标题层级→qc）：
```bash
python3 "$MINERU_SKILL_HOME/scripts/convert.py" "<delivery_root>/01_原始PDF/<id>.pdf" \
  --out-dir "<delivery_root>/02_全文MD/<id>"
```
- **加密 PDF（CNKI/万方常带打印权限加密）**：先 `qpdf --decrypt in.pdf out.pdf` 再转（`convert.py` 的预检会给出该命令）。
- **不要**手动跑 `convert.py` 的子脚本、**不要**把管线步骤拆成并行 Bash 调用——`convert.py` 是唯一入口，它内部按依赖链跑。失败就**原样重跑同一条命令**（会断点续跑）。
- 输出：`<id>/<id>.md` + `images/`（OCR 路径下：标题 `#`/`##`，表格 HTML `<table>`，公式 LaTeX）。

### Step E —— ★保留页码锚点（实战漏掉的一步，本包硬性补齐）
`convert.py` 跑完后，MinerU 的 `content_list.json`（每块带页号 `page_idx` + 表体 HTML）**存活**在工作目录里，但干净 `.md` 把页号丢了。**必须**把锚点抽出来一并交付，否则"按锚点回 PDF 关键页"的消费面降级。

```bash
# content_list.json 存活位置（convert.py 从不删 _work/）：
#   <delivery_root>/02_全文MD/<id>/_work/mineru/results/<part-stem>/content_list.json
CL=$(ls <delivery_root>/02_全文MD/<id>/_work/mineru/results/*/content_list.json | head -1)
python3 <本项目>/skills/systematic-review/scripts/derive_anchors.py \
  --content-list "$CL" --study-id <id> \
  --out "<delivery_root>/02_全文MD/<id>/anchors.json"
```
- **大文件（>200 页）被切分**：每个 part 有自己的 `content_list.json`（`results/<..._pX-Y>/`），且每 part 页号从 0 重起。对每个 part 跑 `derive_anchors.py` 时加 `--part-offset <前面所有 part 的累计页数>`，再把各 part 的 anchors 合并（见 `derive_anchors.py` docstring 陷阱③）。
- **诚实边界**（写死，不许说"已解决"）：`derive_anchors.py` 只给 **per-table（表号+页号）+ per-page** 锚点；**逐统计量的行级页锚拿不到**（MinerU 把表当整块）。这已满足"p.6 Table 2 一键定位"。
- **兜底**：若确实无法产出 `anchors.json`，至少把 `content_list.json` 复制进 `<id>/` 一并交付（回执 `anchors` 填该路径）。两者都无 → `anchors=none(降级)`，并在回执须知里点出"该篇页级锚点不可派生"。

### Step F —— 回填回执
每篇写一行 `fulltext_receipt.csv` + 汇总进 `00_文献清单与使用说明.md`（格式见 §3 与契约文件）。`md_quality`：转换正常填 `ok`；转换器 qc 有软警告或你目视发现问题填 `flagged:<原因>`；注册页/无数据类填 `na`。

---

## 6. 手工逐库指引（失败项 / 无 DOI；纯合法渠道，零绕墙技术）

对下载器拿不到的，按 `source_db` 走合法渠道。**只讲"从哪进"，不讲任何绕订阅墙手段。**

| source_db | 合法获取路径 |
|---|---|
| WoS / Scopus / Embase（英文期刊） | 机构订阅（图书馆 VPN / 已登录机构浏览器 attach）→ 发布方站点下载；或 OA 仓储（PMC/Europe PMC/预印本）；或 Google Scholar 的 OA 副本链接；仍无 → 馆际互借 / 向作者索取 |
| CNKI / 万方 / 维普（中文库） | 机构订阅访问 → **浏览器触发下载** PDF → 用 `paper-downloader-portable` 的 `scan_download_folder.py` 归档进库（CNKI 常带打印加密，转换前 `qpdf --decrypt`） |
| ProQuest（学位论文） | 机构 ProQuest Dissertations 订阅 → 下载完整版（注意区分"预览/水印版"，预览非完整全文，回执须知里标出） |
| 注册库（OSF/ClinicalTrials/ICTRP/PROSPERO/ChiCTR） | `stream=register`，一般作为**注册记录**登记，无全文 PDF；若有关联出版物则按其 DOI 走上面的路径 |

失败到底（合法渠道均不可得）：`status=failed`，`fail_reason` 如实写（如 `paywalled; institutional unavailable` / `no DOI; manual not found` / `source 503`）。这些进主 session 的 PRISMA "full text unavailable" 记录，不影响你的交付合规。

---

## 7. 收尾自查（返回前逐条过一遍）

- [ ] 每个 `status=got` 行：`01_原始PDF/<id>.pdf`、`02_全文MD/<id>/<id>.md` 都在，且 `<id>` 一一对应、子目录名=文件名 stem。
- [ ] 每个 got 行：`anchors.json`（或 content_list.json）已交付；否则 `anchors=none(降级)` 且须知里点出。
- [ ] 每个 `status≠got` 行：`fail_reason` 非空。
- [ ] 所有 `channel` 值都在 `channel_whitelist` 内；`allow_scihub:false` 时**无** `channel=scihub`；`true` 时每篇 Sci-Hub 来源都标了 `scihub`。
- [ ] 两份回执（`00_文献清单与使用说明.md` + `fulltext_receipt.csv`）都在，字段一致，顶部有人话摘要，数据完整性须知覆盖了重复文件/非单篇实证全文。
- [ ] 全程无任何绕订阅墙的技术内容。

交付即完成——主 session 会跑 `validate_fulltext.py` 校验你的回执与语料，不合格会被挡在消费面之前。
