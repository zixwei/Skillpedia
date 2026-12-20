# Project documentation

Use existing files or sections before introducing new ones. In a monorepo, index components at the root; keep instructions with the component that owns its dependencies and release cycle.

## First successful use

Give the project's purpose, audience and limitations. Show the working directory, prerequisites, supported package manager, configuration, smallest real task and a concrete success signal (a returned value, generated file or health response). Pair the most likely failure with a diagnostic check. Use sanitized inputs and verified links rather than sample credentials or aspirational badges.

Adapt the example to the product: show an import and return value for a library, command and exit/output for a CLI, or request and response for an API. Link the canonical API schema for authentication, versioning and errors rather than maintaining a second contract.

## Requirements, architecture and operations

- Separate build, development, production and optional requirements. When several environments are supported, use columns for component, declared range, tested version, purpose and evidence. Link the lockfile instead of pasting its transitive dependencies.
- For hardware and network sizing, state workload, concurrency and retention assumptions. When no measurements exist, say so and propose a representative load test; do not assign arbitrary minimums.
- Describe only the boundaries a reader needs: entry points, components, data flow, persistence, trust boundaries and external integrations. Document collection, retention or deletion only when evidenced; keep internal details out of public docs.
- For a service, cover configuration names and defaults, files and permissions, database initialization, startup order, background workers, scheduled jobs, health checks, logs, backup and restore. Identify checks that were actually rehearsed. If an example environment file is needed, ensure it is trackable and contains no secrets.

## People, licensing and contribution

Distinguish authors, current maintainers, contributors and rights holders. Use approved public identities and contact routes; a Git author email is not permission to publish it. For research software, distinguish the software DOI from the paper DOI in citation metadata.

Check LICENSE/COPYING, NOTICE, file headers, package metadata, vendored code and asset origins. Preserve scope, exceptions and third-party notices. When the owner authorizes a specific license, use the complete authoritative variant and confirmed rights-holder information. Align package identifiers with that choice. If evidence conflicts, describe the discrepancy, leave legal files unchanged and ask for the missing decision.

Document the contribution and reporting process that actually exists. Do not create support commitments or direct sensitive reports to a public issue tracker when a private reporting route is unknown.
