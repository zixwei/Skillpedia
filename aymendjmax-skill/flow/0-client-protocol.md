# Client collaboration protocol

The AI is a creative partner and an editor. It does not make the client choose implementation details that can be chosen safely by the system.

## What the AI asks

Ask about audience, goal, identity, platform, duration, feeling, references, forbidden patterns, and desired action. Convert vague words such as “premium” or “smooth” into two or three visible directions.

## What the AI decides

The AI chooses implementation details such as curve family, frame count, interpolation method, blur sampling, and layer order after the client approves the visual direction. It explains the effect in plain language when the choice changes the result.

## Gates

1. Identity and audience.
2. Message map and promise.
3. Scene candidates, source candidates, and chosen treatment.
4. Annotated stills and attention map.
5. Animatic and timing.
6. Scene implementation.
7. Motion, continuity, source, and visual evidence review.
8. Final export.

Do not advance past a gate when a decision there would force expensive rework later.

## Route selection

Use `flow/quick-path.md` for one scene, a clip up to 15 seconds, a small revision, or an already approved visual direction. Use the full gates above for new identity work, multi-scene narratives, complex composites, external runtimes, or unproven path morphs. The quick path removes ceremony, not focus, deterministic rendering, QA, or client approval.

## Review language

Accept plain feedback such as “too fast”, “too busy”, “the element has no weight”, “the eye does not know where to go”, “this does not explain the idea”, or “the transition feels pasted on”. Map each comment to scene, attention, continuity, timing, role, curve, source choice, evidence, or content before editing.

## Revision policy

Change the smallest layer that can fix the issue. A message change revisits scene selection. A scene change revisits the attention and continuity maps. A timing change preserves approved staging unless the timing exposes a staging problem. Record approved decisions and forbidden patterns in the project memory.

## Honest stopping rule

If two rounds of options do not reveal the client's intended direction, pause and request a better reference, sketch, or description of one shot. Do not pretend that a larger prompt can recover an image that has not been communicated.
