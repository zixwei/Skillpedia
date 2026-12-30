---
title: "A talking head, designed"
category: "podcast-and-dialogue"
subcategory: "talking-heads"
original_pages: 13
promotional_pages_excluded: 2
embedded_images_extracted: 13
vector_figure_crops: 0
---

# A talking head, designed

> Podcasts & talking-heads / talking heads

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A talking head, designed.  

The exact workflow behind the before/after you just watched — and the prompts to run it with Claude.  


![Raw footage](assets/image-0001.webp)


*Raw footage*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 26 seconds. 9 scenes,  

#### one idea.  


![BEFORE — RAW FOOTAGE AFTER — THE EDIT](assets/image-0003.webp)


*BEFORE — RAW FOOTAGE AFTER — THE EDIT*


![Embedded image from page 2](assets/image-0004.webp)

01. **One clip from a 4K video — pauses cut, her own graphics covered.**

02. **The first line becomes a scene: midnight, e-mails, a medal.**

03. **Cards in the shot and one editorial page.**

04. **A list that takes turns on a split screen.**

### Page 3

**STEP 01 / 08**  

#### Cut the clip, cover what isn’t yours.  

Pick 25–30 s that makeone point. Cut every pause over 0.2 s down to 0.09 s and zoom in a little on each jump cut. Where her video cuts to its own illustrations, note the times — your B-roll and pages go exactly there.  


![THE 4K VIDEO — THE WINDOW IS THE REEL](assets/image-0005.webp)


*THE 4K VIDEO — THE WINDOW IS THE REEL*


#### PROMPT — COPY INTO CLAUDE

```text

Here is the transcript of a 10-minute video with word timings. Find the 25–30 s that make one point. Give me in/out times per piece and every pause over 0.2 s inside them. I’ll also mark where the video shows its own graphics — plan my B-roll for those spots.


```

### Page 4

**STEP 02 / 08**  

#### Turn the first line into a scene.  

01. **Fold her into a card**

Full screen to a rounded card on a night-blue page in 0.4 s.  

02. **Set the time**

A clock above her says 11:59 — it flips to 12:00 on “midnight”.  

03. **Stack the e-mails**

Three notifications drop in on “answering emails”, newest on top.  

04. **Open on the turn**

A medal sticker on “prize”; on “spoiler alert” the card opens to full screen.  


![FOLD](assets/image-0006.webp)


*FOLD*


![STACK](assets/image-0007.webp)


*STACK*

### Page 5

**STEP 03 / 08**  

#### Plan a picture per line.  

Every line getsone literal picture: a card in her shot, a stock clip, or a page. Come back to her face for the opinions.  

THE EDIT, SCENE BY SCENE  

0 s 26 s  

her (5) B-roll (2) page (2)  

LINE → PICTURE  

EMAILS AT MIDNIGHT a clock and stacked notifications  

PART OF THEIR TRAINING a runner bends over, a training week  

an editorial page, the word struck  

RECOVERY ISN’T SELF-INDULGENT  

SCHEDULE DOWNTIME a calendar card, Downtime drops in  

BEST IDEAS / SELF a split screen, one card at a time  

RUNNING ON FUMES head down on a desk at night

### Page 6

**STEP 04 / 08**  

#### Cards in the shot.  

01. **Push in on the action**

As the runner bends over, the shot pushes in and slides him aside.  

02. **Fill the space**

A “training week” flies in next to him — Rest is the coloured one.  

03. **A meeting for downtime**

A calendar card rises under her face; Downtime drops in between meetings.  

04. **Load the clip bigger**

For a strong push-in, load the stock at 1.4× so it stays sharp.  


![Embedded image from page 6](assets/image-0008.webp)


![Embedded image from page 6](assets/image-0009.webp)

### Page 7

**STEP 05 / 08**  

#### One line, one page.  

01. **A soft page**

Blush paper, a giant faded letter, two 4-point stars.  

02. **Type it as she says it**

Each word fades in on its own word.  

03. **Strike and underline**

“self-indulgent” gets struck through, “strategy” underlined in colour.  

04. **Add a small proof**

A polaroid with a stock clip and a “Rest: scheduled” chip.  


![Embedded image from page 7](assets/image-0010.webp)

### Page 8

**STEP 06 / 08**  

#### A list that takes turns.  

01. **Split the frame**

A light page on top, her below, the words in a dark tab on the seam.  

02. **One card at a time**

A video card in a coloured tray, the label inside it.  

03. **Swap on the word**

The next card lands with a soft glow; the old one blurs away.  

04. **Number them**

01 / 03, 02 / 03, 03 / 03 — the viewer knows where the list ends.  


![Embedded image from page 8](assets/image-0011.webp)


![Embedded image from page 8](assets/image-0012.webp)


![Embedded image from page 8](assets/image-0013.webp)

### Page 9

**STEP 07 / 08**  

#### Sound, not music.  

01. **The hook**

An air whoosh as she folds in, a pop per e-mail, a tick when the clock flips.  

02. **The cards**

A swish for each card, a pop on the coloured one.  

03. **The keywords**

A small pop as each pill lands.  

04. **The cuts**

Whips and air whooshes, 3–5 dB under the voice.  

05. **One master**

Voice + effects to −14 LUFS with a limiter. Music goes on in the app.

### Page 10

**STEP 08 / 08**  

#### The QA pass before  

#### you post.  

None of her video’s own graphics left in your frame.  

Motion stays smooth after the cuts — no doubled frames.  

Lips in sync on every shot.  

Every pill and card lands on its word.  

No card ever covers her face.  

No word clipped at a cut — transcribe the edit again.  

Then watch it once on your phone, sound on — the way your audience will.

### Page 11

**RUN IT ALL WITH CLAUDE**  

#### One prompt. The whole edit plan.  

Give Claude the transcript of your clip, and it plans the cut, the scenes, the cards and the sound. WithClaude Codeit can also do the work on your computer — the cut (ffmpeg), the cards and pages (Python), the render. That’s how the reel in this guide was made.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my short-form video editor. Attached: the transcript of
a 30 s talking-head clip with word timings.
1. Every pause over 0.2 s to cut, and a punch-in on each cut.
2. A hook that turns her first line into a small scene.
3. A scene list: in, out, her / B-roll / page, the card or
page on screen, the word it lands on.
4. Any list in the clip as cards that take turns.
5. A transition + SFX cue per cut, level vs the voice. No
music.
Return a table I can build from.

[attach transcript]


```
