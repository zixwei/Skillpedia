# Cluster delegation

## Sub-agent orchestration

Use sub-agents in this chain for higher consistency and lower mistakes:

- `../agents/cluster-intake-agent.md`
- `../agents/cluster-similarity-agent.md`
- `../agents/cluster-evidence-agent.md`
- `../agents/cluster-decision-agent.md`
- `../agents/cluster-synthesis-agent.md`

Run in sequence and feed each output to the next.

- Intake → Similarity → Evidence → Decision → Synthesis.

1. Intake: normalize cluster refs (required first), including optional `triage_report` expansion.
2. Similarity: find additional related open issues/PRs from GitHub search and attach ranked candidates.
3. Evidence: pull full context for cluster + similar candidates.
4. Decision: maps risk and hard-stop states.
5. Synthesis: emits final action matrix and command plan.

If any sub-agent blocks, continue only with explicit `manual-review-required` and keep execution safe.

When orchestrator support exists, run them as a chain and pass structured outputs between steps:

- Start with `cluster-intake-agent`
- Feed output to `cluster-similarity-agent`
- Feed output to `cluster-evidence-agent`
- Feed output to `cluster-decision-agent`
- Feed output to `cluster-synthesis-agent`

If sub-agents are unavailable, execute the same steps manually in this file order and keep output format intact.
