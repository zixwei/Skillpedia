---
title: "Raw talking head to a scroll-stopping reel"
category: "video-editing"
subcategory: "raw-to-finished-edits"
original_pages: 12
promotional_pages_excluded: 2
embedded_images_extracted: 11
vector_figure_crops: 0
---

# Raw talking head to a scroll-stopping reel

> Video editing & reels / raw to finished edits

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A raw talking head.Now make it stop the scroll.  

The exact workflow behind the before/after you just watched — and the prompts to run it with Claude.  


![Raw footage](assets/image-0001.webp)


*Raw footage*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 27 seconds. 12 scenes,  

#### one clean story.  


![BEFORE — RAW FOOTAGE AFTER — THE EDIT](assets/image-0003.webp)


*BEFORE — RAW FOOTAGE AFTER — THE EDIT*


![Embedded image from page 2](assets/image-0004.webp)

01. **One clean clip from a 4K video — her voice only, no music.**

02. **A picture or a graphic on every line.**

03. **Graphics that live inside the shot.**

04. **Our fonts, colours and sound.**

### Page 3

**STEP 01 / 07**  

#### Find a raw talking head.  

Creators in your niche post long videos on YouTube — in 4K, often withno musicunder the voice. Preview frames before you download, pick 30 seconds that tell a story, and cut one fixed 9:16 window on the face.  


![THE 4K VIDEO — THE WINDOW IS THE REEL](assets/image-0005.webp)


*THE 4K VIDEO — THE WINDOW IS THE REEL*


#### PROMPT — COPY INTO CLAUDE

```text

Write a Python script: from this 4K video cut [start]–[end] to 1080×1920 with a fixed 9:16 window centred on the face. Cut only in the quiet between words, then transcribe the clip again to check that no word was clipped.


```

### Page 4

**STEP 02 / 07**  

#### One picture per line.  

Read the transcript and give every lineone literal picture— a stock shot, a composite or a page you design. Come back to her face for the turns.  

THE EDIT, SCENE BY SCENE  

0 s 27 s  

her (7) B-roll (3) page (2)  

LINE → PICTURE, A FEW ROWS  

I QUIT she teleports in  

BRAND brand palettes spread on the floor  

NICHE her profile on a phone: one template, one topic  

A LOT OF three creators on one screen  

INVESTED comments fly out of a phone, the focus racks onto them  

LOSE a follower count falling: 12,480 → 8,164

### Page 5

**STEP 03 / 07**  

#### Open with a teleport.  

01. **Enter soft**

The first frames come in out of focus and a little dark, then settle.  

02. **Scan her in**

Her silhouette flashes solid white on every other frame — three times, like a fast scanner.  

03. **Clear the room**

A white haze washes over the room behind her and clears; she stays sharp.  

04. **One zap per flash**

A short electric crackle on each flash, quiet under her first word.  


![FLASH](assets/image-0006.webp)


*FLASH*


![SETTLED](assets/image-0007.webp)


*SETTLED*

### Page 6

**STEP 04 / 07**  

#### Graphics that live in the shot.  

01. **A screen that’s real**

Track a green-screen phone and put her profile on it — every post the same template. The Dynamic Island stays on top.  

02. **Out of the phone**

Push in gently between her face and the phone; comments fly out of it.  

03. **Rack the focus**

As they land, blur and dim the footage — the messages are the only sharp thing.  

04. **A light sweep**

A soft band of light crosses each card as it lands; older ones step back.  


![Embedded image from page 6](assets/image-0008.webp)


![Embedded image from page 6](assets/image-0009.webp)

### Page 7

**STEP 05 / 07**  

#### Lists on one screen.  

01. **Don’t flash through a list**

Three half-second cuts read as noise. Put all three on one screen.  

02. **Cards in, one by one**

Three tilted cards fly in; each label fades up on the word it belongs to.  

03. **A number gets a page**

“Lose a lot of people” becomes a follower count rolling down, unfollows fading in one by one.  

04. **Clean entrances**

Fade and rise a few pixels — no overshoot, no flying in from the side.  


![Embedded image from page 7](assets/image-0010.webp)


![Embedded image from page 7](assets/image-0011.webp)

### Page 8

**STEP 06 / 07**  

#### Cuts and sound that hit.  

01. **Match the cut to the word**

Whip and zoom-blur between scenes, a spin on “pivot”, a glitch out of the comments.  

02. **Make the messages sing**

An air whoosh as each comment flies, a glassy tone when it lands — pitched up a step each time.  

03. **A glitch has three layers**

A digital crack as it starts, the hit on the cut, a short sub thump under it.  

04. **Measured levels**

Cut hits about 3 dB under the voice. Trim every tail under 0.3 s.  

05. **No music in the file**

Add a licensed track in the app. Export 1080×1920 at the source’s frame rate, −14 LUFS.

### Page 9

**STEP 07 / 07**  

#### The QA pass before  

#### you post.  

Every line has its picture, on the word.  

No word clipped at a cut — transcribe the edit again.  

Graphics sit in the shot; nothing floats over a face.  

Lists read: every label stays on screen long enough.  

No footage, fonts or music from the video you cut from.  

Under 30 s, ends on the strongest word.  

Then watch it once on your phone, sound on — the way your audience will.

### Page 10

**RUN IT ALL WITH CLAUDE**  

#### One prompt. The whole edit plan.  

Give Claude the transcript of your raw clip and a few frames, and it plans the scenes, the stock, the graphics and the sound. WithClaude Codeit can also do the work on your computer — the cut (ffmpeg), the mattes and tracking (Python), the render. That’s how the reel in this guide was made.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my short-form video editor. Attached: the transcript of
a 30 s talking-head clip with word timings, and frames every
0.5 s.
1. An opener for the first 2 s that isn’t text on a card.
2. A scene list: in, out, her / B-roll / page, what’s on
screen, the word it lands on.
3. Where a graphic can live inside a shot (a screen, a phone).
4. Lists on one screen, not quick cuts.
5. A transition + SFX cue per cut, level vs the voice. No
music.
Return a table I can build from.

[attach transcript + frames]


```
