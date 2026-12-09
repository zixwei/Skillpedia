# CHANGES.md — free-model-rotation v0.2 → v0.2.1

## Summary

v0.2.1 is a **small addition** to v0.2, decided by the owner on 2026-12-09
21:36 JST: local-fallback persistence guidance. No change to the pinned
order, benchmark, swap rules, or status board.

## What changed

- **Added**: "Local fallback persistence (principle)" section after Phase 3.
  Five rules: run the local inference server under the OS standard
  persistence mechanism; health-check the endpoint (not just the process)
  with two consecutive failures before acting; restart exactly once then
  verify; verify the expected model is loaded after a restart; record
  where the persistence lives on the status board.
- **Added**: anti-patterns for local fallback persistence (hand-started
  server, single-probe restart, uncapped restart loops, host-specific
  service files inside the skill).
- **Added**: placeholder-style watchdog template (launchd example) — paths
  to be adapted per host; no host-specific paths in the skill itself.

## Origin (measured evidence, 2026-12-09)

- Magnitude (local inference server, v0.3.22) on the operator's Mac is the
  single process behind both local fallback entries (Qwen3.5-9B, then
  Qwen3.5-4B). If it dies, all local entries fail together.
- 9B measured under Magnitude: 64K context, ~120 s load, 6.8 tok/s,
  5.21 GB RSS (vs Ollama 9B: 450–780 s/call, discontinued).
- A model switch through the Magnitude endpoint takes ~272 s including
  load — the first request after a restart/switch must be allowed minutes.
- The operator's decision: guideline + template in the skill, the actual
  persistence/watchdog implementation in the Mac environment (launchd).

## Scope note

- This v0.2.1 change is applied to the Muse-side skill copy in this
  session. The Hermes-side (Mac) copy sync and the public repository
  (`free-model-rotation-skill-for-ai-agents`) reflection are separate
  steps; the public-repo push needs the owner's explicit go-ahead, as
  with v0.2.
