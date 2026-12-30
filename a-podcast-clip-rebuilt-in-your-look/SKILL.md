---
title: "A podcast clip, rebuilt in your look"
category: "video-editing"
subcategory: "raw-to-finished-edits"
original_pages: 14
promotional_pages_excluded: 2
embedded_images_extracted: 31
vector_figure_crops: 1
---

# A podcast clip, rebuilt in your look

> Video editing & reels / raw to finished edits

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A podcast clip, rebuilt in your look.  

How the before/after you just watched was built, step by step. With the prompts to run it with Claude.  


![Storyboard](assets/image-0001.webp)


*Storyboard*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 25 seconds. 10 shots,  

#### one gold line.  


![REFERENCE](assets/image-0003.webp)


*REFERENCE*


![YOURS: YOUR LOOK](assets/image-0004.webp)


*YOURS: YOUR LOOK*

01. **A clean take, pulled out of the before/after itself.**

02. **The same 10 shots, every word on the same frame.**

03. **Free stock photos and a Blender board instead of their pictures.**

04. **Your type and colours, a gold line behind him, 62 quiet sounds.**

### Page 3

STEP 01 / 09  ·  THE SOURCE  

#### Map the edit, shot by shot.  

A 16:9 podcast edit: 25 seconds, 10 shots. Half of it is pictures and words, half is him talking with big words behind him. Turn it into a list first: every cut, every word, the frame it lands on.  

THE EDIT, SHOT BY SHOT  

0 s 25 s  

his footage (6) stock + graphics (4)  


#### PROMPT — COPY INTO CLAUDE

```text

Here are frames from a 16:9 edit, every 3 frames, with timestamps. Find every cut. For each shot give me: start, end, what's on screen, every word (size, position, the frame it lands) and how it moves. Return a table.


![STOCK PHOTO + TYPE](assets/image-0005.webp)


*STOCK PHOTO + TYPE*


![THE BOARD](assets/image-0006.webp)


*THE BOARD*


![A WORD BEHIND](assets/image-0007.webp)


*A WORD BEHIND*


![WORDS + THE LINE](assets/image-0008.webp)


*WORDS + THE LINE*


```

### Page 4

STEP 02 / 09  ·  THE SOURCE  

#### Two cards, one clean take.  

01. **The raw is in the post**

Use an edit you may rework. Its before/after shows the raw under it, in sync.  

02. **One frame per real frame**

His camera shot 25 frames a second, the reel plays 60. Clean each real frame once.  

03. **Grade, then compare**

One colour curve from raw to card. Where they still differ, their words were drawn: fill those spots from the raw.  


![BEFORE CARD](assets/image-0009.webp)


*BEFORE CARD*


![Embedded image from page 4](assets/image-0010.webp)


![THEIR EDIT](assets/image-0012.webp)


*THEIR EDIT*


![FILLED FROM RAW](assets/image-0011.webp)


*FILLED FROM RAW*

**CLEAN TAKE**  


#### PROMPT — COPY INTO CLAUDE

```text

This before/after shows the raw and the edit in sync. Crop both cards, fit one colour curve from raw to edit, and fill every spot where they still differ from the raw.


```

### Page 5

STEP 03 / 09  ·  THE SOURCE  

#### Sharper, then cut out.  

**01.2× with an AI upscale**  

Their card is 996 px wide. Real-ESRGAN, 65 % of it blended with a plain enlargement, so skin stays skin.  

02. **Keep their camera**

Match each frame to the clean take (scale and offset) and you keep every zoom and push they made.  

03. **Cut him out, every frame**

A matte at full resolution. The big words go between the room and him.  


![Embedded image from page 5](assets/image-0013.webp)


![AI UPSCALE](assets/image-0014.webp)


*AI UPSCALE*


![CARD, ENLARGED](assets/image-0015.webp)


*CARD, ENLARGED*


![THE MATTE](assets/image-0016.webp)


*THE MATTE*

**HIS TAKE**

### Page 6

STEP 04 / 09  ·  THE LOOK  

#### Your pictures, not theirs.  

01. **Famous faces stay out**

Their photos of celebrities aren't yours to post. Free stock photos with the same pose do the same job.  

02. **Cut out with an AI mask**

The man with the cash, the man in the shades: each one cut out and placed like theirs.  

03. **The board is 3D**

A chalkboard in Blender, sun through a window. The words and icons draw on top.  


![STOCK, CUT OUT](assets/image-0017.webp)


*STOCK, CUT OUT*


![BLENDER RENDER](assets/image-0018.webp)


*BLENDER RENDER*


#### PROMPT — COPY INTO CLAUDE

```text

Write a Blender Python script: a green chalkboard in a wooden frame on a warm wall, low sun through a window casting bar shadows across it, 35 mm camera, Cycles. Render a 1920x1080 PNG.


```

### Page 7

STEP 05 / 09  ·  THE LOOK  

#### Their timing, your look.  

WHAT STAYS, AND WHAT CHANGES  

STAYS 10 shots, every size and position, the frame each word lands  

TYPE League Gothic for big words, Inter Tight for small ones, a serif for the last word  

COLOUR violet into blue, gold for every money word  

DEPTH big words behind him, small lines in front  

MOVES words rise in, banknotes fly over three cuts, B&W; with his head in a colour box  


![REFERENCE](assets/image-0019.webp)


*REFERENCE*


![YOURS](assets/image-0020.webp)


*YOURS*


![B&W + BOX](assets/image-0021.webp)


*B&W + BOX*


![ENGRAVING + TYPE](assets/image-0022.webp)


*ENGRAVING + TYPE*

### Page 8

STEP 06 / 09  ·  THE LINE  

#### The gold line, round by round.  

A line behind him on “$4000” and “OUTCOME”. The first one was a comet with a glowing tail. The note back: not clean. So three clean options went out on one image, and B won.  


![A: THIN LINE](assets/image-0023.webp)


*A: THIN LINE*


![B: RIBBON (CHOSEN)](assets/image-0024.webp)


*B: RIBBON (CHOSEN)*


![C: DOUBLE LINE](assets/image-0025.webp)


*C: DOUBLE LINE*


![B ON OUTCOME](assets/image-0026.webp)


*B ON OUTCOME*

01. **Flat, then held**

26 px of gold, a thin light edge, a soft shadow. It draws on in half a second and stays until the cut.  

02. **Behind him, under the words**

The matte keeps it off his body. It never crosses his face.

### Page 9

STEP 07 / 09  ·  THE SOUND  

#### A clean voice, quiet sound.  

01. **Split, then clean**

Demucs lifts the voice out of the reel. Their effects leave a rattle in it: found as ticks every 20 ms and removed.  

02. **Sound on the cuts and the line**

Low hits on the cuts, paper on the board, a soft sweep while the gold line draws. Nothing on the words.  

**THE SOUND MAP: 62 SOUNDS IN 25 S**  


![Vector figure from page 9](assets/diagram-page-009-01.webp)

**LOWS**  

**MOVES**  

**HITS**  

**PAPER**  

**VOICE**  


#### PROMPT — COPY INTO CLAUDE

```text

Split the voice from this audio and remove clicks and rattles in it. Put a sound on each cut and each graphic move, never on a word. Keep the effects under the voice and master at -14 LUFS.


```

### Page 10

STEP 08 / 09  ·  THE BEFORE / AFTER  

#### Draw the before.  

01. **One card per shot**

Number, name, timecode and a pencil sketch of the 16:9 frame.  

02. **Notes say the move**

Three short lines: what drops in, what slides, where the words sit.  

03. **Red for motion**

Arrows for pushes, slides and zooms, read in one glance.  

04. **In sync with the edit**

Each card draws itself at its shot's start, so the two play side by side.  


![SC 04: THE BOARD](assets/image-0027.webp)


*SC 04: THE BOARD*


![FINAL EDIT](assets/image-0028.webp)


*FINAL EDIT*

### Page 11

STEP 09 / 09  ·  PICTURE + SOUND  


![The QA pass before](assets/image-0030.webp)


*The QA pass before*

#### you post.  


![ONE FRAME PER SHOT, CHECKED BY EYE](assets/image-0029.webp)


*ONE FRAME PER SHOT, CHECKED BY EYE*


![Embedded image from page 11](assets/image-0031.webp)

Yours over the reference: every word lands on the same frame.  

No trace of their words in the take: not a glow, not an edge.  

The line never crosses his body or face.  

Speech-to-text on the final mix reads every word.  

Exact frame count (1499), audio in sync, −14 LUFS.  

Claude measures sound, but it can’t hear it. Watch it once on your phone, sound on, and send your notes.

### Page 12

**RUN IT ALL WITH CLAUDE**  

#### One prompt. Then rounds of fixes.  

WithClaude Codethe work happens on your computer: Python, OpenCV, Blender, ffmpeg. That’s how the reel in this guide was made. This prompt starts it. You still watch the frames and ask for fixes, like the gold line, more than once.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion editor. Attached: a before/after of an edit
I’m allowed to rework.
1. Pull a clean take out of the two cards and make it 2x
sharper.
2. Map every shot: time, words, sizes, the frame each word
lands.
3. Swap their pictures for free stock photos or 3D.
4. Rebuild it with my fonts [names] and colours [hex], big
words behind me.
5. Clean voice, sound on the cuts, -14 LUFS.
6. Show me a contact sheet before the final render.

[attach the before/after]


```
