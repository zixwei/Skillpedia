---
title: "Rooms that tell the time"
category: "video-editing"
subcategory: "raw-to-finished-edits"
original_pages: 15
promotional_pages_excluded: 2
embedded_images_extracted: 31
vector_figure_crops: 2
---

# Rooms that tell the time

> Video editing & reels / raw to finished edits

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### Rooms that tell the time.  

How the reel you just watched was made: two silent 360p AI clips of a man, three concrete rooms built in Blender with clocks that really tell the time, and a 20-second story edit playing on a monitor. With the prompts.  


![The edit inside](assets/image-0001.webp)


*The edit inside*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 19.5 seconds. Two clips, three rooms.  


![THE EDIT IN THE PLAYER THE REEL YOU SAW](assets/image-0003.webp)


*THE EDIT IN THE PLAYER THE REEL YOU SAW*


![Embedded image from page 2](assets/image-0004.webp)

01. **Two 8-second Google Flow clips, only in 360p. He never says a word.**

02. **“I log off at noon” in eight scenes, told with word boxes and rolling numbers.**

03. **A study, a meeting room and a roof terrace from Python. Every clock tells the time.**

04. **A sunlit room around the monitor. A morning groove and 217 sounds.**

### Page 3

STEP 01 / 10  ·  THE CLIPS  

#### Two clips, only 360p.  

He was made in Google Flow: one picture first, then two 8-second videos from it. They came back at 360p, so before anything else they go through an AI upscale.  


![AS IT CAME: 360P, SCALED UP](assets/image-0005.webp)


*AS IT CAME: 360P, SCALED UP*


![AFTER THE ESRGAN PASS](assets/image-0006.webp)


*AFTER THE ESRGAN PASS*


#### PROMPT — GOOGLE FLOW, THE PICTURE

```text

Photorealistic still, vertical 9:16. A calm man in his mid-30s, short beard, thin gold round glasses, a cream turtleneck under a charcoal suit, in a walnut lounge chair. Behind him a bright loft with pale concrete walls, a steel-framed window, an olive tree. Plain wall above his head. A distinctive, ordinary face, not resembling any celebrity.


```


#### PROMPT — GOOGLE FLOW, THE VIDEO

```text

Static locked-off tripod shot, no camera movement. He does not speak, his lips stay closed. He turns toward the window, then slowly back to the lens with a confident look. Natural blinks. No text on screen. Audio: soft, quiet ambient room tone.

Low-res clip?Real-ESRGAN (x4) blended 62 % with a plain resize keeps skin texture without the plastic look. Then 60 fps by frame interpolation.


```

### Page 4

STEP 02 / 10  ·  THE STORY  

#### A story in eight scenes.  

The brief is one line: I log off at noon and earn the same. Three rules, each in a room of its own, and nothing stays longer than 3.4 seconds.  


![Vector figure from page 4](assets/diagram-page-004-01.webp)

**12:00 20h three Study 1 Busy Meet 2 Roof 3 Off**  

12:00  

clock wipe  

Focus on  

dialog  

card  

60h  

clock spin  

bars swap  

whip  

ring  

cover  

band  

Decline  

0 s
19.5 s
his shots
3D rooms  

01. **His shots carry the hook**

Wide, close, wide: the camera is a crop of the upscaled clip, so one 8-second take gives a pull-back, a close-up and a medium shot.  

02. **A room for every rule**

Deep work in the study, short meetings in the meeting room, saying no on the roof. The number is the first thing you see in each.  


#### PROMPT — COPY INTO CLAUDE

```text

Cut my two clips into a 20-second story reel at 60 fps: I log off at noon, same income, three rules. 12:00 behind his head, 60h rolling down to 20h. Each rule gets its own room with a clock: a study, a meeting room, a roof terrace at dusk. Yellow accent.


```

### Page 5

STEP 03 / 10  ·  THE EDIT  

#### Numbers that roll.  


![HIS MATTE](assets/image-0007.webp)


*HIS MATTE*


![12:00 GOES UNDER IT](assets/image-0008.webp)


*12:00 GOES UNDER IT*

01. **An odometer, not a fade**

06:00 rises behind his head, then the hours roll up to 12:00 like a counter: each digit is a strip of 0 to 9 that slides, with a little blur at speed and a clock tick on every step.  

02. **Ink on concrete**

White type got lost on his cream turtleneck, so the big numbers are near-black Bodoni on the wall above him. His matte keeps him in front.  


#### PROMPT — COPY INTO CLAUDE

```text

Scene 1: 06:00 rises behind his head in Bodoni Moda, then the hours roll up to 12:00 like an odometer (each digit a strip of 0 to 9, motion blur at speed). Use his matte so his head covers the number. A clock tick on every digit step.


```

### Page 6

STEP 04 / 10  ·  THE 3D SETS  

#### Three rooms from Python.  


![THE STUDY](assets/image-0009.webp)


*THE STUDY*


![THE MEETING ROOM](assets/image-0010.webp)


*THE MEETING ROOM*


![THE ROOF AT DUSK](assets/image-0011.webp)


*THE ROOF AT DUSK*

01. **Built, not downloaded**

Concrete walls and floors from scanned Poly Haven textures, a walnut desk, a steel window grid, a slatted wall, an olive tree, bulbs strung over a parapet.  

02. **One still per shot**

Each shot is a single 1080 × 1920 render. The camera moves are smooth 2D pushes on that still, so a move costs nothing to change.  


#### PROMPT — COPY INTO CLAUDE

```text

In Blender from Python, build three rooms: a concrete study with a walnut desk, a display and a wall clock, sun through a steel-grid window; a meeting room with a slatted wall, a TV and a clock; a roof terrace at dusk with an olive tree and string lights. One 9:16 still per shot.


```

### Page 7

STEP 05 / 10  ·  THE CLOCKS  

#### Clocks that tell the time.  


![RENDERED, BLANK FACE](assets/image-0012.webp)


*RENDERED, BLANK FACE*


![THE UV PASS](assets/image-0013.webp)


*THE UV PASS*


![ANY TIME, DRAWN IN](assets/image-0014.webp)


*ANY TIME, DRAWN IN*

01. **Render the face as coordinates**

One more pass paints each clock face and each screen with its own coordinates: red across, green down. Any dial or picture can then be laid on it, frame by frame, with no new render.  

02. **Keep the room’s light**

The drawn dial is multiplied by the light that fell on the blank face, so the window’s shadow still crosses the numbers.  

03. **Time that means something**

The study clock spins from 6:00 to 10:00 while the screen types “deep work before 10.” The meeting clock fills a yellow 15-minute wedge.  


#### PROMPT — COPY INTO CLAUDE

```text

Render a UV pass of each clock face and each screen. In Python, draw a railway dial for every frame (hours, minutes, a yellow seconds hand), map it onto the face through the UV pass, and multiply it by the render’s light so the shadows stay.


```

### Page 8

STEP 06 / 10  ·  THE EDIT  

#### Word boxes, glass numbers.  


![WORD BOXES](assets/image-0015.webp)


*WORD BOXES*


![2 + A DIALOG](assets/image-0016.webp)


*2 + A DIALOG*


![3 + THREE DECLINES](assets/image-0017.webp)


*3 + THREE DECLINES*

01. **Every word in a box**

Each box wipes open from the left and its word slides up inside, 0.08 s after the last. The key word gets the yellow box: noon., income., productive.  

02. **Glass numbers in the rooms**

1, 2 and 3 are frosted glass with a bright edge and a soft shadow. Notifications fold into “4 silenced”, a dialog asks “Could this be an email?”, three requests get declined.  

**THE LOOK**  

TYPE Bodoni Moda for the big words, General Sans for boxes and cards, DM Mono  

COLOUR signal yellow 255, 204, 26, near-black ink, concrete grey  

ENTER grow out of a blur on a quint ease; nothing fades out before a cut

### Page 9

STEP 07 / 10  ·  THE CUTS  

#### Real transitions.  


![PUSH](assets/image-0018.webp)


*PUSH*


![PUSH UP](assets/image-0019.webp)


*PUSH UP*


![CLOCK](assets/image-0020.webp)


*CLOCK*


![COVER](assets/image-0021.webp)


*COVER*


![BAND](assets/image-0022.webp)


*BAND*


![WHIP](assets/image-0023.webp)


*WHIP*

01. **Both shots on screen**

Every cut is a 0.4 s move where the old shot and the new one are both visible: a push left, up or down, a cover that slides over with a shadow on its edge, a yellow diagonal band, a whip pan.  

02. **A short shutter**

Motion blur only while the move is fast. No zoom blur: on the first cut it read as a mistake, not a transition.  

03. **Into the study: a clock wipe**

A yellow hand sweeps round like a clock and reveals the study, its camera already moving.  


#### PROMPT — COPY INTO CLAUDE

```text

Transitions: every cut 0.4 s with both shots on screen. Push left, up and down, a cover with an edge shadow, a yellow diagonal band, a whip pan, and a clock-hand wipe into the first room. Short motion blur, no zoom blur, never the same one twice in a row.


```

### Page 10

STEP 08 / 10  ·  THE ROOM  

#### The room, in the morning.  


![SUN PASS](assets/image-0024.webp)


*SUN PASS*


![SKY PASS](assets/image-0025.webp)


*SKY PASS*


![MIXED](assets/image-0026.webp)


*MIXED*


![WITH THE REEL](assets/image-0027.webp)


*WITH THE REEL*

01. **Light as separate passes**

The room around the monitor was rendered once per light: sun, sky, screen. Python mixes them in any colours: a warm low sun through the window grid, a cool sky fill, no new render.  

02. **The screen lights the room**

Every frame, the brightness of what’s playing sets how much the screen pass adds, so the desk catches the edit.  


#### PROMPT — COPY INTO CLAUDE

```text

Build a room around my monitor: a concrete wall, a walnut desk, a yellow arm lamp, an olive tree on books, morning sun through a steel-grid window. Render each light as its own pass, mix them in Python, and light the room from the screen frame by frame.


```

### Page 11

STEP 09 / 10  ·  THE SOUND  

#### A groove and every tick.  

01. **Our own groove**

100 BPM in D: Dmaj9, Bm11, Gmaj9, A7sus. Soft electric piano, a marimba arpeggio, sub bass, kick, rim and shaker. Muffled until the first cut, then it opens up.  

02. **Clock ticks are the motif**

A tick for every step of a rolling digit, a crown winding under the clock wipe, 32 ticks that slow down as the study clock lands on 10:00.  

03. **No pops**

Whooshes follow the push direction, a soft thud when each shot lands, details lower still, −14 LUFS.  

THE SOUND MAP: 217 SOUNDS AND A GROOVE IN 19.5 S  

**S1 S2 S3 S4 S5 S6 S7 S8**  


![Vector figure from page 11](assets/diagram-page-011-02.webp)

**MOVES**  

**HITS**  

**POPS**  

**KEYS**  

**CLICKS**  

**CLOCK**  

**CHORDS Dmaj9 Bm11 Gmaj9 A7sus Dmaj9 Bm11 Gmaj9 A7sus D**  

**MIX**

### Page 12

STEP 10 / 10  ·  PICTURE + SOUND  


![The QA pass before](assets/image-0029.webp)


*The QA pass before*

#### you post.  


![EVERY SCENE, CHECKED ON A CONTACT SHEET](assets/image-0028.webp)


*EVERY SCENE, CHECKED ON A CONTACT SHEET*


![Embedded image from page 12](assets/image-0030.webp)


![Embedded image from page 12](assets/image-0031.webp)

No word over his face; the big numbers stay behind his head in every frame.  

Every caption stays until its shot leaves. Nothing fades out before a cut.  

Typing on the screens ends before the cut.  

The clock hands land on the hour; the seconds hand never jumps.  

1170 frames at 60 fps, −14 LUFS, phone copy under 25 MB.  

The contact sheets caught three things: a study camera that froze under the wipe, a seconds hand that jumped, and cuts that read as blur. Each one was fixed in the next round.

### Page 13

**RUN IT ALL WITH CLAUDE**  

#### One prompt. Then rounds of fixes.  

WithClaude Codethe work happens on your computer: Python, OpenCV, Blender, ffmpeg. That’s how the reel in this guide was made. This prompt starts it. You still look at the frames and ask for fixes.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion designer. Attached: two clips of a person.
1. Upscale, then a 20 s story reel at 60 fps: [your story].
2. A big number behind their head (matte) that rolls.
3. Blender: three rooms with clocks, one still per shot.
4. UV passes of the clocks and screens; draw the time in.
5. Word-box captions, frosted numbers. Accent [colour].
6. Real transitions, both shots on screen. Then a monitor.
7. A groove + a sound per event, -14 LUFS. Sheet first.

[attach the clips + your story]


```
