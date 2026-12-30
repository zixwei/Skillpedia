---
title: "A coffee shop ad in six looks"
category: "brand-and-commercial-content"
subcategory: "business-and-commercials"
original_pages: 18
promotional_pages_excluded: 2
embedded_images_extracted: 36
vector_figure_crops: 5
---

# A coffee shop ad in six looks

> Brand & commercial content / business and commercials

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A coffee shop ad, two AI takes, six looks.  

How the reel you just watched was made: one host image, two Veo clips, an editor drawn in code on a monitor, nine beats with silhouettes and 3D type, a sound on every move, then five more looks without a single new clip. With the prompts.  


![THE ONLY PICTURE WE STARTED FROM](assets/image-0001.webp)


*THE ONLY PICTURE WE STARTED FROM*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 13.1 seconds. Nine beats, one editor.  


![1 · THE HOOK](assets/image-0003.webp)


*1 · THE HOOK*


![5 · EVERYONE ELSE'S](assets/image-0004.webp)


*5 · EVERYONE ELSE'S*


![7 · POST](assets/image-0005.webp)


*7 · POST*

01. **One Nano Banana image in Google Flow, then two Veo clips: one half of the script each.**

02. **Claude matched both voices to one, squeezed the pauses and cut her out on every frame at 60 fps.**

03. Inside the player: a black-and-white hook, paper labels, silhouettes that clone, 3D question marks and flying post cards.

Around it: an editor drawn in code on a monitor in a 3D room, an edit-style score and 106 designed sounds. Then five more colour + room looks for zero credits.  

**04**

### Page 3

STEP 01 / 13  ·  GOOGLE FLOW  

#### A host framed for a monitor.  

She will play inside a player on a screen inside a room, so she has to be big in her own frame. Our first image was full length and she looked tiny on the monitor; the second prompt crops at mid-thigh.  


![THE IMAGE](assets/image-0006.webp)


*THE IMAGE*


![TAKE 1](assets/image-0007.webp)


*TAKE 1*


![TAKE 2](assets/image-0008.webp)


*TAKE 2*


#### PROMPT — THE HOST (NANO BANANA)

```text

Photorealistic vertical 9:16 medium shot from a creator talking-head video in a calm photo studio. A slim woman in her early thirties, a sleek chin-length copper-red bob, light freckles, small gold huggies. A fitted chocolate-brown satin blouse tucked into slim cream tailored trousers. She sits upright, hands relaxed in her lap, mouth closed. A plain warm light-grey seamless backdrop. Cropped close: from a little above her head to mid-thigh, a calm band of backdrop above her head. No text.

01. **Band above the head**

The big words sit behind her head, so the prompt asks for empty backdrop there.

02. **Fitted, plain, calm**

A plain backdrop keys and grades cleanly, and a fitted outfit makes a clean silhouette

later in step 07.


```

### Page 4

STEP 02 / 13  ·  VEO  

#### Two takes, hands kept still.  

A Veo clip is 8 seconds with sound, so the script became two lines. Each line got two takes from the same start frame: four clips, 10 credits each.  


#### PROMPT — EACH TAKE (VEO 3.1 LITE)

```text

Video from the photo, static camera on a tripod, the framing never changes. Her hands rest on her thighs the whole time: no gestures, no raised fingers, no counting, no pointing. She is already mid-motion and speaks in the first second, lips in sync, into the camera: "[your line]" Then she closes her mouth and holds a small smile. Warm, clear female voice, brisk. No music.


![TAKE 1, MID-CLIP](assets/image-0009.webp)


*TAKE 1, MID-CLIP*


![THE LAST FRAME WE USE](assets/image-0010.webp)


*THE LAST FRAME WE USE*


![THE END: VEO'S GHOST](assets/image-0011.webp)


*THE END: VEO'S GHOST*

01. **The pointing take**

One take of line 2 raises a hand and points at about 1 s. We kept its second take,

where the hands stay down.

02. **Cut before the ghost**

In its last half second take 1 dissolves into a double exposure, so it stops at frame 440

of 471 (7.33 s).


```

### Page 5

STEP 03 / 13  ·  THE VOICE  

#### Two takes, one voice.  

Every Veo clip invents its own voice. Chatterbox voice conversion turns take 2 into the voice of take 1, and speech-to-text gives every word its time.  

TAKE 1: HOW FAR HER LIPS OPEN VS THE LOUDNESS OF HER VOICE  


![Vector figure from page 5](assets/diagram-page-005-01.webp)

0 s
7.9 s
lip gap
voice
speaking  

take 1: the voice trails the lips by 1 frame at 24 fps  

**WHAT WE CHECKED**  

SCORE 6 conversions (3 clips x 2 seeds) read back word for word: all 1.000  

LIPS take 1 by the curve; take 2 by eye, on every p, b and m where the lips must close  

PAUSES a pause keeps 0.13 s; the rest of it plays 5x faster  

SPEED both takes run 1.04x on ONE map for picture and sound  


#### PROMPT — ONE VOICE

```text

Convert the speech of both clips to the voice of clip 1 with Chatterbox, two seeds each. Score every take against the script and keep the best. Shorten every pause to 0.13 s with one time map for picture and sound, so the lips stay in sync.


```

### Page 6

STEP 04 / 13  ·  CUT-OUT  

#### 60 fps, one matte per frame.  

Veo delivers 24 fps. Motion interpolation takes it to 60, then RVM cuts her out on the GPU. The top of her head is saved for every frame, so the words in step 06 can hide behind it.  


![THE TAKE, 60 FPS](assets/image-0012.webp)


*THE TAKE, 60 FPS*


![HER MATTE IN CYAN](assets/image-0013.webp)


*HER MATTE IN CYAN*


![HEAD TOP, EVERY FRAME](assets/image-0014.webp)


*HEAD TOP, EVERY FRAME*

01. **One matte, three jobs**

It puts words behind her head, fills her silhouette in step 07 and clones it.  

02. **A smooth head line**

The head top is averaged over a few frames, so the words follow her lean and never jitter.  


#### PROMPT — THE CUT-OUT

```text

Interpolate both takes to 60 fps, cut her out with RVM on the GPU, one matte per frame. Save the top of her head and its centre for every frame, smoothed. Show me the matte in cyan.


```

### Page 7

STEP 05 / 13  ·  THE EDIT  

#### Nine beats, type that never shrinks.  

NINE BEATS ON TWO TAKES, 40 WORDS, 13.1 S  


![Vector figure from page 7](assets/diagram-page-007-02.webp)

**1 2 3 4 5 6 7 8 9**  

beats  

**take 1 take 2**  

takes  

voice  

1 coffee   2 service   3 space   4 feed   5 else's  

6 people   7 post   8 and   9 who  

push flash to silhouette glide drift on  

**THE CAMERA INSIDE THE EDIT: ZOOM PER FRAME**  


![Vector figure from page 7](assets/diagram-page-007-03.webp)

1.4  

1.3  

1.2  

1.1  

2 s 4 s 6 s 8 s 10 s 12 s  

dark = silhouette shots   triangles = cuts  

01. **A push on every cut**

A new beat pushes in 8% over 0.5 s; just before a cut the frame leans in 3.5%. POST  

glides 0.55 s instead, and the two silhouette beats share one drift.  

02. **Type outside the camera**

Our first render drew the words inside the zoom, and at 1.24x “space” ran off the  

frame. Now the camera moves her and the type is drawn after it, at its own size, still  

pinned to her head.

### Page 8

STEP 06 / 13  ·  BEATS 1-3  

#### Black and white, then colour.  


![1 · COFFEE](assets/image-0003.webp)


*1 · COFFEE*


![2 · SERVICE](assets/image-0015.webp)


*2 · SERVICE*


![3 · SPACE](assets/image-0016.webp)


*3 · SPACE*

**WHAT EACH BEAT DOES**  

COFFEE black and white, a cobalt disc swells behind her, glitch bars on frame 1, the word behind her head, a pill with a tick on “is good”  

SERVICE colour floods back in 0.18 s, a paper label slaps on, a marker swipe under “good.”  

SPACE the word sits behind her head and its letters drift apart, tracking 0.02 > 0.26  


#### PROMPT — THE FIRST THREE BEATS

```text

Open in black and white with a brand-colour disc behind her and a short glitch. Put the key word of each line behind her head in a heavy grotesque. Bring colour back on the second line, slap a paper label on it, and let the third word's letters drift apart.


```

### Page 9

STEP 07 / 13  ·  BEATS 4, 5, 8  

#### Her silhouette, then everyone's.  


![4 · FEED](assets/image-0017.webp)


*4 · FEED*


![5 · EVERYONE ELSE'S](assets/image-0004.webp)


*5 · EVERYONE ELSE'S*


![8 · AND WHAT YOU POST](assets/image-0018.webp)


*8 · AND WHAT YOU POST*

01. **Flat, with a rim**

The matte is filled near-black on a cobalt wall with a soft light falloff, plus a thin butter  

rim. A white flash of 0.10 s takes us in.  

02. **One shape, five times**

On “look like” the silhouette shrinks to 55% and four copies slide out of it, 250 px  

apart: the feed that looks like everyone else's.  

03. **Cards in the dark**

Beat 8 returns to the silhouette with the post cards still drifting around it.  


#### PROMPT — THE SILHOUETTES

```text

On the question, cut to her silhouette: fill the matte flat on the brand colour with a thin light rim. On "everyone else's", shrink it and clone it into a row of identical silhouettes.


```

### Page 10

STEP 08 / 13  ·  BEATS 6, 7, 9  

#### Question marks and post cards.  


![Embedded image from page 10](assets/image-0019.webp)


![Embedded image from page 10](assets/image-0005.webp)


![Embedded image from page 10](assets/image-0020.webp)


![6 · PEOPLE](assets/image-0021.webp)


*6 · PEOPLE*


![7 · POST](assets/image-0023.webp)


*7 · POST*


![9 · WHO YOU ARE](assets/image-0025.webp)


*9 · WHO YOU ARE*


![SIX CAFÉ PHOTOS FROM NANO BANANA, ONE PROMPT EACH](assets/image-0022.webp)


*SIX CAFÉ PHOTOS FROM NANO BANANA, ONE PROMPT EACH*


![Embedded image from page 10](assets/image-0024.webp)


![Embedded image from page 10](assets/image-0026.webp)

**01.3D, in three sizes**  

Each “?” is extruded and turns slowly; one lands on “people”, one on “never”, one on  

“in”.  

02. **Cards that land**

Five post cards fly in 0.11 s apart and settle at a slight tilt around her.  


#### PROMPT — A POST PHOTO (NANO BANANA)

```text

Square photo for an Instagram post of a small specialty coffee shop: a latte with rosetta art in a matte speckled cup on a warm oak counter, soft morning window light. No text, no people.


```

### Page 11

STEP 09 / 13  ·  THE SCREEN  

#### An editor in code, on a monitor in 3D.  


![Embedded image from page 11](assets/image-0027.webp)


![ROOM, SCREEN OFF](assets/image-0028.webp)


*ROOM, SCREEN OFF*


![WHERE THE SCREEN GOES](assets/image-0029.webp)


*WHERE THE SCREEN GOES*


![LIT BY THE EDIT](assets/image-0030.webp)


*LIT BY THE EDIT*

01. **The editor**

Claude's chat ticks off five steps, a thumbnail appears per beat, five tracks build on the  

timeline, and the edit plays in the player.  

02. **The room**

Rendered once in Blender, relit every frame by the screen's average colour, with one slow  

push from frame 0 to the end.

### Page 12

STEP 10 / 13  ·  THE SCORE  

#### Music that sounds like an edit.  

WRITTEN, NOT SAMPLED  

TEMPO 136 BPM played half-time: the kick feels like 68  

KEY C minor: Cm, Cm, Ab, Bb under a bright bell motif  

INTRO lowpassed under the three “good” lines, opening up  

DROP a saturated 808 with the kick on the first silhouette  

DUCK the music dips 10.5 dB under every word  

OUR SCORE: 136 BPM HALF-TIME IN C MINOR, 13.1 S  


![Vector figure from page 12](assets/diagram-page-012-04.webp)

drop 3.88 s re-drop 10.54 s  

**Ab Bb Cm Cm Ab Bb Cm**  

**CHORDS**  

lowpass 500 > 2200 Hz  

**the bell motif, open**  

**BELLS**  

**DRUMS**  

break  

808  

**VOICE**  

drop on the first silhouette, break on "And what you post"  


#### PROMPT — THE SCORE

```text

Write an edit-style trap score: 136 BPM half-time in C minor, a bell motif, kick, clap on 3, hi-hat rolls, a long 808 after every kick. Filter it under the hook, drop on [the big cut], break on [one line], drop again after it. Duck it under the voice.


```

### Page 13

STEP 11 / 13  ·  SOUND DESIGN  

#### A designed sound on every move.  

THE SOUND MAP: 106 SOUNDS ON THE PICTURE, 13.1 S  


![Vector figure from page 13](assets/diagram-page-013-05.webp)

**PUSH**  

**FLASH**  

**LOW**  

**GLITCH**  

**RISER**  

**POP**  

**PLUCK**  

**SHINE**  

**PAPER**  

**MARKER**  

**KEYS**  

**VOICE**  

the loud ones land on cuts and in gaps, not on syllables  

**BUILT FOR THIS PICTURE**  

HOOK a deep boom for the disc + a bit-crushed glitch on a 1/32 grid  

FLASH a reversed swell lands on the cut, then a sub thump and a bright crack  

WORDS a riser peaks just before each big word; a shimmer rings after it  

CARDS a flutter at the flap rate, a flick, a soft landing, panned where it lands  

? three tuned plucks, C6 > D#6 > G6, one per question mark  


#### PROMPT — THE SOUND

```text

Design a sound for every move from the same word list: synthesize them, don't stack stock whooshes. Keep every loud hit off her syllables, and keep the voice at least 10 dB above the rest in the speech band. Master to -14 LUFS.


```

### Page 14

STEP 12 / 13  ·  TRIALS  

#### Five more looks, zero new clips.  


![Embedded image from page 14](assets/image-0031.webp)


![Embedded image from page 14](assets/image-0032.webp)


![B · MAGENTA](assets/image-0033.webp)


*B · MAGENTA*


![MAIN · COBALT](assets/image-0034.webp)


*MAIN · COBALT*


![A · EMERALD](assets/image-0035.webp)


*A · EMERALD*


![E · TEAL + CORAL](assets/image-0036.webp)


*E · TEAL + CORAL*

C · TANGERINE  

D · CRIMSON  

SAME TAKES, TIMING AND MIX; PER LOOK  

COLOURS the disc, big words, silhouette wall, highlights, the editor's accent  

ROOM wall, lamp and glow colour, blinds on or off, the wood  

HOOK a new first line above the monitor

### Page 15

STEP 13 / 13  ·  PICTURE + SOUND  

#### The QA pass, frame by frame.  

CHANGE FROM EACH FRAME TO THE NEXT, ALL 788 FRAMES (0-255)  

10.55 s
6.40 s  

15  

10  

5  

0  

0 s 2 s 4 s 6 s 8 s 10 s 12 s  

the hook glitch + every cut (planned)  

The biggest changes are real cuts: into the last beat and from take 1 to take 2.  

Every Veo frame we use watched for hands and for the ghost at the end.  

Speech-to-text on the render reads the script word for word; every still checked for half-built words.  

788 frames at 60 fps, -14.0 LUFS, true peak -1.9 dBTP, all six looks.  


#### PROMPT — COPY INTO CLAUDE

```text

Compare every frame of the render with the next and list the biggest jumps. Anything that is not a planned cut is a bug: find the beat, fix it, render again.


```

### Page 16

**RUN IT ALL WITH CLAUDE**  

#### One image. Two takes. Six looks.  

WithClaude Codethe work happens on your computer: Flow in the browser, Python, skia, Blender, ffmpeg, a speech model for the takes, Chatterbox for the voice. That’s how the reel in this guide was made. You still watch each version and say what to fix.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my editor and motion designer.
1. One host image, two Veo takes.
2. One voice, pauses squeezed.
3. Cut her out at 60 fps.
4. Words behind her head, a push per cut.
5. Silhouettes, 3D type, post cards.
6. Play it in an editor on a monitor.
7. A score + a sound on every move.
8. Five more looks from the same takes.

[attach your script + a reel you like]


```
