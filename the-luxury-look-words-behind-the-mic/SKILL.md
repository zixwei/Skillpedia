---
title: "The luxury look, words behind the mic"
category: "podcast-and-dialogue"
subcategory: "talking-heads"
original_pages: 15
promotional_pages_excluded: 2
embedded_images_extracted: 28
vector_figure_crops: 1
---

# The luxury look, words behind the mic

> Podcasts & talking-heads / talking heads

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### The luxury look, words behind the mic.  

How the before/after you just watched was built, step by step. With the prompts to run it with Claude.  


![Storyboard](assets/image-0001.webp)


*Storyboard*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 34 seconds. 10 scenes,  

#### same plan, your gold.  


![REFERENCE YOURS: YOUR LOOK](assets/image-0003.webp)


*REFERENCE YOURS: YOUR LOOK*


![Embedded image from page 2](assets/image-0004.webp)

01. **The speaker’s own raw take, cut to 7 sentences.**

02. **Every word sits behind the mic: one matte for the whole video.**

03. **Obsidian, ivory and champagne gold, a classic serif.**

**04.70 quiet sounds, the big ones only in his pauses.**

### Page 3

STEP 01 / 10  ·  THE SOURCE  

#### Map the edit, scene by scene.  

34 seconds, 10 scenes: seven times him with words round the mic, three designed pages. Turn the reference into a list first: every scene, every word, the frame it lands on.  

THE EDIT, SCENE BY SCENE  

0 s
34.4 s  

him + words (7) page (3)  


![HOOK](assets/image-0005.webp)


*HOOK*


![MEDALLION](assets/image-0006.webp)


*MEDALLION*


![ORBITS](assets/image-0007.webp)


*ORBITS*


![FOLDER](assets/image-0008.webp)


*FOLDER*


#### PROMPT — COPY INTO CLAUDE

```text

Here are frames from an edit, every 3 frames, with timestamps. Find every scene. For each give me: start, end, what's on screen, every word (size, position, the frame it lands) and how it moves. Return a table.


```

### Page 4

STEP 02 / 10  ·  THE SOURCE  

#### The raw, cut on the sound.  

01. **Start from the real raw**

The speaker shared the raw take publicly: 61 s, 1080×1920, 25 fps. Work from that file, never from someone’s finished edit.  

**02.7 sentences, real speed**  

Speech-to-text finds the sentences. Keep 7, all at 1.0×: speeding up 25 fps footage makes it stutter.  

03. **Where a sentence starts**

The first frame louder than −22 dB. His breaths reach −25, so they stay out.  

04. **Where it ends**

From the start of the last word, the first 0.12 s quieter than −40 dB. Word timings stretch the last word over the silence, so don’t trust them for the end.  


#### PROMPT — COPY INTO CLAUDE

```text

Transcribe this raw with word timings. Keep these sentences: [list]. Cut each on the sound, not the words: start at the first frame over -22 dB, end at the first 0.12 s under -40 dB after the last word begins. Real speed, no jump inside a sentence.


```

### Page 5

STEP 03 / 10  ·  THE SOURCE  

#### One matte, the whole video.  

The camera never moves: under 0.15 px across the take. So the mic needs one matte, not one per frame, and every word can slide behind it.  


![Embedded image from page 5](assets/image-0009.webp)


![MEDIAN PLATE ONE MATTE WORDS BEHIND](assets/image-0010.webp)


*MEDIAN PLATE ONE MATTE WORDS BEHIND*


![Embedded image from page 5](assets/image-0011.webp)

01. **A clean plate first**

The median of 120 frames: hands sway, the mic doesn’t.  

02. **Cut it out once**

A segmentation model on the plate, then a guided filter so the edge follows the real outline, the grille included.  

03. **Words, then the mic**

Draw the words over the shot, then lay the mic back on top through the matte.  


#### PROMPT — COPY INTO CLAUDE

```text

Check that my camera is locked. If it is, build one clean matte of the mic from the median of the frames and draw every word behind it. Show me 3 frames where a word crosses the mic.


```

### Page 6

STEP 04 / 10  ·  THE LOOK  

#### Their plan, your gold.  

WHAT STAYS, AND WHAT CHANGES  

STAYS 10 scenes, the words, the frame each lands, every cut and push  

COLOUR obsidian, ivory and champagne gold instead of their violet, red and blue  

TYPE Bodoni Moda for the big words, its italic for the one that matters, Inter Tight in small caps  

FOOTAGE a soft S curve, warm highlights, deeper blacks, a touch of sharpening  

PAGES an ivory medallion, obsidian orbits, a satin folder under a spotlight  


![RAW GRADED](assets/image-0012.webp)


*RAW GRADED*


![Embedded image from page 6](assets/image-0013.webp)


#### PROMPT — COPY INTO CLAUDE

```text

Keep every scene, size, position and timing of this edit. Change only the look: colours [hex], fonts [names], one grade for the footage. Render one test frame per scene next to the original.


```

### Page 7

STEP 05 / 10  ·  THE MOTION  

#### Words round the mic.  


![HOOK](assets/image-0005.webp)


*HOOK*


![ADMIRE](assets/image-0014.webp)


*ADMIRE*


![WHICH ONE](assets/image-0015.webp)


*WHICH ONE*


![VIRAL SHORT](assets/image-0016.webp)


*VIRAL SHORT*

01. **Word by word, a hair early**

Each word rises 22 px out of a soft blur, 0.06 s before he says it. Gold builds from the middle letter out, then light sweeps across.  

02. **Mind the mic head**

The head is narrow, the mount below it wide, so every line sits low, across the mount. Small lines step out to the sides of the head.  

03. **Cut in his pauses**

Punch in and out only where he breathes. A focus pull only between him and a page.  

**04.50 fps**  

Each 25 fps frame shows twice and the graphics move at 50: smooth type over real footage.

### Page 8

STEP 06 / 10  ·  THE PAGES  

#### Three pages, redrawn.  


![REFERENCE](assets/image-0017.webp)


*REFERENCE*


![REFERENCE](assets/image-0018.webp)


*REFERENCE*


![REFERENCE](assets/image-0019.webp)


*REFERENCE*


![YOURS](assets/image-0020.webp)


*YOURS*


![YOURS](assets/image-0021.webp)


*YOURS*


![YOURS](assets/image-0022.webp)


*YOURS*

01. **Same idea, new object**

Their red disc becomes a gold medallion, their red orbits champagne lines, their blue folder a dark one with a gold edge.  

02. **Same beat**

Each element lands on the same word as theirs.

### Page 9

STEP 07 / 10  ·  THE PAGES  

#### The head breaks the ring.  


![4K STILL THE MEDALLION](assets/image-0023.webp)


*4K STILL THE MEDALLION*


![Embedded image from page 9](assets/image-0024.webp)

01. **One 4K frame**

From the guest’s own video: eyes open, mouth closed. B&W; with a warm print tone.  

02. **Reveal, never fade**

The head over the ring comes in with a circle that grows with the disc. Faded, it reads as a grey ghost.  

03. **Kill the halo**

His wall was almost as dark as his hair, so the matte’s soft edge
carried the wall: a grey haze on ivory. A curve on the alpha, ((a −
0.25) / 0.6)^1.2, drops it and keeps the strands.

### Page 10

STEP 08 / 10  ·  THE SOUND  

#### Quiet sound, hits in his pauses.  

01. **His own voice**

The raw’s track, cut tight. Under it only a warm pad that changes chord with each scene.  

02. **He pauses 10 times**

The subs, comets and glints wait for those. On a word only the lows carry, the rest ducks 10 dB.  

**THE SOUND MAP: 70 SOUNDS IN 34 S**  


![Vector figure from page 10](assets/diagram-page-010-01.webp)

**LOWS**  

**MOVES**  

**NOTES**  

**TICKS**  

**VOICE**  

**HIS PAUSES**  


#### PROMPT — COPY INTO CLAUDE

```text

Find every pause in my voice longer than 80 ms. Put one sound on each visual move, the big ones only in pauses. Duck the effects under the words. Master at -14 LUFS.


```

### Page 11

STEP 09 / 10  ·  THE BEFORE / AFTER  

#### Draw the before.  

01. **One sketch per scene**

A pencil sketch of the scene’s frame, number, name, timecode, three notes in handwriting, red arrows for what moves.  

02. **Mouth closed, always**

Where he never closes his mouth, the scene’s graphics go over a closed-mouth frame from elsewhere in the take.  

03. **In sync at 50**

Drawn at 25 fps, every frame written twice, so it runs beside the 50 fps edit.  


![STORYBOARD](assets/image-0025.webp)


*STORYBOARD*


![FINAL EDIT](assets/image-0026.webp)


*FINAL EDIT*

### Page 12

STEP 10 / 10  ·  PICTURE + SOUND  


![The QA pass before](assets/image-0006.webp)


*The QA pass before*

#### you post.  


![ONE FRAME PER SCENE, CHECKED BY EYE](assets/image-0005.webp)


*ONE FRAME PER SCENE, CHECKED BY EYE*


![Embedded image from page 12](assets/image-0027.webp)


![Embedded image from page 12](assets/image-0028.webp)

Yours next to the reference: every word on the same beat.  

No word ever crosses the front of the mic, and its edge stays clean.  

No grey halo round the hair on the ivory page.  

Speech-to-text on the final mix reads every word.  

Exact frame count (1720 at 50 fps), audio in sync, −14 LUFS.  

Claude measures sound, but it can’t hear it. Watch it once on your phone, sound on, and send your notes.

### Page 13

**RUN IT ALL WITH CLAUDE**  

#### One prompt. Then rounds of fixes.  

WithClaude Codethe work happens on your computer: Python, OpenCV, ffmpeg. That’s how the reel in this guide was made. This prompt starts it. You still watch the frames and ask for fixes.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion editor. Attached: a reference edit and my raw
take.
1. Cut my raw to these sentences [list], real speed, on the
sound.
2. Map every scene of the reference: time, words, sizes, the
frame each word lands.
3. If my camera is locked, build one matte of the mic and put
the words behind it.
4. Rebuild every scene and page with my fonts [names] and
colours [hex].
5. Sound on the moves, the big hits in my pauses, -14 LUFS.
6. Draw a storyboard of the scenes for the before.
7. Show me a contact sheet before the final render.

[attach the reference + your raw]


```
