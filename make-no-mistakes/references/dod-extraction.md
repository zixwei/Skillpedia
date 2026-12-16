# DoD Extraction — Hardening the Spec Before Freeze

**Principle:** a perfectly-executed misunderstanding still fails the user. No downstream gate
— mutation testing, tamper-diff, an isolated verifier — can catch a wrong goal, because a
wrong goal passes every gate built to enforce it. Spec quality is the first prerequisite, not
a formality before "the real work" — and it is measurable, not a matter of taste:
ISO/IEC/IEEE 29148 gives testable quality characteristics for a requirement (unambiguous,
verifiable, singular, necessary, traceable, among others). This reference turns that into a
procedure `freeze_dod.sh` mechanically checks before anything is allowed to freeze.

## 1. Rewrite the goal structurally — EARS

Free prose hides syntactic and referential ambiguity; a constrained grammar prevents most of
it by construction, before any detection step ever runs. Force every behavior into one of
EARS's templates (Mavin, Rolls-Royce, 2009 — now standard at Airbus, NASA, Siemens; the same
format AWS Kiro's `requirements.md` already generates acceptance criteria in):

| Template | Form |
|---|---|
| Ubiquitous | `The <system> shall <response>` |
| State-driven | `While <precondition>, the <system> shall <response>` |
| Event-driven | `When <trigger>, the <system> shall <response>` |
| Optional feature | `Where <feature present>, the <system> shall <response>` |
| Unwanted behavior | `If <trigger>, then the <system> shall <response>` |

(A "Complex" requirement is just a documented combination of two or more of these — not a
sixth template, an escape hatch for when one clause genuinely needs it.) A goal that resists
this rewrite entirely is usually two goals, or not yet a goal.

## 2. Make acceptance criteria executable — Gherkin

Every acceptance criterion becomes `Given/When/Then` plus **at least one concrete
input→output example** — no example, no criterion. A `Then` with no observable, measurable
outcome is a detection signal, not a finished requirement: try a threshold rewrite before
escalating it to a question. This is what makes the DoD an artifact a test author can act on
directly, closing the "spec says X, test says Y" gap before it ever opens.

## 3. Scan every clause for five ambiguity types

Ambiguity is not one thing. Each type has a distinct fix and a distinct cost-of-late-discovery
— resolving it at spec time is cheap; discovering it in production is the expensive end of
the same curve:

| Type | Symptom | Fix |
|---|---|---|
| Lexical | a word means different things to different readers ("large files") | replace with a measurable threshold |
| Syntactic | grammar allows two parses ("export reports and invoices or download them") | rewrite as one-subject-one-predicate bullets |
| Referential | a pronoun has two candidate antecedents ("when the admin deletes a user, *they* receive an email") | name the antecedent explicitly |
| Semantic / vague predicate | an adjective with no threshold ("fast", "clean", "works") | a measurable NFR, inferred from codebase convention when possible |
| Incomplete specification | happy path stated, error/edge cases silently omitted | enumerate: empty input, error path, concurrency, boundary value |

## 4. Ask vs. assume — the reversibility test

Not every ambiguity is worth interrupting the user for. Apply one test: **if this assumption
is wrong and discovered after implementation starts, does fixing it cost ≥2 files, a
schema/migration change, or a change to a public interface?** Yes → ask, or the run is
`BLOCKED`. No → take the safe default and log it. Cap at **5 questions, batched once**, each
with a recommended answer — exhaustive asking is its own failure mode, and instruction
adherence measurably degrades the longer a clarification round runs. Anything that clears the
test as "safe" goes into the DoD's Assumptions table with a confidence level (High/Medium/Low)
and what would falsify it; ≥5 accumulated assumptions is itself a signal the spec needs a
spike, not more assumptions.

## 5. Hunt latent requirements — the ISO 25010 pass

For every drafted requirement, ask of the *draft itself* (never the user) whether each
characteristic implies a hidden requirement nobody stated: functional completeness/correctness
· performance efficiency · compatibility · usability/interaction · reliability · security ·
maintainability · portability · safety. Worked example: "reject expired invite tokens"
surfaces, under this pass alone, security (no timing leak on the reject path), reliability
(clock-skew handling), and backward compatibility (existing valid tokens still accepted) —
none of which the original sentence mentioned.

## 6. What `freeze_dod.sh` mechanically enforces

Validation happens *before* freezing, not after. `freeze_dod.sh <dod_source.md> <task_id>`
refuses to freeze `.mnm/dod.lock.md` unless every required section is present, naming
whichever one is missing rather than silently freezing a partial contract:

- **Tier** — T/L/M/H/C.
- **Goal**, in structural (EARS) form.
- **Acceptance criteria** — each a Given/When/Then with ≥1 concrete example and its verify method.
- **Non-goals** — falsifiable ("does NOT change X"), not decorative.
- **Write scope** — an explicit file/dir allowlist; this becomes the concrete map the
  write-scope enforcement hook checks every subsequent write against, never a separately
  hand-maintained list.
- **Assumptions** — id, statement, confidence, what would falsify it.
- **Budget** — max iterations per criterion (default 4) and/or a cost ceiling.

On success, `freeze_dod.sh` hands off to `hash_anchors.sh`, which snapshots hashes of the
DoD-listed test globs plus the harness's own files into `.mnm/anchors.json`. This is the
mechanical floor under spec quality — it catches structural incompleteness, not deep semantic
quality, which stays a judgment call made *before* the script is ever invoked.

## 7. After freeze: read-only, not a suggestion

From this point `dod.lock.md` is read-only to every downstream lane — planner, test-author,
implementer alike. Discovering mid-run that the DoD is wrong is a legitimate outcome: stop and
renegotiate with the user. Silently redefining "done" as "whatever got built" is HARKing in
code — one of the anti-gaming absolutes, not a shortcut (see `anti-gaming.md`, Goodhart's
causal variant).

## See also

`gate-stack.md` — how frozen acceptance criteria become gate rows with an oracle tier attached.
`anti-gaming.md` — why the frozen artifact is tamper-detected, not just agreed-upon.
