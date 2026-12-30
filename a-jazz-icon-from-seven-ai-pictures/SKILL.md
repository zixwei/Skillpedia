---
title: "A jazz icon from seven AI pictures"
category: "visual-storytelling"
subcategory: "photo-and-image-stories"
original_pages: 15
promotional_pages_excluded: 2
embedded_images_extracted: 43
vector_figure_crops: 3
---

# A jazz icon from seven AI pictures

> Visual storytelling / photo and image stories

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A jazz icon from seven AI pictures.  

How the reel you just watched was made: a singer who never existed, an AI voice, seven scenes on a pearl stage, and our editor on a monitor in a green room built in Blender. With the prompts.  


![The edit inside](assets/image-0001.webp)


*The edit inside*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 14.2 seconds. One voice, seven scenes.  


![THE EDIT IN THE PLAYER THE REEL YOU SAW](assets/image-0003.webp)


*THE EDIT IN THE PLAYER THE REEL YOU SAW*


![Embedded image from page 2](assets/image-0004.webp)

01. **Seven pictures of one woman, Vera Solenne, from an AI image model. She never existed.**

02. **Five lines in our own AI voice, every word placed on a clock measured from the audio.**

03. **Seven scenes on a pearl stage: words land as they are spoken, a magazine cover to end.**

04. **Our editor on a monitor in a green room built in Blender; a jazz trio written in code.**

### Page 3

STEP 01 / 10  ·  THE CAST  

#### One face, seven pictures.  

Every picture comes from one AI image model (Nano Banana in Google Flow). The first is the base; the other six use it as the reference, so it’s the same face in every scene.  


![Embedded image from page 3](assets/image-0005.webp)


![Embedded image from page 3](assets/image-0006.webp)


![Embedded image from page 3](assets/image-0007.webp)


![Embedded image from page 3](assets/image-0008.webp)


![THE SEVEN PICTURES, AS GENERATED](assets/image-0009.webp)


*THE SEVEN PICTURES, AS GENERATED*


![Embedded image from page 3](assets/image-0010.webp)


![Embedded image from page 3](assets/image-0011.webp)


#### PROMPT — THE BASE PICTURE

```text

Black-and-white editorial studio portrait, vertical 9:16, for a jazz documentary. A striking woman around thirty, warm olive skin, glossy dark hair in short sculpted 1940s finger waves, dark lipstick, small pearl drop earrings, a black velvet halter-neck gown. Waist-up, fingertips on her collarbone, empty space above her head. Plain light grey backdrop, soft beauty-dish light, fine film grain, 85mm. Mouth closed. No text.

Every other prompt starts the same: use the first image in this project as the character reference, keep exactly the same woman, face, hair and earrings. Then the scene: band backstage, at the mic, the green gown, the tuxedo profile.


```

### Page 4

STEP 02 / 10  ·  THE CAST  

#### Cut out, with clean edges.  


![TWO BOXES FOR THE STAND](assets/image-0012.webp)


*TWO BOXES FOR THE STAND*


![HER MATTE](assets/image-0013.webp)


*HER MATTE*


![ON OUR STAGE](assets/image-0014.webp)


*ON OUR STAGE*

01. **Bigger first**

Each picture is upscaled with Real-ESRGAN (blended with a plain resize so skin stays skin) before the cut. More pixels, cleaner hair.  

02. **Two keys, joined**

A video matting model finds her; a second key compares every pixel with a smooth model of the grey backdrop. Together they keep the hair and drop the shadow.  

03. **The thin stand**

The chrome mic stand is a few pixels wide. Inside two boxes the backdrop key is stricter, so it survives. Only the largest shape stays.  


#### PROMPT — COPY INTO CLAUDE

```text

Cut her out of each picture: upscale first, then a matting model plus a key against the backdrop. Use a stricter key inside the boxes I give you for thin objects.


```

### Page 5

STEP 03 / 10  ·  THE VOICE  

#### A voice, and its clock.  

The narration is our own AI voice, not the reference’s. Five lines, three takes each; the picture is timed to the words, so the words are measured first.  

THE WORD CLOCK: 37 WORDS, EACH START MEASURED TO 10 MS  


![Vector figure from page 5](assets/diagram-page-005-01.webp)

**Portrait Shoulder Band Gown Frame Cover**  

statement  

language  

Solenne  

charts  

silent  

phase  

Voice  

0 s
14.2 s
a word
scene change  

**THE VOICE**  

VOICE Chatterbox, cloned from a short reference voice; three takes per line  

PICK Whisper writes down each take; the closest text with no gaps wins  

PACE
1.12x faster, 0.32 s between lines: 13.6 s in all  

CLOCK forced alignment (wav2vec2) gives each word’s start to 10 ms  


#### PROMPT — COPY INTO CLAUDE

```text

Voice these five lines with Chatterbox, 3 takes each. Score every take with Whisper against the script, keep the best one with no gaps, join them with 0.32 s pauses. Then force-align the final file and save every word's start and end to JSON.


```

### Page 6

STEP 04 / 10  ·  THE EDIT  

#### Seven scenes, one story.  

One picture and one line per scene, drawn in code at 720 × 1280, 60 fps. The camera never stops: a slow push or pull in every scene.  

**Portrait Shoulder Band Gown Frame Cover**  

push in  

push up  

whip down  

whip left  

cover  

drop  

0 s
14.2 s  


![TYPED KEYWORD](assets/image-0015.webp)


*TYPED KEYWORD*


![THE BAND PRINT](assets/image-0016.webp)


*THE BAND PRINT*


![COLOUR, ONCE](assets/image-0017.webp)


*COLOUR, ONCE*


![THE COVER](assets/image-0018.webp)


*THE COVER*

**THE LOOK**  

STAGE pearl, a warm spotlight high up, a faint gold sunburst from below  

TYPE Playfair Display for the lead-in, Satoshi Black for key words, Fraunces italic in emerald  

PHOTOS warm black and white; only the green gown keeps its colour

### Page 7

STEP 05 / 10  ·  THE EDIT  

#### Words when they’re spoken.  


![Embedded image from page 7](assets/image-0019.webp)

+0.03 s  


![Embedded image from page 7](assets/image-0020.webp)

+0.09 s  


![Embedded image from page 7](assets/image-0021.webp)

+0.16 s  


![Embedded image from page 7](assets/image-0022.webp)

+0.40 s  


![“STATEMENT” FROM ITS FIRST FRAME](assets/image-0023.webp)


*“STATEMENT” FROM ITS FIRST FRAME*


![Embedded image from page 7](assets/image-0024.webp)


![“CHARTS”, TYPED IN A SELECTION BOX](assets/image-0025.webp)


*“CHARTS”, TYPED IN A SELECTION BOX*


![Embedded image from page 7](assets/image-0026.webp)

01. **On the word, not before**

Each word starts 0.04 s before it is heard and takes 0.34 s: it grows from 82 % to full size, sharpens from a blur and rises 10 px.  

02. **One word gets typed**

“charts” arrives letter by letter, 42 ms apart, in an emerald box with handles and a caret, like a title being edited.

### Page 8

STEP 06 / 10  ·  THE EDIT  

#### Real moves, no ghosts.  


![WHIP 30 %](assets/image-0027.webp)


*WHIP 30 %*


![50 %](assets/image-0028.webp)


*50 %*


![70 %](assets/image-0029.webp)


*70 %*


![90 %](assets/image-0030.webp)


*90 %*


![FIVE SHARP SAMPLES: GHOSTS](assets/image-0031.webp)


*FIVE SHARP SAMPLES: GHOSTS*


![ONE BLUR ALONG THE MOVE](assets/image-0032.webp)


*ONE BLUR ALONG THE MOVE*

01. **A move for every cut**

A push into her face on “charts”, then a whip left, a push up, a cover from the right, a whip down, and the cover drops in over the last frame.  

02. **Blur by distance**

Both scenes are drawn once and slid. The blur length is how far the picture travels while a 180° shutter is open, so it streaks at full speed and is sharp at rest.  

The first whips averaged sharp copies. On letters that reads as a stutter of ghosts. One directional blur fixed it.

### Page 9

STEP 07 / 10  ·  THE ROOM  

#### A green room, built in Blender.  


![LAMP + FILL](assets/image-0033.webp)


*LAMP + FILL*


![SCREEN LIGHT](assets/image-0034.webp)


*SCREEN LIGHT*


![SCREEN MASK](assets/image-0035.webp)


*SCREEN MASK*


![MIXED](assets/image-0036.webp)


*MIXED*

EACH PASS ALONE, BRIGHTENED TO BE SEEN  

01. **A room from Python**

A dark green fluted wall, an oak desk with a leather mat, a 27-inch silver monitor, a warm strip behind it, and a brass banker’s lamp with a green glass shade.  

02. **The lamp took three tries**

A copy of the shade as a light read as a white slab. A curved shade with an opal inner glass fixed it, then darker glass so it read green, not mint.  

03. **The screen lights the room**

Cycles renders the lamp and the screen’s light as separate passes. Each frame the screen’s average colour tints its pass, so the desk follows the edit.  


#### PROMPT — COPY INTO CLAUDE

```text

In Blender from Python: [wall, desk, monitor, a practical lamp]. A phone-height camera looking up at the screen. Render the room light and the screen's light as separate passes plus a mask of the screen, and save the screen's corners.


```

### Page 10

STEP 08 / 10  ·  THE FRAME  

#### Our editor, filmed on a monitor.  


![DRAWN FLAT, 1900 × 2052](assets/image-0037.webp)


*DRAWN FLAT, 1900 × 2052*

Claude’s chat with the prompt, a grid of the real scene thumbnails, the voice waveform and meters from the real mix, the player with its timecode, an inspector with the ease curve.  


![PASTED FLAT](assets/image-0038.webp)


*PASTED FLAT*


![FILMED](assets/image-0039.webp)


*FILMED*

01. **A filmed screen, not an overlay**

Dimmer toward the edge, a lifted black, the lamp’s warm glow on the left edge, faint moiré, a glass sheen, then a slow push-in on top.

### Page 11

STEP 09 / 10  ·  THE SOUND  

#### A jazz trio, written in code.  

01. **No library music**

Upright bass, brushes, a ride and Rhodes, synthesized: 96 BPM swing in F minor, the chords change on the scene cuts, vinyl crackle, one room.  

02. **The band stops on “silent”**

Everything cuts for half a second, only the room tail is left. The whip brings the band back on a new bar.  

03. **Effects that stay out of the words**

Whooshes on each move, keys for “charts”, a shutter, paper for the prints. Their mid band ducks 12 dB under the voice; −14 LUFS.  

THE SOUND MAP: A TRIO + 23 EFFECTS IN 14.2 S  


![Vector figure from page 11](assets/diagram-page-011-02.webp)

band stops trio  

**BASS**  

**RIDE**  

**BRUSH**  

**KEYS**  

effects  

**WHOOSH**  

**PAPER**  

**TYPE**  

**LOW**  

**AIR**  

**CHORDS Fm9 Db Bbm9 C7b9 Fm9 Dbmaj9 Fm9**  

**MIX**

### Page 12

STEP 10 / 10  ·  PICTURE + SOUND  


![The QA pass before](assets/image-0041.webp)


*The QA pass before*

#### you post.  


![EVERY SCENE, CHECKED ON A CONTACT SHEET](assets/image-0040.webp)


*EVERY SCENE, CHECKED ON A CONTACT SHEET*


![Embedded image from page 12](assets/image-0042.webp)


![Embedded image from page 12](assets/image-0043.webp)

Every transition looked at frame by frame: streaks, never ghosts.  

No empty frame: the first frame and every scene start show a picture.  

Whisper on the final mix gives back the script; only the made-up name comes out as “Salen”.  

852 frames at 60 fps, −14 LUFS, phone copy under 25 MB.  

THE WORD CHECK: 37 WORDS, THE CLOSEST “SHE” AT +7.7 DB  


![Vector figure from page 12](assets/diagram-page-012-03.webp)

+40  

+30  

+20  

+10  

She Solenne  

The first render had a blank page under the falling cover and an empty first frame. Both fixed: the cover now drops over the last scene.

### Page 13

**RUN IT ALL WITH CLAUDE**  

#### One prompt. Then rounds of fixes.  

WithClaude Codethe work happens on your computer: Python, Blender, ffmpeg. That’s how the reel in this guide was made. This prompt starts it. You still look at the frames and ask for fixes.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion designer. Attached: my script.
1. Prompts for 7 pictures of one character.
2. Cut them out clean, thin objects too.
3. Voice it, best take per line, word times.
4.7 scenes in code, words on their times.
5. Real moves: push, whip, cover, drop.
6. Blender room; my editor on the monitor.
7. A trio in code, effects under the voice.

[attach the script + your colours]


```
