# Quick path for small motion requests

Use this path for a single scene, a short clip up to 15 seconds, a small revision, or a project whose visual direction and identity are already approved. Do not use it for a new brand system, multi-scene narrative, complex footage composite, external runtime, or unproven path morph.

## Four checkpoints

1. **Brief:** confirm the goal, format, duration, identity, and one visible action.
2. **Still and focus:** create one approved still, one primary focus, and one handoff or explicit cut.
3. **Build:** define a compact timeline with `own_length`, `hold`, and `transition_overlap`; implement with the deterministic `render(frame)` engine.
4. **QA and approval:** render entry, settled, and end frames, run the automatic QA checks, review the contact sheet, apply the smallest fix, and obtain approval before export.

The quick path removes ceremony, not quality. It still requires a message, a focus decision, deterministic frame access, safe-area checks, and a final review. If the brief becomes ambiguous or the scene expands, return to the full client protocol.
