---
title: "Seven reels from one raw take"
category: "video-editing"
subcategory: "raw-to-finished-edits"
original_pages: 16
promotional_pages_excluded: 2
embedded_images_extracted: 36
vector_figure_crops: 4
---

# Seven reels from one raw take

> Video editing & reels / raw to finished edits

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### Seven reels from one raw take.  


![SEVEN REELS FAN OUT BEHIND HER](assets/image-0001.jpeg)


*SEVEN REELS FAN OUT BEHIND HER*


![Embedded image from page 1](assets/image-0002.jpeg)

The exact steps from the video: one raw take, Claude finds the hooks, cuts the pauses and writes the captions. Then how the reel itself was made, with every graphic behind her and every move on the beat. With the prompts.

### Page 2

00 — THE RESULT  

#### 11.6 seconds. Four lines, four graphics.  


![THE RAW CARD](assets/image-0003.jpeg)


*THE RAW CARD*


![CLAUDE SCANS HER CLIP](assets/image-0004.jpeg)


*CLAUDE SCANS HER CLIP*


![PAUSES CUT](assets/image-0005.jpeg)


*PAUSES CUT*


![THE GUIDE CARD](assets/image-0006.jpeg)


*THE GUIDE CARD*


![SEVEN REELS AROUND HER HEAD](assets/image-0007.jpeg)


*SEVEN REELS AROUND HER HEAD*


![THE COMMENT TYPES CLAUDE](assets/image-0008.jpeg)


*THE COMMENT TYPES CLAUDE*

One talking head, two AI takes, and a graphic for every line: a raw card, seven reels around her head, a Claude panel that scans her clip, a timeline behind her head, a comment that becomes the guide card.  

**01**  

02. **Every move sits on one 140 BPM grid. A new trap score, 86 sounds, each levelled against her voice.**

**03.694 frames at 60 fps, −14 LUFS. The raw take and the edit play side by side as a before/after.**

### Page 3

STEP 01 / 11  ·  WORKFLOW  

#### The exact steps, as promised.  

This is what the video promises. One raw take goes in. Claude finds the hooks, cuts the pauses and writes the captions. Seven reels come out, one for each day of the week.  


![ONE TAKE (LEFT), SEVEN HOOKS, SEVEN LOOKS](assets/image-0009.jpeg)


*ONE TAKE (LEFT), SEVEN HOOKS, SEVEN LOOKS*

**01.1 · Upload one raw take**  

Talk for 15–60 seconds without stopping. Give Claude Code the file.  

**02.2 · Ask Claude for the hooks**  

It transcribes with word times and picks seven lines that work as a first second.  

**03.3 · Get cuts + captions**  

It cuts every pause with ffmpeg, writes word-by-word captions and exports seven 9:16  

files.  


#### PROMPT — THE SEVEN REELS

```text

Here is one raw take, take_01.mov. Transcribe it with word times. Find 7 lines that can open a reel on their own and give each a 2–4 word hook. For each: cut every pause longer than 0.25 s, burn the hook in the top third and word-by-word captions, give it its own colour look, export 1080x1920. Name them mon.mp4 to sun.mp4.


```

### Page 4

STEP 02 / 11  ·  FOOTAGE  

#### One host, two takes.  


![THE START FRAME](assets/image-0010.jpeg)


*THE START FRAME*


![VEO: A NEON SIGN APPEARS](assets/image-0011.jpeg)


*VEO: A NEON SIGN APPEARS*


![FIXED: THE SHELF FROM FRAME 0](assets/image-0012.jpeg)


*FIXED: THE SHELF FROM FRAME 0*

01. **One still, two 8-second takes**

A slim host in a fitted cream top at a podcast mic. The still is the first frame of both  

takes, so the cut between them stays clean.  

02. **Hands stay on the desk**

The first second take lifted a hand to the mic. The new prompt says she never lifts her  

hands and never touches the microphone.  

03. **Watch the background**

Veo drew a neon sign on the shelf that isn't in the still. The patch holds that corner from  

frame 0 with a soft edge.  


#### PROMPT — THE TAKES

```text

Animate this still for 8 seconds. She talks straight to camera, calm and warm. Her hands stay flat on the desk: she never lifts her hands and never touches the microphone. The background does not change.


```

### Page 5

STEP 03 / 11  ·  V1 → V2  

#### “Too boring.” Fair.  


![V1 · 5.78 S](assets/image-0013.jpeg)


*V1 · 5.78 S*


![V2 · 5.78 S](assets/image-0014.jpeg)


*V2 · 5.78 S*


![V1 · 8.42 S](assets/image-0015.jpeg)


*V1 · 8.42 S*


![V2 · 8.42 S](assets/image-0016.jpeg)


*V2 · 8.42 S*

The note on version 1: “Too boring an edit, no motion graphics. The sound is boring too. It has to be better.” Version 1 was a clean talking head with captions behind the mic and a quiet beat. Clean is not enough.  

01. **Every line gets a graphic**

Each sentence gets its own graphic that shows what she says. Captions alone don't  

count.  

02. **Moves, not fades**

Things turn into other things: the panel becomes a timeline, the comment becomes a  

card.  

03. **Music like an edit**

A trap score with a drop on the first cut, not a bed 17 LU under her voice.

### Page 6

STEP 04 / 11  ·  MATTE  

#### Graphics behind her.  


![THE TAKE](assets/image-0017.jpeg)


*THE TAKE*


![HER MATTE](assets/image-0018.jpeg)


*HER MATTE*


![REELS BEHIND HER HEAD](assets/image-0019.jpeg)


*REELS BEHIND HER HEAD*

01. **A matte on every frame**

Robust Video Matting on the GPU, 471 frames per take. It runs once and is saved, so  

every render reuses it.  

02. **Same camera, same matte**

The zoom and the punch-ins move the matte with the picture, so the edge never slips.  

03. **Seven layers**

Picture, graphics behind her, her, the timeline, captions, the mic again, the comment in  

front.  


#### PROMPT — THE MATTE

```text

Run Robust Video Matting on both takes and save her alpha for every frame. Put the reel cards and the timeline behind her, and warp the alpha with the same camera move as the picture.


```

### Page 7

STEP 05 / 11  ·  STORY  

#### One graphic per line.  

FOUR LINES, FOUR GRAPHICS, NOTHING ON SCREEN WITHOUT A JOB  


![Vector figure from page 7](assets/diagram-page-007-01.webp)

0 s
11.6 s  

0.0-3.9 s
“This one raw clip turned into seven reels for my whole week.”  

RAW card, 7 reels fan out, a week of checks  

3.9-5.9 s
“Claude found every single hook.”  

a Claude panel scans her clip, 7 hook badges  

5.9-8.6 s
“It cut the pauses and wrote every caption.”  

the timeline goes behind her, pauses cut, caption clips drop in  

8.6-11.6 s
“Comment Claude, and I'll send you the exact steps.”  

a comment types CLAUDE, then turns into the guide card  


![1.95 S](assets/image-0020.jpeg)


*1.95 S*


![2.20 S](assets/image-0021.jpeg)


*2.20 S*


![2.45 S](assets/image-0022.jpeg)


*2.45 S*


![2.80 S](assets/image-0023.jpeg)


*2.80 S*

01. **Seven reels, seven looks**

Each card is the same take with its own grade and hook. They deal out one by one, and  

the “7” in the caption counts up as they land.  


#### PROMPT — ONE GRAPHIC PER LINE

```text

Here is my script with word times. For every line, give me one graphic that shows what I say, placed behind me or in front of me. No icons for decoration, no shape without a meaning.


```

### Page 8

STEP 06 / 11  ·  GRID  

#### One grid for every move.  

140 BPM, THE GRID STARTS ON THE FIRST CUT (3.85 S), NOT ON 0  


![Vector figure from page 8](assets/diagram-page-008-02.webp)

**intro drop break re-drop**  

section  

beats  

cuts  

moves  

music  

0 s
11.6 s
cards
panel
timeline
comment
cut  

01. **Anchor it on the cut**

The drop lands on the first jump cut at 3.85 s. The grid counts out from there in  

sixteenths of 107 ms.  

02. **Fast things on 1/16, big things on 1/8**

Cards, slashes and keys land on 1/16. Hook badges and the three checks land on 1/8.  

03. **The music follows the story**

No sub in the intro, a drop with 808 and crash on the cut, a break on “Comment”, a  

re-drop on the card.  


#### PROMPT — THE GRID

```text

Use one 140 BPM grid that starts on the first jump cut. Snap every entrance to a sixteenth, put the big ones on eighths, and write the music on the same grid.


```

### Page 9

STEP 07 / 11  ·  MORPH  

#### The panel becomes a timeline.  


![5.88 S](assets/image-0024.jpeg)


*5.88 S*


![5.98 S](assets/image-0025.jpeg)


*5.98 S*


![6.08 S](assets/image-0026.jpeg)


*6.08 S*


![6.30 S](assets/image-0027.jpeg)


*6.30 S*

**CAPTIONS HIDDEN IN THESE FOUR FRAMES**  

01. **On the drop, Claude covers her**

A Claude panel blurs her out. Her raw clip appears as a timeline, the playhead scans,  

and seven hook badges pop on 1/8.  

02. **Then it flies behind her head**

The panel shrinks into a strip at the top in 0.44 s. She comes back in front of it, so the  

timeline sits behind her head.  

03. **Its own layer**

The timeline is masked by her matte from the start of the move, so it never ghosts over  

her face.

### Page 10

STEP 08 / 11  ·  PAUSES  

#### Cut the pauses you can see.  


![6.30 S · THE PAUSES TURN RED](assets/image-0028.jpeg)


*6.30 S · THE PAUSES TURN RED*


![6.47 S · CUT ON 1/16](assets/image-0029.jpeg)


*6.47 S · CUT ON 1/16*


![6.82 S · THE GAPS CLOSE](assets/image-0030.jpeg)


*6.82 S · THE GAPS CLOSE*


![7.12 S · −3.4 S SHORTER](assets/image-0031.jpeg)


*7.12 S · −3.4 S SHORTER*

01. **Real pauses, real times**

The red blocks are the real pauses of the raw take (4.26–4.62, 6.86–8.36, 11.28–11.76,  

14.92–16.00 s). The cut you see is the cut that was made.  

02. **Show the saving**

When the gaps close, a tag says how much shorter the clip got.  

03. **Then the captions**

Caption clips drop into a lane above the waveform, one per 1/16, while she says “wrote  

every caption”.  


#### PROMPT — THE CUT

```text

Draw my raw take as a timeline with its waveform and thumbnails. Light the real pauses red, slash them one per sixteenth, close the gaps and show a tag with the seconds saved.


```

### Page 11

STEP 09 / 11  ·  CTA  

#### The comment becomes the card.  


![Embedded image from page 11](assets/image-0032.jpeg)


![9.57 S · CLAUDE TYPED, ONE KEY PER 1/16](assets/image-0033.jpeg)


*9.57 S · CLAUDE TYPED, ONE KEY PER 1/16*


![9.67 S](assets/image-0034.jpeg)


*9.67 S*


![9.79 S](assets/image-0035.jpeg)


*9.79 S*


![9.95 S](assets/image-0036.jpeg)


*9.95 S*

9.58 S  

01. **Type the keyword**

A comment box slides up and types CLAUDE while a giant CLAUDE rises behind her  

head, letter by letter.  

02. **Grow it into the promise**

Post is pressed, and on the re-drop the box grows into the guide card. Three steps tick  

on 1/8.  

03. **Never an empty card**

The comment fades out in the first 0.10 s of the move. The card’s text starts to fade in  

at 0.07 s, so the box is never blank.

### Page 12

STEP 10 / 11  ·  SOUND  

#### Every sound on its own level.  

86. **SOUNDS IN FIVE** FAMILIES, EACH LEVELLED ON ITS OWN


![Vector figure from page 12](assets/diagram-page-012-03.webp)

whoosh 11  

hit 11  

note 18  

click 40  

cut 6  

voice  

music  

sounds  

The first mix lost the small sounds.The whole effects track was set by its loudest hit, so the moves sat 30 dB under her voice. Now every sound gets its own target, from −7 dB for the card hit to −26 dB for the scan.  

The music sits 8.5 LU under her voice, and its mids duck 10 dB while she talks.  

The effects' speech band steps 12 dB aside under every word.  

The intro has no sub. The first 808 arrives with the drop.  


#### PROMPT — THE LEVELS

```text

Level every sound on its own: measure its loudest 50 ms and set it a fixed number of dB under my speech level. Card hit −7, whoosh −12, key −14, scan −26.


```

### Page 13

STEP 11 / 11  ·  QA  

#### Check it before posting.  

VOICE OVER THE EFFECTS, EVERY WORD (300 HZ-4 KHZ, WORST 20 MS)  


![Vector figure from page 13](assets/diagram-page-013-04.webp)

40  

30  

20  

10  

0 s
11.6 s
lowest: “reels” 15.7 dB · dashed line 15 dB  

CHANGE FROM EACH FRAME TO THE NEXT, 694 FRAMES  

0 s 2 s 4 s 6 s 8 s 10 s  

a planned move a jump cut  

Whisper on the final mix gives back the exact script.  

Every frame jump is a planned move or one of the three jump cuts.  

Three fixes from QA: the timeline over her face, an empty white card, a lone “1” before the cards.

### Page 14

**RUN IT ALL WITH CLAUDE**  

#### One prompt. Then a QA pass.  

WithClaude Codethe work happens on your computer: Python, skia, numpy, ffmpeg and a matting model. That’s how this reel was made. You still watch it frame by frame. The ghosting and the empty card were caught that way.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my editor.
1. Find the hooks in my raw take.
2. Cut the pauses, write the captions.
3. Matte me on every frame.
4. One graphic per line, behind me.
5. One BPM grid from the first cut.
6. Morph, don't fade.
7. A trap score, every sound levelled.
8. Then QA, frame by frame.

[attach your raw take]


```
