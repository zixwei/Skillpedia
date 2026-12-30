---
title: "Every sound gets a picture"
category: "visual-storytelling"
subcategory: "photo-and-image-stories"
original_pages: 15
promotional_pages_excluded: 2
embedded_images_extracted: 66
vector_figure_crops: 2
---

# Every sound gets a picture

> Visual storytelling / photo and image stories

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### Every sound gets a picture.  


![BEFORE: A RAW VEO FRAME](assets/image-0001.jpeg)


*BEFORE: A RAW VEO FRAME*


![AFTER: CLAUDE’S EDIT](assets/image-0002.jpeg)


*AFTER: CLAUDE’S EDIT*

A 14-second talking-head ad on a cobalt stage: a host from Flow and Veo, a price that flies in, a collage, comment chips, and a move on every hit of the sound. With the prompts.

### Page 2

00 — THE RESULT  

#### 14 seconds. One sponsor, one thumbnail.  


![0:02 THE HOOK](assets/image-0003.jpeg)


*0:02 THE HOOK*


![0:06 THE COLLAGE](assets/image-0004.jpeg)


*0:06 THE COLLAGE*


![0:07 THE FIX](assets/image-0005.jpeg)


*0:07 THE FIX*


![0:11 THE ASK](assets/image-0006.jpeg)


*0:11 THE ASK*

01. **One host on a cobalt stage: one Flow image, three Veo takes, one voice across all three.**

Nine scenes: a price that flies in, type on a screen, a glitch into a collage, the fix on cards, comment chips and a “comment CLAUDE” ending.  

**02**  

03. **The sound bed has 46 hits, and each one has something on screen; 37 land within two frames of a move.**

**04.846 frames at 60 fps, −14 LUFS, and the lips checked against the voice in every host scene.**

### Page 3

STEP 01 / 10  ·  HITS  

#### Map every hit before you draw.  

This edit was built on a finished sound bed. Split the voice off it, list every hit, then put a move on the frame of each one. Use a bed you’re allowed to use: your own reel, a client’s edit, a licensed pack.  

46. **HITS IN THE SOUND** BED, THE MOVES ON SCREEN, 9 SCENES IN 14.1 S


![Vector figure from page 3](assets/diagram-page-003-01.webp)

**SCENES hook type collage cards changed clicked CLAUDE words end**  

whip  

glasses  

slide out  

comet  

click  

squares  

words  

**MOVES**  

glitch  

push  

cards  

negative  

click  

**CLAUDE**  

comet  

**HITS**  

0 2 4 6 8 10 12 14 s  

hit with a move within 2 frames (37) soft hit, the picture already moving (9)  

01. **Hits by machine**

Spectral flux on the bed, peaks above two standard deviations, at least 70 ms apart. A strong hit gets a big move, a soft one a small one.  

02. **On the frame, not near it**

Every whip, flash and pop starts on the exact 60 fps frame of its hit. Two frames late already reads as late.  


#### PROMPT — THE HIT LIST

```text

Split the voice from my sound bed with Demucs. List every hit (spectral flux, its time and strength) as JSON. Then plan one move on screen for every hit, on the exact frame at 60 fps.


```

### Page 4

STEP 02 / 10  ·  FLOW + VEO  

#### One host, three takes.  

One Flow image of the host, then three 8-second Veo takes from it, one per part of the script. The cuts between takes hide under the collage and under a blur.  


![FLOW IMAGE](assets/image-0007.jpeg)


*FLOW IMAGE*


![VEO FRAME](assets/image-0008.jpeg)


*VEO FRAME*


![GRADED STAGE](assets/image-0009.jpeg)


*GRADED STAGE*


![HER MATTE](assets/image-0010.jpeg)


*HER MATTE*


#### PROMPT — THE IMAGE (NANO BANANA)

```text

Photorealistic vertical 9:16 frame from a calm fashion film shot in a dark studio with a seamless deep cobalt-blue paper backdrop and a soft round pool of light on the floor from one overhead lamp. A slim woman in her late twenties with long sleek jet-black hair, a fitted sand-beige blazer and matching slim trousers over a fitted white top, closed-toe pointed nude pumps. She sits on a black director’s chair, legs crossed, both hands resting on her knee. Full figure, plenty of backdrop above her head. Mouth closed. No text.


```


#### PROMPT — EACH TAKE (VEO 3.1 LITE, 8 S)

```text

Use the picture as the first frame. She keeps her legs crossed and both hands on her knee the whole time: no gestures, no counting on fingers. She starts speaking in the first second, lips in sync: “[line]”. Then she closes her mouth and holds her gaze. Static camera, no zoom, no music.

01. **Fashion film, not talking head**

Flow refused five host prompts in a row. The one that passed described a calm fashion

film in a dark studio, one person per prompt.


```

### Page 5

STEP 03 / 10  ·  VOICE  

#### One table for voice and picture.  

ONE TABLE: WHERE EACH PIECE OF EACH VEO TAKE LANDS, AND HOW FAST IT PLAYS  

**c1 x1.00**  

**c1 x1.00**  

**c2 x1.12**  

**c1 x1.00**  

**c2 x1.05**  

**c3 x1.15**  

0 2 4 6 8 10 12 14 s  

0.00 s
c1 0.00-3.00
I lost a $3,000 sponsor last month,  

2.92 s
c1 3.36-4.95
not because my video was bad,  (voice only)  

5.04 s
c1 5.52-7.30
because my thumbnail was boring.  (voice only)  

6.80 s
c2 0.00-1.20
I fixed one thing,  

7.83 s
c2 1.58-5.15
and it completely changed how people clicked on my videos.  

10.88 s
c3 0.50-4.15
Comment Claude, and I'll send you exactly what I changed.  

“I fixed” came out as “sticks”.The voice model smeared the first word of take
2. Giving it a real word as a lead-in (“boring” from take 1) and cutting that off
again fixed it. Speech to text now reads every word right.  

01. **One voice**

Takes 2 and 3 go through Chatterbox voice conversion to the voice of take 1, so three  

takes sound like one person.  

02. **Same numbers, same lips**

A piece that plays 12% faster is sped up by 12% in the voice and in the picture, from  

the same table, so her lips stay on the words.  


#### PROMPT — THE TIME TABLE

```text

Make one table: for every piece of every take, where it lands in the edit and how fast it plays. Build the voice and the picture from that table. Convert takes 2 and 3 to the voice of take 1 and check every word with speech to text.


```

### Page 6

STEP 04 / 10  ·  HOOK  

#### A price that flies in.  

The reel opens on an azure duotone with a halftone ring growing behind her. Then “$3,000” flies in letter by letter, a marker circle draws around it and “sponsor” types itself under it.  


![Embedded image from page 6](assets/image-0011.jpeg)


![›](assets/image-0012.jpeg)


*›*


![›](assets/image-0013.jpeg)


*›*


![›](assets/image-0014.jpeg)


*›*


![›](assets/image-0015.jpeg)


*›*


![›](assets/image-0017.jpeg)


*›*


![›](assets/image-0018.jpeg)


*›*


![›](assets/image-0019.jpeg)


*›*


![›](assets/image-0020.jpeg)


*›*


![0.10 S](assets/image-0016.jpeg)


*0.10 S*

0.20 S  

0.30 S  

0.75 S  

1.20 S  

1.62 S  

1.75 S  

1.88 S  

2.00 S  

2.30 S  

01. **A pendulum, not a slide**

“last month” swings in on an arc around a point above her head. The angle falls as (1 −  

u)^1.8, fast first and soft at the end, with an amber pixel trail.  

02. **Behind and in front**

The ring is drawn behind her cut-out, the words in front, so the stage has depth from  

the first frame.

### Page 7

STEP 05 / 10  ·  TYPE  

#### Type on a screen, one whip.  

“Not because my video was BAD” is full-screen type. The voice keeps going under it, so the host can disappear for a second and a half without a cut in her words.  


![3.50 S](assets/image-0021.jpeg)


*3.50 S*


![›](assets/image-0022.jpeg)


*›*


![›](assets/image-0023.jpeg)


*›*


![›](assets/image-0024.jpeg)


*›*


![›](assets/image-0025.jpeg)


*›*

3.57 S  

3.60 S  

3.65 S  

3.72 S  

01. **Each line from its own side**

“my video” slides in from the left, “was” from the right, “BAD” pops and the toggle  

grows: four moves in 0.4 s, each on its own hit.  

02. **A smear that dies out**

The whip is a sideways motion blur of 75 px that hits at once and falls to zero by 3.70 s,  

so the frames after it are sharp.  

03. **A glow before the glitch**

From 4.28 s the white type starts to glow and soften, so the glitch that follows does  

not come out of nowhere.  


#### PROMPT — THE TYPE SCREEN

```text

Full-screen type while my voice continues. Each line enters from its own side on its own hit. A sideways whip blur that hits at once and dies out in 8 frames. Let the type glow for a quarter second before the next transition.


```

### Page 8

STEP 06 / 10  ·  COLLAGE  

#### A glitch into a collage.  


![Embedded image from page 8](assets/image-0026.jpeg)


![›](assets/image-0027.jpeg)


*›*


![›](assets/image-0028.jpeg)


*›*


![›](assets/image-0029.jpeg)


*›*


![›](assets/image-0030.jpeg)


*›*


![›](assets/image-0032.jpeg)


*›*


![›](assets/image-0033.jpeg)


*›*


![›](assets/image-0034.jpeg)


*›*


![›](assets/image-0035.jpeg)


*›*


![4.55 S](assets/image-0031.jpeg)


*4.55 S*

4.58 S  

4.60 S  

4.65 S  

4.75 S  

5.10 S  

5.20 S  

5.40 S  

5.50 S  

5.65 S  

“The glasses are placed badly.”In the first version they were 1.6 times wider than his head and sat above his eyes. Now MediaPipe finds his eyes on the cut-out, and the glasses get the eye line, the width of his temples and the tilt.  


![V4](assets/image-0036.jpeg)


*V4*


![V5](assets/image-0037.jpeg)


*V5*


![EYES FOUND](assets/image-0038.jpeg)


*EYES FOUND*

### Page 9

STEP 07 / 10  ·  CARDS  

#### Out of the collage, onto the cards.  


![V4](assets/image-0039.jpeg)


*V4*


![V4](assets/image-0040.jpeg)


*V4*


![Embedded image from page 9](assets/image-0041.jpeg)


![V5](assets/image-0042.jpeg)


*V5*

V5  

“The transition is bad.”The collage zoomed out and smeared into mush. Now it slides down and tilts with a light blur that follows the motion, readable until the cut.  

“The sketches above her are unclear.”The circle got the background blur and faded to grey. Now every graphic is drawn after the blur, solid white, and the circle erases itself along its line.  


![7.15 S](assets/image-0043.jpeg)


*7.15 S*


![›](assets/image-0044.jpeg)


*›*


![›](assets/image-0045.jpeg)


*›*


![›](assets/image-0046.jpeg)


*›*


![›](assets/image-0047.jpeg)


*›*

7.24 S  

7.32 S  

7.45 S  

7.62 S

### Page 10

STEP 08 / 10  ·  COMMENTS  

#### “Changed”, then “Clicked”.  


![8.31 S](assets/image-0048.jpeg)


*8.31 S*


![›](assets/image-0049.jpeg)


*›*


![›](assets/image-0050.jpeg)


*›*


![›](assets/image-0051.jpeg)


*›*


![›](assets/image-0052.jpeg)


*›*

8.45 S  

8.55 S  

8.70 S  

9.00 S  

“Make the four faces different.”The first version had round faces with scribbled loops. Now they are comment chips: a face, a handle, a comment and a heart with a like count. On two hits a cursor clicks a heart, the count goes up by one and a ring spreads out.  


![V4](assets/image-0053.jpeg)


*V4*


![CLICK](assets/image-0054.jpeg)


*CLICK*


![RING](assets/image-0055.jpeg)


*RING*


![248 LIKES](assets/image-0056.jpeg)


*248 LIKES*

01. **Around her, not on her**

The chips sit in the free space measured from her cut-out, left and right, never over her  

face or hands.  

02. **A comet writes the word**

A dot swirls once, runs left to right, and the letters of “Changed” come up behind it, 38  

ms apart.

### Page 11

STEP 09 / 10  ·  CTA  

#### “comment CLAUDE”, then the end.  


![Embedded image from page 11](assets/image-0057.jpeg)


![›](assets/image-0058.jpeg)


*›*


![›](assets/image-0059.jpeg)


*›*


![›](assets/image-0060.jpeg)


*›*


![›](assets/image-0061.jpeg)


*›*


![›](assets/image-0063.jpeg)


*›*


![›](assets/image-0064.jpeg)


*›*


![›](assets/image-0065.jpeg)


*›*


![›](assets/image-0066.jpeg)


*›*


![11.10 S](assets/image-0062.jpeg)


*11.10 S*

11.20 S  

11.30 S  

11.45 S  

11.70 S  

12.86 S  

12.92 S  

13.00 S  

13.20 S  

13.60 S  

01. **Squares, then the word**

Four white squares slam in over a blur and shrink into the corners. “CLAUDE” flips in  

letter by letter with a 3D side, 45 ms apart.  

02. **Word by word**

The rest of the line comes one word at a time in the same font, and a second comet  

writes “Changed” to close.  

03. **The pill from frame 0**

“Comment CLAUDE for the full guide” sits at the top from the first frame to the last.

### Page 12

STEP 10 / 10  ·  QA  

#### Check every hit, then the lips.  

EVERY HIT: OUR PICTURE CHANGE VS WHERE IT BELONGS, IN FRAMES (37 OF 46 WITHIN 2)  

glitch squares  

+12  


![Vector figure from page 12](assets/diagram-page-012-02.webp)

+6  

0  

-6  

-12  

0 2 4 6 8 10 12 14 s  

846 frames at 60 fps, 14.1 s; −14.1 LUFS, true peak −1.3 dB.  

37 of 46 hits have a move within two frames; the others are soft ticks while something is already moving.  

Lips vs voice: in every host scene the face shows the take frame the voice is playing (match 0.97–0.98, no lag).  

Closed pumps in every frame of all three takes; every still in this guide holds a closed-mouth frame of the same take.

### Page 13

**RUN IT ALL WITH CLAUDE**  

#### Your sound, Claude’s hands, your notes.  

Claude Coderuns Python, skia, ffmpeg, Demucs and Flow on your own computer. That is how this reel was built, round by round. You still watch each version and say what to fix.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my editor and motion designer.
1. List every hit of my sound bed.
2. One host from Flow, takes from Veo.
3. One time table for voice + picture.
4. A move on every hit, on the frame.
5. Type, a glitch, a collage, cards.
6. Comment chips + a cursor click.
7. “Comment CLAUDE” from frame 0.8. Check every hit and the lips.

[attach your sound bed + your script]


```
