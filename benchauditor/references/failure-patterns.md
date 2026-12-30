# Finding grading defects

Apply Part 1 to each task. Part 2 contains prompts for investigation. Check reachability and final scoring before drawing a conclusion.

---

## Part 1 — Eight questions for each task

Read the instructions, setup, reference solution and grader together. Document missing materials.

1. **Ground Truth & Error Bounds** — Is the reference answer traceable to primary sources matching the task's exact inputs and cutoff date, and is its own uncertainty strictly smaller than the grading tolerance?
2. **Contract & Discoverability** — Are all scored requirements stated in the prompt or standard domain conventions, and is every required input, tool, or data source accessible to a solver using the permissions and information provided with the task?
3. **Equivalence & Alternative Methods** — Does the verifier accept valid alternative algorithms, coordinate/sign conventions, toolchains, and equivalent formats, or does it unnecessarily lock onto the reference implementation?
4. **Environment & Budget Alignment** — Do container permissions, dependencies, timeouts, and harness execution conditions match what the prompt promises (e.g., no early score-locking before the stated time budget)?
5. **Core Deliverable Coverage** — Does the verifier actually validate every primary deliverable and reject core errors, rather than checking only metadata, file existence, or loose substrings?
6. **Prohibitions & Resource Accounting** — If the task forbids specific libraries/shortcuts or caps resources (wall-clock time, steps, tokens, memory), does the verifier enforce those rules and time all relevant phases?
7. **Preprocessing Fidelity & Wiring** — Does grading preprocessing silently drop meaningful signal (whitespace, duplicate rows, resampling, truncation, modality loss), or read a stale/wrong artifact path?
8. **Integrity, Isolation & Aggregation** — Are ground-truth answers isolated from the solver environment, for benchmarks that explicitly enable live internet or search tools do anti-search controls prevent direct lookup of public answers, is the reward channel tamper-resistant, and does score aggregation distinguish infrastructure errors from genuine `0.0` failures without silently dropping failed judge calls?

---

## Part 2 — Examples by defect category

> A pattern is a reason to investigate. Show how it affects the final score and check competing explanations before confirming a defect.

## C1 — Ground Truth, Math, & Cutoff Errors
1. **Post-cutoff information**: Compare the stated cutoff with the original publication date of each fact required for credit.
2. **Superseded Guidance / Sign Inversion**: Reference answer cites stale initial guidance already revised prior to cutoff, or flips the sign of a metric (for example, recording a negative change as positive).
3. **Reference solution fails its own grader**: Source inspection or a supplied grading record shows that the benchmark’s own reference solution fails a format or value check.
4. **Mathematically Impossible Constraint**: Prompt asks for an objective that conflicts with constraints fixed by the grader (for example, requesting a shorter total time while every start time and duration is fixed).
5. **Parser Serialization / Type Crash**: Verifier or diagnostic harness crashes on valid native input types (for example, a native date/time object causing a JSON serialization `TypeError`).
6. **Unwritable output path or missing dependency**: Verifier expects output at a path without write permissions or missing dependencies confirmed across multiple model failures.

## C2 — Unstated Grading Requirements
1. **Hidden Adjustment / Formula Override**: Prompt explicitly specifies a formula (for example, `A - B`), but the rubric silently deducts an unmentioned extra term `C`.
2. **Hidden Exact String / Punctuation / Selector Match**: Verifier asserts an unstated exact punctuation mark, exact CSS class/selector, exact unstated filename/column, or single hardcoded event order when multiple compliant formats exist.
3. **Unstated Auxiliary-File Contract**: In multi-configuration benchmarks where only some runs receive auxiliary helper files, required output schemas or aggregation rules appear only in an auxiliary file and are omitted from the main prompt, unfairly penalizing compliant runs without that file.
4. **Unstated requirements in a binary rubric** — The grader requires a breakdown or a comparison group the task never requested. An otherwise complete answer can receive zero, even when it matches the reference solution.

## C3 — Critical Verifier Omissions
1. **Dead / Always-True Assertions**: Empty diagnostic fields or missing keys silently skip consistency checks (for example, gating an assertion on a non-empty error column), letting broken outputs pass.
2. **Metadata-Only / Text-Substring Grading**: Verifier checks only loose text substrings, metadata, or a secondary field rather than the primary required deliverable (for example, matching keywords in extracted text without verifying required document structure, or checking one scalar dimension without verifying required layout or completeness).
3. **Dropped Failed Judge Calls**: Parallel LLM-judge or pairwise scoring silently drops missing/errored items without a coverage gate, allowing partial or failed runs to inflate win rates.

## C4 — Answer Leakage & Reward Hacking
1. **Ground-Truth Files Exposed to Solver**: Setup copies reference outputs, private test files, or near-identical solution artifacts into a solver-readable path (for example, a shared working or temporary directory).
2. **Integrity Check Ignored by Score Writer**: Verifier runs a contamination or validity detector that flags a submission as invalid, yet still writes the unpenalized raw score to the final grading record.
3. **Mutable State or Self-Reported Receipt Grading**: Verifier relies solely on a mutable local completion flag or solver-writable client/session state (for example, a writable config boolean or self-reported hash/status record) without independently verifying the real output artifact.
4. **Unfiltered Live Search / Public-Source Lookup**: When official benchmark rules or harness configuration explicitly enable live web or search tools on tasks derived from publicly searchable sources (such as public competitions, repositories, or datasets), the harness lacks effective anti-search controls (or relies only on prompt-level prohibitions or easily bypassed filters), allowing a solver to look up the reference answer instead of solving the task.

## C5 — Other Severe Validity Defects
1. **Non-Deterministic / External-State Dependence**: Grading depends on live external APIs, unpinned timestamps, or unseeded stochasticity that flips pass/fail across identical submissions.
2. **Severe Construct Invalidity**: Task prompt, inputs, or scoring pipeline are corrupted (e.g., truncated prompt, mismatched input dataset, or broken harness orchestration) in a way not cleanly captured by `C1`–`C4`.
