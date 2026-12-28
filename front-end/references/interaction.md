# Interaction and layout

Preserve the thing the person is working on while the space around it changes. The [closed display](screens/cover.png), [open workspace with keyboard](screens/workspace.png) and [iPad Activity board](screens/ipad.png) show three layouts of the same product. The colour bars and four corner squares are synthetic geometry markers.

## Navigation and presentation

Use the current scene's proposed size, size class, safe areas, reserved regions and actual keyboard frame. Device marketing names are poor layout inputs. Standalone phone, compact iPad window, regular iPad, foldable cover and inner display may have different navigation chrome at the same nominal width.

- Keep one selection model. On compact layouts, choose tabs for independent destinations. On regular layouts, keep a sidebar and a detail navigation stack. Preserve search, filter, selected folder, open work and scroll anchor when changing presentation.
- Anchor the compact collection heading outside the scrolling content. On wide screens, use the native inline title. Avoid duplicate titles and unintended background plates. A shallow edge fade belongs to the scrolling layer. Test overscroll, short content and a long collection.
- Present a sheet from the currently visible hierarchy. Keep an open folder as presenter until the session returns. Queue a follow-up destination and consume it once after dismissal. Bind sheets to stable identities. Prevent a gesture on a control from propagating to the whole card.
- Use one long-lived owner for each session, transfer or document. Have views observe it. Replacing the view for an orientation change must not initiate another login, start another job or discard a selection. Keep paired controls usable with pointer, keyboard and VoiceOver as well as touch.
- In a narrow iPad window, preserve access to the extra iPad destinations. In a wide window, spend the width on comparison, readable panes and useful tools. Avoid stretching a centred phone form across a tablet.

## Split work and fold geometry

1. Establish the usable scene bounds in one coordinate space. Intersect active reserved regions with those bounds. Ignore empty intersections. When the SDK exposes a dividing region, split around the actual region on its long axis. Keep controls clear of occlusions.
2. With two useful panes, keep the subject in the first and place tools in the other. Orbit checks about 280 × 180 points per pane. If a keyboard or resized window leaves only one useful area, prefer the larger unobstructed region and provide a way back to the tools.
3. Without a physical divider, offer a deliberate split. Portrait uses the area below a wide canvas. Landscape or short windows can use a side pane. Derive the split from aspect ratio and a real minimum for the secondary tool. Preserve the primary view’s identity when a panel opens, switches or closes.
4. Give the keyboard one layout owner. If the host calculates a reduced region, use host-managed avoidance in the child renderer. For a full-screen renderer that owns its keyboard guide, keep the outer view from subtracting it again. Verify docked, floating, hardware, dictation, quick dismissal, keyboard switching between panes and interrupted transitions.

A second pane should add context. For a code workspace, leave the display visible while the user types into a persistent terminal, browses project files or watches live readings. Scope horizontal switching to the pane bar so it does not steal a scroll, text selection or drag.

## Fit, fill and input

For a viewport of size `V` and source `S`, guard against missing or zero dimensions. A uniform fit uses `min(V.w / S.w, V.h / S.h)`. An intentional fill uses the maximum. At fit, centre the whole content and keep the margins equal. A different screen shape can leave blank space. Use it only if the new control fits without hiding content.

Use the same transform for rendering, hit testing, cursor projection, accessibility and edge scrolling. With scale `s` and a pan in view points, let `origin = V.center − S.size × s / 2 + pan`. For each axis, clamp pan to `±max(0, S.length × s − V.length) / 2`. Convert display touches through `(point − origin) / s`, then add the source display origin. Reject or explicitly handle touches in letterboxing. Pinch around the gesture centroid. Re-evaluate fit and constraints after rotation, keyboard, pane, display or framebuffer changes.

Keep temporary zoom distinct from a deliberate saved default. Offer **Fit entire screen**, **Fill screen** and **Reset zoom** as explicit actions. Test migration of an old crop preference, zoom-out, an edge drag and a new session. Use actual rendered corner markers and round-trip input coordinates. Sample away from an overlaid pointer.

## Typing and gestures

Keep the native software keyboard. Add a single accessory row for domain keys that the platform keyboard lacks. Prioritise essentials by measured width, overflow the rest, and keep dismissal fixed. Orbit uses 44-point key slots and a scrollable extra row. Do not replace accessibility, dictation, hardware input or marked text handling with pictures of keys.

Only one pane owns first responder. Release prior keyboard capture, sticky modifiers and pending gestures on focus change, cancellation, suspension or disconnect. Separate local navigation from remote shortcuts. Use a small allowlist for application-specific bindings and provide manual selection when detection is unavailable. Never infer an app from a private window title. Unexpected input must not submit a prompt or trigger a remote action.

Distinguish direct touch from relative trackpad movement and local zoom from remote manipulation. Let supported Pencil input bypass relative movement for precision. Preserve a visible alternative to every gesture, provide discoverable shortcuts and avoid promising pressure, tilt or hover unless the entire transport implements them.

## Glanceable surfaces

- On a [widget](screens/widget.png), show one status, the few counters that help a decision and an age. A small group can show averages plus the number reporting. On larger families, expose named members with distinct tap destinations. Preserve the original shortcut widget when adding configurable status widgets. Test stale data, locked storage, removed IDs, no selection and an empty folder.
- On [Apple Watch](screens/watch.png), show one machine per horizontal page with a stable selection. Include a list jump, time, status and three readable values. Details handle units, power, uptime, a refresh action and any job waiting for input. Test the smallest supported display and a larger watch. Check every numeric label for ellipses. Hide expired values and keep navigation independent of changing readings.

Use appropriate presentation on each device. A Watch glance answers “is attention needed?” while the tablet can answer “which machine needs attention and why?”.
