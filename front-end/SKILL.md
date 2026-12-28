---
name: front-end
description: Design, implement and verify native Apple software with Orbit’s Liquid Glass, physical artwork, spatial transitions and engineering standards. Use for Orbit itself, “make this feel like Orbit”, premium SwiftUI design or polish, fluid Apple-style interactions, adaptive iPhone and iPad layouts, widgets and Watch companions. Use for Orbit regressions involving input, scrolling, scaling, privacy or release behavior. Keep unrelated backend work and websites outside this skill.
---

# Front End

Orbit is the visual benchmark. Preserve the qualities that make it feel tangible when the subject, palette and layout change. The strongest evidence is the same object at rest, in motion, in use and back where it started.

## Start with scope

Determine what the user wants to recognise, what they need to do quickly, and which state must survive an interruption. For an existing app, inspect the target, deployment range, current screens, components and state owners before editing. Use the [Orbit source map](references/orbit.md) inside Orbit.

For an engineering-only change, keep approved visuals stable and go directly to the relevant [engineering patterns](references/engineering.md) and [verification checks](references/verification.md). For ideas, stay at the requested concept level. For implementation, own the path through real input, state changes, error handling and testing.

## For visual work, calibrate against the real product

1. **Look before designing.** Open the nearest actual Orbit screenshots from the [visual system](references/design.md). For a collection, compare the [warm dark library](references/screens/library-dark.png) and [light library](references/screens/library-light.png). For a tool, open its working surface. For interactive work also inspect the closest [recorded transition](references/motion.md). Use a frame sequence when video playback is unavailable.
2. **Translate three specific choices.** Identify the material by its effect on the background, the subject by what distinguishes it without its label, and the interaction by what stays anchored while it changes. State internally how each maps to the new product. Treat a missing asset, a lost state or a flat transition as a design problem to solve.
3. **Build one representative flow at production quality.** Use the destination’s own objects and actual data shape. Include realistic artwork, a primary action, its destination, dismissal and a useful secondary action where appropriate. Inspect that flow at phone size and in a wide window before propagating it across screens.
4. **Compare and correct.** Place the result next to the chosen Orbit reference at comparable display sizes. Find the biggest visible gap, correct the responsible layer, then repeat the same interaction. Respect the user's chosen visual identity and accessibility settings. Preserve decisions that already work.

## What must carry over

- **Glass needs something to transmit.** Compose light and shadow behind the actual controls. Bright and dark regions should pass behind populated surfaces. Check that the same tile over two different areas takes on different local colour while its subject, type and icons stay sharp. Use native glass where supported, stable surfaces under dense content and an intentional accessible fallback.
- **The subject carries the identity.** A row of recoloured variants of one drawing rarely earns a premium finish. Use optically scaled product art, a real page, an actual thumbnail, a recognisable material or another domain-specific detail. Inspect silhouette, edge, contact shadow and optical mass at normal size. Give icons a supporting role.
- **Movement explains ownership.** Choose the important transition early. The touched object should lead into its next state, remain identifiable and return to its source. Preserve focus and selection during scrolling, reversal, rotation and size changes. Animate meaningful changes selectively. Respect Reduce Motion and never animate a privacy cover away slowly.
- **Density follows the work.** Keep headings and primary controls anchored. A tablet can show a selection and its work area, a phone can reveal the next layer on demand, and a watch can answer one immediate question. Empty space should help people read or focus.
- **A build and a still are incomplete evidence for motion.** Inspect the interaction at speed and in intermediate frames. If only stills or source checks are available, name the missing verification. Never claim interactive polish based on a modifier, successful compilation or a staged mockup alone.

## Choose the smallest useful resource

| Need | Resource |
| --- | --- |
| Composition, materials, optical artwork, typography and failure diagnosis | [Design](references/design.md) |
| Real Orbit clips, timing, physical continuity and interruption tests | [Motion](references/motion.md) and [frame inspection tool](scripts/inspect_motion.py) |
| Input, keyboard, fit vs fill, fold geometry, tablet, Watch and widgets | [Interaction](references/interaction.md) |
| State, persistence, security, transport, jobs, status and Handoff | [Engineering](references/engineering.md) |
| Release launch, visual tests and packaging | [Verification](references/verification.md) and [product check](scripts/check_product.py) |
| Reusable iOS and iPadOS techniques | [Surfaces](assets/OrbitSurfaces.swift) and [motion components](assets/OrbitMotion.swift) |
| Isolated compiler, appearance and Dynamic Type checks | [Collection fixture](assets/CollectionExample.swift) and [preview runner](scripts/preview.py) |

Use the journal fixture only for compiler, layout and accessibility checks. Judge design quality against **Orbit’s screens and recorded interactions**. Keep the reference media out of shipping apps. Extract only the patterns that serve the task. Avoid duplicating a project's existing design system, importing unrelated features or reproducing another product's interface.

Report the user-visible change, how to try it, evidence from the target and any remaining limits. Distinguish local work, device installation and publication. Respect the requested scope for each.
