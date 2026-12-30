---
title: "A voice-over, turned into a story"
category: "visual-storytelling"
subcategory: "brand-and-personal-stories"
original_pages: 15
promotional_pages_excluded: 2
embedded_images_extracted: 42
vector_figure_crops: 2
---

# A voice-over, turned into a story

> Visual storytelling / brand and personal stories

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A voice-over, turned into a story.  

How the reel you just watched was made: six lines of script, an AI voice (or yours), and a paper poster that moves on every word. With the prompts.  


![Voice-over](assets/image-0001.webp)


*Voice-over*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 20.3 seconds. One voice, six scenes.  


![BEFORE: ONLY THE VOICE AFTER: THE STORY](assets/image-0003.webp)


*BEFORE: ONLY THE VOICE AFTER: THE STORY*


![Embedded image from page 2](assets/image-0004.webp)

01. **A 50-word script in six lines, read by an AI voice. Yours works too.**

02. **Every word has a time, and every element arrives on one.**

03. **One look: paper, halftone dots, two typefaces, one red.**

04. **Archive photos and a patent drawing, cut out or framed.**

**05.41 sounds under the voice. The music stops when the light goes out.**

### Page 3

STEP 01 / 10  ·  THE SCRIPT  

#### Six lines, twenty seconds.  

Pick a story with a turn in it. A claim, one number, the turn, a detail nobody expects, his own words, and a last line that answers the first. Dates and facts go in the small print on the page, not in the voice.  

THE SCRIPT  ·  50 WORDS  ·  RED = THE WORD IN THE RED BLOCK  

HOOK
0.2 s
Nikola Tesla lit up the entireworld.  

PROOF
3.0 s
Nearlythree hundredpatents.  

TURN
4.9 s
Yet he died alone, almost broke, in hotelroom thirty-three
twenty-seven.  

DETAIL
10.0 s
His only companion was awhite pigeon.  

QUOTE
12.4 s
He said he loved her, like a man loves a woman.  

ECHO
15.7 s
The man who litthe world, died in the dark.  

We ran three stories through the same engine: Marie Curie, Nikola Tesla, Thomas Midgley. The note back: only Tesla. This guide follows that one.  


#### PROMPT — COPY INTO CLAUDE

```text

Write a 20-second narration (about 50 words, 6 short lines) about [person]. 1: a big claim. 2: one number. 3: the turn, starting with 'Yet'. 4: a detail nobody expects. 5: their own words. 6: a last line that answers line 1. Mark one keyword per line. Plain spoken English; put dates in a separate caption list, not in the voice.


```

### Page 4

STEP 02 / 10  ·  THE VOICE  

#### Two takes a line, Whisper picks.  

The narrator is Chatterbox, an open-source voice model, cloned from a short reference clip. Each line is read twice. Whisper writes down what it heard, and the take closest to the script wins.  

TWO TAKES PER LINE  ·  BAR = LENGTH, WHITE = KEPT  

1. **Nikola Tesla
2.60 s   score 1.00   hole 0.12**

2.53 s   score 1.00   hole 0.10  

2. **Nearly three
1.83 s   score 0.65   hole 0.08**

1.72 s   score 0.65   hole 0.08  

3. **Yet he
4.82 s   score 0.76   hole 0.36**

4.67 s   score 0.76   hole 0.30  

4. **His only
2.62 s   score 1.00   hole 0.40**

2.20 s   score 1.00   hole 0.12  

5. **He said
3.09 s   score 1.00   hole 0.78**

2.79 s   score 1.00   hole 0.42  

6. **The man
3.15 s   score 1.00   hole 0.42**

3.00 s   score 1.00   hole 0.40  

pace 2.96 words/s (target 2.75): no speed-up  ·  gaps 0.26 / 0.34 / 0.50 s  

01. **The rule**

Text score first; a silence over 0.6 s costs 0.2. Equal scores: the shorter take wins. Whisper writes “300” and “3327”, so those lines score lower on both takes, and length decides.  

02. **Your own voice-over?**

Skip the takes. Drop in the WAV and go to step 03: Whisper gives you the word times all the same.  


#### PROMPT — COPY INTO CLAUDE

```text

Read each line with Chatterbox from my reference clip, 2 takes (exaggeration 0.45, cfg 0.35). Transcribe every take with Whisper large-v3, score it against the script, penalise silences over 0.6 s, keep the best. Level the lines, join them with 0.26 s gaps.


```

### Page 5

STEP 03 / 10  ·  THE TIMING  

#### Every word has a time.  

50. **WORDS** ·  6 SCENES  ·  20.3 S


![Vector figure from page 5](assets/diagram-page-005-01.webp)

**world 300 room 3327 pigeon like a man the dark**  

scenes  

glitch blur  

voice  

words  

0 s
20.3 s  

Nikola
0.18
Tesla
0.50  

lit
0.88
up
1.22  

the
1.40
entire
1.50  

world
1.80  

line 1  

each word starts its element  

01. **A cut just before the line**

Each scene starts 0.10–0.12 s before its first word, so the page is already there when the voice arrives.  

02. **Nothing timed by hand**

Every element starts on a word: the red block on “world” at 1.80 s, the key tag on “3327”, the bulb’s flicker on “died”. Change the voice and the whole reel follows.  


#### PROMPT — COPY INTO CLAUDE

```text

Transcribe my voice-over with word timestamps (faster-whisper, word_timestamps=True). Save JSON: each line with start/end and its words with start/end. Start each scene 0.1 s before its line and time every element from a word, never by hand.


```

### Page 6

STEP 04 / 10  ·  THE LOOK  

#### Paper, dots, one red.  


![Embedded image from page 6](assets/image-0005.webp)


![DRAWN PRINTED PRINTED](assets/image-0006.webp)


*DRAWN PRINTED PRINTED*


![DRAWN](assets/image-0007.webp)


*DRAWN*


![Embedded image from page 6](assets/image-0008.webp)

**paper**  

**ink**  

**word, just spoken**  

**the one red**  

236 234 229  

24 23 22  

176 174 170  

206 38 34  

**TYPE**  

SERIF Instrument Serif for the quiet line: Nikola Tesla, HE SAID HE LOVED HER.  

GROTESK A tight bold grotesk (Neue Haas Display here), tracked −3 % for the loud line.  

BLOCK One per scene: the keyword in paper white on the red.  

01. **The print pass goes last**

Everything is drawn flat first. Halftone, paper and grain go over the finished frame, so the dots sit on photos, type and the red alike.  


#### PROMPT — COPY INTO CLAUDE

```text

Make every frame look printed: warm paper (236,234,229), near-black ink, one red (206,38,34). After drawing, add a 45° halftone screen (5.2 px), paper fibre, a soft vignette and fresh grain per frame. On a black page drop the screen to a fifth.


```

### Page 7

STEP 05 / 10  ·  THE PICTURES  

#### Archive photos, cut out or framed.  


![AS DOWNLOADED](assets/image-0009.webp)


*AS DOWNLOADED*


![CUT OUT](assets/image-0010.webp)


*CUT OUT*


![Embedded image from page 7](assets/image-0011.webp)


![IN THE REEL](assets/image-0014.webp)


*IN THE REEL*


![LAB PHOTO](assets/image-0012.webp)


*LAB PHOTO*


![PATENT DRAWING](assets/image-0013.webp)


*PATENT DRAWING*

BOTH, IN THE REEL  

Portrait: The Nikola Tesla Museum, CC BY-SA 4.0. Lab, Colorado Springs: Dickenson V. Alley, public domain. US 382,280: public domain. Pigeons and the figure: Pexels.  

01. **Licence first**

Wikimedia Commons, with pauses between calls (it rate-limits). Author and licence saved in a .json beside each file.  

02. **Two treatments, all grey**

Cut-outs (BiRefNet, soft 1 px edge) grow from their base and run off both sides. Cards: round corners, soft shadow, slow push.  


#### PROMPT — COPY INTO CLAUDE

```text

Find public-domain photos of [person] on Wikimedia Commons (pause between API calls); show me a contact sheet with each licence. Cut the portrait out with BiRefNet, soft edge, full size. Make everything greyscale, 4–94 % (never pure black or white).


```

### Page 8

STEP 06 / 10  ·  THE MOTION  

#### Words land on the word.  


![0.50 S](assets/image-0015.webp)


*0.50 S*


![1.33 S](assets/image-0016.webp)


*1.33 S*


![1.50 S](assets/image-0017.webp)


*1.50 S*


![Embedded image from page 8](assets/image-0018.webp)


![1.73 S](assets/image-0020.webp)


*1.73 S*


![1.75 S](assets/image-0019.webp)


*1.75 S*


![2.25 S](assets/image-0021.webp)


*2.25 S*

1.85 S  


![3.27 S](assets/image-0022.webp)


*3.27 S*


![3.42 S](assets/image-0023.webp)


*3.42 S*


![4.00 S](assets/image-0024.webp)


*4.00 S*

**THE MOVES**  

READ A word fades in pale 0.05 s before it is spoken, then darkens over 0.30 s.  

BLOCK A 9 px red bar drops in (0.07 s), then wipes right (0.36 s) and uncovers the word.  

COUNT A number counts up while its block opens: 0 to 300 in 0.7 s.  

TYPE Letter by letter, each pale first. In the kit; this reel ends on a light instead.  


#### PROMPT — COPY INTO CLAUDE

```text

Build the text moves in Python (skia), 60 fps: each word appears pale as it is spoken and darkens in 0.3 s; the keyword's red block opens from a thin bar; numbers count up inside the block. Show me 4 frames of each move.


```

### Page 9

STEP 07 / 10  ·  THE CUTS  

#### A glitch, a blur, a light going out.  


![9.73](assets/image-0025.webp)


*9.73*


![9.80](assets/image-0026.webp)


*9.80*


![9.83](assets/image-0027.webp)


*9.83*


![9.85](assets/image-0028.webp)


*9.85*


![9.90](assets/image-0029.webp)


*9.90*


![10.10](assets/image-0030.webp)


*10.10*


![LIT](assets/image-0031.webp)


*LIT*


![FLICKER](assets/image-0032.webp)


*FLICKER*


![BACK](assets/image-0033.webp)


*BACK*


![OUT](assets/image-0034.webp)


*OUT*


![DARK](assets/image-0035.webp)


*DARK*


![END](assets/image-0036.webp)


*END*

01. **Glitch on the turn**

Zoom smear, RGB split and torn strips peak on the cut: 0.12 s out, 0.2 s in. The new page is already drawn at the peak, or the glitch lands on blank paper.  

02. **Blur into the ending**

The last scene comes in through a 0.3 s blur from the paper colour. The other cuts are hard, with a zip.  

03. **The light goes out**

On “died” the bulb flickers for half a second and the room dips with it. Then the page goes black in 0.35 s and the words turn light grey.  


#### PROMPT — COPY INTO CLAUDE

```text

On the turn, cut with a glitch that peaks on the cut (zoom smear, RGB split, torn strips); make sure the new scene is drawn at the peak. End on the last image switching off: a flicker on the key word, then the page fades to black.


```

### Page 10

STEP 08 / 10  ·  THE SOUND  

#### Sound under every move.  

01. **A bed, not a song**

A low drone on A with its fifths, one soft minor note per scene. It ducks 45 % under the voice and swells into “died”.  

02. **Effects read from the scenes**

A zip on each cut and red block, paper on each photo, 14 ticks on the counter, a crunch and a thump on the glitch, metal on the key tag.  

03. **The punch**

Six buzzes on the flicker, a click, then the drone stops and a low hit rings out. −14 LUFS, true peak −1.5 dB.  

THE SOUND MAP: 41 SOUNDS IN 20.3 S  

300 room 3327  

pigeon  

the dark  


![Vector figure from page 10](assets/diagram-page-010-02.webp)

world  

like a man  

**NOTES**  

**CUTS**  

**GLITCH**  

**PAPER**  

**BLOCKS**  

**TICKS**  

**KEY**  

**BULB**  

**DRONE**  

**VOICE**

### Page 11

STEP 09 / 10  ·  YOUR NOTE  

#### Only the sound, then the story.  

The note after Tesla was picked: “before and after, but only sound on the left, story on the right.”  


![THE BEFORE CARD](assets/image-0037.webp)


*THE BEFORE CARD*


![THE BEFORE/AFTER, 8.9 S](assets/image-0038.webp)


*THE BEFORE/AFTER, 8.9 S*

01. **A card that only plays audio**

Black, a mic ring that breathes with the voice, the waveform scrolling under a fixed playhead: played bars white, the rest grey.  

02. **Built to sit behind**

The story card covers its right edge, so its content is centred at 327 of 720 px. 60 fps, the same 1219 frames as the reel.  


#### PROMPT — COPY INTO CLAUDE

```text

Make the before card from the voice only: black, a mic whose ring follows the level, the waveform scrolling left under a fixed playhead (played white, ahead grey), time and progress. Same fps and frame count as the reel.


```

### Page 12

STEP 10 / 10  ·  PICTURE + SOUND  


![The QA pass before](assets/image-0040.webp)


*The QA pass before*

#### you post.  


![EVERY SCENE, CHECKED ON A CONTACT SHEET](assets/image-0039.webp)


*EVERY SCENE, CHECKED ON A CONTACT SHEET*


![Embedded image from page 12](assets/image-0041.webp)


![Embedded image from page 12](assets/image-0042.webp)

Whisper reads back every word of the final voice.  

Stills only where every word is dark, never mid-word.  

The glitch peaks on a full page, not on blank paper.  

No straight photo edge inside the frame.  

Every picture public domain or credited, licence saved.  

1219 frames at 60 fps, −14 LUFS, phone copy under 30 MB.  

The same engine made three stories in one go, and one was kept. Make a few, watch them on your phone with the sound on, keep the one that lands.

### Page 13

**RUN IT ALL WITH CLAUDE**  

#### One prompt. Then rounds of fixes.  

WithClaude Codethe work happens on your computer: Python, skia, Whisper, ffmpeg. That’s how the reel in this guide was made. This prompt starts it. You still watch the frames and ask for fixes.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion designer. Attached: a 50-word script, or my
voice-over.
1. Voice: 2 takes a line, Whisper keeps the closest. Word
times to JSON.
2. One scene per line, cut 0.1 s before it. Every element
starts on a word.
3. A printed poster: paper, 45° halftone, a serif + a tight
grotesk, one red block per scene.
4. Public-domain archive photos, cut out or as cards, all
grey.
5. Words pale to dark as spoken, the block wipes open, a
glitch on the turn.
6. Sound from the scenes, -14 LUFS. Stills of every scene
first.

[attach the script or voice-over]


```
