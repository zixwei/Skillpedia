---
title: "An 8-second promo in plum and marigold"
category: "brand-and-commercial-content"
subcategory: "business-and-commercials"
original_pages: 15
promotional_pages_excluded: 2
embedded_images_extracted: 28
vector_figure_crops: 2
---

# An 8-second promo in plum and marigold

> Brand & commercial content / business and commercials

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### One AI clip, eight seconds, plum and gold.  

A woman who was never filmed, a glass card behind her, a chrome orb and a countdown, all inside a Claude window on a monitor at night. Every step is below, with the prompts.  


![THE FILM ITSELF](assets/image-0001.webp)


*THE FILM ITSELF*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 8 seconds. Four scenes, no timeline.  


![02 · THE COUNTER](assets/image-0003.webp)


*02 · THE COUNTER*


![03 · THE ORB](assets/image-0004.webp)


*03 · THE ORB*


![04 · THE CLOSE](assets/image-0005.webp)


*04 · THE CLOSE*

01. **One Veo clip of a woman made in Google Flow, cut out and played at 60 fps.**

02. **A glass card, a counter, a chrome orb and offer cards, all drawn in Python with skia and numpy.**

03. **The film plays in a Claude window on a black monitor in a plum room built in Blender.**

04. **No voice: a 120 BPM score and UI sounds, mixed to −14 LUFS.**

### Page 3

STEP 01 / 10  ·  THE STORY  

#### Four scenes, one problem.  

The film sells a fix by showing the problem: bookings look great, regulars quietly leave, every promo costs more, margins get thin. Four scenes, one beat each.  

FOUR SCENES IN EIGHT SECONDS, AND EVERY TEXT BEAT  


![Vector figure from page 3](assets/diagram-page-003-01.webp)

**woman counter orb close**  

scenes  

text  

Bookings keep  

comets  

Every promo adds  

invert  

% coin  

Pouring in  

28% to 0%  

deeper discounts  

and thinner  

+41%  

orb  

8 offer cards  

margins.  

0 s 8 s  

**THE SCENES**  

01. **HOOK** 0–2.0 s · “Bookings keep / Pouring in” on a glass card behind her, a +41% pill

02. **COUNT** 2.0–3.3 s · 28% → 0% “but regulars fade”

03. **ORB** 3.3–6.0 s · “Every promo adds / deeper discounts”, 8 offer cards, an
inverted beat

04. **CLOSE** 6.0–8.0 s · “and thinner / margins.” behind her head, a % coin


#### PROMPT — THE STORY

```text

Write an 8-second promo for [my business] in four scenes: the good news, the hidden cost, what makes it worse, the result. Each scene gets one short line, max 4 words per row, and one graphic. Mark the one word in each line that takes the accent colour.


```

### Page 4

STEP 02 / 10  ·  THE WOMAN (GOOGLE FLOW)  

#### A woman who was never filmed.  

The start frame is a Nano Banana image in Flow (free). Veo turns it into 8 seconds: arms crossed for four, then a palm-up gesture to present the last line.  


![THE FLOW IMAGE](assets/image-0006.webp)


*THE FLOW IMAGE*


![VEO: ARMS CROSSED](assets/image-0007.webp)


*VEO: ARMS CROSSED*


![VEO: PALM UP](assets/image-0008.webp)


*VEO: PALM UP*


#### PROMPT — THE IMAGE (NANO BANANA, FREE)

```text

Image, portrait 9:16, photorealistic: a slim olive-skinned brunette, low bun, fitted marigold satin slip dress, closed nude pumps, leaning on a plaster column of an arched doorway, arms loosely crossed, calm smile, mouth closed. Room: deep plum walls, white plaster arches, a brass lantern. Whole body in frame, camera at chest height.


```


#### PROMPT — THE CLIP (VEO, 10 CREDITS)

```text

8 s video from the photo, static camera. She keeps her arms crossed for 4 seconds, then lifts her right hand, palm up, as if presenting, and holds it. Lips closed, no speech.


```

### Page 5

STEP 03 / 10  ·  CUT-OUT + 60 FPS  

#### Cut her out, then double the frames.  

Veo gives 24 fps. Motion interpolation lifts it to 60, then RVM cuts her out on the GPU. The white column she leans on leaked into the matte beside her shoulder; a band that drops bright, grey pixels fixed it.  


![THE CLIP, 24 FPS](assets/image-0009.webp)


*THE CLIP, 24 FPS*


![THE MATTE (CYAN)](assets/image-0010.webp)


*THE MATTE (CYAN)*


![IN THE FILM](assets/image-0011.webp)


*IN THE FILM*

**01.24 to 60**  

ffmpeg minterpolate (motion-compensated) makes 60 real frames, so slow push-ins don’t stutter.  

02. **A matte per frame**

RVM on the GPU: one alpha per frame, plus the top of her head, so titles can sit right above it and pass behind it.  


#### PROMPT — THE CUT-OUT

```text

Interpolate my clip to 60 fps, cut the person out with RVM (one matte per frame) and track the top of the head. Show me the matte over the clip in cyan on 3 frames, so I can spot leaks.


```

### Page 6

STEP 04 / 10  ·  SCENES 01 + 02  

#### Glass behind her, numbers that roll.  


![GLASS CARD BEHIND HER](assets/image-0012.webp)


*GLASS CARD BEHIND HER*


![ON THE MONITOR](assets/image-0013.webp)


*ON THE MONITOR*


![28% → 0%](assets/image-0003.webp)


*28% → 0%*

01. **Frosted glass**

The card is the footage blurred and lifted with a hint of the light colour, inside a rounded shape that fades out low behind her body.  

02. **Behind the head**

Title, card and the comets running round its edge are drawn first, then she goes back on top through the matte, so her head covers the letters.  

03. **A count you feel**

28, 19, 11, 6, 2, 0: each value rolls up out of a blur, one every 0.17 s; small values turn the accent colour.

### Page 7

STEP 05 / 10  ·  THE ORB  

#### A chrome orb, shaded by hand.  

The first orb looked like a two-tone diving bell: a hard line where sky met floor. A soft horizon, two softboxes and a thin band made it read as polished metal.  


![RENDERED IN NUMPY](assets/image-0014.webp)


*RENDERED IN NUMPY*


![IN THE SCENE](assets/image-0015.webp)


*IN THE SCENE*

01. **Reflect a studio**

Each pixel on the ball reflects a direction; that direction looks up a made-up studio: sky, floor, two softboxes, a ring of strips.  

02. **It turns**

The studio rotates a little every frame, so the highlights slide across the metal.  


#### PROMPT — THE ORB

```text

Render a polished chrome ball in numpy, plum tones: reflect a studio with a soft horizon, two tall softboxes, a thin bright band and a small accent glow low on the ball. No hard line between sky and floor. Let the studio rotate slowly.


```

### Page 8

STEP 06 / 10  ·  SCENE 03  

#### Pixels, cards, one inverted beat.  


![PIXELS BECOME WORDS](assets/image-0004.webp)


*PIXELS BECOME WORDS*


![8 OFFER CARDS](assets/image-0016.webp)


*8 OFFER CARDS*


![THE INVERTED BEAT](assets/image-0017.webp)


*THE INVERTED BEAT*

01. **Pixel words**

The line is rendered once as a mask; small squares start scattered and fly to its pixels, then the real text replaces them.  

02. **Offer cards**

Eight glass cards (Promo, Code, Flash, Deal…) pop round the orb 35 ms apart and float a little.  

03. **One grey beat**

At 5.33 s the scene turns grey and inverted with accent glitch bars and a sideways jolt, flickers once, and the drums stop.

### Page 9

STEP 07 / 10  ·  SCENE 04  

#### The last word, behind her head.  

The first render cut hard from the orb to her at 6.0 s and the frame jumped. Now a 0.1 s dissolve comes out of the blurred orb.  


![“MARGINS.” BEHIND HER](assets/image-0018.webp)


*“MARGINS.” BEHIND HER*


![ON THE MONITOR](assets/image-0019.webp)


*ON THE MONITOR*

01. **Same trick, last line**

“and thinner” sits small, “margins.” is big and passes behind her head; a coin with a % flips in on the left.  

02. **Smooth into it**

The orb blurs out and a 0.1 s dissolve brings her in, so the cut has no single-frame jump.

### Page 10

STEP 08 / 10  ·  WINDOW + ROOM  

#### A Claude window in a plum room.  

The wall rendered maroon at first. A colour grade on the room pass, blue up and red down, pushed it to plum without touching the screen.  


![Embedded image from page 10](assets/image-0020.webp)

OUR CLAUDE WINDOW, DRAWN IN CODE: CHAT LEFT (“PLUM AND MARIGOLD, SMOOTH MOTION.”), PREVIEW RIGHT  


![01 ON THE MONITOR](assets/image-0021.webp)


*01 ON THE MONITOR*


![03 ON THE MONITOR](assets/image-0022.webp)


*03 ON THE MONITOR*


![04 ON THE MONITOR](assets/image-0023.webp)


*04 ON THE MONITOR*

### Page 11

STEP 09 / 10  ·  THE LOOKS  

#### One edit, five looks.  

Plum is the original. Four more looks swap the woman, the colours, the room and the window; the words, timing and sound stay.  


![PLUM ·](assets/image-0024.webp)


*PLUM ·*


![TEAL](assets/image-0025.webp)


*TEAL*


![NAVY](assets/image-0026.webp)


*NAVY*


![FOREST](assets/image-0027.webp)


*FOREST*


![COCOA](assets/image-0028.webp)


*COCOA*

THIS LOOK: PLUM + MARIGOLD  

WOMAN a slim olive-skinned brunette, low bun, fitted marigold satin slip dress, closed nude pumps  

ROOM plum night room: brass globe lamp, marigold bias light behind a black monitor  

WINDOW dark plum-charcoal Claude window; taskbar clock 9:42 PM  

STAYS every word, every move, the timing, every sound  


#### PROMPT — MORE LOOKS

```text

Make 4 more versions of this promo. Keep the text, timing and sound. For each: a new woman in Flow in a dress of the new accent colour, new film colours, a new room in Blender and a matching Claude window. Check her framing and every title against the new background.


```

### Page 12

STEP 10 / 10  ·  SOUND + QA  

#### Sound on every move, then check.  

**THE SOUND MAP: 102 SOUNDS OVER A 120 BPM SCORE**  


![Vector figure from page 12](assets/diagram-page-012-02.webp)

**WHOOSH**  

**POP**  

**TICK**  

**CHIME**  

**THUMP**  

**NOTE**  

**RISER**  

**GLITCH**  

**SCORE Fmaj9 Am7 Dm9 Fmaj9**  

the drums stop on the invert at 5.31 s, the hit lands the close at 6.0 s  

CHANGE FROM EACH FRAME TO THE NEXT, ALL 480 FRAMES  

30 the four grey flashes, 5.33–5.66 s, on purpose  

20  

10  

0  

0 s 1 s 2 s 3 s 4 s 5 s 6 s 7 s 8 s  

##### 480 frames at 60 fps; the only big jumps are the grey flashes, on purpose.  

##### -14.1 LUFS, true peak -1.7 dBTP.  

##### Her hands checked in every Veo frame we use; the cut-out checked in cyan.

### Page 13

**RUN IT ALL WITH CLAUDE**  

#### Your offer. One prompt. A few rounds.  

Claude Coderuns Python, skia, Blender, ffmpeg and Flow on your machine. That is how this promo was built. You still watch it and ask for fixes.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my editor and motion designer.
1. [your offer]: four scenes, 8 seconds.
2. A presenter from Flow + Veo, cut out.
3. Glass card + title behind her head.
4. A counter, a chrome orb, pixel words.
5. One inverted beat, then the close.
6. Play it in a Claude window, plum + marigold.
7. A 120 BPM score + a sound per move.

[attach your offer + a reel you like]


```
