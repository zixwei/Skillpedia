---
name: matchcut-studio
description: Create a finished 9:16 motion collage video and a self-contained MatchCut Studio editing dashboard from a brief, script, voiceover MP3, or timed transcript. Use when someone asks for MatchCut, a kinetic typography reel, a short commercial, an animated explainer, a sound-synced edit, or an editable motion graphics preview. Includes a local HTML builder, a browser MP4 exporter, timing tools, art direction, and examples.
---

# MatchCut Studio

Deliver an original short film and its working studio. Use the bundled renderer so the preview, editable layers, motion curves, timeline and export share one clock. Work inside a fresh project folder, separate from this installed skill. Resolve the skill root as the folder containing this file. Keep the user's source files intact.

## Start with the story

1. Use the supplied brief, script, audio, format and exact call to action. If nothing is supplied, ask for a topic, a script or an audio file. If there is enough to start, make the creative decisions. Default to a 15–20 second, 1080 × 1920, 30 fps cut.
2. For supplied narration, measure the duration. Use a provided transcript, or obtain a transcript and cue times with an available, authorized tool. Listen when possible. Keep the spoken words and use the recorded pauses. If you cannot inspect the recording, ask for a timed transcript or clearly label any provisional timing. Never invent quotes or imply transcription succeeded.
3. For a written brief, write a short performance script with one concrete promise, a visual turn and a closing action. Plan delivery and breath per line. If the user requests voice approval first, deliver that stage and wait. If speech generation is unavailable, keep the voice lane empty and supply the tagged script. The builder itself does no speech synthesis.
4. Choose cut points at the starts of phrases. Round **absolute** cut points to frame numbers, then divide successive frame differences by 30. Round the end up to include the last syllable and intentional tail. Keep cue lengths within the limits in [the format guide](references/project-format.md).

## Design this film

Read [art direction](references/art-direction.md) and [the format guide](references/project-format.md). Plan each shot as spoken phrase, short headline, physical object, motion, transition, sound cue and pause. Give the opening a striking silhouette and hold the final instruction long enough to read.

- Make fresh, subject-specific art for each beat. Use supplied media, authorized image tools, or draw original layered shapes as in [Night Shift](examples/espresso.json). Prefer detailed transparent photographic cutouts over a tactile environment. Use a single visual metaphor across the cut. Follow the user's references for mood, contrast and materials. Avoid copying an existing film or reusing its script.
- The [Air Mail](examples/air-mail.json) assets illustrate a technique. Use them only for a relevant story or an explicit demo. Never deliver either example as a new commission.
- Put the intended files under the project directory, strip unwanted metadata and use relative paths. Use only music and sound the user can use. The built-in effects provide short paper, click and impact accents. Any supplied sound-effects track replaces those effects. Music and voice are separate, optional tracks.
- Align audio files at zero. Prepare fades and mix levels before building. Keep the voice intelligible. Do not send a recording, script or credentials to an external service without authorization. Never place secrets in the project or the HTML.

## Build the actual studio

Write `project.json` using the format guide. Use absolute paths to the installed scripts and the working project. The commands below use `SKILL` and `WORK` as placeholders for those directories. Use Python 3.9+ and quote paths with spaces.

```sh
python "SKILL/scripts/build.py" "WORK/project.json" "WORK/Studio.html"
```

The builder needs only the Python standard library. Correct validation errors and rebuild to a new name or replace only your own generated output. All referenced media is embedded in the HTML. Open the **generated file** in a desktop browser. The template in `assets/studio` is not a standalone page.

If a local Node 20+ environment, Chrome and the renderer dependency are available, produce the MP4 directly. If installing dependencies is allowed and needed, run `npm ci --ignore-scripts --prefix "SKILL"` once. If the skill directory is read-only, work in a disposable copy. Use this renderer only with trusted studio files you just built.

```sh
node "SKILL/scripts/render.cjs" "WORK/Studio.html" "WORK/Film.mp4"
node "SKILL/tests/check.cjs" "WORK/Studio.html" "WORK/Frames.png"
```

If Chrome lacks AAC or H.264 support, use another available compatible browser or an authorized local rendering workflow. Do not silently drop audio. If the environment only supports file generation, deliver the complete HTML and explain how to download it, open in desktop Chrome or Edge and choose **Export → Video · MP4**. A chat preview may prevent scripts or downloads.

## Inspect and deliver

- Inspect the contact sheet or play every scene. Check the first frame, all cut boundaries, the longest title, caption contrast, subject edges, and the entire final call to action. Fix collisions, repeated poses and awkward dead time in the manifest, then rebuild.
- When rendering video, verify duration, 9:16 dimensions, 30 fps, and audible tracks. Listen for missing syllables, clipping and transitions that mask speech. Be precise about which checks actually ran.
- Return the editable HTML and the MP4 when rendered. Include the source manifest with its referenced media for revisions if appropriate. Report duration, any missing audio and any fallback used. A standalone HTML contains the media itself. Share it only with the intended audience. Do not publish by default.
