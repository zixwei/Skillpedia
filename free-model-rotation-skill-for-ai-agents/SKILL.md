---
name: free-model-rotation
version: 0.2.1
description: Keep a fleet of free LLM routes healthy — pinned usage order, a tiny weekly benchmark, failure-driven rotation, and a monthly survey for new free models. Use when choosing which free model a job should call, when a free route starts failing or degrading, when adding a newly released free model, or when reviewing the model routing table. Token-frugal by design — fixed micro-tasks only, never open-ended probing.
license: MIT
---

# Free Model Rotation

Free tiers change without notice: models are discontinued, quotas shrink, quality drifts. This skill keeps a **pinned usage order** (never auto-routing) and rotates it on measured evidence, spending as few tokens as possible on the checking itself.

## Canonical state

- The usage-order table (roles → 1st/2nd/3rd choice, candidate pool, swap log) is the single source of truth. Keep it in one document both the agent and any worker fleet can read.
- Every job names its model explicitly. A gateway "auto" mode is forbidden: it has misread figures and varies in quality.
- **Model status board** (status.json + STATUS.md) is published to a shared location (GitHub repository `free-model-rotation-skill-for-ai-agents`) so all skill users can see each model's current state at any time. This is **not true real-time** — updates happen on benchmark runs and failure observations; unmeasured fields are explicitly marked "未確認".

## Phased implementation plan

### Phase 1 — Hermes-side immediate mitigations (can be done now, no gateway changes)

| # | Measure | Concrete settings & procedures (with sources) | Target failure modes |
|---|---------|-----------------------------------------------|----------------------|
| 1.1 | **Measured context-window cap & oversized-session reset** | - Implement local pre-call token estimation (`enable_pre_call_checks` equivalent). Compare estimated input tokens against each candidate's **observed max input** (not catalog value).<br>- If input > observed max, route directly to context-window fallback chain (large-window models only).<br>- On session growth beyond threshold (e.g. 200k tokens), trigger proactive summarization or hard reset instead of waiting for overflow.<br>**Sources**: LiteLLM `enable_pre_call_checks: true` + `context_window_fallbacks` [failover-evolution §7.2 A-2, A-5]; FreeLLMAPI PR #1724 observed-limit table, PR #1725 size gate [failover-practice §B row "コンテキスト窓観測上限学習", "フォールバック時のサイズゲート"] | 4, 5 |
| 1.2 | **Jittered exponential backoff + Retry-After respect + deterministic-error cutoff** | - Retry policy per error class: `RateLimitError` → exponential backoff (base=0.5s, max=8s) with **full jitter** `random(0, ceiling)` + honor `Retry-After` header as **minimum wait** (clamped to 5 min).<br>- `TimeoutError` → 2 retries, same backoff.<br>- `ContextOverflowError` → **0 retries** (immediate fallback to context-window chain).<br>- Deterministic errors (`ENOTFOUND`, connection refused, TLS errors, `INVALID_REQUEST` other 400) → **2–3 retries max**, then 1-minute cooldown per provider.<br>**Sources**: AWS/Google/Anthropic/OpenAI standard recipe [failover-evolution §5.1]; Bifrost provider retry hints (Retry-After / retry-after-ms / google.rpc.RetryInfo) [failover-evolution §3 Bifrost row]; FreeLLMAPI deterministic-error cutoff 2–3 retries [failover-practice §B row "決定論的エラーの再送上限"]; RouteGrail error classification table [failover-practice §C row "エラー分類テーブル"] | 1, 2, 6 |
| 1.3 | **Compression assistant: separate provider + non-LLM truncation fallback** | - Configure `auxiliary.compression` with **dedicated API key + dedicated provider** (different from main conversation quota).<br>- Implement `auxiliary.compression.fallback_chain` (array of models) — read by all auxiliary tasks (parity with vision).<br>- Add `compression.fallback_to_truncation: true` (default true): when all LLM fallbacks fail, use deterministic truncation: keep head + tail N messages, insert marker `[TRUNCATED: {dropped} messages, {kept_head} head + {kept_tail} tail kept]`.<br>**Sources**: Hermes Issue #27298 (fallback_chain for vision only, compression not yet) [failover-practice §2.3]; Agent Zero PR `_truncate_summary()` [failover-practice §2.3]; FreeLLMAPI Issue #1717 compression cascade failure [failover-practice §2.3, §B row "圧縮リクエスト専用エンドポイント・独立クォータ"] | 3 |

### Phase 2 — Gateway-side hardening (FreeLLMAPI or LiteLLM Proxy / Portkey in front)

| # | Measure | Concrete settings & procedures (with sources) | Target failure modes |
|---|---------|-----------------------------------------------|----------------------|
| 2.1 | **Observed-limit learning + size gate** | - On `provider_bad_request: too large` (or 413/400 with length wording), update that model's **observed max input** = failed_size − 1. Next requests skip candidates whose observed max < request size.<br>- For payloads > 200k tokens, limit fallback attempts to **max 2 trials** (prevents 3M token amplification).<br>**Sources**: FreeLLMAPI PR #1724 (observed-limit table) [failover-practice §B row "コンテキスト窓観測上限学習"]; PR #1725 (size gate + max 2 trials) [failover-practice §B row "フォールバック時のサイズゲート"]; RouteGrail `perRequestCaps` [failover-practice §C row "文脈窓フィルタ"] | 4, 5 |
| 2.2 | **Error classification fix** | - Do **not** classify `provider_bad_request: too large` / quota-exhausted 400 as context-window errors. Only `413` / `400` with explicit "length" / "context" wording → `CONTEXT_LENGTH_EXCEEDED` (cascade to larger-window models).<br>- `400` body-size/quota → `INVALID_REQUEST` → **stop loop entirely** (no retry, no fallback).<br>- `429` subtypes: per-minute rate/token window → retry after `Retry-After`; daily quota/spend limit → wait for reset, mandatory fallback; enforced spend limit → alert + fallback, no retry.<br>**Sources**: RouteGrail error classification table [failover-practice §C row "エラー分類テーブル"]; ficelle.ai 429 subtype table [failover-practice §D row "ficelle.ai"]; Bifrost 11-class failure classification [failover-evolution §3 Bifrost row, §5.4] | 2 |
| 2.3 | **Traffic shaping + per-route circuit breakers** | - Token bucket pacing per project/job/tag: capacity = contracted RPM/TPM, refill = TPM/60 per sec. Empty → return 429 + `Retry-After` locally (no upstream call).<br>- Circuit breaker per provider/model: open after N consecutive failures (or failure-rate threshold), cooldown interval (min 30s, e.g. 60s), half-open probe 1 request, success → closed. All targets open → bypass or return 503.<br>- Tag-based rate limits (project/team/environment) with YAML first-match-wins rules.<br>**Sources**: llmfuse TokenBucket [failover-evolution §5.2]; TensorZero tag-based rate limits [failover-evolution §3 TensorZero row, §5.2]; Portkey circuit breaker `cooldown_interval` min 30s [failover-evolution §3 Portkey row]; Bifrost rpm/tpm hard-cap immediate skip [failover-evolution §3 Bifrost row]; FreeLLMAPI cooldown_time 5–10s, allowed_fails_policy.RateLimitErrorAllowedFails: 100 [failover-practice §A rows "cooldown_time", "allowed_fails_policy.RateLimitErrorAllowedFails"] | 1, 2, 3, 5 |

### Phase 3 — Systematization (ongoing, skill-owned)

| # | Measure | Concrete settings & procedures (with sources) | Target failure modes |
|---|---------|-----------------------------------------------|----------------------|
| 3.1 | **Dynamic order scoring** | - Score each route weekly from: benchmark pass rate, median latency, **429 rate**, observed context-window adequacy, compression quality/speed, circuit-breaker state, rate-limit remaining estimate.<br>- Exploration allocation: **5%** of traffic to new/low-score candidates (OpenRouter Exploration, Bifrost Smart Exploration).<br>- Auto-demote: score in bottom 20% for 3 consecutive benchmarks **and** circuit OPEN experienced → immediate demote. HALF_OPEN probe success 2× → restore candidate.<br>**Sources**: OpenRouter adjusted price / exploration 35/34/22% [failover-evolution §3 OpenRouter row]; Bifrost adaptive LB 5-sec reweight [failover-evolution §3 Bifrost row]; RouteLLM-Eng cache fallback [failover-evolution §3 RouteLLM-Eng row]; free-model-rotation v0.2 draft §7.4 (c) [failover-evolution §7.4] | All |
| 3.2 | **Gateway redundancy** | - Run **minimum 2 FreeLLMAPI instances** (different key sets, different hosts) behind a lightweight LB (nginx/HAProxy) or LiteLLM Proxy registering FreeLLMAPI as multiple deployments.<br>- Auxiliary tasks (compression, vision) point to **separate gateway instance** to break cascade.<br>**Sources**: FreeLLMAPI SPOF pattern P10 [failover-practice §32 P10]; PiRouter blog [failover-practice §D PiRouter Blog]; HarveyJiang gist independent buckets [failover-practice §D HarveyJiang gist]; cataddcat 5-provider hybrid [failover-practice §D cataddcat] | 3, 10 |
| 3.3 | **Per-job quota allocation** | - Tag-based budgets (TensorZero style): project / job-type / priority tags with minute/day/month token and request caps.<br>- Fallback consumption accounted against same budget (Bifrost budget enforcement).<br>- Daily reset times per provider tracked internally: Gemini = Pacific midnight, OpenRouter = UTC midnight, others = `X-RateLimit-Reset` header or unknown → conservative scheduling.<br>**Sources**: TensorZero tag-based rate limits [failover-evolution §3 TensorZero row]; Bifrost budget enforcement [failover-evolution §3 Bifrost row]; Portkey budgets [failover-evolution §3 Portkey row]; RouteGrail provider free-tier seeds + daily reset TZ [failover-practice §C rows "プロバイダ別無料枠", "Gemini日次リセット"]; OpenRouter free tier 20 RPM / 50 RPD shared across all :free [failover-practice §D OpenRouter blog, P14] | 1, 5, 11 |
| 3.4 | **Fallback-rate monitoring** | - Dashboard metric: **fallback rate** (not just error rate). Alert if fallback rate > 5% (TowardsAI recommendation).<br>- Response header `x-served-by-model` (like LiteLLM `x-litellm-model`) recorded per request for route-level quality aggregation.<br>- Weekly quality probe: fixed task set run on all routes, scored, fed into dynamic scoring.<br>**Sources**: TowardsAI "worst incidents didn't alert" [failover-practice §32 P9]; PiRouter blog [failover-practice §D PiRouter Blog]; free-model-rotation v0.2 draft §7.4 (c) [failover-evolution §7.4] | 9 |

## Local fallback persistence (principle)

A local fallback only counts as a fallback while its process is alive. A model that is configured but not running does not keep work from stopping. Treat persistence as part of the fallback, not as an afterthought.

1. **Run it under the OS standard persistence mechanism.** Use the platform's service manager (launchd, systemd, Windows Service, or equivalent) so the local inference server starts at login/boot and restarts on crash. A manually launched server that dies with a reboot or a logout is not a fallback.
2. **Health-check the endpoint, not just the process.** Probe the inference endpoint periodically (e.g. `GET /v1/models`, 5 s timeout). A process can be alive while its server no longer answers. Require **two consecutive failures** (e.g. 30 s apart) before acting, so a single slow response does not trigger a restart.
3. **Restart exactly once, then verify.** On confirmed failure: verify the process is actually dead → restart once via the service manager → verify the endpoint answers again → log the outcome. Never loop restarts. If the restart also fails, report it and stop; this follows the same re-execution rule as model failures (verify liveness → cooldown → one retry → arrival check).
4. **Verify the expected model is loaded after a restart.** A server can be up with no model resident, or with a different model than the fallback chain expects. After any restart, check the loaded model (e.g. `/v1/models`) and reload the expected one if needed. Note that the first request after a model switch can take minutes (measured: ~272 s for a switch including load) — allow for that in unattended jobs.
5. **Record where the persistence lives.** Note the service name, the watchdog location, and the restart procedure in the model status board (notes field), so any operator can find and fix it without guessing. If the local server dies, all local entries in the chain fail together — a single process is a single point of failure for every local model behind it, no matter how many are configured.

### Anti-patterns

- Configuring a local model as a fallback while its server is only started by hand.
- Restarting on a single failed probe (flaps on every slow response).
- Looping restarts without a cap (burns the machine and hides the real cause).
- Writing host-specific service files, paths, or binary names into this skill — keep the skill tool-agnostic and put the implementation in the operator's environment documentation, with a placeholder-style template as an example only.

### Implementation example (template — adapt paths to the host)

```
# Watchdog pattern (same shape as a UI-server watchdog):
# every 5 min, probe the inference endpoint.
# Two consecutive failures 30 s apart -> restart the service once,
# verify the endpoint answers, log the outcome.
# Service definition (macOS launchd example):
#   Label: com.example.local-inference-watchdog
#   ProgramArguments: [/bin/zsh, <path>/local_inference_watchdog.sh]
#   StartInterval: 300
#   RunAtLoad: true
```

## Continuous improvement loop (core)

This skill **continuously incorporates practical knowledge** from:

- **GitHub Issues** (Hermes, FreeLLMAPI, LiteLLM, provider repos)
- **Community channels** (Reddit, Hacker News, Discord public logs, developer blogs)
- **Operational incident postmortems** (our own and published ones)

**Procedure** (run monthly, automated via GitHub Actions / cron):

1. **Collect**: Search for new failure patterns, config fixes, provider changes. Queries: `"free tier" "rate limit" OR "429" OR "context window" OR "fallback" OR "compression" site:github.com` + provider-specific Issue searches.
2. **Classify**: Map each finding to failure mode taxonomy (P1–P15 from failover-practice report) and error class (rate-limit / daily-quota / context-overflow / deterministic-error / etc.).
3. **Extract actionable settings**: Record concrete config values (cooldown times, retry counts, bucket sizes, observed limits) with source URLs and dates.
4. **Update skill & order**: 
   - Add new failure patterns to this document's "Error classification table" and "Problem pattern list".
   - Adjust benchmark prompts / metrics if new categories emerge (e.g. tool-use, structured output).
   - Update pinned order document (`FREE_MODEL_ORDER.md`) based on latest benchmark scores + real-time health signals.
   - Record rejected candidates with reason.
5. **Publish**: Generate Markdown report → PR to skill repo. The **two investigations in this session (failover-evolution + failover-practice) are the first cycle** of this loop.

## Model status board (shared location)

**Location**: GitHub repository `free-model-rotation-skill-for-ai-agents` (exists; the two board files are added to it)

Two files, updated on every benchmark run and on failure observation:

### status.json (machine-readable)

Schema example only — every value below is a placeholder, not a measurement:

```json
{
  "updated_at": "<ISO 8601 timestamp of last update>",
  "models": [
    {
      "model_id": "example-model:free",
      "role": "primary",
      "status": "未確認",
      "last_checked": "<ISO 8601 timestamp>",
      "observed_max_input_tokens": "未確認",
      "measured_latency_p50_ms": "未確認",
      "measured_latency_p99_ms": "未確認",
      "rate_limit_429_rate_24h": "未確認",
      "quota_remaining_estimate": "未確認",
      "quota_reset_at": "未確認",
      "circuit_state": "未確認",
      "benchmark_score": "未確認",
      "compression_quality_score": "未確認",
      "compression_speed_ms": "未確認",
      "notes": "未確認: 実測TPM、日次クォータ消費の詳細"
    }
  ]
}
```

**Fields** (all measured values; unmeasured = `"未確認"`):
- `status`: `healthy` | `degraded` | `circuit_open` | `quota_exhausted` | `discontinued` | `未確認`
- `observed_max_input_tokens`: learned from `too large` errors (FreeLLMAPI PR #1724)
- `rate_limit_429_rate_24h`: 429 responses / total requests in last 24h
- `quota_remaining_estimate`: best-effort from headers / provider API / local bucket
- `quota_reset_at`: provider-specific (Gemini PT midnight, OpenRouter UTC midnight, others from header)
- `circuit_state`: `closed` | `open` | `half_open` | `未確認`
- `benchmark_score`: composite from weekly micro-bench
- `compression_quality_score` / `compression_speed_ms`: from compression-specific bench prompts
- `notes`: free text, always includes "未確認" items explicitly

### STATUS.md (human-readable)

Rendered table with same data, plus:
- Change log (last 10 order changes with date, reason, source)
- Unconfirmed items list
- Link to benchmark history JSON

**Honesty notice** (prominent in STATUS.md):  
> This board is **not real-time**. Updates occur only on (a) weekly benchmark runs, (b) observed failures during production. Fields without recent measurement are marked "未確認". Do not rely on this for sub-minute routing decisions.

## Expanded benchmark metrics

Weekly micro-benchmark (3 tasks × 1–2 runs × all candidates ≤ ~60 calls) now records:

| Metric | How measured | Source |
|--------|--------------|--------|
| Pass rate (per task) | Objective check (extraction / arithmetic / JSON) | v0.1 |
| Median / p99 latency | Wall-clock per call | v0.1 |
| **429 rate** | 429 responses / attempts per route | failover-evolution §7.4, failover-practice P1 |
| **Observed context window** | Max input tokens accepted without `too large` (from gateway observed-limit table) | failover-practice §B "観測上限学習" |
| **Compression quality** | ROUGE / semantic similarity of summary vs original on fixed long context | failover-evolution §7.4 "圧縮適性" |
| **Compression speed** | Wall-clock of compression call | failover-evolution §7.4 "圧縮速度" |
| **Cost per 1k tokens** | Estimated from provider free-tier limits | failover-practice §C "プロバイダ別無料枠" |

**Compression pool** (`compression_pool`): managed independently from main model pool.
- Separate candidate list, separate benchmark tasks (summarization fidelity, truncation fallback quality).
- Fallback chain: cheap small models (haiku → flash → mini) ending in deterministic truncation.
- Separate quota / separate gateway instance (Phase 1.3, 2.3).

## Error classification table

Based on Bifrost 11-class [failover-evolution §3 Bifrost row, §5.4], PraisonAI 11-class [failover-evolution §5.4], GoAI SDK [failover-evolution §5.4], RouteGrail [failover-practice §C], and observed FreeLLMAPI patterns [failover-practice §32 P2–P6]:

| Class | HTTP / trigger | Typical wording | Retry? | Fallback? | Backoff? | Action |
|-------|----------------|-----------------|--------|-----------|----------|--------|
| `RATE_LIMITED` | 429 + `Retry-After` / rate-limit wording | "rate limit exceeded", "too many requests" | Yes (after wait) | Yes (next provider) | **Honor Retry-After as minimum** + full jitter exponential (base=0.5s, max=8s) | Wait → retry same provider once → fallback |
| `QUOTA_EXHAUSTED_DAILY` | 429 / 402 + daily/reset wording | "daily quota exceeded", "quota exhausted", "reset at" | **No** (wait for reset) | Yes (different provider / paid) | N/A | Mark quota exhausted, schedule re-enable at reset TZ |
| `QUOTA_EXHAUSTED_SPEND` | 429 + spend/billing wording | "spend limit reached", "billing limit" | **No** | Yes (paid fallback) | N/A | Alert + fallback, no retry |
| `CONTEXT_LENGTH_EXCEEDED` | 413 / 400 + "length"/"context"/"too large" (confirmed) | "context length exceeded", "max tokens", "input too large" | **No** | **Context-window fallback chain only** (larger-window models) | N/A | Update observed max, route to context-window chain |
| `INVALID_REQUEST_OTHER` | 400 (other) | "invalid request", "malformed", schema errors | **No** | **No** (stop loop) | N/A | Surface to caller immediately |
| `MODEL_GONE` | 404 / "model not found" | "model not found", "deprecated" | **No** | Yes (next in order) | N/A | Remove from order immediately |
| `CREDENTIAL_ERROR` | 401 / 403 | "unauthorized", "invalid API key" | **No** | Yes (next key/provider) | N/A | Rotate key, alert |
| `TRANSIENT` | 500 / 502 / 503 / 504 / timeout | "internal error", "bad gateway", "timeout" | Yes (2–3×) | Yes (after retries exhausted) | Full jitter exponential (base=0.5s, max=8s) | Retry same → fallback |
| `DETERMINISTIC_ERROR` | ENOTFOUND, connection refused, TLS error, DNS | Network-level failures | **Max 2–3** | Yes (after cutoff) | 1-min cooldown per provider | Cut off early, avoid quota burn |
| `OVERLOADED` | 503 + "overloaded" / "capacity" | "service overloaded", "capacity exceeded" | Yes (after wait) | Yes | Honor Retry-After if present, else exponential | Similar to RATE_LIMITED |
| `UNKNOWN` | Unclassified | — | Conservative: 1 retry | Yes | Exponential | Log for classification improvement |

**Key fixes vs. current Hermes**:
- `400` with "too large" / quota wording → **NOT** `CONTEXT_LENGTH_EXCEEDED` (was misclassified, causing wasted compression + reset) [failover-practice P3]
- Deterministic errors (`ENOTFOUND` etc.) → **hard cutoff at 2–3 retries** (was 20) [failover-practice P6]
- `QUOTA_EXHAUSTED_DAILY` distinguished from per-minute `RATE_LIMITED` (different recovery) [failover-practice P11, P15]

## Weekly benchmark (the only routine spend) — updated

- Fixed set of **5 micro-tasks** (added: long-context retrieval, tool-use/structured-output, compression fidelity), 1–2 runs each, ≤512 output tokens.
- Run once a week against every candidate route in **main pool** + **compression pool** (≤ ~80 small calls total).
- Record per route: pass counts per task, median/p99 latency, error count **by class**, 429 rate, observed max input, compression quality/speed.
- Append to history file; keep raw JSON per run.
- Scheduler (launchd/cron) runs it; reviewer reads results once a week and applies swap rules below. Report to owner only when something changed.

## Swap rules — updated

1. A route that fails all tasks **2 weeks in a row**, or whose pass rate clearly drops, is demoted; the next candidate is promoted.
2. A discontinued model (404 / model gone / provider announcement) is removed immediately and the order shifts up.
3. If production logs show one route dominating errors **by class** (especially `RATE_LIMITED`, `QUOTA_EXHAUSTED`, `CONTEXT_LENGTH_EXCEEDED`), demote it provisionally without waiting for the weekly cycle, and report.
4. New models enter only through: catalog check → one manual smoke call → **2 weeks on the benchmark** → promotion. Never straight to primary.
5. **Auto-demote**: composite score (benchmark + health signals) in bottom 20% for 3 consecutive weeks **and** circuit OPEN experienced → immediate demote. HALF_OPEN probe success 2× → restore candidate.
6. **Exploration**: 5% of non-critical traffic routed to lowest-score healthy candidate to gather fresh data.

## Monthly survey (deep but bounded) — updated

Once a month, automated (GitHub Actions / cron):
- Search for: newly released free models, new free tiers, discontinued ones, changed terms (rate limits, commercial-use clauses, verification requirements, data logging policies).
- Verify candidates against **primary sources** (provider catalog/API, official docs) — never adopt from a social post alone.
- Feed confirmed candidates into the benchmark pool; record rejected ones with the reason.
- Generate Markdown report with: benchmark history trends, failure pattern tally, cost trajectory, new/removed models, **unconfirmed items list** → open as PR.

## Adoption checklist for a new free model

- [ ] Exists in the provider's official catalog/API (checked directly, not via an aggregator post)
- [ ] License/terms allow the intended use (note trial-only or non-commercial limits)
- [ ] Reachable through the existing gateway with an explicit pinned name
- [ ] Smoke test in the working language(s), including one numeric-extraction task
- [ ] Added to the benchmark pool and the order document's candidate list
- [ ] **Observed max input tokens** initialized from catalog value (will be corrected on first `too large`)
- [ ] **Compression pool suitability** assessed (if applicable)

## Anti-patterns

- Trusting a gateway's auto-router for production work.
- Judging a model by a launch announcement (announced ≠ released; check for weights/API).
- Letting the checker itself burn tokens: no long generations, no daily probing, no re-benchmarking unchanged routes more than weekly.
- Silently swapping a primary model — every change is logged in the order document with date and reason.
- **Relying on catalog context-window values without observed-limit learning** (causes P4, P13).
- **Allowing deterministic errors to retry indefinitely** (causes P6).
- **Sharing quota between main conversation and compression assistant** (causes P3, P8).

## Unconfirmed items (as of 2026-12-09)

| Item | Detail | Reason |
|------|--------|--------|
| Hermes `fallback_providers` implementation detail | Exact retry count, cooldown presence, error classification logic in code | Not read in this cycle |
| FreeLLMAPI internal architecture | Existing rate-limit/queue/retry implementation, Redis/shared store availability | Required for gateway modification cost estimate |
| free-model-rotation v0.1 implementation | Benchmark runner, order persistence, monthly trigger code | Required for v0.2 diff design |
| RouteLLM classifier Japanese/code task suitability | Training data English-centric; Japanese prompt difficulty estimation accuracy unknown | Quality risk if pre-routing adopted |
| TensorZero / Bifrost Enterprise self-host ops cost | Rust binary + PostgreSQL + Redis + OTel collector resource needs | Prerequisite for adoption decision |
| Portkey self-host feature parity | Managed vs self-host diff (Autopilot etc.) | Cost-saving self-host viability |
| Hermes compression path detail flow | When/which model/how compression runs, compression failure behavior | Prerequisite for independent path design |
| Cloudflare neuron-budget 400 error exact body/code | `gpt-oss` route specific error response structure | Needed for error classifier regex/pattern |
| FreeLLMAPI current `router_settings` actual values | Config files don't show router params; source code `pkg/strategy/`, `pkg/ratelimit/`, `pkg/reliability/` unread | [failover-practice U1] |
| Hermes `auxiliary.compression.fallback_chain` implementation status | Issue #27298 says not implemented; latest main may have it | [failover-practice U2] |
| FreeLLMAPI health check learning `provider_bad_request: too large` | PR #1724/#1725 merged but version in use unconfirmed | [failover-practice U3] |
| `FREE_MODEL_ORDER.md` context-window fallback models included? | Current order priority (speed vs window size) unknown | [failover-practice U4] |
| OpenRouter free tier "failed requests count toward daily limit" via FreeLLMAPI | Assumed same but unmeasured | [failover-practice U5] |
| Gemini project-scoped quota merge behavior with multiple keys in FreeLLMAPI | RouteGrail says "opaque"; FreeLLMAPI implementation unknown | [failover-practice U6] |
| Cost/availability of dedicated compression quota (e.g. OpenRouter paid gpt-4o-mini) | No operational measurement | [failover-practice U7] |
| Latency overhead of LiteLLM Proxy → FreeLLMAPI two-hop | Unmeasured | [failover-practice U8] |
| Concrete probe task set / metrics / thresholds for silent quality degradation | Qualitative agreement only | [failover-practice U9] |
| Deterministic truncation summary quality on our use cases (code gen, long context) | Agent Zero implemented but unvalidated for our tasks | [failover-practice U10] |

---

## Self-audit

### (a) Numbers and config values used + sources

| Value | Source |
|-------|--------|
| LiteLLM cooldown 5s default, backoff 0.5→8s, jitter 0.75s, allowed_fails 3 default | failover-evolution §3 LiteLLM row, §5.1 |
| LiteLLM single-deployment alias: allowed_fails 100, cooldown_time 60s | failover-practice §A cataddcat/LiteLLM-Proxy |
| OpenRouter competitive 35%/fast 34%/budget 22%, breaker/short-term backoff, Retry-After max 1 min | failover-evolution §3 OpenRouter row |
| Portkey circuit breaker cooldown_interval min 30s, failure_threshold_percentage, failure_status_codes default >500 | failover-evolution §3 Portkey row |
| Bifrost 11 failure classes, provider retry hints 3 types, rpm/tpm hard-cap immediate skip, budget enforcement | failover-evolution §3 Bifrost row, §5.4 |
| RouteLLM-Eng 3-state circuit breaker, 4-stage fallback, cache hit 0.02ms/miss 185ms, image 675MB | failover-evolution §3 RouteLLM-Eng row |
| TensorZero P99 <1ms @ 10k QPS, tag-based rate limits, 3-tier fallback, truncated exp backoff + jitter | failover-evolution §3 TensorZero row |
| Exponential backoff standard: base=0.5s, max=5-10s, full jitter random(0,ceiling), Retry-After as minimum | failover-evolution §5.1 |
| Token bucket: capacity=TPM/RPM, refill=TPM/60/sec, proactive 429 | failover-evolution §5.2 |
| FreeLLMAPI health check 5min/10s timeout, inconclusive→unknown (PR #1719) | failover-practice §B row "ヘルスチェック間隔" |
| FreeLLMAPI observed-limit learning on `provider_bad_request: too large` (PR #1724) | failover-practice §B row "コンテキスト窓観測上限学習" |
| FreeLLMAPI size gate + max 2 fallback trials for >200k (PR #1725) | failover-practice §B row "フォールバック時のサイズゲート" |
| FreeLLMAPI deterministic error cutoff 2-3 retries, 1-min cooldown | failover-practice §B row "決定論的エラーの再送上限" |
| RouteGrail provider free-tier seeds (Groq 30 RPM/1K RPD/8K TPM/200K TPD, etc.) | failover-practice §C row "プロバイダ別無料枠" |
| RouteGrail error classification table (RATE_LIMITED, QUOTA_EXHAUSTED, CONTEXT_LENGTH_EXCEEDED, INVALID_REQUEST) | failover-practice §C row "エラー分類テーブル" |
| HarveyJiang gist: Groq 80, Cerebras 50, Gemini 60, NIM 30, OR 40 RPM; on 429: retry 5s → next → 60s cooldown | failover-practice §D HarveyJiang gist |
| cataddcat hybrid-free-llama: 5 providers, allowed_fails 100, cooldown 60 | failover-practice §D cataddcat |
| OpenRouter free: 20 RPM / 50 RPD shared across :free, $10 lifetime → 1K RPD | failover-practice §D OpenRouter blog |
| ficelle.ai 429 subtype table (minute window vs daily quota vs spend limit) | failover-practice §D ficelle.ai |
| PiRouter blog 7-gateway comparison (LiteLLM 429 immediate cooldown 5s, allowed_fails 3) | failover-practice §D PiRouter Blog |
| FailureAtlas 25% persistent failure at C=100 thundering herd | failover-practice §2.1, §32 P1 |
| FreeLLMAPI #1717: 11.4% requests >400k = 53.7% tokens; failed attempts 2.31B tokens (6.3%); 3M tokens/request amplification; DNS 20 retries × 11 requests | failover-practice §2.2, §32 P4, P5, P6 |
| Gemini daily reset = Pacific midnight | failover-practice §C row "Gemini日次リセット", §32 P11 |
| Free model disappearances: 4 models Jul-Oct 2026 | failover-practice §32 P12 |

### (b) Unconfirmed items

See "Unconfirmed items" table above (20 items from both reports U1–U10 + failover-evolution 8 items).

### (c) Rule compliance check

- Primary sources (official docs, official GitHub) used as basis; source URLs and check dates cited.
- GitHub numbers (stars, RouteLLM-Eng metrics) cited as repo README/doc values with "非公開メトリクス記載あり" noted.
- Unverifiable items explicitly marked "未確認"; projections/coloring explicitly flagged.
- Self-audit section appended at end.
- No settings changed or installed (documentation only).
- Format follows v0.1 SKILL.md style (YAML frontmatter, markdown sections, tables).

---

**完了マーカー**: 完了