# S6 渲染层 — 对抗性交叉验证 CRITIC 报告

> 作者：S6 Round-5 交叉验证 critic（独立复核，默认不信任前 5 轮自报）｜2026-06-23｜分支 `step2-buildout`
> 方法：每个 headline 主张独立实证复跑（重渲染 / 解析 DOM / 字节级 diff / 重跑门 / 对抗性注入），而非读前轮报告。
> 结论先行：**GO（可交接）**。6 个 headline 主张全部 CONFIRMED；未发现 P0/P1 缺陷；仅 2 个 P2 hygiene/honesty 小项 + 2 个 runtime（S6B/S8）风险登记。

---

## headline 主张逐条裁决

### Claim 1 — DESIGN ZERO-CHANGE（数据驱动模板像素等同 pristine）✅ CONFIRMED
- **像素门重跑**：`node tests/test_s6_pixel_gate.mjs` → 15/15。VIEWPORT diff=0/5898240；FULL-COLUMN diff=0/12785344（覆盖 I²环/het/funnel/flags/robust/pbbar）。
- **markup 字节级独立比对**：用渲染器自身 `extractXdcTemplate` 抽取 pristine 与 `card_template.dc.html` 的 `<x-dc>` 块 → **byte-identical（双方 11566 bytes，`===` true）**。Component JS 由 26974→37785 bytes（设计常量 de-inline 进 LEVELS/VERDICTS/I2BANDS + 新增 table/gauge/snapshot 方法），符合预期。
- **门非真空**：integration gate(b) 喂不同数据 → 非零 diff（uni_danger 27595 / uni_clean 179615 / uni_i2_92 165782 / mv_3level 127632 px）。pixdiff 真能检出变化，门是活的。FULL-COLUMN 用 fresh pristine-verbatim 组装作 oracle（同装配器/同字体/同 TALL viewport，apples-to-apples）。
- **统计 SVG 方法字节不动（独立复核）**：抽取 forest/funnel/pbbar/ring/effectBody/hetBody/flagsBody/robustBody/tip 9 个方法，与 `card_template.before-round4.dc.html` 逐方法 `===` → **9/9 SAME**。Round-4 只新增原语，未碰统计体。

### Claim 2 — 北极星#2（每个灯来自 R/脚本，绝不 LLM 判）✅ CONFIRMED（含对抗性证明）
- **统计路径（SP5/SP6）**：`buildFlags`(build_payload.mjs:250) 逐字搬运 + 仅按 `envSubset.includes(f.env)` 过滤；`deriveVerdict`(:269) 是 flag.level 的纯函数；`buildRobust`(:403) 每个 `ok` 都从 `_fe_re_compare/_tau2_estimators/_leave_one_out/_weights` 派生布尔，无任何 re-judge。
- **对抗性注入实测**：向 clean fixture 注入 `PB_PET_NS/red/L9.9` + `HET_I2_GT90/red/L9.5`，build SP6（envSubset=['L9.9']）→ **只出 1 个 flag（PB_PET_NS/red），L9.5 红旗被正确忽略不泄漏**；verdict 翻 block 纯因注入红旗 level；渲染 DOM badge 数=1=subset flag 数。env 隔离 + 灯=数据 双双成立。
- **非统计路径（SP1/2/3/4/7/claims）同构**：verdict 来自脚本 status（SP2/SP3 = `compute_kappa_icc.R` 的 `overall_verdict`；SP4 = `worstStatus` 纯函数 over `r.check`；claims = worst over `c.match`），经 `verdictFromStatus`(shell_common.mjs:31) 映射。**决策（哪个 status/tier）数据派生；只有 hex 颜色查表在 builder 侧**——见下方架构说明。
- **硬编码 landmine 扫描（R7/R8）**：`阻断级/极端异质性/警示级` 在 build_payload.mjs、cardBuilders/*.mjs **零硬编码**；仅出现在 ① `card_template.dc.html` 的 Component 设计常量块（合法，逐字提取自原件），② 3 个 narrative JSON 的**散文 prose**（合法，叙事作者描述情境，不驱动灯）。

### Claim 3 — 漏斗诚实 ✅ CONFIRMED
- 4 张统计样张（uni_clean/uni_i2_92/mv_3level/uni_danger，全 trimfill_used:false）DOM 实测：`疑似缺失=false`、`dashedPaths=0`、missing/gap/connector/missing-legend 全 0（integration 测试同确认）。
- 设计保真 demo `sample_payloads/pixel_danger_D.json`：trimfillUsed=true + 3 funnelMissing，`__comment__` 明标 "PIXEL-REGRESSION / DESIGN-FIDELITY DEMO"，**未**作为独立样张出现在 sample_cards_html/。R5 不变量（像素卡用烤死 funnelPts、样张用 CSV、测试不断言相等）成立。

### Claim 4 — 无新视觉词汇 ✅ CONFIRMED
- `comm -13`（current 调色板 ∖ before-round4 调色板）= **空集**：table/gauge/snapshot 三原语未引入任何新 hex。cardbuilders 测试独立证 radius（50%/4/12/8/10）+ font stack（仅 ui-monospace/Menlo，余继承 Geist）皆既有词汇。

### Claim 5 — 全部卡离线渲染 + 交互 ✅ CONFIRMED
- 11 张卡全部无头渲染：均有内容（len>1200）、有正确调色板灯点、**0 off-network 请求**、**0 真实 pageerror**。
- 交互独立复跑：6 张非统计卡 accept → 标签翻 "✓ 接受"、decided 计数器 0/1→1/1 全部生效（前轮各只测自己那张；本轮全测）。
- **两类 console.error 经查均非缺陷**（见"前轮全体未触及"段）。

### Claim 6 — 示例内容诚实标注 ✅ CONFIRMED（附 P2 见下）
- SP1/SP4/SP7/claims narrative 的 `_meta` 块均含显式 `THIS IS NOT REAL RUN DATA` / `ILLUSTRATIVE`。SP2/SP3 更强：标注 κ/ICC JSON 是 `compute_kappa_icc.R` 在 fixtures 上的**真实**运行（κ=0.68 / ICC=0.96），并与 irr/psych 交叉验证。
- SP4 snapshot：DOM imgCount=0（**无伪造截图**），退化为 illustrative quote。诚实。

---

## 架构发现：table 原语的 `row.dot` 取已解析 hex（非 P0/P1，是设计约定 + 一处不一致）

新原语存在**两套**颜色约定，需向 lead 明示（前轮报告未点破这层不一致）：
- `gauge.tone` / `cell.tone` → 传 tone key（'ok'/'action'/'problem'），Component 内部解析成色（gaugeBody:476 / tableBody:450）——与统计卡 `flags[].level`→`LEVELS[level]` 同构，北极星-clean。
- **`table row.dot` → 传已解析 palette hex**（tableBody:443 `background:r.dot`，模板注释 :427 明写 "row.dot = palette hex"）——颜色解析发生在 builder 侧（SP2/SP3/SP4/SP7/claims 各有一张 `TIER_DOT/CHECK/MATCH_DOT` 小表）。

**裁定：不是北极星#2 违规**。理由：(a) 哪个 dot（即 status/tier/check/match）始终是**数据/脚本派生**，builder 只做 hex 查表，不"看着像红就标红"；(b) hex 全部来自既有 palette（Claim 4 证零新色）；(c) 这是 `tableBody` 原语**被设计成**吃 hex（契约固定）。**但**它与统计卡"色留 Component"的纯度不一致——若未来要把"所有颜色解析集中到 Component"，这 5 个 builder 的 `*_DOT` 表是改动点。登记为架构注记，非缺陷。

---

## P2 小项（polish，不阻断交接）

- **P2-1（gitignore 漏网）**：`tests/_s6cb_primitive_probe.html`（284k，test_s6_cardbuilders.mjs 每跑重生）**未被 `tests/.gitignore` 覆盖**——`_probe_*` 要求文件名以 `_probe` 开头，但此文件是 `_s6cb_primitive_probe`。`git check-ignore` 实测 → NOT ignored，会被误提交。
  **修复（一行，加到 `tests/.gitignore`）**：新增一行 `_s6cb_*`（或更通用 `_s6*` 但注意别误伤需提交物——当前 tests/ 下需提交的只有 4 个 *.mjs，安全）。
- **P2-2（on-card 示例标注缺失）**：SP1/SP4/SP7/claims 渲染出的**卡面本身无可见"示例/illustrative"水印**——诚实标注只在源 narrative `_meta`（不渲染）与代码注释里。卡面看起来像真实审核卡。鉴于这些是 sample_cards_html/ 下的开发样张、且空数据时 caption 会显"（示例骨架）"，风险有限；但 prompt 显式问"是否被当真实卡呈现"，故登记。**若 lead 认为需要**：可在 narrative 加一个 `illustrativeBadge` 字段由 shell 渲染一枚角标（非 S6 必须，留 S6B 决定）。

---

## Runtime 风险登记（属 S6B/S8，非 S6 渲染器缺陷）

- **RT-1 narrative↔数据可能不一致而渲染器不交叉校验**：散文 `极端异质性` 与计算 band key 由不同来源产生（R12 故意让渲染器不写叙事 → 也就无法交叉校验）。若 LLM 叙事说"极端"而 i2=78→band=high，卡面会出现 prose 与 badge 措辞不一致。这是 S6B/S8 出卡时叙事质量门的事，渲染器层无法也不应修。
- **RT-2 非统计卡的 `d.tone/r.check/c.match` 诚实性取决于上游喂入**：S6 的 builder 只保证"只搬运不重判"；这些输入字段在真实运行时必须由脚本（compute_kappa_icc.R / verify_http / 双提取 diff）产出，不能由 LLM 填。S6 用 illustrative fixture 证明了机制，真实接线是 S6B/S8 的责任。

---

## 边界确认（零越界）
- `git status --porcelain` 去掉 `??` 后**空**：无任何 tracked 文件被改。所有 S6 产物为新增 untracked。
- `人工审核审批卡设计优化-8/`：git porcelain 无任何条目 → 字节未动。
- `~/.claude/skills/meta-analysis`：目录 mtime=06-10，`find -newermt "2026-06-23"` 空 → 卫星今日未动。
- 无 `.R` 文件被改（porcelain `\.R$` 空）。
- R 回归（**仓库**，`META_SKILL_DIR=$PWD`）：**35/35**（默认指向卫星会显 4 fail，是部署同步 artifact，非仓库回归——已用仓库 run 复核）。
- 我自己的 `_critic_*` 脚本已全部清理（git porcelain 无 `_critic` 残留）。

## 测试全绿（本轮独立重跑）
| 套件 | 结果 |
|---|---|
| test_s6_pixel_gate.mjs | 15/15 |
| test_s6_integration.mjs | 55/55 |
| test_s6_payload.mjs | 253/253 |
| test_s6_cardbuilders.mjs | 25/25 |
| test_all_scripts.R（仓库）| 35/35 |

---

## 最终建议：**GO**
渲染层可交接 S6B/S8。无 must-fix（P0/P1）缺陷。建议在交接前顺手处理 **P2-1**（一行 gitignore，避免误提交 284k 再生物），**P2-2** 留 lead/S6B 决定是否需要 on-card 示例角标。两条 runtime 风险（RT-1/RT-2）应写入 S6→S6B/S8 交接清单。
