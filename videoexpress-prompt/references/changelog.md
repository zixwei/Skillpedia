# What's new

Read on the skill's first use in a conversation, when the user says yes to a summary of what's new (SKILL.md, First use in a conversation). The current release notes are every section from the top of this file down to and including the latest x.y release (now 1.4.2, 1.4.1 and 1.4): show them as a bulleted list, in plain words: a short heading per version, newest first, then one short bullet per Headline and New item (a version's Fixed items can share one bullet). Never fold the notes into a sentence or a parenthesis. Don't paste this file. Older versions are on the [releases page](https://github.com/ratava/wesdev-pp-software-skills/releases).

## 1.4.2

### New

- **Eight new styles, 75 in all.** Four colour siblings of Greyscale Airbrush: **Colour Airbrush** (glossy full-colour airbrush, best on vehicles and products), **Retro Airbrush** (1980s airbrush poster: sunset gradients, chrome, palms), **Accent Airbrush** (black-and-white airbrush with one spot colour) and **Pastel Airbrush** (soft pastel airbrush with picture-book figures). And four surrealist oil-painting styles inspired by Stef Kappel's Artistly work, used with her permission: **Animal Artisans** (woodland animals at a trade, deadpan humour), **Impossible Craft** (one figure crafting the world itself), **Monumental Surrealism** (giant antique objects holding miniature worlds) and **Metamorphosis Portrait** (a melancholic portrait whose garment becomes a landscape). Each was tested in VideoExpress and has a demo clip linked in the [style catalogue](https://docs.wesdev.com.au/videoexpress/styles/).
- **New documentation site.** The style catalogue, install guides and how-to pages moved from the GitHub wiki to [docs.wesdev.com.au](https://docs.wesdev.com.au); the wizard's links point there.

## 1.4.1

### New

- **Lip-sync comes from the lines you type.** VideoExpress voices a speaking face and moves its lips from the line typed into the clip prompt or the Lipsync HD actor scripts, so on-camera speech needs no audio track. The wizard never suggests making, cutting or uploading an audio track to drive a face, even when other advice says to split a recording into parts and upload them. The only audio a lip-sync project uploads is a voice sample for Voice Changer.
- **Speech longer than one clip.** VideoExpress has no long single take: a clip is 10 seconds at most. When you ask for a longer presenter, ad or monologue shot, the wizard says so and explains how it's done: a run of short lip-synced clips made fresh from one start image of the speaker, each trimmed just after its line and cut together. For a whole run, the VideoExpress Scripting skill plans it.

## 1.4

### Headline

- **Every prompt is written in English.** Image prompts and clip prompts, with or without speech, are always in English; only spoken lines stay in your language. VideoExpress doesn't reliably understand prompts in other languages. 1.3.2 left image prompts and clips without speech in your language; that was not enough. The wizard still asks its questions and explains each prompt in your language.

### New

- **A check before going against Consistent Character.** If you want Consistent Character used for a clip, or a character who isn't in the start image to appear during it, the wizard stops, explains, links the [Consistent Character training video](https://youtu.be/CVeYOk7Rkf0) and asks "I am aware, just do it" or "Let's change the approach".
- **A warning on locked-off shots.** VideoExpress has a known fault, confirmed by VE support and being fixed: the camera can still move in a shot written as locked off. If you ask for a locked-off camera, the wizard warns you first, so a moving camera isn't mistaken for a prompt problem.
- **Prompts translated for reading.** If you don't work in English, the wizard asks once whether you want each prompt also shown in your language, so you can check what it does before using it, and remembers your answer. The English prompt comes first and is the one to paste; the translation follows under a warning not to use it in VideoExpress.
- **Your own character references are checked first.** If you bring reference images or sheets you made yourself, the wizard now checks each one against its reference sheet standard before using it (one character, plain grey background, a calm pose where the body allows, no small badges or logos, every design detail visible), tells you what a reference misses and what that will do in VideoExpress, and asks whether to use it as it is or regenerate it, in your own image tool, VideoExpress or Artistly. Sheets made during the project, regenerations included, are checked the same way before use. Where it fits, a sheet shows a plain object of known size beside the character as a size guide (it doesn't appear in your images); those guides set how big characters come out next to each other, so the wizard asks how big each character is and explains the guide before writing a sheet.
- **Lipsync HD, tested further.** Lines in another language work in the Lipsync HD dialog (French tested), with its Video Prompt in English. It has no way to put a pause between the two actors, and emotion tags such as [laugh] or [chuckle] do nothing there, so dialogue in the clip prompt stays the default.
- **A line, an action and a line can share a clip.** 1.3.2 split them across two clips; they now stay in one multishot clip, each in its own segment, as long as the speech and the action fit 10 seconds with room to spare. A full sentence counts three to four seconds and a laugh two or more; when it's close, the line and the action get one clip and the next line its own, because VideoExpress lets a laugh run long and squeezes or drops the answer.
- **Signs keep the lettering of the start image.** When a sign's wording matters, the wizard names it in the start-image prompt, drawn large and well inside the frame, and the clip keeps it: VideoExpress holds lettering the start image already shows and only garbles text it has to invent. The clip prompt never spells the words out. Screens whose content changes, and signs the start image shows blank, are still described as abstract shapes and light.
- **Advised prompt lengths.** VideoExpress's developers advise image prompts under about 2,000 characters and clip prompts under about 6,000. The wizard aims to stay under both; they are advice, not hard limits, and longer prompts have worked.
- **Garment states.** If you care how a garment is worn (zipped, buttoned, a hood up), the wizard suggests describing one finished state: "fully zipped to the top of the collar" holds where "zipped to mid-chest" comes back open.
- **A warning on small one-sided details.** A detail on one side only, such as hair tucked behind one ear, was ignored in about 28 images; if your character has one and it matters to you, the wizard warns you it may not appear.
- **A new outfit doesn't need its own sheet.** Testing showed a Consistent Character sheet carries the character, not the clothes: with a sheet in one outfit, the start-image prompt put her in a parka, or a strapless evening gown, just as well as a sheet in that outfit did. The wizard now makes a sheet per outfit only when a garment's small details must match from shot to shot, and writes every new outfit in full, down to the footwear.
