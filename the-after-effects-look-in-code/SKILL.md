---
title: "The After Effects look, in code"
category: "motion-design"
subcategory: "animation-and-3d"
original_pages: 15
promotional_pages_excluded: 2
embedded_images_extracted: 22
vector_figure_crops: 1
---

# The After Effects look, in code

> Motion design & graphics / animation and 3d

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### The After Effects look, in code.  

How the before/after you just watched was built: a talking head with motion graphics scene after scene, drawn in Python. No After Effects. With the prompts to run it with Claude.  


![Storyboard](assets/image-0001.webp)


*Storyboard*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 40 seconds. 16 scenes, one kit.  


![BEFORE: THE STORYBOARD AFTER: THE EDIT](assets/image-0003.webp)


*BEFORE: THE STORYBOARD AFTER: THE EDIT*


![Embedded image from page 2](assets/image-0004.webp)

01. **The original talk, found by one sentence, sharpened from 1080p.**

02. **Every move and font measured off the edit we studied.**

03. **Every graphic drawn in code, from a kit you can reuse.**

**04.146 sounds, the bright ones only in his short pauses.**

### Page 3

STEP 01 / 10  ·  THE SOURCE  

#### Find the original.  

Work on footage you’re allowed to rework. A copy off a phone screen is soft; the original isn’t. The reel showed the speaker’s handle, so Claude searched his channel’s transcripts for one sentence of the reel.  


![THE 1080P ORIGINAL, AND THE 9:16 WINDOW THE REEL SHOWS](assets/image-0005.webp)


*THE 1080P ORIGINAL, AND THE 9:16 WINDOW THE REEL SHOWS*

01. **Don’t let the download re-encode**

Cutting while downloading re-encoded this clip at about 1 Mbps. Copy the stream as it is, then cut with ffmpeg.  


#### PROMPT — COPY INTO CLAUDE

```text

Transcribe this reel. Find the full talk it comes from: search the speaker’s channel for one of its sentences. Download the best quality without re-encoding, and match every reel frame to its source frame.


```

### Page 4

STEP 02 / 10  ·  THE SOURCE  

#### Sharpen it, keep it a photo.  

The reel crops a small window out of 1080p and enlarges it, so his face needs more pixels than the source has.  


![1080P, ENLARGED](assets/image-0006.webp)


*1080P, ENLARGED*


![UPSCALED + GRADED](assets/image-0007.webp)


*UPSCALED + GRADED*

01. **Half AI, half original**

Real-ESRGAN, blended 50/50 with a plain Lanczos enlargement. At 72 % AI the skin turned to wax.  

02. **A little grain on top**

Fine grain in the render keeps skin from reading as painted.  

03. **One curve, not three**

Match the colour with one tone curve and a gain per channel. A curve per channel tinted his white trousers pink.

### Page 5

STEP 03 / 10  ·  THE MOTION  

#### Measure every move.  

Claude matched the edit to the source frame by frame and wrote down the camera: position and scale for all 1,214 frames.  

CAMERA SCALE PER FRAME  ·  GAPS: FULL-PAGE GRAPHICS  

**SETTLE SETTLE**  

1.64  

1.00  

**SHRINK PAGE**  

01. **Shots settle**

A new shot starts up to 17 % closer and eases out over about 1.3 s.  

02. **The shrink**

He shrinks to a card a little over half the size, then grows back.  

03. **A mirror hides a cut**

Where a sentence was cut short, the next shot is flipped. The eye reads a new angle.  


#### PROMPT — COPY INTO CLAUDE

```text

Match every frame of the edit to the source. Write the camera per frame: flip, scale, x, y. Fit each move to a smooth curve and plot it before you use it.


```

### Page 6

STEP 04 / 10  ·  THE LOOK  

#### Read the type.  


![Embedded image from page 6](assets/image-0008.webp)

THREE STYLES, ONE COLOUR  

TITLES Helvetica Neue Bold, letters packed tight (tracking −0.075)  

CAPTIONS Helvetica Neue Light, word by word as he says them  

BIG WORDS Instrument Serif Italic, squeezed to 68–82 % width  

ACCENT one colour on blocks and key words: ours is tangerine  


#### PROMPT — COPY INTO CLAUDE

```text

Identify every font in this edit: name, weight, size, letter spacing, and any horizontal squeeze. Render a test frame next to the original so I can compare.


```

### Page 7

STEP 05 / 10  ·  THE LOOK  

#### Build a kit, once.  

Every graphic in the reel comes from one Python file of parts. The next video can reuse them with new words.  


![Embedded image from page 7](assets/image-0009.webp)


![Embedded image from page 7](assets/image-0010.webp)


![Embedded image from page 7](assets/image-0011.webp)


![Embedded image from page 7](assets/image-0012.webp)

**IN THE KIT**  

TYPE text as letter shapes, revealed in any order  

SHAPES blocks that wipe open, lines and dots that draw on  

DATA counters, an analytics screen, a chart, a dot calendar  

TEXTURE a plus grid, soft paper with window light  


#### PROMPT — COPY INTO CLAUDE

```text

Write a motion kit in Python with skia: text as glyph paths with a reveal, wipe blocks, counters, lines that draw on, a chart and a calendar. All sizes in final pixels, 1080x1920. Then build each scene from it.


```

### Page 8

STEP 06 / 10  ·  THE MOTION  

#### Animate like After Effects.  


![Embedded image from page 8](assets/image-0013.webp)

**Letters in random order**  

Each letter fades in on its own, out of blur, in a shuffled order.  

**Blocks open from the left**  

The colour block wipes open from its left edge as the words arrive.  

01. **Every move on a curve**

Fast out, soft landing. Scrolls follow a smooth curve through keyframes, never straight lines.  

02. **Blur the whip**

A whip pan is 17 sub-frames averaged plus a blur along the move, or small text leaves stripes.  


#### PROMPT — COPY INTO CLAUDE

```text

Reveal each title letter by letter in random order, each letter fading in from a 7 px blur. Ease every move out, no linear keyframes. For the whip, average 17 sub-frames and blur along the motion.


```

### Page 9

STEP 07 / 10  ·  THE LOOK  

#### Him in front, the world behind.  


![HIS FRAME](assets/image-0014.webp)


*HIS FRAME*


![THE MASK](assets/image-0015.webp)


*THE MASK*


![THE EDIT](assets/image-0016.webp)


*THE EDIT*

01. **Cut out only where it shows**

A matte (RVM) per frame, only for the scenes where something goes behind him. From the chest down the frame stays his.  

02. **Real stock, not their clips**

11 Pexels clips, cropped to the size each scene needs and played at normal speed. The embers are drawn in code.  

03. **Colour on one person**

A B&W; shot where only she keeps her colour: her own mask, frame by frame.

### Page 10

STEP 08 / 10  ·  THE SOUND  

#### Sound in his short pauses.  

01. **He barely stops talking**

So bright sounds go into the gaps between his words, found by measuring the voice every 5 ms. Under a word, only the lows.  

THE SOUND MAP: 146 SOUNDS IN 40.5 S  


![Vector figure from page 10](assets/diagram-page-010-01.webp)

**LOWS**  

**MOVES**  

**NOTES**  

**TICKS**  

**VOICE**  

**UNDER THE VOICE**  

CUTS a soft whoosh and a low thud, on the move  

NOTES warm plucks when a word lands, in a pause  

DUCKING effects 10 dB down in the speech range while he talks  


#### PROMPT — COPY INTO CLAUDE

```text

Find every pause in my voice longer than 50 ms. Put bright effects only there, lows on the words. Duck the effects 10 dB in the speech range while I talk. Master at -14 LUFS.


```

### Page 11

STEP 09 / 10  ·  THE BEFORE / AFTER  

#### Draw the before.  

01. **One page per scene**

A pencil sketch of the scene’s frame, handwritten notes, red arrows for the moves. 16 scenes, in sync with the edit.  

02. **Pick the frame by script**

Mouth closed, every graphic in. A face tracker measures the lips.  

03. **Make it alive**

Strokes draw on at each scene start and boil every 4 frames.  

04. **Two cards, one page**

Storyboard behind, edit in front, the edit’s sound.  


![STORYBOARD](assets/image-0017.webp)


*STORYBOARD*


![FINAL EDIT](assets/image-0018.webp)


*FINAL EDIT*

### Page 12

STEP 10 / 10  ·  PICTURE + SOUND  


![The QA pass before](assets/image-0020.webp)


*The QA pass before*

#### you post.  


![ONE FRAME PER SCENE, CHECKED BY EYE](assets/image-0019.webp)


*ONE FRAME PER SCENE, CHECKED BY EYE*


![Embedded image from page 12](assets/image-0021.webp)


![Embedded image from page 12](assets/image-0022.webp)

Every move plays smooth: no steps, no direction changes.  

No half-revealed title on a cut.  

Speech-to-text on the final mix reads every word.  

Inside every word, his voice is the loudest thing.  

Exact frame count (1,214), audio in sync, −14 LUFS.  

Claude measures sound, but it can’t hear it. Watch it once on your phone, sound on, and send your notes.

### Page 13

**RUN IT ALL WITH CLAUDE**  

#### One prompt. Then rounds of fixes.  

WithClaude Codethe work happens on your computer: Python, skia, OpenCV, ffmpeg. That’s how the reel in this guide was made. This prompt starts it. You still watch the frames and ask for fixes, more than once.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion editor. Attached: an edit I love and my raw.
1. Measure the edit frame by frame: camera, fonts, every
reveal, colours, sound levels. Show me the numbers.
2. Upscale my raw gently (half AI, half original) and match
the colour.
3. Write a motion kit in Python and build every scene from it,
in my colour: [hex].
4. Cut me out where graphics go behind me. Real stock only.
5. Sound in my pauses, lows on the words, -14 LUFS.
6. Show me a contact sheet before the final render.

[attach edit + raw]


```
