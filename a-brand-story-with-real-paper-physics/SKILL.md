---
title: "A brand story with real paper physics"
category: "visual-storytelling"
subcategory: "brand-and-personal-stories"
original_pages: 16
promotional_pages_excluded: 2
embedded_images_extracted: 68
vector_figure_crops: 3
---

# A brand story with real paper physics

> Visual storytelling / brand and personal stories

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A brand story with real paper physics.  

How the reel you just watched was made: a 1951 watch brand that never existed, a 3D camera through two photos, papers that fly, bend and land, and a sound for every move. No footage, no After Effects. With the prompts.  


![Embedded image from page 1](assets/image-0001.webp)


![Embedded image from page 1](assets/image-0002.webp)


![PHOTO 1, MID-FLIGHT](assets/image-0003.webp)


*PHOTO 1, MID-FLIGHT*

### Page 2

00 — THE RESULT  

#### 16 seconds. A brand that never existed.  


![Embedded image from page 2](assets/image-0004.webp)


![Embedded image from page 2](assets/image-0005.webp)


![THE WALL](assets/image-0006.webp)


*THE WALL*


![THE FOUNDERS](assets/image-0007.webp)


*THE FOUNDERS*

**THE BENCH**  

**THE WATCH**  

HALDORF, a made-up Swiss watch brand from April 1951, told in six spoken lines: two founders, a cold basement, the name, six storefronts and a watch made by hand.  

**01**  

02. **The story plays on a laptop in a dark room, filmed like a phone in a hand. The screen lights the room.**

03. **Eleven images from Google Flow. Every paper, letter, tape and camera move is Python.**

**04.979 frames at 60 fps, −14 LUFS. The same file made five trial looks, shown in step 10.**

### Page 3

STEP 01 / 11  ·  SCRIPT + VOICE  

#### The voice sets every beat.  

Six short lines, written first. Each one is generated three or four times with a free voice model, and the picture waits for the words.  

SIX SPOKEN LINES, ELEVEN PICTURE BEATS ON THEIR WORDS  


![Vector figure from page 3](assets/diagram-page-003-01.webp)

**1 2 3 4 5 6**  

voice  

picture  

**APRIL**  

photo 1  

tilt  

names  

flash  

card  

1951  

photo 2  

sheet  

letters  

watch  

0 s
16.3 s  

1. **April, nineteen fifty-one.**

4 and called it Haldorf.  

2. **Two young watchmakers rented a cold basement.**

5. **Today, it's on the best streets in the world.**

3. **They joined their names,**

6. **And every watch is still made by hand.**

01. **Pick the take by ear and by text**

Whisper transcribes every take. The one closest to the script wins, and any pause over 0.24 s inside a line is cut down.  

02. **Words drive the picture**

APRIL stamps on “April”, photo 1 lands on “Two”, photo 2 on “watchmakers”, the letters drop on “Haldorf”. Those times go to a file the animation reads.  


#### PROMPT — SCRIPT + VOICE

```text

Write a six-line founder story for a made-up 1951 watch brand, under 15 seconds read aloud. Generate each line three times with Chatterbox, pick the take whose Whisper text matches best, and save the start time of every word so the animation can hit them.


```

### Page 4

STEP 02 / 11  ·  FLOW  

#### Eleven photos, one empty wall.  


![Embedded image from page 4](assets/image-0008.webp)


![Embedded image from page 4](assets/image-0009.webp)


![THE WALL](assets/image-0010.webp)


*THE WALL*


![THE BENCH](assets/image-0013.webp)


*THE BENCH*


![Embedded image from page 4](assets/image-0011.webp)


![Embedded image from page 4](assets/image-0012.webp)


![Embedded image from page 4](assets/image-0014.webp)


![Embedded image from page 4](assets/image-0015.webp)


![FOUNDER 1](assets/image-0016.webp)


*FOUNDER 1*


![FOUNDER 2](assets/image-0017.webp)


*FOUNDER 2*


![THE WATCH](assets/image-0018.webp)


*THE WATCH*

01. **Ask for the gap**

The wall prompt asks for shelves left and right and a bare middle third. That is where APRIL is painted and the photos land.  

02. **Spell the name**

All six storefront signs say HALDORF. Each one was checked letter by letter before use.  


#### PROMPT — FLOW

```text

Landscape 16:9. Straight-on photo of the back wall of a 1950s watchmaker’s basement: old bricks painted bottle green, worn. Dark shelves of clocks and tools on the left and right thirds. The middle third is empty bricks: no objects, no text. Warm lamp from above.


```

### Page 5

STEP 03 / 11  ·  3D  

#### A real camera through two photos.  

THE CAMERA FROM THE SIDE: WALL ON THE RIGHT, BENCH BELOW  


![Vector figure from page 5](assets/diagram-page-005-02.webp)

top-down  

wall  

0.6 s, pulled back  

0 s, close  

push in  

dive  

bench  

start end where it looks  


![0.45 S](assets/image-0019.webp)


*0.45 S*


![4.3 S PUSH](assets/image-0020.webp)


*4.3 S PUSH*


![5.6 S TILT](assets/image-0021.webp)


*5.6 S TILT*


![7.4 S TOP-DOWN](assets/image-0022.webp)


*7.4 S TOP-DOWN*

01. **Photos become planes**

The wall is a 4 m plane, the bench a 2.4 m plane seen from above. A pinhole camera projects each one with a homography, so moving the camera changes the perspective.  

02. **Keys, not tweens**

Eleven position keys and nine angle keys run through PCHIP, which never overshoots.  

03. **Focus from real depth**

Blur per pixel comes from the true distance to the plane. The lens opens in the tilt, so the bench rises out of soft focus.

### Page 6

STEP 04 / 11  ·  PAPERS  

#### A paper is a mesh.  


![THE FRAME](assets/image-0023.webp)


*THE FRAME*


![ITS 10 X 12 MESH](assets/image-0024.webp)


*ITS 10 X 12 MESH*


![THE BACK](assets/image-0025.webp)


*THE BACK*

01. **A grid, not a picture**

Each photo is a 10 x 12 grid of points, the drafting sheet 16 x 10. Skia draws the print onto the grid, so the paper can bend and flip.  

02. **Two faces**

When the grid is seen from behind, the back is drawn: plain paper with “E.H. Zurich ’51” in pencil.  

03. **Light and shadow**

Every cell is shaded by its angle to the lamp. A soft shadow falls on the wall or the bench and gets sharper as the paper gets closer.  

Two traps.The back showed when the front should: the face is picked from the sign of the projected area. Fast papers went see-through in the motion blur, because the sub-frames were stacked on top of each other. Now the out-of-focus set is decided once per frame and the sub-frames are added up per sheet.

### Page 7

STEP 05 / 11  ·  FLIGHT  

#### Throw, flip, slap, breathe.  


![Embedded image from page 7](assets/image-0026.webp)


![Embedded image from page 7](assets/image-0027.webp)


![Embedded image from page 7](assets/image-0028.webp)


![Embedded image from page 7](assets/image-0029.webp)


![1.84 S](assets/image-0030.webp)


*1.84 S*


![1.96 S](assets/image-0031.webp)


*1.96 S*


![2.08 S](assets/image-0032.webp)


*2.08 S*


![2.20 S](assets/image-0033.webp)


*2.20 S*

2.30 S LANDS  

2.42 S  

2.60 S  

2.90 S  

PHOTO 1, FROM THE THROW TO REST  

slaps onto the wall  

turn  

bend  

1.78 s
3.15 s
flip angle
bend, then the flap  

01. **Thrown, not slid**

Each photo flies on a curve from below the frame and turns about one and a quarter  

times, slowing down as it reaches the wall.  

02. **Bend from the push**

A spring at 3 Hz bends the paper by how hard its path pushes on it, so it cups on the  

turns and flattens as it slows.  

03. **Then it lives**

It slaps on, tape lands on its top edge 0.13 s later, the bottom flaps and settles, and a  

slow draft keeps the corners moving.

### Page 8

STEP 06 / 11  ·  DESK  

#### The bench: a sheet, tape, letters.  


![Embedded image from page 8](assets/image-0034.webp)


![Embedded image from page 8](assets/image-0035.webp)


![Embedded image from page 8](assets/image-0036.webp)


![Embedded image from page 8](assets/image-0037.webp)


![FALLING](assets/image-0022.webp)


*FALLING*


![ROCKING](assets/image-0038.webp)


*ROCKING*


![GLIDING](assets/image-0039.webp)


*GLIDING*


![LANDED](assets/image-0040.webp)


*LANDED*

**NAMES**  

**HAL**  

**HALDOR**  

**HALDORF**  

01. **A falling leaf**

The drafting sheet sways, rocks and turns on the way down, glides on a cushion of air and its corners drop last.  

02. **Tape and pencil**

Four strips of tape drop on the corners 55 ms apart. The names are written in pencil and HAL and DORF are underlined on the word “names”. A watch calibre draws itself over 1.9 s.  

03. **Card letters**

Seven thick cut-out letters drop 58 ms apart on “Haldorf”, each with a small spin and a knock when it lands.  


#### PROMPT — THE BENCH

```text

Drop my drafting sheet onto the bench like a falling leaf: sway, rock, a glide on air, corners land last. Then four tapes on its corners, the founders’ names in pencil, and the brand name in thick card letters dropping one by one on the spoken word.


```

### Page 9

STEP 07 / 11  ·  THE BURST  

#### Dive, flash, six storefronts.  


![Embedded image from page 9](assets/image-0041.webp)


![Embedded image from page 9](assets/image-0042.webp)


![Embedded image from page 9](assets/image-0043.webp)


![Embedded image from page 9](assets/image-0044.webp)


![DIVE](assets/image-0045.webp)


*DIVE*


![BLUR](assets/image-0046.webp)


*BLUR*


![FLASH](assets/image-0047.webp)


*FLASH*


![STOREFRONT 1](assets/image-0048.webp)


*STOREFRONT 1*


![2](assets/image-0049.webp)


*2*


![3](assets/image-0050.webp)


*3*


![4](assets/image-0051.webp)


*4*

5  


![MADE WITH CLAUDE](assets/image-0052.webp)


*MADE WITH CLAUDE*

**WHITE IN**  

**THE WATCH**  

**THE CARD**  

01. **Dive into the paper**

The camera drops toward the sheet while a radial blur grows and white comes in. The  

flash lands on the downbeat.  

02. **One storefront per beat**

At 128 BPM each shop gets 0.47 s. Each one eases from 120% to 107%, drifts the  

other way to the last, and blends two frames into the next.  

03. **The watch**

A white ramp, a light sweep across the glass, then the letters of HALDORF rise one by  

one.

### Page 10

STEP 08 / 11  ·  THE ROOM  

#### A laptop the screen lights.  


![DARK ROOM](assets/image-0053.webp)


*DARK ROOM*


![ONE PATCH LIT](assets/image-0054.webp)


*ONE PATCH LIT*


![ALL EIGHT](assets/image-0055.webp)


*ALL EIGHT*


![THE MIX](assets/image-0056.webp)


*THE MIX*

01. **Only the laptop**

Blender renders one 16-inch laptop on a dark desk, low and close, with warm bulbs far  

behind as bokeh.  

02. **The screen is the light**

One pass with the screen off, plus eight with one patch of the screen glowing white.  

Every frame mixes them by the colour of that patch of the story.  

03. **A phone in a hand**

Tight on the screen at first, then 17% wider, with slow sways and a faint tremor. The  

hook and Comment CLAUDE sit above the lid from frame one.  


#### PROMPT — THE ROOM

```text

In Blender, render a 16-inch laptop on a dark desk at night, low and close, bulbs far behind. Save linear passes: the room with the screen off, and eight passes with one screen patch glowing white. Relight every frame from my video’s colours and add a hand-held drift.


```

### Page 11

STEP 09 / 11  ·  SOUND  

#### A sound for every paper move.  

70. **SOUND EFFECTS ON THE** PICTURE, THE SCORE UNDERNEATH


![Vector figure from page 11](assets/diagram-page-011-03.webp)

flash watch  

voice  

paper  

pencil  

hits  

air  

shutter  

music  

0 s
16.3 s  

01. **One grid**

The score is 128 BPM in D minor, counted from the flash. A watch tick-tock plays the hi-hat from frame one to the end, so the clock never stops.  

02. **Flutter from the flip**

The flutter of each photo is made from its real turning speed: louder when it spins fast, a flap each time it faces the camera. Then a slap, a low thump and tape.  

03. **Under the voice**

Pencil, card letters, a shutter per storefront, a deep hit on the watch. Every effect stays at least 8 dB under the voice.  


#### PROMPT — SOUND

```text

Score my edit at 128 BPM from the flash, with a watch tick as the hi-hat. Then give every paper its own sound: a flutter made from its turning speed, a slap and a thump where it lands, tape, pencil, letter knocks. Keep every effect 8 dB under the voice.


```

### Page 12

STEP 10 / 11  ·  TRIALS  

#### Five looks, one file.  


![Embedded image from page 12](assets/image-0057.webp)


![Embedded image from page 12](assets/image-0058.webp)


![Embedded image from page 12](assets/image-0059.webp)


![GREEN](assets/image-0060.webp)


*GREEN*


![A OXBLOOD](assets/image-0061.webp)


*A OXBLOOD*


![B NAVY](assets/image-0062.webp)


*B NAVY*


![C BLACK](assets/image-0063.webp)


*C BLACK*


![D PLUM](assets/image-0065.webp)


*D PLUM*


![E WHITE](assets/image-0067.webp)


*E WHITE*


![01. A palette per trial](assets/image-0064.webp)


*01. A palette per trial*


![Embedded image from page 12](assets/image-0066.webp)


![Embedded image from page 12](assets/image-0068.webp)

One small file holds a palette per look: wall, watch, letters, drafting sheet, label tape,  

APRIL paint, end card, camera angle, bulbs and the hook. Voice, timing and mix stay  

the same.  

02. **Repaint, don’t regenerate**

The wall and the watch are recoloured in LAB: the green is turned to the new colour,  

the brick texture and the lamp’s warm light are kept. No new images.  

Two fixes.The higher cameras lifted the bulbs behind the text, so they were lowered by 14–20 cm. Navy letters vanished on the blue blueprint, so that look got white letters.

### Page 13

STEP 11 / 11  ·  PICTURE + SOUND  

#### The QA pass, frame by frame.  

CHANGE FROM EACH FRAME TO THE NEXT, LAPTOP SCREEN, 979 FRAMES  

50  

25  

0  

0 s 4 s 8 s 12 s 16 s  

a landing, the flash, a cut pull back · tilt · dive  

Every jump sits on a landing, the flash or a storefront cut. The slow hills are the camera moves.  

Every frame of the 3D part checked for a black frame or a see-through paper.  

Whisper hears every word of the voice over the full mix.  

979 frames at 60 fps, −14.0 LUFS, true peak −2.7 dBTP, all five trials the same length.  


#### PROMPT — COPY INTO CLAUDE

```text

Compare every frame of the render with the next and list every jump that isn’t a landing, the flash or a planned cut. Then show me a contact sheet, one still every 0.4 seconds.


```

### Page 14

**RUN IT ALL WITH CLAUDE**  

#### One prompt. Then rounds of fixes.  

WithClaude Codethe work happens on your computer: Python, skia, Blender and ffmpeg. That’s how the reel in this guide was made, with no footage and no AI video. You still look at the stills and ask for fixes.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion designer.
1. Six-line story, voice, word times.
2. Flow photos: a wall, a bench, props.
3. A 3D camera through them.
4. Papers as meshes that fly and land.
5. A sound for every paper move.
6. A laptop in a dark room, relit.
7. Five palettes from one file. QA.

[attach your brand story]


```
