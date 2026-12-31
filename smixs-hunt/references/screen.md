# Screen

Change the look only where the human asked. Take shots at 390 and 1440 before you start, take them again after, and show them side by side. A fix without a pair of shots is not a finding.

## Polish

The order matters: the worst data first, beauty later. Each step fixes its own part before the next one starts.

1. `break-ui`: long names, empty, a thousand rows.
2. `fix-layout-shift`: nothing jumps.
3. `mobile-native`: the phone.
4. `improve-animations`: first remove needless motion, then fix what is left.
5. `better-interface`: one list of everything that remains.

By [Emil Kowalski](https://aiforui.dev/prompts):

```text
Test this in the browser at different widths, with touch emulation, and on a throttled 3G connection. Fix anything that looks broken or feels off. Save a before and after screenshot for every fix and send me a summary afterwards.
```

If there is no example the human likes, ask for one before the first step.

## It jumps

By [Emil Kowalski](https://aiforui.dev/prompts):

```text
Load every page in my app with a slow connection and cache disabled, at mobile and desktop widths.
Record every layout shift: content that jumps when fonts, images, or data arrive, buttons that move right before you click them, text that changes width when a number updates.
Then click through the main flows and check for shifts after interaction too, not just on load. Fix the cause of each one, not the symptom. Reserve space, set dimensions, use tabular numbers, and keep skeletons the same size as the content they stand in for.
Record a before and after video of every fix so I can see the jump is gone, and send me a list of what you changed and why.
```

Name the first frame where the target moved and the element that pushed it. Three places people forget: an error that appears under a field, a label that changes, a counter that goes from 9 to 10. A move made by `transform` doesn't get into the browser's score, so compare the position of the button in the video too. Hiding the page until everything has loaded is not a fix.

The measuring script is in the `fix-layout-shift` skill. Skeletons separately, by [Aiden Bai](https://aiforui.dev/prompts):

```text
Audit my skeleton UIs. First measure my loaded UIs in different states with Playwright, then size my Skeleton components to those real UIs
```

Measure a skeleton against the real card with `getBoundingClientRect()` in four states: empty, one, a full list, a long name. Measure once more after the font has loaded, and compare where the next button stands: two boxes of one height can hide a jump inside. The difference is 4 px at most.

## Too many words

By [Luke Wroblewski and Voxyz](https://aiforui.dev/prompts):

```text
remove the 75% of this UI that's agent slop.
Cut taglines, helper text and secondary labels. If a screen needs them to make sense, fix the layout.
```

Two passes on a copy: first the blocks that distract and the actions that repeat, then the captions, slogans and explanations of the obvious. `copy_gate.py` from the `ux` skill finds many of them in seconds. After each pass do the main thing on the screen: what you can't do any more comes back.

What stays is what you can't act without: a button, a field, a price, a condition, an error and the way out of it. A caption leaves the screen but not the `aria-label`. Show the human the list of what you removed, and they will bring back what they need.

## Every size is different

By [Voxyz](https://aiforui.dev/prompts):

```text
Run my app, open every page in Chrome yourself and screenshot it. List the 5 biggest hierarchy and density problems first. Then define a spacing scale, type scale and max 5 color tokens. Rebuild using only those. No gradients. Screenshot at 1440 and 390, fix what looks off
```

The result is a table: the old values, the one that replaces them, the places. Don't start a second scale next to the project's own.

Show the five problems to the human first. Rebuild one screen per PR. Write the scale where the project already keeps its colors and spacing.

## By keyboard

By [Mohak Bajaj](https://aiforui.dev/prompts):

```text
use this app with the keyboard only. tab through every screen, open every menu, modal and form, and submit each one without touching the mouse. list every spot where focus disappears, gets trapped, skips a control, or lands somewhere you can't see. fix each one with real buttons, labels and a visible focus ring, not tabindex hacks or click handlers on divs.
```

Walk the main path forward and then back with Shift+Tab, including an error and a dialog. The report names the path, the key and where the focus should have gone.

Dialogs separately: Escape closes them, and focus returns to where they were opened. Accessibility criteria are in `better-accessibility`.
