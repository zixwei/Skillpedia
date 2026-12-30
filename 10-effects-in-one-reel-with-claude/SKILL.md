---
title: "10 effects in one reel, with Claude"
category: "video-editing"
subcategory: "short-form-reels"
original_pages: 22
promotional_pages_excluded: 2
embedded_images_extracted: 53
vector_figure_crops: 0
---

# 10 effects in one reel, with Claude

> Video editing & reels / short form reels

### Page 1

Etheron Studio  ·  Claude guide  

#### 10 effects in one reel  


![Embedded image from page 1](assets/image-0001.jpeg)

One host, one card, one list. Ten effects, and no two look alike.  

Drawn in code by Claude, Opus 5.6.  

#### 17  

prompts to paste  

Bring your own clips. Every prompt has its times and numbers in it, and the words in brackets are yours to change.

### Page 2

#### Ten small worlds, one frame around them  

The page never changes. Inside the card everything does: place, colour, letters, sound. That’s why you can tell the effects apart even with the names covered.  


![01 3D Carousel](assets/image-0002.jpeg)


*01 3D Carousel*


![02 Zoom Blur](assets/image-0003.jpeg)


*02 Zoom Blur*


![03 Photo Grid](assets/image-0004.jpeg)


*03 Photo Grid*


![04 Word Pop](assets/image-0005.jpeg)


*04 Word Pop*


![05 Map Card](assets/image-0006.jpeg)


*05 Map Card*


![06 B&W Cards](assets/image-0007.jpeg)


*06 B&W Cards*


![07 Light Flash](assets/image-0008.jpeg)


*07 Light Flash*


![08 Stacked Words](assets/image-0009.jpeg)


*08 Stacked Words*


![09 Photo Text](assets/image-0010.jpeg)


*09 Photo Text*


![10 Text Behind](assets/image-0011.jpeg)


*10 Text Behind*

The strongest effect goes first.People decide in the first second, so number 1 is your hook.  

One effect, one shot, four beats.Something happens on the cut, there’s a peak, and then time to read it.  

Let one hand over to the next.The face of the zoom becomes the grid, and the grid becomes the next picture.  

**24.6 s**  

**1,479**  

**117**  

**71**  

long  

frames, 60 fps  

beats a minute  

sounds

### Page 3

#### Beforeyou start  

1. **A few short clips of one person**

Ours are seven old 8-second takes of an AI host, 720p. Your phone clips are better. Get one full-body shot and a few closer ones, in different places.  

2. **Claude Code with Opus 5.6**

It works in a folder on your computer: it writes the code, renders, looks at the pictures and fixes them.  

3. **Python and a graphics card**

The drawing runs on the card. The full reel took us about ten minutes per render. Claude installs what it needs.  

4. **Three helpers**

Real-ESRGAN makes clips sharper, RIFE makes them 60 fps, Robust Video Matting cuts the person out. All open source.  

5. **One song with a clear kick**

The kick is your ruler. Only use music you’re allowed to post.  

6. **Real sounds and six or seven fonts**

Whooshes, pops, a camera, paper, a typewriter. And letters that don’t look related: that’s the point here.

### Page 4


![The pagethat stays](assets/image-0012.jpeg)


*The pagethat stays*

Card on the left, list on the right.The list fills up while you watch, so people stay to see number 10.  

The pill lands on the cut.It leaves the old line a moment earlier and arrives exactly on time, in the colour of the new effect.  

Things may stick out.A card, a letter or a photo can cross the edge. The title and the list stay free.  


#### PROMPT 1: THE PAGE

```text

Write a Python renderer for a 1080 x 1920 video at 60 fps, drawn on the graphics card (skia with OpenGL). This page stays the same the whole time:

- background: [deep violet to blue, my sign big and faint]
- title at the top: [10 effects / by Opus 5.6]
- a 9:16 card with round corners on the left, [640 x 1138]
- a list 01 to 10 on the right. First only the numbers. Each name shows up
when its effect starts, and a coloured pill slides over and lands exactly on
the cut
- under the card, on every frame: [Comment “CLAUDE” for the full guide]

Every effect is its own function that draws inside the card. For fast moves, draw each frame 8 to 40 times at slightly different moments and average them: that’s real motion blur.

I want to give you a time and get one still back. Start with frame 0.


```

### Page 5

#### Four beatseach  

At 117 beats a minute, four beats are 2.05 seconds. Ten effects, then eight beats for the ending. Every cut sits on a kick.  

one block = one effect, small lines = beats  

01 02 03 04 05 06 07 08 09 10 the wall  

0 s 5 s 10 s 15 s 20 s  

Measure the tempo yourself.Our first number was 117.45. It sounds close, but at the end of the reel the picture would have been a tenth of a second off. The kicks said 117.0.  

Something happens right on the cut.At the latest 0.3 seconds in, the effect is on screen.  

Leave room to look.About a second of every effect is the finished picture, moving only a little.  


#### PROMPT 2: THE BEAT FILE

```text

Find the tempo of[song.mp3]between[0:40]and[1:10]. Listen only to the kick drum. Try tempos in steps of 0.05 and keep the one whose beats sit best on the kicks over the whole part, not just at the start.

Then write one file with all the times, in seconds:
- [10]effects, [4]beats each. The first one starts at 0, every cut sits on
a beat
- [8]beats for the ending

The pictures and the sounds both read their times from this file. Tell me the tempo, the length of one effect and the length of the whole video.


```

### Page 6

#### Old clips, made ready  

No new shoot for this reel. Seven old takes, cleaned up once, gave us every shot in it.  


![the old take](assets/image-0013.jpeg)


*the old take*


![cut out](assets/image-0014.jpeg)


*cut out*


![a new world](assets/image-0015.jpeg)


*a new world*

Pick the quiet moments.There’s no voice in this reel, so a mouth that talks looks strange. A smile and still hands work best.  

The edge gives it away.A light line of the old room around the hair looks cheap on a bright colour. Fill the edge with the person’s own colours.  

Look at the corners.In one old clip a black phone tripod stood at the left edge. We only noticed it late.  


#### PROMPT 3: THE CLIPS

```text

I have[7]short clips of[me], [720p, 24 fps], in[clips]. Get them ready for big close-ups:

1. Show me a sheet of faces, 4 per second, and pick the calm parts: [mouth
closed, a smile, still hands]. Tell me if anything strange stands at the edge
of a clip.
2. Make them twice as big with Real-ESRGAN, mixed 70 to 30 with a normal
upscale so skin stays natural.
3. Bring them to 60 fps with RIFE. Calm parts may run at[50 to 80 %]
speed.
4. Cut me out with Robust Video Matting. Smooth line on sleeves, crisp
hair, and fill the outer edge with colour from inside my body, so nothing of
the old room glows.

Then put the cut-out on[bright orange]and show me hair and sleeves at 200 %.


```

### Page 7

#### 01 3D Carousel  

Nine live clips ride around her on a ring. It’s number 1 because it shows everything that’s coming.  


![frame 0](assets/image-0016.jpeg)


*frame 0*


![1.2 s: slow](assets/image-0017.jpeg)


*1.2 s: slow*


![1.8 s: we fly through](assets/image-0018.jpeg)


*1.8 s: we fly through*

Frame 0 is the cover.The ring is already complete, sharp and turning. No fade-in, no empty start.  

Real depth.Far cards are small and soft and go behind her. Near cards come close and leave the frame. Her face stays free.  

Every clip is timed.It’s at its best moment while it’s in front.  


#### PROMPT 4: 3D CAROUSEL

```text

Effect: 3D carousel, the opening of my reel. Nine small live clips[my other nine effects]stand in a ring around me.

- The ring is a deep ellipse with real perspective. Far cards are small, a
little blurred and behind my cut-out. Near cards are big, in front of my
body, never over my face
- Frame 0: the ring is complete and sharp, with[my best card]in front
- It spins fast, slows down for about a second and then glides, with two
cards facing us
- Each clip has to be at its best moment while it’s in front, and may not
start over there
- Last 0.4 s: the camera dives through the ring and only[my room]is left

Background: [bright lime studio]. Cards may cross the edge of the frame, but not the title or the list. Show me frame 0 first.


```

### Page 8

#### 02 Zoom Blur  

We fall from her room into the night and on into a close-up. The hardest one of the ten: we built it twice.  


![pull back](assets/image-0019.jpeg)


*pull back*


![faster](assets/image-0020.jpeg)


*faster*


![the night](assets/image-0021.jpeg)


*the night*


![sharp again](assets/image-0022.jpeg)


*sharp again*

It needs something to smear.Lamps, plants and city lights turn into rays. An empty wall shows nothing.  

The face stays readable.Short blur in the middle, long rays at the edge.  

The shot changes on the fastest frame.No crossfade, so there are never two people in one picture.  


#### PROMPT 5: ZOOM BLUR

```text

Effect: zoom blur through three uncut shots[my room, a street at night, a close-up of my face]. No cut-outs here.

One long zoom in, centred on the face. A small pull back first, then faster and faster. The two fastest moments sit on beat 2 and beat 4.

Build the blur yourself for every frame: take 160 samples of the picture at slightly different zoom levels around the face and average them in linear light. The length follows the zoom speed, short on the face, long at the edges. At the fastest point split red and blue by about 1.5 % and let bright lamps burn longer trails.

Change the shot on the single fastest frame. No crossfade, never two shots in one frame. Each landing ends sharp, with a tiny bounce.

Show me every second frame of both zooms side by side before you render.


```

### Page 9

#### 03 Photo Grid  

Her face breaks into nine tiles. They flip into nine shots, and then into one new picture.  


![it splits](assets/image-0023.jpeg)


*it splits*


![a wave of flips](assets/image-0024.jpeg)


*a wave of flips*


![nine live shots](assets/image-0025.jpeg)


*nine live shots*

It starts with the last picture.The close-up of the zoom is what gets cut, so the change feels planned.  

A wave, not a switch.The tiles turn one behind the other, corner to corner.  

It ends as the next shot.On the last flip the tiles are the first frame of number 4. The gaps close and there’s no cut at all.  


#### PROMPT 6: PHOTO GRID

```text

Effect: photo grid. Start with the last frame of the effect before it, [my face, close up], filling the card.

- 0.0 s: it splits into 3 x 3 tiles, the gaps open to[14]pixels, the corners
get round
- 0.2 s: the tiles flip over in a wave from the top left to the bottom right.
On the back: nine different live shots of me, each on its own colour
[orange, night, yellow, black, room, blue, green, hands, beige]
- 1.3 s: they flip again, and together they show one picture: the first
frame of my next effect
- 2.0 s: the gaps close

A real 3D flip with perspective, darker when a tile is edge-on, with motion blur. All nine clips keep playing.


```

### Page 10

#### 04 Word Pop  

Four fat letters jump in on the beat, and they look like you could grab them.  


![first letter](assets/image-0026.jpeg)


*first letter*


![half a beat each](assets/image-0027.jpeg)


*half a beat each*


![all there](assets/image-0028.jpeg)


*all there*

The depth is built.45 layers per letter, dark orange at the back, yellow at the front, and a shadow underneath.  

The word fits the move.BEAT lands on the beat. Pick a word that says what your effect does.  

A second idea.On beat 3 the letters hop one by one. Without it, the second half would just stand there.  


#### PROMPT 7: WORD POP

```text

Effect: word pop with the word[BEAT]. Four thick 3D letters stand in front of my chest.

- Build real depth: about 45 layers per letter from[dark orange]at the
back to[yellow]at the front, a light edge on top, a soft shadow below
- Each letter pops in half a beat behind the last one. It comes from
below, turning, goes a little too far and springs back
- Turn the outer letters slightly towards the middle, so we see their
sides
- On beat 3 they hop one by one and land with a small squash

The word may stick out of the frame a little on both sides. My face stays free. Background: [hot pink], with my cut-out in front of it.


```

### Page 11

#### 05 Map Card  

A flat map tips over into a small city. We fly along the route, and she’s standing at the end of it.  


![from above](assets/image-0029.jpeg)


*from above*


![houses grow](assets/image-0030.jpeg)


*houses grow*


![the pin drops](assets/image-0031.jpeg)


*the pin drops*

The whole city is made up.Streets, blocks, parks and a river, drawn by code. No real map, no real address.  

One camera path.From straight above down to street level in a second and a half, without a stop.  

A small joke helps.Raw clip is the start, Final cut is the goal, and the sign says “Skip the boring part”.  


#### PROMPT 8: MAP CARD

```text

Effect: map card. Build a small 3D city yourself: invented streets, blocks with houses, parks, a river. No real map and no real address.

- 0.0 s: we look straight down on a flat map. A pale route runs from[Raw
clip]to[Final cut]
- 0.2 s: the camera tips and dives. The houses grow, the route turns blue
behind a small arrow, and the camera follows it
- 0.5 s: a green road sign slides in at the top: [Skip the boring part]
- 1.3 s: a red pin falls, bounces once and sends a ring over the ground

I stand at the end of the route, full body, cut out, with a soft shadow on the ground. Houses close to the camera may cover each other, but never me. One smooth camera path from start to end.


```

### Page 12

#### 06 B&W Cards  

The picture freezes, loses its colour and lands on a table as a print. Two more follow.  


![alive](assets/image-0032.jpeg)


*alive*


![print 2 falls](assets/image-0033.jpeg)


*print 2 falls*


![the keeper](assets/image-0034.jpeg)


*the keeper*

A shutter does the cut.Two dark blades close and open. You feel a camera before you see one.  

Falling, not fading.The prints drop from above and land on beat 3 and beat 4, with a tiny bounce, a shadow and tape.  

Red means a decision.It’s the only colour on the table, and it circles the take we’d keep.  


#### PROMPT 9: B&W CARDS

```text

Effect: B&W cards.

- The cut: two dark blades close and open like a camera shutter. I’m
there in colour, smiling
- 0.25 s: a flash. The picture freezes, turns black and white and shrinks
into a print with a white border, lying on a dark cutting mat
- Print 2 falls from above and lands on beat 3, print 3 on beat 4. Each one
lands with a tiny bounce, a soft shadow and a strip of tape. Print 1 slides
aside to make room
- A red grease pencil draws a rough circle around[the best one]
- Handwriting on the borders: [take 1, take 2, take 3]

Use three different shots of me. Let the whole table creep closer all the time, so nothing stands still.


```

### Page 13

#### 07 Light Flash  

One bar of light crosses the frame. Before it, a day in her room. Behind it, night in the city.  


![day](assets/image-0035.jpeg)


*day*


![the bar of light](assets/image-0036.jpeg)


*the bar of light*


![night](assets/image-0037.jpeg)


*night*

Never a white screen.A flash that hides everything looks like an error. Here you can follow her face all the way through.  

Same place, same size.Her head sits in the same spot in both shots, so only the world changes.  

An echo.On beat 3 a cooler streak answers, much weaker, and fades out over a second.  


#### PROMPT 10: LIGHT FLASH

```text

Effect: light flash, from day to night. Two shots with my head in the same place and size: [my room by day]and[a terrace at night].

A bar of warm light crosses the card from left to right in about 0.6 seconds. In front of the bar it’s still day, behind it it’s already night.

Build the light in layers and add them up like real light: a hot core, an orange glow around it, a little red on one side, and one long, thin streak at eye height, like from a cinema lens. No fully white frame: my face has to stay visible.

Then the glow drains away. On beat 3 a second streak appears, bluish and weak, with a few soft lens circles, and fades.

Add a little noise to the light so there are no stripes in the soft parts.


```

### Page 14

#### 08 Stacked Words  

One sentence, five rows, five fonts. It fills the frame like a poster.  


![the first rows](assets/image-0038.jpeg)


*the first rows*


![0.13 s apart](assets/image-0039.jpeg)


*0.13 s apart*


![one second passes](assets/image-0040.jpeg)


*one second passes*

Every row fills the width.Big and small words get the same length, so it reads as one block.  

A window in the text.She looks out of a small pill between the words. Even here you see the host.  

The sentence proves itself.The bar behind SECOND fills up in exactly one second.  


#### PROMPT 11: STACKED WORDS

```text

Effect: stacked words. My sentence: [Make every second earn its place]. Five rows fill the whole card on[cream paper], each in its own font, each as wide as the card allows:

- [MAKE]: tall and narrow, black
- [every]: orange, serif italic, with a small live window of my face next to
it
- [SECOND]: wide letters in an orange bar
- [earn its]: handwriting, wiped on from left to right
- [PLACE]: heavy, black

Each row slides out of its own invisible slot, letter by letter, 0.13 seconds behind the last one. All rows are in by 1.0 s.

Then the orange bar fills with black from left to right in exactly one second. Clean and flat, no shadows, no glow.


```

### Page 15

#### 09 Photo Text  

A flat colour with four letters cut out of it. She lives behind them, until we fly through one.  


![letters open](assets/image-0041.jpeg)


*letters open*


![read it](assets/image-0042.jpeg)


*read it*


![through the E](assets/image-0043.jpeg)


*through the E*

The letters are windows.They move, the clip behind them doesn’t. That’s what makes it feel cut out.  

Two rows of two.Four letters in one row are too thin to show a face.  

Aim for the thick part.We fly into the stem of the E. Aim for a hole in a letter and you’ll hit the colour.  


#### PROMPT 12: PHOTO TEXT

```text

Effect: photo text with the word[REEL]. The card is one flat colour [emerald green]. The letters are holes in it: two rows of two, as big as the card allows. My clip shows only through the letters.

- My clip keeps playing behind the colour and doesn’t move with the
letters
- A thin shadow inside the edges, like cut paper
- 0.0 to 0.5 s: the letters open one by one
- Until 1.25 s: hold, with a very slow push, so everybody can read it
- Then the camera flies into the thick part of one letter, close to my
face, faster and faster, until my clip fills the card at about 1.8 s

The last frame has to be my full clip, sharp, because the next effect goes on from there.


```

### Page 16

#### 10 Text Behind  

The classic, at the end, where the word means something: POST.  


![colour rises](assets/image-0044.jpeg)


*colour rises*


![letters shoot up](assets/image-0045.jpeg)


*letters shoot up*


![the echo](assets/image-0046.jpeg)


*the echo*

No cut at all.She stays where she was in number 9. The colour and the word come up behind her.  

Three depths.She grows faster than the word, and her shadow falls on the letters.  

Half a word is enough.Her head covers the lower middle. The tops of the letters are free, so you still read it.  


#### PROMPT 13: TEXT BEHIND

```text

Effect: text behind with the word[POST]. Go on from the full picture of the effect before it. I stay exactly where I am, cut out.

- 0.0 s: a wall of colour[coral]rises from the floor behind me
- 0.1 s: the letters shoot up behind me one by one, almost half the card
tall and as wide as the card, a little too far, then they settle
- The camera moves in: I grow by about a third, the word only by a few
percent. That difference makes the depth
- My soft shadow falls on the word
- Beat 3: outlined copies of the word shoot up and down from behind it

Layers from back to front: colour, word, shadow, me. The word must still be readable with my head in front of it. If it isn’t, make it taller or move me down.


```

### Page 17

#### Pull back: the wall  

The card shrinks, the camera backs away, and all ten effects hang there with their names. If somebody only sees the end, they still get the whole reel.  


![the last card](assets/image-0047.jpeg)


*the last card*


![0.3 s later](assets/image-0048.jpeg)


*0.3 s later*


![all ten, live](assets/image-0049.jpeg)


*all ten, live*

The clips are alive.Small loops of the effects themselves. The two fastest ones run slower, so you can read them that small.  

Names under the pictures.People ask for “that one with the letters”. Now it has a number.  


#### PROMPT 14: THE WALL

```text

The ending, [8]beats long. The camera pulls back:

- The card with my last effect shrinks into its place on a tilted wall. The
other effects were hanging around it all along and come into view with
the same move
- 5 columns of live clips, every other column drifts the other way, slowly
- Under each clip its number and name, the number in the colour of the
effect
- The title and the list leave in the first 0.4 s
- Beat 3: a[lime]band slides in from the side with[10 EFFECTS and OPUS
5.6], a little tilted, and keeps moving very slowly
- The bottom gets darker, so[my call to action]is easy to read

All ten effects have to be visible at least once, and no two of the same next to each other.


```

### Page 18

#### Each onesounds different  

Close your eyes and you should still know which effect is on. The music runs through in one piece, 71 sounds sit on top, and every one belongs to something you see.  

3D Carousel a long swirl, a swish, air  

Zoom Blur two whooshes, two hits  

Photo Grid ten small paper flips, a book shuts  

Word Pop four pops, each one higher  

Map Card rising air, a soft beep, a knock  

B&W Cards shutter, camera, paper, marker  

Light Flash a big gust of air, a shimmer  

Stacked Words typewriter, a pen, four ticks  

Photo Text four paper cuts, wind  

Text Behind wide air, one deep boom  

Line up the loudest moment.A whoosh gets loud in the middle, not at the start. Put that point on the fastest frame.  

Judge the level against the music.A file can look loud and still disappear. Compare its loudest 50 milliseconds with the song.  


#### PROMPT 15: THE SOUND

```text

Make the sound for my video from the beat file. Music: [song.mp3], one piece, no cuts and no restart, with beat 1 on frame[2]. Sounds: [folder].

Every effect gets its own real sounds, so I could tell them apart with my eyes closed: [carousel: a swirl and a swish] [zoom: a whoosh and a hit] [grid: paper flips] [letters: pops, each a little higher] [photos: a camera and paper]

- Only sounds for things I can see
- Find the loudest moment of each sound and put that on the peak of the
move
- Compare the loudest 50 ms of each sound with the music: big hits 3 to 6
dB louder, small details 2 to 6 dB quieter
- Final −14 LUFS, true peak under −1.5 dB

Show me a list: time, sound, what I see there, and how many milliseconds they’re apart.


```

### Page 19

#### What we gotwrong first  

The reel you saw is the fourth version. These two changes made the biggest difference.  


![first zoom](assets/image-0050.jpeg)


*first zoom*


![the new one](assets/image-0051.jpeg)


*the new one*


![first opening](assets/image-0052.jpeg)


*first opening*


![the new one](assets/image-0053.jpeg)


*the new one*

The zoom.She stood in front of an empty beige wall, so there was nothing to turn into rays. And two shots faded into each other, which gave her see-through arms. New places, a real radial blur, one hard change on the fastest frame.  

The order.We opened with a word behind her head. Nice, but not a surprise. The ring sat at number 10, so we swapped them.  

The likeness.In the first versions the word effects ran on the same few clips and looked related. Now each has its own set, colour, font and sound.  


#### PROMPT 16: TEST BEFORE YOU RENDER

```text

Before you render the whole video, make one still of every effect at its peak, at full size, and put all[10]side by side.

Look at them like somebody who sees my reel for the first time:
- Do two of them look alike? Give one of them another place, colour or
font
- Which one is the strongest? That one goes first
- Is frame 0 sharp, and does it work as a cover?
- Is anything covering a face, the title or the list?

Then show me 12 frames of the way in and out of each effect. Tell me what you’d change and why, fix it, and look again.


```

### Page 20

#### Let Claudecheck it  

Our numbers, measured by Claude on the finished file.  

##### 1,479  

##### 1,479  

##### 0  

frames at 60 fps, 24.6 seconds  

frames with the call to action, all the same  

single frames that flicker  

##### 0  

##### −14.1  

##### 0.05 s  

frozen frames, 0 white ones  

LUFS loudness, peak at −2.3 dB  

sound to picture, at most, at 15 peaks  


#### PROMPT 17: THE LAST CHECK

```text

Check my finished video[video.mp4]before I post it. Work on the file itself, frame by frame.

1. Size, frame rate, number of frames, length, loudness, true peak.
2. Is[my call to action]exactly the same on every single frame?
3. Any single frame that doesn’t fit between its neighbours? Any frame
with two shots mixed?
4. Two identical frames in a row, or a frame that’s almost white?
5. Read every word in the video and write them down, so I can check the
spelling.
6. Every cut, every peak: a sheet of stills I can look at.

One line per point, with the number you measured. If you can’t check something, say so.


```

##### And two things only you can do

Listen to it.On your phone, once loud and once quiet. Claude measures sound, it doesn’t hear it.  

Check your rights.Clips, faces, fonts, sounds and music.  


