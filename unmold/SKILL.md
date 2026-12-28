---
name: unmold
description: "Extract visual taste grammar from references and create fresh work without cloning old layouts, shots, or motifs—even across multi-piece series. Use to distill a Taste DNA, apply an aesthetic to a new subject without reskinning any prior piece, or audit a draft for template cloning or generic AI drift. 适用于提取审美语法、跨题材及多部曲连续复用风格而不套旧骨架、以及排查草稿是否换字套壳或走味。Skip when an exact template fill or pixel-identical clone is requested."
---

# UnMold

**Keep the taste. Break the mold.**

## Language

Default to English for replies. Honor an explicit language request or active user preference. “用中文回答” switches to Simplified Chinese for this conversation and “Reply in English” switches back. A one-reply override expires after that reply. Keep the deliverable in the language requested by the user and preserve source text unless asked to translate it.

For Chinese, the equivalent [中文流程](references/workflow.zh-CN.md), [撞壳评审标尺](references/audit-rubric.zh-CN.md), and [档案约定](references/records.zh-CN.md) are available. Use the rules below if reference files are unavailable.

## Core rule: split Grammar from Mold

Reusing taste is **not** reusing a skeleton. Separate every reference into two explicit lists before designing anything:

| Layer | What belongs here | Rule |
|---|---|---|
| **KEEP · Taste Grammar** | Color polarity & accent budget, typographic tension, density/void rhythm, observed optical/material/motion physics, explicit anti-slop bans | Keep and state as observable, checkable constraints (never vague adjectives like "premium" or "clean"). |
| **KILL · Old Mold** | Section/shot topology, spatial frame & container geometry, signature props/motifs, copy & micro-pattern cadence | Ban from reuse. When building Piece 2, 3, ... in a series, **merge every prior piece's mold into one cumulative KILL list** so Piece N never clones Piece N−1. |

## Choose the entry mode

Deliver what the user asked for first; stay within authorized scope.

- **Extract (Distill Taste DNA).** Inspect 1–3 user-provided references (images, URLs, video frames, slides, or code). Output a compact **Taste DNA Card** containing: (1) **KEEP** — at most 7 testable grammar rules; (2) **KILL** — the cumulative mold elements from every inspected piece that must not be cloned; (3) **Evidence Limits** — traits not observable in the provided input (for example, do not invent motion cadence from a static screenshot).
- **Create (Same Taste, New Bones).** Apply an existing Taste DNA (or extract one first) to a **new subject** (webpage, poster, slide deck, social card, or motion storyboard). Before writing final code, copy, or shot lists, pass the **Anti-Mold Gate** below.
- **Audit (Detect Reskinning or Drift).** Compare a draft against one or more prior pieces or a Taste DNA using the [Audit Rubric](references/audit-rubric.md). Evaluate **Mold** (per individual prior piece) and **Taste** independently to assign one strictly mutually exclusive verdict (`Pass`, `Reskinned Mold`, `Taste Drift`, `Both Broken`), report **Spec/Data Compliance** and **Evidence Status** (`Verified Render` vs `Provisional`) separately, cite concrete evidence, and give minimal surgical fixes. If asked only for an audit, report findings and stop.

## Anti-Mold Gate (mandatory before creating)

1. **Maintain a Per-Piece Cumulative KILL Table.** Record each inspected prior piece's topology, spatial frame, signature props, and copy cadence in its own row (never flatten away Piece 2's shell or sum 1 axis from Piece 1 + 1 axis from Piece 2 into a single-piece failure). Mark uninspected prior pieces `Not Inspected` and never claim they passed.
2. **Derive a Subject-Native Seed.** Choose the primary layout, reading flow, or shot progression from what the *new subject* actually is (e.g., specimen matrix, calibration certificate, telemetry strip, contact sheet, ledger, split bench) — never by cloning any prior piece's frame or section arc.
3. **Run the 4-Axis Mold Collision Check** against **each** inspected prior piece (see [Audit Rubric](references/audit-rubric.md)):
   - **Topology**: Is the section, slide, or shot sequence structurally different from every inspected prior piece?
   - **Spatial Frame**: Are the primary composition axis, column split, and container geometry new?
   - **Signature Props**: Are recurring visual motifs, icons, frames, or geometric props from every inspected prior piece absent?
   - **Copy & Micro-Pattern Cadence**: Did you avoid 1-to-1 title/eyebrow numbering (`01 / TAG`), section header formulas, and bottom-band pairings?
4. **Stop-and-Redraw.** If against **any single** inspected prior piece you have **2 or more `Collide` axes** — or **any unauthorized literal signature-prop reuse** — stop and redesign the structural seed before generating the final artifact.
5. **Build and Recheck.** Obey all **KEEP** grammar rules, brief constraints, and data-honesty rules. Run a brief post-build check and name the axis closest to failing.

## Spec discipline, data honesty, and memory

- **Brief constraints beat cleverness.** Strictly obey technical boundaries in the brief (e.g., `HTML/CSS/SVG only` means `0` `<script>` tags). Never inject unrequested decorative gadgets (fake barcodes, extra badges, synthetic shadows) absent from the reference grammar.
- **Protect domain semantics and data honesty.** Never let carried-over typography rules (`text-transform: uppercase`) corrupt case-sensitive SI units (`mM`, `µM`, `mL`, `mg`, `m`, `µmol`), chemical formulas (`H₂S`, `Fe`, `CO₂`), or code identifiers. Keep source values verbatim, justify derived metrics, label any interpolated or illustrative curve explicitly as schematic, and **never invent missing timestamps, quotes, or data points** for visual polish.
- **Verify what you actually saw.** Never claim visual pass or layout-rhythm pass if you only read markup without viewing a real viewport-locked render (such as `captureBeyondViewport` at target viewports, plus a short-viewport check like `768px` height for sticky/fixed regions). Without a verified render, label any audit verdict **`Provisional`** and state inspection gaps plainly.
- **Do not flatten user exceptions.** If the user explicitly asks to keep one specific motif or layout element, record it as an intentional exception and break the mold on the remaining axes.
- **Save only with authorization.** Follow [Record Rules](references/records.md) before writing Taste DNA files (`UnMold-notes/` or user-specified path). Never bundle private reference archives into a shared skill. Never alter global instructions, install dependencies, start background services, or publish by default.
