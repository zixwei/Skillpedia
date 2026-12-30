---
title: "Voice-over vlog to finished reel"
category: "video-editing"
subcategory: "short-form-reels"
original_pages: 12
promotional_pages_excluded: 2
embedded_images_extracted: 15
vector_figure_crops: 0
---

# Voice-over vlog to finished reel

> Video editing & reels / short form reels

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### From raw vlog to a reel people finish.  

The exact workflow behind the before/after you just watched — the teleport hook included — and the prompts to run it with Claude.  


![Raw footage](assets/image-0001.webp)


*Raw footage*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 41 seconds of vlog. 22 seconds  

#### that hook.  


![BEFORE — RAW AFTER — THE EDIT](assets/image-0003.webp)


*BEFORE — RAW AFTER — THE EDIT*


![Embedded image from page 2](assets/image-0004.webp)

01. **A “teleport” hook in the very first second.**

02. **Burned-in captions and the giant clock removed.**

03. **Captions that type in next to her, one styled key word.**

04. **Cut where the story peaks: 22 s, not 41.**

### Page 3

**STEP 01 / 07**  

#### Steal thestyle, not the video.  

Pick one reel whose look you want andmeasure itbefore you touch your footage: fonts, how text enters, which graphics it uses, how fast it cuts, and how loud the music and effects sit under the voice. Write that down as a spec — then every decision is copying, not guessing.  

THIS REEL’S SPEC (FROM THE REFERENCE)  

CAPTIONS light sans line + 1 key word: bold serif, olive box or salmon gradient  

ENTRY small words fade up; the key word types in letter by letter  

GRAPHICS scattered words → sentence, video cards, dark tiles, halftone dots  

SOUND music −11 dB under the voice, a click on every text, bass on big beats  


#### PROMPT — COPY INTO CLAUDE

```text

Here are screenshots and the transcript of a reel I want to match. Write a style spec I can follow: caption fonts, sizes and colours, how text enters, every graphic type, cuts per second, and the sound (music level vs voice, which events get an SFX).


```

### Page 4

**STEP 02 / 07**  

#### Clean the source before  

#### you edit.  

Text burned into b-roll sits on hair, plants and striped shirts — a blur or a simple inpaint leaves smudges you see on a phone. Usevideo inpaintingthat borrows the real pixels from nearby frames, run it shot by shot, and leave anything that’s still animating in alone.  

TERMINAL — VIDEO INPAINTING  

git clone https://github.com/sczhou/ProPainter python inference_propainter.py --video shot_01.mp4 --mask masks_01/  


#### PROMPT — COPY INTO CLAUDE

```text

My b-roll has white captions burned in at [position]. Write a script that builds a per-frame mask of the text and its shadow, splits the video at every cut and runs ProPainter shot by shot. Then list the frames I should check by eye: hair, plants, stripes.


```

### Page 5

**STEP 03 / 07**  

#### Captions that type themselves.  

Put the caption next to the subject, not always bottom-centre. A small light line sets upone key phrasein a bold style — rotate between 2–3 styles so it never feels like a template. Small words fade up; the key phrase types in letter by letter, timed to the voice.  


![Embedded image from page 5](assets/image-0005.webp)


![Embedded image from page 5](assets/image-0006.webp)


![Embedded image from page 5](assets/image-0007.webp)


#### PROMPT — COPY INTO CLAUDE

```text

Split my transcript into caption pairs: a short light line + one key phrase. Give each key phrase a style from [bold serif, highlight box, gradient] - never the same twice in a row - and say where it sits so it never covers a face.


```

### Page 6

**STEP 04 / 07**  

#### The teleport hook.  

In the first second the person flashes as a solid white silhouette — three times, every other frame — while the shot comes into focus; then a white haze washes over the room behind them. It sayslook herebefore a word is spoken. Used on the opening shot and again right after “wake up”.  


![frame 1 out of focus](assets/image-0008.webp)


*frame 1 out of focus*


![frame 3 white flash](assets/image-0009.webp)


*frame 3 white flash*


![frame 4 back to real](assets/image-0010.webp)


*frame 4 back to real*


![frame 9 haze behind her](assets/image-0011.webp)


*frame 9 haze behind her*


#### PROMPT — COPY INTO CLAUDE

```text

Write a Python script for my 9:16 clip: mask the person with SAM 2 (I'll give click points), blur frames 0-2 in, fill the mask pure white on frames 3, 5 and 7, then haze the background white on frames 13-18 with the person sharp. Add a short electric zap on each flash.


```

### Page 7

**STEP 05 / 07**  

#### Break it up with graphic cards.  

Every ~8 seconds, leave the footage for a clean off-white card that shows the line. Four formats did all the work here:  


![words land, then snap into a sentence](assets/image-0012.webp)


*words land, then snap into a sentence*


![tiles appear one by one](assets/image-0013.webp)


*tiles appear one by one*


![the clip inside a phone](assets/image-0014.webp)


*the clip inside a phone*


![halftone dots around one line](assets/image-0015.webp)


*halftone dots around one line*


#### PROMPT — COPY INTO CLAUDE

```text

Read my script and pick 4-5 moments for a graphic card. For each: the exact words on screen, the format (scattered words, tiles, phone mock-up, halftone, video card) and how it animates in. Keep every card on the same off-white background.


```

### Page 8

**STEP 06 / 07**  

#### Sound like the reference.  

01. **Measure, don’t guess**

In the reference the music sits ~11 dB under the voice. Match it.  

02. **A click on every text**

About −17 dB under the voice. Too quiet and the edit feels off.  

03. **Bass on the big beats**

A low hit on the key moments and the ending.  

04. **Keep a good mix**

Your own video with balanced music? Keep it — splitting adds artifacts.  

05. **Export right**

1080×1920, 30 fps, about −14 LUFS.

### Page 9

**STEP 07 / 07**  

#### The QA pass before  

#### you post.  

No smudge where text was removed — check hair, plants, stripes at 100%.  

Teleport silhouette with no holes at hair, hands or earrings.  

Captions never cover a face or the bottom 20%.  

Key styles never repeat back to back.  

Every text pop and flash has a sound.  

The cut lands in a pause — no half word at the end.  

Then watch it once on your phone, sound on — the way your audience will.

### Page 10

**RUN IT ALL WITH CLAUDE**  

#### One prompt. The whole edit plan.  

Give Claude your transcript and the reference, and it plans the hook, captions, cards and sound. WithClaude Codeit can also run it on your computer — timing (Whisper), text removal (ProPainter), masks (SAM 2), render (ffmpeg + Python). That’s how the reel in this guide was made.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my short-form video editor. Below: the transcript of my
voice-over vlog with timestamps, and the style spec of a
reference reel.
1. Find the 20-25 s worth keeping; end in a pause.
2. A teleport flash on the first shot (+1 more moment).
3. Caption pairs: light line + one key phrase, styles
rotating.
4. A graphic card every ~8 s: words, format, animation.
5. SFX: a click on every text, bass on the big beats.
Return an edit list: time, shot, caption, key style, card,
SFX.

[paste transcript + spec]


```
