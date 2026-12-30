---
title: "Rebuild an edit, voice and all"
category: "video-editing"
subcategory: "rebuild-and-restyle"
original_pages: 14
promotional_pages_excluded: 2
embedded_images_extracted: 20
vector_figure_crops: 1
---

# Rebuild an edit, voice and all

> Video editing & reels / rebuild and restyle

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A great edit, rebuilt — voice and all.  

The exact workflow behind the before/after you just watched — and the prompts to run it with Claude.  


![Storyboard](assets/image-0001.webp)


*Storyboard*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 21 seconds. 9 scenes,  

#### same rhythm, your look.  


![REFERENCE YOURS — YOUR LOOK](assets/image-0003.webp)


*REFERENCE YOURS — YOUR LOOK*


![Embedded image from page 2](assets/image-0004.webp)

01. **The same 9 scenes — every word on the same frame.**

02. **A clean take under every graphic, sharper than theirs.**

03. **Your colour and type, real photos, 3D emoji.**

04. **A clean voice and 25 quiet sound effects.**

### Page 3

**STEP 01 / 09**  

#### Check the frame rate first.  

The reel is 30 fps, but the footage inside it repeats every fifth frame — it was shot at 24. Build at 30 and every move stutters on thecopies. Drop them and build at 24.  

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

**STEP 02 / 09**  

#### Map the edit, scene by scene.  

Turn the reel into alist: every cut, every word on screen, every graphic and every move — with the frame it starts on. You build from this list, and check against it at the end.  

THE EDIT, SCENE BY SCENE  

0 s 21 s  

him (4) photos (2) 3D on white (3) light leak (2)  


#### PROMPT — COPY INTO CLAUDE

```text

Here are frames from a reel, every 3 frames, with timestamps. Find every cut. For each scene give me: start, end, what's on screen, every text (words, size, position, the frame each word appears), every graphic and how it moves. Return a table.


![FOUR KINDS OF SCENE](assets/image-0005.webp)


*FOUR KINDS OF SCENE*


![PORTRAITS](assets/image-0006.webp)


*PORTRAITS*


![3D ON WHITE](assets/image-0007.webp)


*3D ON WHITE*


![CARDS](assets/image-0008.webp)


*CARDS*

**WORDS**


```

### Page 5

**STEP 03 / 09**  

#### A clean take, from the raw.  

01. **The raw is in the reel**

Next to the edit sits the raw take: small, grey, cut off by the edit card — but in sync, frame for frame.  

02. **Line it up once**

One scale and offset for the whole clip, a smooth curve through the opening zoom.  

03. **The difference is the graphics**

Grade the raw to the edit. Where they still differ, something was drawn on top — that’s your mask.  

04. **Fill, then sharpen**

Upscale the raw with AI and fill under the mask. Where the raw is cut off, take the clean pixel from a nearby frame.  


![RAW CARD](assets/image-0009.webp)


*RAW CARD*


![THE EDIT](assets/image-0010.webp)


*THE EDIT*


![THE MASK](assets/image-0011.webp)


*THE MASK*


![CLEAN TAKE](assets/image-0012.webp)


*CLEAN TAKE*

### Page 6

**STEP 04 / 09**  

#### Keep the timing, change the look.  

WHAT STAYS — AND WHAT CHANGES  

STAYS 9 scenes, every size and position, every move, the frame each word lands  

COLOUR gold → violet into blue, with a soft glow  

TYPE Archivo: a light wide line, a heavy wide keyword  

PHOTOS real stock portraits and before/after photos, not cartoons  

3D open-licence 3D emoji instead of black silhouettes  


![REFERENCE](assets/image-0013.webp)


*REFERENCE*


![YOURS](assets/image-0014.webp)


*YOURS*

### Page 7

**STEP 05 / 09**  

#### Rebuild every graphic, sharp.  

01. **Words on the voice**

Word timings from the voice; each word fades in just ahead of it, like the reference.  

02. **Three 3D scenes on white**

Papers stack up, a trophy in its ring, five icons around a coach — each pops in with a small overshoot.  

03. **Real photos**

Coach portraits and before/after photos from free stock, not cartoons.  

04. **Your own light leak**

Violet, blue and pink light sweeps through, with one arc — it carries the cut.  


![THE TROPHY](assets/image-0015.webp)


*THE TROPHY*


![FIVE ICONS](assets/image-0016.webp)


*FIVE ICONS*

### Page 8

**STEP 06 / 09**  

#### Clean the voice first.  

Split the audio and the old music is gone — and so is everything it was hiding. Here: arattle(a tick every 20 ms, 36 bursts), old pops and a rising tone. With no music on top, it plays like a strange sound effect.  

THE VOICE ABOVE 1 KHZ — ONE SECOND  


![ticks, one every 20 ms](assets/image-0017.webp)


*ticks, one every 20 ms*


![SPLIT — THE MUSIC IS OUT, THE TICKS ARE NOT](assets/image-0018.webp)


*SPLIT — THE MUSIC IS OUT, THE TICKS ARE NOT*

CLEANED — THE TICKS ARE OUT, THE WORDS STAY  


#### PROMPT — COPY INTO CLAUDE

```text

Here is a voice split from a video. Make spectrograms above 1 kHz, one second each, and mark anything that isn't speech: rows of thin vertical lines, short bursts, sliding tones. Then write a Python script that removes only those, and check that the speech below 1.5 kHz stays the same.


```

### Page 9

**STEP 07 / 09**  

#### Sound, in the background.  

01. **Only where the picture changes**

Into and out of the 3D scenes, the cards, the light leaks, the punch-ins. Nothing on keywords, no pops.  

02. **Felt, not heard**

Whooshes about 15 dB under the voice, details 20–27. No music. One master at −14 LUFS.  

THE SOUND MAP — 25 EFFECTS IN 21 SECONDS  


![Vector figure from page 9](assets/diagram-page-009-01.webp)

**WHOOSH**  

**PUNCH-IN**  

**BASS**  

**PAPER**  

**CHIME**  

**VOICE**  


#### PROMPT — COPY INTO CLAUDE

```text

Here is my edit's cut list with timestamps. Suggest one sound for each big visual change only — nothing on words, no pops — with a level for each, relative to the voice: whooshes about −15 dB, details −20 to −27. Return a table: time, event, sound, level.


```

### Page 10

**STEP 08 / 09**  

#### Storyboard the before.  

01. **One card per scene**

Number, name, timecode and a pencil sketch of the frame.  

02. **Notes say the move**

Three short lines: what pops, what slides up, where it cuts.  

03. **Red for motion**

Arrows for zooms, slides and pops — read in one glance.  

04. **Draws on, in sync**

Each card draws itself at its scene’s start, so it plays next to the edit.  


![SC 03 — STANDING OUT](assets/image-0019.webp)


*SC 03 — STANDING OUT*


![SC 08 — YOUR NICHE](assets/image-0020.webp)


*SC 08 — YOUR NICHE*

### Page 11

**STEP 09 / 09**  

#### The QA pass before  

#### you post.  

Yours over the reference: every word lands on the same frame.  

No trace of the old graphics under yours — not a glow, not an edge.  

24 fps all the way — no repeated frames, no stutter.  

The voice alone, on headphones: no ticks, no old pops or tones.  

Effects in the background, none on a word. −14 LUFS.  

Then watch it once on your phone, sound on — the way your audience will.

### Page 12

**RUN IT ALL WITH CLAUDE**  

#### One prompt. The whole rebuild plan.  

Give Claude frames of the edit and the raw take, and it maps every scene, word, graphic and sound cue. WithClaude Codeit can also do the work on your computer — check the frame rate, clean the take and the voice, rebuild the graphics, place the sound and render (Python + ffmpeg). That’s how the reel in this guide was made.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion editor. Attached: frames of an
edit I like and the raw take behind it.
1. Check the frame rate: 24 fps inside 30?
2. List every scene: time, framing, text, motion.
3. Every word: size, position, the frame it lands.
4. How to rebuild the take clean from the raw.
5. My version: colour, fonts, photos, 3D.
6. What to check in the split voice: ticks, pops.
7. A quiet sound cue for each big move, with levels.
Return a table I can build from.

[attach frames of the edit + the raw take]


```
