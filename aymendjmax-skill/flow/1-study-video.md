# Study the user's video
Goal: know what happens every second (speech, scenes, motion) and where graphics belong.

1. Overview: `python scripts/sheet.py in.mp4 --step 1 --out project/ref/overview.png`
2. Zoom in where needed: `--start 4 --end 6 --step 0.1` or `--frames 36`; a region: `--crop x,y,w,h`.
3. Motion: `python scripts/motion.py in.mp4 --start 4 --end 6 [--crop x,y,w,h] --out project/ref/m4` gives the change curve, cuts, holds and a motion trail.
4. Speech: `python scripts/transcribe.py in.mp4 --out project/words.json`. If it cannot run (no key or network), give the user `web/transcribe.html`; they upload the video and send back `words.json`.
5. Actually open and look at the images, then fill `templates/understanding.md`.

Note: speaker and face position (never cover), free areas, lines that deserve graphics, problems (silence, repetition), image quality.
