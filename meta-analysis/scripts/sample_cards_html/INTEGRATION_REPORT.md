# S6 Round-3 — Integration Report

> Wires Round-2A (data-driven `card_template.dc.html` + `render_card_html.mjs` assembler)
> with Round-2B (`build_payload.mjs` data map + `card_dictionary.json`) end-to-end,
> renders the 4 real fixture sample cards, and runs the dual pixel gate + data-driven
> assertions. Branch `step2-buildout`. All numbers below are empirical (real runs).

## Pipeline

```
audit JSON + study CSV + narrative + dict
   └─ buildPayload(audit, parseCsv(csv), narrative, dict, 'SP6')  → D   (Round-2B)
D + card_template.dc.html
   └─ assemble('card_template.dc.html', D)                        → html (Round-2A, Fix-A D-substitution)
html → sample_cards_html/<scenario>.html  (offline, self-contained, interactive)
     → sample_cards_html/<scenario>.png   (full-column, fixed oracle settings)
```

Entry point: `render_sample_cards.mjs` (`renderAll()` / CLI). Gate + assertions: `tests/test_s6_integration.mjs`.

## Gate results

| Gate | Result | Number |
|---|---|---|
| **(a) DESIGN-ZERO-CHANGE** — template + §7 baked payload (`pixel_danger_D.json`) == pristine oracle | **PASS** | diffPixels = **0** / 5,898,240 |
| **(a') pixel-gate suite** (`test_s6_pixel_gate.mjs`: viewport + full-column + interactivity) | **PASS** | 15/15, both diffs **0** |
| **(b) DATA-DRIVEN ≠ pristine** — each sample card differs from the oracle (nonzero) | **PASS** | see per-card below |
| **payload unit suite** (`test_s6_payload.mjs`, post R-A) | **PASS** | 253/253 |
| **integration suite** (`test_s6_integration.mjs`) | **PASS** | 55/55 |

### Gate (b) per-card pixel diff vs oracle (viewport-clip, dims match oracle PNG)

| scenario | diffPixels / total | differs? |
|---|---|---|
| uni_danger | 27,595 / 5,898,240 | yes (honest funnel: NO decorative missing markers → fewer changed px) |
| **uni_clean** | **179,615** / 5,898,240 | **yes — differs MOST** (green/pass, 42 pts, different numbers) |
| uni_i2_92 | 165,782 / 5,898,240 | yes |
| mv_3level | 127,632 / 5,898,240 | yes |

No sample card equals the baked danger; uni_clean differs substantially as required.

## 4-card verdict / count / band table (R-derived, traced to fixture audit JSON)

| scenario | model_class | verdict | red | yellow | I² band / word | robust | kNLine |
|---|---|---|---|---|---|---|---|
| uni_danger | rma.uni | **阻断**(block) | 2 | 0 | extreme / 极端异质性 | 4/5 | k = 8 · N = 899 |
| uni_clean | rma.uni | **通过**(pass) | 0 | 0 | high / 高度异质性 | 5/5 | k = 42 · N = 6990 |
| uni_i2_92 | rma.uni | **阻断**(block) | 1 | 0 | extreme / 极端异质性 | 4/5 | k = 15 · N = 3783 |
| mv_3level | rma.mv | **阻断**(block) | 1 | 1 | high / 高度异质性 | 4/5 | 研究 14 · 效应量 37 · N = 5806 |

Counts are over the **SP6 / L9.9 flag subset** (per 北极星#2 / §6.3). The `HET_I2_GT75` (L9.5) flag
in uni_clean / mv_3level fixtures is correctly NOT shown on this publication-bias card.

## 北极星#2 traceability (rendered DOM ↔ audit JSON)

For each card, every rendered flag-row's `flagId`, level→badge, and `rule` was parsed back from the
rendered DOM (Playwright) and matched against the fixture's `flags[]` (env=L9.9). **Zero renderer-invented
lights; zero audit flags missing from the DOM.**

- uni_danger: `PB_K_LT10:阻断级✓ | PB_PET_NS:阻断级✓`
- uni_clean: (no L9.9 flags — table empty, vacuously true)
- uni_i2_92: `PB_PET_NS:阻断级✓`
- mv_3level: `PB_PET_NS:阻断级✓ | PB_DEPEND_SINGLELEVEL_EGGER:警示级✓`

## Honest funnel (R4) — confirmed 0 × 4

All 4 fixtures are `trimfill_used:false`. Parsed from the rendered DOM for every card:
**missing markers = 0, gap label = absent, connector = absent, missing legend item = absent.**
Funnel observed scatter-point count == CSV row count for all 4: 8 / 42 / 15 / 37.

## D6 / D7 label correctness (the bug-exposing scenarios)

- **uni_clean (D6 / generalization)**: renders verdict **通过(pass)** (NOT 阻断), het **高度异质性** (NOT 极端),
  robust **5/5 all-pass** with `pb_correction` ok → the "分歧明细"/pbbar block correctly suppressed.
  The R7/R8 hardcode bug would have shown 极端/阻断; it does not.
- **mv_3level (D7 / rma.mv)**: het table shows multilevel decomposition — **σ²_组间/σ²_组内, I² 层级分解
  (组间 48.9% · 组内 29.6%), ICC 0.6234**; kNLine **研究 14 · 效应量 37 · N = 5806**; flags
  **PB_PET_NS red + PB_DEPEND_SINGLELEVEL_EGGER yellow**. All asserted from the rendered DOM.

## Interactivity (sample card)

uni_clean: accept the single judgment → decided counter `0/1 → 1/1`; submit cursor → `pointer`;
click submit → signed state ("已签核"). Works on the data-driven card, not just the baked one.

## Lead-adjudicated reconciliations applied

- **R-A (robust shape)**: `build_payload.mjs` now emits `robust:[{key,ok,label,tipDef?}]` (was `{key,ok,detail?}`),
  the shape the template's `robustBody` actually reads. `label` is verbatim from a new `robust` block in
  `card_dictionary.json`; `max_weight` label = `单研究最大权重 {max_pct}%` (e.g. `单研究最大权重 13.8%`);
  `tipDef` sourced from `dict.terms` for **tau2_est / loo only** (the two rows the pristine pixel-gate payload
  tips in-row — see "Honest divergence" below re: pb_correction). `test_s6_payload.mjs` updated to the new shape.
- **R-B (count divergence)**: the data-driven danger card shows the **R-derived counts (2 红 / 0 黄)** over the
  L9.9 subset, NOT the hand-authored "1 项警示" mockup inconsistency. `distLine` count clause formats gracefully:
  only nonzero clauses are rendered, and 0-red/0-yellow shows **"无警示"** (uni_clean) instead of an awkward
  "0 项警示". The pixel GATE is unaffected (it uses the verbatim §7 payload, redCount:2/yellowCount:1).

## Integration bug found & fixed (this is what the round was for)

**`D.terms` was missing.** The template's `effectBody/hetBody/flagsBody/robustBody` read `this.D.terms.{SMD,CI,PI,
I2,funnel,pb_correction}` for inline tooltips, but `build_payload.mjs` never emitted a `terms` object → every
sample card threw `Cannot read properties of undefined (reading 'SMD')` at mount and rendered nothing. Caught
empirically (not by code review) on the first render. **Fix**: `build_payload.mjs` now merges the layer-② dictionary's
term defs into `D.terms` (§5 "渲染器 merge 进 D"), mapping the dictionary's canonical keys (`置信区间`/`预测区间`/`I²`/`漏斗图`/`发表偏倚校正`)
to the template's keys (`CI`/`PI`/`I2`/`funnel`/`pb_correction`). Values are verbatim from `dict.terms` (and match the
baked template's `terms` block byte-for-byte, so tooltips read identically to the design). Pure data; no design change.

## Honest divergence from the literal task text (not papered over)

The mission's R-A note parenthetically lists `tipDef` for `tau2_est/loo/pb_correction`. The pristine pixel-gate
payload (`pixel_danger_D.json`) tips **only tau2_est & loo in-row**; `pb_correction`'s definition is shown in the
"分歧明细" block via `terms['发表偏倚校正']`, NOT as a row-level tooltip. Adding a row-level tip to `pb_correction`
would introduce a tooltip the design never had on that row. Per "don't change what works" + empirical-trumps-theoretical
(the pixel-gate payload is the empirical design source), I matched the payload: **no row-level `tipDef` on pb_correction.**
This does not affect the pixel gate (which uses the baked payload regardless) and keeps the data-driven cards
design-faithful. Flagging it so the lead can override if a pb_correction row-tip is actually wanted.

## Files

Created: `render_sample_cards.mjs`, `tests/test_s6_integration.mjs`,
`sample_cards_html/{uni_danger,uni_clean,uni_i2_92,mv_3level}.{html,png}`, `sample_cards_html/INTEGRATION_REPORT.md`.
Edited (R-A / R-B / terms fix): `build_payload.mjs`, `card_dictionary.json`, `tests/test_s6_payload.mjs`.
Untouched (verified): `card_template.dc.html` (mtime unchanged; pixel gate diff=0), `人工审核审批卡设计优化-8/`,
`~/.claude/skills/`, `fixtures/*`, `audit_parse.R`, `egger_mlma.R`, `render_audit_card.R`, `tests/test_s2*`, `tests/test_s5*`.
