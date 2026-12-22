---
name: rails-lessons
description: Use when designing, reviewing or changing a Rails application's architecture, models, migrations, database, background jobs, caching, performance, deploys, observability, security, tests, CI, frontend integration, AI features or upgrades; when choosing between two Rails practices or tools; or when asked what the Rails community learned about a practice, which conference talk supports it, or how strong the evidence is.
---

# Rails lessons

Lessons from Rails conference talks (RailsConf 2019 to 2025, Rails World 2023 to 2026), written in our own words, each with how strong its evidence is, when it applies and when it doesn't, and the talks it comes from. Rules from four open agent-skill repos are set beside them, rephrased and credited, so you can see where practitioners' production stories and codified style agree or clash.

This is not a style guide. A lesson is a claim with a source and a scope. Judge it against the team, the traffic and the Rails version in front of you.

## How to use it

1. Find the theme below and read the matching section of its reference file before advising. Lessons have ids (`A5`, `D14`, `J2`) so you can cite them.
2. Before recommending a lesson, check three things in it:
   - **Evidence.** How strong it is and what kind (production numbers, a production story, opinion, a demo).
   - **Applies when / Not when.** Compare with the app's team size, traffic, data volume, stack and hosting. Many strong lessons come from very large companies and say so.
   - **Version notes.** Several lessons changed with later Rails or Ruby releases. Confirm against the app's `Gemfile.lock` and the official guides for that version.
3. When you recommend something, name the lesson id, its strength and at least one talk. Don't turn a Weak lesson into a rule, and don't present a rule that only a skill repo states as if a talk supported it.
4. For a contested question, give both sides and which has the better evidence. The project's own written conventions and decisions win over anything here; point out the tension instead of overriding them.
5. Prefer the smallest change the lesson needs. Several lessons warn against adopting large-scale patterns early.

## Evidence scale

- **Strong**: several independent talks agree, and at least one reports measured production figures or a concrete production incident (the exact threshold varies slightly by theme and is stated at the top of each reference).
- **Moderate**: production stories without numbers, numbers from a single company, or several talks agreeing on opinion.
- **Weak**: one talk, a demo, or opinion.

Even Strong means consistent practitioner experience, mostly self-reported by the speaker's company, never a controlled comparison. Numbers in the references are as the speakers reported them.

## Open skill repos and their tags

| Tag | Repo | What it is | How it's used here |
|---|---|---|---|
| [37signals] | `waxiangzi/37signals-skills` | Community guide, largely LLM-written from public 37signals code and review comments; cited PRs unverified | No license: ideas are cited and described, nothing is copied |
| [dhh] | `dhh-rails-style` in `EveryInc/compound-engineering-plugin` (since removed from main) | A summary of the same guide | MIT. Agreement with [37signals] counts as one source |
| [thoughtbot] | `thoughtbot/rails-audit-thoughtbot` | Audit skill distilled from thoughtbot's books, with numeric thresholds | MIT. Rules rephrased and credited |
| [igmarin] | `igmarin/rails-agent-skills` | Agent skill library: gem docs plus the author's style | MIT. Rules rephrased and credited |

None of the four cites a production measurement. Their agreement is consensus, not evidence.

## Themes

| File | Covers |
|---|---|
| `references/architecture.md` (A) | Monolith vs services, incremental replacement, conventions for agents, modularity, callbacks, operations, providers, queries, tenancy, events, abstractions, concerns, errors |
| `references/data-postgres.md` (D) | Constraints, backfills, safe migrations, guardrails, expand and contract, query plans, transactions, locking, connections, replicas, multi-tenancy, sharding, keys, imports, outbox |
| `references/performance-caching.md` (P) | N+1, SQL over Ruby, profiling, caching layers, HTTP caching, GC, memory, Puma, capacity, benchmarks, boot and CI time |
| `references/jobs-ai-api.md` (J) | Idempotent jobs, enqueue after commit, queues, bursts, Solid Queue, failures, tenancy in jobs, schedules, webhooks, vendor clients, LLM and agent features, API design |
| `references/deploy-ops.md` (O) | Business alerts, small deploys, staged rollout, alert noise, feature flags, rolling deploys, job observability, logs, errors, incidents, Kamal, containers, database operations, hosting |
| `references/security.md` (S) | Patching, hostile uploads, encryption, supply chain, tenant scoping, XSS and CSP, authorization, MFA, authentication, secrets, rate limits, tokens |
| `references/testing-team.md` (T) | Suite speed, CI shape, factories and fixtures, flakiness, external APIs, mechanical checks, small changes, coverage, agents, team practice |
| `references/frontend.md` (F) | No-build vs Vite, Hotwire vs Inertia vs API mode, PWAs and offline, native shells, i18n, Hotwire mechanics, design tokens, accessibility |
| `references/upgrades.md` (U) | Upgrade cadence, one minor at a time, framework defaults, deprecations, supported versions, dual boot, Solid gems, dependencies, Ruby and YJIT |

## Strongest lessons at a glance

One line each; the reference has the evidence, the scope and the talks.

**Architecture and upgrades**
- A1. Keep one app; split only for a genuinely different workload or a hard isolation need.
- A2. Replace systems incrementally and compare old and new outputs on real inputs before cutting over.
- A3. One pattern per kind of recurring work, encoded in a generator, an example or a lint rule; agents copy whatever is nearest.
- A4. Modularize gradually and only when several teams collide (large-company evidence only).
- U1, U2, U3. Upgrade every release, one minor at a time, and finish by raising `load_defaults`.
- U5, U6. Don't fork or patch Rails internals; stay on supported Rails and Ruby.

**Data**
- D1. Back every rule with a constraint: foreign keys, NOT NULL, unique indexes, a few check constraints.
- D2. Backfills apart from schema changes: batched, idempotent, resumable, throttled.
- D3. Indexes concurrently; constraints added unvalidated, then validated; low lock timeouts.
- D5. Expand and contract for column changes; ignore a column before dropping it.
- D6. Rank queries by total time in `pg_stat_statements`; read plans with `EXPLAIN (ANALYZE, BUFFERS)`.
- D7, D8. Short transactions holding only their own database's queries; atomic updates instead of read-modify-write.
- D10, D14, D16. Budget connections; guard tenant scoping at load time; bigint keys, time-ordered UUIDs if any.

**Performance**
- P1, P2. Batch-load related data; push bulk work into SQL and load fewer columns.
- P3. Pick targets from production percentiles, then profile.

**Jobs and AI**
- J1, J2. Make side-effecting jobs idempotent; enqueue after commit (on Rails 8.1, set it on `ActiveJob::Base` so mail is covered).
- J3, J4. Do in the request only what the response needs; make long jobs resumable.
- J5, J6, J7. Queues named by tolerated latency; bulk enqueue and fair sharing; a database queue suffices for most apps.
- J18, J20. Persist agent runs and LLM inputs and outputs; an LLM proposes, a person or code commits.

**Operations**
- O1. Alert on business outcomes and ratios, not resource levels or fixed floors.
- O2, O3. Small, frequent, timed deploys; staged rollout with automatic rollback.
- O5, O6. Flags as kill switches; every change must survive two versions running at once.
- O8. Tag SQL with its origin and watch it from the database side.

**Security**
- S1. Patch within days of an advisory.
- S2. Treat uploads as hostile; sandbox their processing.
- S3. Encrypt tokens and personal data; design key rotation first.
- S4, S5, S6. Supply-chain hygiene; tenant-scoped lookups plus a runtime net; linted escaping and a nonce CSP.

**Testing and team**
- T1, T2. Whole suite on one fast machine while it fits; select and shard by duration when it doesn't.
- T3, T4. Profile the suite; minimal factories, shared records created once.
- T5, T6, T7. Few system tests; remove flakiness causes; no live HTTP in CI, strict recordings.
- T8. Turn each repeated review comment into a mechanical check, not a prompt line.
- T9. Small changes, structure separate from behaviour.

## Contested questions

Neither side has measurements unless the reference says so. Don't settle these by authority:

- Where business operations live: rich models vs service objects (A8). Agree on one named operation, a thin controller, no business logic in callbacks.
- Enqueueing a record's own side effects from after-commit callbacks (A5).
- Policy library vs model permission predicates (S7). Agree on deny-by-default and a check that can't be forgotten.
- Fixtures vs factories (T11); coverage targets vs risk-based testing (T12).
- Hotwire vs Inertia vs API mode (F2); native CSS vs Tailwind (F10).
- Puma threads per process (P17); Solid Queue's volume ceiling (J7, U8).
- How much to trust agent-written code (T14); fixed workflow vs single agent (J21).
- Owning servers vs managed hosting (O15).

## Before you finish

- Each recommendation names a lesson id, its strength and a talk.
- You checked the lesson's "Not when" against this app and said which case applies.
- Version-specific advice was checked against the app's versions.
- Where the project's own rules differ, you flagged the difference instead of overriding them.
