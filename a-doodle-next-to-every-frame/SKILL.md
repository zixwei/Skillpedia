---
title: "A doodle next to every frame"
category: "motion-design"
subcategory: "typography-and-graphics"
original_pages: 15
promotional_pages_excluded: 2
embedded_images_extracted: 80
vector_figure_crops: 2
---

# A doodle next to every frame

> Motion design & graphics / typography and graphics

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A doodle next to every frame, all in code.  

How the reel you just watched was made: a pen sketch on the left, the finished app promo on the right, every cut on the track and every letter on a key click. No footage, no After Effects. With the prompts.  


![THE SKETCH FOR SCENE 2](assets/image-0001.webp)


*THE SKETCH FOR SCENE 2*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 15 seconds. Eleven scenes, eleven sketches.  


![SKY](assets/image-0003.webp)


*SKY*


![TITLE](assets/image-0004.webp)


*TITLE*


![DESKTOP](assets/image-0005.webp)


*DESKTOP*


![CALENDAR](assets/image-0006.webp)


*CALENDAR*


![BANNERS](assets/image-0007.webp)


*BANNERS*

A launch promo for a made-up plant app, Sprout: a sky of icons, a title, a pot, a desktop, a calendar, notifications and a closing title.  

**01**  

02. **Next to it, a pen sketch of each scene that swaps on the same frame as the cut.**

03. **Four images from Google Flow (sky, wallpaper, pot, icons). Everything else is shapes and text drawn in Python.**

**04.900 frames at 60 fps, cut on the track, −14 LUFS.**

### Page 3

STEP 01 / 10  ·  THE RHYTHM  

#### The cut list before any pixel.  

The track sets the edit. A piano chord changes eleven times in 15 seconds, so there are eleven scenes, and each one starts on its chord.  

THE TRACK FIRST: 11 CUTS, EACH ON A CHORD CHANGE  


![Vector figure from page 3](assets/diagram-page-003-01.webp)

**sky title pot desktop calendar text shelf banners your ___ end**  

film  

music  

0 s 15 s a cut a join loudness  

01. **Times to the frame**

The cuts sit at 1.5, 3.0, 4.0, 6.0, 7.5, 8.48, 9.48, 10.98, 12.48 and 13.98 s. Write them down first and build every scene into its slot.  

02. **Mostly hard cuts**

Only four joins move: a fade, a circle reveal, a push and a whip. The rest are hard cuts on the chord, which feels deliberate.  


#### PROMPT — THE CUT LIST

```text

Here is my track [music.wav]. Find every chord change and loud hit. Give me a cut list for a 15-second app promo: one scene per chord, the exact time of each cut, and which cuts should be a soft join instead of a hard cut.


```

### Page 4

STEP 02 / 10  ·  TYPING  

#### Every letter on a key click.  

THE FIRST 0.9 S: CLICKS IN THE DRUM STEM, LETTERS ON THEM  

**M e e t · S p r o u t**  

text  


![Vector figure from page 4](assets/diagram-page-004-02.webp)

drums  

0 s
0.9 s
a click
a letter appears  


![0.05 S](assets/image-0008.webp)


*0.05 S*


![0.20 S](assets/image-0009.webp)


*0.20 S*


![0.40 S](assets/image-0010.webp)


*0.40 S*


![0.70 S](assets/image-0011.webp)


*0.70 S*


![13.95 S](assets/image-0012.webp)


*13.95 S*

01. **Split the track**

Demucs splits the music into stems. The key clicks all end up in the drum stem, and librosa lists their onsets in seconds.  

02. **One onset, one letter**

“Meet Sprout” is 11 characters, so 11 clicks. The same goes for “your jungle”, which is typed and then deleted one click at a time.  


#### PROMPT — TYPING

```text

Split my track into stems with demucs. From the drum stem, list every click onset in seconds. Then type each word on screen so that every letter appears exactly on a click.


```

### Page 5

STEP 03 / 10  ·  FLOW  

#### Four images, cut out clean.  


![SKY](assets/image-0013.webp)


*SKY*


![WALLPAPER](assets/image-0014.webp)


*WALLPAPER*


![POT](assets/image-0015.webp)


*POT*


![ICON SHEET](assets/image-0016.webp)


*ICON SHEET*


![POT, CUT OUT](assets/image-0017.webp)


*POT, CUT OUT*


![NINE ICONS, CUT OUT](assets/image-0018.webp)


*NINE ICONS, CUT OUT*

01. **Ask for flat white**

Each prompt asks for a pure white background with no shadow. That makes the cut-out a maths problem, not a masking job.  

02. **Flood from the edge**

White areas that touch the border are background, and so are closed white holes over 400 px, like the gap in the watering can’s handle. Edges are cleaned so no white fringe is left.  


#### PROMPT — FLOW

```text

Make an image, square 1:1: a neat 3 by 3 grid of nine separate glossy 3D icons on a pure flat white background, soft pastel colours: a watering can, a water drop, a sun, a leaf, a cactus, a seed packet, a bell, a calendar page, a thermometer. No shadows, no text.


```

### Page 6

STEP 04 / 10  ·  THE MOTION  

#### Eleven scenes, one phone screen.  


![1 SKY](assets/image-0019.webp)


*1 SKY*


![2 TITLE](assets/image-0020.webp)


*2 TITLE*


![3 POT](assets/image-0021.webp)


*3 POT*


![4 DESKTOP](assets/image-0022.webp)


*4 DESKTOP*


![5 CALENDAR](assets/image-0023.webp)


*5 CALENDAR*


![6 TEXT](assets/image-0024.webp)


*6 TEXT*


![7 ZOOM OUT](assets/image-0025.webp)


*7 ZOOM OUT*


![8 SHELF](assets/image-0026.webp)


*8 SHELF*


![9 BANNERS](assets/image-0027.webp)


*9 BANNERS*


![10 YOUR ___](assets/image-0028.webp)


*10 YOUR ___*


![11 END](assets/image-0029.webp)


*11 END*

01. **Draw big, show small**

Every scene is drawn at 1080 x 1920 in skia and scaled into the panel, so text and lines stay sharp at any size.  

02. **UI from shapes**

The windows, calendar, events, dock and pills are rounded rectangles and text. A pill measures its words and grows with them as they are typed.  


#### PROMPT — THE SCENES

```text

Draw my app promo in skia at 1080 x 1920, one function per scene, on my cut list: icons on a sky, a big title, the pot drops in, a desktop with a document and a calendar, a chat, notifications, a closing title. Use my cut-outs. Show me one still per scene first.


```

### Page 7

STEP 05 / 10  ·  THE LEFT SIDE  

#### The sketch is code too.  


![1 SKY](assets/image-0030.webp)


*1 SKY*


![2 TITLE](assets/image-0031.webp)


*2 TITLE*


![3 POT](assets/image-0032.webp)


*3 POT*


![4 DESKTOP](assets/image-0033.webp)


*4 DESKTOP*


![5 CALENDAR](assets/image-0034.webp)


*5 CALENDAR*


![6 TEXT](assets/image-0035.webp)


*6 TEXT*


![7 ZOOM OUT](assets/image-0036.webp)


*7 ZOOM OUT*


![8 SHELF](assets/image-0037.webp)


*8 SHELF*


![9 BANNERS](assets/image-0038.webp)


*9 BANNERS*


![10 YOUR ___](assets/image-0039.webp)


*10 YOUR ___*


![11 END](assets/image-0040.webp)


*11 END*

01. **A shaky pen**

Every line is a polyline with three slow sine waves pushed along it, so no two strokes match. Boxes overshoot where they started, like a real pen.  

02. **Handwriting with weight**

A handwriting font plus a thin outline stroke, so it looks like a felt-tip pen rather than a typeface.  

03. **Swap on the cut**

Each sketch is drawn once, cached, and changes on the exact frame of the cut.

### Page 8

STEP 06 / 10  ·  TRANSITIONS  

#### Four joins that move.  


![Embedded image from page 8](assets/image-0041.webp)


![Embedded image from page 8](assets/image-0042.webp)


![Embedded image from page 8](assets/image-0043.webp)


![Embedded image from page 8](assets/image-0044.webp)


![Embedded image from page 8](assets/image-0045.webp)

**Fade**  

2.92–3.00 s  


![Embedded image from page 8](assets/image-0046.webp)


![Embedded image from page 8](assets/image-0047.webp)


![Embedded image from page 8](assets/image-0048.webp)


![Embedded image from page 8](assets/image-0049.webp)


![Embedded image from page 8](assets/image-0050.webp)

**Circle**  

4.02–4.16 s  


![Embedded image from page 8](assets/image-0051.webp)


![Embedded image from page 8](assets/image-0052.webp)


![Embedded image from page 8](assets/image-0053.webp)


![Embedded image from page 8](assets/image-0054.webp)


![Embedded image from page 8](assets/image-0055.webp)

**Push**  

5.86–6.00 s  


![Embedded image from page 8](assets/image-0056.webp)


![Embedded image from page 8](assets/image-0057.webp)


![Embedded image from page 8](assets/image-0058.webp)


![Embedded image from page 8](assets/image-0059.webp)


![Embedded image from page 8](assets/image-0060.webp)

**Whip**  

7.42–7.58 s  

Short and eased.Each join lasts 0.08–0.16 s with an ease-in-out. The push zooms the old scene 16% while the new one settles from 106%. The whip blurs vertically and fills cream behind, so no dark edge flashes.

### Page 9

STEP 07 / 10  ·  COLOUR  

#### One sky, six colours.  


![0.00 S](assets/image-0061.webp)


*0.00 S*


![0.28 S](assets/image-0062.webp)


*0.28 S*


![0.50 S](assets/image-0063.webp)


*0.50 S*


![0.68 S](assets/image-0064.webp)


*0.68 S*


![0.84 S](assets/image-0065.webp)


*0.84 S*


![1.00 S](assets/image-0066.webp)


*1.00 S*

01. **Rotate the hue, keep the clouds**

The opening sky turns peach, rose, violet and then blue in one second. It is one photo with its hue rotated. White clouds have no colour, so they stay white.  

02. **One way only**

The hue keyframes only ever go down (378° to 214°), so the sweep never jumps back.  

03. **Icons arrive in turns**

Six icons are there from the start. Eight more pop in between 0.30 and 0.92 s with a small overshoot.  


#### PROMPT — THE SKY

```text

Take my sky photo and sweep it from peach to rose to violet to blue in the first second by rotating the hue. The clouds must stay white. Float my icons over it and pop new ones in one by one.


```

### Page 10

STEP 08 / 10  ·  SMALL MOTION  

#### Notifications that take turns.  


![Embedded image from page 10](assets/image-0067.webp)


![Embedded image from page 10](assets/image-0068.webp)


![Embedded image from page 10](assets/image-0069.webp)


![Embedded image from page 10](assets/image-0070.webp)


![Embedded image from page 10](assets/image-0071.webp)


![Embedded image from page 10](assets/image-0072.webp)


![Embedded image from page 10](assets/image-0073.webp)


![Embedded image from page 10](assets/image-0074.webp)


![Embedded image from page 10](assets/image-0075.webp)


![Embedded image from page 10](assets/image-0076.webp)


![Embedded image from page 10](assets/image-0077.webp)


![Embedded image from page 10](assets/image-0029.webp)

01. **The next one waits below**

Each banner shows first, blurred and faint, under the current one. It then rises into the slot while the old one lifts 150 px and fades.  

02. **Glass, not grey**

The banner is the blurred sky with a white wash, a thin light edge and big text, so it still reads at panel size.  

03. **Words that change**

“your fern” becomes “shelf”, then “jungle”, which is selected and deleted, one key click per letter.

### Page 11

STEP 09 / 10  ·  LAYOUT  

#### The frame and the CTA.  


![FRAME ONE](assets/image-0078.webp)


*FRAME ONE*


![9.2 S](assets/image-0079.webp)


*9.2 S*


![THE END](assets/image-0080.webp)


*THE END*

01. **Two labels, two panels**

“Drawing” over the paper, the model name with a spark over the motion, all on a soft grey that is lighter in the middle.  

02. **CTA from frame one**

“Comment CLAUDE for the guide” sits under both panels for all 15 seconds, with CLAUDE in pink. Frame one is also the cover.  

03. **Sound last**

The track is limited to a true peak of −0.8 dB at −13.9 LUFS and fades out over the last 0.15 s.

### Page 12

STEP 10 / 10  ·  PICTURE + SOUND  

#### The QA pass, frame by frame.  

CHANGE FROM EACH FRAME TO THE NEXT, RIGHT PANEL, 900 FRAMES  

60  

30  

0  

0 s 3 s 6 s 9 s 12 s 15 s  

a planned cut fade · circle · push · whip  

Every jump sits on a planned cut or inside one of the four joins. Nothing in between.  

Every scene checked as a still: no half-typed word on a cut, no text past a window edge.  

Every sketch matches its scene, and both change on the same frame.  

900 frames at 60 fps, −13.9 LUFS, true peak −0.8 dBTP.  


#### PROMPT — COPY INTO CLAUDE

```text

Compare every frame of the render with the next and list every jump that isn’t on a cut or inside a join. Then show me a contact sheet, one still every half second.


```

### Page 13

**RUN IT ALL WITH CLAUDE**  

#### One prompt. Then rounds of fixes.  

WithClaude Codethe work happens on your computer: Python, skia, demucs and ffmpeg. That’s how the reel in this guide was made, with no footage and no AI video. You still look at the stills and ask for fixes.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion designer.
1. Cut list from my track's chords.
2. Stems: letters land on key clicks.
3. Flow images, cut out clean.
4. Eleven scenes in skia, 1080x1920.5. A pen sketch beside each scene.
6. Fade, circle, push and whip joins.
7. CTA from frame one, QA every frame.

[attach your track]


```
