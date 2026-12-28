# Front End

Build SwiftUI interfaces that feel connected from the first tap to the return trip. Front End uses Orbit’s screenshots and recordings to show how glass, artwork and motion work together on Apple devices.

[Agent instructions](SKILL.md) · [All skills](../../README.md#skill-directory)

<p>
  <img src="references/screens/library-dark.png" height="315" alt="Translucent device tiles pick up the sunset colours behind them.">
  <img src="references/screens/folder.png" height="315" alt="A folder opens above the library with four devices inside.">
  <img src="references/screens/inspector.png" height="315" alt="The selected Mac Studio stays in view above its activity and actions.">
</p>

## Install

```bash
npx skills add ashhart/skills --skill front-end
```

## Try it

```text
Use front-end to improve the journal library on iPhone and iPad.
Let me recognise each entry from its first page. Open it from the
tile I tapped and return it to the same spot without losing my scroll
position. Show me the interaction in light and dark mode, then check
large text and Reduce Motion.
```

## What to look for

In the [library](references/screens/library-dark.png), compare the colour behind the Mac Studio with the colour behind the Mac mini. The glass changes with the landscape while the hardware and labels stay sharp.

Watch the [inspector open](references/motion/inspect.mp4) at 0.62 seconds and [return to the library](references/motion.md) at 4.62 seconds. Follow the selected device in both directions. In your own app, pick one object that matters to the user and check whether you can follow it just as easily.

## What you get

The [design guide](references/design.md) and [motion guide](references/motion.md) include 12 screenshots and two recordings made with demo data. The [SwiftUI examples](assets/) and [verification guide](references/verification.md) cover adaptive layouts, accessibility and testing. The skill also covers [input](references/interaction.md), [state and recovery](references/engineering.md), widgets and Apple Watch.

The optional SwiftUI preview needs a Mac with Xcode and Python 3.9 or later. The [frame inspection tool](scripts/inspect_motion.py) uses Python and FFmpeg.

## Pair it with

[Spec check](../spec-check/README.md) · [Prove it](../prove-it/README.md)
