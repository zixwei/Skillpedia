# Design brief and interface rules

(What the machine is, in two sentences, and who will inspect it.) It has to hold up part by part: every part exists for a reason, is made of a
sensible material, is attached to something, and could be manufactured. The number of parts does not matter, correctness does.

## Where the numbers live
- `design/layout.py` positions, interfaces, shared bolt circles, ports, zones. The single source for where things go.
- `build/basis.json` calculated loads, speeds, temperatures, flows. Read it, do not retype it.
- `design/calc/*.py` the calculations. `design/kit.py` materials, bolts, flanges, pipe, steel sections, motors, valves, placement helpers, part registry.

Do not edit those shared files. If one is wrong or lacks something, put a helper in your own module and say so in your report. If an interface cannot
work as drawn, keep to it as closely as you can and report the conflict with numbers.

## The concept, so your part makes sense
(How it works, in the order the force or material travels. The choices already made and why. What must never be done, and the reason.)

## Conventions
- Millimetres, kilograms. Axes as described at the top of `layout.py`.
- Threads are plain cylinders at nominal size; cut tapped holes at nominal diameter so screw and hole coincide.
- Interference fits are drawn line to line. Give real running clearances.

## Building a section
`design/parts/<name>.py` with a `build()` function, run with `python -m design.parts.<name>` from the project folder. `parts/example.py` shows the pattern.
- The live screen updates as parts are added, and the customer may be watching. `s.say()` lines are for them: one short plain sentence at real milestones.
- Name parts the way a parts list would. Use the note for what it does or why it is made that way, when that is not obvious.
- Repeat parts by passing a list of placements. Never fuse a pattern of separate parts into one solid. Collect bolts and call `bolts` once per size.
- `explode` gives the direction a part moves in the pulled-apart view. `cover=True` marks panels and casings that hide the inside.
- Wrap slow builders in `@memo` and pass every input as an argument. Keep a run under about two minutes and a section under about 300,000 unique triangles.
- Turning parts: write `build/<name>/spin.json` as {group: {part number: "all" or [placements]}}. Groups are in `design/project.py`.

## Engineering checks
`c = Checks("<name>")`, `c.add(title, value, limit, unit, kind, basis, source)`, `c.note(...)`, `c.save()`. State the method and use real allowables. `kind` is
"max" when the value may not exceed the limit and "min" when it must reach it. `source` is "assumed" when an input is a guess.
If something fails, change the design. If it cannot pass, leave it failing with the honest number and say so. Never move a limit, or the way a value is
worked out, to get a pass.

## Before you report
1. `python -m design.tools.zones <name>`: nothing outside its zone.
2. `python -m design.tools.clash <name> --workers 3`, then `--against <name> <neighbours>`. Fix real overlaps, explain any you leave.
3. Pictures: `python -m design.tools.shot shots/<name>_1.png --only <name> --view iso`, then look at them. Several sides, and cut open (`--cut y@0`,
   `--nocovers`, `--part PN`). Look for floating parts, missing bolts, wrong orientation, gaps, and anything a machinist would laugh at.
4. `s.close()` reports zero invalid solids.

Work only inside this folder. Scratch files go in `shots/` or `cache/`. Do not install packages, touch other sections' files, use the browser tools, or
start agents of your own.

## Report back, short
Designs, pieces, weight. Checks that matter, with numbers, and every margin under 5 %. Assumptions. What is simplified or not drawn. Real weights, inertias
and stiffnesses that others assumed. Anything another section has to change or draw, including joints nobody owns.
