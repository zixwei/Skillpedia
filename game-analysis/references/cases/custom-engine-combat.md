# Custom-Engine Combat

Review snapshot: 2026-12-04.

**Stack and goal.** This sanitized case covered a custom-engine combat migration with a finite-state controller, weapon and outfit variants, and a browser training surface. The goal was to establish one complete action loop, then reuse only matching contracts across the weapon set.

**Key problem.** Input acceptance and animation handoff occurred at different times; charge cancellation left stale state; synthetic lunges and inconsistent motion timing caused sliding. Direction changes exposed root-motion errors, and outfits introduced binding differences. One aerial weapon branch retained a movement exception during charge, so a universal movement lock was incorrect.

**Evidence-driven correction.** Use one representative weapon as an end-to-end baseline. Exercise starts, holds, releases, cancels, stops, and direction changes with controlled stepping; record state × input × time × resource conditions. Separate input receipt, pre-input buffering, consumption and transition execution; verify entry/exit cleanup. Assign root-motion ownership between animation, controller, and physics; compare world-space continuity across direction and timestep changes. Check bones used by each outfit or weapon variant, preserve exceptions, and expand only after matching contracts.

**Result and boundary.** The sampled reconstruction supported selected sequences, variant switching, and the aerial-movement exception; this was a continuation/migration case rather than an independent cold start. The record establishes neither native-runtime equivalence nor full action, material, damage-window, and variant coverage; fitted timing and converted resources remain scoped evidence.

Reusable decisions: [animation and interaction reconstruction](../field-guide.md#animation-and-interaction-reconstruction), [recover behavior transitions](../field-guide.md#recover-behavior-transitions), and [validate a behavior before scaling it](../field-guide.md#validate-a-behavior-before-scaling-it).

> Public note: This is a sanitized method record. Private captures, assets, raw shaders, and unpacking scripts are not published; this is not an independently runnable benchmark.
