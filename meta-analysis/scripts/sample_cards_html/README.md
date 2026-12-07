# 审核卡样张（sample_cards_html）

> S6 产出。每张 `.html` 是**自包含、可离线双击打开、可交互**的审核卡（内联 React 18.3.1 + ReactDOM + dc-runtime support.js + Geist 字体）。`.png` 是对应截图（定点渲染：1440×1024 dSF2 / headless Chromium）。
> **设计零改动证明**：这些卡用的模板 `card_template.dc.html` 的 `<x-dc>` 标记与定稿 `推理叙事_规格台账.dc.html` **字节一致**；用原始烤死数据填充时渲染结果与定稿**逐像素一致**（diff=0，见 `tests/test_s6_pixel_gate.mjs`）。

## 真实数据驱动（数字/灯/裁决来自真实脚本输出 — 北极星#2）

| 卡 | 数据来源 | 裁决 |
|---|---|---|
| `uni_danger.html` | `fixtures/sample_outputs/uni_danger.json` + `empathy_uni_danger.csv`（SP6 发表偏倚，L9.9 子集）| 阻断（2 红 PB flag）|
| `uni_clean.html` | `uni_clean.json` + CSV（SP6）| 通过（0 红；高度异质性；42 点诚实漏斗）|
| `uni_i2_92.html` | `uni_i2_92.json` + CSV（SP6）| 阻断 |
| `mv_3level.html` | `mv_3level.json` + CSV（SP6，rma.mv 三水平）| 阻断（多水平 I² 分解；红+黄混合）|
| `SP5_uni_danger.html` | `uni_danger.json`（SP5 模型+异质性，L9.4/L9.5 子集 — 与 SP6 同 fixture、不同 flag 子集）| 阻断（HET_I2_GT90 红）|
| `SP2_screening_caution.html` | `compute_kappa_icc.R` 真跑 `kappa_screening_known_coder1/2.csv` → κ=0.68 | 警示（caution 档，脚本算）|
| `SP3_calibration_pass.html` | `compute_kappa_icc.R` 真跑 `icc_extraction_known_coder1/2.csv` → ICC=0.96 | 通过（pass 档，脚本算）|

## 演示性内容（结构忠实定稿，**内容为 S6 代runtime主Agent草拟、非真实运行数据**；真实数据由 S6B 监督工作流 / S8 Pilot 接入）

| 卡 | 说明 |
|---|---|
| `SP1_search_freeze.html` | 检索冻结卡（13c §3）。裁决=种子召回硬门的纯函数（演示：Lee 2022 漏检→召回 80%→阻断）|
| `SP4_numeric_verify.html` | 数值核对+低置信卡（13c §1.2/1.3）。最难卡：左时间线分档表 + 右栏单签核判断（R14）|
| `SP7_citation_verify.html` | 引用核验卡（13c §4.2）。裁决=最差 HTTP 核验状态的纯函数（演示：2 红疑幻觉→阻断）|
| `claims_vs_data.html` | claims↔数据对照（13c §4.1）。裁决=最差匹配的纯函数 |

> 演示卡的 `sample_narratives/*.json` 顶部 `_meta` 已标注"illustrative / NOT REAL RUN DATA"。它们证明的是**同壳同设计语言能承载这些签核产物**，不是真实审核结论。

## 设计保真演示（非审核卡）

`../sample_payloads/pixel_danger_D.json` 是把定稿原始烤死值逐字转成的 payload，仅用于像素回归（含定稿设计里那 3 个装饰性"疑似缺失"空心点，`trimfillUsed:true`）。**它是"设计没动"的证明，不是真实审核卡**——真实 danger 样张 `uni_danger.html`（`trimfill_used:false`）一个缺失点都不画（漏斗诚实）。
