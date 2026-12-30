# Motion roles

Choose a motion role before choosing a curve.

When a catalog component is used, record both its library role (`subject`, `accent`, `backdrop`, or `type`) and its motion role below. A component's name, vibe, or preview never chooses the role automatically.

| Role | Meaning | Spatial behavior | Effect behavior | Overshoot | Typical range |
|---|---|---|---|---|---|
| reveal | make new information legible | fast start, controlled settle | opacity/blur resolves early | no by default | 8-16f |
| emphasis | tell the eye this matters | short punch or scale accent | contrast or weight change | small | 4-12f |
| confirmation | show that an action succeeded | small response around the resting state | no opacity bounce | minimal | 5-10f |
| weight | make a large object feel physical | slower acceleration and settle | shadow follows the body | optional | 12-24f |
| urgency | compress attention | early speed peak, sharp exit | high contrast, short hold | no | 3-10f |
| softness | preserve calm or care | long ease, low travel | blur/opacity resolves gently | no | 14-30f |
| continuity | carry a viewer's eye across a boundary | inherit direction and velocity | preserve color/contrast hierarchy | only if inherited | 8-20f |
| transformation | change an object's job | coordinated shape/path interpolation | old content leaves before new content | controlled | 12-24f |
| interaction | respond to an input | local, reversible, low travel | immediate feedback | component-dependent | 4-12f |
| exit | clear the stage | accelerate away or hand off | leave before the replacement owns focus | no by default | 5-12f |
| breathing | create processing time | near-still drift only | stable readability | no | 12-60f |

## Selection rules

- Do not select `spring` because an element is called playful. Select it only when the material or interaction benefits from a recoverable overshoot.
- Spatial properties may overshoot. Opacity, color, and readable text normally may not.
- A large object gets slower timing than a small accent when both travel comparable screen distance.
- The curve must match the intended velocity profile: early peak for entrance, middle peak for travel, late peak for exit.
- A role can use different curves for position, scale, opacity, and blur.
- The role and the reason must be recorded in the storyboard or scene plan.
- A catalog item with no `use_for`, `avoid_for`, duration, evidence, or license record is not eligible for the approved scene.
- A transition or transformation must name the property it carries across the handoff; otherwise it is treated as a cut, not continuity.
