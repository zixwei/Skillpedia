---
title: "A story told in retro rooms"
category: "visual-storytelling"
subcategory: "brand-and-personal-stories"
original_pages: 15
promotional_pages_excluded: 2
embedded_images_extracted: 29
vector_figure_crops: 2
---

# A story told in retro rooms

> Visual storytelling / brand and personal stories

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A story told in retro rooms.  

How the reel you just watched was made: two silent AI clips of a woman, three retro rooms built in Blender, and a 20-second story edit playing on a monitor. With the prompts.  


![The edit inside](assets/image-0001.webp)


*The edit inside*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 19.5 seconds. Two clips, three rooms.  


![THE EDIT IN THE PLAYER THE REEL YOU SAW](assets/image-0003.webp)


*THE EDIT IN THE PLAYER THE REEL YOU SAW*


![Embedded image from page 2](assets/image-0004.webp)

01. **Two 8-second Google Flow clips. She never says a word.**

02. **A $200 → $4000 story in eight scenes, told with type.**

03. **A CRT room and a 90s office, built in Blender from Python.**

04. **A night room around the monitor. A lo-fi groove and 151 sounds.**

### Page 3

STEP 01 / 10  ·  THE CLIPS  

#### Two clips, no words.  

She was made in Google Flow: one picture first, then two 8-second videos from it. She never speaks, so the type carries the story.  


![CLIP 1: A CALM LOOK, A SMALL SMILE](assets/image-0005.webp)


*CLIP 1: A CALM LOOK, A SMALL SMILE*


![CLIP 2: THE PHONE, THEN UP](assets/image-0006.webp)


*CLIP 2: THE PHONE, THEN UP*


#### PROMPT — GOOGLE FLOW, THE PICTURE

```text

Photorealistic still, vertical 9:16. A woman in her early 30s in a tailored cobalt trouser suit, wide-leg trousers to the floor, only the toes of nude heels showing. She sits on a low cognac leather sofa, a phone in her lap, lips closed. Taupe wall, an orange abstract painting, a brass lamp. 35mm, eye level. A distinctive, ordinary face, not resembling any celebrity.


```


#### PROMPT — GOOGLE FLOW, THE VIDEO

```text

Static locked-off tripod shot, no camera movement. She does not speak, her lips stay closed. She glances down at the phone, scrolls once, then lifts her eyes to the camera. Slow, natural movement and blinks. No text on screen. Audio: soft, quiet ambient room tone.

“Audio generation failed”?Veo makes sound with every video and can fail on a silent brief. Keep the last line: one plain sound, a quiet room.


```

### Page 4

STEP 02 / 10  ·  THE STORY  

#### A story in eight scenes.  

The brief is one sentence: $200 to $4000 in two years, with three moves. Each scene gets one idea and one picture, and nothing stays longer than 3.4 seconds.  


![Vector figure from page 4](assets/diagram-page-004-01.webp)

**HOW $4000 three Room 1 Bars Office 2 Sky 3 Pitch**  

**HOW**  

pixel iris  

bars swap  

smear  

$4000  

power on  

flash  

keycaps  

ring  

folders  

dialog  

card  

0 s
19.5 s
her shots
3D rooms  

01. **Her shots carry the hook**

Wide, close, wide: the camera is a crop of the clip, so one 8-second take gives a pull-back, a close-up and a medium shot.  

02. **A room for every move**

Move 1, move 2, move 3 each get a set of their own. The number is the first thing you see in it.  


#### PROMPT — COPY INTO CLAUDE

```text

Cut my two clips into a 20-second story reel at 60 fps. HOW behind her head, $200 rising to $4000, three moves. Each move gets its own retro room: a CRT room, a 90s office, a sky. Close and wide shots of her between them, joined by zoom cuts. Orange accent.


```

### Page 5

STEP 03 / 10  ·  THE EDIT  

#### Words behind her head.  


![HER MATTE](assets/image-0007.webp)


*HER MATTE*


![HOW GOES UNDER IT](assets/image-0008.webp)


*HOW GOES UNDER IT*

01. **Squeeze, don’t shrink**

HOW is Oswald ExtraLight at 400 px, squeezed to 80 % of its width: tall thin letters that frame her head instead of covering the shot.  

02. **One letter at a time**

Each letter rises out of a blur, 0.13 s after the last, on a 0.6 s quint ease. Her matte goes back on top, so she sits in front. The pills grow from small, tilted a little.  


#### PROMPT — COPY INTO CLAUDE

```text

Scene 1: a huge HOW behind her head, Oswald ExtraLight squeezed to 80 % wide. Letters rise one by one out of a blur, 0.13 s apart. Use her matte so her head covers them. Then two orange pills pop in under her chin, tilted a little.


```

### Page 6

STEP 04 / 10  ·  THE 3D SETS  

#### A CRT from Python.  


![THE ROOM, WIDE](assets/image-0009.webp)


*THE ROOM, WIDE*


![BY THE WINDOW](assets/image-0010.webp)


*BY THE WINDOW*


![THE OFFICE](assets/image-0011.webp)


*THE OFFICE*

01. **Built, not downloaded**

A beige CRT with a bevelled bezel, a bulging glass and a keyboard made key by key. Striped green wallpaper, prints drawn in Python, sun through blinds.  

02. **One still per set**

Each set is a single 1080 × 1920 render. The camera moves are smooth 2D zooms on that still, so a move costs nothing to change.  


#### PROMPT — COPY INTO CLAUDE

```text

In Blender from Python, build a 90s beige CRT computer (bevelled bezel, curved glass, a keyboard) on a desk in a room with striped green wallpaper and framed prints, sun through venetian blinds. Then a grey office cubicle with a ceiling light. One 9:16 still each.


```

### Page 7

STEP 05 / 10  ·  THE SCREEN  

#### The screen is a pass.  


![RENDERED, SCREEN OFF](assets/image-0012.webp)


*RENDERED, SCREEN OFF*


![THE UV PASS](assets/image-0013.webp)


*THE UV PASS*


![ANY PICTURE, MAPPED](assets/image-0014.webp)


*ANY PICTURE, MAPPED*

01. **Render where the glass is**

A third pass paints the glass with its own coordinates: red across, green down. Any picture can then be laid on the curved glass, frame by frame, with no new render.  

02. **Make it a CRT**

Scanlines, a soft vignette, a little glow, and the screen’s light on the desk scaled by how bright the picture is.  

03. **Not too bright**

The first pass looked washed out. The picture went down to 60 %, and the glass keeps its reflections on top.  


#### PROMPT — COPY INTO CLAUDE

```text

Render three passes of each set: the room, the screen’s light on the room, and a UV pass of the glass. In Python, map each move’s text onto the glass through the UV pass, add scanlines and glow, and light the desk by the picture’s brightness.


```

### Page 8

STEP 06 / 10  ·  THE EDIT  

#### Glass numbers, old dialogs.  


![1 BUILDS FROM PIXELS](assets/image-0015.webp)


*1 BUILDS FROM PIXELS*


![2 + A SYSTEM MESSAGE](assets/image-0016.webp)


*2 + A SYSTEM MESSAGE*


![3 + THREE KEYS](assets/image-0017.webp)


*3 + THREE KEYS*

01. **Frosted glass**

Each number is a mask: the picture under it blurred and lightened, a bright edge, a soft shadow on the sky. It sits in the room, so it moves with the camera.  

02. **A dialog and keys from the 90s**

The message types letter by letter and the cursor clicks Ok. The keycaps drop one by one and each one gets pressed.  

**THE LOOK**  

TYPE Oswald ExtraLight for the big words, Sora, Instrument Serif, IBM Plex Mono  

COLOUR orange 255, 110, 43, white, near black  

ENTER grow out of a blur on a quint ease, exits on smootherstep

### Page 9

STEP 07 / 10  ·  THE CUTS  

#### Cuts that move.  


![6.67 S](assets/image-0018.webp)


*6.67 S*


![6.80](assets/image-0019.webp)


*6.80*


![6.90](assets/image-0020.webp)


*6.90*


![7.00](assets/image-0021.webp)


*7.00*


![FLASH](assets/image-0022.webp)


*FLASH*


![SMEAR](assets/image-0023.webp)


*SMEAR*

01. **Zoom cuts between her shots**

The outgoing shot pushes in 7.5 % over 0.2 s, the next one settles from 6 % closer, with a short radial blur on the cut.  

02. **Into a room: a pixel iris**

An orange ring of 24 px blocks opens from the centre with the room inside. It starts slow, so the first blocks read before it fills.  

03. **Out of a room: a flash, a smear**

An orange flash of 0.3 s into the second close-up, a vertical smear of light into the sky.  


#### PROMPT — COPY INTO CLAUDE

```text

Transitions: zoom cuts with a short radial blur between her shots; an orange pixel iris (24 px blocks, slow start) into the first room; an orange flash out of the bars; a vertical light smear into the sky.


```

### Page 10

STEP 08 / 10  ·  THE ROOM  

#### The room, at night.  


![SAME ROOM, GOLDEN HOUR](assets/image-0024.webp)


*SAME ROOM, GOLDEN HOUR*


![THIS REEL: NIGHT](assets/image-0025.webp)


*THIS REEL: NIGHT*

01. **New colours, no new render**

The room was rendered once as separate light passes: sun, sky, PC fans, screen. Night is just new colours: cold moonlight through the blinds, a deep blue window, orange fans to match the edit.  

02. **The screen lights the room**

Every frame, the brightness of what’s playing sets how much the screen pass adds, so the room flickers with the edit.  


#### PROMPT — COPY INTO CLAUDE

```text

Put the reel on the monitor in my room render. Mix the light passes for night: the sun pass as cold moonlight, the sky deep blue, the PC fans orange. Light the room from the screen, frame by frame.


```

### Page 11

STEP 09 / 10  ·  THE SOUND  

#### A groove and every click.  

01. **Our own groove**

100 BPM lo-fi in F: Fmaj7, Am7, Dm7, Bbmaj7. Electric piano stabs, a sub bass, soft drums. Muffled until the first cut, then it opens up.  

02. **A sound for each event**

A key click per typed letter, a pop per pill, a hum when the CRT powers on, a glitch on the iris, a click for every cursor tap. Nothing at random.  

03. **No pops**

Whooshes under the music, details lower still, a soft limiter, −14 LUFS.  

THE SOUND MAP: 151 SOUNDS AND A GROOVE IN 19.5 S  

**S1 S2 S3 S4 S5 S6 S7 S8**  


![Vector figure from page 11](assets/diagram-page-011-02.webp)

**MOVES**  

**HITS**  

**POPS**  

**KEYS**  

**CLICKS**  

**CRT**  

**CHORDS Fmaj7 Am7 Dm7 Bbmaj7 Fmaj7 Am7 Dm7 Bbmaj7 F**  

**MIX**

### Page 12

STEP 10 / 10  ·  PICTURE + SOUND  


![The QA pass before](assets/image-0027.webp)


*The QA pass before*

#### you post.  


![EVERY SCENE, CHECKED ON A CONTACT SHEET](assets/image-0026.webp)


*EVERY SCENE, CHECKED ON A CONTACT SHEET*


![Embedded image from page 12](assets/image-0028.webp)


![Embedded image from page 12](assets/image-0029.webp)

No word over her face; HOW stays behind her head in every frame.  

The CRT screen reads: not washed out, scanlines visible.  

The iris shows its first blocks instead of filling the frame at once.  

Every glyph exists in the font you picked.  

1170 frames at 60 fps, −14 LUFS, phone copy under 25 MB.  

The contact sheets caught three things: a washed-out CRT screen, an iris that filled the frame too fast, and a check mark the font didn’t have. All three were fixed before anyone saw it.

### Page 13

**RUN IT ALL WITH CLAUDE**  

#### One prompt. Then rounds of fixes.  

WithClaude Codethe work happens on your computer: Python, OpenCV, Blender, ffmpeg. That’s how the reel in this guide was made. This prompt starts it. You still look at the frames and ask for fixes.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion designer. Attached: two clips of a person.
1. A 20 s story reel at 60 fps: [your story], three moves.
2. Big words behind their head (use a matte), pills.
3. Blender: a CRT room and a 90s office, one still each.
4. A UV pass of the screen; map each move onto it.
5. Frosted numbers, a dialog, keycaps. Accent [colour].
6. Zoom cuts, a pixel iris, a flash. Then a monitor.
7. A groove + a sound per event, -14 LUFS. Sheet first.

[attach the clips + your story]


```
