# Rank recurring failures

Start from completed runs of one workflow, trigger and time window. Include
green runs. Prefer the repository's failure report or structured test results.
For GitHub Actions, start with a bounded inventory and inspect the exact
attempt before fetching any job logs. Use the configured GitHub CLI.

```sh
ghx --no-cache run list --repo "$repo" --workflow "$workflow" --event schedule \
  --status completed --limit 100 --json databaseId,attempt,headSha,conclusion,createdAt,url
ghx --no-cache run view --repo "$repo" "$run" --attempt "$attempt" --json jobs
```

For OpenClaw, check the target revision's `.agents/skills/openclaw-testing`
and `.agents/skills/test-audit`. Where available, use
`pnpm test:ci-failed "$run_url" --include-pre-existing --json` for discovery.
Check the returned SHA and attempt. Read the failed job directly when the
report has no named tests. A PR-only report can miss scheduled failures.

## Count what actually ran

- Keep run ID, attempt, SHA, job URL, OS/runtime, file, full case including
  parameter, first meaningful error and failure phase. Keep the original
  message private. Normalize only incidental values such as temp paths.
  Preserve identities, mismatched values and order when they matter.
- Count each case and signature once per distinct run in a comparable
  environment. Record retry recoveries separately. One failure echoed by the
  runner, a shard summary and an aggregate gate is one observation. Group
  related cases by owning fixture or subsystem without hiding individual counts.
- Rank by affected runs. Break ties by user impact, then reproducibility.
  Use a rate only when you can count runs that actually executed the case.
  Report unreadable, cancelled and unclassified runs separately. If evidence
  is sparse, label hypotheses and ask for the missing run or use local history.
- Compare passing and failing attempts at the same SHA and environment.
  Inspect time, order, resource pressure, shared state and lifecycle boundaries.
  Prefer a reproducible event ordering to repetition. A green rerun cannot
  distinguish product races from unreliable fixtures.

## Keep a short record

For each selected cluster record the observed symptom, independent contract,
fault or legal schedule, original and revised results, exact failure text and
clean replay. Record whether the probe explains the incident or reveals a
different gap. For a sweep, account for every selected cluster, including
already protected cases, product defects, infrastructure and unknowns.
