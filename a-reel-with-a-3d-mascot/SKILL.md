---
title: "A reel with a 3D mascot"
category: "video-editing"
subcategory: "short-form-reels"
original_pages: 14
promotional_pages_excluded: 2
embedded_images_extracted: 15
vector_figure_crops: 2
---

# A reel with a 3D mascot

> Video editing & reels / short form reels

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### I didn’t edit this reel. Claude did.  

The three steps from the reel, with prompts you can copy, and how this 35-second reel with a 3D mascot was made in one chat.  


![Embedded image from page 1](assets/image-0001.webp)


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 35 seconds. 60 fps. One chat.  


![WHAT CLAUDE DID THREE STEPS, IN THE REEL](assets/image-0003.webp)


*WHAT CLAUDE DID THREE STEPS, IN THE REEL*


![Embedded image from page 2](assets/image-0004.webp)

01. **A script and an AI voice: one whole sentence per scene.**

02. **A 3D mascot, posed in Blender for all 2,115 frames.**

03. **Every card, list and terminal drawn in code.**

**04.64 sound effects and 20 key strokes, bright ones only in the pauses.**  

Steps 01–04: the method from the reel, for your own clip. Steps 05–09: how this reel was made.

### Page 3

STEP 01 / 09  ·  YOUR EDIT  

#### Your raw clip, an edit you love.  

Claude needs two files: your footage, and one finished reel whose style you want.  


![Embedded image from page 3](assets/image-0005.webp)

**Your raw, full quality**  

The original file, not a screen recording. A sharp source gives a sharp edit.  

**One edit you love**  

A reel whose pace, captions and sound you want yours to have.  

**Say what you want**  

How long, and which part: “25 seconds, the strongest moment.”  


#### PROMPT — COPY INTO CLAUDE

```text

Here is my raw clip, raw.mp4, and an edit I love, reference.mp4. Edit my clip in that style: same pace, captions, zooms and sound feel, with my own fonts and colours. 25 seconds, the strongest part. Don't reuse any frames or sounds from the reference.


```

### Page 4

STEP 02 / 09  ·  YOUR EDIT  

#### It studies the edit, frame by frame.  

Before it edits anything, Claude measures the reel you love and writes the numbers down.  


![Embedded image from page 4](assets/image-0006.webp)

**Fonts**  

Which typeface, how big, where on the screen.  

**Timing**  

When every cut, word and zoom lands, to the frame.  

**Every move**  

Each zoom and slide as a curve, and how loud the effects sit under the voice.  


#### PROMPT — COPY INTO CLAUDE

```text

Before you edit, study reference.mp4 frame by frame. Write down every cut time, the caption font, size and position, each zoom as a curve, the colours and the sound levels. Show me the numbers first.


```

### Page 5

STEP 03 / 09  ·  YOUR EDIT  

#### It writes your edit. Your PC renders it.  

No editing app. The edit is a script, and the video is made on your own computer.  


![Embedded image from page 5](assets/image-0007.webp)

**Code, not clicks**  

A Python script draws every frame from the numbers it measured.  

**Rendered at home**  

ffmpeg encodes the video on your computer. Nothing is uploaded.  

**Any second on its own**  

Ask for second 12.4 and you get that frame, so checks are quick.  


#### PROMPT — COPY INTO CLAUDE

```text

Now write the edit in Python: draw every frame from the numbers you measured, then encode it with ffmpeg at 1080x1920. Before the full render, show me six frames as a contact sheet.


```

### Page 6

STEP 04 / 09  ·  YOUR EDIT  

#### Don’t like it? Just tell it.  

Plain words work. These are real notes on this reel, and what changed.  


![Embedded image from page 6](assets/image-0008.webp)

**“The list is bad.”**  

Chopped phrases became whole sentences. One highlight now glides down the list.  

**“It says ‘timeline’ in an ugly way.”**  

The word became “Premiere”. Polishing the audio hadn’t fixed it.  

**“Too many pops.”**  

Effects moved off the words and down in level.  


#### PROMPT — COPY INTO CLAUDE

```text

Make the captions bigger. Keep everything else exactly as it is, re-render only the part that changed, and show me the frame before and after.


```

### Page 7

STEP 05 / 09  ·  THIS REEL  

#### One sentence per scene.  

The script is 9 lines. Each line is one take of an AI voice (edge-tts), with the start and end of every word saved. Scenes, motion and sound all read those times.  

9. **TAKES, 8 CAMERA GLIDES, 35.2 S**


![Vector figure from page 7](assets/diagram-page-007-01.webp)

**LINES**  

**VOICE**  

01. **Whole sentences**

Phrases recorded one by one sounded chopped. Commas make the pauses.  

02. **Swap a word that sounds wrong**

Speech-to-text read “timeline” correctly every time, and it still sounded bad. Numbers can’t judge that; your ears can.  


#### PROMPT — COPY INTO CLAUDE

```text

Here is my script, one line per scene. Generate each line as one take with edge-tts and save the start and end of every word. Leave a short gap between lines for the scene changes.


```

### Page 8

STEP 06 / 09  ·  THIS REEL  

#### A mascot, in 3D.  


![FLAT DRAWING](assets/image-0009.webp)


*FLAT DRAWING*


![BUILT IN BLENDER](assets/image-0010.webp)


*BUILT IN BLENDER*

01. **Flat looked childish**

Next to real footage the drawing felt like a sticker. In 3D it stands in the scene.  

02. **Poses are numbers**

A Python file gives the pose for every moment: walk, point, hold a prop, change face.  

03. **Rendered on its own**

2,115 frames with a transparent background, placed into the film after.  


#### PROMPT — COPY INTO CLAUDE

```text

Build my mascot in Blender as a soft vinyl toy: [describe it]. Pose it from a Python file, one pose per moment of the script, and render every frame as a transparent PNG at 60 fps.


```

### Page 9

STEP 07 / 09  ·  THIS REEL  

#### One wall. One glide.  


![ONE CAMERA GLIDE BETWEEN SCENES: 0.62 S](assets/image-0011.webp)


*ONE CAMERA GLIDE BETWEEN SCENES: 0.62 S*

01. **Move the camera, don’t cut**

Every scene sits on the same wall. Between scenes, the camera glides.  

02. **Arrive softly**

Things fade in with a small slide. No bounce, no pop.  

03. **The mascot walks**

It walks to its next spot during the glide, and its face crossfades.  


#### PROMPT — COPY INTO CLAUDE

```text

Put every scene on one wall. Between scenes, one camera glide of 0.62 s with smootherstep easing. New items fade in with a small slide and no overshoot. The mascot walks to its next spot during the glide.


```

### Page 10

STEP 08 / 09  ·  THIS REEL  

#### Sound in the pauses.  

01. **Air on every glide**

A soft whoosh as the camera moves, a low weight as the scene settles.  

02. **Bright sounds only in pauses**

Under a word, only the lows. Warm notes land after a sentence ends.  

03. **Keys when text types**

Quiet typing under the terminal, Enter on the beat.  

THE SOUND MAP: 64 EFFECTS + 20 KEY STROKES  


![Vector figure from page 10](assets/diagram-page-010-02.webp)

**AIR**  

**LOWS**  

**NOTES**  

**KEYS**  

**VOICE**  


#### PROMPT — COPY INTO CLAUDE

```text

Score the film from the word times: soft air on each camera glide, a low pulse under key words, warm notes only in the pauses, quiet typing where text types. Keep the speech band 22 dB down under every word. Master at -14 LUFS.


```

### Page 11

STEP 09 / 09  ·  PICTURE + SOUND  


![The QA pass before](assets/image-0013.webp)


*The QA pass before*

#### you post.  


![ONE FRAME PER SCENE, CHECKED BY EYE](assets/image-0012.webp)


*ONE FRAME PER SCENE, CHECKED BY EYE*


![Embedded image from page 11](assets/image-0014.webp)


![Embedded image from page 11](assets/image-0015.webp)

Speech-to-text on the final mix reads the script word for word.  

Inside every word, the voice is the loudest thing.  

No card shows a half-typed caption or a swear.  

Exact frame count (2,115), audio in sync, −14 LUFS.  

Claude can measure sound, but it can’t hear it. Watch it once on your phone, sound on, and send your notes. Every fix in step 04 came from that.

### Page 12

**RUN IT ALL WITH CLAUDE**  

#### One prompt. A first draft.  

WithClaude Codethe work happens on your computer. This reel took one chat, with rounds of notes along the way. Plan for rounds.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my video editor.
Raw clip: [file]. An edit I love: [file].
1. Study the edit frame by frame: cuts, captions, zooms,
colours, sound levels. Show me the numbers.
2. Pick the strongest [25] seconds of my clip.
3. Write the edit in Python, in my fonts and colours. Reuse no
frames or sounds from the reference.
4. Sound on the moves, never on a word. Master at -14 LUFS.
5. Show me a contact sheet, then render with ffmpeg.
I'll send notes after I watch it.

**WHAT IT TAKES**

TOOLS Claude Code, Python, ffmpeg. Blender for a 3D mascot.

THE MASCOT 2,115 frames, about 17 minutes in Blender

THE FILM every frame drawn in Python, encoded with ffmpeg


```
