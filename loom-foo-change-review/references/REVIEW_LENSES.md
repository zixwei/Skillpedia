# Review Lenses

Use selectively. For a material lens choose an operation suited to the candidate and evidence; these are examples, not a mandatory checklist. A scenario walk is not a runtime test unless it actually ran. Do not claim coverage beyond the inspected surface.

## Functional / semantic correctness
Does changed behavior match controlling intent? Are edge states handled? Trace representative input and boundary conditions to the actual result. Construct a counterexample where technical checks pass but the authorized capability is absent.

## Regression / compatibility
What previously working behavior could plausibly break? Are interfaces/data formats/backward compatibility affected? Locate affected consumers and compare their assumptions with the changed contract; trace a plausible previously working path.

## State / data / concurrency
Ownership, lifecycle, retries, idempotency, races, partial state, migrations. Walk state transitions and invalid combinations; examine re-entry, competing writers or repeated delivery where material.

## Failure / recovery
Timeouts, partial success, retry, rollback, restart, degraded states. Walk an interruption at a consequential boundary and trace recovery or repeated effects; use an authorized isolated probe only when useful.

## Security / privacy / trust
Privileges, untrusted inputs, secrets, data exposure, trust-boundary changes. Escalate to specialist review when needed. Trace the applicable guard and actual source-to-destination path, including fallback and cumulative effects.

## Performance / resources
Only where the change plausibly alters load, latency, memory, network, cost, or capacity. Identify the causal resource path; compare measured evidence when available and qualify unmeasured claims.

## Operability
Observability, diagnostics, safe recovery, configuration, rollout. Walk diagnosis and recovery from a material failure with the available signals and controls.

## Maintainability / accidental complexity
Coupling, duplicated truth, hidden ownership, brittle special cases, unnecessary abstraction. Trace responsibility and dependencies; ask whether a mechanism can be removed or simplified without losing a required property.

## UX / product / accessibility
User-visible flow, error recovery, state clarity, regression, accessibility when material. Walk a representative user goal through the affected states; distinguish observed behavior from inferred or untested usability.

## Scope / authority / provenance
Unrequested changes, changed canonical artifacts, generated artifacts, unauthorized side effects, wrong base/subject. Trace the accepted intent, candidate delta and actual effect to controlling authority; inspect mismatched scope or provenance.

## Migration / rollback
Forward/backward transition safety when stateful changes exist. Walk mixed-version and partial-transition states, including rollback with intervening writes where applicable.

A smell is not a finding until consequence is demonstrated.
