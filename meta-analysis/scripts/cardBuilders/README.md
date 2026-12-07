# cardBuilders/ — how to add a signoff card (S6 Round-4)

> One shell, one design language, seven products. The locked audit-card design
> (`card_template.dc.html`) hosts ALL 7 signoff-point products (SP1–SP7 + claims) by
> reusing the SAME shell — header verdict-light + pipeline stepper → left "reasoning
> timeline" of stations → right "你的裁决" rail → footer — and SWAPPING ONLY the
> stations / figures / judgments / flag-subset. This directory is the clean extension
> point: **a sibling adds a card by writing ONE module, touching no shared file
> destructively and no other builder's module.**

## The pattern (the contract a builder fulfills)

Each signoff type has its own module `cardBuilders/spN_<name>.mjs` that exports:

```js
export function build(dataSource, dict, narrative) { /* … */ return D; }
```

- **`dataSource`** — the card's data input. For the statistical family (SP5/SP6) it is
  `{ auditJson, csvRows }` (audit_parse.R output + study-level CSV). For a non-statistical
  card it is whatever your builder declares (e.g. the `compute_kappa_icc.R` JSON, the
  claims list, the ref-verify rows).
- **`dict`** — the layer-② static dictionary (`card_dictionary.json`): flag names/codeNotes
  + term tooltips. Pure data you look values up in; you never author it.
- **`narrative`** — the layer-③ prose payload (`sample_narratives/<x>.json`, §6.1 of
  `01_working/15_*.md`): `cardTitle` / `summary` / per-station `narr` / `judgments`.
  **The renderer NEVER authors prose (R12)** — all human sentences come from here.
- **returns `D`** — the data object the template renders: `verdict` / `redCount` /
  `yellowCount` / `distLine` / `shell` / `stations[]` / `judgments` / `terms`.

The registry (`registry.mjs`) maps `cardType → build`. `buildCard(cardType, dataSource,
dict, narrative)` dispatches. **You wire your module into `BUILDERS` once; you do not edit
other entries.**

## Four steps to add a card

1. **Pick the shell config** — it already exists. `build_payload.mjs` `CARD_PROFILES[cardType]`
   holds your card's `pipelineSteps` / `nextStep` / `railBadge*` / `pipelineTag*` /
   `decisions` / `signoffPoint`. SP1–SP7 + claims skeletons are pre-wired (Round-4). You
   reuse it via `shellOf(cardType)` (or it's baked in by `assembleCardD`); you do NOT
   re-author the shell.

2. **Pick the stations + bodyKinds** — per §6.3 of `01_working/15_*.md`. Order the left
   reasoning timeline as `[{num, kicker, title, narr, tone, bodyKind, bodyData}]`. Choose
   each `bodyKind` from the EXISTING primitives only:

   | bodyKind | what it renders | reuse for |
   |---|---|---|
   | `effect` | forest + effect table (top-level `D` fields) | SP5/SP6 station 1 |
   | `het`    | I² ring + heterogeneity table | SP5/SP6 station 2 |
   | `flags`  | funnel + triggered-flags table | SP6 station 3 |
   | `robust` | N/N consistency table (+ pbbar 分歧明细 when pb_correction present) | SP5/SP6 last |
   | `table`  | bordered table: header row + data rows, optional per-row status dot + mono code badge | SP1/SP3/SP4/SP7/claims — the workhorse |
   | `gauge`  | a 0–100 ring (ring() geometry) + severity word + clause | SP2 κ / SP3 ICC |
   | `snapshot` | an `<img>` inside the `#fafafa` evidence box (+ quote/anchor) | SP4 source screenshot |

   Statistical bodies (`effect`/`het`/`flags`/`robust`) read top-level `D` fields (one
   statistical context per card). Non-statistical bodies (`table`/`gauge`/`snapshot`) read
   the station's own `bodyData` (a card may hold several tables/gauges).

3. **Pick the judgments** — the right "你的裁决" rail (1–3 human decision points, 13b §1;
   high-cardinality row-checking moves to LEFT station tables per D8/R14). These live in the
   `narrative.judgments` array; your builder just passes the narrative through.

4. **Reuse vocabulary; invent nothing.** Every visual element you emit must come from the
   primitives above. **If 13c content seems to need an element the design lacks, reuse the
   closest existing primitive and note it — do NOT add a new color / radius / spacing / font
   / SVG shape.** (e.g. a "progress bar per field" → reuse the gauge ring or a table cell;
   a "callout" → reuse the `#fafafa` evidence box.) The reviewer must see "same designer."

## bodyData shapes (the new primitives)

```js
// table
{ columns:['列1','列2',…],
  rows:[ { dot:'#067647'?, code:'SSOT_ID'?, cells:['首列文本', '值', {text:'值', tone:'problem'|'action'|'ok'}?] } ],
  caption:'可选脚注' }

// gauge  (ring()-driven; band color from palette tone, NOT a new color)
{ value:80,            // 0–100 (drives the arc)
  display:'.82',       // big center label (e.g. κ as .82, or "80%"); omit → shows value
  gaugeLabel:'κ',      // small label under the number
  tone:'ok'|'action'|'problem',   // → palette color #067647/#b54708/#b42318
  word:'一致性强', clause:'plain-language sentence',
  rowColumns:[…]?, rows:[…]? }    // optional inline table under the gauge

// snapshot  (<img> in the #fafafa evidence box; quote-only fallback — never fabricate)
{ label:'原文证据', img:'snap/Sxx_loc.png'|null, alt:'…', quote:'原文片段', anchor:'p.6 Table 2' }
```

## North-Star-#2 同构 (the verdict light is SCRIPT-computed, not LLM-judged)

The statistical cards derive `verdict`/counts from the audit flag JSON (`level`s, NEVER
re-judged). The non-statistical cards derive them from a SCRIPT-computed status: the
`compute_kappa_icc.R` `overall_verdict` (κ/ICC pass/caution/full_review/block), the
`verify_http.py` HTTP status (green/yellow/red), the claim↔data match (✓/✗/?), the seed
recall hard gate. `shell_common.mjs::assembleCardD({status, …})` maps that status onto the
shell's verdict light via `verdictFromStatus`. **A builder must pass a script-derived
status — it must not "look at the numbers and decide red".**

## Collision-free guarantee

Builders are independent modules. 4B/4C each ADD their own `cardBuilders/spN_*.mjs` +
their narrative + their sample; they do not edit each other's modules, `registry.mjs`'s
logic, or the shared `card_template.dc.html` / `build_payload.mjs` statistical core. The
skeleton modules shipped here (`sp1/sp2/sp3/sp4/sp7/claims`) are working scaffolds: they
wire the pattern with demonstrative content; a sibling replaces the demo `bodyData` mapping
with the real 13c fields and authors the narrative. `shell_common.mjs` + `statistical.mjs`
are shared helpers — extend by adding, not by rewriting.

## Files

- `registry.mjs` — cardType → builder map + `buildCard()` dispatch. (S6 Round-4)
- `statistical.mjs` — SP5/SP6 builder (delegates to `build_payload.mjs::buildPayload`). (S6 Round-4)
- `shell_common.mjs` — shared plumbing for non-statistical builders (`assembleCardD`,
  `shellOf`, `verdictFromStatus`). (S6 Round-4)
- `sp1_search_freeze.mjs` · `sp2_screening_kappa.mjs` · `sp3_calibration.mjs` ·
  `sp4_numeric_verify.mjs` · `sp7_citation_verify.mjs` · `claims_vs_data.mjs` — SKELETON
  builders (S6 Round-4; siblings fill content).
- Shell config: `../build_payload.mjs` `CARD_PROFILES` (skeleton profiles for all 8 cards).
- Dictionary: `../card_dictionary.json` (`cardTypes` map + non-statistical terms).
- Live proof: `../render_sp5_sample.mjs` → `../sample_cards_html/SP5_uni_danger.{html,png}`.
