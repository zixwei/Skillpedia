---
title: "The four-reel compilation, made with Claude"
category: "video-editing"
subcategory: "short-form-reels"
original_pages: 11
promotional_pages_excluded: 2
embedded_images_extracted: 12
vector_figure_crops: 0
---

# The four-reel compilation, made with Claude

> Video editing & reels / short form reels

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### The four-reel compilation, made with Claude.  


![THE COMPILATION, 9:16](assets/image-0001.jpeg)


*THE COMPILATION, 9:16*

Four of your own reels playing at once, one card in the middle, one beat under it. 7.6 seconds, built in Python. With the prompts.

### Page 2

00 — THE RESULT  

#### Four reels. One card, one beat.  


![PODCAST ON A NEON STAGE](assets/image-0002.jpeg)


*PODCAST ON A NEON STAGE*


![COOKING POSTER REEL](assets/image-0003.jpeg)


*COOKING POSTER REEL*


![TRAVEL APPS ON LAPTOP](assets/image-0004.jpeg)


*TRAVEL APPS ON LAPTOP*


![SLEEP COACH IN AN ARMCHAIR](assets/image-0005.jpeg)


*SLEEP COACH IN AN ARMCHAIR*

01. **Four finished reels, each re-rendered from its own project without its title and CTA.**

02. **A 2×2 grid of rounded tiles on a light panel, soft shadows, every reel playing at its own speed.**

03. **One black card across the middle: “All 4 edited by Claude / Comment “CLAUDE” / for the full guide”, on every frame.**

04. **Our own trap beat at 140 BPM, the drop on the first cut of the cooking reel.**

### Page 3

STEP 01 / 06  ·  PICK  

#### Four reels that look different.  

The grid sells range, so no two tiles share a look: a dark stage, warm posters, a bright laptop, a calm room. Each one already has its own guide.  

One reel stayed out.Its last 2.5 seconds are a big “COMMENT CLAUDE” of its own. In a grid that line would show twice, so a reel without a text ending took its place.  

01. **Contrast between tiles**

Dark next to light, people next to objects: the eye jumps between all four.  

02. **Something moves early**

Each reel has motion in its first second, so no tile looks frozen at the start.  

03. **Only finished work**

Every tile is a reel that was already posted, in its final version.  


#### PROMPT — THE FOUR REELS

```text

Pick four of my finished reels for a 2×2 grid. They must look different from each other, move in the first second, and none may end on a big text call of its own. Tell me why each one is in.


```

### Page 4

STEP 02 / 06  ·  RE-RENDER  

#### Clean tiles, no text of their own.  

Cropping the posted videos would keep their titles and “Comment” lines. Instead each project is rendered again with only its text layer switched off. Every other pixel matches the posted reel.  


![AS POSTED: TITLE + CTA](assets/image-0006.jpeg)


*AS POSTED: TITLE + CTA*


![RE-RENDERED FOR THE GRID](assets/image-0007.jpeg)


*RE-RENDERED FOR THE GRID*

01. **Read-only**

The projects are imported, never edited: the text layer is swapped for an empty one  

at run time.  

02. **Checked against the original**

Outside the text rows the clean frames equal the posted ones.  


#### PROMPT — CLEAN TILES

```text

Render the first 7.6 s of each reel again from its own project, with the title and the Comment line turned off. Do not edit the projects. Compare the clean frames with the posted reel outside the text.


```

### Page 5

STEP 03 / 06  ·  LAYOUT  

#### A grid with one card.  

THE FRAME, TO SCALE (1080 × 1920)  

**frame**  

1080 × 1920, 60 fps, 7.6 s  

**panel**  

light grey, rounded, a faint shadow  

**tiles**  

432 × 768 each, 28 px apart, soft shadow under  

**card**  

near-black pill across the middle seam  

**text**  

Montserrat 550 / 700 / 550, white + orange  

**spark**  

the Claude star after “Claude”  


![THE CARD, AT FULL SIZE](assets/image-0008.jpeg)


*THE CARD, AT FULL SIZE*

01. **Drawn, not pasted**

Panel, shadows, card and text are drawn in code at full resolution, so edges stay  

sharp.  

02. **One orange**

“Claude” and “CLAUDE” share one orange; the rest of the text is off-white.  


#### PROMPT — THE LAYOUT

```text

Build a 1080×1920 frame: a light rounded panel, four rounded 432×768 tiles with soft shadows, and a near-black card over the middle seam that says “All 4 edited by Claude / Comment “CLAUDE” / for the full guide”, with the Claude spark.


```

### Page 6

STEP 04 / 06  ·  TIME  

#### Every reel at its own speed.  

The tiles were made at 23.976, 60 and 24 fps. Each output frame asks every tile for the frame it shows at that moment, so nothing plays too fast or too slow.  

FOUR FRAME RATES, ONE 60 FPS CLOCK  

a podcast on a neon stage  

23.976 fps  

a cooking poster reel  

60 fps  

travel apps on a laptop  

60 fps  

a sleep coach in an armchair  

24 fps  

0 1 2 3 4 5 6 7 s  

source frames, first second the 7.6 s each tile plays  


![0.5 S](assets/image-0009.jpeg)


*0.5 S*


![2.0 S](assets/image-0010.jpeg)


*2.0 S*


![4.5 S](assets/image-0011.jpeg)


*4.5 S*


![7.0 S](assets/image-0012.jpeg)


*7.0 S*


#### PROMPT — THE CLOCK

```text

For every 60 fps output frame, take from each tile the source frame it shows at that time, at its own frame rate. Never stretch or speed up a reel.


```

### Page 7

STEP 05 / 06  ·  MUSIC  

#### One beat under four reels.  

Four voices at once would be noise, so the tiles stay silent. Under them runs one new trap beat written in code: 808, kick, clap, hats and a bell melody.  

140 BPM, THE DROP ON THE FIRST POSTER CUT  

**filtered bells tail**  

drop 1.43 s = first cut  

0 1 2 3 4 5 6 7 s  

01. **The drop on a cut**

The first bar is filtered bells; the full beat drops on the cooking reel’s first poster cut,  

so the grid and the music hit together.  

02. **Mixed for a phone**

The 808 sits under the melody, not over it: −14 LUFS, peak −1.1 dB.  


#### PROMPT — THE BEAT

```text

Write a short trap beat at 140 BPM in A minor: a filtered bell intro, then 808, kick, clap and hats dropping exactly on the first cut I give you. End on a short tail at 7.06 s. Mix to −14 LUFS.


```

### Page 8

STEP 06 / 06  ·  QA  

#### Watch it, then the checks.  

The first version’s review: the bottom-right reel came up grey for its last quarter second, and one tile still showed its own big call to comment. Both were fixed before the second version.  

THE CHECKS, WITH NUMBERS  

frames 456 / 456  

7.6 s at 60 fps, exact count in the mp4  

Comment “CLAUDE” 456 / 456  

the card matched on every frame  

text inside the tiles 0  

every tile re-rendered without its own title and CTA  

grey or empty tile frames 0  

every source frame checked before the grid  

background vs the plan
1.4 / 255  

mean difference outside tiles and card  

loudness −14.1 LUFS  

peak −1.1 dB, our own music  

##### 456 frames, 7.6 s at 60 fps, Comment “CLAUDE” on every frame.  

##### No text inside any tile, only on the card.  

##### No grey or empty frames in any tile.  

##### Every reel at its own speed, nothing stretched.

### Page 9

**RUN IT ALL WITH CLAUDE**  

#### Your reels, Claude’s grid, your notes.  

Claude Coderuns Python and ffmpeg on your own computer. That is how this compilation was built, from your own projects. You still watch it and say what to fix.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my editor and motion designer.
1. Pick four reels that look different.
2. Re-render each without its own text.
3. A 2×2 grid with one card in the middle.
4. Every reel at its own speed, 60 fps out.
5. One beat, the drop on a cut.
6. Watch it and QA every number.

[attach your reels + your card text]


```
