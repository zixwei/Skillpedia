# S6 Round-1 — Pixel Oracle / Offline Render Harness — GO/NO-GO Report

> Author: S6 Round-1 SubAgent · 2026-06-23 · branch `step2-buildout`
> Foundation gate for the whole S6 build. Verdict below is backed by REAL renders
> (Playwright + cached headless Chromium), real clicks, real network logs, and real
> pixel diffs — not theory. Machine-readable evidence: `oracle_evidence.json`.

---

## VERDICT: **GO** — with one loud finding the lead must relay to the user (R3, below).

The pristine locked design (`人工审核审批卡设计优化-8/推理叙事_规格台账.dc.html`) renders
**faithfully, fully offline, and fully interactive** through its own dc-runtime
(`support.js`), assembled by `render_card_html.mjs` in the exact contract §2 script
order. The render is reproducible and the pixel-diff gate works (self-diff = 0; it also
genuinely *detects* differences — proven). This is a solid foundation and the seed of the
production renderer.

The one thing to surface: **`bundle.html` is a DIFFERENT design generation, not the same
card.** It is a valid loose data cross-check (numbers agree) but is NOT a pixel reference —
which is exactly what the contract already says (R3, D4). Detail in R3 below.

---

## Reproducible render settings (fixed — every future render MUST use these)

| Setting | Value |
|---|---|
| Viewport | **1440 × 1024** |
| deviceScaleFactor | **2** (screenshots are 2880 × 2048) |
| Browser | headless Chromium from `~/Library/Caches/ms-playwright/chromium-1228` (Playwright 1.61.0) |
| colorScheme / reducedMotion | `light` / `reduce` (kills dc streaming shimmer so paints are stable) |
| Wait strategy | `goto(waitUntil:'load')` → wait `#dc-root` → wait verdict text `阻断` present in `#dc-root` → `document.fonts.ready` + `document.fonts.load('600 15px "Geist Variable"')` + `fonts.ready` again → 2×`requestAnimationFrame` settle. **No blind sleeps.** |
| Screenshot | viewport clip `{0,0,1440,1024}` (NOT fullPage — shell is `height:100vh`) |

Implemented in `_oracle/oracle_render.mjs` (`launchPage` / `loadAndSettle` / `screenshotViewport`).

---

## Evidence by risk

### R1 — Does the pristine Component render offline, and is it interactive? **PASS**

Offline render mounts the complete card (378 DOM nodes under `#dc-root`, 4 SVGs):
verdict `阻断`, title `L9.9 发表偏倚审核卡`, I² `91.6%`, effect `0.816`, both flags
(`研究数不足`, `校正后不显著`), submit button — all present. See `oracle_pristine.png`
(viewport) and `oracle_pristine_full_reasoning.png` (full 4-station reasoning column:
forest+effect table → I² ring+het table → funnel+flags → robust 4/5+pbbar).

Interactivity verified by **real clicks** through the dc-runtime state machine:

| Action | Observed (from `oracle_evidence.json` → `interactivity`) |
|---|---|
| Initial submit button | label `提交签核`, `cursor:default`, white bg → **disabled-styled** ✓ |
| Decided counter initial | `0 / 2` ✓ |
| Click 接受 on judgment 1 | label flips `接受` → `✓ 接受` ✓ |
| Decided after 1 / after 2 | `1 / 2` → `2 / 2` ✓ |
| Submit after both decided | `cursor:pointer`, bg `rgb(9,9,11)` (=`#09090b`) → **enabled** ✓ |
| Click submit | rail → `已签核并回传` + badge `已签核` + pipeline `已恢复` + button `✓ 已提交签核` ✓ (visual: `oracle_pristine_submitted.png`) |
| Click 打回 (fresh load) | reveals reason `<textarea>` (0 → 1) ✓ |

The accept/reject buttons and submit **actually work** in the offline file.

### R2 — Script order works offline; no unpkg requests fire. **PASS**

Assembled `<head>` order (verified in `oracle_evidence.json` → `assemble.headScriptOrder`):
`fonts-style → react → react-dom → support.js`, `reactBeforeDomBeforeSupport: true`.
This matters because the ReactDOM UMD factory reads `Q.React` as an argument, and
`support.js loadReactUmd()` (line 1448) returns early **only** when `window.React &&
window.ReactDOM` already exist — so inlining both before support.js means it never reaches
the unpkg fetch.

**Network-blocked render** (Playwright aborts every non-`file://`/`data:` request):
`renderNetworkBlocked.mountedSuccessfully: true`, `blockedOffNetworkRequests: []`.
In the *unblocked* render the only request logged was the top document itself
(`GET document file://…oracle_pristine.html`); `offNetworkRequests: []`. **Zero CDN/unpkg
requests fired.** The offline render and the network-blocked render are **pixel-identical**
(diff = 0, see below) — conclusive proof the card needs no network.

> Note: the HTML contains the literal string `unpkg.com` 3× — these are the
> `REACT_URL`/`REACT_DOM_URL`/`BABEL_URL` *string constants* inside the inlined support.js.
> They are never reached (React is preloaded; Babel is never loaded — the Component is plain
> `React.createElement`). Confirmed by the empty network log.

### R3 — Does the oracle visually match `bundle.html` and the user screenshots? **MATERIAL DIVERGENCE — by design; relay to user**

This is the key question. Answer: the oracle matches the **locked .dc.html design** exactly
(it *is* that design rendered through its own runtime). But `bundle.html` is a **different,
earlier/alternate design generation** — NOT the same card:

| | Oracle (`推理叙事_规格台账.dc.html` via support.js) | `bundle.html` "uni_danger" view |
|---|---|---|
| Header | `统计审核工作台` + 4-step pipeline stepper + date | `VELLUM · 元分析审核工作台 · SP5–SP6` + scenario switcher |
| Title | `L9.9 发表偏倚审核卡` | `R 统计审核卡` (page) / `L9.9 发表偏倚审核卡` (card) |
| Layout | **two-column workbench**: left = recursive reasoning *station timeline* (推理过程, numbered 1–4 nodes), right = `你的裁决` decision rail (accept/reject + submit) | **single-column section report**: `01 AI 做了什么`, `02 关键结果` big-number tiles, flat key-results grid; decision buttons inline at bottom |
| Flag display | primary = Chinese name `研究数不足`, with `PB_K_LT10` as a small code-tag | primary = code `PB_K_LT10 · 阻断级` |
| Interaction shell |暂停/恢复 pipeline, 签核 submit flow | PENDING badge, 签核放行 / 打印·导出 |

**Data agrees on every load-bearing number** (both): effect `0.816`, p `0.0003`,
CI `[0.520, 1.113]`, PI `[−0.023, 1.655]`, I² `91.6%`, τ² `0.11023`, Q `Q(7)=68.41, p<.0001`,
`k=8 · N=899`. So `bundle.html` remains a useful *data* cross-check, but it is **not a pixel
reference** for this card.

This is consistent with the contract (R3 / D4): "像素 oracle = pristine .dc.html-via-support.js
(**非** bundle.html …); bundle.html 是另一工具链，仅视觉一致性比对；实质差异→报用户." The
divergence is structural (two design generations), not a render bug. **No NO-GO** — the oracle
is the LAW and it renders perfectly — but the lead **must tell the user** that bundle.html is a
prior/alternate layout, so nobody later mistakes it for the pixel target.

User screenshots in `uploads/` are a mix:
- `CleanShot…21.49.17` (I² ring 91.6% red "极端异质性") and `…21.19.05` (funnel gap zone +
  "疑似缺口" + observed dots) show **shared components** that the oracle reproduces faithfully
  (visible in `oracle_pristine_full_reasoning.png` stations 2 and 3).
- `CleanShot…21.18.37` (`PB_K_LT10 · 阻断级` numbered "01" flag row) is a **bundle.html-style**
  screenshot, matching the bundle layout, not the locked .dc.html flag display.

### R15 — Geist font resolving identically (tabular-nums, no fallback substitution)? **PASS**

`fontProbe`: `#dc-root h1` computed `font-family` = `"Geist Variable", -apple-system, …`;
`document.fonts.check('600 15px "Geist Variable"')` = **true** (the real face is loaded, not a
fallback); `body` computed `font-variant-numeric` = `tabular-nums`. Guaranteed by:
(1) inlining the **same base64 woff2** `@font-face` extracted **verbatim** from the blessed
`bundle.html` (`lib/geist-fonts.css`, sans face, b64 len 37864); (2) the wait strategy blocks
on `document.fonts.load('600 15px "Geist Variable"')` so we never screenshot a `font-display:swap`
fallback frame; (3) fixed headless Chromium build. The pristine design references only
`Geist Variable` (its monospace text uses `ui-monospace,Menlo,monospace`), so only the sans face
is inlined for the oracle — faithful to the design as written. (Geist Mono Variable is also
extracted to `lib/geist-fonts.css` for completeness but is inert here.)

### R16 — support.js injected styles present in the output? **PASS**

`injectedStyles`: `hasBaseCss: true` (`.sc-placeholder`), `hasFullPageCss: true`
(`#dc-root>.sc-host`), `hasHideRawTemplate: true` (`x-dc{display:none!important}`),
`styleTagCount: 5`. All of support.js's injected CSS (BASE_CSS prepended, FULL_PAGE_CSS
appended, hideRawTemplate) is present in the live DOM and is part of the screenshotted output —
not stripped. These ARE the correct rendered output.

---

## Pixel-diff capability (gate tool) — PROVEN BOTH WAYS

`_oracle/pixdiff.mjs` (pixelmatch 5.3.0 + pngjs 7.0.0). Reusable: two PNGs → `{width,height,
diffPixels,totalPixels,matched}` + a diff image; CLI exits 0 when matched, 1 otherwise.

| Comparison | diffPixels | matched |
|---|---|---|
| oracle vs **itself** | **0** / 5,898,240 | ✓ true (`oracle_selfdiff.png` all-black) |
| offline render vs **network-blocked** render | **0** | ✓ true (`oracle_vs_netblock_diff.png`) |
| oracle vs **submitted-state** (sanity: must differ) | 83,155 | ✗ false |

The tool is not vacuously zero — it genuinely detects change. This is the gate future rounds
will use to assert `data-driven render == pixel oracle == 0`.

---

## Harmless console messages (investigated, NOT blockers)

- `Fetch API cannot load file://… scheme "file" is not supported` (×1): the `boot()` self-refetch
  `fetch(location.href)` (support.js:154), wrapped in `.catch()`. Exactly as R3-logic predicted;
  render succeeds regardless. file:// only.
- `<svg> attribute height: Expected length, "auto"` (×3): forest()/funnel()/pbbar() pass
  `height:'auto'` to the `<svg>` (the 4th SVG, ring(), uses numeric `height:140` → no warning).
  This is a React DOM attribute-vs-CSS warning present in the pristine design itself; the SVGs
  render correctly (svgCount = 4, all visible). Cosmetic; do not "fix" the locked design.

---

## Files created (all under `skills/meta-analysis/scripts/`, S6 scope)

Vendored offline assets — `lib/`:
- `support.js` — **byte-identical** copy of the pristine dc-runtime (read pristine → wrote copy; original untouched)
- `react.production.min.js` / `react-dom.production.min.js` — React/ReactDOM **18.3.1** UMD (downloaded from unpkg, exact versions)
- `geist-fonts.css` — the 2 `@font-face` blocks extracted **verbatim** from blessed `bundle.html` (Geist Variable + Geist Mono Variable)
- `geist-fonts.meta.json` — font metadata (family/style/weight/display/b64len) for checks

Assembler core:
- `render_card_html.mjs` — the offline HTML assembler (`parseDcFile` / `assembleCardHtml`, CLI).
  Has a clear `componentJs` **seam** for a later round to swap in a data-driven Component +
  generated `D` (NOT implemented here). This round assembles the pristine template + original
  Component verbatim.

Pixel-oracle harness — `_oracle/`:
- `oracle_render.mjs` — reusable Playwright launcher + settle + screenshot (fixed settings)
- `pixdiff.mjs` — reusable pixel diff (lib + CLI)
- `oracle_main.mjs` — full gate driver (assemble → offline render → netblock render → click probe → self-diff → bundle cross-check) → `oracle_evidence.json`
- Artifacts: `oracle_pristine.html` (assembled offline card, 269,870 bytes), `oracle_pristine.png`,
  `oracle_pristine_netblock.png`, `oracle_pristine_submitted.png`, `oracle_pristine_full_reasoning.png`,
  `bundle_danger.png` (cross-check), `oracle_selfdiff.png`, `oracle_vs_netblock_diff.png`,
  `oracle_evidence.json`, this report

npm: `package.json` / `package-lock.json` / `node_modules/` in `scripts/` (playwright, pixelmatch, pngjs;
browser download skipped — cached chromium-1228 reused).

**Untouched (verified):** `人工审核审批卡设计优化-8/` originals (support.js copy is byte-identical
to source), `~/.claude/skills/`, and all other S-owned files (`audit_parse.R`, `egger_mlma.R`,
`render_audit_card.R`, `fixtures/*`, tests).

---

## How to re-run the gate

```bash
cd skills/meta-analysis/scripts
node _oracle/oracle_main.mjs            # → oracle_evidence.json + all screenshots
node _oracle/pixdiff.mjs A.png B.png diff.png   # → JSON + diff image, exit 0 iff identical
node render_card_html.mjs <pristine.dc.html> <out.html>   # assemble an offline card
```
