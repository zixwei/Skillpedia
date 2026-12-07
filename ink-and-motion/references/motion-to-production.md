# Turn a drawing into a working interaction

Use this when the user needs a storyboard, engineering handoff or working prototype. Match the destination. A printed diptych must read at rest. A video can hold a frame for inspection. In a web interaction the reader can interrupt a transition, return to an earlier state or use another control.

## Inspect the actual plate

Pick the final still first. Identify one fixed landmark, the moving pixels and the material a movement would uncover. Mark the pivot or contact on the source image. A transparent moving object still needs a clean background underneath it. If the background cannot be recovered, reduce the travel, commission a clean plate or cut directly between two states.

| In the art | A practical treatment | Check between frames |
| --- | --- | --- |
| Three wheel impressions with matching hubs | Align the hubs at one scale, then advance between the recorded ink passes. | At halfway, inspect for a jumping axle. Compare the last frame with the actual registered print. |
| A wheel crosses several water contours | Start a small ripple at the contact, or redraw a pair of matching contours if the exact morph matters. | Scrub the point where the rim meets the water. Multiple possible destination edges make a unique continuous join ambiguous. |
| A hand and a dock in two different poses | Preserve the two stills for side-by-side reading. | The reader can see the seated wheel and the wedge of light beside the empty dock at once. |

These choices come from the [original five studies](motion-studies.md). For charts, Heer and Robertson tested transitions on tracking tasks and found advantages for some animated transitions and simple staging. Use a stable identity across states when the reader needs to track an entity. Test the actual task before assuming a particular duration or number of stages helps. [Study and experiments](https://vis.stanford.edu/files/2007-AnimatedTransitions-InfoVis.pdf)

## A pull that returns to its origin

A field test exposed a failure that ordinary forward/back checks missed. The reader pulled a ticket 85 CSS pixels out, moved back to 2 pixels from its starting point and released. Both trial pages treated that release like a tap and changed the hour. The reader had returned the paper to the starting peg.

For a snapping pull-tab, remember the state on pointer-down, **maximum travel during the gesture**, and signed displacement at release. Crossing the drag threshold once latches drag mode until release. A return to the origin after that point restores the starting index. A true tap can toggle. If pointer-up also generates a click, consume that physical click once so the release cannot toggle again; preserve native keyboard activation. Pointer cancellation and lost capture restore the starting state. A pair of labeled hour buttons remains a simple alternative.

Test the actual component with three sequences: tap without travel; drag across the commit point and release; drag out, come back almost to zero and release. For the third sequence both the selected hour and its announced reading must stay at the start. Try the next tap immediately afterward. The 85/2 pixel example is a regression input for a ticket large enough to travel that far, not a universal threshold.

## Read the half-pulled page

Freeze a real drag with the pointer still down, ideally at the point where two sheets share the viewport. Transcribe the hour and number you would pair by proximity. An external gesture skill produced a strip whose departing **+5** stood directly beside the incoming **19:00–20:00** while both corresponding partners were clipped. The data records in code were correct. Repeat the short hour on the exposed stub, clip both the hour and its value as a unit, or hold a complete labelled record fixed until release. Try the same inspection at phone width. Choose the smallest treatment that gives each visible reading an owner.

Make the destination legible before asking someone to pull. On the test ticket, the far end of the rail had an unlabeled stop while the hour buttons sat below. A visible hour beside that stop can preserve the surprise of seeing the next total. When drag and tap use different elements, make their jobs recognizable in the drawing and record which target you tested. A stationary tap on the paper and a tap on a labelled Next button can have different intended results. Our trials also produced a strip that followed the finger in reduced-motion mode and settled without animated travel. Inspect the resulting frame and the actual motion, including what happens on release.

## Specify a transition someone could build

For a two-state piece, write each line below in the terms of the actual drawing. This worked handoff uses the [recorded paper-theatre illustration](../assets/case/hours.jpg) and its verified endpoints. The drag handling below is a proposed web implementation.

| Decision | Paper-tab handoff |
| --- | --- |
| Reader and fixed frame | A dispatcher compares the same two stations on March 29, 2025. Keep the tree, docks, station order and label positions fixed. |
| Resting states | 15:00–16:00, 14th St +17 and 12th St +1. 16:00–17:00, 14th St +26 and 12th St −12. Label both as net returns, calculated as returns minus departures. |
| Gesture and timing | Anchor the folded edge to the score in the paper. Map travel between the two visible grip positions to 0–1 in artwork coordinates. The fold follows the pointer directly. On release, settle to the nearer end. Try a 160 ms ease-out for this prototype and adjust after a rapid-reversal test at delivery size. |
| State and interruption | Store the selected hour separately from the fold position. While dragging, preview only the fold. Commit the hour and both signed values together on release. A cancelled drag restores the previously selected hour. A new input supersedes any pending animation. |
| Assets and delivery | Separate the printed scene, unprinted background, crease mask and grip. Render live labels in the interface. If the publishing tool supports only discrete selection, use two labelled hour choices with the same fixed view and endpoint values. |

## Try the delivered result

- **Start, interrupt, reverse.** Hit the visible grip on the real page, release at both ends, cancel midway, then reverse before a previous settling animation ends. Check the selected hour, two values and visible fold agree after each completed action.
- **Make the same choice another way.** Provide a labelled tap/click target for each hour or a next/previous control. Reach it by Tab, confirm focus is visible and operate it by keyboard. For two mutually exclusive values, native radio inputs provide selection semantics. WCAG treats single-pointer alternatives to dragging and keyboard operation separately. [Dragging movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html) · [Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)
- **Try reduced motion.** With the system preference enabled, swap the hour and its full readout immediately. Keep the grip or equivalent control usable. WCAG 2.3.3 describes disabling nonessential interaction-triggered motion at Level AAA. [Animation from interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)
- **Check the publishing surface.** Open it at the narrowest supported width. Check the real drawing against its hit target after resizing, confirm the minus sign is visible, and read the control name and current selection in the accessibility tree. Record the browser, inputs and states actually tried. A storyboard or code inspection can establish intended behavior. A runtime observation establishes what happened.
- **Compare the drawing at desktop and phone widths.** In the ferry test, a 720 × 480 canvas filled a 332 × 125 phone slot. Its round sun became an oval. Compare a landmark in both screenshots, then preserve the drawing’s proportions with uniform scaling or an intentional crop. Check that the subject and its labels still fit.
