# Documentation delegation

## Sub-agent orchestration guidance

Prefer delegation when the requested work is broad. Use it by default for repo-wide, multi-framework, or high-conflict work.

- `inventory-agent` -> `../agents/inventory-agent.md` (`light` tier): file/config discovery, coverage map, missing-path checks.
- `ste-lint-agent` -> `../agents/ste-lint-agent.md` (`light` tier): deterministic STE lint baseline per shard.
- `governance-agent` -> `../agents/governance-agent.md` (`fast` tier): AGENTS/CONTRIBUTING/alias precedence, conflicts, policy drift.
- `docs-framework-agent` -> `../agents/docs-framework-agent.md` (`fast` tier): framework config, relative path base, file-path vs URL-path mapping.
- `verify-agent` -> `../agents/verify-agent.md` (`fast` tier): adversarial refutation of one finding.
- `docs-ux-audit-agent` -> `../agents/docs-ux-audit-agent.md` (`deep` tier): full-read reader-experience audit of one shard, ledger output.
- `ste-rewrite-agent` -> `../agents/ste-rewrite-agent.md` (`deep` tier): Strict or STE-flavored rewrite with meaning preserved.
- `remediation-agent` -> `../agents/remediation-agent.md` (`deep` tier): apply verified findings to one file, re-run validators.
- `synthesis-agent` -> `../agents/synthesis-agent.md` (`deep` tier): merge outputs into one prioritized fix plan.

With workflow templates ([workflow templates](workflows.md)), the audit template runs `docs-ux-audit-agent` per shard and one batched `verify-agent` per shard, then synthesis and a completeness critic. Per-finding verifier fan-out is the main way these runs exhaust a session, so keep verification batched and range-scoped. The remediation template runs `remediation-agent` per file with a reviewer behind it. Launch a Workflow only after the user opts in.
