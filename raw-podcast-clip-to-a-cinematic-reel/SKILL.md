---
title: "Raw podcast clip to a cinematic reel"
category: "video-editing"
subcategory: "raw-to-finished-edits"
original_pages: 12
promotional_pages_excluded: 2
embedded_images_extracted: 15
vector_figure_crops: 0
---

# Raw podcast clip to a cinematic reel

> Video editing & reels / raw to finished edits

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A raw podcast clip.Now make it cinematic.  

The exact workflow behind the before/after you just watched — and the prompts to run it with Claude.  


![Storyboard](assets/image-0001.webp)


*Storyboard*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 33 seconds. 15 scenes,  

#### a new shot every 2 s.  


![BEFORE — STORYBOARD AFTER — THE EDIT](assets/image-0003.webp)


*BEFORE — STORYBOARD AFTER — THE EDIT*


![Embedded image from page 2](assets/image-0004.webp)

01. **One clean 9:16 clip, cut from the 4K episode.**

02. **A B-roll shot or a designed page on every key line.**

03. **Whip, zoom-blur and punch-in cuts, every 1.5–3 s.**

04. **Composites that make it feel shot for this story.**

### Page 3

**STEP 01 / 07**  

#### Cut a clean 9:16 from the source.  

Don’t start from someone’s clip. Get thefull episode in 4K and cut your own 30 seconds. Follow the episode’s own camera cuts and give each camera one fixed 9:16 window — no drifting crop. End on a word that lands.  


![THE 4K EPISODE — THE WINDOW IS THE REEL](assets/image-0005.webp)


*THE 4K EPISODE — THE WINDOW IS THE REEL*


#### PROMPT — COPY INTO CLAUDE

```text

Write a Python script: cut [start]–[end] of this 4K episode to 1080×1920. Detect the episode’s camera cuts, classify each shot (host close-up, guest close-up, two-shot) and use one fixed 9:16 window per shot type. End exactly after the word “[word]”.


```

### Page 4

**STEP 02 / 07**  

#### One visual per line.  

Read the transcript and give every lineone literal picture— a stock shot or a page you design. Go back to the face for the punchlines.  

THIS REEL, SCENE BY SCENE  

0 s 33 s  

face (6) B-roll (8) page (1)  

LINE → PICTURE, A FEW ROWS  

MONASTERY a monk walking through tall grass  

SHARE EARLY texting “Starting my podcast!!” — the project card stuck at 12 %  

50 % a paper page: 100 → 50 %, half the bar breaks off  

ENERGY… a candle; three pills struck out as it’s blown out  

BLURT IT OUT a guy on a cloud turns his laptop: “I’m starting a podcast!”  

VALIDATION black & white applause, the words spaced across

### Page 5

**STEP 03 / 07**  

#### Storyboard every  

#### scene.  

Trace each scene in pencil: arrows for every move, a marker on the keyword, two notes for what happens. Thenplay the sketches at the real timingswith the voice — an animatic. If the story reads as a sketch, it will read as an edit.  


![Embedded image from page 5](assets/image-0006.webp)


![Embedded image from page 5](assets/image-0007.webp)


![Embedded image from page 5](assets/image-0008.webp)


#### PROMPT — COPY INTO CLAUDE

```text

Turn this scene list into storyboard panels. For each scene: what’s on screen, arrows for what moves and how it cuts in, the keyword to highlight, one note for the graphic and one for sound, and the exact time range.


```

### Page 6

**STEP 04 / 07**  

#### Cuts thatmove, words that land.  

01. **Whip**

5 frames: both shots slide sideways under a heavy horizontal blur. Into and out of B-roll.  

02. **Zoom-blur**

The old shot zooms in with a radial blur for 2 frames, the new one settles from 112 %.  

03. **Punch-in**

Back on the face: a hard cut that settles from 105 %, a slow push while he talks.  

04. **Captions**

Small sans, word by word. The keyword big, alone, in a gold script.  


![Embedded image from page 6](assets/image-0009.webp)


![Embedded image from page 6](assets/image-0010.webp)


![Embedded image from page 6](assets/image-0011.webp)

### Page 7

**STEP 05 / 07**  

#### Composites that sell the story.  

01. **A line behind the subject**

Cut the subject out with an AI matte; draw the glowing line between the background and them, so it passes behind.  

02. **UI inside the screen**

Track the phone’s screen and warp your own chat into it, lit by the screen — never a card floating on top.  

03. **Someone in the sky**

Key the backdrop, clean the edges, and put a separate cloud bank in front.  

04. **A candle blown out**

The flame leans and dies into the wick, the room goes dark, smoke rises.  


![Embedded image from page 7](assets/image-0012.webp)


![Embedded image from page 7](assets/image-0013.webp)


![Embedded image from page 7](assets/image-0014.webp)


![Embedded image from page 7](assets/image-0015.webp)

### Page 8

**STEP 06 / 07**  

#### Sound that’s clean.  

01. **Clean voice**

Fill the episode’s digital-silence gaps with its own room tone; compress gently so the limiter never pumps.  

02. **An effect on every event**

Whoosh on whips, air-zoom on zooms, a low hit on big reveals, pops on UI, a clink on the cheers.  

03. **Measured, not guessed**

Cut hits about 4 dB under the voice, UI sounds 8–14 dB under.  

04. **Trim every sound**

Tails under 0.3 s, no beds under the voice — they read as noise.  

05. **No music in the file**

Add a licensed track in the app. Export 1080×1920, 25 fps, −14 LUFS.

### Page 9

**STEP 07 / 07**  

#### The QA pass before  

#### you post.  

Every line has its picture, on the word.  

No caption half-typed at a cut; nothing over the face.  

Graphics live in the shot — on the screen, behind the subject.  

Headphones on: no hiss, no tails, no gap in the room tone.  

No footage, fonts or sounds from the reels you studied.  

Under 35 s, ends on the strongest word.  

Then watch it once on your phone, sound on — the way your audience will.

### Page 10

**RUN IT ALL WITH CLAUDE**  

#### One prompt. The whole edit plan.  

Give Claude your clip’s transcript and a few reels whose style you like, and it plans the scenes, the stock, the composites and the sound. WithClaude Codeit can also build it on your computer — cutting (ffmpeg), mattes and tracking (Python), the render. That’s how the reel in this guide was made.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my short-form video editor. Attached: the transcript of
a 30 s podcast clip with word timings, and 3 reels whose style
I like.
1. Their style: cut rhythm, transitions, captions, colour.
2. A scene list for my clip: in, out, face / B-roll / page,
what’s on screen, the word it lands on.
3. A stock search term per B-roll.
4. Where a composite would sell it.
5. An SFX cue per event, level vs the voice. No music.
Return a table I can build from.

[attach transcript + reels]


```
