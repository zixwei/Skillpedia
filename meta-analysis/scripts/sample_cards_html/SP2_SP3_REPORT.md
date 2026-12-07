# SP2 + SP3 审核卡 — Round-4B 交付报告（真实 κ/ICC 数据驱动）

> S6 Round-4B｜两卡复用 SP5/SP6 同一锁定壳 + 同一设计语汇；灯由 `compute_kappa_icc.R` 算（北极星#2 同构）。

## 一、真实计算的 κ/ICC 数字（脚本算，非 LLM 心算）

两条命令在既有 fixtures 上**真实运行** `compute_kappa_icc.R`（输出存 `sample_cards_html/sp_kappa_json/`）：

### SP2 双盲筛选 κ（screening 模式）
```
Rscript compute_kappa_icc.R --mode screening \
  --coder1 fixtures/kappa_screening_known_coder1.csv \
  --coder2 fixtures/kappa_screening_known_coder2.csv \
  --key record_id --out sample_cards_html/sp_kappa_json/sp2_screening.json
```
- **Cohen's κ = 0.68**，95% CI **[0.4774, 0.8826]**，SE = 0.1034
- 观察一致率 po = **0.84**｜期望一致率 pe = 0.50｜z = 4.8238, p ≈ 1e-6
- n = 50（2 类）｜不一致 = **8/50 = 16%**（混淆矩阵离对角：include→exclude 5 + exclude→include 3）
- 交叉验证：base 与 `irr::kappa2` 一致（最大偏差 **2.66e-15**）
- **`overall_verdict` = `caution`**（R 据 13c §2 阈值 .60 ≤ κ < .80 判）
- → 卡顶灯 = **警示（warn / 黄）**，0 red / 1 yellow

### SP3 提取金标准校准（extraction 模式，连续字段走 ICC）
```
Rscript compute_kappa_icc.R --mode extraction \
  --coder1 fixtures/icc_extraction_known_coder1.csv \
  --coder2 fixtures/icc_extraction_known_coder2.csv \
  --key study_id --out sample_cards_html/sp_kappa_json/sp3_extraction.json
```
- 字段 `mean_score`（连续）→ **ICC(2,1) = 0.9621**，95% CI **[0.8779, 0.9888]**
- F(11,11) = 49.61, p ≈ 0｜n = 12
- 交叉验证：`irr::icc` 偏差 0.00e+00（一致）；`psych::ICC` 偏差 3.19e-05（一致，辅校验容差 1e-3）
- tier = **green**（ICC ≥ .90 → 绿/免审），**`overall_verdict` = `pass`**
- → 卡顶灯 = **通过（pass / 绿）**，绿 1 / 黄 0 / 红 0；红档根因表诚实留空（无字段 κ<.70 / ICC<.75）

## 二、灯追溯到脚本 verdict（不由 LLM 判）

| 卡 | 脚本 `overall_verdict` | shell_common `verdictFromStatus` | 卡顶灯 |
|---|---|---|---|
| SP2 | `caution` | → `warn` | 警示（黄 #b54708）|
| SP3 | `pass` | → `pass` | 通过（绿 #067647）|

- κ 仪表中心数字 = 脚本 `items[0].value`（SP2 .68 / SP3 .96，clamp 到 0–100 弧、显示原值）。
- SP2 gauge 子表的 po/不一致率/CI/n 全部来自脚本 JSON 字段；SP3 字段档位（绿/黄/红）来自脚本 `tier`/`verdict`，非"看着像"判级。
- 唯一非脚本数据：SP2 分歧明细表的 8 条记录行 = `coder1.csv` vs `coder2.csv` 的真实 record_id 对齐 diff（与混淆矩阵离对角逐项吻合）+ SP3 字段可读名——均为**事实证据**（人去仲裁），自身不带灯。脚本不产逐记录行（只产聚合 κ + 混淆矩阵），故这些行经 dataSource 注入。

## 三、同壳 + 同语汇确认（已查看 PNG）

两卡与 SP5/SP6 共用：同一 header 裁决灯 + pipeline stepper、同一左"推理时间线"站点、同一右"你的裁决"栏（1 判断 + 接受/打回 + 打回理由框）、同一 footer "提交签核"、同一 Geist 字体 + 中性配色 + 三状态色（绿/琥珀/红）。κ/ICC 仪表 = 与异质性卡 I² 环**同一 `ring()` 几何**（参数化 `gaugeRing`，`ring()` 字节不动）。表格 = 同一 `tableBody`（边框/状态点/mono 徽标）。**无新增视觉语汇**（仅 `gauge`/`table` 既有原语 + 既有 token）。

离线 + 交互已验：`blockNetwork:true` 下两卡均挂载、**0 个非 file:// 请求**、接受按钮可点、"提交签核"在位。

## 四、交付文件（均在 S6 owned 区）

- `cardBuilders/sp2_screening_kappa.mjs`（填实）/ `cardBuilders/sp3_calibration.mjs`（填实）
- `sample_narratives/SP2_screening_caution.json` / `sample_narratives/SP3_calibration_pass.json`
- `render_sp2_sp3_samples.mjs`（编排：跑→build→assemble→渲染 PNG）
- `sample_cards_html/SP2_screening_caution.{html,png,_column.png}`
- `sample_cards_html/SP3_calibration_pass.{html,png,_column.png}`
- `sample_cards_html/sp_kappa_json/{sp2_screening,sp3_extraction}.{json,md}`（真实脚本输出）

注：fixed-height 100vh 壳内部滚动，故 viewport PNG 即整卡，`_column.png`(fullPage) 与之等同（与 SP5/SP6 同行为）。

## 五、registry 协调

无需主 Agent 干预：`cardBuilders/registry.mjs` 已预接 `SP2: buildSP2` / `SP3: buildSP3`（4S 留的槽），我未编辑 registry。
