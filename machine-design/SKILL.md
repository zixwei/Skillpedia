---
name: machine-design
description: Design, calculate and 3D-model real engineered things in code (build123d), from one bracket with proper checks to a whole machine with thousands of parts. Covers machines, mechanisms, gearboxes, robots, vehicles, structures, frames, process and power equipment, enclosures and products. Gives a calculations-first workflow, a ready-made toolkit (bolts, pipe, flanges, steel, motors, bearings, gears), a live 3D screen, overlap and zone checks, tolerance drawings, STEP files, parts lists, rendered pictures and an interactive 3D walkthrough report, plus a way to run a team of designer agents and an independent reviewer. Use this whenever the user wants something engineered, sized, CAD modeled, made producible or buildable, or taken apart and explained in 3D, asks "can you design a...", wants shop drawings, STEP files or a bill of materials, or wants to show an engineer that a design holds up, even if they never say CAD. Not for purely artistic 3D, game assets, or editing an existing CAD file in another program.
---

# Machine design

Turn a request like "design me a ..." into a machine that an experienced engineer can take apart, part by part, without finding nonsense. The model is code, so
every dimension traces to a calculation and the whole thing can be rebuilt after a change.

Get the numbers right first. Then give every part a reason, a material and something holding it, let checks fail when they fail, and say in the report what is
missing. Do that before adding detail: extra parts on a wrong design only make it harder to fix.

## Pick the size of the job first

| | Small | Medium | Large |
|---|---|---|---|
| Example | bracket, fixture, stand, simple mechanism | gearbox, winch, robot arm, test rig | vehicle, plant, whole machine package |
| Who | you alone | you, plus 2 to 4 designers | you as chief engineer, up to about 10 designers |
| Review | reread your own checks a day-one skeptic would doubt | one independent reviewer | one reviewer, started at the halfway point |
| Hand over | STEP, drawing, short answer in chat | plus parts list, pictures, maybe the page | plus the full walkthrough report |

Do the smallest version that answers the request, and say what a bigger one would add. The large size is expensive: one power plant took 13
agents, five and a half hours and many millions of tokens. Get a clear yes before starting one, and follow any wish the user has about agent count, model or
effort level. If this session has no agents, work through the same phases yourself, one section at a time.

Ask only what changes the design: what it must do (load, speed, output), where it lives, what they will do with the result, and any standard or budget. Choose
the rest yourself, write it down as a decision, and keep going.

## Set up

```
python <this skill>/scripts/new_project.py "<folder>" --title "<name>"
```

It copies the starter, installs the CAD library in its own environment, and proves the whole chain by building, testing, drawing and exporting an example part.
It takes a minute or two. All commands below run from the project folder with its own Python, written here as `py` (`.venv/Scripts/python.exe` on Windows,
`.venv/bin/python` elsewhere). Then start the live screen in the background with `py live/server.py`, give the user the address (the port is in
`design/project.py`), and read `references/toolkit.md` before modeling: it has the helpers, the commands and the kernel faults that waste hours.

## The phases

**1. Real numbers.** Find published data for whatever the design rests on: data sheets, standards, certificates, a comparable product. Record each with its source
in `NOTES.md` as published, calculated or assumed. If the public record stops, say so there, and carry the assumption into the report.

**2. Calculate before drawing.** Write the sums in `design/calc/`, check every solver against a case with a known answer, and compare the whole result with a real
product. Save results to `build/basis.json` so nothing is retyped. `references/engineering.md` lists what to check for each kind of machine, and the traps.

**3. Fix the layout.** `design/layout.py` is the only place that says where things are: axes, interface faces, shared bolt circles, ports, a zone for every section.
Before anyone models, walk through it once asking how each big item gets in, gets out for service, gets lifted, drains, and is held up. Also list every joint
between sections and name who draws it. Joints and supports nobody owns are the gaps that surface last.

**4. Model.** One file per section in `design/parts/`, following `parts/example.py`. Fill in `design/project.py` and `BRIEF.md` first. Work alone, or hand sections
to designers as described in `references/team.md`.

**5. Close the loop early.** As soon as real parts exist, weigh them (`py -m design.tools.inertia` for anything that turns) and rerun the calculations that began
from guesses. Do this at the halfway point, not at the end: real weights and stiffnesses are where vibration, lifting and support surprises come from.

**6. Test it yourself.** A designer's "all checks pass" is a claim. Rerun the overlap test, look at pictures cut open, and read the thin margins and any limit that
looks tailored. Then let someone who built none of it review it.

**7. Hand over.** Drawings, STEP, parts list, pictures and, for bigger jobs, the walkthrough page. `references/report.md` covers these.

## Rules

- **Never move a limit to pass a check.** Change the design. This includes the quieter versions: a friendlier way of working out the value, a limit chosen after seeing
  the result, a softer factor than the twin part next to it. If it cannot pass, leave it failing with the real number and put it in the report.
- **Distrust a tool that always says yes.** The overlap checker once reported zero for every part standing at an angle. It now tests itself on a known overlap before
  each run. Give any checker you write a case it must fail.
- **Tell the user when an earlier result turns out void**, in the same breath as the fix, including when it was your own mistake.
- **Mark assumptions where they are used**, with `source="assumed"` in checks. They become the list of what has to be confirmed.
- **It is a concept until qualified people say otherwise.** For anything that can hurt someone (pressure, lifting, speed, electricity, structures people stand on), the
  result is for review by a licensed engineer, and drawings are marked not for manufacture. Say what that would take.

## Keeping it quick

- Start the longest and most dependent work first: supports, connections between sections, the reviewer. Leaving them to the end is what makes a project feel stuck.
- Run independent work side by side, but watch memory: each CAD process holds its shapes. Two or three workers per test, a few tests at once.
- Freeze the scope once the main sections stand. After that only faults get fixed, and everything else goes on the list of what is not drawn.
- Do not start a test on files that are being rebuilt. It hangs or gives a result for a model that no longer exists.
- Keep `NOTES.md` current as you go. The report is written from it, and so is the next session if this one ends.

## Talking to the user

They may not be an engineer, and they may be showing this to one. Lead with what changed, in plain words, with one or two numbers that matter. Send a picture or a
drawing as soon as a good one exists. When asked what is taking so long, name the one thing being waited on and why. When someone questions a choice, answer
with the calculation behind it, compute the case they are asking about, and say what has not been analyzed. A good question often finds a real gap: add it to the
list.

## Files

- `references/toolkit.md`: commands, modeling helpers, drawing helpers, CAD kernel faults. Read before modeling.
- `references/engineering.md`: what to calculate and check, sanity checks, traps that looked fine on screen. Read before phase 2.
- `references/team.md`: running designers, a drafter and a reviewer, with ready briefs. Read before launching any agent.
- `references/report.md`: pictures, drawings, the 3D walkthrough page, the closing message. Read before phase 7.
- `scripts/new_project.py`: starts a project. `assets/starter/`: what it copies.
