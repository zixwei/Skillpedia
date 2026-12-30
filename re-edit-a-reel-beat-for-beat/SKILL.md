---
title: "Re-edit a reel beat for beat"
category: "video-editing"
subcategory: "rebuild-and-restyle"
original_pages: 11
promotional_pages_excluded: 2
embedded_images_extracted: 10
vector_figure_crops: 0
---

# Re-edit a reel beat for beat

> Video editing & reels / rebuild and restyle

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### Re-edit a reel, beat for beat. Make it yours.  

The exact workflow behind the before/after you just watched — and the prompts to run it with Claude.  


![Raw footage](assets/image-0001.webp)


*Raw footage*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### Same footage. Same timing. Your brand.  


![BEFORE — THE ORIGINAL AFTER — THE RE-EDIT](assets/image-0003.webp)


*BEFORE — THE ORIGINAL AFTER — THE RE-EDIT*


![Embedded image from page 2](assets/image-0004.webp)

01. **Every title, caption and logo lifted off — a clean A-roll.**

02. **The original edit rebuilt beat for beat, in new type and colour.**

**03.44 seconds cut to 30.**  

04. **Two graphic scenes and a new sound design.**

### Page 3

**STEP 01 / 06**  

#### Map the edit before  

#### you touch it.  

The finished reelisthe reference. Write down every text event — the words, the frame it enters and leaves, where it sits, how big, how it moves — and every punch zoom. Then nothing gets lost when you rebuild it.  

THIS REEL, MAPPED (≈70 EVENTS)  

TITLES big words behind her head: LET ME, YOUR PROPERTY, BUT  

CAPTIONS word by word on her chest, a serif accent on key lines  

MOTION slide, drop, blur-in, melt-out, neon flicker  

ZOOMS fast punch-ins — the text zooms with the footage  

LOGOS Zillow, Homes.com, a chat bubble at the end  


#### PROMPT — COPY INTO CLAUDE

```text

Here are frames from my reel every 0.1 s. List every on-screen text: the words, first and last frame, position, size, font, how it enters and leaves, and whether it sits behind me. Add every zoom. Return it as a table.


```

### Page 4

**STEP 02 / 06**  

#### Pull out a clean  

#### A-roll.  

Usevideo inpainting, shot by shot, so the background is filled from real pixels of nearby frames. A person matte keeps her hair when the text sat behind her. The hard part is the entry and exit frames— blurred, half-faded letters hide there.  


![ORIGINAL CLEAN A-ROLL](assets/image-0005.webp)


*ORIGINAL CLEAN A-ROLL*


![Embedded image from page 4](assets/image-0006.webp)

TERMINAL — INPAINTING + PERSON MATTE  

git clone https://github.com/sczhou/ProPainter git clone https://github.com/PeterL1n/RobustVideoMatting

### Page 5

**STEP 03 / 06**  

#### Same beats, your  

#### look.  

Keep every timing and position from the map — change only the skin: new fonts, a new palette, your own logo chips and your own sound. Viewers feel the rhythm; the look is yours.  


![BEFORE AFTER](assets/image-0007.webp)


*BEFORE AFTER*


![Embedded image from page 5](assets/image-0008.webp)

**WHAT CHANGED**  

TYPE Bricolage Grotesque + Playfair Display  

COLOUR terracotta, caramel gold, espresso  

SOUND a click per word, whoosh + low hit on titles

### Page 6

**STEP 04 / 06**  

#### Cut it to 30 seconds.  

Keep the hook, the proof and the call to action — drop the lines that repeat the point. Cut only in the pauses between sentences, so every join sounds natural.  

THIS REEL, ON THE 44 S ORIGINAL  

**HOOK**  

**PROOF**  

**CTA**  

44 s  →  30 s  


#### PROMPT — COPY INTO CLAUDE

```text

Here's my transcript with word timestamps. Cut it to 25-30 s: keep the hook, the strongest proof and the call to action. Cut only in pauses, never mid-sentence. Return in/out timestamps and the final script.


```

### Page 7

**STEP 05 / 06**  

#### Borrow graphics fromother  

#### reels.  

A talking head needs a break. Take a scene from another reference and give it this video's words: her clip becomes the photo in a newspaper, then a card above a week that fills in, day by day.  


![Embedded image from page 7](assets/image-0009.webp)


![Embedded image from page 7](assets/image-0010.webp)

“the top 1% of agents” → front page “every single day” → a streak that fills  


#### PROMPT — COPY INTO CLAUDE

```text

From my script, pick 2 lines that deserve a graphic. For each, suggest a scene from these reference styles [describe them] that shows the line literally, using my own clip inside it.


```

### Page 8

**STEP 06 / 06**  

#### The QA pass before  

#### you post.  

Step through every text’s entry and exit, frame by frame.  

No trace on hair, hands or skin — and never repaint a face.  

Text that sat behind her still sits behind her.  

Your text rides the same zooms as the original.  

No old logo colour left at the edges.  

Every text pop has a sound.  

Then watch it once on your phone, sound on — the way your audience will.

### Page 9

**RUN IT ALL WITH CLAUDE**  

#### One prompt. The whole re-edit plan.  

Give Claude the reel and its transcript, and it maps the edit and plans the re-skin. WithClaude Codeit can also run it on your computer — word timing (Whisper), text removal (ProPainter + a person matte), render (Python + ffmpeg). That’s how the reel in this guide was made.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my short-form video editor. Below: frames of a finished
reel every 0.1 s and its transcript with word timestamps.
1. Map every text event: words, in/out frame, position, size,
motion, behind the person or not.
2. Plan a clean A-roll: what to inpaint, where a person matte
is needed.
3. Re-skin it: 2 fonts, a 3-colour palette, my own logo chips.
4. Cut to 25-30 s in the pauses.
5. Two graphic scenes and an SFX list.

[paste frames + transcript]


```
