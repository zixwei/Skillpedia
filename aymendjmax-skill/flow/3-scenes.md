# Scenes
Read all of `mindset/` first.
1. **Message map:** write the promise, viewer questions, proof, energy, and candidate scenes in `planning/message-map.md`.
2. **Treatment options:** define feeling, message, arc, and three hooks. The client chooses one visual direction—not a curve name—once.
3. **Split** the chosen direction by length and words in `templates/storyboard.md` to create explicit scenes and beats.
4. **Attention map:** assign exactly one primary focus to each final time window in `planning/attention-map.md`.
5. **Continuity map:** record what each scene inherits and hands to the next in `planning/continuity.md`.
6. **Scene vocabulary and sources:** before naming a reusable component, read `planning/scene-vocabulary.md` and classify it as primitive, component, scene, template, engine, or workflow. Record `use_for`, `avoid_for`, role, own duration, evidence, and license.
7. **A completed still per scene:** draw it in `web/scene-player.html` with every element present, export the frame, then:
   `python scripts/annotate.py scene1.png keys.json --out project/boards/s1.png`
   Keys: arrow = entrance or motion path, frame = large element, number = order. Colors: enter green, move blue, exit red, text yellow. Legend under the image.
8. If asked, give a player for the element or scene.
9. **Animatic:** the stills timed to the voice, to test rhythm and reading holds.
10. Apply changes → update `storyboard.md`, the attention map, and the continuity map → approval of all.

If a shot is not beautiful as a still, motion will not save it.
