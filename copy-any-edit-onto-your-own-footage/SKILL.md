---
title: "Copy any edit onto your own footage"
category: "video-editing"
subcategory: "short-form-reels"
original_pages: 13
promotional_pages_excluded: 2
embedded_images_extracted: 15
vector_figure_crops: 0
---

# Copy any edit onto your own footage

> Video editing & reels / short form reels

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### Copy any edit, on your footage.  

The exact workflow behind the before/after you just watched — and the prompts to run it with Claude.  


![Raw footage](assets/image-0001.webp)


*Raw footage*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 19 seconds. 10 scenes,  

#### one rhythm.  


![BEFORE — RAW FOOTAGE AFTER — THE EDIT](assets/image-0003.webp)


*BEFORE — RAW FOOTAGE AFTER — THE EDIT*


![Embedded image from page 2](assets/image-0004.webp)

01. **A viral edit broken into scenes, rebuilt on different footage.**

02. **Same scenes, moves and timing — only colours and fonts changed.**

03. **Every pause cut, every face sharp and whole.**

04. **Your own stock, pages and sound — nothing taken from the original.**

### Page 3

**STEP 01 / 08**  

#### Map the reference, scene by scene.  

Before you touch your footage, turn the edit you love into a list: where every cut is, what is on screen, how it moves, what the text does, how each scene hands over to the next.  

YOUR EDIT, SCENE BY SCENE  

0 s 19 s  

her (4) B-roll (2) page (4)  


#### PROMPT — COPY INTO CLAUDE

```text

Here are frames from a reel, every 3 frames, with timestamps. Find every cut. For each scene give me: start, end, what is on screen, the camera move, the text (size, font style, how it animates) and the transition into the next scene. Return a table.


```

### Page 4

**STEP 02 / 08**  

#### Find a raw that fits the scenes.  

If the original footage isn’t public, find a 4K talk with the same shape: the same kind of message, one short line for every scene. Cut those lines, then cut every pause and any swear word.  


![THE 4K SOURCE — THE WINDOW IS THE REEL](assets/image-0005.webp)


*THE 4K SOURCE — THE WINDOW IS THE REEL*


#### PROMPT — COPY INTO CLAUDE

```text

My reference has 10 scenes of these lengths: [list]. Here is a transcript of a 20-minute talk with word timings. Pick one line for each scene, in order, that carries the same idea. Give me in/out times and flag every pause over 0.15 s.


```

### Page 5

**STEP 03 / 08**  

#### Change only colours and fonts.  

Keep every position, size and move. Swap the palette and the typeone for one, so the edit feels like yours but keeps the rhythm that made it work.  

REFERENCE → YOURS  

BLUE PAGES orange pages  

RED NEON WORD cyan neon word  

GOLD A-ROLL WORDS ice-blue words  

THEIR SCRIPT FONT Pinyon Script  

THEIR CONDENSED FONT Big Shoulders  

THEIR BOLD SANS Outfit / Archivo Black  


![Embedded image from page 5](assets/image-0006.webp)


![Embedded image from page 5](assets/image-0007.webp)


![Embedded image from page 5](assets/image-0008.webp)

### Page 6

**STEP 04 / 08**  

#### Your footage, kept clean.  

01. **No ragged cut-outs**

A bad mask looks thrown together. Use the whole shot in a clean shape instead.  

02. **Pick sharp stock**

One clear subject, lots of empty space for the words.  

03. **Words on empty space**

Never over a face or the subject — find the open area of the shot.  

04. **Real footage only**

Your own stock and pages — never cropped from the reel you copy.  


![Embedded image from page 6](assets/image-0009.webp)


![Embedded image from page 6](assets/image-0010.webp)

### Page 7

**STEP 05 / 08**  

#### Faces whole, faces sharp.  

01. **Punch in from the source**

Take close-ups from the 4K file, not by blowing up your 1080 export.  

02. **Keep the whole face**

Move him left or right, never cut his face in half.  

03. **One block of text**

Small line, the key word, small line — on the empty wall beside him.  

04. **Join the two shots**

A fast scroll + push with motion blur instead of a hard cut.  


![SHOT 1](assets/image-0011.webp)


*SHOT 1*


![SHOT 2](assets/image-0012.webp)


*SHOT 2*

### Page 8

**STEP 06 / 08**  

#### One move, not two scenes.  

01. **Glide, don’t cut**

When two pages share an image, move it: the circle slides up and shrinks.  

02. **Text hands over**

The old line drifts up and fades, the new one types in below.  

03. **Less on screen**

One ring, no extra lines — clean beats busy.  

04. **Same move, every time**

Ease in, ease out, about 0.4 s.  


![BEFORE](assets/image-0009.webp)


*BEFORE*


![AFTER THE GLIDE](assets/image-0013.webp)


*AFTER THE GLIDE*

### Page 9

**STEP 07 / 08**  

#### Sound for every move.  

01. **Copy the timing, not the file**

Put your own sounds exactly where the reference has its hits.  

02. **Whooshes on the moves**

Peak on the landing, panned with the direction of the move.  

03. **Hits on the big words**

A low hit under every word that slams in.  

04. **Ticks for typing**

Soft, quiet, one per letter or word.  

05. **One master**

Voice + effects to −14 LUFS with a limiter. Music goes on in the app.  


![Embedded image from page 9](assets/image-0014.webp)


![Embedded image from page 9](assets/image-0015.webp)

### Page 10

**STEP 08 / 08**  

#### The QA pass before  

#### you post.  

Put your edit next to the reference: same scene at the same moment.  

No pause left between words — transcribe the edit again.  

Every face whole and sharp, no frame upscaled past ~1.15×.  

No ragged mask edges, no floating hands.  

No text over a face or the subject.  

Nothing on screen taken from the reel you copied.  

Then watch it once on your phone, sound on — the way your audience will.

### Page 11

**RUN IT ALL WITH CLAUDE**  

#### One prompt. The whole copy plan.  

Give Claude the reference frames and your transcript, and it maps the scenes and fits your lines to them. WithClaude Codeit can also do the work on your computer — the cut (ffmpeg), the pages and the render (Python). That’s how the reel in this guide was made.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion editor. Attached: frames of a reference reel
and the transcript of my raw clip with word timings.
1. List every scene of the reference: time, layout, move,
text, transition.
2. Fit one of my lines to each scene, in order.
3. Swap the colours and fonts one for one — give me the table.
4. Name a clean stock shot for each scene that needs footage.
5. A sound cue per move, level vs the voice. No music.
Return a table I can build from.

[attach frames + transcript]


```
