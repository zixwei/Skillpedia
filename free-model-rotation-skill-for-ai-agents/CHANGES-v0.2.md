# CHANGES.md — free-model-rotation v0.1 → v0.2

## Summary

v0.2 is a **major revision** driven by two investigations (failover-evolution + failover-practice, both 2026-12-09). It adds a phased implementation plan, a continuous improvement loop, a shared model status board, expanded benchmark metrics with a separate compression pool, and a detailed error classification table — all grounded in observed failure patterns and concrete config values from real-world operations.

---

## Structural additions

| Section | v0.1 | v0.2 |
|---------|------|------|
| Phased implementation plan | ❌ | ✅ 3 phases, 12 measures with concrete settings & sources |
| Continuous improvement loop | ❌ | ✅ Monthly automated collection/classification/update/publish |
| Model status board (status.json + STATUS.md) | ❌ | ✅ Shared GitHub repo design, honesty notice |
| Expanded benchmark metrics | 2 metrics (latency, pass rate) | 7 metrics + compression pool |
| Error classification table | ❌ | ✅ 11 classes with retry/fallback/backoff actions |
| Swap rules | 4 rules | 6 rules (added auto-demote + exploration) |
| Monthly survey | Manual | Automated + report generation + unconfirmed items list |
| Adoption checklist | 5 items | 7 items (added observed max input, compression suitability) |
| Anti-patterns | 4 | 7 (added 3 from observed failures) |
| Unconfirmed items | ❌ | ✅ 20 items table |

---

## Detailed changes by v0.1 section

### Canonical state
- **Added**: Model status board as additional canonical artifact (published to `free-model-rotation-skill-for-ai-agents` repo).
- **Clarified**: Board is not real-time; unmeasured fields = "未確認".

### Weekly benchmark
- **Expanded from 3 to 5 micro-tasks**: added long-context retrieval, tool-use/structured-output, compression fidelity.
- **Added metrics**: 429 rate, observed context window, compression quality (ROUGE/semantic similarity), compression speed, cost per 1k tokens.
- **Separate compression pool** (`compression_pool`): independent candidate list, bench tasks, fallback chain (haiku → flash → mini → deterministic truncation), separate quota/gateway instance.

### Swap rules
- **Rules 1–4**: unchanged from v0.1.
- **Added Rule 5**: Auto-demote on composite score bottom 20% for 3 weeks + circuit OPEN experienced.
- **Added Rule 6**: 5% exploration allocation to lowest-score healthy candidate.

### Monthly survey
- **Automated**: GitHub Actions / cron execution.
- **Output**: Markdown report with benchmark trends, failure tally, cost trajectory, new/removed models, unconfirmed items → PR.
- **Scope**: Added data logging policies to verification checklist.

### Adoption checklist
- **Added**: Observed max input tokens initialization (corrected on first `too large`).
- **Added**: Compression pool suitability assessment.

### Anti-patterns
- **Added 3**:
  1. Relying on catalog context-window values without observed-limit learning (causes P4, P13).
  2. Allowing deterministic errors to retry indefinitely (causes P6).
  3. Sharing quota between main conversation and compression assistant (causes P3, P8).

---

## New sections (no v0.1 counterpart)

### 1. Phased implementation plan (core actionable content)

**Phase 1 — Hermes-side immediate** (3 measures):
- 1.1 Measured context-window cap & oversized-session reset — sources: LiteLLM `enable_pre_call_checks` + `context_window_fallbacks`, FreeLLMAPI PR #1724/#1725
- 1.2 Jittered exponential backoff + Retry-After respect + deterministic-error cutoff — sources: AWS/Google/Anthropic/OpenAI standard, Bifrost provider retry hints, FreeLLMAPI 2-3 retry cutoff, RouteGrail classification
- 1.3 Compression assistant: separate provider + non-LLM truncation fallback — sources: Hermes Issue #27298, Agent Zero `_truncate_summary()`, FreeLLMAPI Issue #1717

**Phase 2 — Gateway-side** (3 measures):
- 2.1 Observed-limit learning + size gate — sources: FreeLLMAPI PR #1724/#1725, RouteGrail `perRequestCaps`
- 2.2 Error classification fix — sources: RouteGrail table, ficelle.ai 429 subtypes, Bifrost 11-class
- 2.3 Traffic shaping + per-route circuit breakers — sources: llmfuse TokenBucket, TensorZero tag-based limits, Portkey CB, Bifrost hard-cap, FreeLLMAPI cooldown/allowed_fails

**Phase 3 — Systematization** (4 measures):
- 3.1 Dynamic order scoring — sources: OpenRouter adjusted price/exploration, Bifrost adaptive LB, RouteLLM-Eng cache fallback, v0.2 draft §7.4
- 3.2 Gateway redundancy — sources: P10 SPOF, PiRouter blog, HarveyJiang independent buckets, cataddcat hybrid
- 3.3 Per-job quota allocation — sources: TensorZero tags, Bifrost budget enforcement, Portkey budgets, RouteGrail provider seeds + reset TZ, OpenRouter shared free tier
- 3.4 Fallback-rate monitoring — sources: TowardsAI alert on fallback rate, PiRouter blog, v0.2 draft §7.4

### 2. Continuous improvement loop
- Monthly automated cycle: collect → classify → extract settings → update skill & order → publish report.
- **First cycle**: the two investigations in this session (failover-evolution + failover-practice).

### 3. Model status board
- **status.json**: machine-readable, fields include status, observed_max_input_tokens, latency p50/p99, 429 rate, quota remaining estimate, quota reset time, circuit state, benchmark score, compression quality/speed, notes.
- **STATUS.md**: human table + change log + unconfirmed items.
- **Honesty notice**: not real-time; updates on bench runs + failure observations; unmeasured = "未確認".

### 4. Expanded benchmark metrics
- Table with 7 metrics, measurement method, source.
- Compression pool independent management detailed.

### 5. Error classification table
- 11 classes (RATE_LIMITED, QUOTA_EXHAUSTED_DAILY, QUOTA_EXHAUSTED_SPEND, CONTEXT_LENGTH_EXCEEDED, INVALID_REQUEST_OTHER, MODEL_GONE, CREDENTIAL_ERROR, TRANSIENT, DETERMINISTIC_ERROR, OVERLOADED, UNKNOWN).
- Each with HTTP/trigger, typical wording, retry/fallback/backoff decisions, action.
- Key fixes vs current Hermes documented.

### 6. Unconfirmed items table
- 20 items from both reports, categorized by component.

---

## Numbers & config values: all sourced

Every numeric value and config setting in v0.2 traces to one of the two investigation reports. No invented numbers. See SKILL.md Self-audit §(a) for the full mapping table (27 entries).

---

## Unconfirmed items carried forward

20 items listed in SKILL.md "Unconfirmed items" table. Key blockers for implementation:
- FreeLLMAPI router settings actual values (U1)
- Hermes compression fallback_chain implementation status (U2)
- FreeLLMAPI observed-limit learning version in use (U3)
- Current FREE_MODEL_ORDER.md composition (U4)

---

## Compliance

- Format follows v0.1 SKILL.md style (YAML frontmatter, markdown, tables).
- No settings changed or installed (documentation only).
- All unverifiable items marked "未確認".
- Self-audit appended to SKILL.md.

---

**完了マーカー**: 完了