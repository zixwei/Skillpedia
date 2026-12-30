---
title: "A motion reel on a curved monitor"
category: "video-editing"
subcategory: "short-form-reels"
original_pages: 15
promotional_pages_excluded: 2
embedded_images_extracted: 45
vector_figure_crops: 1
---

# A motion reel on a curved monitor

> Video editing & reels / short form reels

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### Motion design on a curved screen, in a dark room.  

How the reel you just watched was made: a motion film drawn in code and cut on the track, a curved ultrawide that lights the room, and the screen mirrored in the desk. No footage, no After Effects. With the prompts.  


![SCENE 3, ON THE SCREEN](assets/image-0001.webp)


*SCENE 3, ON THE SCREEN*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 14 seconds. Nine scenes, five versions.  


![A](assets/image-0003.webp)


*A*


![B](assets/image-0004.webp)


*B*


![C](assets/image-0005.webp)


*C*


![D](assets/image-0006.webp)


*D*


![E](assets/image-0007.webp)


*E*

A motion film on the screen: boot line, wordmark, a 3D wave, four words, a dashboard, particles, an export card, blobs and an end card, every cut on the track.  

**01**  

02. **A curved ultrawide on a lacquer desk, built once in Blender. No camera, no footage, no AI video.**

03. **The screen lights the room and shows up in the desk, frame by frame, in Python.**

04. **Five trial versions from one film, 865 frames at 60 fps, −14 LUFS.**

### Page 3

STEP 01 / 10  ·  THE RHYTHM  

#### Pick the track, then cut to it.  

The music comes first. Its quiet intro carries the boot scene, the drop lands on the first big transition, and every scene change after it sits on a beat or a hit.  

THE TRACK FIRST: 76 BPM, DROP AT 3.1 S, 11 CUTS ON IT  


![Vector figure from page 3](assets/diagram-page-003-01.webp)

**boot wordmark wave 4 words dashboard particles export blobs end**  

film  

drop  

music  

0 s
14.4 s
a cut
a beat
loudness  

01. **Cuts from the waveform**

Measure the track’s beats and loud hits, then write the cut list in seconds before drawing anything.  

02. **Fast words, slow scenes**

Four words get 0.3–0.4 s each, right after the drop. The dashboard and the export card get 1.7 s, because they tell a small story.  


#### PROMPT — THE CUT LIST

```text

Here is my track [music.wav]. Find the tempo, the beats, the drop and the loudest hits. Give me a cut list for a 14-second motion film: a quiet intro scene, a big reveal on the drop, four quick word cuts, then longer scenes on the bars.


```

### Page 4

STEP 02 / 10  ·  THE SCREEN FILM  

#### Nine scenes, drawn in code.  


![1 · BOOT LINE](assets/image-0008.webp)


*1 · BOOT LINE*


![2 · WORDMARK](assets/image-0009.webp)


*2 · WORDMARK*


![3 · 3D WAVE](assets/image-0010.webp)


*3 · 3D WAVE*


![4A · ONE WORD](assets/image-0011.webp)


*4A · ONE WORD*


![4B · ECHO ROWS](assets/image-0012.webp)


*4B · ECHO ROWS*


![4C · GLITCH](assets/image-0013.webp)


*4C · GLITCH*


![4D · SERIF](assets/image-0014.webp)


*4D · SERIF*


![5 · DASHBOARD](assets/image-0015.webp)


*5 · DASHBOARD*


![6 · PARTICLES](assets/image-0016.webp)


*6 · PARTICLES*


![7 · EXPORT CARD](assets/image-0017.webp)


*7 · EXPORT CARD*


![8 · BLOBS](assets/image-0018.webp)


*8 · BLOBS*


![9 · END CARD](assets/image-0019.webp)


*9 · END CARD*

01. **One canvas, one width**

Every scene is drawn at 2150 x 900, the monitor’s exact 21:9 shape, so nothing is stretched on the curve.  

02. **Shapes, not stock**

The tiles, particles, chart, card and blobs are paths and numpy maths in skia. Nothing to license, everything sharp.  


#### PROMPT — THE FILM

```text

Draw a 14-second motion film at 2150 x 900 in skia, one function per scene, on my cut list: a dot that stretches into a line, a wordmark whose letters rise, a 3D tile wave with a floating logo, four kinetic words, a counting dashboard, a particle field, an export card with a cursor, metaballs, an end card. Show me one still per scene first.


```

### Page 5

STEP 03 / 10  ·  THE JOINS  

#### Transitions that carry the cut.  


![Embedded image from page 5](assets/image-0020.webp)


![8.2 S · PIXELS FLIP TO PARTICLES](assets/image-0021.webp)


*8.2 S · PIXELS FLIP TO PARTICLES*


![3.3 S · A HOLE OPENS INTO THE WAVE](assets/image-0022.webp)


*3.3 S · A HOLE OPENS INTO THE WAVE*


![13.05 S · THE LAST DOT OPENS AN IRIS](assets/image-0023.webp)


*13.05 S · THE LAST DOT OPENS AN IRIS*

9.6 S · PARTICLES SETTLE INTO RINGS  

01. **The next scene is already there**

Inside the hole and the iris the next scene is drawn live, with a soft dark rim, so the cut reads as one camera move.  

02. **Hard cuts on the hits**

The four words cut hard. On a loud beat a hard cut feels intended, while a fade would feel late.  

Keep a thread.The orange dot opens the film, comes back as the last blob and ends next to the wordmark. One shape ties nine scenes together.

### Page 6

STEP 04 / 10  ·  THE ROOM  

#### A curved monitor, a lacquer desk.  


![THE ROOM ALONE](assets/image-0024.webp)


*THE ROOM ALONE*


![WHERE EACH PIXEL GOES](assets/image-0025.webp)


*WHERE EACH PIXEL GOES*


![VERSION D](assets/image-0026.webp)


*VERSION D*

01. **A real curve**

The panel is an arc mesh with a 1500 mm radius (34", 21:9) or 1000 mm (49", 32:9). Its UV map tells the comp where every content pixel lands.  

02. **Dark on purpose**

One faint practical and a bias LED behind the monitor. Everything else in the room will come from the screen.  

03. **Level camera**

No tilt, only a lens shift, so vertical lines stay vertical and the panel isn’t keystoned.  


#### PROMPT — THE ROOM

```text

In Blender, build a dark desk: a curved 34-inch 21:9 monitor (1500R, UV-mapped panel), a glossy black lacquer desk, a dark keyboard and mouse, a dim bias light behind the screen. Level camera, lens shift to put the monitor in the upper third of a 9:16 frame.


```

### Page 7

STEP 05 / 10  ·  RELIGHTING  

#### The screen is the light.  


![ONE PATCH LIT](assets/image-0027.webp)


*ONE PATCH LIT*


![ALL PATCHES](assets/image-0028.webp)


*ALL PATCHES*


![TINTED BY THE FILM](assets/image-0029.webp)


*TINTED BY THE FILM*

Light adds up. Render each patch of the screen glowing white once, then every frame multiply each pass by the average colour of that patch and sum them.  

6. **X 2 PATCHES AT 2.4 S**

mean colour x its light pass  

01. **Blender once, Python per frame**

16 renders per room take about four minutes. After that each frame relights in a fraction of a second, so an orange scene paints the desk orange and a blue card turns it blue.  


#### PROMPT — RELIGHT

```text

Render the room once per screen patch (6 x 2), each patch glowing white and the rest of the screen off. Every frame, take the mean colour of each patch of my film and add up the passes weighted by it.


```

### Page 8

STEP 06 / 10  ·  THE REFLECTION  

#### The desk as a mirror.  


![MIRROR MAP](assets/image-0030.webp)


*MIRROR MAP*


![HOW STRONG](assets/image-0031.webp)


*HOW STRONG*


![THE FILM IN THE DESK](assets/image-0032.webp)


*THE FILM IN THE DESK*

01. **Two passes, any film**

Render the desk once as a perfect mirror that sees the screen’s UV colours, and once with the real lacquer. The first says where to look, the second how bright.  

02. **Softer than the screen**

The reflection samples a smaller, blurred copy of the frame, so it reads as lacquer, not glass.  

03. **Two lobes**

The sharp coat is this reflection. The broad sheen stays in the light passes from step 5.

### Page 9

STEP 07 / 10  ·  THE COMP  

#### Built up layer by layer.  


![1 · ROOM](assets/image-0033.webp)


*1 · ROOM*


![2 · PANEL](assets/image-0034.webp)


*2 · PANEL*


![3 · LIGHT](assets/image-0035.webp)


*3 · LIGHT*


![4 · MIRROR](assets/image-0036.webp)


*4 · MIRROR*


![5 · FINAL](assets/image-0037.webp)


*5 · FINAL*

**WHAT THE LAST LAYER ADDS**  

BLOOM a soft glow from the bright parts of the screen only  

TONE a gentle shoulder so white cards don’t clip flat  

PUSH a slow 5.5% push-in towards the screen over the whole reel  

GRAIN a light grain, so dark gradients never band  

Drop the screen from its own light.The light passes also see the glowing panel. Leave it in and the film looks washed out, so it is masked out before the panel goes on top.

### Page 10

STEP 08 / 10  ·  VARIANTS  

#### Five versions for trial reels.  

ONE FILM, FIVE LOOKS: PALETTE · MONITOR · ANGLE · HOOK  

**A “Claude just became a motion designer”**  

34" 1500R, from the left  ·  ONE / PROMPT / ZERO / keyframes.  

**B “I didn't touch a single keyframe”**  

34", from the right  ·  TYPE / IT. / WATCH / it move.  

**C “This whole animation is one prompt”**  

49" 32:9, wide shot  ·  ONE / LINE. / FULL / animation.  

**D “Motion designers aren't ready for this”**  

34", hard angle, warm room  ·  IDEA / TO / MOTION / in seconds.  

**E “Opus 5.5 animates better than me”**  

34", low from the right  ·  JUST / ASK. / IT / moves.  


![Embedded image from page 10](assets/image-0038.webp)


![01. Same timing, new look](assets/image-0039.webp)


*01. Same timing, new look*


![Embedded image from page 10](assets/image-0040.webp)


![Embedded image from page 10](assets/image-0041.webp)


![Embedded image from page 10](assets/image-0042.webp)

The cuts and the track stay. Each version changes the palette, the words on screen, the room, the monitor, the angle and the hook.  


#### PROMPT — VARIANTS

```text

Make five versions of this reel for trial posts. Keep the timing and the track. Change per version: the palette, the four words, the room colour, the camera angle and the hook line.


```

### Page 11

STEP 09 / 10  ·  TEXT  

#### The hook on top, the CTA from frame one.  


![FRAME ONE](assets/image-0043.webp)


*FRAME ONE*


![VERSION E](assets/image-0044.webp)


*VERSION E*


![VERSION C](assets/image-0045.webp)


*VERSION C*

01. **Above the screen, never on it**

The hook and “Comment CLAUDE” sit in the dark above the monitor, about 40 px over its top edge, measured from the room’s scene file.  

02. **There from the first frame**

The first frame is also the cover. The call to comment is already there, with no fade in.  

03. **Check every room**

Where the far corner of the monitor sits high, the camera moves down until the text has its own space.

### Page 12

STEP 10 / 10  ·  PICTURE + SOUND  

#### The QA pass, frame by frame.  

CHANGE FROM EACH FRAME TO THE NEXT, ALL 865 FRAMES (0-255)  

40  

20  

0  

0 s 2 s 4 s 6 s 8 s 10 s 12 s 14 s  

a cut on the beat hole · pixels · iris  

Every jump sits on a planned cut or inside the hole, the pixel flip or the iris. Nothing in between.  

Every scene checked as a still: no half-drawn card, no text over the bezel, no clipped white.  

The track starts on frame one and the last hit lands on the end card.  

865 frames at 60 fps, −14 LUFS, true peak −1.3 dBTP.  


#### PROMPT — COPY INTO CLAUDE

```text

Compare every frame of the render with the next and list every jump that isn’t on a cut. Then show me a contact sheet, one still every half second.


```

### Page 13

**RUN IT ALL WITH CLAUDE**  

#### One prompt. Then rounds of fixes.  

WithClaude Codethe work happens on your computer: Python, skia, Blender and ffmpeg. That’s how the reel in this guide was made, with no footage and no AI video. You still look at the stills and ask for fixes.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion designer.
1. Cut list from my track's beats.
2. Nine scenes in skia, 2150 x 900.3. A curved monitor on a lacquer desk
in Blender, rendered as passes.
4. Relight the room from the screen,
mirror it in the desk.
5. Hook + CTA above the screen.
6. Five versions, QA every frame.

[attach your track]


```
