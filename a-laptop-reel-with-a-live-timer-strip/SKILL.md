---
title: "A laptop reel with a live timer strip"
category: "video-editing"
subcategory: "short-form-reels"
original_pages: 14
promotional_pages_excluded: 2
embedded_images_extracted: 20
vector_figure_crops: 1
---

# A laptop reel with a live timer strip

> Video editing & reels / short form reels

### Page 1

**Etheron Studio  ·  Claude guide**  

#### A laptop reel witha live timer strip  


![Embedded image from page 1](assets/image-0001.jpeg)

Claude builds a reel on a laptop screen. The strip above the keys counts along.  

It’s a 3D room, a drawn screen and one clock for all of it.  

##### 9 prompts  

**ready to paste**

### Page 2

#### Four moodsof one strip  

The strip replaces the top row of keys. It has a status, a timer and the voice of the reel as little bars.  


![Embedded image from page 2](assets/image-0002.jpeg)

Ready Nothing has started. The timer waits at zero.  


![Embedded image from page 2](assets/image-0003.jpeg)

Building Amber. The bars grow in while Claude writes, and the timer races ahead.  


![Embedded image from page 2](assets/image-0004.jpeg)

Built Green, with a tick. Then everything runs back to zero.  


![Embedded image from page 2](assets/image-0005.jpeg)

Playing Teal. Now the timer runs at real speed, and the bars fill as the voice speaks.  


![2 s: building](assets/image-0006.jpeg)


*2 s: building*


![4 s: built](assets/image-0007.jpeg)


*4 s: built*


![10 s: playing](assets/image-0008.jpeg)


*10 s: playing*

##### 20.6 s  

##### 1239  

##### 9  

##### 65  

**long**  

**frames, 60 fps**  

**posters**  

**sounds**

### Page 3

#### What youneed  

1. **One finished reel**

It plays on the laptop, so use your own. Ours is a 12-second poster reel about swimming.  

2. **Claude Code**

Give it a new folder with your reel inside. It writes the code, runs it and shows you stills.  

3. **Blender, free**

For the desk, the laptop and the city. Claude drives it with a script, you never open it.  

4. **Python**

It draws the screen and the strip, and puts the layers together. Ask Claude to set it up.  

5. **Sounds you may use**

Keys, clicks, a pop, a whoosh, a low hit, and rain for the background.  

6. **Your title and your last line**

Decide them first. The camera has to leave room for the title from the first frame on.  

How to use the prompts.Paste them in order, one at a time. Change what’s in [brackets]. Look at the stills before you go on to the next one.

### Page 4

#### Buildthe room once  

Blender renders each light as a separate still picture. The laptop never moves, so a few stills are enough for the whole video. Code adds them up and gives each one its colour.  


![the city](assets/image-0009.jpeg)


*the city*


![from behind](assets/image-0010.jpeg)


*from behind*


![under the keys](assets/image-0011.jpeg)


*under the keys*


![the screen](assets/image-0012.jpeg)


*the screen*

The strip is part of the model.A flat piece of black glass takes the place of the top row of keys, 17 mm deep.  

Two sets of corners.Blender writes down where the screen’s corners are in the picture, and the strip’s too.  


#### Prompt 1: the room

```text

Write a Blender script (Cycles) for a black laptop on a dark desk at night, with[a city out of focus behind a glass wall]. The camera is a phone above the keyboard: [38 mm, f/4, 24° down].

Replace the laptop’s top row of keys with one flat strip of black glass, [17 mm]deep.

Render one still per light, every light white: the city, a light from behind, the backlight under the keys, and the light from the screen. Add a white mask of the screen. Make them[1800]x 2304, half-float. Save the four corners of the screen and of the strip, in pixels, to [room.json].

Show me a small test first.


```

### Page 5

#### Drawthe editor  

No screen recording here. Code draws the editor again for each frame and lays it on the laptop’s screen.  


![the drawing at 10.3 s, before it goes on the laptop](assets/image-0013.jpeg)


*the drawing at 10.3 s, before it goes on the laptop*

Use your real material.Your pictures on the timeline, your words, your own code typing itself.  

Keep it readable.A phone is small. The big things carry the story: the stage, the timeline, the Play button.  


#### Prompt 2: the editor

```text

Draw a dark video editor in Python with skia, 2880 x 1800, for my reel [reel.mp4]. On the left: [my pictures and the code]. In the middle: [a motion curve, sliders, colours]. At the bottom: a timeline with[pictures, words, voice, music]. On the right: my reel on a 9:16 stage.

Two states. Building: the panels fill up in order while the stage shows my reel fast. Playing: the reel runs at normal speed and the playhead moves with it.

Lay it on the laptop with the four screen corners from[room.json]. Warp it straight to the final size so it stays sharp. Show me stills at[0.1, 2 and 10] seconds.


```

### Page 6

#### Nowthe strip  

It works like a second, very thin screen. Same trick: draw it flat, then lay it on its four corners.  


![Embedded image from page 6](assets/image-0005.jpeg)


![flat on top, and on the laptop below](assets/image-0014.jpeg)


*flat on top, and on the laptop below*

Draw it squashed.The strip lies flat, so the camera sees it about a third shorter. Ours is drawn at 2640 x 128 instead of 2640 x 205, and the numbers look right from above.  

Give every digit its own box.A 1 is narrower than an 8. Without boxes the whole timer shakes while it counts.  

Put the timer in the right half.When the camera moves in, the left side leaves the picture.  


#### Prompt 3: the strip

```text

Draw what the glass strip shows, for every frame, on black, 2640 x[128].

- Left: [esc], my logo, and a status: Ready, Building[3 / 9], Built, Playing[3
/ 9], Done.
- Middle: a round button (play, pause or a tick) and a timer, minutes :
seconds : frames. Every digit sits in a box of fixed width.
- Right: my reel’s voice as[56]bars, a bright playhead, and a dot for each
scene.
- Colours: [amber]while it builds, [green]when it’s done, [teal]while it
plays. Fade between them.

Lay it on the strip’s corners from[room.json], with the same lens blur as the screen and a soft glow. Show me the four states flat, then one still on the laptop.


```

### Page 7

#### One clockfor both  

The timer on the strip and the timecode in the editor always show the same number, because both ask the same clock.  

**12 s real speed**  

**0**  

**build the reel plays the card**  

**0 s 5 s 10 s 15 s 20 s**  

**what the timer shows, over the whole video**  

Fast first.The build runs through all 12.25 seconds of the reel in
3.5. The timer races, so you feel the speed.  

Back to zero.A quarter of a second, with a tape sound. That tells you the real thing starts now.  

Then honest.From Play on, one second on the strip is one second in your ear.  


#### Prompt 4: the clock

```text

Put every time of my video in one file. The editor, the strip, the camera and the sound all read it.

- [0.26]the cursor clicks Build ·[0.45]to[3.95]the build runs through my
whole reel, fast
- [4.05]everything goes back to zero in[0.25]s ·[4.42]the cursor clicks
Play
- [4.55]my reel plays at normal speed, with its own sound
- at the end: hold the last frame for[0.55]s, then the end card for[3.3]s

Then check it: at[20]random moments, does the timer on the strip show the same frame as the reel on the stage?


```

### Page 8

#### Leave roomfor the app  

Instagram puts your name and caption over the bottom of the video. Our first camera moved in so close that the strip ended up right there.  

1891 was the strip’s lowest pixel, out of 1920.  


![name and caption](assets/image-0015.jpeg)


*name and caption*


![name and caption](assets/image-0016.jpeg)


*name and caption*

1655 is the lowest now.  

The Play button was cut off too. It’s whole again.  

**first try: zoom 1.56**  

**final: zoom 1.29**  

Move the camera, not the strip.It zooms in less and aims closer to the middle of the screen. The strip stays on the laptop, where it belongs.  

A hand holds it.Slow waves, a few pixels, under half a degree of tilt. Enough to feel filmed.  


#### Prompt 5: the camera

```text

Move the camera like a phone in a hand. Keys, as time: zoom, aim (0 = middle of the screen, 1 = the stage): [0 s: 1.03, 0.06] [4.3 s: 1.07, 0.16] [5.4 s: 1.21, 0.65] [15.6 s: 1.29, 0.73] [17 s: 1.17, 0.50]. One smooth curve through all of them, plus slow handheld waves up to[10]pixels.

Check every frame while the reel plays. The strip’s timer and bars must be fully visible and above pixel[1660]of 1920. The laptop’s top edge must stay below my title. The view must stay inside the render.

If one fails, change the zoom or the aim, never the title. Give me the worst frame for each.


```

### Page 9

#### Rain, keys, one click  

65 sounds, and most of them come before the Play click. After that, the reel speaks for itself.  


![Vector figure from page 9](assets/diagram-page-009-01.webp)

**keys**  

**posters**  

**moves**  

**the reel**  

**the reel’s own voice, music and effects**  

**0 s 5 s 10 s 15 s 20 s**  

Rain on the glass wall from the first frame to the last, very quiet  

45 key presses while the code types itself  

9 small pops one for each poster on the timeline  

A swell and a bright tone the strip turns green  

A fast tape rewind the timer runs back to zero  

The Play click the loudest sound before the reel  

Two whooshes the camera moves in, the card comes  

A deep hit, a sparkle the words on the card land  


#### Prompt 6: the sound

```text

Make the sound for my video. Read all times from the clock file, take the sounds from[folder].

- [Rain on glass]the whole time, about 30 dB down, and 7 dB quieter while
my reel plays.
- Laptop keys every[0.05 to 0.11]s during the build, and a soft pop when a
picture lands.
- A swell that ends when the strip turns green, then one short tone. A tape
rewind back to zero.
- A click for Build and a slightly louder one for Play. A soft whoosh when
the camera moves in.
- My reel’s sound from[reel.mp4]at[4.55]s, at full level.

Finish at −14 LUFS, peak under −1 dB. List every sound with its time.


```

### Page 10


![End onone line](assets/image-0017.jpeg)


*End onone line*

The laptop melts away. The last picture blurs into the reel’s dark teal in half a second.  

Two lines, one after the other.First what people will learn, then where to go.  

One orange word.It’s the only warm colour on the card, so your eye goes there first.  


#### Prompt 7: the end card

```text

Make the end card. After the last frame has been still for[0.55]s, blur the picture and darken it into[deep teal]over[0.55]s.

Then bring in, a moment apart, each rising[30]pixels with a fast start
and a soft stop:
- [“Learn how to make videos with Claude”], big, two lines, warm white
- [“Link is in bio”], smaller, in[bright teal], with a small Instagram icon
and a line that draws in under it

Make the word[Claude] [orange, #F7853D], here and in my title [Comment “CLAUDE” for the full guide]. The title stays in the same place on every frame, the card included.


```

### Page 11

#### Change one wordlater  

Our title was white at first. When we wanted the word in orange, the video was already finished. We didn’t render the room again.  


![before](assets/image-0018.jpeg)


*before*


![after](assets/image-0019.jpeg)


*after*


![what changed](assets/image-0020.jpeg)


*what changed*

Text is the top layer.So the new video is the old one, plus the new letters, minus the old letters. You don’t need to know what’s under them.  

Keep the letters’ edges.Drawing the word again in orange gave slightly different edges. Tinting the finished white letters kept them exact.  

Try three shades on a real frame.The first two looked like clay on the dark background. The third one read as orange.  

Leave the sound alone.It’s copied over as it is, without a new export.  


#### Prompt 8: one new colour

```text

My video[video.mp4]is finished. Change the colour of one word without rendering the scene again: [CLAUDE]in the title and[Claude]on the end card.

You have the code that draws the text. Make the text layer twice, old colour and new, with exactly the same shape. For every frame: new picture = old picture + (new layer − old layer).

First show me[three]shades of[orange]on two real frames, side by side. After I pick one, make the whole video as a new file and copy the sound without changing it.

Then compare both files and show me a picture of the difference. Only the word may light up.


```

### Page 12

#### Measurebefore you post  

These are the numbers of our finished file.  

#### 1239  

#### 1239 / 1239  

#### 1655  

frames at 60 fps,
20.65 seconds  

frames with the title  

lowest pixel of the strip, out of 1920  

#### 0  

#### −14.0  

#### 0  

frames with the laptop in the title  

LUFS loudness, peak at −1.6 dB  

frozen frames  


#### Prompt 9: the last check

```text

Check my finished video[video.mp4]. Open the file itself, don’t trust the code.

1. Size, frame rate, number of frames, length, loudness and peak.
2. Is the title on every frame? Count its pixels frame by frame.
3. Does the timer on the strip match the editor’s timecode at[2, 6, 10
and 15]seconds? Show me both, enlarged.
4. Is anything important in the bottom[260]pixels, where the app puts
its text?
5. Any frozen or black frames?

One line per point, with the number.

One thing you can skip.We also rendered the light that the strip throws on the laptop, four extra pictures. Then we measured it: at most 7 of 255 steps of brightness. Nobody will see that. The soft glow around the strip does the job.




```
