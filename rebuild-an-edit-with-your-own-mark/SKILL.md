---
title: "Rebuild an edit with your own mark"
category: "video-editing"
subcategory: "rebuild-and-restyle"
original_pages: 13
promotional_pages_excluded: 2
embedded_images_extracted: 17
vector_figure_crops: 1
---

# Rebuild an edit with your own mark

> Video editing & reels / rebuild and restyle

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A great edit, rebuilt — with your mark.  

The exact workflow behind the before/after you just watched — and the prompts to run it with Claude.  


![Storyboard](assets/image-0001.webp)


*Storyboard*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 15 seconds. 10 scenes,  

#### same rhythm, your look.  


![REFERENCE YOURS — WITH YOUR MARK](assets/image-0003.webp)


*REFERENCE YOURS — WITH YOUR MARK*


![Embedded image from page 2](assets/image-0004.webp)

01. **The same 10 scenes — every letter on the same frame.**

02. **A clean take under every graphic, a little sharper.**

03. **Your colour, type and shapes. Your photos and B-roll.**

**04.56 sound effects, one for every move.**

### Page 3

**STEP 01 / 08**  

#### Check the frame rate first.  

The file says 30 fps, but every fifth frame is acopyof the one before — the footage was shot at 24. Build at 30 and every move stutters on the copies. Drop them and build at 24.  

WHAT’S INSIDE THE FILE  

30. **FPS FILE** 1

**1 2 3 4 5**  

**5 6 7 8**  

copy  

copy  

**1.2**  

**3.4**  

**5.6**  

**7.8**  

24 FPS  


#### PROMPT — COPY INTO CLAUDE

```text

Here is a video. Compare every frame with the one before and list the frames that are exact repeats. If every fifth frame repeats, it's 24 fps footage in a 30 fps file: give me the ffmpeg command to drop the copies and keep 24 fps, with the sound in sync.


```

### Page 4

**STEP 02 / 08**  

#### Map the edit, scene by scene.  

Turn the reel into alist: every cut, every word on screen, every graphic and every move — with the frame it starts on. You build from this list, and check against it at the end.  

THE EDIT, SCENE BY SCENE  

0 s 15 s  

him (5) photos (1) page (3) B-roll (1)  


#### PROMPT — COPY INTO CLAUDE

```text

Here are frames from a reel, every 3 frames, with timestamps. Find every cut. For each scene give me: start, end, what's on screen, every text (words, size, position, the frame each letter appears), every graphic and how it moves. Return a table.


![FOUR KINDS OF SCENE](assets/image-0005.webp)


*FOUR KINDS OF SCENE*


![LISTING](assets/image-0006.webp)


*LISTING*


![PAGE](assets/image-0007.webp)


*PAGE*


![B-ROLL](assets/image-0008.webp)


*B-ROLL*

**PHOTOS**


```

### Page 5

**STEP 03 / 08**  

#### A clean take, from the raw.  

01. **Line up the raw**

The before is the same take, uncut. Match it to the edit once — one scale, one offset for the whole clip.  

02. **The difference is the graphics**

Wherever the edit differs from the raw, something was drawn on top. That’s your mask.  

03. **Fill from the raw**

Under each graphic, the raw’s own pixels, colour-matched. Where photos sat behind him, cut him out first.  

04. **Sharpen gently**

An AI upscale, blended with a plain resize, so skin stays skin.  


![THE EDIT](assets/image-0009.webp)


*THE EDIT*


![THE MASK](assets/image-0010.webp)


*THE MASK*


![CLEAN TAKE](assets/image-0011.webp)


*CLEAN TAKE*

### Page 6

**STEP 04 / 08**  

#### Keep the timing, change the look.  

WHAT STAYS — AND WHAT CHANGES  

STAYS layout, sizes, every move, and the frame each letter lands  

COLOUR neon yellow → periwinkle into indigo  

TYPE Bricolage Grotesque + Instrument Sans  

SHAPES a diagonal split, glass labels, gradient hexagons  


![REFERENCE](assets/image-0012.webp)


*REFERENCE*


![YOURS](assets/image-0013.webp)


*YOURS*

### Page 7

**STEP 05 / 08**  

#### Rebuild every graphic, sharp.  

01. **Type it letter by letter**

The word grows from its centre, the newest letter pops in — on the reference’s exact frames.  

02. **Fix what’s off**

A price in dollars, written the way dollar prices are written: $485,000.  

03. **Your own assets**

Your stock photos and B-roll, open-licence 3D emoji — not theirs.  

04. **Depth on the B-roll**

Cut the people out, so the halos sit behind their heads.  


![THE LISTING](assets/image-0014.webp)


*THE LISTING*


![HALOS BEHIND THEM](assets/image-0015.webp)


*HALOS BEHIND THEM*

### Page 8

**STEP 06 / 08**  

#### A sound for every move.  

01. **Keep only the voice**

Split the audio: the voice stays, the old music and effects go.  

02. **One sound per event**

A whoosh on each cut, a hit when a photo slams in, a pop for every icon, a soft key for every typed letter.  

03. **Heard, not loud**

Main hits ~10 dB under the voice, details 15–20. One master at −14 LUFS.  

THE SOUND MAP — 56 EFFECTS + 47 KEY CLICKS  


![Vector figure from page 8](assets/diagram-page-008-01.webp)

**WHOOSH**  

**POP**  

**HIT**  

**SHINE**  

**KEYS**  

**VOICE**

### Page 9

**STEP 07 / 08**  

#### Storyboard the before.  

01. **One card per scene**

Number, name, timecode and a pencil sketch of the frame.  

02. **Notes say the move**

Three short lines: what slides in, what pops, where it cuts.  

03. **Red for motion**

Arrows for slides, zooms and pops — read in one glance.  

04. **Draws on, in sync**

Each card draws itself at its scene’s start, so it plays next to the edit.  


![SC 03 — LISTING](assets/image-0016.webp)


*SC 03 — LISTING*


![SC 07 — INSPECTOR](assets/image-0017.webp)


*SC 07 — INSPECTOR*

### Page 10

**STEP 08 / 08**  

#### The QA pass before  

#### you post.  

Yours over the reference: every letter lands on the same frame.  

No trace of the old graphics under yours.  

24 fps all the way — no repeated frames, no stutter.  

Every move has a sound, and none covers the voice.  

Voice in sync with the lips, −14 LUFS.  

Then watch it once on your phone, sound on — the way your audience will.

### Page 11

**RUN IT ALL WITH CLAUDE**  

#### One prompt. The whole rebuild plan.  

Give Claude frames of the edit and the raw take, and it maps every scene, word, graphic and sound cue. WithClaude Codeit can also do the work on your computer — check the frame rate, clean the take, rebuild the graphics, place the sound and render (Python + ffmpeg). That’s how the reel in this guide was made.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion editor. Attached: frames of an
edit I like and the raw take behind it.
1. Check the frame rate: 24 fps inside 30?
2. List every scene: time, framing, text, motion.
3. Every word: size, position, the frame it lands.
4. Where the graphics cover the take, and how
to rebuild it clean from the raw.
5. My version: colour, fonts, shapes, assets.
6. A sound cue for every visual event, with levels.
Return a table I can build from.

[attach frames of the edit + the raw take]


```
