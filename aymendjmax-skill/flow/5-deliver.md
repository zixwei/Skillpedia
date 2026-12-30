# Deliver
1. New video: `python scripts/export.py project/video.html --out final.mp4`
   User footage: `python scripts/overlay.py in.mp4 project/video.html --out final.mp4` (keeps the original audio).
2. Run `python scripts/qa.py --page project/video.html --video final.mp4` (add `--size` per format). Fix each warning or explain why it is intended.
3. Apply `craft/review.md` and `craft/no-ai-checklist.md` on a contact sheet of the whole file.
4. Sound, if wanted: follow `craft/sound.md`.
5. Deliver the MP4, the source and `project/`, and state what you could not check (such as audible sync).
