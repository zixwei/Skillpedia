---
title: "A silent ad on a laptop"
category: "brand-and-commercial-content"
subcategory: "business-and-commercials"
original_pages: 17
promotional_pages_excluded: 2
embedded_images_extracted: 29
vector_figure_crops: 3
---

# A silent ad on a laptop

> Brand & commercial content / business and commercials

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A silent ad, on a laptop, built in code.  

How the reel you just watched was made: a woman who was never filmed, four rooms, ten scenes with heavy sound and no voice, all playing inside an editor on a laptop screen. Prompts included.  


![THE START PICTURE](assets/image-0001.webp)


*THE START PICTURE*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 24 seconds. Ten scenes, not one word spoken.  


![A TITLE BEHIND HER](assets/image-0003.webp)


*A TITLE BEHIND HER*


![A PAGE OF PRICES](assets/image-0004.webp)


*A PAGE OF PRICES*


![ON THE LAPTOP](assets/image-0005.webp)


*ON THE LAPTOP*

01. **One Nano Banana woman in four rooms of one flat, four Veo clips, and no voice: music and effects carry it.**

02. **Titles behind her head, a magenta beat, three graphic pages, prices that roll and scramble.**

03. **Each scene change is a 0.5 s push with motion blur, over one beat that never starts over.**

04. **It plays in an editor drawn in code, on a laptop keyed into a phone photo. 125 sounds, −14 LUFS.**

### Page 3

STEP 01 / 12  ·  THE CAST  

#### One woman, four rooms.  

The first picture fixes her face and her clothes. It then goes back in with a thick red border as the only reference, so the same woman sits in the kitchen, at dusk and by the window.  


![1 THE TABLE](assets/image-0006.webp)


*1 THE TABLE*


![2 THE KITCHEN](assets/image-0007.webp)


*2 THE KITCHEN*


![3 DUSK](assets/image-0008.webp)


*3 DUSK*


![4 BLUE HOUR](assets/image-0009.webp)


*4 BLUE HOUR*


#### PROMPT — ROOM 2, SAME WOMAN (NANO BANANA, RED-BORDER REFERENCE)

```text

Using as the only reference for the woman the uploaded photo that has a thick RED border: the very same woman, same face, same long sleek dark-brown high polished ponytail, same small gold stud earrings, same fitted black tailored blazer over the same fitted plain white crew-neck top. Do NOT draw the red border. Photorealistic vertical 9:16 frame from the same cinematic business talk video, a different camera angle: a medium shot from her waist up, the camera placed to her left at a three-quarter angle, she sits at a white marble kitchen island in the same bright apartment, her forearms resting on the island and her hands loosely together; she has turned her head to look straight into the camera with a calm confident expression. Behind her: the open kitchen with pale oak cabinets and a big window with cool soft blue-grey daylight, a pendant lamp glowing warm, all softly out of focus. Cool soft daylight key from the window, rich contrast, cinema camera, 50mm, shallow depth of field. Her head in the upper third of the frame, empty space to the right of her head. Mouth closed. Slim figure, fitted clothes. No text, no logos.

Slim, fitted, closed shoes.Every prompt names a fitted blazer, slim trousers and closed pumps, and her hands rest together on the table, so each clip starts calm.


```

### Page 4

STEP 02 / 12  ·  THE TAKES  

#### Four takes, no voice.  

Each picture becomes one 8-second Veo clip. She does say a line, but the reel plays without her voice: the line is there only so her face moves like someone talking.  

**WHAT HAPPENED**  

CLIPS 4 Veo 3.1 Lite clips, all four usable on the first try  

HANDS resting together on the table: no gestures, no counting on fingers  

SOUND her voice is muted; a beat and effects tell the story  

TRAP each clip flashes in its last frames, so nothing after frame 178 (7.3 s) is used  


#### PROMPT — ONE TAKE (VEO 3.1 LITE, START PICTURE)

```text

The slim Middle Eastern woman with the long sleek dark high polished ponytail and small gold stud earrings, in the fitted black tailored blazer over the fitted white top, sitting at the light oak dining table in the bright apartment with warm golden late-afternoon sun. She starts speaking right away with bright, punchy energy, leaning a little toward the camera on the first words and then sitting back upright, lips in sync, looking straight into the camera, both hands stay relaxed and resting together on the table the whole time, no hand gestures, no raised fingers, no counting on fingers, no pointing, only natural head movement and expressive eyebrows: "Property owners! When you choose a manager, most of you make one big mistake." Then she closes her mouth and holds her gaze with a small confident smile. She speaks in a confident, clear female voice with a neutral American accent, brisk and punchy. Static camera on a tripod, the framing never changes. Quiet room tone, no music, no other voices, no subtitles.


```

### Page 5

STEP 03 / 12  ·  THE TAKES  

#### 60 fps, started mid-move.  

The first cut had a flaw you only feel while it plays: each time she came back, it seemed like a new video was starting. Two of the reasons sat in her clips.  

WHICH PART OF EACH 8 S CLIP PLAYS (60 FPS)  


![Vector figure from page 5](assets/diagram-page-005-01.webp)

end flash  

clip 1 reel 0.0-4.4 s  

clip 2 reel 9.9-13.8 s  

clip 3 reel 17.2-22.6 s  

clip 4 reel 22.1-24.2 s  

0 s 2 s 4 s 6 s 8 s  

plays first frame on the cut never used  

01. **Never from frame 0**

Veo opens every clip on a still pose. Now clip 2 starts 1.5 s in and clip 3 at 1.0 s, so she is already talking when she appears.  

**02.24 to 60 fps**  

The clips come at 24 fps and the graphics run at 60, so she stuttered beside them. Motion-compensated interpolation in ffmpeg makes the 60 fps frames, and her matte is rebuilt on them.  


#### PROMPT — COPY INTO CLAUDE

```text

Interpolate every Veo clip to 60 fps (motion-compensated), rebuild her matte on the new frames, and start each take in the middle of a movement, never on its first frames.


```

### Page 6

STEP 04 / 12  ·  THE EDIT  

#### A title, behind her head.  


![HER MATTE](assets/image-0010.webp)


*HER MATTE*


![0.25 S: TIGHT ON HER](assets/image-0011.webp)


*0.25 S: TIGHT ON HER*


![1.5 S: OWNERS BEHIND HER](assets/image-0003.webp)


*1.5 S: OWNERS BEHIND HER*

01. **Start close**

The reel opens 1.55x on her face with a slow sway. From 0.42 to 0.88 s it eases out to the full frame, and the motion blur fades as it settles.  

02. **Three layers**

The graded room, then the words, then her cut-out on top: OWNERS sits behind her head, the thin word “property” over it, our crest as a line emblem on the wall.  

03. **Never a snap**

Each letter grows in from 78 % with a little blur and takes at least 0.3 s, so nothing pops on.

### Page 7

STEP 05 / 12  ·  THE EDIT  

#### One beat in magenta.  


![THE CLIP AS IT COMES](assets/image-0012.webp)


*THE CLIP AS IT COMES*


![GRADED AND FRAMED](assets/image-0013.webp)


*GRADED AND FRAMED*


![THE MAGENTA BEAT](assets/image-0014.webp)


*THE MAGENTA BEAT*

01. **A duotone from brightness**

On “big mistake” the frame turns two-colour: the brightness of each pixel picks a shade between deep wine and hot pink, so her face stays readable.  

02. **Rings on the word**

Three rings pulse out behind her, each with its own low hit, and the mint BIG MISTAKE lands with a stomp.  

03. **One grade for her**

Outside that beat every take gets the same look: a touch of contrast, warm highlights, lifted blacks, so four rooms feel like one shoot.

### Page 8

STEP 06 / 12  ·  THE PAGES  

#### Pages that carry the numbers.  


![A PUSH, HALFWAY](assets/image-0015.webp)


*A PUSH, HALFWAY*


![Embedded image from page 8](assets/image-0016.webp)


![Embedded image from page 8](assets/image-0017.webp)

**PAGE 1: THEY ONLY COMPARE**  

PAGE 2: THE 20 % FEE  

THE SCENE MAP: 10 SCENES, 6 PUSHES, 24.2 S  


![Vector figure from page 8](assets/diagram-page-008-02.webp)

**title THEY 20% monthly the wall $375 $2,500 $1,500**  

< ^ < ^ > <  

0 s
24.2 s
her
magenta
page
0.5 s push  

01. **Textures from code**

The jade plaster and asphalt under page 1 are noise fields made in Python; the city in the chevron is one black-and-white Nano Banana picture.  

02. **The fee holds**

On “the same everywhere” the drums drop out and the music goes muffled for
0.8 s, then 20 % lands digit by digit, each with its own hit.

### Page 9

STEP 07 / 12  ·  THE PAGES  

#### A wall of logos, one sticker at a time.  


![EACH LOGO CUT OUT](assets/image-0018.webp)


*EACH LOGO CUT OUT*


![0.4 S: THEY GROW IN](assets/image-0019.webp)


*0.4 S: THEY GROW IN*


![THE PRICE](assets/image-0020.webp)


*THE PRICE*

01. **Every logo is a sprite**

One Nano Banana wall of made-up rental brands, then each badge cut out on its own, so the stickers grow in one after another, with a paper slap.  

02. **Light, then no colour**

Window blinds sweep across the wall and the colour drains out in half a second, right before CLEANING A MONTH.  

03. **Prices that roll**

$450 and $500 roll in like an odometer and lock with a hit.  


#### PROMPT — THE LOGO WALL (NANO BANANA)

```text

Photorealistic photo, vertical 9:16, shot straight on: a white matte wall densely covered edge to edge with about thirty large flat printed sticker logos of fictional vacation-rental management companies, each badge about a quarter of the frame width, tightly tiled with small gaps, some cut off by the frame edges, rotated at different angles: round, shield and hexagon badges, each with a simple little house or key icon and one short bold name such as NESTWAY, STAYPRO, HOMELY, BAYHOUSE, HOSTHUB, URBANSTAY, CASA, KEYLINE, in navy, red, orange and teal. Long soft diagonal shadows of window blinds fall across the whole wall in stripes, warm daylight. No people.


```

### Page 10

STEP 08 / 12  ·  THE EDIT  

#### The answer, in three prices.  


![$375, WITH US](assets/image-0021.webp)


*$375, WITH US*


![$2,500, HELD ELSEWHERE](assets/image-0022.webp)


*$2,500, HELD ELSEWHERE*


![$1,500, BY THE WINDOW](assets/image-0023.webp)


*$1,500, BY THE WINDOW*

01. **A crest that lands**

Our chrome crest glides in for half a second and lands with a glass hit, then “With us” brushes on beside it.  

02. **Digits that search**

$375 and $1,500 run through random digits and lock one by one, under a soft data shimmer instead of a string of clicks.  

03. **Words that dissolve**

“the deposit / other managers / hold” fade in and out around her, then $2,500 hits with a sparkle.

### Page 11

STEP 09 / 12  ·  THE SCREEN  

#### A laptop, keyed from a photo.  


![THE PHOTO](assets/image-0024.webp)


*THE PHOTO*


![KEY + FOUR CORNERS](assets/image-0025.webp)


*KEY + FOUR CORNERS*


![SCREEN LIGHT ON THE KEYS](assets/image-0026.webp)


*SCREEN LIGHT ON THE KEYS*

01. **A green screen, no camera**

Nano Banana made a close phone photo of a laptop with a flat green display. ESRGAN upscales it 4x, the green is keyed, and the four screen edges are fitted as straight lines that meet in the corners.  

02. **Real light**

Every frame, the colour of the lower screen lights the bezel and keys, with a faint glow, soft keys at the bottom, a tiny handheld drift and phone grain.  


#### PROMPT — THE LAPTOP (NANO BANANA)

```text

Photorealistic vertical 9:16 photo taken with a phone held very close to an open silver aluminium laptop on a dark desk at night, an extreme close-up: the laptop display fills most of the frame, from near the top edge of the frame down to about 80 percent of the frame height. Only the right half of the display is in the frame: the black screen bezel with its rounded top-right corner sits near the top right of the frame with a strip of dark wall visible to the right of the laptop, and the left part of the display runs out of the frame on the left. The display is switched on and shows one flat, uniform, pure chroma-key green colour edge to edge, nothing else on it. At the very bottom of the frame: the hinge and the top row of black keys, out of focus. Behind the laptop: a dark charcoal concrete wall softly lit by a cool blue-violet glow, very dark, out of focus. The screen is the main light. No text, no logos, no brand marks.


```

### Page 12

STEP 10 / 12  ·  THE SCREEN  

#### An editor, drawn in code.  


![THE EDITOR, FLAT](assets/image-0027.webp)


*THE EDITOR, FLAT*


![0.25 S ON THE LAPTOP](assets/image-0028.webp)


*0.25 S ON THE LAPTOP*


![16.8 S](assets/image-0029.webp)


*16.8 S*

01. **An app with no brand**

A menu bar with a clock, a toolbar, Effect Controls, a slice of timeline, the program player with timecode, and a dock of plain icons from Material Symbols.  

02. **Live, not a picture**

The meters move with the real mix, the timecode runs with the reel, and the player shows the edit itself, frame for frame.  

03. **One warp, no stretch**

The editor is drawn at 1100 x 1980 with the program at exactly 720 x 1280, then shrunk once and warped onto the four corners.

### Page 13

STEP 11 / 12  ·  THE SOUND  

#### One groove, heavy hits.  

With no voice, the sound tells the story. The reel we studied hits hard on every change, so ours does too, with our own beat and our own sounds.  

**THE SOUND MAP: 125 SOUNDS ON ONE 140 BPM GROOVE**  


![Vector figure from page 13](assets/diagram-page-013-03.webp)

**MUSIC**  

**HITS**  

**SUB**  

**AIR**  

**COUNTERS**  

**SHINE**  

**DETAIL**  

drums + 808 rest, the hold push bar  

01. **A beat that never restarts**

One trap groove runs the whole reel. Between cuts the tempo breathes from 136 to 143 BPM, so every cut lands exactly on a step.  

02. **Drops, not stops**

Before a big cut only the drums and the 808 rest for 3–4 steps; the 808 comes back on the cut with the impact. Melody and pad never start over.  

03. **Weight where it moves**

Impacts and subs sit on the pushes and slams; counters get a roll or a shimmer. The music ducks under big hits, −14 LUFS after the limiter.

### Page 14

STEP 12 / 12  ·  PICTURE + SOUND  

#### Smooth, frame by frame.  

The note on the first cut: “After this shot it’s not smooth anymore, it looks like a new video starts.” It was right: the music restarted three times, the takes began on still poses, the cuts were hard and she ran at 24 fps.  

CHANGE FROM EACH FRAME TO THE NEXT, ALL 1454 FRAMES  

11  

6  

0  

0 s 4 s 8 s 12 s 16 s 20 s 24 s  

first cut final a planned push  

##### Every scene change is a 0.5 s push: both pages stay alive, motion blur peaks in the middle.  

##### Jumps above 3x the local median: 12 in the first cut, 0 in the final.  

##### No section of the music starts over; only drums and 808 rest before a drop.  

##### 1454 frames at 60 fps, −14 LUFS, true peak −1.0 dBTP.  


#### PROMPT — COPY INTO CLAUDE

```text

Compare each frame with the next and flag every jump above 3x the local median. Any jump that is not a planned push is a bug: show me the frames and fix it.


```

### Page 15

**RUN IT ALL WITH CLAUDE**  

#### One prompt. Then rounds of fixes.  

WithClaude Codethe work happens on your computer: Python, skia, a matte model, ESRGAN, ffmpeg and a beat written in code. The pictures and the clips come from Google Flow. That’s how the reel in this guide was made. You still watch the frames and ask for fixes.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my producer and editor.
1. One picture of a new host: slim, fitted,
closed shoes. The same woman in 4 rooms.
2. A Veo clip per room, hands resting.
Use her face, mute her voice.
3.60 fps; start every take mid-move.
4. Words behind her, pages for the numbers.
5. A 0.5 s push on every scene change.
6. One groove, heavy hits, no restarts.
7. Play it in an editor on a laptop photo.

[attach your script]


```
