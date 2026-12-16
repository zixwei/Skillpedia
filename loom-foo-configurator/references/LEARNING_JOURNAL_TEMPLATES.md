
# Learning Journal templates (optional; v0.3.0)

Use native format; omit immaterial fields. Never copy these placeholders into the journal unchanged. `scope: personal` denotes minimized method material permitted for the same user across projects; write personal records under `personal/episodes/` and `personal/lessons/` of the private native journal. For project-restricted records use `scope: project` and exact authorized `scope_ref`, in the applicable permitted project-native store. Legacy project records retain their original IDs and scope; do not relabel them. Profile schema 0.3 makes the personal layout explicit; existing event/episode/lesson schemas remain readable.

## PROFILE

```markdown
---
schema_version: '0.3'
mode: local
scope: personal
scope_ref: null
storage_backend: null
storage_locator: null
storage_audience: unverified
capture: buffered_episode
sync: manual_only
candidate_trial: false
contribution: unavailable
---
# Learning Journal settings
Local Learning defaults to all eligible tasks and projects (`scope: personal`); only minimized, permitted methodological experience crosses project contexts. Shared Learning is unavailable (`contribution: unavailable`); preserve this machine field. Reuse or initialize a verified permitted native journal at first meaningful capture when existing private-write authority covers it. Verify scope, locator, actual capability and permitted audience before durable use; a template alone is not permission. Use SESSION_ONLY when durable use is unavailable and permitted. Explicit disabled overrides local for its scope. Disabled stops capture and retrieval but retains existing records. Delete only on explicit scoped request; verify removal and derived index/lesson reconciliation. Keep this outside distributable package and source control. No credentials in settings.
```

## EVENT

```markdown
---
schema_version: '0.1'
id: null
observed_at: null
type: null
source: agent
evidence_status: reported
scope: personal
scope_ref: null
skills: []
related: []
---
# Observation
One or two sentences, enough to reconstruct the meaningful event. Separate any interpretation.

## Adaptation / outcome (optional)
Actual result or unknown. Source reference only if safe and retrievable.
```

## EPISODE BATCH

One immutable file `personal/episodes/EP-<unique>.md` for personal scope (or `episodes/EP-<unique>.md` inside an authorized project-specific journal) per meaningful checkpoint or task closure. Each entry retains the event ID and minimum event fields. A subsequent correction references the original ID in a new event; never blindly overwrite. Existing single-event files remain valid. No placeholder episode is persisted.

```markdown
---
schema_version: '0.2'
episode_id: null
scope: personal
scope_ref: null
---
# Episode

## E-<unique>
- observed_at: actual date/time if known
- type / source / evidence_status: actual values
- observation: concise fact, separate interpretation
- adaptation / outcome: actual result or unknown
- related / method refs: only if material and authorized
```

## LESSON

```markdown
---
schema_version: '0.1'
id: null
status: candidate
scope: personal
scope_ref: null
applicability: []
support: []
contradictions: []
method_refs: []
reviewed_at: null
---
# Lesson
Problem and conditions → mechanism → expected consequence.

## Limits
When to avoid it; evidence class; unknowns; newer controlling rules. Owner adoption decision if any. A trial is not proof; no override of current instructions.
```

## INDEX

```markdown
# Lesson index
Optional discovery accelerator, not authority. Maintain only when a version-checked update or single authorized writer is available. A miss requires bounded native lesson discovery in the allowed scope; keep entries scoped. No entries until actual lessons are created. Use stable verified locators and no restricted source details in a personal index.

| ID | Problem / applicability | Scope | Status | Card |
|---|---|---|---|---|
```
