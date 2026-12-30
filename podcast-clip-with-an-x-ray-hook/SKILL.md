---
title: "Podcast clip with an X-ray hook"
category: "video-editing"
subcategory: "raw-to-finished-edits"
original_pages: 12
promotional_pages_excluded: 2
embedded_images_extracted: 12
vector_figure_crops: 0
---

# Podcast clip with an X-ray hook

> Video editing & reels / raw to finished edits

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A podcast clip, X-rayed.  

The exact workflow behind the before/after you just watched — and the prompts to run it with Claude.  


![Raw footage](assets/image-0001.webp)


*Raw footage*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 28 seconds. 11 scenes,  

#### zero dead air.  


![BEFORE — RAW FOOTAGE AFTER — THE EDIT](assets/image-0003.webp)


*BEFORE — RAW FOOTAGE AFTER — THE EDIT*


![Embedded image from page 2](assets/image-0004.webp)

01. **One clip from a 4K podcast — every pause cut out.**

02. **An X-ray scan that fits her body opens the reel.**

03. **Graphics in the shot, the logic on pages.**

04. **Her voice and sound effects only — no music.**

### Page 3

**STEP 01 / 07**  

#### Cut the clip, then cut the air.  

Pick 25–30 s from a 4K episode that makeone argument: the worst question, why, and three better ones. Then shorten every pause over 0.2 s to 0.09 s — and zoom in a little on every jump cut so it looks intended.  


![THE 4K EPISODE — THE WINDOW IS THE REEL](assets/image-0005.webp)


*THE 4K EPISODE — THE WINDOW IS THE REEL*


#### PROMPT — COPY INTO CLAUDE

```text

Here is the transcript of a podcast episode with word timings. Find the 25–30 s that make one complete point. Give me in/out times per piece, then list every pause longer than 0.2 s inside them so I can cut it down to 0.09 s.


```

### Page 4

**STEP 02 / 07**  

#### An X-ray hook that fits her.  

01. **Cut her out first**

A person matte for every frame of the first second.  

02. **Scan line down**

Behind the line she turns into an X-ray — only inside her outline.  

03. **Two strobes**

Two single frames of her whole body in X-ray: the teleport beat.  

04. **Punch the reaction**

On “the worst”, zoom in on the host’s face.  


![SCAN](assets/image-0006.webp)


*SCAN*


![STROBE](assets/image-0007.webp)


*STROBE*


![PUNCH](assets/image-0008.webp)


*PUNCH*

### Page 5

**STEP 03 / 07**  

#### Put the idea in the shot.  

01. **A card, not a page**

A “Small talk mode” card slides up under her face.  

02. **Switch on the word**

Autopilot turns on exactly on “autopilot”, Curiosity turns off.  

03. **Keyword in a box**

Small white caption, the keyword in serif italic on a blue box.  

04. **Name the questions**

On the party B-roll, a chip pops for each question as she asks it.  


![Embedded image from page 5](assets/image-0009.webp)


![Embedded image from page 5](assets/image-0010.webp)

### Page 6

**STEP 04 / 07**  

#### Draw the logic on a page.  

##### When she explainswhy, leave her face for a page that shows it. Come back to her for the opinion.  

THE EDIT, SCENE BY SCENE  

0 s 28 s  

her (6) B-roll (1) page (4)  

LINE → PICTURE  

WHAT DO YOU DO? X-ray scan, then the host’s reaction  

AUTOPILOT a switch flips in a card  

chips on a party B-roll  

**FROM / KIDS / MARRIED**  

DEAD ENDS lines run into a wall  

THREE QUESTIONS cards 01, 02, 03 on one page

### Page 7

**STEP 05 / 07**  

#### Three answers, one screen.  

01. **One card per question**

Numbered 01, 02, 03 — white, soft shadow.  

02. **Words land as she speaks**

Each word appears on its own timing, the key words in blue italic.  

03. **Stack, don’t replace**

Earlier cards dim when a new one comes; she returns in between.  

04. **Close the list**

At the end all three light up with a check mark.  


![Embedded image from page 7](assets/image-0011.webp)


![Embedded image from page 7](assets/image-0012.webp)

### Page 8

**STEP 06 / 07**  

#### Sound, not music.  

01. **The scan**

An electric whoosh as the line sweeps down.  

02. **The strobes**

A crackle zap on each, a low hit under the first.  

03. **The keywords**

A small pop when a blue box lands.  

04. **The cuts**

Whips and air whooshes, 3–5 dB under the voice.  

05. **One master**

Voice + effects to −14 LUFS with a limiter. Music goes on in the app.

### Page 9

**STEP 07 / 07**  

#### The QA pass before  

#### you post.  

Lips in sync on every shot — check where audio and video start in your source file.  

Motion stays smooth after the cuts — no doubled frames.  

No text or logos from the episode in your frame.  

The X-ray never leaves her outline.  

Every keyword lands on its word.  

No word clipped at a cut — transcribe the edit again.  

Then watch it once on your phone, sound on — the way your audience will.

### Page 10

**RUN IT ALL WITH CLAUDE**  

#### One prompt. The whole edit plan.  

Give Claude the transcript of your clip, and it plans the cut, the hook, the graphics and the sound. WithClaude Codeit can also do the work on your computer — the cut (ffmpeg), the matte and the X-ray (Python), the render. That’s how the reel in this guide was made.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my short-form video editor. Attached: the transcript of
a 30 s podcast clip with word timings.
1. Every pause over 0.2 s to cut, and a punch-in on each cut.
2. A hook effect for the first second that sits on the
speaker.
3. A scene list: in, out, speaker / B-roll / page, what’s on
screen, the word it lands on.
4. Any list in the clip as cards on one screen.
5. A transition + SFX cue per cut, level vs the voice. No
music.
Return a table I can build from.

[attach transcript]


```
