---
name: cinematic-reel-kit
description: Turns any talking video (phone clip, podcast, lecture, old TV recording) into a cinematic 9:16 reel in Arabic or English, with word-synced kinetic typography, 3D metaphor scenes, cleaned footage, background-music removal, the user's logo, and a second version with the edit playing on a laptop screen. Self-contained. Use for "اعمل الفيديو ده ريل سينمائي", "حوّل الفيديو لموشن جرافيك", "منتج الفيديو باحتراف", "شيل الموسيقى وركب نص متحرك", "make this a cinematic reel", or a talking clip sent with a request for a designed, premium edit. Not for simple silence cutting with plain captions.
---

# Cinematic reel kit

One clip in, **two finished MP4s out, always**: the full-screen reel, and the same edit playing on a laptop screen beside the original clip. Everything is drawn from `project.json`; you write scenes, the engine handles timing, layout, 3D, transitions and motion blur.

Reply in the user's language. Work through the steps in order. Two rules come from real failures: **look at the images each step tells you to look at**, and **never render the full film before `check` is clean**.

## Ask about the brand first
Before designing, ask **once**, in the user's language, in one message or one question card. Skip whatever they already answered or attached. If the chat, their saved preferences or an attached `brand-kit.zip` already gives it, confirm in one line instead of asking.

1. **Visual identity**: "عندك هوية بصرية نمشي عليها؟" Options: I have a logo and will upload it / I have brand colours (send the codes) / I have a brand-kit file from last time / No, choose for me.
2. **Logo use** (only if there is a logo): small in the corner and on an end card (recommended) / corner only / end card only. A transparent PNG or an SVG is best; a photo or JPG works.
3. **Their laptop** (optional): a photo of their own laptop, if they want the second version shown on it. Without a photo the built-in laptop is used: do not wait for one.
4. **Sound**: voice only (recommended) / soft effects / effects and light music. Do not offer music for religious or solemn clips.

In the same message, invite them to add a name or handle and a closing line for the end card, for example `@name` and "تابعني للمزيد" (optional).

If they say they will upload a logo, wait for the file: tell them to attach it in the chat. Do steps 0 to 2 meanwhile. If they do not answer or say "choose", take a palette from `references/scenes.md` that suits the topic, use no logo, and say so. Never invent a logo, never take one from the internet, and never use a logo seen inside the clip as the user's own.

## 0. Setup (once per workspace)
Copy the skill folder somewhere writable if it is read-only, then run `python3 scripts/setup.py`. The 3D library, fonts, cut-out model, voice model and laptop scene are inside the skill. Setup only adds missing Python packages from PyPI and one speech model from the npm registry (250 MB, checksum verified). It never uses GitHub.
If the workspace has no network at all, everything still works except automatic transcription: ask the user for an SRT or a timed transcript. If a Python package cannot be installed either, name it and stop. Run the scripts from `scripts/`.

## 1. Inspect
`python3 inspect_clip.py VIDEO PROJECT` then open `sheet.jpg` and `face.png`. Decide:

| What you see | Footage style |
|---|---|
| Skin and eyes crisp, plain background, body complete | `cutout` (person on a coloured circle), mixed with `card` |
| Face large and clear, vertical clip | `full` for the strongest lines, `card` between them |
| Soft, old, scan lines, compressed, or busy background | `card` only, natural colours. **Never cut out or enlarge weak footage**: features disappear |

Moments where the head leaves the frame or a hand hides the face: use a prop scene with no footage.

## 2. Words
The built-in speech model is small. It finds **when** things are said well, but **spells badly**, especially in dialect: it may swap a word for a formal one or mishear a name.
1. `python3 transcribe.py PROJECT` (add `--lang en`, or `--hint "names, terms"`). A `?` marks doubt.
2. Write `right.txt`: the exact words as spoken, one phrase per line, repeated takes included. Correct by sense, by any burned-in captions in the frames, and by what the user gave you. Do not improve the wording.
3. `python3 transcribe.py PROJECT --text right.txt` makes the model align your exact words to the sound. Use this output for the scenes. Check any `?` against the loudness map from step 1.
4. Show the user the lines you were unsure about, before or with the delivery. Never guess a Quran verse, hadith, name or number: verify or ask.

If the user has subtitles: `--srt FILE` instead.

**Edit list** (`--keep` in source seconds): trim pauses and repeated takes only when inspect says the gaps are clean. With a continuous bed, or a scholar's or another person's speech, keep it whole. Never cut in a way that changes meaning.

`python3 project.py PROJECT init [--keep "0.9-3.8,11.5-20"] [--tail 1]`

**Brand**: `python3 brand.py PROJECT --logo LOGO --colors "#0B5ED7,#F2A900" --handle "@name" --cta "line"`, with whatever the user gave (each part is optional; first colour = main). Then look at `brand.jpg`.
- No colours given: they are read from the logo. Pale or very dark brand colours get readable versions automatically; the true colour stays on boxes, shapes and backgrounds.
- The logo gets a version for light, dark and coloured pages. If the brand forbids recolouring, or `brand.jpg` looks wrong, add `--chip` (untouched, on a small plate). Badge logo that lost its white inside: `--keep-inside`.
- `--font FILE` for a brand font; letters it lacks fall back to Cairo. `--corner right`, `--no-endcard`, and `--calm` (gentle camera, for religious or solemn clips).
- Corner logo off but end card on: set `"cornerLogo": false` in project.json.
- Brand kit from last time: `python3 brand.py PROJECT --use brand-kit.zip`.

## 3. Footage
`python3 prep_footage.py PROJECT --preview ...`, look at `prep.jpg`, adjust, then run without `--preview`. Useful: `--scan P` when inspect finds scan lines, `--lift .5` for dark clips, `--bw`, `--caption x,y,w,h` to clear burned-in captions (always do this when the clip has them and you use `full`, or they ghost behind the new text), `--focus` for landscape sources, `--rows A,B` for what the card shows (head to chest), `--cutout`.
Look at `cutout.jpg` before using cut-outs. Holes in clothing or background stuck to the person means: use `card`.
No AI face restoration on real people. It invents features.

## 4. Scenes
Read `references/scenes.md` (format, text roles, prop list, how to choose a metaphor) and fill `scenes` in `project.json`. In short: one idea per scene, 1.3 to 4.5 s each, two to three text lines, one emphasised word group, footage in about half the scenes, never the same background three times in a row. The first scene is the hook: its strongest words must be on screen within the first second and a half. Also fill `cover`.

## 5. Check, then render
1. `python3 voice.py PROJECT` plus only what was asked: `--isolate` to remove music under the voice, `--sfx`, `--music`. Default is voice only. No music or effects on religious or solemn clips unless the user asks.
2. `python3 render.py PROJECT check` and open `check.jpg`. Fix every `!!` and anything ugly: text over a face, a chin under text (set `full.y`), an empty prop, a word appearing in the wrong scene.
3. `python3 transcribe.py PROJECT --file check.wav`: the final mix must still give the same sentences.
4. `python3 render.py PROJECT final OUT.mp4`. Run it alone: two renders or a render plus speech models at once can run out of memory. Budget about 0.5 s per frame on two cores (a 40 s reel takes about 9 minutes), and run it in the background if commands have a time limit.
5. `python3 render.py PROJECT cover COVER.jpg` and look at it: open eyes, no hand over the face, three to five words.

## 6. The laptop version (always)
Make it for every clip without asking, unless the user says they want the reel only. Send the finished reel and cover first, so they have something to watch, then make this one; it takes about half as long as the reel. For their own laptop, ask for a photo taken from slightly above with the whole screen and keyboard visible and nothing private in view.
Fill `device` in `project.json` (what the user asked, the clip's name, and short `chat` lines tied to scenes, see `references/device.md`; an empty chat leaves a third of the screen blank), then `python3 device.py PROJECT still 3 20`, look, then `final`. The default is a neutral laptop scene. To use a photo of the user's own computer see `references/device.md`. Before using any photo, look for private things on screens and papers (keys, emails, names), cover them, and warn the user.

## Deliver
Send the reel, the cover image, the laptop version, and, the first time a brand was set, `python3 brand.py PROJECT --export brand-kit.zip` with one line: attach this next time and you will not be asked again. Tell the user briefly: words to confirm, where the clip ends if it stops mid-sentence, that you cannot hear the audio yourself so they should listen once, and whose footage it is.
- Someone else's clip: keep the channel's logo visible where possible and put `Source: ...` in `source`.
- Do not name a person from their face. Use a name only if the user or the clip gives it.
- The chat in the laptop scene is a designed summary of the edit, not a screen recording. Keep it true to what was done.

If the user asks for a change, edit `project.json`, run `check`, render again to the same file name.

## Licences
The code of this skill may be used and changed freely. Bundled parts keep their own licences, texts in `licenses/`: three.js (MIT), Cairo and Aref Ruqaa fonts (OFL), DPDFNet voice model (Apache 2.0), Robust Video Matting cut-out model `models/person.onnx` (GPL-3.0, source: PeterL1n/RobustVideoMatting, stored here at half precision). Keep `licenses/` when sharing. To share without GPL parts, delete `models/person.onnx`; only `--cutout` stops working.
