---
title: "An app launch film, made in code"
category: "brand-and-commercial-content"
subcategory: "apps-and-saas"
original_pages: 15
promotional_pages_excluded: 2
embedded_images_extracted: 28
vector_figure_crops: 1
---

# An app launch film, made in code

> Brand & commercial content / apps and saas

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### An app nobody built, launched.  

Halvo doesn’t exist. Its 14-second launch film does: four scenes of UI cards on springs, a logo and 150 small sounds, all drawn in Python and played on a white monitor in a morning room. Every step is below, with the prompts.  


![THE FILM ITSELF](assets/image-0001.webp)


*THE FILM ITSELF*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 14 seconds. Four scenes, one logo.  


![01 · READING THE PHOTO](assets/image-0003.webp)


*01 · READING THE PHOTO*


![03 · BY ITEM](assets/image-0004.webp)


*03 · BY ITEM*


![THE LOGO](assets/image-0005.webp)


*THE LOGO*

01. **A made-up bill-splitting app and a four-verb story: snap the receipt, read it, split it, settle up.**

02. **White cards in real 3D perspective, each landing on a damped spring, drawn with skia in Python.**

03. **Our own editor on a white monitor, in a sage room lit by morning sun from Blender.**

04. **No voice: a G-major groove at 112 BPM plus 150 UI sounds, −14 LUFS.**

### Page 3

STEP 01 / 10  ·  THE STORY  

#### Four verbs, one logo.  

A product film needs a story, not a feature list. Halvo’s whole pitch fits in four verbs, and every scene is one verb with one headline.  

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

Invent a small app and write a 14-second launch film for it. Four scenes, each one verb with a 3-4 word headline, then the logo and a tagline. For every scene list the UI cards on screen and the one tap that moves the story on.


```

### Page 4

STEP 02 / 10  ·  THE MOTION  

#### Cards in 3D, landing on springs.  

Every card is a flat panel turned in real perspective. It arrives tilted and a damped spring pulls it flat, so it lands with a small overshoot instead of stopping dead.  

**THREE SPRINGS FROM THE FILM AND A PLAIN EASE**  

1  

0.5  

0  

people pop in +18 % a card lands +8 % the toggle +7 %  

plain ease, no overshoot 0 to 1.1 s  

01. **A matrix, not a fake**

Each card gets a 4x4 matrix: perspective at 2,600 px, then tilt on x and y. Its shadow and its contents tilt with it.  

02. **One formula for all**

Stiffness and damping change per element: people pop with a bounce, big cards settle softly, the toggle snaps over fast.  


#### PROMPT — CARDS ON SPRINGS

```text

Draw each UI card as a flat panel in 3D: a 4x4 perspective matrix with tilt on x and y. Bring it in tilted and let a damped spring pull it flat. Give avatars more bounce than big cards. Plot the spring curves before rendering.


```

### Page 5

STEP 03 / 10  ·  SCENES 01 + 02  

#### Snap, then read every line.  


![THE SCAN (CARD LAYER)](assets/image-0006.webp)


*THE SCAN (CARD LAYER)*


![24 STEPS](assets/image-0003.webp)


*24 STEPS*


![EVERY LINE, A TICK](assets/image-0007.webp)


*EVERY LINE, A TICK*

01. **Brackets that hunt**

Four corner brackets start wide and spring onto the receipt, then a green scan line sweeps it top to bottom.  

02. **A bar you can count**

The reading bar fills in 24 steps, one soft tick each, and ends on a check: totals match the photo.  

03. **Lines that confirm**

Each line gets a solid sweep that fades to a tint, plus a tick, 0.15 s apart. A check badge pops over the list to close the scene.

### Page 6

STEP 04 / 10  ·  SCENES 03 + 04  

#### Numbers that add up.  

Viewers pause on numbers. Every figure in the film is real arithmetic, so nothing breaks when someone checks.  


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

01. **By item, not equally**

One tap on By item and the four even shares re-flow into what each person ordered, bars and all.  

02. **Paid back, live**

A ring fills as three friends pay, $132.10 back to you, and the label flips to Settled.

### Page 7

STEP 05 / 10  ·  THE CUTS  

#### No crossfades. Push and flip.  

The first render faded one card into the next. For a few frames two half-transparent cards sat on top of each other and read as mush.  


![FIRST TRY: A FADE](assets/image-0011.webp)


*FIRST TRY: A FADE*


![NOW: PUSH](assets/image-0012.webp)


*NOW: PUSH*


![FLIP, OUT](assets/image-0013.webp)


*FLIP, OUT*


![FLIP, IN](assets/image-0014.webp)


*FLIP, IN*

01. **Push**

The list leaves left while the camera view arrives from the right, 800 px behind it. Never both in one spot.  

02. **Flip**

The camera view turns edge-on, then the receipt card turns in from the other side. The old one is gone before the new one shows.  


#### PROMPT — THE CUTS

```text

Replace every crossfade between cards with a push (the next card 800 px behind the old one) or a flip (old card turns edge-on and goes, then the new one turns in). No frame may show two cards half-transparent.


```

### Page 8

STEP 06 / 10  ·  THE LOGO  

#### A logo that doesn’t say stop.  


![FIRST TRY](assets/image-0015.webp)


*FIRST TRY*


![NOW](assets/image-0016.webp)


*NOW*


![THE END CARD](assets/image-0017.webp)


*THE END CARD*

01. **Read it at a glance**

The first coin was cut on a diagonal. White circle, diagonal bar: a no-entry sign. Nobody wants “stop” on a payment app.  

02. **Two halves, upright**

Now the slit is vertical and the right half sits a little lower. The halves slide together on a spring, then the wordmark rises letter by letter.  


#### PROMPT — THE ICON CHECK

```text

Draw an app icon for [your app] and show it to me at 48 px and at 512 px. Tell me what a stranger would read in it at the small size before you animate anything.


```

### Page 9

STEP 07 / 10  ·  THE ROOM  

#### A morning room, a white monitor.  

The room is a Blender scene rendered once, as light passes. The screen stays dark in the render; the film goes in afterwards, every frame.  


![ROOM LIGHT, SCREEN OFF](assets/image-0018.webp)


*ROOM LIGHT, SCREEN OFF*


![THE SCREEN’S LIGHT](assets/image-0019.webp)


*THE SCREEN’S LIGHT*


![TOGETHER](assets/image-0020.webp)


*TOGETHER*

01. **Light from the picture**

The screen’s own light is a separate pass, tinted by the average colour on screen each frame, so the desk brightens with the white cards.  

02. **White that stays white**

The white bezel first came out nearly black. More fill light and a brighter sky fixed it without washing out the sun.  


#### PROMPT — THE ROOM (BLENDER)

```text

Build a desk scene in Blender: sage wall, morning sun from the left through a window, a white monitor, a linen lamp, an oak desk. Render separate passes for the room light, the screen’s light and a screen mask, plus the screen’s four corners.


```

### Page 10

STEP 08 / 10  ·  OPENING + EDITOR  

#### Start inside, then pull out.  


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

01. **Tight first**

The reel opens at 1.4× inside the player, so the first frame is the app, not a room. At 0.85 s the camera pulls out in one second.  

02. **A filmed screen**

Viewing-angle falloff, a faint veil, the lamp on the glass and 0.25 % moire. At 1 % the moire showed up as stripes on the light film.

### Page 11

STEP 09 / 10  ·  THE VERSIONS  

#### One edit, five looks.  

This film exists in five colours and five rooms. One switch swaps the palette, the editor and the room; the story, the timing and the sound never move.  


![EMERALD ·](assets/image-0024.webp)


*EMERALD ·*


![COBALT](assets/image-0025.webp)


*COBALT*


![CORAL](assets/image-0026.webp)


*CORAL*


![BERRY](assets/image-0027.webp)


*BERRY*


![AMBER](assets/image-0028.webp)


*AMBER*

**THIS LOOK: EMERALD**  

ACCENT #0E9A6A on the cards, the headline word, the icon  

EDITOR forest charcoal  

ROOM sage limewash wall, morning sun from the left through a window  

MONITOR white, silver chin, round white stand  

DETAILS linen lamp, light oak desk, white mug; taskbar clock 9:24 AM  

STAYS every word, every move, the timing, all 150 sounds  


#### PROMPT — MORE LOOKS

```text

Make 4 more versions of this film. Keep the text, timing and sound. Per version change the accent colour, the editor theme, the room (wall, light, monitor finish, mug) and the taskbar clock. Render all five.


```

### Page 12

STEP 10 / 10  ·  SOUND + QA  

#### 150 sounds, then check.  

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

##### 864 frames at 60 fps; the only big jumps sit inside the opening pull-out.  

##### −14 LUFS, true peak −1.7 dBTP: loud enough, never clipping.  

##### Every number on screen checked by hand: 184.20, 132.10 and the four shares.

### Page 13

**RUN IT ALL WITH CLAUDE**  

#### Your app. One prompt. A few rounds.  

Claude Coderuns Python, skia, Blender and ffmpeg on your machine. That is how this film was built. You still watch it and ask for fixes.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion designer.
1. Invent [your app] + a 4-verb story, 14 s.
2. UI cards in 3D perspective, each on a spring.
3. One tap per scene: cursor, press, ripple.
4. Push and flip between cards, no crossfades.
5. Logo: icon + wordmark + tagline.
6. Play it in an editor on a monitor.
7. A light groove + a sound per move, -14 LUFS.

[attach your app idea + a reel you like]


```
