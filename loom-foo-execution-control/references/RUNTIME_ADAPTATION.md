# Capability-aware adaptation

The same behavioral semantics apply to existing or future environments. Capabilities are independent, optional and must be actually available and authorized. Do not install or require a tracker, hook, paid API, service, daemon, plugin, or custom harness merely to apply this method.

| Capability | Reuse if available | Fallback |
|---|---|---|
| Goal persistence | Native persistent goal | Task Brief or accepted project state; chat context if nothing else |
| Continuation | Native execution loop | Continue in available current context, or a truthful recoverable handoff |
| State persistence | Native runtime checkpoint/journal | Existing authorized project file; compact chat record, no durability claim |
| Progress visibility | Existing task tracker/dashboard | User-facing message or existing project log |
| Event detection | Native hooks/observed runtime events | Agent recognizes material signals; no guaranteed timing |
| Resource controls | Native owner-set budgets/limits | Respect known limits; do not invent quotas |
| Pause/resume | Native safe controls | Recommend or reach a safe stopping point within available authority; qualify limitations |
| Evidence | Accessible actual telemetry/artifacts | Available tool results and model reports, labeled separately |

Example projections (not requirements): a coding agent with a persistent goal and an issue tracker can reuse that goal and post a compact authorized issue comment at meaningful transitions; a research agent can use its existing evidence journal; a chat-only agent can give a concise checkpoint without promising background work; a future orchestrator may supply structured events and authoritative state. Do not infer permission to update issues, publish code, change sharing or install a hook from the availability of a connector. Do not replace runtime-specific safety or lifecycle semantics. No duplicate goal/checkpoint registry. A standing cue is an optional instruction projection, not installed or enforced merely by packaging this skill.

## Goal anchors, milestones and reporting

Reuse native goal identifiers, accepted task contracts, actual milestone history and journal references when available; distinguish stable goal from current focus without creating three separate goal objects. For cumulative assessment, compare accessible meaningful states rather than fabricate metrics or reconstruct an entire unavailable trace. If no tracker, clock, history or persistent store is available, use accessible conversational or project context, event-conditioned updates and truthful limitations. Adapt report density and coalescing to the user's conventions; native safety/persistence requirements and explicit reporting obligations override cosmetic compression. Do not install new monitoring infrastructure or duplicate native checkpoint state.
