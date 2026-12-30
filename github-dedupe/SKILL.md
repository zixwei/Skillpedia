---
name: github-dedupe
description: Resolve an ad-hoc cluster of suspected duplicate GitHub issues and PRs into canonical, related, or independent items with evidence and preserved credit. Use authorized closeout modes, not backlog intake (drain-triage), issue sweeps (drain-issues), or PR batches (drain-prs).
disable-model-invocation: true
license: MIT
metadata:
  short-description: Resolve ad-hoc duplicate issue/PR clusters, not backlog or PR batch sweeps.
  source: "https://github.com/vincentkoc/vstack"
---

# Issue/PR Cluster Deduper

Use this skill when a cluster of GitHub issues and pull requests has been reported for a common failure mode (Slack, iMessage, support threads, or manual list), and you need an evidence-based dedupe recommendation, execution pass, or autonomous closeout run.

## Purpose

Provide a consistent, evidence-driven triage pass for issue and PR clusters so duplicate work is folded, contributor credit is preserved, and cleanup actions stay auditable.

Execution is command-led and conservative: drive decisions from `gh` readbacks plus deterministic file/metadata checks only, and avoid speculative local analysis beyond triage logic.

Autonomous mode is different from broad dedupe: it starts from user-provided links/refs, follows only links found inside those refs, first decides whether the cluster is still viable and needed against current `main`, then drives the selected fix/merge/closure path to completion when repo policy allows.

Primary goal: make every run action-ready with explicit per-item actions, links, and command outcomes.

## Vision

Treat each cluster as a triage system, not a documentation exercise. The expected behavior is deterministic classification, auditable comment text, safe mutation flow, and fast operator comprehension.

## Principles (read before execution)

These are defined in `principles.md`:

- Evidence over narrative
- Root-cause alignment over title similarity
- Credit-preserving attribution
- Safe defaults (`dry-run` and blockers)
- Complete audit trail in comments and labels
- Humans first: communicate like a senior developer advocate, not a script.

Read `constitution.md` for governance requirements and decision quality rules before choosing final outcomes.

## Operator experience and communication defaults

This workflow is designed for high-velocity maintainers and external contributors:

- Keep every reply short, clear, and respectful.
- Lead with what happened, then why.
- Include a plain-English next step and reopen path.
- Avoid abrupt or accusatory language, especially on duplicates.
- Never hide uncertainty; if blocked, say what is missing and what you need next.
- Treat the assistant as a Developer Experience lead: helpful, practical, and direct without sounding mechanical.
- Use examples as style guidance, not templates to paste verbatim.
- Vary sentence ordering and opener lines per message so repeated runs do not sound identical.
- Do not repeat the exact same message body twice in one cluster run unless no safe variation is possible.
- Use short, conversational paragraphs (2-4 paragraphs), and avoid one-liner robotic templates.
- If intent is clear, keep tone warm and explanatory even when issuing a close.

## When to use

- You have a cluster of suspected duplicates to classify as canonical/related/independent.
- You need a concrete action plan with exact statuses instead of generic commentary.
- The user asked to execute safe closure/label/comment steps.
- You need to avoid duplicate PR churn by identifying which change should stay canonical.

## Inputs

- `cluster_refs` (required): list of issue/PR references as IDs or URLs.
- `mode` (optional): `plan` (default), `execute`, or `autonomous`.
- `channel` (optional): source context like `slack`, `imessage`, `support`, etc.
- `repo` (optional): explicit `owner/repo` when not using current checkout.
- `canonical_hint` (optional): explicit preference when ambiguity exists.
- `merge_guard` (optional): `high|medium` mergeability strictness; default `high`.
- `max_changed_files_for_canonical` (optional): default `30`.
- `max_delta_lines_for_canonical` (optional): default `2500`.
- `min_greptile_score` (optional): default `65` when available.
- `body_noise_mode` (optional): `strict|medium` for junk body tolerance; default `medium`.
- `reuse_copy_detection` (optional): `off|on` with default `on` for bot/copied-work checks.
- `bot_author_pattern` (optional): list of substrings for suspicious authors.
- `merge_tool_pref` (optional): `auto`, `gh`, `merge-skill`, or `land-skill`; default `auto`.
- `dry_run` (optional): `0|1` to force non-mutating mode.
- `output_mode` (optional): `compact|detailed`; default `detailed`.
- `triage_report` (optional): path to a triage report file (like `/path/to/triage-report.md`) to seed initial cluster candidates.
- `search_limit` (optional): max similar items per item from GH search; default `12`.
- `search_queries` (optional): explicit query terms (space-separated).

## Autonomous mode

Enter only on explicit `autonomous mode` or `mode=autonomous`. Read
[autonomous closeout](references/autonomous-closeout.md) before acting.
Start from supplied refs and their linked refs only; stop and explain before
broad discovery. Prove current-main viability and an explicit canonical path
before edits, merges, or closures. Repository authority still governs every action.

## Outputs

- Per-item action matrix with explicit status (`KEEP_OPEN_CANONICAL`, `CLOSE_DUPLICATE`, `KEEP_OPEN_RELATED`, `KEEP_OPEN_UNRELATED`, `MANUAL_REVIEW_REQUIRED`) and each row showing title + author.
- Evidence matrix with root-cause mapping, scope deltas, and risk blockers.
- Credit chain and attribution rationale (single-credit default, dual-credit only by exception).
- Required command set (dry-run and execution mode): close, comment, label, merge, and changelog actions.
- Escalation list for `manual-review-required` outcomes, with confidence score and hard-stop reason.

## Sub-agent orchestration

Read [cluster delegation](references/delegation.md) for the ordered
Intake → Similarity → Evidence → Decision → Synthesis chain and agent prompts.
Pass outputs between stages. If delegation is unavailable, execute the same
steps manually in order with identical output requirements. A blocked agent
leaves the item in `manual-review-required`; never proceed unsafely.

## Execution discipline for consistent tool UIs

Use `update_plan` at runtime and keep one in-progress step at a time.

- `Discover` → `Assess` → `Plan` → `Execute` (if requested) → `Verify`.
- Convert each stage between `in_progress` and `completed`.
- If hard-stop blockers exist, keep `Execute` as `pending` and return `manual-review-required`.
- This keeps Codex/Cursor/Claude execution format consistent.

## Workflow

Read the [execution and changelog procedure](references/execution.md) before
triage or mutation; its evidence commands and guardrails apply in every mode.

1. Normalize supplied refs; mark malformed inputs for manual review.
2. Sweep similar candidates except in autonomous mode, which is linked-ref-only.
3. Fetch full bodies, diffs, checks, and review evidence. Normalize mergeability,
   churn, body hygiene, review-score, and copy/bot guards.
4. Select the canonical path by root-cause coverage and safe scope, not titles.
   Keep related and unrelated items open. Hard stops block automatic closure.
5. In autonomous mode, prove viability against current main before drive mode.
6. Plan mode and `dry_run=1` are non-mutating. Execute only authorized safe
   actions after all gates pass. Follow the detailed merge/changelog rules.
7. Verify resulting GitHub state, preserve credit, report every action and
   blocker, and recheck repository governance for drift.

## Flow

See the [workflow chart](references/flow.md) for mode selection, viability, and guarded closeout paths.

## Governance and anti-drift checks

- If the repo has a higher-priority instruction source (project-specific AGENTS/CONTRIBUTING), that source wins over this skill's defaults.
- Keep close reasons and comments compliant with repository conventions.
- Never ignore required validation gates.

## Closeout and reporting

Read [closeout commands and reporting](references/closeout-and-reporting.md)
before comments, labels, closure, helper execution, or branch cleanup, and before
the final report. Commands there are procedures, not additional authority.

Every report includes the canonical issue/PR, merge gate, dry-run state,
per-item action and evidence matrices (title, author, URL, rationale, confidence,
scope/risk, target), exact command/results, credit and closure rationale, and
escalations. Include each proposed or posted message and its reopen path.
Autonomous reports also include landed state, validation, closed refs, and refs
intentionally left open.

Preserve contributor credit. Default to one credited contributor; two require
the constitutional direct-continuation exception and evidence. Large-blast-radius
operations require dry-run. No closure is complete without comments and labels;
recheck merge decisions after status or validation changes.

## Safety / anti-patterns

- Do not classify duplicates from metadata alone; inspect body and diff semantics.
- Use reason values from `gh issue close --help`. Quote multiword values.
- Preserve source attribution when duplicate actions are taken.
- Never auto-close when hard-stop guardrails fail.
- Do not merge or close items while mergeability/churn/AI-review blockers are unresolved.
