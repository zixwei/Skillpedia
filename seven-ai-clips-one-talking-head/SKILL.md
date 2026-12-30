---
title: "Seven AI clips, one talking head"
category: "video-editing"
subcategory: "raw-to-finished-edits"
original_pages: 15
promotional_pages_excluded: 2
embedded_images_extracted: 32
vector_figure_crops: 3
---

# Seven AI clips, one talking head

> Video editing & reels / raw to finished edits

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### Seven AI clips, one talking head.  

How the reel you just watched was made: a man who doesn’t exist, seven 8-second clips of him talking, a graphic for every claim, two cutaways of the same man and a sound for every move. With the prompts.  


![Raw footage](assets/image-0001.webp)


*Raw footage*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 39 seconds. Seven clips, one man.  


![THE EDIT THE REEL YOU SAW](assets/image-0003.webp)


*THE EDIT THE REEL YOU SAW*


![Embedded image from page 2](assets/image-0004.webp)

01. **One man from one Google Flow picture. Seven 8-second clips with his voice.**

02. **The pauses cut, the whole take 1.15× faster, picture and voice together.**

03. **A graphic for every claim, two cutaways of the same man, a gym B-roll.**

04. **Real pushes and whips, 148 sounds in the pauses, −14 LUFS.**

### Page 3

STEP 01 / 10  ·  THE CAST  

#### One man, one picture.  

He is invented. One picture in Google Flow, and that one picture is the start frame of every clip, so his face, his sweater and the room never change.  


![THE PICTURE CLIP 4, MID-SENTENCE](assets/image-0005.webp)


*THE PICTURE CLIP 4, MID-SENTENCE*


![Embedded image from page 3](assets/image-0006.webp)


#### PROMPT — THE PICTURE (NANO BANANA, FREE)

```text

Photorealistic vertical 9:16 frame from a talking-head video. A fit man in his early 30s with short dark curly hair and a clean fade, a neatly trimmed short beard, warm brown skin, a fitted heather-grey knit sweater with a tiny black lavalier mic. He sits facing the camera, hands relaxed in front of him. Modern dark studio at night: charcoal concrete wall, a thin vertical LED bar glowing electric blue near the right edge, a window on the left with soft city lights. Waist up, head in the upper third. 35mm, shallow depth of field. Mouth closed, calm confident expression. No text, no logos.

Leave room above his head and around him.The edit crops in up to 1.9× and puts words beside and behind him, so the picture needs wall, not a tight portrait.


```

### Page 4

STEP 02 / 10  ·  THE CLIPS  

#### Seven lines, eight seconds each.  

A clip is 8 seconds, so the script is split into seven lines that each fit one breath. Every clip starts from the same picture and says its line with sound.  


![CLIP 2](assets/image-0007.webp)


*CLIP 2*


![CLIP 5](assets/image-0008.webp)


*CLIP 5*


![CLIP 6](assets/image-0009.webp)


*CLIP 6*


![CLIP 7](assets/image-0010.webp)


*CLIP 7*


#### PROMPT — CLIP 1 (VEO 3.1 LITE, THE PICTURE AS START FRAME)

```text

Static camera. He talks straight into the lens, calm and confident, with natural small hand gestures: "Discipline is the secret to long-term success. When I started my agency, motivation got me through the early stages." Clear male voice, American accent, steady motivational tone, natural pace. Quiet studio room tone, no music, no subtitles.

01. **Seven clips, first try**

10 credits each with sound, 70 in all. Speech-to-text on every clip confirmed the exact line before anything was cut.

02. **Keep your words**

Flow can rewrite a prompt. Start with “Use this prompt exactly, do not rewrite it:”.


```

### Page 5

STEP 03 / 10  ·  THE VOICE  

#### Cut the pauses, then 1.15× faster.  

The AI voice talks slower than a creator who edits for pace: 44 seconds of speech. Every cut sits in a silence measured from the audio, then the whole take plays 1.15× faster.  

THE VOICE: 44.5 S HEARD FROM 7 CLIPS → 38.5 S AT 1.15×  


![Vector figure from page 5](assets/diagram-page-005-01.webp)

clip 1  

clip 2  

clip 3  

clip 4  

clip 5  

clip 6  

clip 7  

0 s
7.9 s per clip  

the reel  

0 s
38.5 s
20 pieces, cut in the pauses, 12 ms fades  

01. **Silence, not seconds**

A pause is anything 24 dB under the loud end of that clip’s speech, so room tone never counts as talking. Each clip gets one speech level, then 12 ms fades.  

02. **Picture with the voice**

The video is retimed with the same formula: source time = start + (reel time − piece start) × 1.15. His lips stay on his words.  


#### PROMPT — COPY INTO CLAUDE

```text

Build one voice track from my seven clips. Cut only inside pauses measured from the audio, 12 ms fades, one speech level per clip. Then speed the whole track up 1.15x without changing the pitch, and retime the picture the same way so the lips stay in sync.


```

### Page 6

STEP 04 / 10  ·  THE FOOTAGE  

#### Sharper first, then cut him out.  


![720 X 1280, AS IT CAME](assets/image-0011.webp)


*720 X 1280, AS IT CAME*


![HIS MATTE, EVERY FRAME](assets/image-0012.webp)


*HIS MATTE, EVERY FRAME*


![CROPPED IN, GRADED](assets/image-0013.webp)


*CROPPED IN, GRADED*

01. **Upscale 2x before the crop**

The clips are 720p and the close-ups crop in 1.9×. So every frame goes to 1440 x 2560 with an AI upscale first.  

02. **A matte for depth**

A video matting model cuts him out on every frame, a guided filter follows his hair. The same matte cuts out the man in both cutaways.  

03. **A cool grade**

A touch of blue in the shadows, a little less colour, a little more contrast, a dark fade at the bottom where the graphics sit.  


#### PROMPT — COPY INTO CLAUDE

```text

Upscale my 720p clips 2x, cut a matte of me on every frame and refine its edge with a guided filter. Track the top of my head from the matte so the crop can follow it.


```

### Page 7

STEP 05 / 10  ·  THE WORDS  

#### Words in blue, some behind him.  


![ON HIS CHEST](assets/image-0014.webp)


*ON HIS CHEST*


![BEHIND HIS HEAD](assets/image-0015.webp)


*BEHIND HIS HEAD*


![BESIDE HIM, CLOSE-UP](assets/image-0016.webp)


*BESIDE HIM, CLOSE-UP*

01. **One big word per beat**

The word that carries the line, big and blue over his chest. The small words before it sit above, so the line still reads in order and never overlaps.  

02. **Behind him on the close-ups**

On a close-up his head moves to the left third and the word sits right of him, behind his matte. Gym and Test are mint, the only other colour.  

**THE TYPE**  

BIG Satoshi Black, 96–150 px, a blue gradient #E0F5FF → #2E73FF with a soft glow  

SCENE Barlow Condensed Black, 240–250 px, white, for the word that names a scene  

SMALL Satoshi Medium, 26–40 px, white, with a soft shadow  

MOTION each letter grows from 62 % with a blur, 0.46 s, 28 ms after the one before

### Page 8

STEP 06 / 10  ·  THE GRAPHICS  

#### A graphic for every claim.  


![A BAR + A SEARCH](assets/image-0017.webp)


*A BAR + A SEARCH*


![THE METER PAGE](assets/image-0018.webp)


*THE METER PAGE*


![TWO PRINTS](assets/image-0019.webp)


*TWO PRINTS*


![THREE CHIPS](assets/image-0020.webp)


*THREE CHIPS*


![WEEKS](assets/image-0021.webp)


*WEEKS*


![THE BAR DRAINS](assets/image-0022.webp)


*THE BAR DRAINS*


![THE CARD](assets/image-0023.webp)


*THE CARD*


![A RED LINE](assets/image-0024.webp)


*A RED LINE*

01. **The claim sets the picture**

Long-term success gets a progress bar with a bolt and a search pill typing the words. Motivation gets a page with a meter. A few weeks gets six weeks, and 4, 5, 6 turn red on “wears off”.  

02. **Pictures from the same man**

The two prints on “wake up excited” and “crush the day” are Flow pictures of him, made with the first picture as the reference.

### Page 9

STEP 07 / 10  ·  THE CUTS  

#### Cutaways, with real moves.  

push cover whip push push up whip  

0 s 39 s him cutaway page  

B-roll jump cut  


![NEW PICTURE](assets/image-0025.webp)


*NEW PICTURE*


![TIRED CUTAWAY](assets/image-0026.webp)


*TIRED CUTAWAY*


![WORKOUT B-ROLL](assets/image-0027.webp)


*WORKOUT B-ROLL*


![A PUSH, MID-MOVE](assets/image-0028.webp)


*A PUSH, MID-MOVE*

01. **The same man, elsewhere**

Two more Flow pictures with the first one as the character reference, turned into 4-second clips with Omni (7 credits each). The workout is stock footage.  

02. **Push, cover, whip**

Every scene change moves: the new shot slides in, the old one drifts slower, motion blur only while it moves. 0.44 s, centred on the cut. No dissolves.  


#### PROMPT — A CUTAWAY PICTURE (NANO BANANA)

```text

Use the uploaded image of the man as the character reference: the same face, hair, beard and grey sweater. He sits at a dark walnut desk at night, three-quarter side angle, typing on a silver laptop, blue screen light on his face, city lights in the window. Mouth closed. No text.


```

### Page 10

STEP 08 / 10  ·  THE FIX  

#### The word leaves with its shot.  

The first version timed each word to the voice only. After a jump cut the framing changes, and a word placed for the old shot ran into his head in the new one.  


![FIRST VERSION: STILL THERE NOW: GONE ON THE CUT](assets/image-0029.webp)


*FIRST VERSION: STILL THERE NOW: GONE ON THE CUT*


![Embedded image from page 10](assets/image-0030.webp)

18–30 S, ZOOMED IN: EACH LINE OF WORDS ENDS WITH ITS SHOT  

**Gym All in hard weeks fade Test card**  

18.51
20.55
21.43
22.55
24.72
26.39
28.23
29.50  

on screen the cut blurs out before the next line  

01. **End on the cut**

Every word’s window ends exactly where its shot ends. A word that would still be growing in at the cut starts earlier, so it is whole before the shot goes.

### Page 11

STEP 09 / 10  ·  THE SOUND  

#### Sound in the pauses.  

Big moves only where he breathes. The pushes, whips and subs sit in the pauses; while he talks, the effects step back.  

**THE SOUND MAP: 148 SOUNDS AND A SOFT PAD IN 39 S**  


![Vector figure from page 11](assets/diagram-page-011-02.webp)

**MOVES**  

**SUBS**  

**TICKS**  

**KEYS**  

**GLINTS**  

**AIR**  

**NOTES**  

**PAD Am F C G Am F G C F G**  

**VOICE**  

a pause: where the big moves go  

01. **Big hits in the breaths**

A whoosh and a sub on every push and whip, a riser into “Something”, a chord after the last word.  

02. **Small things stay small**

A tock on each print and chip, typing for the search pill, a pluck on each week, a glint on the keywords. While he talks, the effects’ speech band ducks.  

03. **A pad under it**

Am, F, C, G, changing with the scenes, quiet and low.

### Page 12

STEP 10 / 10  ·  FRAME + QA  

#### Your frame, then check.  


![Embedded image from page 12](assets/image-0031.webp)


![Embedded image from page 12](assets/image-0032.webp)

The reel you saw is a before-after page built from zero in code, with our fonts and our blue: “No editor.” and “Just Claude.”, the edit large, the raw clip as a print, a timeline with the real waveform. Make yours the same way.  

THE WORD CHECK: 120 WORDS, NONE WITHIN 12 DB OF AN EFFECT  

Discipline  

motivation  

something  

suddenly  

workout  

novelty  

fitness  

agency  

every  


![Vector figure from page 12](assets/diagram-page-012-03.webp)

fade  

gym  

0 s
38.9 s
a word
a push or a whip  

##### Every word heard: speech-to-text on the final mix finds all of them, in order.  

##### No word over his face, no word left over after its cut.  

##### 1867 frames at 48 fps, −14 LUFS, true peak −0.95 dBTP.

### Page 13

**RUN IT ALL WITH CLAUDE**  

#### One prompt. Then rounds of fixes.  

WithClaude Codethe work happens on your computer: Python, OpenCV, ffmpeg. The pictures and clips come from Google Flow. That’s how the reel in this guide was made. You still watch the frames and ask for fixes.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my producer and editor.
1. One picture prompt of the speaker, room to crop.
2. Split my script into 8-second lines, a clip each.
3. Cut the pauses, speed up 1.15x, picture too.
4. Upscale 2x, matte, a cool grade.
5. One big word per beat, a graphic per claim,
words behind me on the close-ups.
6. Cutaways of the same person, push and whip,
every word gone on its cut.
7. Sound in the pauses, -14 LUFS. Stills first.

[attach the clips + your script]


```
