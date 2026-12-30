---
title: "A product film on a grey day"
category: "visual-storytelling"
subcategory: "scene-based-stories"
original_pages: 15
promotional_pages_excluded: 2
embedded_images_extracted: 28
vector_figure_crops: 1
---

# A product film on a grey day

> Visual storytelling / scene based stories

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### Snap, read, split, settle. In berry.  

Berry UI cards on a graphite monitor in a concrete room under soft grey light. Below: how Claude built the 14-second launch film for Halvo, an app that doesn’t exist, step by step.  


![THE FILM ITSELF](assets/image-0001.webp)


*THE FILM ITSELF*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 864 frames. Every card on a spring.  


![01 · READING THE PHOTO](assets/image-0003.webp)


*01 · READING THE PHOTO*


![03 · BY ITEM](assets/image-0004.webp)


*03 · BY ITEM*


![THE LOGO](assets/image-0005.webp)


*THE LOGO*

01. **Four beats of one flow: scan a receipt, read it, split it, get paid back.**

**02.3D perspective and spring physics on every card, written in Python with skia.**  

03. **A plum-charcoal editor on a graphite monitor, concrete wall, overcast daylight, 1:36 PM.**

04. **No words spoken. A G-major track at 112 BPM and 150 UI effects, −14 LUFS.**

### Page 3

STEP 01 / 10  ·  THE STORY  

#### Snap, read, split, settle.  

Short imperative verbs make the best headlines for a UI film. Each one names the scene and leaves room for the cards to show the rest.  

FOUR SCENES, FOUR HEADLINES, FOUR TAPS  

**scan read split settle logo**  

scenes  

**01 02 03 04**  

headline  

taps  

Scan receipt By item  

Pay now  

toggle  

0 s
14.4 s  

**THE SCENES**  

01. **SCAN** 0–2.75 s · “Snap the receipt.” · tap Scan receipt

02. **READ** 2.75–5.15 s · “We read every line.” · the camera pans to the parsed card

03. **SPLIT** 5.15–7.60 s · “Split it fairly.” · tap By item, then the toggle

04. **SETTLE** 7.60–10.90 s · “Everyone pays back.” · tap Pay now

LOGO
10.90–14.4 s · Halvo / Fair splits. No chasing.  


#### PROMPT — THE STORY

```text

Help me plan an app launch film, 14 seconds. Break the app’s core flow into four one-word steps. For each step write a headline under 25 characters, the screens shown and one visible tap. Finish on the app icon and a two-part tagline.


```

### Page 4

STEP 02 / 10  ·  THE MOTION  

#### Depth and a little bounce.  

Two ingredients sell UI motion: perspective, so cards have depth, and springs, so they have weight. Both are a few lines of maths.  

**THREE SPRINGS FROM THE FILM AND A PLAIN EASE**  

1  

0.5  

0  

people pop in +18 % a card lands +8 % the toggle +7 %  

plain ease, no overshoot 0 to 1.1 s  

01. **The matrix**

Translate, perspective, rotate y, rotate x, scale: one 4x4 per card per frame, with its shadow inside it.  

02. **The spring**

A damped sine: frequency sets the speed, damping sets the bounce. Both are tuned per element.  


#### PROMPT — CARDS ON SPRINGS

```text

Write a card renderer: each card gets a 4x4 transform (perspective, rotation x/y, scale) and a soft shadow that moves with it. Drive entrances with a damped spring and give me presets for small, medium and large elements.


```

### Page 5

STEP 03 / 10  ·  SCENES 01 + 02  

#### Lock on, then verify.  


![THE SCAN (CARD LAYER)](assets/image-0006.webp)


*THE SCAN (CARD LAYER)*


![24 STEPS](assets/image-0003.webp)


*24 STEPS*


![EVERY LINE, A TICK](assets/image-0007.webp)


*EVERY LINE, A TICK*

01. **Scan**

Brackets spring onto the corners, a berry scan line passes over the paper, a pill says Receipt detected.  

02. **Count**

The reading bar ticks through 24 segments; the tick rises in pitch as it fills.  

03. **Confirm**

Each line is swept and ticked in turn, the parsed card types its values, a check badge closes the scene.

### Page 6

STEP 04 / 10  ·  SCENES 03 + 04  

#### Every cent accounted for.  

The film shows a real bill: five dishes, service and a total. Splits, shares and paybacks all come from those numbers.  


![EQUALLY](assets/image-0008.webp)


*EQUALLY*


![BY ITEM](assets/image-0009.webp)


*BY ITEM*


![SETTLED](assets/image-0010.webp)


*SETTLED*

THE BILL, WORKED OUT FIRST  

DISHES
22.00 + 16.50 + 58.00 + 24.00 + 44.00 = 164.50  

TOTAL 164.50 + 19.70 service = 184.20  

EQUALLY 4 × 46.05 = 184.20  

BY ITEM
52.10 + 44.30 + 46.40 + 41.40 = 184.20  

PAID BACK
44.30 + 46.40 + 41.40 = 132.10  

01. **The split**

Equal shares of $46.05 re-flow into by-item shares that still total $184.20.  

02. **The payback**

Three friends settle, the ring fills to $132.10, and the activity card logs who paid and when.

### Page 7

STEP 05 / 10  ·  THE CUTS  

#### Two kinds of cut.  

Only two transitions carry the film: a push and a flip. Both keep each card fully opaque.  


![FIRST TRY: A FADE](assets/image-0011.webp)


*FIRST TRY: A FADE*


![NOW: PUSH](assets/image-0012.webp)


*NOW: PUSH*


![FLIP, OUT](assets/image-0013.webp)


*FLIP, OUT*


![FLIP, IN](assets/image-0014.webp)


*FLIP, IN*

01. **Why not a fade**

Halfway through a crossfade, two layouts sit on top of each other at 50 %. In the first render that frame was mud.  

02. **What replaced it**

Cards now leave before the next one arrives, or slide side by side 800 px apart.  


#### PROMPT — THE CUTS

```text

Audit the transitions: list each card change and its type. Swap any opacity fade for a push or a flip so every card stays fully opaque.


```

### Page 8

STEP 06 / 10  ·  THE LOGO  

#### Look at the icon small.  


![FIRST TRY](assets/image-0015.webp)


*FIRST TRY*


![NOW](assets/image-0016.webp)


*NOW*


![THE END CARD](assets/image-0017.webp)


*THE END CARD*

01. **At icon size**

The diagonal split turned the coin into a prohibition sign. You only notice when the icon is shrunk.  

02. **Fixed**

The split now runs vertically with the halves offset. At any size it reads as one coin in two.  


#### PROMPT — THE ICON CHECK

```text

Shrink the app icon to 48 px and compare it with the system icons on a phone screen. If its glyph reads as any warning or status symbol, change the shape, not the colour.


```

### Page 9

STEP 07 / 10  ·  THE ROOM  

#### Concrete, soft daylight.  

An overcast day: no sun, no hard shadows, a large soft fill from the window and a graphite monitor on dark wood.  


![ROOM LIGHT, SCREEN OFF](assets/image-0018.webp)


*ROOM LIGHT, SCREEN OFF*


![THE SCREEN’S LIGHT](assets/image-0019.webp)


*THE SCREEN’S LIGHT*


![TOGETHER](assets/image-0020.webp)


*TOGETHER*

01. **Passes, not a video**

The room is rendered once as light passes. Each frame the screen’s light pass is scaled by what the film shows.  

02. **Even light, still depth**

Without a sun, depth comes from the fill direction and the screen’s own glow on the desk and the black mug.  


#### PROMPT — THE ROOM (BLENDER)

```text

Model a calm desk in Blender on an overcast day: concrete wall, soft window fill, no direct sun, a graphite monitor, a dark wood desk and a black mug. Output passes for room light, screen light and the screen mask, plus the screen’s corners.


```

### Page 10

STEP 08 / 10  ·  OPENING + EDITOR  

#### Pull back from the player.  


![0.4 S · IN THE PLAYER](assets/image-0021.webp)


*0.4 S · IN THE PLAYER*


![1.35 S · OUT](assets/image-0022.webp)


*1.35 S · OUT*


![OUR EDITOR, DRAWN IN CODE](assets/image-0023.webp)


*OUR EDITOR, DRAWN IN CODE*

THE OPENING: INSIDE THE PLAYER, THEN THE DESK  

1.4×  

1.2×  

1.0×  

0.85 s
1.85 s  

shaded: the pull-out, 5 sub-frames per frame zoom  

01. **Zoom curve**

1.40× at frame one, a slight creep, then a smootherstep down to 1.0 between
0.85 and 1.85 s.  

02. **Shutter**

While the camera moves fast, five sub-frames are averaged per frame: real motion blur, no smear added later.

### Page 11

STEP 09 / 10  ·  THE VERSIONS  

#### Five looks from one switch.  

Berry is one of five versions. They share every word, timing and sound; a single environment variable selects the palette, the editor and the room.  


![EMERALD](assets/image-0024.webp)


*EMERALD*


![COBALT](assets/image-0025.webp)


*COBALT*


![CORAL](assets/image-0026.webp)


*CORAL*


![BERRY ·](assets/image-0027.webp)


*BERRY ·*


![AMBER](assets/image-0028.webp)


*AMBER*

**THIS LOOK: BERRY**  

ACCENT #C2255F on the cards, the headline word, the icon  

EDITOR plum charcoal  

ROOM cool concrete wall, overcast: no sun, a big soft window fill  

MONITOR graphite  

DETAILS dark wood desk, black mug; taskbar clock 1:36 PM  

STAYS every word, every move, the timing, all 150 sounds  


#### PROMPT — MORE LOOKS

```text

Turn this edit into five looks driven by one setting: per look an accent colour, an editor palette, a room (wall, light, monitor, mug) and a clock time. Leave text, timing and audio untouched, then render each.


```

### Page 12

STEP 10 / 10  ·  SOUND + QA  

#### A sound map, then QA.  

**THE SOUND MAP: 150 SOUNDS OVER A 112 BPM GROOVE**  


![Vector figure from page 12](assets/diagram-page-012-01.webp)

**WHOOSH**  

**CLICK**  

**POP**  

**TICK**  

**CHIME**  

**THUMP**  

**NOTE**  

**RISER**  

**SCORE Gmaj9 Em9 Cmaj9 D6sus Gmaj9 Gmaj9**  

the drums stop at 10.7 s, a riser lands the logo at 11.25 s  

CHANGE FROM EACH FRAME TO THE NEXT, ALL 864 FRAMES  

15  

10. **the pull-out, 1.17 s**

5  

0  

0 s 2 s 4 s 6 s 8 s 10 s 12 s 14 s  

##### 864 frames, 60 fps, 14.4 s; frame-to-frame change peaks only during the pull-out.  

##### Integrated −14 LUFS, true peak −1.7 dBTP.  

##### Totals, shares and the payback checked against the receipt.

### Page 13

**RUN IT ALL WITH CLAUDE**  

#### Make one for your app.  

Everything here was done byClaude Codeon a local machine: Python, skia, Blender, ffmpeg. Paste the prompt, then review and ask for fixes.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion editor.
1. [your app], four one-word steps, 14 s.
2. UI cards in perspective, spring entrances.
3. One visible tap per step.
4. Cuts: push or flip, no crossfade.
5. Icon, name, tagline to close.
6. A monitor in a daylight room.
7. Groove, a sound per move, -14 LUFS.

[attach your idea + a reel you like]


```
