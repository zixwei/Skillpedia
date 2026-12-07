# 契约① —— PRISMA counts YAML 规格（`prisma_flow.py` 输入）

> **职责一句话**：PRISMA 2020 流程图的**人可审计数输入契约** —— 把综述各阶段计数写成一份可读 YAML，
> `prisma_flow.py` 校验后**薄映射**到官方 `PRISMA2020` R 包的 34 键模板，直出 PNG+PDF。
>
> **权威**：本契约 = 官方 `PRISMA2020` (v1.1.4) `PRISMA_data` 期望字段的**人可审薄映射层**。
> 结构真源在官方模板（`system.file("extdata","PRISMA.csv", package="PRISMA2020")`，34 行）；
> 本契约只规定 YAML 字段 → 哪个官方 `data` 键，**不重造** PRISMA 长相（R4：装着官方工具不手刻仿品）。
>
> **语义复用**（G6 handoff §7 接线）：沿用 `systematic-review/references/request-pack-search/request.template.yaml`
> 的 `databases` / `other_methods` 二分 + `type` 词表（`registry|citation_chasing|hand_search|grey_lit|contact_authors`），
> 并按 PRISMA 2020 补 `registers`（主流"databases and registers"框）。**同一语义不造两套字段。**

---

## 0. 渲染 & 退出码

```bash
python3 skills/meta-analysis/scripts/plots/prisma_flow.py \
        --counts <prisma_counts.yaml> --out <stem> \
        [--width single|double] [--warn-only] [--keep-intermediate]
```

| 码 | 含义 | `--warn-only` |
|---|---|---|
| `0` | 渲染成功 + QC 全绿（`<stem>.png` + `<stem>.pdf`） | — |
| `1` | 输入/契约错（YAML 缺失/畸形 / **缺列归属声明** / 聚合数缺失 / R 端错） | 否（硬 fail） |
| `2` | QC 断言失败（缺元素 / 平行流违约 / 版式宽偏 / **标签纪律**） | 是（降 WARN→0，仍出图） |
| `3` | 空（无任何 identification 计数） | 否 |

QC fail（码 2，非 `--warn-only`）时**不落盘**——不带伤交付（治 Fig6 哲学）。

---

## 1. 三源类目 + 列归属显式声明（I-4 + R5 M5b）

PRISMA 2020 有**两条 identification 流**：

- **主流左列**（"databases and registers"）：`databases` + `registers`（同框分格计数）。
- **平行右列**（"other methods"）：`other_methods` —— **只在 "Studies included in review" 汇合**，
  **绝不接** Records screened（治实战 Fig1 病根：265 条 other-methods 被错误汇入主流筛选）。

**列归属是上游的刻意裁定，必须显式声明**（否则 `prisma_flow.py` exit 1）：

```yaml
column_attribution:
  declared: true          # 缺此或非 true → exit 1
  other_folded_into_screened: true   # 可选（M1）：披露"other-methods 计数已折入 records_screened"
                                      # （如实战：dedup/screened 据 db+reg+other 算，未单独追踪 other
                                      #  检索链）。声明后 M1 主流链对账把"screened 超出主流链恰好=
                                      #  other_total"降为 WARN（诚实反映已知局限）；**不声明**则该折入
                                      #  特征硬 fail（拦未披露/意外折入=实战 Fig1 病根）。默认 false。
  notes:                  # 暴露边界选择（人审卡据此审）
    - "ProQuest → other_methods：数据库平台，R5 M5b 建议 databases；本次沿实战归属以保聚合数自洽。"
```

**M1 主流链算术对账**（`_reconcile_screened`）：`records_screened` 须与主流链
`database_results + register_results − duplicates − excluded_automatic − excluded_other` 自洽，
且 other-methods 计数**不折入**该链。可导出时硬对账，字段不足降 WARN（不假装硬证）。检测到
"screened 超出主流链恰好 = other_total"（折入特征）：已 `other_folded_into_screened: true` 披露→WARN，
未披露→**exit 2**（治实战 Fig1 病根：265 条 other 错误汇入 Records screened）。此门替代旧
`slot_sum == other_total` 的**构造性恒真假门**（两者同源、对折入结构性失明）。

**为什么强制**：每源归 databases / registers / other_methods 会改变流程图结构与聚合口径
（如 ProQuest 是数据库平台，R5 M5b 建议归 databases）。渲染器**不许替上游猜列**——上游声明 + 人审卡暴露。

---

## 2. YAML 结构（字段全表）

```yaml
column_attribution: {declared: true, notes: [...]}     # 必填（I-4）；可选 other_folded_into_screened（M1，见 §1）

# ── 主流左列 ──────────────────────────────────────────
databases:                       # 主流；缺 databases 且缺 registers → exit 1
  total: 26420                   # 上游给定（只填不算 I-2）；省略则由 sources 求和（纯显示聚合 + WARN）
  sources:                       # PRISMA-S 各库单列计数（→ 展开为 database_specific_results）
    - {source: "Web of Science", n: 17165}
    - {source: "Automated sources", n: 4535}
registers:                       # 主流，与 databases 同框（PRISMA 2020：registers 属主流，非 other-methods）
  total: 115
  sources:
    - {source: "OSF", n: 89}

# ── 平行右列（省略整节 = 单列变体）───────────────────────
other_methods:                   # ≤3 源（官方平行列仅 3 槽）；>3 → exit 1（上游须聚合）
  - {source: "ProQuest dissertations", n: 185, type: grey_lit, note: "...", slot: website_results}
  - {source: "Google Scholar",         n: 80,  type: citation_chasing}
  #  type ∈ G6 词表（advisory 元数据，不改渲染）；slot 可显式指定
  #  （website_results|organisation_results|citations_results），默认按列表序=显示序。

# ── 聚合数（全部上游给定，渲染器只填不算 I-2）────────────
identification:
  duplicates: 3174
  excluded_automatic: null       # null → 隐藏该行（如实战无"筛选前自动标记"步）
  excluded_other: null
screening:
  records_screened: 23626
  records_excluded: 23523        # 纯计数；或 [{reason, n}, ...] 带原因
  dbr_sought: 103
  dbr_notretrieved: 7
eligibility:
  dbr_assessed: 96
  dbr_excluded:                  # [{reason, n}, ...]（reason 文本不得含 ';' '，'）
    - {reason: "Outcome not an ED index or ineligible ...", n: 62}
other_flow:                      # 平行右列中段（无独立记录 → null → 官方缺格留空，不编造）
  other_sought: null
  other_assessed: null
  other_excluded: null           # 或 [{reason, n}, ...]

# ── 汇合 + MA 子集 ──────────────────────────────────────
included:
  total_studies: 28              # 必填 → Studies included 汇合框
  total_reports: 28
  total_studies_ma: 22           # 在场 → 触发 "Total studies in meta-analysis" 子集框
  total_reports_ma: 22
  label: "Studies included in review"   # 可选，覆盖汇合框标题（默认此值）

options:
  detail_databases: true         # 展开各库单列计数（默认：有 sources 即 true）
  detail_registers: true
  single_column: false           # true → 强制单列变体（忽略 other_methods）
```

---

## 3. 契约 = 官方 34 键的薄映射（YAML 字段 → `data` 键）

| YAML 字段 | → 官方 `data` 键 | 说明 |
|---|---|---|
| `databases.total` | `database_results` | 主流库总数 |
| `databases.sources[]` | `database_specific_results` | `"src, n; …"`（`detail_databases=true` 展开） |
| `registers.total` | `register_results` | 主流注册库总数（同框） |
| `registers.sources[]` | `register_specific_results` | 同上 |
| `identification.duplicates` | `duplicates` | 筛选前去重 |
| `identification.excluded_automatic` | `excluded_automatic` | `null`→NA 隐藏 |
| `identification.excluded_other` | `excluded_other` | `null`→NA 隐藏 |
| `other_methods[i].source/n` | `website_results` / `organisation_results` / `citations_results` | 三槽按列表序（或 `slot`）；`source`→槽标签，未用槽→NA 隐藏 |
| `screening.records_screened` | `records_screened` | |
| `screening.records_excluded` | `records_excluded` | 数或 `[{reason,n}]` |
| `screening.dbr_sought` | `dbr_sought_reports` | |
| `screening.dbr_notretrieved` | `dbr_notretrieved_reports` | |
| `eligibility.dbr_assessed` | `dbr_assessed` | |
| `eligibility.dbr_excluded` | `dbr_excluded` | `[{reason,n}]`→`"reason, n; …"` |
| `other_flow.other_sought/…` | `other_sought_reports` / `other_notretrieved_reports` / `other_assessed` / `other_excluded` | 平行中段；`null`→NA |
| `included.total_studies` | `new_studies` **+** `total_studies` | previous=FALSE → `new_studies` 驱动汇合框 |
| `included.total_reports` | `new_reports` **+** `total_reports` | |
| `included.total_studies_ma` | `total_studies_ma` | 在场 → `meta_analysis=TRUE` |
| `included.total_reports_ma` | `total_reports_ma` | |
| （恒关） | `previous_studies` / `previous_reports` | 本管线非更新型 → NA |

**渲染标志**（`prisma_flow.py` 从 YAML 推）：`other = 有 other_methods 且非 single_column`；
`meta = 有 total_studies_ma`；`detail_databases/registers = options 或有 sources`。

---

## 4. 单列变体（I-4）

`other_methods` 整节省略（或 `options.single_column: true`）→ `PRISMA_flowdiagram(other=FALSE)` 出**官方单列模板**
（无 other-methods 右列，无空平行列）。见 `tests/fixtures/prisma_counts_singlecol.yaml`。

---

## 5. 只填不算（I-2）红线

- **聚合数**（screened / dedup / excluded / sought / assessed / included）全部**上游给定**，渲染器**绝不重算**。
- `total` 若上游给定则以其为准；未给才由 `sources` 求和（**纯显示聚合**，非统计重算），且对 `sum ≠ total` 打 WARN（透明不改数）。
- 平行列中段无独立记录 → `null` → 官方缺格留空（渲染 `(n = NA)` = 诚实"未单独追踪"），**不编造**。

---

## 6. QC 断言（PRISMA 适用子集）

| # | 断言 | 治 |
|---|---|---|
| 3 | 必需元素在场（included 汇合框 / 主流各框 / 双列则平行流各框） | 缺框即 fail |
| 10 | 平行流**结构在场**（平行列/链装配到位） | I-4；箭头拓扑"仅 included 汇合"由官方模板**结构性保证**（非本门证，主 Agent 目验 PNG） |
| 10b | **records_screened 主流链算术对账**（=db+reg−dup−exc，other 不折入；未披露折入→fail、披露→WARN） | **M1**：实战 Fig1 病根；替旧 `slot_sum==other_total` 构造性恒真假门 |
| 4 | 图幅=版式宽（解析 R 出 PNG 真实像素宽：single≈1039 / double≈2126，±4px） | 版式 |
| 4b | **落盘 PNG 非空白/非平面**（nonwhite + 方差双阈值） | **M5**：拦 R 端静默出空白/纯色图（RoB 有此门，PRISMA 补齐） |
| 5 | 标签纪律（box 文本禁 `[A-Za-z]{2,}[-_:]\d{3,}` 等内部记法，含大写 `WOS-0491`） | I-7 实战泄漏 wos-0491/cnki-0219；**M6** 加 IGNORECASE + `_`/`:` 变体 |
| — | `legend_disjoint` / `weight_area` = **N/A**（PRISMA 无图例/无权重数据点，诚实标注不假跑） | — |

> **诚实边界（M1）**：QC 门**不**证明整张流程图箭头拓扑正确——那是官方 PRISMA2020 模板 + 主 Agent 目验渲染
> PNG 的职责。门只核**计数落位自洽**（screened 对账）+ **结构在场**（平行列/链），不越权宣称"证明了平行流"。

---

## 7. 环境依赖

R + `PRISMA2020` (≥1.1.4) + `DiagrammeRsvg` + `rsvg`（PNG/PDF 导出经 SVG）。缺 R/包 → exit 1（诚实报错）。

---

## SSOT-INDEX 登记提示（主 Agent Phase 3 登记，勿自行改 resolver）

- **契约名**：`prisma-flow-contract.md`（住 `meta-analysis/references/`）。
- **一句话职责**：PRISMA 2020 流程图的人可审 counts YAML 输入契约 → 薄映射官方 `PRISMA2020` 34 键。
- **消费方**：`meta-analysis/scripts/plots/prisma_flow.py`（L11 渲染）。
- 主 Agent 请在 `review-methodology-foundations/references/SSOT-INDEX.md` §A 加此行 + 覆盖计数 +1（G7 两契约共 +2：60→62）。
