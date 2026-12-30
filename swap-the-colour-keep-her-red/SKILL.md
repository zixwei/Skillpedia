---
title: "Swap the colour, keep her red"
category: "video-editing"
subcategory: "rebuild-and-restyle"
original_pages: 15
promotional_pages_excluded: 2
embedded_images_extracted: 24
vector_figure_crops: 1
---

# Swap the colour, keep her red

> Video editing & reels / rebuild and restyle

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### Swap the colour. Keep her red.  

How the before/after you just watched was built, step by step. With the prompts to run it with Claude.  


![Storyboard](assets/image-0001.webp)


*Storyboard*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 20 seconds. Same edit, your colour.  


![REFERENCE YOURS: YOUR COLOUR](assets/image-0003.webp)


*REFERENCE YOURS: YOUR COLOUR*


![Embedded image from page 2](assets/image-0004.webp)

01. **The edit frame for frame: every cut, word and move kept.**

02. **Their red is now violet. Her lips, nails and red thread are not.**

03. **Twice as sharp: the card’s own pixels, upscaled once.**

04. **Sound in their structure: the bed drops out, a click on each word, one hit.**

### Page 3

STEP 01 / 10  ·  THE SOURCE  

#### Map the edit, and its colour.  

20 seconds, 11 scenes. Before you touch a pixel, list them: what’s on screen, every word, every transition. Then mark where their colour actually lives: three red spans and one green flash.  

THE EDIT, SCENE BY SCENE  

0 s
20.6 s
their red
their green leak  


![QUESTION](assets/image-0005.webp)


*QUESTION*


![PRESENCE](assets/image-0006.webp)


*PRESENCE*


![%94](assets/image-0007.webp)


*%94*


![ORGANIC](assets/image-0008.webp)


*ORGANIC*


#### PROMPT — COPY INTO CLAUDE

```text

Here are frames of an edit, every 3 frames, with timestamps. List every scene: start, end, what's on screen, every word, every transition. Then list the frames where [colour] appears. Return a table.


```

### Page 4

STEP 02 / 10  ·  THE SOURCE  

#### Take the card at its sharpest.  

01. **An edit you may rework**

Yours or a client’s. Take the best format the file comes in: small type only survives in the sharpest one.  

02. **The card never moves**

Measure its edges once, on a white frame where they show plainly: 599 × 1069 px inside the 1080 × 1920 reel.  

03. **Stay inside the corners**

Crop inside the rounded corners: 581 × 1033. No rim, no shadow, no label.  

**04.30 fps inside 60**  

Every frame of the edit shows twice. Keep every second one: the edit at its own rate.  


#### PROMPT — COPY INTO CLAUDE

```text

This is a before/after. Find the edit card: is it static? Measure its exact edges on a white frame, crop inside the rounded corners, and check for doubled frames. Print the numbers.


```

### Page 5

STEP 03 / 10  ·  THE SOURCE  

#### Upscale once, keep it real.  

Real-ESRGAN at 4×, blended 70 / 30 with a plain upscale so skin stays skin, then down to 1080 × 1920. Type and edges get crisp, faces stay as soft as the source.  


![THE CARD’S PIXELS](assets/image-0009.webp)


*THE CARD’S PIXELS*


![UPSCALED](assets/image-0010.webp)


*UPSCALED*

01. **Once, before anything else**

Recolour and every check run on the sharp frames, never the soft ones.  

02. **Do it on the GPU you have**

On a PC without CUDA, DirectML runs it: about 15 minutes for 690 frames.

### Page 6

STEP 04 / 10  ·  THE COLOUR  

#### Cut her out first.  


![HER MATTE HER RED, UNTOUCHED](assets/image-0011.webp)


*HER MATTE HER RED, UNTOUCHED*


![Embedded image from page 6](assets/image-0012.webp)

01. **A matte on every frame**

A video matting model, run per shot, so a cut never smears into the next shot.  

02. **Protect the inside**

Shrink the matte a little and lock what’s inside: lips, nails, the red thread on her wrist never change.  

03. **Let the edge go**

Her outer 4 px may change. Red light wraps round her hair, and a locked edge keeps a red fringe.  


#### PROMPT — COPY INTO CLAUDE

```text

Make a matte of the person on every frame, per shot. Protect everything inside it, except a thin outer edge, from the colour change.


```

### Page 7

STEP 05 / 10  ·  THE COLOUR  

#### One colour, in Lab.  

RED → VIOLET  

HOW turn the hue from the centre of their red, keep the chroma, lightness × 0.86  

BAND wide: a narrow one leaves pink in every soft edge  

WHERE the three red spans; dark red over the plants only there  

LEAK their green light leak turns blue-violet too  


![REFERENCE YOURS](assets/image-0013.webp)


*REFERENCE YOURS*


![Embedded image from page 7](assets/image-0014.webp)


#### PROMPT — COPY INTO CLAUDE

```text

Swap [colour] to [hex] in Lab, only in the frames where it lives, outside the person's matte. Keep the chroma. Show me 4 frames next to the original, zoomed on the soft edges.


```

### Page 8

STEP 06 / 10  ·  THE MOTION  

#### Keep every move.  

Nothing is rebuilt, so nothing drifts. Every word lands on the frame it landed on, and every transition plays as it did.  

THEIR TRANSITIONS, UNTOUCHED  

3.5 S
white strobe into the close-up  

7.2 S
light leak, then the black %94 page  

11.4 S
glitter dissolve and a white wipe  

15.9 S
noise flash into black and white  


![CLOSE-UP](assets/image-0015.webp)


*CLOSE-UP*


![PUSH IN](assets/image-0016.webp)


*PUSH IN*


![CAPTIONS](assets/image-0017.webp)


*CAPTIONS*


![B&W](assets/image-0018.webp)


*B&W*

### Page 9

STEP 07 / 10  ·  THE SOUND  

#### Sound, in their structure.  

01. **Read their sound first**

Split off the voice. What’s left is the plan: a bed under everything that drops out twice, whooshes on the transitions, a click under each word, one hit.  

02. **Your sounds, their plan**

Nothing of theirs is copied: your own sounds, placed where theirs sat.  

THE SOUND MAP: 104 SOUNDS IN 20.6 S  


![Vector figure from page 9](assets/diagram-page-009-01.webp)

**LOWS**  

**MOVES**  

**NOTES**  

**TICKS**  

**VOICE**  

**BED OUT THE HIT**  


#### PROMPT — COPY INTO CLAUDE

```text

Separate the voice from this edit and map what's left: bed, drops, whooshes, clicks, hits, with times. Rebuild that plan with my own sounds, under the voice, -14 LUFS.


```

### Page 10

STEP 08 / 10  ·  PICTURE + SOUND  

#### End on the last word.  

##### Their edit ran on for 3 seconds of logo after the last word. We cut it: the video stops on the hit.  


![LAST WORD](assets/image-0019.webp)


*LAST WORD*


![STORYBOARD](assets/image-0020.webp)


*STORYBOARD*

01. **The hit is the end**

“harder” lands at 19.8 s with the big hit. Half a second of black lets it ring out.  

02. **No outro**

The bed stays out after the hit. Coming back for half a second sounds like a mistake.

### Page 11

STEP 09 / 10  ·  THE BEFORE / AFTER  

#### Draw the before.  

01. **One sketch per scene**

A pencil sketch of the scene’s frame, its name, three notes in handwriting, red arrows for what moves. 11 scenes, in sync.  

02. **Mouth closed, always**

The frame of each scene is picked by script: lips together, eyes open.  

03. **On your colour**

The before/after sits on your brand gradient, a shade deeper so the violet in the edit still pops.  


![STORYBOARD](assets/image-0021.webp)


*STORYBOARD*


![FINAL EDIT](assets/image-0022.webp)


*FINAL EDIT*

### Page 12

STEP 10 / 10  ·  PICTURE + SOUND  


![The QA pass before](assets/image-0023.webp)


*The QA pass before*

#### you post.  


![ONE FRAME PER SCENE, CHECKED BY EYE](assets/image-0005.webp)


*ONE FRAME PER SCENE, CHECKED BY EYE*


![Embedded image from page 12](assets/image-0008.webp)


![Embedded image from page 12](assets/image-0024.webp)

Their colour gone everywhere. Hers kept: lips, nails, thread.  

No coloured fringe round her hair, checked at 400%.  

Every transition frame checked one by one: flashes, glitter, noise.  

Speech-to-text on the final mix reads every word.  

Exact frame count (618 at 30 fps), audio in sync, −14 LUFS.  

Claude measures sound, but it can’t hear it. Watch it once on your phone, sound on, and send your notes.

### Page 13

**RUN IT ALL WITH CLAUDE**  

#### One prompt. Then rounds of fixes.  

WithClaude Codethe work happens on your computer: Python, OpenCV, ffmpeg, Real-ESRGAN and Demucs. That’s how the reel in this guide was made. This prompt starts it. You still watch the frames and ask for fixes.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my video editor. Attached: a before/after of an edit I
may rework.
1. Measure the edit card, crop inside its corners, keep the
edit's own frame rate.
2. Real-ESRGAN 4x blended 70/30 with Lanczos, down to 1080 x
1920.3. Matte the person on every frame; protect her, except a thin
edge.
4. Swap [colour] to [hex] in Lab, only where it lives.
5. Map their sound plan and rebuild it with my own sounds, -14
LUFS.
6. End on the last word. Draw a storyboard for the before.
7. Show me a contact sheet before the final render.

[attach the video]


```
