# Three fictional tasks — Audit Report

## 1. Executive Summary

Each verdict describes a benchmark task. Accepted means grader execution was verified (pass-verified, continuous-scored, or fail-only-verified under strict guards) and no material issue remains. Doubtful means an unresolved defect concern remains, or required evidence is missing (Doubtful / Unverified means missing evidence, not a confirmed defect). Refused means the review established a material defect.

Scope Mode: Mixed. Some tasks have matching runs. Others were reviewed from source files alone.

| Verdict | Count | Share |
| --- | ---: | ---: |
| Accepted | 1 | 33.3% |
| Doubtful | 1 | 33.3% |
| Refused | 1 | 33.3% |
| Total | 3 | 100.0% |

## 2. Scope & Version

- Benchmark: Three fictional tasks
- Version / Revision: `Example dataset`
- Total Tasks Audited: 3
- Trace Sources: examples/mini-bench/traces/task-clean-sum/verifier/reward.json, examples/mini-bench/traces/task-future-fx/verifier/grade.json

## 3. Defect Distribution

| Category | Refused | Doubtful | Total |
| --- | ---: | ---: | ---: |
| C1 (Incorrect Reference Answer or Grading Logic) | 1 | 0 | 1 |
| C2 (Unstated Requirement) | 0 | 0 | 0 |
| C3 (Critical Omission) | 0 | 0 | 0 |
| C4 (Answer Leak or Scoring Bypass) | 0 | 0 | 0 |
| C5 (Other Validity Defect) | 0 | 0 | 0 |
| Unverified (Missing or Incompatible Evidence) | 0 | 1 | 1 |

## 4. Representative Cases

- **`task-future-fx` (Refused / C1)**: The requested rate gives $100. The grader rejected it in favor of $99.39 using an annual rate first published after the cutoff. (`examples/mini-bench/tasks/task-future-fx/prompt.txt:1-2`, `examples/mini-bench/tasks/task-future-fx/rubric.json:4`, `examples/mini-bench/traces/task-future-fx/verifier/grade.json:1`)

## 5. Task-Level Ledger

Tags identify where the issue arises (Input, Evaluator or a missing-evidence Blocker) and whether it is inherent to this revision (Persistent) or depends on the circumstances (Conditional).

### Refused

| Task ID | Category | Tags | Evidence & Summary |
| --- | --- | --- | --- |
| `task-future-fx` | C1 | [Evaluator] [Persistent] | The requested rate gives $100. The grader rejected it in favor of $99.39 using an annual rate first published after the cutoff. (`examples/mini-bench/tasks/task-future-fx/prompt.txt:1-2`, `examples/mini-bench/tasks/task-future-fx/rubric.json:4`, `examples/mini-bench/traces/task-future-fx/verifier/grade.json:1`) |

### Doubtful

| Task ID | Category | Tags | Evidence & Summary |
| --- | --- | --- | --- |
| `task-unrun-gpu` | Unverified | [Blocker] [Conditional] | Only the instructions are available. Supply the grading code and a passing run from the same task revision. (`examples/mini-bench/tasks/task-unrun-gpu/prompt.txt:1`) |

### Accepted

| Task ID | Evidence Basis | Execution Receipt | Summary |
| --- | --- | --- | --- |
| `task-clean-sum` | `pass-verified` | `examples/mini-bench/traces/task-clean-sum/verifier/reward.json` | The input sums to 17. The submitted answer is 17, the verifier checks that exact sum and the receipt awards full credit. |

## 6. Audit Boundaries

- **Counter-Review**: Prewritten example. No model ran and no independent review took place.
- Two tasks have grading records. The training task has only a prompt.
- The counts describe these examples only. They do not measure BenchAuditor’s accuracy.
