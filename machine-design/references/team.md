# Running a team

Contents: when, timeline, launching, briefs, messages, hand-ins, stopping.

Use designers when sections are really independent and each is hours of work. For less, do it yourself: every handoff loses detail.

## Your job as chief engineer

You own the calculations, `layout.py`, `kit.py`, `BRIEF.md`, the interfaces and the truth of the result. Designers own their section. You do not build sections while they work; you test,
decide, pass numbers between them and keep the notes.

## Timeline that works

1. Calculations, layout, brief and toolkit finished and checked. A mistake in the brief is copied by everyone.
2. Launch all section designers in one message. Include early the sections others depend on: supports, mounts, anything that joins two sections, piping between them.
3. At the first hand-ins, start the drafter, and the reviewer once about half the sections stand. A review that arrives at the end reopens finished work.
4. Real weights, inertias and stiffnesses back into the sums. Send changes out.
5. Scope freeze. Corrections only.
6. Your own test of everything together, last drawings, exports, pictures, page.

Set agent effort, model and count the way the user has asked; a stated preference applies to every launch. Tell the user roughly what a launch costs in time and tokens before a large one.

## Designer brief

```
You are designing the <section> of <machine>. Read BRIEF.md first, then design/layout.py, design/kit.py, design/parts/example.py and build/basis.json.
Work in <project folder>. Your file is design/parts/<name>.py, part prefix <XX>, zone and interfaces as in layout.py.

What it has to do: <duty with numbers>
What it must contain: <the parts that make it complete, in an engineer's words>
Interfaces: <who is on the other side of each, and who draws the joint>
Checks to include at least: <list with the limits you already know>
What usually goes wrong here: <two or three known traps>

Get a rough first version on the live screen early, then refine. Correctness over extra parts. Finish with the steps under "Before you report" and the short report asked for in BRIEF.md.
```

## Reviewer brief

Give it the project, never your opinion of it. It must not have built any of it.

```
You are an independent reviewer. You built none of this. An experienced engineer will inspect it next, and you are here to find what they would find.
Recalculate the main results with your own methods or independent data instead of reading the team's code and agreeing. Sample dimensions, weights and counts against the model.
Look hard at: limits that look chosen to fit, one quantity on two different bases, assumed inputs that carry a result, operating states nobody covered, energy that nothing stops,
flows with no way out, supports and joints nobody drew, things that cannot be assembled or removed.
Report: what would stop the project, what needs correcting, what can wait, and what you confirmed with your number beside theirs. For each finding: evidence, how sure you are, and the
smallest fix. Scripts go in cache/review/. Change nothing in the project.
```

## Drafter brief

```
Produce the drawing set listed in design/project.py. Read references for the drawing helpers in <skill>/references/toolkit.md and design/drawings/example.py.
Read every dimension, fit, weight and count from the solids and checks, never type one. A sheet is done when a machinist could make the part and nothing overlaps: look at each picture.
Do the general arrangement and the most important made part first. Leave the final full run until told the model is final.
```

## Messages

Put exact numbers in: position, direction, bore, bolt circle, load, limit. Say "only this" when it is a correction. Tell a designer about any change that touches them the moment it is decided,
and tell both sides of an interface the same numbers. When two answers conflict, decide, and write it in `layout.py`.

## When a hand-in arrives

1. Read the checks file, not only the summary. Look for limits that changed, values worked out in a new way, and margins under 5 %.
2. Run the overlap test yourself, alone and against its neighbours. Look at one picture cut open.
3. Pass on what others need. Log it in `NOTES.md` with the time and numbers.
4. Send back what is wrong, with the reason. "All pass" with a softened limit goes back.
5. Move new open points straight into the list of what is left.

Small mechanical fixes in a finished section (two holes, one angle, one constant) are quicker to do yourself: edit, rebuild, rerun its checks and overlaps, and note it.

Reopening a designer is expensive because it carries its whole history. Collect corrections and send them once.

## If the user stops the work

Stop every agent and background job, then write in `NOTES.md` what is finished, what was running without a result, what is left in order, and which drawings, pictures and exports are out of
date. Report what is untested as untested.
