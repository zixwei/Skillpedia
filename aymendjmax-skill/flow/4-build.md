# Build scene by scene
Start from `engine/template.html` (copy it and `engine/engine.js` into `project/`). The engine handles timing, camera, motion blur, loading and preview; **you design every shot**. A page that imports `primitives/` will not open from disk by itself: `export.py`, `overlay.py` and `qa.py` handle it, and `python scripts/bundle.py project/video.html --out preview.html` makes the file you send as a player.

Before rendering, validate the project plan with `validators/validate-plan.js` or an equivalent host-side check. A plan is not ready when it has missing focus windows, undocumented handoffs, tracks without motion roles, or overlaps without named anchors.

For each scene: read its storyboard entry, attention window, continuity contract, and semantic timeline → if a reusable source is considered, read `library/external-sources.md`, `planning/scene-vocabulary.md`, and `validators/source-contracts.md` → record the source, license, evidence, use/avoid decision, and runtime compatibility → open the needed `craft/` files → choose a motion role before a curve → add it to `scenes` → preview, then export a short test and inspect consecutive frames with `scripts/sheet.py` → send the player → revise → approval → next.
- Start each scene from the end of the previous one and check the boundary.
- Check the boundary as a handoff: compare outgoing and incoming position, direction, scale, color, contrast, and meaning. A generic wipe is not a handoff.
- Draw from `info.W`, `info.H` and `info.unit`, not fixed pixels, when more than one aspect is wanted.
- If an earlier decision changes, return to that stage and update the files.
- Do not paste a component from a catalog merely because it renders. Adapt only the composition shape that satisfies the approved message, and preserve deterministic frame access.
- Treat `own duration` as the motion floor. Add a readable hold and declare the handoff separately; do not hide clipping by shortening the sequence.

## Case A: the user's footage
- The page stays **transparent**; never draw a full background unless the storyboard replaces the shot.
- Size, fps and length come from the footage automatically.
- Find face and speaker areas with `scripts/sheet.py`, then protect them:
  `python scripts/overlay.py in.mp4 project/video.html --protect x,y,w,h --still 4.2 --out check.png`
- A protected-zone warning means move the graphic, unless the storyboard covers it on purpose.
