# Fidelity Discipline — the 铁律 of manuscript-typeset

> The soul of this skill (blueprint §1.2-9): **the typeset layer must not alter any
> number, citation, or claim.** In the real battle this lived as agent self-discipline
> plus one sentence — "No verified number, citation, or claim was altered." G8 upgrades it
> to a machine assertion, `fidelity_check.py`, that **blocks delivery (exit 2)** the moment
> the rendered output drifts from the source. There is **no `--warn-only`**: the 铁律 never
> downgrades.

This document states what the assertion covers, how it normalises, and — honestly — what
it does **not** cover.

---

## 1. What the gate is

`fidelity_check.py --source <strip-cleaned md> --rendered <tex/docx/md>` extracts the
**number** and **citation** multisets from both sides and fails on drift. The source is the
**strip-cleaned** input (so internal traces already removed are absent from both sides and
never cause a mismatch); the rendered side is the actual product (LaTeX, Word, or the clean
markdown).

Exit codes: `0` pass · `1` input/read error · `2` fidelity violation. `typeset.py` runs the
gate on every produced artifact and refuses to deliver any artifact that fails.

## 2. What it COVERS (the drift it catches)

The format layer's real failure mode is to **drop or mutate** a value during conversion — a
Unicode fallback that eats a minus sign, a pandoc table cell that mangles. The gate uses **two
asymmetric rules**, each grounded on what a byte-faithful render actually does:

**Rule 1 — EXTRA (any injected/changed value).** A byte-faithful render **never invents a
number** — measured directly: on the golden replay the set of numbers in the output that are
not in the source is **empty**. So the gate FAILS on **any** number that appears in the output
but not the source, regardless of shape. This is what catches a *changed* value (a change
injects its new value: `0.30 → 0.31` injects `0.31`; `28 → 82` injects `82`) and every plain
**integer-count** mutation — study counts, PRISMA record counts (thousands-aware: `23,626`),
sample sizes in a bare table cell.

> **Residual gap (narrow, documented):** because EXTRA is a multiset difference, a change to
> an **unlabelled bare integer** whose new value *already occurs elsewhere in the source* (e.g.
> `28 studies → 82 studies` when `82` also appears as a page number) produces no surplus and is
> not blocked — it surfaces only as a missing-bare `[info]` (`28`). This requires a triple
> coincidence (unlabelled, bare, colliding value) and does **not** affect data-shaped values,
> **label-bound counts** (`N = 28 → 82` fails via `rel=28`), or DOIs. Closing it would need a
> context-aware (number+noun) comparison — deferred; the bare-number review count surfaces it.

**Rule 2 — MISSING load-bearing.** A **dropped** load-bearing number or DOI FAILS. Load-bearing =
- **Data-shaped values** — every number carrying a decimal, percent, or explicit sign:
  effect sizes, CI bounds, p-values, `%`, `τ²`, weights, signed effects (incl. Unicode minus);
- **Label-bound relations** — a value bound to a statistical label *with its operator*:
  `k = 7`, `N = 487`, `p < .001` (a flipped comparator `p < .001 → p > .001` changes the
  token and fails). Thousands-aware; source markdown de-emphasised (`*N*`→`N`) and the render's
  `\textless`/`\textgreater` restored to `<`/`>` so the binding is seen identically both sides;
- **DOIs** — reference identifiers, compared exactly.

The MISSING direction is scoped to load-bearing because it is the ONE direction the format
layer legitimately uses: it drops source-only scaffolding (a reference page number, a
DOI-embedded year, a heading count the engine renders differently). Those **bare** missing
integers are reported for review, not gated (Rule 2 does not fire on them) — see §4c.

Net effect: a silent value mutation always surfaces (change → EXTRA; drop of a statistic →
MISSING load-bearing). The only uncovered case is a *pure deletion* of an incidental bare
integer with no replacement, which is reported, not blocked.

Empirical anchor: on a field-proven `_body.tex` (85 KB), the extractor recovers 507 number
tokens and 92 citation tokens, including every headline statistic
(`g = 0.42`, `[0.21, 0.63]`, `N = 487`, `I² = 47%`, `p = .840`, `−0.02`) with the Unicode
minus normalised to ASCII.

## 3. Normalisation — typographic only, never semantic

The gate erases only differences the format layer legitimately introduces; it never erases a
difference in **value**:

| Normalised (judged equal) | Kept distinct (a real change) |
|---|---|
| Unicode minus `−` (U+2212) ↔ ASCII `-` | `0.30` vs `0.31` (different value) |
| LaTeX shells `\emph{g}`, `\%`, `\textsuperscript{2}`, `$…$` → plain | `0.30` vs `0.3` (**trailing zero kept** — a precision change is a content change) |
| docx run splitting (`<w:t>` runs re-joined) | `+0.30` vs `0.30` (a dropped sign) |
| leading-zero style `0.30` ↔ `.30` (value identical) | `2019` vs `2018` (a year) |
| layout dimensions (`11pt`, `0.5in`) and the LaTeX **preamble** are excluded (not content) | any digit inside prose, a table cell, or a reference |

Structural identifiers whose digits are not content are excluded from the number multiset:
DOIs/URLs are compared as citation tokens (not as their component digits), and letter-first
alphanumeric IDs (`e0332111`, `X999Z`, figure refs like `Fig1`) are masked so they leak no
phantom number fragments.

## 4. What it does NOT cover (declared honestly, not papered over)

**(a) Name↔value binding — the third kind of check (G7 re-verification lesson).**
The gate proves the *values in the input were transcribed faithfully*. It cannot see whether
those values were *bound to the right study name in the input itself*. If an upstream table
says "Costa's 0.77" but mislabels it "Abbott et al.", the gate sees the **same
(wrong) binding on both sides** and passes. "A name attached to the wrong number" is a
**third kind of check**, distinct from both layout QC and value comparison, and it is
**outside the typeset layer's responsibility** (the layer preserves the binding; it does not
audit it). Required honest action — put this verbatim in `BUILD_NOTES.md`:

> *Faithful transcription verified; the name↔value binding correctness of the input is the
> upstream author's responsibility (the typeset layer preserves it, it does not audit it).*

For any deliverable that binds a **study name to a value** (Table 1, forest/figure notes),
recommend the signing author **spot-check a sample of rows** — this is exactly the check the
G7 re-verification caught being skipped.

**(b) Prose-claim semantics.** The 铁律 names "claim", but a token comparison cannot verify
that a *sentence's meaning* is unchanged — only that the numbers and citations the claim
rests on are intact. Wording is not paraphrased by faithful pandoc conversion, so this is a
low residual risk, but the gate's guarantee is scoped to **numbers + citations**, not to
prose semantics. (This is why the skill never auto-translates or re-words: see blueprint R9.)

**(c) Pure deletion of an incidental bare integer — surfaced, not gated (the one asymmetry).**
Only the **MISSING** direction is scoped (Rule 2 above); the **EXTRA** direction gates *every*
number, so a *changed* bare integer is always caught (its new value is an EXTRA). What is
*not* gated is a **pure deletion** of a source-only incidental bare integer — a reference
page/issue number, a DOI-embedded year, a heading count the engine renders differently. These
are re-tokenised differently by the format layer (a DOI's embedded `…2024…` is masked in the
markdown but can survive a break in the render; a `(k = 28)` heading count is dropped by the
engine; `687–726` page ranges), so gating their *disappearance* would **false-fail a
byte-faithful render** — observed directly while bringing up the golden replay (the source
carries ~26 such tokens the render legitimately omits; the render invents **zero**). They are
reported with a running count so a large or unexpected delta is visible for author review, and
BUILD_NOTES states this scope limit explicitly rather than over-claiming "no number was
altered". Author-year citation *keys* are surfaced the same way (the author head is
reflow-fragile), while citation IDENTITY is hard-gated through DOIs. *(Verdict lives in
`fidelity_check.check()`: EXTRA = `out_nums - src_nums`; MISSING load-bearing =
`_tokens.protected_number_tokens` on de-emphasised text, minus DOIs.)*

## 5. Why a machine gate and not a sentence

A faithfulness *sentence* asserts a property nobody re-checked; a faithfulness *gate*
re-checks it on every build and refuses to ship on failure. The cost is one comparison per
artifact; the cost of skipping it is a silently corrupted statistic in a submitted
manuscript — the single most credibility-destroying error an academic deliverable can carry.
