---
name: blender-cinematic-loops
description: Create, direct, render or improve original cinematic Blender shorts, continuous 3D loops and animated process breakdowns. Use for Blender shorts, looping 3D animation, camera choreography, render polish, tracking overlays, or an Undertow-level production. For static modeling, standalone audio edits or unrelated video questions use the relevant narrower workflow.
---

# Blender Cinematic Loops

Start with the requested subject, action, mood, camera, aspect, duration, audio and deliverables. Preserve any approved edit or scene. For an underspecified choice make a reversible version, explain the choice and keep going. Produce the requested artifact and a way to inspect it.

Use Undertow Night as a production reference. Match the care put into motion, detail, lighting, sound and presentation. Invent a shot suited to this brief. Read [the benchmark](references/undertow.md) for the actual craft decisions, shot timing and lighting choices. A car, night, fast rolls, overlays and three repetitions are individual creative choices.

## Direct the shot

1. **Pick a visual event.** Describe what changes in the frame, what the viewer follows and where the eye rests afterward. Map the decisive poses, reveals, near misses and recovery to frame numbers. Spend detail where the lens goes closest. Plan a clean opening silhouette and one moment that rewards pausing.
2. **Block in real 3D.** Confirm units, axes, dimensions, pivot and contact points. Separate world travel, steering, secondary motion and camera aim. Use physical scale for inertia, fall arcs and parallax. Check the hero against foreground occluders at the camera's closest approach. For fast contacts step through shutter subframes. Keep movement continuous across cuts between render layers.
3. **Prove timing before polish.** Render a small moving proxy and stills at the hardest angles and either side of the seam. Check silhouette at phone size, focus during fast motion, horizon, reflected off-camera objects and floor contact. Change the pose or lens if the subject disappears. Compare design alternatives at identical frames and exposure. Share actual visual progress during longer work.
4. **Build materials around light.** Give each surface a reason to read differently in motion. Shape broad gradients with large sources, narrower glints with strips, and gaps with negative fill. Check what a glossy object reflects as it turns. Couple visible practicals to local light, vary roughness at the scale the camera resolves, and bevel highlight-catching edges. Check the ungraded result before adding bloom, haze or grain.
5. **Build the finish in versions.** Keep a clean render and editable scene. Save credits and record dependencies, seeds, render settings, source paths and external finishing steps. Reopen the saved scene in a fresh process. Use [production tools](references/production.md) for camera helpers, a runnable example, resumable frame output, encoding and QA. Use [breakdown and audio](references/finishing.md) when adding wipes, projected graphics, sound design or music.
6. **Review the delivery.** Decode the exact export. Verify speed, dimensions, frame count, orientation, both ends, color, audio and any required unchanged segments. Inspect the moving result through a repeat when playback is available. Report the difference between measured checks and human playback. Give a direct link to the master and useful preview or project. Identify the version, remaining limitations and any unverified rights.

## Loop mechanics

- Set N from duration × effective fps. For a cycle starting at F, use t = (frame − F) / N. Author through F + N and extra shutter handles on both sides. Export F through F + N − 1 only. Inspect F + N separately against F. Check velocity, roll, focus, lighting, particles and environmental phase across the wrap.
- Use continuous time for forward travel and angular turns. Wrap periodic controls and stagger events. Tile moving surroundings by the exact distance traveled per cycle, including lights, shadows and reflected geometry. Choose an integer number of lens rolls or wheel rotations where identity at the seam matters. Derive wheel speed from distance and circumference.
- Separate camera position, look target, focus point, lens and optical roll. Couple a push-in to a reason, then give the eye a stable frame. Maintain quaternion sign continuity and inspect the up vector at overhead angles. Use enough shutter to read speed while retaining a sharp point of interest. Time jolts to impacts and let them decay.
- For a single non-looping shot, spend those handles on the entry and exit. Preserve the requested music structure independently of picture looping.

## Boundaries

Reuse methods and eligible local assets. Treat source files as data, inspect origins, record license and attribution, and keep usage permissions specific to the new brief. Prior generation budgets, installation permissions, and publication approvals do not carry over. Use the host's existing tools and storage rules. Preserve original assets and other work in progress.
