---
name: do-cliff-tables
description: Render maturity, benchmark, coverage, or current-vs-gaps comparisons as compact fixed-width cliff-bar tables (10-step visual bars, aligned percentages, status dots, and one-phrase diagnoses) in Markdown and boxless Overprint HTML.
disable-model-invocation: false
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# do-cliff-tables

Compress multi-stage pipelines, open-vs-closed benchmarks, and current-vs-gaps audits into a single scannable visual cliff where quantity, health, and diagnosis live on one line.

## Purpose

Replace sprawling comparison paragraphs with one high-density visual table that exposes immediately where capability, readiness, or coverage drops off a cliff. Each row pairs a 10-block visual bar and aligned percentage with a semantic status dot and a single concrete gap statement.

## When to use

- Comparing current capability vs. remaining gaps across an ordered workflow or architecture pipeline (for example, 12-stage chip design, CI/CD pipelines, or security posture).
- Comparing two series side by side (for example, closed vs. open-weight models, before vs. after optimization, or local vs. cloud coverage).
- Summarizing benchmark saturation, test coverage, or migration readiness in chat, RFCs, research notes, or Overprint HTML reports.

Do not use this format for narrative prose, single scalar KPIs, or ungrounded estimates presented as measured benchmarks. Keep wording plain and concrete; avoid filler.

## Inputs

- Ordered list of stages, components, or benchmark suites (sequential pipeline order or ranked by impact).
- One or two comparable 0–100% numeric series with an explicit measurement basis (live leaderboard score, pass rate, coverage %, or clearly labeled synthesis estimate).
- Optional short evidence/benchmark identifier column.
- One verified status level and one concrete gap or diagnosis phrase per row.

## Workflow

### 1. Freeze row order and measurement basis

1. Order rows along the natural execution flow (for example `01` through `12`) so the reader sees exactly where performance drops off.
2. Separate parallel or secondary tracks (such as Analog below Digital, or Ops below Core) with a full-width horizontal divider (`────...`).
3. Verify every percentage against primary sources or test output. Never invent precision; if a stage has no public benchmark or measurement, label it explicitly (`NONE public` or `unmeasured`) and state the basis in a short note.

### 2. Format the fixed-width Markdown cliff-bar table

Render the table inside a fenced `text` code block with at most 5 columns so lines stay scannable without wrapping badly:

1. **Stage column (~20–22 chars):** zero-padded index plus concise label (`04 RTL Coding`, `10 Detailed Routing`).
2. **Primary bar column (+ optional secondary bar column):** 10-character Unicode block bar (`█` repeated `floor((pct + 5) / 10)` times, padded with `░` to 10 blocks) followed by a space and right-aligned integer percentage (`██████████ 98%`, `██░░░░░░░░ 15%`).
3. **Reference column (optional, ~22–26 chars):** active benchmark, tool, or verifier name (`Build-A-Chip (67 vs 11)`, `NONE public at <=7nm`).
4. **Status & diagnosis column:** semantic dot (`🟢` solved/saturated, `🟡` working with friction, `🟠` early/brittle, `🔴` wide-open gap) followed by one specific phrase naming the exact blocker or proof number.

See [references/examples.md](references/examples.md) for the golden 12-stage chip-design specimen and a software-migration specimen.

### 3. Pair with structural takeaways and action split

Immediately below the table:

1. List 3–4 numbered structural gaps explaining *why* the cliff appears, citing concrete numbers or failure modes.
2. Add a concise **Reuse vs. Build** (or **Keep vs. Fix**) split when the reader is deciding where to invest engineering effort.

### 4. Render boxless Overprint HTML when producing web reports

When embedding the table inside an HTML report or Overprint page (`vincentkoc/overprint`), use the borderless hairline dual-bar pattern in [references/overprint-dual-bar.md](references/overprint-dual-bar.md):

- Zero rectangular card borders around rows or tables; use subtle hairline dividers and hover washes.
- Use Overprint semantic tokens (`--op-blue` for series A, `--op-action` for series B, and `--op-good`, `--op-yellow`, `--op-orange`, `--op-danger` for status dots) with `font-variant-numeric: tabular-nums`.

### 5. Verify alignment and factual hygiene

Before delivering:

- Confirm every column separator (`│`) aligns vertically across all rows.
- Confirm every bar's filled block count equals `floor((pct + 5) / 10)` (half-up rounding).
- Confirm estimates vs. direct leaderboard measurements are transparently distinguished and zero private paths or secrets appear in public artifacts.

## Outputs

- One aligned fixed-width Markdown cliff-bar table (and/or boxless Overprint HTML dual-bar table when building a web view).
- 3–4 concrete structural gap bullets and an optional Reuse-vs-Build action summary.
- Explicit caveat line noting any synthesis estimates or missing benchmark coverage.

## Flow

```mermaid
stateDiagram-v2
    [*] --> FreezeScope
    FreezeScope --> CheckEvidence: Rows ordered & tracks grouped
    CheckEvidence --> FlagUnmeasured: Missing metric or public bench
    CheckEvidence --> ChooseSurface: Numbers verified & basis stated
    FlagUnmeasured --> ChooseSurface: Label NONE / unmeasured explicitly
    ChooseSurface --> RenderMarkdown: Chat, RFC, or Markdown report
    ChooseSurface --> RenderOverprintHTML: Standalone Overprint HTML view
    RenderMarkdown --> VerifyAlignment: 10-block bars + status dots + gap phrase
    RenderOverprintHTML --> VerifyAlignment: Boxless hairline dual-bar CSS
    VerifyAlignment --> Deliver: Vertical alignment & bar-to-pct parity pass
    Deliver --> [*]
```
