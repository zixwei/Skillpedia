# sample_signoff_run — 监督模式 7 签核真门 端到端实证 demo（S6B WS-F）

这条链 = **监督模式 7 签核真门的端到端实证**：真实审计/校准数据 → S6 渲染器产 HTML
审核卡(viewer) + 写 `decisions/` markdown 签核门(gate) → 实跑 `signoff_preflight.py`
证明「pending 缺签 → exit≠0 拦下游；signed + 硬检查过 → exit 0 放行；硬检查 fail →
exit 2（即使 signed）」。**这是 S6B 不变量①（结构性真门）的可运行证据，不是「prompt 提醒人审」。**

> 它与 `review-methodology-foundations/scripts/test_signoff_preflight.py` 互补：那个用
> 合成 fixture 做引擎单测（13 场景）；**本 demo 用真实 fixture + 真实 R/Python 引擎 +
> 真实 S6 渲染器**，做的是「整条链接得通」的集成实证（17 场景）。

---

## 一键复跑

```bash
bash run_signoff_demo.sh          # 自动建数据/卡/门，再跑三态 preflight（17 断言）
bash run_signoff_demo.sh --no-build   # 跳过重建，直接跑 preflight
```

实跑日志：`logs/run_signoff_demo.log`。退出码：全部断言符合 → 0；任一不符 → 1。

分步（runner 内部就是这三步 + preflight）：
```bash
bash gen_engine_outputs.sh   # 跑真实 R/Python 引擎 → decisions/ 硬检查 JSON
node build_gates.mjs         # 拷模板填真实数据 → decisions/ 7 门 gate（user_signoff: pending）
node render_cards.mjs        # S6 渲染器对真实 fixture → cards/ 7 类 HTML 审核卡
node shoot_cards.mjs         # （可选）SP5/SP6 统计卡截图（rendered 视觉证据）
```

---

## 链的两件产物模型（规划 §3.1）

每个签核点有**两件产物**，职责分离：
- **审核卡（viewer）** = S6 渲染器产的自包含 HTML（人打开它做判断）→ `cards/<SPn>_*.html`
- **签核门产物（gate artifact）** = `decisions/` 下 markdown，frontmatter 带 `user_signoff`
  + preflight 指针字段（preflight 读它）→ `decisions/*.md`

人流程：渲染 HTML 卡 → 人看卡做判断 → 把裁决写进 gate markdown 的 `user_signoff.status`
（signed/rejected）→ preflight 读 markdown。**红灯/数字由 R/脚本算（北极星#2），人翻译不改。**

每个 gate markdown 的 frontmatter 有 `card_viewer:` 字段指向它的 HTML 卡。

---

## 7 门 × 数据来源（诚实标注：真实 vs demo 占位）

| 门 | gate artifact | 硬检查 JSON / 字段 | 数据来源 | 真实? |
|---|---|---|---|---|
| **SP1** | `04a_search_freeze_card.md` | `seed_recall: 100`（frontmatter） | 检索/种子取自 13c 共情案例 illustrative | **占位**（无真实检索运行；seed_recall=100 是真门可演值） |
| **SP2** | `06a_screening_signoff.md` | `L6_kappa_screening.json`（`kappa_json` 指针） | `compute_kappa_icc.R --mode screening` **真跑**（κ=0.68, verdict=caution） | **真实** |
| **SP3** | `07a_calibration_report.md` | `L7_calib_extraction.json`（`kappa_json`）+ `key_numeric_match: 100` | `compute_kappa_icc.R --mode extraction` **真跑**（ICC, verdict=pass）；key_numeric_match 占位 | **真实(κ/ICC)** / 占位(数值匹配率) |
| **SP4** | `07b_extraction_signoff.md` | `numeric_verify_complete: true`（frontmatter） | 数值核对完成度取自 13c 案例 | **占位**（无真实逐篇数值核对运行） |
| **SP5** | `09.4_audit.md` + `09.5_audit.md` | `L9.4_flags.json` / `L9.5_flags.json`（`audit_json`） | `audit_parse.R` on **`empathy_uni_danger.csv`** 真跑（rma.uni） | **真实** |
| **SP6** | `09.6_audit.md` + `09.9_audit.md` + `L11_claims_vs_data.md` | `L9.6_flags.json` / `L9.9_flags.json`（`audit_json`） | `audit_parse.R` on **`empathy_mv_3level.csv`** 真跑（rma.mv，**含 egger_mlma ④段**） | **真实**（claims-vs-data 主张内容 illustrative） |
| **SP7** | `L11_ref_verify_report.md` | `L11_ref_verify_report.json`（`verify_json`） | `verify_http.py` **真跑 live CrossRef**（2 条真引用，0 RED → 过） | **真实** |

**硬检查 fail 演示用的额外 JSON**（honestly 构造，非真实运行红灯，文件内 `_demo_note` 标注）：
- `L6_kappa_block.json` —— `compute_kappa_icc.R` 在 **κ<0.40 block 夹具**上**真跑**（κ=0.24 → verdict=block）。SP2 硬检查 fail 演示。
- `L9.5_flags_DATAFAIL.json` —— 在真实 uni_danger 审计上**注入** `DATA_ZERO_INF_NAN` 红 + `exit_code=1`（构造）。SP5 可复现性硬检查 fail 演示。
  > 为什么要构造：uni_danger 真实红灯是 `HET_I2_GT90`/`PB_*`（**统计判断红**，由人审 SP5 拍板），不是 `RUN_*`/`DATA_*`（**可复现性红**）。`audit_clean` 硬检查只拦可复现性红，所以真实 uni_danger 的 `audit_clean` 是**过**的。要演示「可复现性红即使 signed 也先于软审被拦」，须注入一条 `DATA_*` 红。
- `L11_ref_verify_RED.json` —— 含一条 `status: RED` 疑幻觉引用（构造）。SP7 硬检查 fail 演示。

---

## 实跑证据（三态，真实退出码）

`run_signoff_demo.sh` 实跑 17 个 preflight 断言，全部符合预期（见 `logs/run_signoff_demo.log`）：

- **态① pending（缺签）→ exit 1**：SP1-SP7 七门全部 `user_signoff.status=pending` → preflight 全部 exit 1（拦下游）。**这是真门的核心证据**——口在、人没签、脚本据 `$?` 拒绝派发下游。
- **态② signed + 硬检查过 → exit 0**：七门改 `status=signed` 且各自硬检查过 → 全部 exit 0（放行）。
- **态③ 硬检查 fail（即使 signed）→ exit 2**（硬约束先于软评，锁3 §3.3）：
  - SP2 用 κ=0.24<0.40 block 夹具（真跑）→ exit 2（不看签核状态直接拦）
  - SP5 用注入 `DATA_ZERO_INF_NAN` 红 + exit_code≠0 的审计 JSON → exit 2（可复现性先于软审）
  - SP7 用含 RED 疑幻觉引用的核验 JSON → exit 2

退出码约定（preflight）：`0` 放行 / `1` 未签或 rejected / `2` 硬检查 fail / `3` gate 文件缺失 / `4` 用法错。

---

## SP6 egger_mlma ④段「接进流 + 接进卡」证据

prompt 自评项。证据链（全 R 算，北极星#2）：
1. `audit_parse.R` on `empathy_mv_3level.csv`（依赖结构 + rma.mv）→ source `egger_mlma.R` 跑多水平 Egger →
   `L9.9_flags.json.core._publication_bias.egger_mlma` = `{ran:true, asymmetry_flag:true,
   slope_est:16.93, p_onesided:0.0494, method_label:"Multilevel Egger (rma.mv mods=~precision, ~1|study/effect)", ...}`
   + 触发 `PB_MLMA_ASYMMETRY` 🟡 flag。
2. SP6 卡（`cards/SP6_mv_3level.html`，`buildCard('SP6',...)`）：
   - **③ 自动标红段（rendered，可见）**：`PB_MLMA_ASYMMETRY` 旗标，人话名「漏斗图明显不对称」，
     `value` 逐字搬运 R 算的 **「多水平 Egger 斜率 p(单尾)=0.0494 < 0.10（predictor=inv_n）」**。
   - **④ 漏斗/发表偏倚段（rendered）**：漏斗图（`trimfill_used:false` → **不画缺失点**，不洗白）。
   - layer-③ 叙事 prose 提及发表偏倚/Egger。
3. `D.eggerMlma`（结构化 block）也被 `build_payload.mjs:667` 接进卡 D（数据层）。

> ⚠ **诚实降级（见下「跨 lane 不一致」②）**：egger_mlma 的**关键统计量**（slope p 单尾）经
> `PB_MLMA_ASYMMETRY` flag 的 `value` 在 ③ 段**渲染可见**；但 `D.eggerMlma` 的**结构化数字 block**
> （slope_se/intercept/k_effects 等）仅在 D 数据里，S6 模板的 ④ 段**没有给它专属渲染 widget**。
> 「接进流 + 关键统计量接进卡」成立；「结构化 block 有专属 ④ 渲染件」不成立（S6 模板小缺口，非流断）。

视觉证据：`cards/SP5_uni_danger.png`/`_column.png`、`cards/SP6_mv_3level.png`/`_column.png`。

---

## 跨 lane 不一致（诚实记录，供 critic 复核；S6B 不静默兜过）

**① preflight 多产物门对异质产物统一套 hard_check（引擎缺陷 —— ✅ 本轮已修复）。**
SP6 是 3 产物门 `[09.6_audit.md, 09.9_audit.md, L11_claims_vs_data.md]`。**集成测试发现**：
`signoff_preflight.py` 原把**单个** `hard_check="audit_clean"` 统一套到全部 3 个产物——包括
`L11_claims_vs_data.md`，但它不是 audit 卡、无 `audit_json` → 被「假红」误判 fail。
- **根因**：引擎 7 门真值表原是「一门一 hard_check」，把 audit 卡与 claims-vs-data 混在一门。
- **修复（WS-B，已落地）**：`hard_check`/`json_pointer` 从**门级**下沉到**逐产物**
  （`artifacts:[{file,hard_check,json_pointer}]`）；新增 `signoff_only` 类型——claims-vs-data 判
  `signoff_only`（只校验签核、不做脚本红灯硬检查、**不读 audit_json**）。SP6 的 audit 硬检查只作用于
  09.6/09.9。引擎自测新增 S13（SP6 三产物 signed→exit 0）/S14（audit 卡带红→exit 2）/S15（claims pending→exit 1），全套 16/16 通过。
- **demo 侧已同步**：`L11_claims_vs_data.md` 已删除当初的 `audit_json` 临时指针（`build_gates.mjs` 生成端同步），
  现 claims 档无 audit_json、走 signoff_only，demo 实跑 17/17 仍全过——既不假绿也不假红。

**② S6 模板不渲染结构化 egger_mlma block（渲染器 lane，小缺口）。**
见上「SP6 egger_mlma」。`build_payload.mjs` 把 `egger_mlma` 接进 `D.eggerMlma`，但
`card_template.dc.html` 的 ④ funnel/PB 段 Component **无 `eggerMlma` 消费者**——结构化数字未渲染
专属 widget。关键统计量靠 `PB_MLMA_ASYMMETRY` flag 的 `value` 在 ③ 段可见（够用），但 D 里的
slope_se/intercept/k_effects 等结构化字段在卡上无对应显示件。非流断（flag + narrative 覆盖），属可后补的 S6 模板增强。

**③ verify_http 退出码非 0-即-错。**
`verify_http.py` 退出码语义 = 有红→1 / 有 unverified→3 / 有黄→2 / 全绿→0（核验**结果**，非运行错误）。
gen 脚本据「JSON 是否产出」而非退出码判 live 成败（exit=2 全黄仍是成功核验、0 RED → SP7 过）。

---

## 不碰 / owner 合规

- **只调用不改**：S6 渲染层（`render_card_html.mjs`/`card_template.dc.html`/`cardBuilders/`/`build_payload.mjs`）、
  preflight 引擎/契约/模板（`signoff_preflight.py`/`decisions_templates/`/`SUPERVISED-MODE-GATES.md`）、
  `compute_kappa_icc.R`/`audit_parse.R`/`egger_mlma.R`/`verify_http.py`。
- demo 实例落本 demo 目录，**不写真实项目 `decisions/`**、不覆盖模板（裁定 D）。
- 红黄绿灯/数字由 R/脚本算，gate 实例逐字搬运不软化（北极星#2）；漏斗无 trim-and-fill 不画缺失点（不洗白）。
