---
title: "Three reels, one spotlight"
category: "video-editing"
subcategory: "short-form-reels"
original_pages: 15
promotional_pages_excluded: 2
embedded_images_extracted: 32
vector_figure_crops: 1
---

# Three reels, one spotlight

> Video editing & reels / short form reels

### Page 1

**Etheron Studio  ·  Claude guide**  

#### Three reels, one spotlight with Claude  


![spotlight on the posters spotlight on four reels](assets/image-0001.jpeg)


*spotlight on the posters spotlight on four reels*


![Embedded image from page 1](assets/image-0002.jpeg)

Thirteen seconds that show off reels you already made. Three of them play side by side, one at a time steps forward, and a laptop below types the plan.  

9 prompts 13 seconds 8 of our reels

### Page 2

#### 13 seconds, three cards  

Nothing new is filmed. A screen floats above a laptop and plays three finished reels at once. Every few seconds the spotlight moves to the next card.  


![0 to 4 s](assets/image-0003.jpeg)


*0 to 4 s*


![4 to 8 s](assets/image-0004.jpeg)


*4 to 8 s*


![8 to 13 s](assets/image-0005.jpeg)


*8 to 13 s*

**Talking head**  

**Poster edits**  

**4 reels**  

**0 s 2 s 4 s 6 s 8 s 10 s 12 s**  

Amber = the card in the spotlight.It grows a little and the other two dim.  

The handovers sit at 4.08 s and 8.42 sand take under half a second each.  

#### 13 s  

#### 780  

#### 3  

#### 2  

**the whole reel**  

**frames at 60 fps**  

**cards**  

**handovers**

### Page 3


![Embedded image from page 3](assets/image-0006.jpeg)

#### What you need  


![Embedded image from page 3](assets/image-0007.webp)

1. **Reels you already finished**

Final versions only. Eight is plenty: one for the first card, three for the second, four for the third.  

2. **A room**

Ours is made once in Blender. A clean photo of your own desk works too.  

3. **A screen and a laptop**

A floating panel with three cards, and a laptop screen below it.  

4. **Sounds**

Key taps, whooshes, a pop or two, a chime, and a beat with a clear drop that you may use.  

5. **Claude Code**

It writes the Python that lays out, moves and mixes every frame.

### Page 4

#### Pick only finishedreels  

Each card is filled differently: one reel runs the whole time, one swaps short poster moments, one is a grid of four.  


![one reel, 13 s](assets/image-0008.jpeg)


*one reel, 13 s*


![six 2-second moments](assets/image-0009.jpeg)


*six 2-second moments*


![four reels, 2 x 2](assets/image-0010.jpeg)


*four reels, 2 x 2*

Read every word inside them.Three of our reels stayed out: one had an old call to action, one said “link in bio”, one carried a label that wasn’t ours.  

The grid’s badge gets its own stripunder the four tiles, so it never covers their words.  


#### PROMPT 1: THE REELS

```text

Look through my folder[Finished reels]. Use only final versions. For each one, read every word on screen and tell me if any says something I don’t say anymore: [an old call to action, “link in bio”, someone else’s label]. Then pick one talking-head reel for 13 s, six 2-second moments from[three poster reels], and four reels for a 2 x 2 grid.


```

### Page 5

#### A room of your own  

Made once in Blender: dark green slats on black felt, a light oak desk, a silver laptop and a warm glow on the wall behind the screen. Every frame of the reel is drawn on top of it.  


![out of Blender](assets/image-0011.jpeg)


*out of Blender*


![three groups](assets/image-0012.jpeg)


*three groups*


![in the reel](assets/image-0013.jpeg)


*in the reel*

One grade per group.The wall, the desk and the laptop each get their own colour target, so the green stays deep, the oak warm and the laptop silver.  

The glow sits on the wall around the screen, soft and warm, while the gaps between the slats stay dark.  


#### PROMPT 2: THE ROOM

```text

Make me a room in Blender for a 9:16 reel: [dark green painted slats on black felt]behind[a light oak desk]with[a silver laptop]. Put a soft warm glow on the wall behind where a screen floats. Render it once as passes: the room, the laptop screen area, and a mask for wall, desk and laptop.


```

### Page 6

#### One card at a time  

The spotlight is three small changes made together, never a cut. Here it moves from the talking head to the posters.  


![frame 240: before](assets/image-0014.jpeg)


*frame 240: before*


![259: halfway](assets/image-0015.jpeg)


*259: halfway*


![276: done](assets/image-0016.jpeg)


*276: done*

#### 104 %  

#### +7.7 px  

#### 87.5 %  

**card in the spotlight**  

**it rises**  

**the others dim**  

28 frames per handover(0.47 s at 60 fps), easing in and out.  

The amber dot under the labelmoves to the new card.  


#### PROMPT 3: THE SPOTLIGHT

```text

Three cards sit side by side on the panel. One at a time is in the spotlight: it scales to[104 %], rises[8 px]and stays at full brightness, the other two dim to[87.5 %]. Hand over at[4.08 s]and[8.42 s], each over[28]frames, eased in and out.


```

### Page 7

#### Posters that push in  

The middle card shows six poster moments of 130 frames each (2.17 s). The next one rises from below while the old one drifts up and dims.  


![112](assets/image-0017.jpeg)


*112*


![122](assets/image-0018.jpeg)


*122*


![130](assets/image-0019.jpeg)


*130*


![138](assets/image-0020.jpeg)


*138*


![148](assets/image-0021.jpeg)


*148*

0.7 s per push, with a sine ease.It starts and ends slowly, so no
frame jumps.  

Motion blur grows with speedon the rising poster, plus a soft shadow above its top edge.  

Our first two tries were shorter and snappier.The frame check caught their edge jumping, so we slowed them down.  


#### PROMPT 4: THE PUSH

```text

In the middle card, show six moments of[130]frames from[my poster reels]. Join them with a push: the new poster rises from below over[0.7 s] with a sine ease and motion blur that grows with its speed, the old one drifts up[6 %]and dims. No frame may jump.


```

### Page 8

#### No frame jumps  

A script compares every frame with the next one in small squares and lists every spot that changes much more than the frames around it. You fix the list, not a feeling.  


![the push, mid-move the last scroll](assets/image-0022.jpeg)


*the push, mid-move the last scroll*


![Embedded image from page 8](assets/image-0023.jpeg)

Found and fixed: the poster pushes (twice), and the terminal’s last scroll, which started at full speed. It now eases in and out over 14 frames.  

In the final render the room, the call, the terminal and our moves are clean.The only flags left are inside two of our older reels: an orange wipe and a colour reveal they already had.  


#### PROMPT 5: THE FRAME CHECK

```text

Write a check that compares every frame of my video with the next one in [64]-pixel squares and lists every frame where a square jumps much more than the frames around it. Run it on the whole video, fix each spot that comes from my moves, and run it again.


```

### Page 9

#### A terminal, drawn in code  

The laptop screen is not a recording. Every frame is drawn: a short prompt types in, the answer rows appear, a render bar fills and ends on 780/780.  


![the prompt types](assets/image-0024.jpeg)


*the prompt types*


![the rows appear](assets/image-0025.jpeg)


*the rows appear*


![the render runs](assets/image-0026.jpeg)


*the render runs*


![780 / 780](assets/image-0027.jpeg)


*780 / 780*

Use your own words: what you asked for and the file it wrote. Ours says three_reels, in Python.  

Sound follows the screen: seven key taps, a pop or a click for each new row, a sparkle when the bar starts, a chime at the end.  


#### PROMPT 6: THE TERMINAL

```text

Draw a terminal for the laptop screen, frame by frame. It types “[Cut a 13 s reel: my three reels playing side by side]”, then shows the answer rows [Write, Update], then a render bar that fills to[780/780]. Give me the frame of every key and every new row, so I can put a sound on it.


```

### Page 10

#### The call, on every frame  

There is no other headline. The only words above the screen ask for the comment, from the first frame to the last.  


![Embedded image from page 10](assets/image-0028.jpeg)


![Embedded image from page 10](assets/image-0029.jpeg)


![the grid’s own badge each reel keeps its pill](assets/image-0030.jpeg)


*the grid’s own badge each reel keeps its pill*

Two lines: Comment “CLAUDE” in white with the word in amber, then a cream pill with a chat icon: “for the full guide”.  

Checked by a script, not by eye: it finds the call on all 780 frames.  


#### PROMPT 7: THE CALL

```text

Above the panel put only my call: “[Comment “CLAUDE”]” in white with the last word in[amber], and under it a[cream]pill with a chat icon and “[for the full guide]”. It stays on every frame. Then check all frames and tell me the count.


```

### Page 11

#### A sound for every move  

22 sounds, each on something you see, over a trap instrumental with an 808 drop.  

**808 drop**  


![Vector figure from page 11](assets/diagram-page-011-01.webp)

**Keys 7**  

**Whooshes 6**  

**Pops 2**  

**Clicks 2**  

**Sparkles 2**  

**Riser 1**  

**Low hit 1**  

**Chime 1**  

**0 s 2 s 4 s 6 s 8 s 10 s 12 s**  

The beat starts in its quiet part, so the drop lands right on the first handover, at 4.32 s.  

Two of the five pushes happen during a handover, so one bigger whoosh covers both moves.  

Final loudness −14.1 LUFS, peaks at −2 dB.  


#### PROMPT 8: THE SOUND

```text

Make the sound. Sounds: the folder[sounds]. Beat: [beat.wav], started where its drop lands on[4.32 s]. List everything that moves, with its frame, and give it one sound: keys for typing, a whoosh for a push or a handover, a pop, a click for a new row, a chime at the end. −14 LUFS.


```

### Page 12

#### Now all of it  

Put everything in one folder, open Claude Code there and paste this. It’s the plan for the whole reel.  

THE WHOLE REEL, ONE PROMPT  

You’re my editor. Build a[13]-second reel with Python and ffmpeg, 1080 x 1920, 60 fps.  

In this folder: [my finished reels, the room passes, sounds, a beat]  

First write me a plan: what plays in each of the three cards, when the spotlight moves, what the terminal types, and every sound with its frame. Wait for my OK.  

Rules:
- Only final versions of my reels, every word in them checked.
- One card at a time in the spotlight, handovers eased, never a cut.
- Poster pushes of[0.7 s]with motion blur.
- Every move has one sound. The drop lands on the first handover.
- “[Comment “CLAUDE” for the full guide]” is on every frame.  

Render a small version first and run the frame check before you show it to me.  

Honest note: our first two renders weren’t the final one either. Every fix in this guide really happened.

### Page 13


![Before youpost it](assets/image-0031.jpeg)


*Before youpost it*


![Embedded image from page 13](assets/image-0032.webp)

Only finished reels?No drafts, no versions you turned down.  

Read every word inside them.Any old call to action, any label that isn’t yours?  

Watch the spotlight.One card at a time, no jumps when it moves?  

Run the frame check.Every flag left over should come from inside your old reels.  

Listen once with your eyes closed.Does every sound have something to see?  

Is the beat yours to use?Pick music you have the rights to.  

Look for your call.Is it there on every frame?  

 The orange words in brackets are yours to change.
