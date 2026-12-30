---
title: "Raw take to a data reel"
category: "video-editing"
subcategory: "raw-to-finished-edits"
original_pages: 13
promotional_pages_excluded: 2
embedded_images_extracted: 13
vector_figure_crops: 0
---

# Raw take to a data reel

> Video editing & reels / raw to finished edits

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A raw take, turned into a data reel.  

The exact workflow behind the before/after you just watched — and the prompts to run it with Claude.  


![Raw footage](assets/image-0001.webp)


*Raw footage*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 21 seconds. Every number on screen.  


![BEFORE — RAW TAKE AFTER — THE EDIT](assets/image-0003.webp)


*BEFORE — RAW TAKE AFTER — THE EDIT*


![Embedded image from page 2](assets/image-0004.webp)

01. **Built to the client’s brief: font, colour, layout, hook.**

02. **Every number becomes a card, a counter or a bar.**

03. **His face stays on screen the whole time.**

04. **A sound on every move, under the voice.**

### Page 3

**STEP 01 / 08**  

#### Start from the brief.  

The client sent rules, not a mood. Turn them into a spec beforethe first cut — every choice after that just follows it.  

THE BRIEF, AS A SPEC  

HOOK an animation inside the first 5 seconds  

FACE visible the whole time  

LAYOUT split screen: white animation on top, face below  

TYPE Helvetica Bold — white on video, black on animations  

COLOUR one accent: #007EFF  

DATA numbers become graphics  

THIS REEL, SECTION BY SECTION  

0 s 21 s  

face (3) split (3) B-roll (1)

### Page 4

**STEP 02 / 08**  

#### Captions on the word.  

01. **Word timings, checked**

Transcribe with word timestamps, then check each onset against the voice’s loudness — models drift by a tenth of a second.  

02. **A hair early**

Each caption lands 0.05 s before the word is heard. 1–3 words at a time.  

03. **One key phrase in blue**

“KEY DATA” sits in a solid #007EFF box; everything else is white with a soft shadow.  


![KEY PHRASE](assets/image-0005.webp)


*KEY PHRASE*


![ONE WORD](assets/image-0006.webp)


*ONE WORD*

### Page 5

**STEP 03 / 08**  

#### Split screen, face on 55%.  

01. **Animation on top**

A white panel holds the graphics, with a very slow push-in so it never sits dead.  

02. **Face below, bigger**

The face gets 55% of the frame — the brief says he stays visible, so he stays big.  

03. **Caption on the seam**

A fixed-width dark pill just under the split; the words swap inside it, no pop.  


![ONE CARD](assets/image-0007.webp)


*ONE CARD*


![TWO CARDS](assets/image-0008.webp)


*TWO CARDS*

### Page 6

**STEP 04 / 08**  

#### Cards that rise.  

01. **Photo on a blue tray**

Each fact is a photo card with its line in a blue label pill.  

02. **Rise, overshoot, settle**

The card scrolls up from below in 0.6 s, grows from 90% and lands with a small overshoot.  

03. **Blur and glow**

Motion blur follows the travel; a light-blue glow swells behind it and fades.  

04. **Make room**

The old card scrolls out — or lifts up and fades back — as the next one arrives.  


![GLOW BEHIND MOTION BLUR ON THE RISE](assets/image-0009.webp)


*GLOW BEHIND MOTION BLUR ON THE RISE*


![Embedded image from page 6](assets/image-0010.webp)

### Page 7

**STEP 05 / 08**  

#### Numbers as graphics.  

01. **Count it up**

71,830 counts from zero in 1.7 s, easing out, and lands as he finishes the line.  

02. **Today vs later**

Two bars on one baseline: TODAY in solid blue, 2028 as a dashed outline that fills on “expected”.  


![COUNTER BARS](assets/image-0011.webp)


*COUNTER BARS*


![Embedded image from page 7](assets/image-0012.webp)


#### PROMPT — COPY INTO CLAUDE

```text

Here's my transcript. List every number I say. For each, pick one graphic — counter, bar, line or card — and the 2–4 words that go with it.


```

### Page 8

**STEP 06 / 08**  

#### End on the city.  

01. **A whip into B-roll**

A vertical blur pulls us out of the split onto a tower shot, slowly tilting up.  

02. **Two lines, two sides**

The small line slides in from the left, the big one from the right.  

03. **The line climbs**

A neon-green line draws up the screen and tops out as “+40%” lands; the shot grades darker under it.  


![Embedded image from page 8](assets/image-0013.webp)

### Page 9

**STEP 07 / 08**  

#### Sound for every move.  

01. **The hook hits**

A whoosh and a low sub drop on the first split screen.  

02. **Cards land**

A soft pop each time a card settles.  

03. **Big numbers ring**

A ding only on the first and the last number — not on every one.  

04. **Data sounds digital**

A sped-up, high-passed HUD tick while the green line draws.  

05. **Under the voice**

Effects 14–22 dB below him, limited to −1 dB. Music goes on in the app.

### Page 10

**STEP 08 / 08**  

#### The QA pass before  

#### you post.  

Every rule of the brief is on screen.  

Something moves in the first 5 seconds.  

His face is visible in every frame.  

Every number he says is shown.  

Captions land on the word, never over his face.  

One accent colour, one font.  

Then watch it once on your phone, sound on — the way your audience will.

### Page 11

**RUN IT ALL WITH CLAUDE**  

#### One prompt. The whole edit plan.  

Give Claude the client’s brief and your transcript, and it plans every section, caption, card and sound. WithClaude Codeit can also build it on your computer — word timings (Whisper), graphics (Python), render (ffmpeg). That’s how the reel in this guide was made.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my short-form video editor. Below: my client's brief
and the transcript of a raw talking head with word timings.
1. Turn the brief into a spec: layout, font, colour, hook.
2. Split the talk into sections: face, split screen, B-roll.
3. A graphic for every number: card, counter, bar or line.
4. Caption groups of 1-3 words, one key phrase in the accent
colour.
5. A sound cue per move, level under the voice. No music.
Return a table I can build from.

[paste the brief + transcript]


```
