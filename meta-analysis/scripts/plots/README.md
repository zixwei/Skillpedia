# ma-plots —— 元分析固定渲染器（`meta-analysis/scripts/plots/`）

> 治实战 6 图翻车根因（SubAgent 现场写 500 行 matplotlib + 无 QC 门，Fig6 图例压数据点带伤交付）。
> 治法同审核卡哲学：**固定渲染器 + QC 断言 exit≠0**。SubAgent 不再写渲染代码，只跑固定命令；
> QC 断言在渲染后逐像素/逐契约核对，任一不过即阻断（默认不落盘，不带伤交付）。
>
> 本 README = **G9 命令行签名登记源**（Phase 1 建 funnel；forest/prisma/rob 由 Phase 2 追加）。

## 退出码契约（全渲染器统一，对齐 `ingest_search_exports.py` 0/1/2/3）

| 码 | 含义 | `--warn-only` 是否降级 |
|---|---|---|
| `0` | 渲染成功 + QC 全绿（PDF+PNG 已落盘） | — |
| `1` | 输入/契约错（CSV 缺失 / 缺必需列 / 数值畸形 / 命名违约） | **否**（硬 fail） |
| `2` | QC 断言失败（图例压数据 / 缺元素 / 版式宽偏 / 标签纪律 / 权重-面积……） | 是（降 WARN→0，仍出图） |
| `3` | 空（无 per-study 数据行） | 否 |

QC fail（码 2，非 `--warn-only`）时**不落盘**——避免带伤图进入交付面。

## 共享底座（`_` 前缀私有模块；Phase 2 三渲染器均 import）

| 模块 | 职责 |
|---|---|
| `_style.py` | ssci_style 解析器（env `SSCI_PLOTS_SCRIPTS` → 同级 `skills/ssci-plots/scripts` → 内联降级底座）。暴露 `get_style()`（四键 `apply_style/get_palette/NEUTRAL/save_figure`）+ `STYLE_SOURCE`（`'ssci'`\|`'fallback'`）。生产代码 0 处硬编码路径（I-8）。 |
| `_readers.py` | 输入读取器（`read_funnel_csv` / `read_forest_csv` / `read_pooled` / `read_labels` / `read_prisma_yaml`）。**只读不算**（I-2）。异常：`ContractError`→exit 1；`EmptyError`→exit 3。**注**：不能命名 `_io.py`——`_io` 是 CPython 内置模块，`import _io` 会拿到 C 内置而非本文件（spec §2 原列 `_io.py` 属陷阱，已改名）。 |
| `_qc.py` | 共享 QC 断言（exit≠0 心脏）：`assert_legend_disjoint`（旗舰，治 Fig6）/ `assert_rows_present` / `assert_required_elements` / `assert_width`(+`_preset`) / `assert_label_discipline` / `assert_weight_area_monotone`(forest)。`class QCFailure` + `WIDTH_PRESETS`。断言用**渲染后真实 bbox**，非估算。 |

## funnel.py —— contour-enhanced 漏斗图

```
python3 funnel.py --data <funnel.csv> --pooled <funnel_pooled.csv> --out <stem> \
                  [--labels <labels.csv>] [--width single|double] \
                  [--xlabel "..."] [--contours 90,95,99] [--warn-only]
```

| 参数 | 必需 | 默认 | 说明 |
|---|---|---|---|
| `--data` | 是 | — | funnel per-study CSV，契约列 `study,es,sei`（I-1，不许动） |
| `--pooled` | 是 | — | funnel pooled 侧车，契约列 `pooled,egger_intercept,egger_p,k`（**只读不算**） |
| `--out` | 是 | — | 输出 stem（双出 `<stem>.pdf` + `<stem>.png`@600DPI） |
| `--labels` | 否 | 无 | labels CSV（`study_id→display`）；提供则受标签纪律 QC 约束（I-7） |
| `--width` | 否 | `double` | 版式宽：`single`(85–90 mm) / `double`(180 mm) |
| `--xlabel` | 否 | `Effect size (Hedges' g)` | x 轴标签 |
| `--contours` | 否 | `90,95,99` | 显著等高线置信水平（逗号分隔），z 由 `statistics.NormalDist` 反解 |
| `--warn-only` | 否 | off | QC 断言失败降 WARN→exit 0（知情后仍出图） |

**元素**：study 散点（SE 倒轴）+ null(0) 虚点线 + pooled 竖实线 + pseudo 95% CI 漏斗（pooled±1.96·SE 虚线）
+ 限带显著等高线（metafor 式：仅 `.05<p<.10`/`.01<p<.05` 两带着灰，`p<.01` 外区留白**不铺满**）
+ Egger inline 注记（`b0,p,k` 取自侧车，不重算）。合并图例**外置右侧预留边距**（QC 保证不压数据）。

**funnel QC 集**：`legend_disjoint` + `rows_present` + `required_elements`(pooled 线/pseudo-CI/≥1 contour
**band**——S2：核**实际创建的 band artist**，`--contours 95` 单水平零 band 会 fail，非旧 `len(zs)>=1` 恒真)
+ `width`(设计画布版式) + `label_discipline`（仅扫 `--labels` 提供的显示标签——漏斗图不逐点画 study 标签,
无 `--labels` 时无标签上图，不扫原始内部 id）+ **落盘 PNG 像素下限**（S3，post-save：`bbox_inches=tight`
后落盘 px 宽内容相关，核绝对下限拦"tight 坍缩成极小件"，不误伤合法裁剪）。

## forest.py —— 森林图（统计载荷最重；对齐 metafor::forest 布局）

```
python3 forest.py --data <forest.csv> --pooled <forest_pooled.csv> --out <stem> \
                  [--labels <labels.csv>] [--pi lo,hi] [--subgroup-col NAME] \
                  [--ilab n_int,n_ctrl] [--width single|double] \
                  [--favours "Favours control|Favours intervention"] \
                  [--xlabel "Hedges' g"] [--model-label "RE model (REML, HKSJ)"] \
                  [--note "..."] [--warn-only]
```

| 参数 | 必需 | 默认 | 说明 |
|---|---|---|---|
| `--data` | 是 | — | forest per-study CSV，契约列 `study,es,ci_lo,ci_hi,weight`（I-1；可选 `n_int,n_ctrl,subgroup`，缺列省略） |
| `--pooled` | 是 | — | forest pooled 侧车，契约列 `es_overall,ci_lb,ci_ub,I2,Q,Qp,tau2`（**只读不算**；可选 `pi_lb,pi_ub`；子组模式加可选 `subgroup` 列 + 多行=每子组小计，overall 行 subgroup 空/首行） |
| `--out` | 是 | — | 输出 stem（双出 `<stem>.pdf` + `<stem>.png`@600DPI） |
| `--labels` | 否 | 无 | labels CSV（`study_id→display`）；per-study 标签**真上图**，受标签纪律 QC 约束（I-7）。内部 id（`cnki-0084` 等）不传 `--labels` 会被 `label_discipline` 拦——需给规范作者-年份 |
| `--pi` | 否 | 无 | 预测区间 `lo,hi`（穿 overall 菱形；亦可由侧车 `pi_lb/pi_ub` 提供） |
| `--subgroup-col` | 否 | 无 | 子组列名（启用分隔 + 每子组小计菱形；小计 es/ci 走 `--pooled` 多行，只读不算） |
| `--ilab` | 否 | 无 | 额外数据列名，逗号分隔（如 `n_int,n_ctrl`，metafor `ilab=` 风格）；缺列则 WARN + 省略（向后兼容） |
| `--width` | 否 | `double` | 版式宽：`single`(85–90 mm) / `double`(180 mm) |
| `--favours` | 否 | 无 | 方向标注 `"左\|右"`（无 `\|` 则整串作右侧）；置于 x 轴下方双向箭头 |
| `--xlabel` | 否 | `Effect size (Hedges' g)` | x 轴标签 |
| `--model-label` | 否 | `RE model` | pooled 行左侧模型标签 |
| `--note` | 否 | 无 | 图注 Note（gap/不确定信息写此，勿上坐标标签） |
| `--warn-only` | 否 | off | QC 断言失败降 WARN→exit 0（知情后仍出图） |

**元素**（对齐 metafor::forest）：study 标签（左对齐）｜可选 ilab 数据列（右对齐）｜权重方块
（`marker='s'`，面积 `s=clip(1800·w, 45, 400)` pt²，∝权重有界缩放，治「4.9% vs 12.1% 同大」）+ CI 须端帽
｜零线（x=0 虚线）+ pooled 参考点线｜`g [95% CI]` + `Weight`(%) 右对齐数值列｜pooled/子组小计菱形
（span ci_lb..ci_ub，中心 es_overall，**只读不算**）+ 可选 PI 虚线穿菱形 + favours 双向 + 异质性 Note
（APA：*Q*/*I*² 斜、*τ* 不斜）。图高随行数动态（多行不挤方块）。

**forest QC 集**（8 断言）：`legend_disjoint`（forest 无图例→no-op）+ `labels_clear_of_plot`
（旗舰：study 标签不得侵入绘图区，治超长研究名压方块/CI，§7 负例 B）+ `rows_present`（输入全在场，子组
小计/pooled 另计）+ `required_elements`(diamond/零线/异质性 Note) + `width`(版式) + `label_discipline`
（扫最终渲染 per-study 标签，§7 负例 C）+ `weight_area_monotone`(α=0.7，面积-权重单调+对比度下限；**reader 已第一道防线拒非正/非有限权重**，
M4)
+ `pi_through_diamond`(若有 PI)
+ **落盘 PNG 像素下限**（S3，post-save：核落盘件绝对下限，防 tight 坍缩成极小件）。

## prisma_flow.py —— PRISMA 2020 流程图（薄 CLI 包装官方 `PRISMA2020` R 包）

```
python3 prisma_flow.py --counts <prisma_counts.yaml> --out <stem> \
                       [--width single|double] [--warn-only] [--keep-intermediate]
```

| 参数 | 必需 | 默认 | 说明 |
|---|---|---|---|
| `--counts` | 是 | — | PRISMA counts YAML（契约 `meta-analysis/references/prisma-flow-contract.md`） |
| `--out` | 是 | — | 输出 stem（双出 `<stem>.png` + `<stem>.pdf`） |
| `--width` | 否 | `double` | 版式宽：`single`(≈88mm/1039px) / `double`(≈180mm/2126px) |
| `--warn-only` | 否 | off | QC 断言失败降 WARN→exit 0（知情后仍出图） |
| `--keep-intermediate` | 否 | off | 保留中间 overrides CSV 于 `<out>.prisma_overrides.csv`（审计留痕：哪计数落哪官方键） |

**引擎**：官方 `PRISMA2020`（`PRISMA_data → PRISMA_flowdiagram → PRISMA_save`，经 `DiagrammeRsvg`+`rsvg` 出 PNG/PDF），
经 `_prisma_render.R` 调用。**只填不算**（I-2）：聚合数上游给定，Python 零加工。**平行流**（I-4）：`other_methods`
是平行右列，**仅在 Studies-included 汇合**，不接 records_screened（治实战 Fig1 病根）；整节省略 → 官方单列变体。

**prisma QC 集**（PRISMA 适用子集）：`required_elements`（included 汇合框/主流各框/双列则平行流各框）
+ **`parallel_merge_unique`**（断言 10：平行列/链**结构在场**——箭头拓扑"仅 included 汇合"由官方
PRISMA2020 模板**结构性保证**，非本门证；主 Agent 亲验渲染 PNG 目验）
+ **`screened_reconcile`**（断言 10b / M1：records_screened = db+reg−dup−exc 主流链**算术对账**，
other **不折入**；未披露折入→fail、`column_attribution.other_folded_into_screened: true` 披露→WARN。
替旧构造性恒真的假门——旧版核 `slot_sum==other_total` 两者同源恒真，对"other 折入 screened"失明）
+ `width`（解析 R 出 PNG 真实像素宽）
+ **`png_nonblank`**（断言 4b / M5：nonwhite + 方差双阈值，拦 R 端静默出空白/纯色图）
+ `label_discipline`（box 文本禁 `wos-0491`/`WOS-0491` 式内部 ID，治实战 Fig1 泄漏）。
`legend_disjoint` / `weight_area` = **N/A**（PRISMA 无图例/无权重数据点，诚实标注不假跑）。

> **诚实边界（M1）**：QC 门**不**证明整张流程图箭头拓扑正确——那是官方 PRISMA2020 模板职责 + 主
> Agent 目验渲染 PNG。QC 门只核**计数落位自洽**（screened 对账）+ **结构在场**（平行列/链）。

依赖：R + `PRISMA2020`(≥1.1.4) + `DiagrammeRsvg` + `rsvg`；缺 R → exit 1（诚实报错）。

## rob_traffic.py —— RoB 交通灯 / 加权占比条图（薄 CLI 包装官方 `robvis` R 包）

```
python3 rob_traffic.py --data <rob_domains.csv> --out <stem> \
                       [--labels <labels.csv>] [--tool rob2|robins|both] \
                       [--weights-from <cell>|none] [--summary-bar] \
                       [--width single|double] [--warn-only]
```

| 参数 | 必需 | 默认 | 说明 |
|---|---|---|---|
| `--data` | 是 | — | RoB domains CSV（契约 `meta-analysis/references/rob-figure-contract.md`；列 `study_id,tool,D1..D5[,D6,D7],overall[,weight_<cell>...]`） |
| `--out` | 是 | — | 输出 stem（双出 `<stem>.pdf` + `<stem>.png`） |
| `--labels` | 否 | 无 | labels CSV（`study_id→display`）；**强烈推荐**——内部 ID 当显示标签会被 `label_discipline` 拦（I-7） |
| `--tool` | 否 | `both` | 渲哪个工具：`rob2`(D1-D5)/`robins`(D1-D7)/`both`（两 tool 双面板 + 共享图例，治 Fig6 的那层） |
| `--weights-from` | 否 | `none` | 加权 summary bar 的权重列 cell（如 `NED`/`PED`/`RDEES`）；`none`=未加权（**禁静默混权** I-5） |
| `--summary-bar` | 否 | off | 出 robvis 加权/未加权占比条图（而非交通灯） |
| `--width` | 否 | `double` | 版式宽：`single`(85–90 mm) / `double`(180 mm) |
| `--warn-only` | 否 | off | QC 断言失败降 WARN→exit 0（知情后仍出图） |

**引擎**：官方 `robvis`（`rob_traffic_light` 每 tool 一面板 / `rob_summary` 占比条），经 `_rob_render.R` 调用
（去 robvis 自带图例 + 水平 study 标签 + 去 caption；robvis quirk：`quiet=TRUE` 会吞返回值，须 `quiet=FALSE`）。
**只读不算**（I-2）：判级/Overall 取自 CSV（Overall = 上游仲裁后 final），渲染器绝不重算。**双面板 + 共享图例**
在 Python 侧 matplotlib 组合（imshow 面板 PNG + proxy-artist 图例）——正是 Fig6 病根那层；判级→robvis 精确串
映射见契约（`Some`→`Some concerns`，`NI`→`No information`）。

**图例几何门为什么是真的**（治 Fig6：底部共享图例压 Wang 2023 末行）：共享图例放底部固定预留带，面板按每行
legible 高度自顶向下排，单面板设**每面板高度上限**（`MAX_PANEL_H_IN`≈22 行）。真实数据（RoB2 20 行 / ROBINS-I
8 行）面板止于图例带之上留间隙 → 图例与面板 image bbox **不相交** → pass（图例不压任何行）。病态输入（单面板 30
行超长名 > 上限）→ 面板溢过图例带 → `assert_legend_disjoint` 逐像素命中 → **exit 2**（负例 A 实测 11303 px² 重叠）。
诚实边界（empirical）：robvis 由 ggsave 完全控几何，超长名不改比例，故真正触发因子是行数超每面板上限（超长名附带真实性）。

**rob QC 集**：`legend_disjoint`（旗舰，治 Fig6）+ **`assert_domain_tool_match`（断言 8：RoB2 只 D1-D5+Low/Some/High；
ROBINS-I 只 D1-D7+Low/Moderate/Serious/Critical/NI；混工具 = **输入契约错 → exit 1 硬门，--warn-only 不降**，S1）**
+ **weighted bar 权重来源显式（断言 9：`--summary-bar --weights-from X` 但无 `weight_X` 列 = **输入契约错 → exit 1
硬门，--warn-only 不降**，S1；禁静默混权/禁静默降未加权）** + `rows_present`（28 篇全在场）+ `required_elements`
（每 study 每域一格 / 图例；**Overall 列信任 robvis 拓扑，非本门可独立核 → S5 删恒真键，不伪装验过**）
+ `width`（版式）+ `label_discipline`（study 标签禁内部记法，含大写 ID `WOS-0491`，M6）。渲染完整性守卫
`_assert_nonblank_png`（**nonwhite + 方差双阈值**，S4：旧只拦近白，新补拦全黑/全灰/平面纯色错图 → exit 1）。

依赖：R + `robvis`(≥0.3.1)（+ `ggplot2`）；缺 R/robvis → exit 1（诚实报错）。

## 测试

```
python3 tests/run_tests.py       # 108 用例：QC 断言正/负例 + readers 异常 + style 四键 + 双复核回归
                                 #   + funnel CLI 冒烟/负例/降级 + forest 单测（权重-面积/PI/标签重叠）
                                 #   + forest CLI（subgroup 小计菱形 / ilab 数据列 / §7 负例 B/C exit 2 / 空 3 / 缺列 1）
                                 #   + prisma CLI（实战双列/单列变体 exit 0 / 缺列归属声明·畸形·>3源 exit 1
                                 #                / 空·零总 exit 3 / box 泄漏内部 ID exit 2·warn-only 0；无 R 则 skip 渲染类）
                                 #   + rob 单测（read 契约/断言 8 域集匹配）+ rob CLI（实战双面板/单 tool exit 0
                                 #                / 负例 A 30 行图例重叠 exit 2·warn-only 0 / 域集混工具·缺权重列 exit 2
                                 #                / 无 labels 内部 ID exit 2 / 加权·未加权 summary exit 0；无 robvis 则 skip 渲染类）
```

fixtures（`tests/fixtures/`）：funnel（`funnel_synthetic.csv` + `_pooled` + `labels_wavy.csv` 波浪年负例）；
forest（`forest_subgroup.csv` + `_pooled` 子组小计；`forest_ilab.csv` + `_pooled` 数据列；
`forest_30rows_longname.csv` + `_pooled` §7 负例 B 超长名侵入绘图区；`forest_internal_notation.csv` + `_pooled`
§7 负例 C 内部记法 `~2019`）；prisma（`prisma_counts_example.yaml` 示例双列装配 + `_audit_card.md` 人审卡；
`prisma_counts_singlecol.yaml` 单列变体）；rob（`rob_domains_example.csv` 示例 28 篇装配 + `rob_labels_example.csv`
显示标签 + `rob_example_审核卡.md` 人审卡，由 `tests/assemble_example.py` 从 L8_rob+L9 生成；`rob_overlap_30rows.csv`
+ `_labels` 负例 A 图例重叠；`rob_tool_mismatch.csv` 域集混工具；`rob_noweight.csv` + `_labels` 缺权重列）。

## 样式依赖

样式经 `_style.get_style()`：优先复用 runtime `~/.claude/skills/ssci-plots/scripts/ssci_style.py`
（`apply_style/get_palette/NEUTRAL/save_figure`）；不可用则内联降级底座（APA-ish + CVD-safe，
仅字体/色降级，**布局不受影响**）。测试/非标准部署用 `export SSCI_PLOTS_SCRIPTS=<path>` 显式覆盖。
