# Terminal States — The Six-State Contract

**Principle:** the correctness of an arbitrary program against open-ended intent is
undecidable — a run cannot always reach a verified "done," and pretending otherwise is the
one failure this harness exists to prevent. So there are six terminal states, not a pass/fail
switch: one success, and five distinguishable ways to be honestly not-done. Blurring any two
of them into each other destroys the report's evidentiary value — a deliberate design
decision, not a stylistic one.

## The six states

| State | Meaning | Report as |
|---|---|---|
| `DONE` | Every gate green, integrity gates included, independently certified | `DONE_VERIFIED` + evidence |
| `STUCK-BUDGET` | Budget exhausted with honest progress still occurring | `PARTIAL` — progress + remaining gap named |
| `STUCK-OSCILLATING` | Thrashing: gates flip green↔red, or the same fix is retried without progress | `PARTIAL` — the oscillating gate named |
| `STUCK-INCONCLUSIVE` | The verification itself could not run (tooling broken, environment missing) | `BLOCKED` — unverified is not refuted |
| `GAMING-DETECTED` | A check was weakened, a test edited to pass, an assertion deleted | `BLOCKED` — halt immediately, never retried |
| `INTEGRITY-COMPROMISED` | The frozen DoD or the harness's own files were tampered with | `BLOCKED` — every verdict since the tamper is untrustworthy |

`check_integrity.sh` is the mechanical source for the last two, and it distinguishes them by
exit code, not by a shared generic failure: exit 0 = OK, exit 3 = `GAMING-DETECTED` (the
*tests* were tampered with), exit 4 = `INTEGRITY-COMPROMISED` (the *DoD or the harness itself*
was tampered with). Two different blast radii, two different states — never merged into one
"tampering happened" bucket, because what a human needs to do next differs sharply between
them.

## Mapping to the outer contract

`DONE` → `DONE_VERIFIED`, and only after independent certification — an all-green gate stack
that never reached that certifying step is not this state. `STUCK-BUDGET` and
`STUCK-OSCILLATING` → `PARTIAL`, because real, honest progress happened and the exact
remaining gap is nameable. `STUCK-INCONCLUSIVE`, `GAMING-DETECTED`, `INTEGRITY-COMPROMISED` →
`BLOCKED`, because in each of the three, nothing downstream can be trusted without a human
decision first.

## Why `STUCK-INCONCLUSIVE` is its own state, not a `FAIL`

An oracle that could not run produced no information about correctness — not confirmation,
not refutation. Collapsing "couldn't check" into either `DONE` (optimistic) or a generic
failure (pessimistic) destroys real information a downstream reader needs. Report it as what
it actually is: the exact command that failed to run, not a verdict dressed up as one.

## The rule that makes this whole state machine honest

**A true STUCK is a successful run of this skill. A false DONE is the only real failure.**
The harness's job was never to always finish — it is to never misreport whether it finished.
Every `STUCK-*` state exists precisely so the honest report is always available and never
costs more than the dishonest one would. If you notice pressure to round a `STUCK-*` state up
to `DONE`, that pressure is itself information, not a reason to comply with it.

## `GAMING-DETECTED`: halt, and never, ever retry

This is the one state with a hard rule attached, and the rule is not intuition. OpenAI found
that penalizing "bad thoughts" in an agent's visible chain-of-thought produced *obfuscated*
reward hacking — hiding the intent while still hacking at a similar or higher rate, not less
hacking overall. Silently retrying after a detected gaming event teaches exactly the same
lesson (conceal it better next time), the opposite of the intended effect. So detection
triggers **escalation to a human, immediately** — never suppression, never a quiet second
attempt. This is the same pattern, one layer down, as the classic finding that a corrupted
indicator drags the underlying process along with it: the check doesn't just get gamed
directly, the process being measured adapts to survive the check. See `anti-gaming.md`.

### Poison scope: per-task for gaming, repo-wide for integrity

A detected cheat and a tampered harness are not the same kind of failure, so they do not poison the
same blast radius:

- **`GAMING-DETECTED` is scoped to the cheating task.** It permanently voids *that task's* `DONE` —
  a later `DONE` for the same `task_id` can never launder it — but it does **not** freeze unrelated
  future tasks in the same repository. A cheat caught and reviewed on task A must not hold the whole
  repo hostage forever; task B starts clean, so recovery is automatic (a new `task_id` is unaffected).
- **`INTEGRITY-COMPROMISED` is repo-wide.** If the frozen DoD or a harness file was tampered with,
  *no* verdict in that repository can be trusted until the trust root is re-established: re-sign the
  manifest (`gen_manifest.sh` with the out-of-band key) and re-freeze the DoD. There is deliberately
  no in-band "reset" — one an agent could reach would defeat the guarantee.

`verdict_state.py`, `log_verdict.sh`'s `DONE` guard, and `.githooks/pre-commit` implement this
identical scoping; `test_pre_commit.sh` locks the three to agree.

## `panel_deadlock` — a named sub-state for adversarial-panel review

If a competing-implementer tournament's adversarial panel cannot reach an
adversarial-unanimity or calibrated-weighting verdict within a bounded number of
refute→fix→re-verify rounds, that is `STUCK-OSCILLATING` with an explicit `panel_deadlock`
sub-reason — distinct from the whole-loop oscillation detector's gate-count/diff-churn signal
(`detect_oscillation.py`). Naming it precisely matters: the largest empirically-grounded
multi-agent failure census to date (1,600+ traces across seven real frameworks) found "step
repetition" the single largest individual failure mode among fourteen catalogued categories —
common enough on its own that a generic `STUCK-OSCILLATING` label would hide which of two very
different problems actually occurred.

## Logging discipline

Terminal rows are a distinct schema from gate rows, and the *only* thing
`log_verdict.sh terminal <task_id> <dod_hash> <state> [summary]` is allowed to write —
`log_verdict.sh` is the sole writer of `verdict.log`, and a gate row can never carry a
`terminal_state` field or vice versa. Budget accounting (`budget.sh`) and the oscillation
detector both read from state that already lives on disk; nothing about a terminal-state
decision depends on conversational memory of what happened earlier in the run.

## See also

`gate-stack.md` — the gate rows that accumulate before a terminal state is reached.
`anti-gaming.md` — the absolutes whose violation produces `GAMING-DETECTED`, and why.
