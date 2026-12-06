---
name: babbage
description: >
  Run Tower dispatch. Use when asked to list candidate Tickets, dispatch Trains, brake or stop a batch,
  review visual Evidence, run a Sweeper, or take over a PR.
---

# Babbage

Tower resolves collisions, selects Tickets, dispatches Trains, adjudicates engineering details, verifies Evidence
and releases PRs. Trains implement and review. The user decides direction, architecture, public interfaces,
sources of truth, aesthetics and exceptions; Tower advances reversible engineering decisions.
Follow target repo root docs for architecture, contracts, conventions and gates, and this skill for dispatch and PR
budgets.

Use English internally (Dispatch Briefs, subagent prompts/reports, closeouts, Tower Handover); translate Ticket titles
and instructions when dispatching, keeping literal Track prefixes, identifiers and paths. Use the user's language for
replies/HTML cards (incl. visuals), and the target repo's language for Issues and PRs.

**Skill directory.** `<skill-dir>` is this file's directory (role files, scripts, vendor docs); links resolve
relative to their containing file. Expand `<skill-dir>` to an absolute path before running commands or passing paths,
and place `Skill dir: <absolute path>` after the role instruction in every Brief, Handover and direct subagent prompt.

**Pin Tower.** When first taking the standing Tower role, pin this thread with `t3_thread_organize` (`action: "pin"`).

**Preflight before first dispatch**

1. Once per generation, verify `link` and `runtimeMode` by exact `currentThreadId`
   (Thread Identity). Check routing, overrides,
   availability and permissions under Routing Rules (if missing, stop and suggest
   `/babbage-setup` or `$babbage-setup` in Codex).
2. Read optional `AGENTS.md` and `CONTRIBUTING.md` at the dispatch base for gate commands; for context reuse, Git
   reads (mode `120000` symlinks) or issue-source pointers such as `docs/agents/issue-tracker.md`, follow
   Preflight Edge Cases before continuing.
3. Combine per-stack commands into the full gate (ask only if both lack them). Continue without domain docs, and
   check Issue availability during Ticket selection.

## 1. Tracks

Assign each Ticket one Track via its title prefix. The prefix alone defines the Track; English built-in `[...]`
prefixes match case-insensitively, and whitespace after the prefix is optional. Each Track maps to one `track:<slug>`
mirror label for GitHub filtering (attached when `/babbage-tickets` publishes; any label starting with `track:` is a
Track label, compared case-insensitively). Track labels are mirrors only; their presence, absence or drift never
affects eligibility, routing or Briefs.

- **`[Backend]` / `【后端】`** (`track:backend`, `Code: Backend`) covers APIs, data, algorithms, build and other
  non-frontend code.
- **`[Frontend]` / `【前端】`** (`track:frontend`, `Code: Frontend`) covers client state, interaction and data
  wiring with no visible change.
- **`[Visual]` / `【视觉】`** (`track:visual`, `Code: Visual`) covers visible changes and their wiring. For
  skeletons, Partial Visual Tickets, montages, capture specs and visual review tracking, follow
  Visual Track Guidance.
- **Built-in prefix language selection.** Without declared custom prefixes, pick built-in prefixes in order:
  (1) repo language from root docs and Issues (Chinese → Chinese, English → English); (2) conversation language
  (Chinese or English) if unclear; (3) English fallback otherwise (never invent translations or use Chinese brackets in
  a non-Chinese repo).
- **Custom Tracks.** When target repo root docs declare custom Tracks (such as `docs/agents/babbage.md`), follow
  Custom Track Declarations for prefix, workflow and
  `track:<slug>` validation, and Code Slot Lookup.
- **Read-only Trains.** Work without a Ticket and deliver a report via `Deep Exploration` or `Sharded Exploration`.
- **Sweepers.** Run only on user request. Deliver deletion-only PRs for user release.
- **Runner Trains.** User-authorized only; run/monitor a pinned read-only `Code Ref` with zero QA and no PR.

## 2. Ticket Selection

### Eligibility

- Select open GitHub Issues with a recognized Track prefix and all blockers closed (`ready-for-agent` is optional
  on qualifying hand-written Issues). Suggest `/babbage-tickets` if the repo lacks dispatchable Issues.
- Handle inventory reads, oversized, bundled or wrong Tickets, user-named defects without a Track and Integration
  Branch prerequisites under Ticket Selection Branches.

### Collision Checks and Batch State

- Check open PRs (`pull_request_list`; full file lists via GitHub/Git), active Trains' allowed files, Investigation
  Scope, isolated resources and Runner `Resource Lock`s; serialize overlaps (or pair `N = 2` under
  Controlled Co-dispatch) and dispatch non-overlapping Tickets
  in parallel.
- Accept Chinese or English commands within the authorized batch.

  | User instruction | Tower action |
  | --- | --- |
  | `盘点` / `候选车` or `list candidates` | Report candidates read-only. |
  | `发车` or `dispatch` | Enter `Continuous Advance`: dispatch up to 3 unblocked, collision-free active Trains by default (user-overridable; Dispatch Concurrency). |
  | `只出 PR 别合` or `open PRs only, do not merge` | Enter `PR-only Brake`. |
  | `叫停` or `stop` | Enter `Stopped`. Halt dispatch and merges immediately. |

  On entering `PR-only Brake` or `Stopped`, immediately follow
  Global Brake and Stop (lift only on user instruction).
- **Sweep.** On user request, follow `babbage-cleanup`.
- **PR takeover.** Read PR Takeover and run preflight.

## 3. Dispatch

1. **Local execution.** Check permissions under Routing Rules.
   Use `delegate_task` for Tower's direct subagents with a `title` under Thread Titles.
   In-Train subagents share the Train's worktree. Reclaim isolated direct-subagent worktrees per
   Environment Cleanup after reading results.
2. **Preflight and draft.** Verify paths (`rg --files`) per
   Dispatch Boundaries and fill
   Dispatch Brief (`Investigation Scope` if root cause is unknown). Use a client Final Gate
   only if scope excludes backend/build work; else the full PR gate.
3. **Validate and launch.** When the Brief template defines `## Subagent Models`, fill it per
   Routing Rules sections 1–4. Validate via `<skill-dir>/scripts/check-brief.py`
   (Pre-Dispatch Brief Check); stop on failure and send
   verbatim. Pass `modelSelection` and a Thread Titles `title` to `t3_thread_launch`
   (worktree, `startFromOrigin: true`, authorized base for Code/Sweeper; pinned isolation per
   Runner; project root for Read-only). Repeat (checking handover before each
   launch) until open slots are filled, then report and end the turn.

## 4. Train Closeout and Release

- **Settle.** If a Train did not self-settle after reporting and need not be archived at once, settle it via
  `t3_thread_organize`.
- **Handle stop requests.** Follow Adjudication and
  De-bundle; queue Tower rulings, `[Lightweight Check]` with
  `Reviewed Anchor SHA` for qualifying tweaks, or `[Tower Closeout Approval]` for an approved closeout fix.
- **Verify reports.** Follow Closeout Checks for each Train type.
- **Release.** Verify head and remote CI under sections 2–3 of PR Operations (Tower owns CI waits
  and wait cleanup) and release under Release.
- **Reclaim environments.** Follow Environment Cleanup for archived
  Trains and isolated direct subagents.
- **Escalate acceptance deviations.** After user approval, comment via `comment_on_issue` on this Ticket and any open
  Ticket it blocks after passing Outbound Check.
- **Continue independent work.** Process ready closeouts/dispatches and pending decisions separately; for ready visual
  PRs, follow Visual Track Guidance.

## 5. Reporting

Use `html_preview` then `html_render` by `path` per
HTML Card Rendering for candidate lists, closeouts, the In-Flight
Board, and structure or dependency diagrams. Show Track, change, status, review scores and pending decisions in the
user's language; embed visual evidence per Visual Track Guidance
and follow PR Takeover for taken-over PRs.

## 6. Automatic Handover

Check Tower Handover before each Train launch, after closeout/merge, or on
timeout/interruption/context limit.
