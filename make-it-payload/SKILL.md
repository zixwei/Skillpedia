---
name: make-it-payload
description: Build, extend, review, and improve Payload 3 or 4 projects using the components and integration patterns Payload already provides. Use when creating Payload features or custom Admin UI, choosing native components during implementation, or reviewing and cleaning up existing work.
license: MIT
metadata:
  version: "0.1.2"
---

# Make It Payload

Build with the platform you are extending. Before creating a component or integration, check what the project's Payload version already provides and use a suitable public API. Apply this while building new features, extending existing projects, and reviewing or cleaning up finished work.

The guiding question is: **What does Payload already provide for this experience, and are we using it correctly?** Apply it to the whole feature, not just its form controls, from the first implementation decision through verification.

This skill targets Payload integrations and Admin UI. Do not reskin a public-facing website to look like the Admin UI. Specialized interfaces such as a graph canvas can remain custom; their surrounding layout, navigation, actions, overlays, feedback, and forms should reuse Payload where suitable.

## Scope and mode

- Resolve the requested project, plugin, paths, or diff first. The current working directory may be a Payload checkout while the feature lives in a separate application. Read that project's instructions and preserve unrelated edits.
- A request to **build, create, implement, or extend** authorizes implementation of the requested feature. Use the build workflow below from the start; do not wait for finished code to audit or stop after proposing a cleanup plan.
- A request to **check, audit, or review** is assessment-only: inspect, exercise the UI, and report concrete findings without changing implementation.
- A request to **make it Payload, align, fix, or refactor** authorizes local remediation within that scope. Complete the review and routine fixes without inserting another approval gate. Report anything that requires a product decision or incompatible API change.
- This skill adds no authorization beyond the user's task. Do not independently commit, publish, migrate databases, upgrade the framework, or expand the feature. Project setup and dependencies necessary for an explicitly requested build remain governed by that request. Installing this skill does not itself authorize changing a project.

## Establish the actual Payload surface

Read [version-compatibility.md](references/version-compatibility.md) and select the Payload 3 or 4 path before choosing APIs or proposing replacements. Keep an existing project on its current major; never treat this skill as permission to migrate v3 to v4.

1. Identify installed/resolved versions of `payload`, `@payloadcms/ui`, and related packages. Check the lockfile when manifest ranges are ambiguous. For a new project, use the version specified by the user or chosen template. If neither establishes a version, resolve that choice before relying on version-specific APIs; do not silently default to the newest beta. Do not use a nearby monorepo's current APIs as proof of what another app supports.
2. Read the project's Payload development skill if provided. In an installed app, look for `node_modules/payload/skills/payload/SKILL.md`; in a Payload checkout, inspect `packages/payload/skills/payload/SKILL.md`. These are optional sources, not installation prerequisites. If absent, continue with the installed packages and official version-appropriate documentation; do not require a separate checkout or another skill.
3. Inspect `@payloadcms/ui` public exports, relevant prop types, implementations, and existing consumers in the same version. Source files are evidence of behavior, not permission to use an unexported internal import. Use official version-appropriate documentation when local evidence is insufficient.
4. Locate the intended integration points for a new feature, or trace an existing feature through its real Admin layout, navigation, views, overlays, and providers. Compare it with a similar built-in Payload journey. Where forms are involved, establish document-form versus independent local state before choosing components.

## Workflow fit

Evaluate how the feature fits the host application's existing workflows and users' mental model, alongside its functionality and visual consistency. Inspect comparable built-in journeys and supported extension points before deciding how to integrate it. Choose the approach that best supports the user's task within the platform's capabilities; do not prescribe a particular navigation structure or component arrangement in advance. Ground findings in concrete user friction and explain why a proposed change improves the complete journey. Matching the theme or reusing native components alone does not establish good workflow integration.

Review composition as a product decision: alternate representations of the same content should form a coherent view-switching workflow; information density, control widths, field spacing, and typography should suit the user's task. Trace each visible control and explanation to a requirement or demonstrated need. Reusing a native component does not justify adding an unnecessary control, repeated label, or persistent instruction. Accessibility alternatives should fit existing editor/actions where possible rather than automatically adding another field to every item.

Treat alternate views of a collection as one family, including multiple custom views. Review switching between every relevant pair, a consistent switcher and active state, shared page/toolbar hierarchy, and retention of applicable search, filters, sorting, and preferences. Controls added to an existing group should match the comparable controls in that group in dimensions, padding, icon treatment, and visual interaction states; verify the rendered result rather than relying on component names or size props.

## Build or extend with Payload

Read [review-checklist.md](references/review-checklist.md) as implementation guidance before writing the relevant part of the feature, then use it to verify completed work. It is not only a final audit.

- **Choose components before recreating them.** Identify the requested journey and relevant host patterns: layout, navigation, actions, data displays, overlays, feedback, and any forms. For each custom UI or integration you are about to add, look for a suitable public Payload component, hook, utility, or composition. Check its installed types and a working consumer before using it. Keep this mapping lightweight; it need not become a separate document or approval step.
- **Choose the integration layer early.** Establish client/server boundaries, Admin registration, providers, routing, access, and state ownership. Use form-bound fields for document data and appropriate controlled primitives for independent state. Avoid building a parallel Admin shell, form system, modal stack, or theme layer that the host already supplies.
- **Implement complete slices.** Build the requested behavior with appropriate loading, empty, success, error, permission, and recovery states as applicable. Include labels, keyboard behavior, focus handling, and theme support while composing the UI. Do not defer native components or accessibility to a later polish pass.
- **Check composition as you go.** Native components still need suitable layout: keep ordinary/destructive actions content-width unless the design calls for otherwise, match adjacent control heights, and verify wrapping, scrolling, and overlay layering. Use the installed version's size variants and tokens rather than homemade replicas or broad CSS overrides.
- **Keep custom code purposeful.** Reuse a suitable existing abstraction before adding another component or UI dependency. If Payload has no appropriate public equivalent, build the needed custom piece and explain the gap. A specialized graph or branded public frontend can remain custom; surrounding Admin UI should still use suitable host components.
- **Verify before expanding the pattern.** Exercise a working slice in the real app when available, then reuse the verified approach. Before handoff, check the entire requested journey using the review and verification sections below. Do not invent findings against code that does not exist or expand the build to add every feature named in the checklist.

## Review existing work or completed slices

Read [review-checklist.md](references/review-checklist.md). Start with the complete user journey: how users enter the feature, understand its hierarchy, navigate between views, act on content, receive feedback, and leave or recover. Then trace components, styling, providers, and server boundaries.

Give these areas equal consideration where present:

- Page shell, headers, breadcrumbs, navigation, spacing, and responsive layout.
- Toolbars, action hierarchy, icons, menus, tabs, drawers, dialogs, and confirmations.
- Lists, tables, cards, search, filtering, sorting, pagination, selection, and bulk actions.
- Loading, progress, empty, success, error, permission, disabled, and unsaved-change states.
- Forms and editors, including state ownership, validation, and focus behavior.
- Typography, themes, interaction states, accessibility, and Payload application integration.

Record which areas were assessed, legitimately not applicable, or not verified. A completed form-control scan must not be reported as a whole-feature review.

Search the scoped implementation for duplicated page shells, navigation, toolbars, data displays, banners/toasts, loaders, menus/dialogs/tabs, raw form controls, direct third-party UI imports, copied component CSS, and hardcoded tokens. Treat search matches as candidates, not automatic violations. Include nested drawers, empty states, error states, and secondary actions; checking only the main screen misses much of the experience.

For every actionable finding, record:

- **Where and what:** file/line, affected state, and concrete user impact.
- **Payload replacement:** a verified public component, hook, utility, or pattern available in this project's version; cite its export/type/consumer evidence.
- **Integration requirements:** providers, controlled state, event/value shapes, refs, labels, validation, focus, portals, and styling that must be preserved.
- **Disposition:** replace, adapt, retain with a specific reason, or unresolved because evidence is missing.

Do not report a feature as native merely because it imports a few Payload components or uses Payload color variables. Audit the experience actually rendered to users, including layout, action hierarchy, transitions, and feedback. Conversely, do not replace every HTML element: native structural markup and purpose-built interactions may be appropriate.

## Implementation and cleanup principles

Prefer supported Payload layouts, compositions, and components that fit the journey and state model; use smaller primitives when an existing composition does not fit. Preserve navigation destinations, active states, search/filter state, action availability, selection, and recovery behavior. Check rendered composition during implementation and after replacement: avoid unintentionally full-width actions and normally match the visible heights of adjacent inputs/selects and buttons using supported variants. Do not assume equal size prop names yield equal heights.

For forms, prefer the smallest public Payload primitive that fits the existing state model. A standalone controlled editor usually needs input primitives; a document field should participate in Payload's form APIs. Do not force unrelated local state into document submission or add a form provider merely to satisfy a component's requirements.

When cleaning up existing work, replace duplicated components and their obsolete styling together. Preserve input IDs or update associated labels/help/errors and tests as one change. Preserve option values, clear/multi-select semantics, read-only behavior, action ordering, and focus return. Avoid blanket CSS that restyles Payload descendants or copied class names that imitate its controls.

Keep custom pieces where Payload has no suitable equivalent. State the missing capability or incompatibility and use supported composition before building a replacement. A graph library is not a reason to recreate its surrounding toolbar, drawer, notifications, or inspector controls.

Prioritize implementation gaps and review findings by user impact across the entire journey, rather than treating forms as the default starting point. Address misleading actions, inaccessible navigation, broken overlays, and missing feedback alongside control reuse, integration defects, and redundant styles. Stay within the requested build or cleanup; do not turn it into an unrelated redesign or dependency migration.

## Verify in context

- Run scoped type/lint checks and appropriate tests for new behavior or changed integrations. Reuse existing coverage where sufficient. Component substitution can change events, IDs, focus, and form submission even when the screen looks similar.
- Exercise the actual Admin journey: navigate in and out, use toolbar actions and tabs, search/filter/sort lists, select items, open/close nested overlays, and observe loading, empty, success, failure, permission, and unsaved-change states where applicable. Also verify form editing, keyboard navigation, dropdown clipping, scrolling, and relevant responsive layouts.
- Use the `payload-accessibility` skill when available for affected UI. If unavailable, inspect labels, accessible names/states, keyboard/focus behavior, errors, light/dark modes, and contrast settings supported by that version; report the missing specialized evidence. Use the bundled checklist for relevant criteria and verification needs. Do not install another skill solely to proceed, and do not claim accessibility from component choice alone.
- If browser tools or a running app are unavailable, continue with source inspection and explicitly mark visual and interaction behavior unverified. Do not represent source checks as runtime evidence.
- Visually compare with an equivalent built-in Payload view, composition, or control in the same running app/version. Assess representative populated screens at the same viewport: visible item count, thumbnail prominence, primary versus secondary information, label/control/help spacing, and content-appropriate control widths. Do not stop at matching colors or component heights. Verify theme providers and any enhanced-contrast mode actually supported by that version, rather than manually changing DOM attributes and assuming context updated. A missing v4-only mode or component is not a v3 defect.
- Verify production behavior when imports, RSC/client boundaries, exports, or packaging change. Follow the project's production workflow; a dev-server pass does not establish production bundling correctness. Report unavailable checks.

For handoff, state the resolved Payload version, what was built or changed, which journey areas were verified, what remains custom and why, and actual verification results. In review mode, lead with the highest-impact findings; in build mode, lead with the completed behavior. Include relevant WCAG 2.2 A/AA criteria and manual/AT gaps for UI work, proportionally. Keep assessment-only findings concrete enough to implement. Do not claim the entire project is Payload-native or accessible based on a partial scan.

## Example invocations

- `$make-it-payload build an Admin dashboard for reviewing submissions` — implement the requested journey with verified Payload components and patterns from the outset.
- `$make-it-payload add a settings drawer to this feature` — extend the existing implementation using suitable native overlays, actions, and state handling.
- `$make-it-payload check src/plugins/my-plugin` — review only, covering the complete feature experience and verified replacements.
- `$make-it-payload src/plugins/my-plugin` — align the implementation locally and verify retained behavior.
- `$make-it-payload review this plugin before packaging` — assess public exports, providers, styling, integration, and production verification needs; do not publish it.
