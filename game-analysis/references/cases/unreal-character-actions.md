# Unreal Character Actions

Review snapshot: 2026-12-04.

**Stack and goal.** This sanitized case covered an Unreal skeletal-action reconstruction using compressed animation data, a shared skeleton, sockets, attachments, and an animation-state inspector. The goal was to inspect actions across blend phases and preserve source-track, evaluated-pose, and equipment relationships.

**Key problem.** At action boundaries, end-of-combo poses twisted bones, handoffs lost weapons, and a sheath followed the wrong attachment. These symptoms crossed section-local bone maps, the global bone table, bind/inverse-bind transforms, socket selection, and event timing; a clip name or static pose did not identify the failing layer.

**Evidence-driven correction.** Distinguish decoded source segments from changes introduced by interpolation, quantization, resampling and runtime blending. Resolve local-to-global mappings and evaluate attachments from the current blended world transform in one unit and coordinate space. Let the same state source drive actions and the inspector, exposing state, clip, time, blend weight, timed windows, and input buffer. Check starts, handoffs, endings, and attachment switches, then scan the affected defect family rather than only the reported frame.

**Result and boundary.** The representative viewer path exposed state and attachment telemetry and supported targeted regression of continuity issues. The available record does not establish native-runtime equivalence or a complete fresh runtime pass across all actions and variants; decoding and manual reconstruction remain scoped.

Reusable decisions: [animation and interaction reconstruction](../field-guide.md#animation-and-interaction-reconstruction), [recover behavior transitions](../field-guide.md#recover-behavior-transitions), and [validate a behavior before scaling it](../field-guide.md#validate-a-behavior-before-scaling-it).

> Public note: This is a sanitized method record. Private captures, assets, raw shaders, and unpacking scripts are not published; this is not an independently runnable benchmark.
