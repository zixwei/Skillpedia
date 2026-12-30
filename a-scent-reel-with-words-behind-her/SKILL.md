---
title: "A scent reel with words behind her"
category: "video-editing"
subcategory: "short-form-reels"
original_pages: 15
promotional_pages_excluded: 2
embedded_images_extracted: 55
vector_figure_crops: 1
---

# A scent reel with words behind her

> Video editing & reels / short form reels

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### One raw clip, words behind her, a scent launch.  

A woman on a stone pedestal in a sage gallery gets serif words that sit behind her head, glass cards, two whips and an end card for a perfume called sauge. She was never filmed. Every step is below, with the prompts.  


![BEFORE: THE RAW CLIP](assets/image-0001.jpeg)


*BEFORE: THE RAW CLIP*


![AFTER: CLAUDE’S EDIT](assets/image-0002.jpeg)


*AFTER: CLAUDE’S EDIT*

### Page 2

00 — THE RESULT  

#### 8.5 seconds. Words behind her, two whips.  


![1.2 S · UNVEILED](assets/image-0003.jpeg)


*1.2 S · UNVEILED*


![3.2 S · THE QUESTION CARD](assets/image-0004.jpeg)


*3.2 S · THE QUESTION CARD*


![7.5 S · THE END CARD](assets/image-0005.jpeg)


*7.5 S · THE END CARD*

Two Flow images of one woman in a chocolate satin dress, animated with Veo and, after Veo deleted the second clip, with Omni 1.1 Flash.  

**01**  

Claude cut her out at 60 fps and drew every word in the scene, behind her head, so the words zoom with the shot and her head covers the middle of them.  

**02**  

03. A pill, a glass card, a question card with a sliding pointer, two whips and an end card: 510 frames, drawn in Python with skia.

04. **It plays in a Claude window on a monitor in an olive Blender room: a trap score and 53 sounds, -14 LUFS.**

### Page 3

STEP 01 / 10  ·  GOOGLE FLOW  

#### One woman, two clips.  

Two images from the same prompt, one full figure and one closer. Veo animated the first. The second came back as “Video has been deleted”, and Omni 1.1 Flash animated it on the first try.  


![IMAGE A](assets/image-0006.jpeg)


*IMAGE A*


![VEO CLIP A](assets/image-0007.jpeg)


*VEO CLIP A*


![OMNI CLIP B](assets/image-0008.jpeg)


*OMNI CLIP B*


![VEO, CLIP B](assets/image-0009.jpeg)


*VEO, CLIP B*


#### PROMPT — THE IMAGE (NANO BANANA, 0 CREDITS)

```text

Photorealistic vertical 9:16 frame from a calm fashion film in a minimalist gallery: sage-green limewash walls, a tall arched window with a sheer linen curtain, a travertine floor. A slim woman in her mid-twenties, long sleek dark-brown hair with a centre part, small gold drop earrings, a fitted chocolate-brown satin midi slip dress, closed-toe pointed brown pumps. She sits sideways on a round travertine pedestal table, legs crossed, one hand flat on the table, the other on her knee. Full figure, plenty of wall above her head. Low contrast like ungraded footage. Mouth closed.


```


#### PROMPT — THE CLIP (VEO 10 CREDITS, OMNI 7)

```text

Make a video from the image as the first frame. Locked-off camera, no zoom. She poses calmly: breathes, tilts her head, a soft smile grows, a glance to the window and back. Her hands stay where they are, fingers still, no gestures, no counting. Legs and pumps still. Mouth closed.

01. **Write the hands into the prompt**

Hands that count or point read as a voiceover the reel does not have. Both clips were

checked frame by frame for still hands and closed shoes.


```

### Page 4

STEP 02 / 10  ·  THE CORE TRICK  

#### Words behind her head.  

Both clips go from 24 to 60 fps with motion interpolation, then RVM cuts her out frame by frame. Each word layer is drawn with the same camera matrix as the shot and only shows where she is not.  


![THE FRAME](assets/image-0010.jpeg)


*THE FRAME*


![HER MATTE (RVM)](assets/image-0011.jpeg)


*HER MATTE (RVM)*


![THE WORD LAYER](assets/image-0012.jpeg)


*THE WORD LAYER*


![THE RESULT](assets/image-0013.jpeg)


*THE RESULT*

01. **Scene space, not screen space**

The word is drawn through the shot’s zoom and pan, so when the camera pulls back from 152% to 120% the word shrinks with the room. A word fixed to the screen slides across her and looks pasted on.  

02. **Place it by the head**

The baseline sits just under her chin line, so her head covers the middle letters and both ends stay readable.  


#### PROMPT — BEHIND HER

```text

Cut me out of the clip at 60 fps (RVM). Draw the big word behind me: the same zoom and pan as the shot, composited as words over the frame, times one minus my matte. Put the baseline just under my chin so my head covers the middle letters.


```

### Page 5

STEP 03 / 10  ·  OPENING  

#### “unveiled” decodes behind her.  

The reel opens on a punch-in out of blur, and the beat lands on the first frame. Every slot of the word shows a random serif letter, then the letters lock left to right, 42 ms apart.  


![0.12 S](assets/image-0014.jpeg)


*0.12 S*


![›](assets/image-0015.jpeg)


*›*


![›](assets/image-0016.jpeg)


*›*


![›](assets/image-0017.jpeg)


*›*


![›](assets/image-0018.jpeg)


*›*

0.20 S  

0.28 S  

0.38 S  

0.56 S  

01. **A ring, not a flash**

A thin pearl ring grows from behind the word in 0.55 s with short rays on its rim, at 20% opacity at most. It says “something opened” without bleaching her face.  

02. **Small words, a bracket**

“the new scent” fades up above the right half of the word at 0.36 s, and a sage corner bracket draws itself on at 0.50 s. One small accent, no boxes.  


#### PROMPT — THE DECODE

```text

Open with a punch-in from 120% to 152% out of blur. Decode the word behind me: every letter slot flickers through random serif letters, then they lock left to right 42 ms apart. A faint pearl ring grows from behind the word. Small text above its right half, then a thin corner bracket that draws on.


```

### Page 6

STEP 04 / 10  ·  PRODUCT BEAT  

#### A pill and a stacked glass card.  

At 1.50 s a sage pill “Our signature” drops in over her head on a pearl halo. A quarter second later a frosted card “Other scents” slides up behind it, like a second option under the first.  


![1.50 S](assets/image-0019.jpeg)


*1.50 S*


![›](assets/image-0020.jpeg)


*›*


![›](assets/image-0021.jpeg)


*›*


![›](assets/image-0022.jpeg)


*›*


![›](assets/image-0023.jpeg)


*›*

1.58 S  

1.68 S  

1.82 S  

2.05 S  

01. **Drop, then settle**

The pill falls 70 px with an ease-out-quint and overshoots its size by 10% with a back ease, so it lands instead of appearing. A soft shadow sits 8 px under it.  

02. **Stacked, not side by side**

The frosted card rises 58 px behind the pill and grows from 92%, while the pill nudges 8 px down to make room. Glass at 42% opacity, a 1 px white rim.  


#### PROMPT — THE PILL

```text

Drop a sage gradient pill with a heart and “Our signature” above my head: 70 px fall, ease-out-quint, a small back overshoot, a pearl halo behind it. 0.25 s later a frosted glass card “Other scents” slides up behind it and the pill nudges down.


```

### Page 7

STEP 05 / 10  ·  TRANSITION 1  

#### A whip to the question.  

The shot slides out to the left and a cream card slides in from the right in 0.375 s, both blurred sideways by their speed. The card asks “what do people remember”, and a pointer walks down the answers on the beat.  


![Embedded image from page 7](assets/image-0024.jpeg)


![›](assets/image-0025.jpeg)


*›*


![›](assets/image-0026.jpeg)


*›*


![›](assets/image-0027.jpeg)


*›*


![›](assets/image-0028.jpeg)


*›*


![›](assets/image-0030.jpeg)


*›*


![›](assets/image-0031.jpeg)


*›*


![›](assets/image-0032.jpeg)


*›*


![›](assets/image-0033.jpeg)


*›*


![2.50 S](assets/image-0029.jpeg)


*2.50 S*

2.60 S  

2.69 S  

2.78 S  

2.88 S  

2.95 S  

3.17 S  

3.42 S  

3.66 S  

3.78 S  

01. **Blur by speed**

The blur follows a sine over the move, 120 px at the middle and none at either end, so  

the first and the last frame are sharp. The list words grow from 40 to 68 px as the  

pointer reaches them, and the pointer slides between rows, it never jumps.

### Page 8

STEP 06 / 10  ·  TRANSITION 2  

#### Up, into the second shot.  

The card scrolls up and away and shot B rises from below, with a vertical blur that peaks at 150 px. The 808 drop lands as the new shot settles, at 4.25 s.  


![3.80 S](assets/image-0034.jpeg)


*3.80 S*


![›](assets/image-0035.jpeg)


*›*


![›](assets/image-0036.jpeg)


*›*


![›](assets/image-0037.jpeg)


*›*


![›](assets/image-0038.jpeg)


*›*

3.94 S  

4.03 S  

4.12 S  

4.26 S  

01. **Warm bokeh, not bubbles**

Nine soft warm discs drift up and to the right over the new shot and fade out by
4.85 s. The first try had sharp rings and looked like soap bubbles, so they became
filled discs with a faint pearl edge.  

02. **Four seconds is enough**

Shot B is on screen for 2.95 s, so Omni’s 4-second clip plays straight through, no loop and no slow-down.  


#### PROMPT — THE VERTICAL WHIP

```text

Move from the card to my second clip with a vertical whip: the card scrolls up, the clip rises from below, a vertical motion blur as long as the speed. A few warm out-of-focus discs drift over the new shot for the first second. Land it on the drop.


```

### Page 9

STEP 07 / 10  ·  HEAD LINE  

#### “lingers” rises out of its line.  

“the kind of scent that” types in word by word on the beat. Then “lingers” rises behind her head letter by letter, every letter coming up out of an invisible floor.  


![5.25 S](assets/image-0039.jpeg)


*5.25 S*


![›](assets/image-0040.jpeg)


*›*


![›](assets/image-0041.jpeg)


*›*


![›](assets/image-0042.jpeg)


*›*


![›](assets/image-0043.jpeg)


*›*

5.36 S  

5.47 S  

5.60 S  

5.85 S  

01. **Clip at the baseline**

Each letter starts one full letter height below the baseline and rises in 0.34 s, 55 ms after the one before. Everything under the baseline is clipped away, so the letters look like they come out of the line.  

02. **Soften, then leave**

From 6.30 s the words blur and fade together with the shot. Nothing pops out on the cut.  


#### PROMPT — THE RISE

```text

Type a thin line above my head word by word on the beat (each word fades up 8 px and un-blurs). Then raise the big serif word behind my head letter by letter: each letter rises from one letter height under its baseline, 55 ms apart, clipped at the baseline.


```

### Page 10

STEP 08 / 10  ·  TRANSITION 3  

#### The end card, and the one note.  

Her shot blurs out while the cream end card blurs in, in 0.25 s. The card zooms out from 130% for most of a second, and a tilted sage tag “EAU DE PARFUM” lands on the wordmark with a back ease.  


![6.45 S](assets/image-0044.jpeg)


*6.45 S*


![›](assets/image-0045.jpeg)


*›*


![›](assets/image-0046.jpeg)


*›*


![›](assets/image-0047.jpeg)


*›*


![›](assets/image-0048.jpeg)


*›*

6.56 S  

6.64 S  

6.72 S  

6.90 S  

THE SAME THREE MOMENTS IN V1 AND V2: 6.58 / 6.62 / 6.66 S  


![V1: THE WORDMARK ON HER FACE](assets/image-0049.jpeg)


*V1: THE WORDMARK ON HER FACE*


![Embedded image from page 10](assets/image-0050.jpeg)


![Embedded image from page 10](assets/image-0051.jpeg)


![V2: ONLY ON CREAM](assets/image-0052.jpeg)


*V2: ONLY ON CREAM*


![Embedded image from page 10](assets/image-0053.jpeg)


![Embedded image from page 10](assets/image-0054.jpeg)

01. **Why v1 looked wrong**

The wordmark faded in with the whole card, so for a few frames “sauge” sat across her face. v2 starts the wordmark 0.12 s later and finishes it 0.10 s after the dissolve, when only cream is left under it.

### Page 11

STEP 09 / 10  ·  ROOM  

#### A Claude window on a monitor.  

The reel plays in the preview pane of a Claude window, next to the prompt that made it. The window sits on a monitor in a Blender room with olive walls, a walnut desk and a linen lamp, built for this reel.  


![1.2 S](assets/image-0003.jpeg)


*1.2 S*


![3.2 S](assets/image-0004.jpeg)


*3.2 S*


![5.9 S](assets/image-0055.jpeg)


*5.9 S*

01. **No stretch**

The window is drawn 1900 px wide, the same width as the room’s screen canvas, and mapped to the panel’s four corners in perspective. The camera sits at the height of the player.  

02. **A screen that looks filmed**

Blender renders the room lit by the screen, so the desk and wall pick up its colour every frame. The panel gets an angle falloff and a faint veil, and “Comment CLAUDE” stays above it from the first frame.

### Page 12

STEP 10 / 10  ·  SOUND + QA  

#### An edit score, then check.  

THE SOUND MAP: 53 SOUNDS OVER A TRAP SCORE IN F MINOR, 120 BPM  


![Vector figure from page 12](assets/diagram-page-012-01.webp)

**WHOOSH**  

**HIT**  

**POP**  

**CHIME**  

**SPARKLE**  

**NOTES**  

**RISERS**  

**CHORDS Dbmaj7 Bbm7 Fm Fm add9**  

808 + DRUMS  

a kick on the punch-in, the 808 drop on shot B (4.25 s), a hit on the end card (6.75 s)  

CHANGE FROM EACH FRAME TO THE NEXT, ALL 510 FRAMES: V1 GREY, V2 SAGE  

6  

4  

whip (3.3)  

up end card  

2  

0  

0 1 2 3 4 5 6 7 8  

##### 510 frames at 60 fps; no single-frame jump anywhere, the biggest changes are the two whips.  

-14.0 LUFS, true peak -1.6 dBTP; the words on the line get their own glass ticks, loud enough to hear over the 808.  

##### Hands still and pumps closed in every frame of both clips; the mouth closed in every still.

### Page 13

**RUN IT ALL WITH CLAUDE**  

#### Your raw clip, Claude’s hands, your notes.  

Claude Coderuns Python, skia, Blender, ffmpeg and Flow on your own computer. That is how this reel was built, round by round. You still watch each version and say what to fix.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my editor and motion designer.
1. Cut me out of my clip, 60 fps.
2. Big serif words behind my head.
3. Decode the first word, raise the last.
4. A pill + a stacked glass card.
5. Whips with motion blur, no hard cuts.
6. An end card with my brand name.
7. Put it in a Claude window on a monitor.
8. A trap score + a sound per move.

[attach your clip + a reel you like]


```
