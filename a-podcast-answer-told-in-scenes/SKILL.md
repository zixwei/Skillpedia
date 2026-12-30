---
title: "A podcast answer, told in scenes"
category: "visual-storytelling"
subcategory: "scene-based-stories"
original_pages: 13
promotional_pages_excluded: 2
embedded_images_extracted: 15
vector_figure_crops: 0
---

# A podcast answer, told in scenes

> Visual storytelling / scene based stories

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A podcast answer, told in scenes.  

The exact workflow behind the before/after you just watched — and the prompts to run it with Claude.  


![Raw footage](assets/image-0001.webp)


*Raw footage*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 25 seconds. A new picture  

#### for every idea.  


![BEFORE — RAW FOOTAGE AFTER — THE EDIT](assets/image-0003.webp)


*BEFORE — RAW FOOTAGE AFTER — THE EDIT*


![Embedded image from page 2](assets/image-0004.webp)

01. **One answer from a 4K podcast — every pause cut out.**

02. **An X-ray scan on her opens the reel.**

03. **A list as a carousel, a keyword on eight screens.**

04. **Her voice and sound effects only — no music.**

### Page 3

**STEP 01 / 08**  

#### Cut the answer, then cut the air.  

Asked for three skills, she gives the first one as a story: your circle, the bouncer, the red flag. Take those 25 s from the 4K episode, shorten every pause over 0.2 s to 0.09 s, and drop the one stumble under a B-roll.  


![THE 4K EPISODE — THE WINDOW IS THE REEL](assets/image-0005.webp)


*THE 4K EPISODE — THE WINDOW IS THE REEL*


#### PROMPT — COPY INTO CLAUDE

```text

Here is a podcast transcript with word timings. Find the 25–30 s where she makes one point with a picture in it. Give me in/out times per piece, every pause over 0.2 s to shorten, and any restart I should cut.


```

### Page 4

**STEP 02 / 08**  

#### An X-ray hook that fits her.  

01. **Cut her out first**

A person matte for every frame of the opening shot.  

02. **Scan line down**

Behind a red line she turns into an X-ray — only inside her outline.  

03. **Two strobes**

Two single frames of her whole body in X-ray, then the shot is clean.  

04. **Who is talking**

A file card slides in: name, former Secret Service agent. VETTED stamps on it.  


![SCAN](assets/image-0006.webp)


*SCAN*


![STROBE](assets/image-0007.webp)


*STROBE*


![NAME CARD](assets/image-0008.webp)


*NAME CARD*

### Page 5

**STEP 03 / 08**  

#### One picture per idea.  

Read the transcript and give every ideaone literal picture. Stay on her face while she builds the point; leave it when she names something you can show.  

THE EDIT, SCENE BY SCENE  

0 s 25 s  

her (1) B-roll (3) page (3)  

LINE → PICTURE  

WHO’S IN YOUR CIRCLE a red ring behind her, people on it  

THE BOUNCER a guard, a push-in, a guest list  

a card carousel above her  

**COMES IN / STAYS / OUT**  

DRAMA an argument, messages arriving  

RED FLAG the phrase on eight screens  

THEIR → YOUR DRAMA a page that rewrites itself  

BLEED INTO YOURS red dye in clear water

### Page 6

**STEP 04 / 08**  

#### Graphics in the shot.  

01. **Behind her, not on her**

The ring draws itself behind her head — her matte keeps it out of her hair.  

02. **A list on the B-roll**

Push in on the guard as he’s named; a guest list ticks family and friends, crosses out drama.  

03. **Calm arrivals**

Messages slide in one every half second — never three pops at once.  

04. **Keep the background quiet**

Blur the street behind the guard so no shop sign competes.  


![Embedded image from page 6](assets/image-0009.webp)


![Embedded image from page 6](assets/image-0010.webp)


![Embedded image from page 6](assets/image-0011.webp)

### Page 7

**STEP 05 / 08**  

#### A list as a carousel.  

01. **The sheet rises**

On the cut a light page slides up over her, levelling out from a slight tilt.  

02. **One card per item**

A tall card with the clip, a red label under it, numbered 01–03.  

03. **Whip, then glide**

Each new item throws the strip sideways — five fast blurred frames, then a slow settle.  

04. **Neighbours peek**

The last card stays at the left edge, the next fades in at the right, both veiled.  


![WHIP](assets/image-0012.webp)


*WHIP*


![SETTLED](assets/image-0013.webp)


*SETTLED*

### Page 8

**STEP 06 / 08**  

#### One word, many screens.  

01. **Build your own screens**

A search, a post, an article, notes, a dictionary, a chat, a forum, a poster.  

02. **Dead centre, every time**

The phrase sits on the same spot; everything around it is blurred.  

03. **One steady push**

Five frames per screen, one slow zoom through all of them — no shaking.  

04. **Then a page with beats**

A red line crosses out “their” slowly, “your” stamps on, a box sweeps over “drama”.  


![Embedded image from page 8](assets/image-0014.webp)


![Embedded image from page 8](assets/image-0015.webp)

### Page 9

**STEP 07 / 08**  

#### Sound, not music.  

01. **The hook**

An electric whoosh with the scan, a zap on each strobe, a thud on the stamp.  

02. **The carousel**

A whoosh as the sheet rises, a fast swoosh on every whip, a pop as a label lands.  

03. **The montage**

A tick on every screen, a glitch on every third, a hit into the page.  

04. **The ending**

A water drop as the dye hits, a low swell under “yours”.  

05. **One master**

Loudest effect about 4 dB under the voice, −14 LUFS. Music goes on in the app.

### Page 10

**STEP 08 / 08**  

#### The QA pass before  

#### you post.  

Lips in sync — check where audio and video start in your source file.  

No doubled frames: a 24 fps stock clip in a 30 fps edit gets interpolated.  

Nothing from the episode in frame — not even inside a whip.  

The ring and the X-ray never cross her outline.  

Every label stays on screen long enough to read.  

No word clipped at a cut — transcribe the edit again.  

Then watch it once on your phone, sound on — the way your audience will.

### Page 11

**RUN IT ALL WITH CLAUDE**  

#### One prompt. The whole edit plan.  

Give Claude the transcript of your clip, and it plans the cut, the hook, the scenes and the sound. WithClaude Codeit can also do the work on your computer — the cut (ffmpeg), the mattes and the carousel (Python), the render. That’s how the reel in this guide was made.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my short-form video editor. Attached: the transcript of
a 25 s podcast answer with word timings.
1. Every pause over 0.2 s to cut, and a punch-in on each cut.
2. A hook effect for the first second that sits on the
speaker.
3. One picture per idea: in, out, speaker / B-roll / page, the
word it lands on.
4. Any list as a card carousel; one keyword for a montage.
5. A transition + SFX cue per cut, level vs the voice. No
music.
Return a table I can build from.

[attach transcript]


```
