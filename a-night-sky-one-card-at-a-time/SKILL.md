---
title: "A night sky, one card at a time"
category: "video-editing"
subcategory: "raw-to-finished-edits"
original_pages: 17
promotional_pages_excluded: 2
embedded_images_extracted: 42
vector_figure_crops: 1
---

# A night sky, one card at a time

> Video editing & reels / raw to finished edits

### Page 1

**Etheron Studio  ·  Claude guide**  

#### A  night  sky, one  card at  a  time with  Claude  


![Embedded image from page 1](assets/image-0001.jpeg)


![the reel the same reel on a monitor](assets/image-0002.jpeg)


*the reel the same reel on a monitor*

One AI host tells a 53-second story. Every sentence lands on a new card, a number or a view through the eyepiece.  

**11  prompts 8  takes,  1  voice 16  scenes**

### Page 2

#### 53  seconds, 16  scenes  

She talks the whole time. The picture changes on every sentence: a card, a counter, a photo, the view through a telescope. No scene repeats.  


![the hook card](assets/image-0003.jpeg)


*the hook card*


![four tiles](assets/image-0004.jpeg)


*four tiles*


![name + badge](assets/image-0005.jpeg)


*name + badge*


![the question](assets/image-0006.jpeg)


*the question*


![the eyepiece](assets/image-0007.jpeg)


*the eyepiece*


![a price](assets/image-0008.jpeg)


*a price*


![12 nights](assets/image-0009.jpeg)


*12 nights*


![magnification](assets/image-0010.jpeg)


*magnification*


![a timer](assets/image-0011.jpeg)


*a timer*


![the view](assets/image-0012.jpeg)


*the view*


![distance](assets/image-0013.jpeg)


*distance*


![the end card](assets/image-0014.jpeg)


*the end card*

**Orange  =  we  see  her**  

Black = a card or a picture tells the line for her.

### Page 3


![Embedded image from page 3](assets/image-0015.jpeg)

#### What you need  


![Embedded image from page 3](assets/image-0016.webp)

1. **A story of about 140 words**

Short sentences, real numbers with a source. Page 4.  

2. **A host**

Ours comes from Google Flow: three still pictures, then eight 8-second Veo clips.  

3. **Pictures for the story**

A few stills: the toy telescope, the mirror, the view of Saturn. Also made in Flow.  

4. **Two fonts, two colours**

Ours: Clash Display and Fraunces italic, night navy and amber.  

5. **Sounds you may use**

Whooshes, a few pops and thuds, risers, a click, and a beat.  

6. **Claude Code**

It writes the Python that draws, cuts and mixes every frame.

### Page 4

#### Eight  clips, one  story  

One video clip speaks for about 7 seconds, so the story is split into eight parts before anything is made. Every part ends on a full stop.  

1. **Two weeks ago, I saw Saturn’s rings from my backyard. No observatory, no fancy gear.**

2. **I’m Nora, an eighth grade science teacher in Ohio. My students kept asking what a planet really looks like.**

3. **Our toy telescope showed a fuzzy yellow dot, so I bought a six-inch mirror kit for a hundred fifteen dollars.**

4. **Twelve nights in the garage, grinding the glass by hand. Then a plywood base that swings to any star.**

5. A twenty-five millimeter eyepiece makes Saturn almost fifty times bigger. First clear night, I sat thirty minutes in the dark.

6. **And there it was. Just a tiny golden ball with a ring around it.**

7. **That light left Saturn over an hour earlier, more than seven hundred million miles away.**

8. **The next evening, my whole class lined up in the yard. Nobody said a word. For the full guide, comment Claude.**

Every number is real and has a source: the $114.95 mirror kit, a 1219 mm telescope with a 25 mm eyepiece = 48.8 times, light 67 minutes old, 746 million miles. Nora herself is invented.  


#### PROMPT  1:  THE  STORY

```text

Write a[55]-second story told by[an invented teacher who built a telescope in her backyard]. Short sentences, no two starting the same way, about[140]words. Every number must be real: give me the source for each. Split it into eight parts a person can say in 7 seconds, each ending on a full stop.


```

### Page 5

#### Look  at  the clothes  first  

Each clip starts from a still picture. We made four clips before we noticed the thick knitted top. 40 credits gone, and all four had to go.  


![first  try in  use](assets/image-0017.jpeg)


*first  try in  use*


![Embedded image from page 5](assets/image-0018.jpeg)

Fix the picture, not the video.Flow’s image edit changed only her top: same face, same yard, same pose. Picture edits cost nothing, so we did it for all three places and shot the eight clips again.  


#### PROMPT  2:  THE  PICTURE  FIX

```text

Edit my picture. Keep exactly the same woman, face, hair, pose, place, light and camera angle. Change ONLY her top: [a slim, fitted long-sleeve top in deep forest green, smooth thin jersey]. Not knitted, no ribbing, no turtleneck, not loose. Keep[her fitted jeans and closed leather boots]. No text, no logos.


```

### Page 6

#### Three  places, eight  clips  

The yard, the classroom and the garage each get one start picture. Every clip of that place starts from it, so she sits the same way each time.  


![the yard: 4 clips](assets/image-0019.jpeg)


*the yard: 4 clips*


![the classroom: 2](assets/image-0020.jpeg)


*the classroom: 2*


![the garage: 2](assets/image-0021.jpeg)


*the garage: 2*

Hands stay still.We ask for hands on her knees, no pointing, no counting on fingers.  

The last second often breaks: she reaches for the telescope, the camera moves, she walks off. We used each clip only up to before that.  


#### PROMPT  3:  EACH  CLIP

```text

Create one 8-second video, 9:16, with sound, from my picture as the first frame. She says exactly: “[part 1 of my story]” and nothing else, warm and lively, a little faster than normal. Her hands stay resting on her knees the whole time, no gestures, no counting on fingers. Static camera, the framing never changes. After the last word she smiles with her mouth closed. Quiet[garden]sound, no music, no text.


```

### Page 7

#### The  voice runs  in  one  piece  

Her eight clips play one after another at normal speed. The cards and cuts wait for her, never the other way round.  

**1 2 3 4 5 6 7 8**  


![Vector figure from page 7](assets/diagram-page-007-01.webp)

**0 s
53.2 s**  

Pauses only get shorter.At most 0.30 s at a full stop and 0.24 s at a comma. Never stretched, never sped up.  

Cut only in silence, never inside a word.  

A word that lost its start: clip 7 began talking in its first 0.03 s, so “That” came out as a stray “t”. We muted those 0.16 s. Now the line starts “Light left Saturn…” and still makes sense.  


#### PROMPT  4:  THE  VOICE

```text

Here are my eight clips[V1.mp4 to V8.mp4]and the story. Put the voices one after another at normal speed. Keep every pause, only shorten it: at most 0.30 s at a full stop, 0.24 s at a comma. Cut only in silence. Then listen to the first word of every clip and tell me if one is cut off.


```

### Page 8

#### Night  navy and  amber  

The look comes from the story: a sky after dark and the warm glow of a lamp. Two colours, two fonts, used the same way in every scene.  

**Sky #060C1E**  

**Card #142652**  

**Amber #FFB648**  

**Cream #FFF4E0**  


![glass card over the clip](assets/image-0022.jpeg)


*glass card over the clip*


![a star-chart page](assets/image-0023.jpeg)


*a star-chart page*


![the eyepiece](assets/image-0024.jpeg)


*the eyepiece*

Big words in Clash Display, small soft words in Fraunces italic. Never a third font.  

The background is a star chartdrawn in code: a slow turning grid, faint stars, a few constellations.  


#### PROMPT  5:  THE  LOOK

```text

Make the look for my reel from its story: [a backyard at night]. Two colours: [night navy]and[amber]. Cards are dark glass with thin[amber] corners. Background: [a star chart drawn in code that turns slowly]. Big words in[Clash Display], soft words in[Fraunces italic]. Show me three test frames first.


```

### Page 9

#### Numbers  that roll  in  

Each number has its own little wheel per digit. The wheels turn to the right digit one after another, left first, and stop on her word.  


![$ starts at 000](assets/image-0025.jpeg)


*$ starts at 000*


![…rolls to 115](assets/image-0026.jpeg)


*…rolls to 115*


![67+ min rolling](assets/image-0027.jpeg)


*67+ min rolling*


![746,000,000](assets/image-0028.jpeg)


*746,000,000*

No digit flips in one frame.Our first counters jumped 5 to 20 steps per frame and flickered. Now a digit moves at most half a step per frame, with a little blur while it is fast.  

Only true numbers.$115 kit, 49 times, 67 minutes, 746 million miles: each one has its source.  


#### PROMPT  6:  THE  COUNTERS

```text

Make a rolling counter for “[$115]”. Every digit is its own wheel that turns to its number, left digit first, at most half a digit per frame, with soft vertical blur when it moves fast. It starts on “[bought]” and stops on “[dollars]”. Check that no digit jumps in a single frame.


```

### Page 10

#### Every  word fully  readable  

Small labels sit in chips with an icon. On our first pass the icon covered the last letter: “in the garag”. Now each chip measures its own words before it is drawn.  


![Embedded image from page 10](assets/image-0029.jpeg)


![Embedded image from page 10](assets/image-0030.jpeg)


![Embedded image from page 10](assets/image-0031.jpeg)


![Embedded image from page 10](assets/image-0032.jpeg)

Lines never touch.“the next evening” and THE WHOLE CLASS were only 27 px apart and looked stacked. Now there are at least 75 px between them.  

Nothing hides text: not her head, not the telescope, not the eyepiece ring.  


#### PROMPT  7:  THE  TEXT  CHECK

```text

Before drawing a chip, measure its words in the font and make the chip wide enough that no letter runs under the icon. Then check every frame: no text touches other text, a face or an object. List any spot where it does.


```

### Page 11

#### Moves  without a  single  pop  

Scenes push, whip and slide into each other, and one opens like an eyepiece. None of them may jump in a single frame.  


![frame 396](assets/image-0033.jpeg)


*frame 396*


![400](assets/image-0034.jpeg)


*400*


![404](assets/image-0035.jpeg)


*404*


![settled](assets/image-0036.jpeg)


*settled*

#### 43  

#### 14  

#### 0  

**first check**  

**after the soft edges**  

**final**  

A script checks it, not your eyes.It compares every frame with the next in small squares and lists the ones that jump. Our first render had 43.  

The fixes: soft edges on every wipe, blur that grows with speed, graphics that fade in over 0.3 s.  


#### PROMPT  8:  THE  POP  CHECK

```text

Write a check that compares every frame of my video with the next one in 64-pixel squares and lists every frame where a square jumps much more than the frames around it. Run it on the whole film, fix each spot, and run it again until it finds nothing.


```

### Page 12

#### A  sound  for every  move  

25 sounds, each on something you see: a scene that slides in, a chip that lands, the click at the end. Under it one beat that never starts over.  

**voice**  

**Whooshes 15**  

**Pops 3**  

**Thuds 2**  

**Risers 3**  

**Clicks 2**  

**0 s 10 s 20 s 30 s 40 s 50 s**  

**Whooshes for scene changes, thuds for a chip that lands, risers before a reveal.**  

Pauses stay quiet.Between her words the voice track is silent, so the beat is all you hear.  

Final loudness −14 LUFS, peaks below −1 dB.  


#### PROMPT  9:  THE  SOUND

```text

Make the sound for my reel. Voice: [voice.wav]. Sounds: the folder [sounds]. List everything that moves, with its second, and give it one sound: a whoosh for a scene change, a thud for a chip, a riser before a reveal, a click for the button. Under it one beat that never restarts. Final loudness −14 LUFS.


```

### Page 13

#### Then  put  it on  a  monitor  

The second version plays the finished reel inside an editor on a desk, in a green room made once in Blender.  


![0:04](assets/image-0037.jpeg)


*0:04*


![0:20](assets/image-0038.jpeg)


*0:20*


![0:36](assets/image-0039.jpeg)


*0:36*


![0:49](assets/image-0040.jpeg)


*0:49*

The editor shows this reel: its scenes as thumbnails, its sound wave, a short chat about the edit.  

One call to action.The reel plays without its own small “Comment” pill, the line above the monitor says it.  

**The glow behind the monitor pulses on the reel’s own sounds.**  

Nothing stretched.Her face keeps its shape: width to height within
1.4 % of the reel. Measure it.  


#### PROMPT  10:  THE  MONITOR

```text

Put my finished reel[reel.mp4]on the monitor in my room[room passes]. The screen shows an editor: thumbnails of the reel’s scenes, its sound wave, a short chat about it, and the reel playing in the middle. Above the monitor only “[Comment CLAUDE for the full guide]”. The glow behind it pulses on the reel’s sounds. Check that her face is not wider than in the reel.


```

### Page 14

#### Now  all  of  it  

Put everything in one folder, open Claude Code there and paste this. It’s the plan for the whole reel.  

**THE  WHOLE  REEL,  ONE  PROMPT**  

You’re my editor. Build a[55]-second reel with Python and ffmpeg, 1080 x 1920.  

In this folder: [eight host clips, the story, still pictures, two fonts, sounds, a beat]  

First write me a plan: for every sentence the time, the scene, the card or number, and the sound. Wait for my OK.  

Rules:
- The voice plays whole, at normal speed. Pauses only get shorter. Cut
only in silence.
- Every sentence gets a new scene that slides in, never a hard cut.
- Numbers roll in digit by digit and stop on her word.
- No text touches other text, a face or an object.
- Every move has one sound. The beat never restarts.
- “[Comment CLAUDE for the full guide]” is on every frame.  

Render a small version first and run the pop check on every frame before you show it to me.  

Be honest with yourself: the first try won’t be perfect. Ours wasn’t either. Every “first pass” in this guide really happened.

### Page 15


![Before  youpost  it](assets/image-0041.jpeg)


*Before  youpost  it*


![Embedded image from page 15](assets/image-0042.webp)

Check the clothes in the first picture.Smooth and fitted, closed shoes, before any clip is made.  

Listen with your eyes closed.Does any word start cut off? Does the voice stop where it shouldn’t?  

Read along.Every word fully readable, nothing touching it?  

Watch the numbers.Do they roll, or do they flicker?  

Run the pop check.Zero frames that jump.  

Check every fact.Is the source written down?  

Look for your call.Is it there on every frame?  

 The orange words in brackets are yours to change.
