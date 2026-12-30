---
title: "Swap a letter for a person, with Claude"
category: "motion-design"
subcategory: "typography-and-graphics"
original_pages: 20
promotional_pages_excluded: 2
embedded_images_extracted: 78
vector_figure_crops: 2
---

# Swap a letter for a person, with Claude

> Motion design & graphics / typography and graphics

### Page 1

Etheron Studio  ·  Claude guide  


![Swap a letter for a person with Claude](assets/image-0001.jpeg)


*Swap a letter for a person with Claude*


![Embedded image from page 1](assets/image-0002.jpeg)

One voice and a stack of paper cut-outs. A word loses a letter, somebody drops into the gap, and nine more scenes grow out of it.  

13 prompts 2 reels, 1 method 10 scenes

### Page 2

#### One voice, ten scenes  

There’s no host on screen and no filmed footage. A narrator talks for 11 seconds, and every line gets its own little paper scene.  


![0.0 s
a word](assets/image-0003.jpeg)


*0.0 s
a word*


![1.7 s
a pile](assets/image-0004.jpeg)


*1.7 s
a pile*


![2.8 s
a new person](assets/image-0005.jpeg)


*2.8 s
a new person*


![3.6 s
layers](assets/image-0006.jpeg)


*3.6 s
layers*


![4.8 s
a photo](assets/image-0007.jpeg)


*4.8 s
a photo*


![6.4 s
a big cut-out](assets/image-0008.jpeg)


*6.4 s
a big cut-out*


![8.6 s
one word](assets/image-0009.jpeg)


*8.6 s
one word*


![9.0 s
a turn](assets/image-0010.jpeg)


*9.0 s
a turn*


![10.6 s
a count](assets/image-0011.jpeg)


*10.6 s
a count*


![11.9 s
the end](assets/image-0012.jpeg)


*11.9 s
the end*

##### What holds the ten together  

One page.The same pale blue background in every scene but the photo and the end.  

Three main colors.Coral, navy and yellow, plus white.  

One material.Everything looks cut out of paper, with a white rim.  

Something stays.Most changes keep one thing from the scene before.

### Page 3


![Embedded image from page 3](assets/image-0013.webp)

#### What you need  

Everything on screen is a still picture, a word or a shape. Claude does the moving.  

1. **A short script Four sentences, about 45 words. Page 4 turns them into scenes.**

2. **A voice Yours, recorded on a phone in a quiet room, or a narrator from Google Flow like ours.**

3. **Three people, a few things Pictures on a plain background. We made ours in Flow. Photos of you or a friend work too.**

4. **One background photo The only real place in the reel.**

5. Two fonts A fat one for the words, a round one for the small label. Ours: Londrina Solid and Fredoka, both on Google Fonts.

6. **Sounds Whooshes, pops and one quiet song you’re allowed to use.**

7. **Claude Code It writes the Python that cuts out the pictures, draws every frame and mixes the sound.**

### Page 4

#### Draw itword by word  

The script comes first. Then every line gets the most literal picture you can think of. “Flat” is a flat stone between two lines. Nothing clever, and that’s why you get it with the sound off.  

We hear We see  

Skipping a stone the giant word SKIPPING. A stone bounces over it and knocks out the I  

takes one good flick, a girl drops into the gap  

and a low throw flat stones pile up and lift her  

across the water. a second person, a second pile  

Find a flat one paper waves slide in, three stones land, the flat one jumps up  

**that fits inside your palm.**  

a photo of a lake, a round close-up of a hand  

**It should land with the front tipped up a little.**  

a big cut-out man, a stone on a slope, six stickers  

**Then let it spin off your finger**  

one word, then two turning stones  

and count the hops! five hops, numbered 1 to 5  

Check your facts before you record.We changed one sentence after reading the sources. In a finished video that would have meant a new voice.  


#### PROMPT 1: SCRIPT AND SCENES

```text

Write a script for a[13]-second reel about[my topic]: four sentences, about[45]words, simple words, no intro. Check every claim online and show me the source.

Then cut it into[10]scenes. For each one give me: the words we hear, the most literal picture for them, and the one or two words that stand big on screen. The first scene is a single word of[7 or 8]letters.


```

### Page 5

#### The voice is the clock  

Every word on screen comes in when you hear it, and every scene change waits for a word. So the voice is finished before anything moves.  


![Vector figure from page 5](assets/diagram-page-005-01.webp)

1 2 3 4 5 6 7 8 9 10  

skipping  

throw  

palm  

then  

hops  

flick  

flat  

front  

spin  

0 s 13 s  

We made ours in Google Flow.A picture of a woman at a microphone, then two 8-second Veo clips in which she says our exact words. We only kept the sound.  

Cut only where it’s silent.Never inside a word, and never speed the voice up or down.  

Listen for the word ends.A cut that comes a blink too early eats the last “s”.  


#### PROMPT 2: THE VOICE

```text

Here is my voice: [voice.wav]. The text: “[my script]”.

Find the start and end of every word and save them as words.json. Read my text word by word against what you hear and tell me if anything is missing or said wrong.

Shorten long pauses to about[0.3]seconds, but cut only in silence and keep the whole last sound of every word. Don’t change the speed. Then show me a timeline: scene, words, start, end.


```

### Page 6

#### People onplain grey  

A cut-out is only as clean as its background. So order the pictures ready to be cut out: nothing behind the person, nothing cropped off.  


![the picture](assets/image-0014.jpeg)


*the picture*


![cut out](assets/image-0015.jpeg)


*cut out*


![in the reel](assets/image-0016.jpeg)


*in the reel*


![Embedded image from page 6](assets/image-0017.jpeg)


![Embedded image from page 6](assets/image-0018.jpeg)

Things on white, stickers on pink.Pick a background color that isn’t in the object. Nine stones in one picture match each other, nine separate pictures don’t.  


#### PROMPT 3: THE CUT-OUTS

```text

Write me picture prompts for[Nano Banana], one per person: Photorealistic full-body studio photo, 9:16.[A slim woman in her late twenties with copper-red hair in a low ponytail, in a fitted coral top, navy trousers and closed white sneakers, looks at the stone in her hand.] Whole body from hair to soles visible, empty space around. Plain seamless light-grey background, soft even daylight. No text, no logos.

Then one picture with[nine flat stones]in three rows on pure white, nothing touching, and one with[six stickers]on solid magenta. When I have them, cut everything out and save PNGs with a transparent background. Show me the edges on a dark and on a light color.


```

### Page 7

#### Make it look likepaper  

Photos, words and drawings only fit together when they’re made of the same stuff. A white rim and one soft shadow do it.  


![just cut out](assets/image-0019.jpeg)


*just cut out*


![+ white rim](assets/image-0020.jpeg)


*+ white rim*


![+ soft shadow](assets/image-0021.jpeg)


*+ soft shadow*

Pale blue the page  

Coral the word that counts  

Navy all other words  

Yellow numbers, one accent  

Cut the words out too.The letters have the same rim and the same shadow as the people.  

On the photo we swapped it: white words with a navy rim, so you can read them on trees and rock.  

Keep the page alive.Thin white wave lines drift behind everything. You don’t see them, but without them it looks frozen.  


#### PROMPT 4: THE LOOK

```text

Set the look for my reel, 1080 x 1920:
- Page: [pale blue, a little darker at the bottom, thin white wave lines
that drift slowly].
- Every cut-out and every word gets a white rim of about[12]px and a
soft[navy]shadow just below it.
- Words in[Londrina Solid Black]: the key word in[coral], the small
words in[navy], numbers in[yellow].
- “[@my.name]” small and pale, and Comment “[CLAUDE]” for the full
guide in the same place on every frame.
Show me one still with a person, a word and a sticker on it before you go
on.


```

### Page 8

**SCENE 1**  

#### Theletterswap  

This is the hook. You read the word, then it loses a letter, and before you miss it a person stands there.  


![0.8 s](assets/image-0022.jpeg)


*0.8 s*


![0.9 s](assets/image-0023.jpeg)


*0.9 s*


![1.1 s](assets/image-0024.jpeg)


*1.1 s*


![1.2 s](assets/image-0025.jpeg)


*1.2 s*


![1.7 s](assets/image-0026.jpeg)


*1.7 s*


![0.8 s](assets/image-0028.jpeg)


*0.8 s*


![1.1 s](assets/image-0030.jpeg)


*1.1 s*


![0.7 s](assets/image-0027.jpeg)


*0.7 s*


![1.0 s](assets/image-0029.jpeg)


*1.0 s*


![1.4 s](assets/image-0031.jpeg)


*1.4 s*

Top: a stone knocks out the I and a girl lands. Bottom, our first reel: the T drops out and a hand puts a man in.  

Take a thin letter near the middle.An I or a T is about as wide as a person standing straight.  

Give the letter a reason to fall.Something hits it or pulls it. It doesn’t just fade.  

The neighbors make room.When she lands, the other letters move 26 px apart and wobble.  


#### PROMPT 5: THE SWAP

```text

Build scene 1. The word “[SKIPPING]” fills the width and shoots up from below, letter after letter. “[a stone]” comes in under it.

At[0.9]s[a stone]flies in and hits the[I]. The letter drops out, tumbling. At[1.1]s[the girl], as tall as the letters, falls into the gap and squashes a little when she lands. The other letters move apart and wobble.

The word must still be readable with her in it. Show me six stills of the swap.


```

### Page 9

**SCENES 2 AND 3**  

#### Thepilethat lifts her  

The letters drop into the water, and she’s the only thing left. That’s the trick for most changes: one thing from the old scene stays.  


![1.9 s](assets/image-0032.jpeg)


*1.9 s*


![2.1 s](assets/image-0033.jpeg)


*2.1 s*


![2.6 s](assets/image-0034.jpeg)


*2.6 s*


![2.8 s](assets/image-0035.jpeg)


*2.8 s*


![3.4 s](assets/image-0036.jpeg)


*3.4 s*


![1.9 s](assets/image-0037.jpeg)


*1.9 s*


![2.6 s](assets/image-0039.jpeg)


*2.6 s*


![2.3 s](assets/image-0038.jpeg)


*2.3 s*


![2.9 s](assets/image-0040.jpeg)


*2.9 s*


![3.3 s](assets/image-0041.jpeg)


*3.3 s*

First reel: letters from other alphabets, for the word “language”.  

From left and right, in turns.Twelve stones slide in, a few hundredths of a second apart.  

Her feet stay on the top stone.The pile grows, she rises with it. No gap, not for one frame.  

Trade people while it’s moving.She jumps off to the right as he slides in from the left.  


#### PROMPT 6: THE PILE

```text

Scene 2: the letters fall out of the picture one after another, [the girl] stays.[Flat stones]slide in from the left and right in turns and stack up under her feet. The pile rises and lifts her with it.

Scene 3, on the word “[across]”: a second pile grows on the other side. She jumps off to the right while[the second person]lands on it. Feet always touch the pile.


```

### Page 10

**SCENES 4 AND 5**  

#### Layers, then aphoto  

Six strips close the lower half like a drawer. They stay when the photo drops in behind them, so the photo has something to stand on.  


![3.7 s](assets/image-0042.jpeg)


*3.7 s*


![4.2 s](assets/image-0043.jpeg)


*4.2 s*


![4.8 s](assets/image-0044.jpeg)


*4.8 s*


![5.0 s](assets/image-0045.jpeg)


*5.0 s*


![6.0 s](assets/image-0046.jpeg)


*6.0 s*


![3.8 s](assets/image-0047.jpeg)


*3.8 s*


![4.1 s](assets/image-0048.jpeg)


*4.1 s*


![4.4 s](assets/image-0049.jpeg)


*4.4 s*


![4.9 s](assets/image-0050.jpeg)


*4.9 s*


![5.6 s](assets/image-0051.jpeg)


*5.6 s*

First reel: the strips are the tracks of an editing timeline.  

Strips from your topic.Waves, bookshelves, road lanes, piano keys, hills.  

One from the right, one from the left.Each needs about half a second and starts just after the one before.  

One photo, once.After four paper scenes a real place feels big.  


#### PROMPT 7: LAYERS AND PHOTO

```text

Scene 4: six strips, drawn in code as[paper waves, light blue to navy], slide in from the right and the left in turns, 0.05 s apart, and cover the lower half.[Three stones]land on them. On “[flat]” the right one jumps to the middle and grows.

Scene 5: [lake.jpg]drops in from above like a big print and stops behind the first strip.[The man]lands on it. “[fits / inside / your palm]” come in on the voice, never over his face.


```

### Page 11

**SCENE 6**  

#### The place goes, he stays  

In 0.4 seconds you fly into the photo, it dissolves, and the same man stands on the blank page, almost twice as big.  


![6.00 s](assets/image-0046.jpeg)


*6.00 s*


![6.27 s](assets/image-0052.jpeg)


*6.27 s*


![6.33 s](assets/image-0053.jpeg)


*6.33 s*


![6.40 s](assets/image-0054.jpeg)


*6.40 s*


![6.50 s](assets/image-0055.jpeg)


*6.50 s*


![Embedded image from page 11](assets/image-0056.jpeg)

Same cut-out, same pose.Only its size and place change, so your eye never lets go of him.  

Then fill the space round him.Six stickers pop up, about a tenth of a second apart.  

One sticker explains, the rest are for fun. Here it’s the stone on a slope of 20 degrees.  

In the first reelit was six emojis, for a line about feelings.  


#### PROMPT 8: ZOOM AND STICKERS

```text

Scene 6: at[6.05]s zoom into the photo for 0.4 s with a blur that runs outward from the middle. The photo fades to the blank page.[The man]stays sharp in front of it and grows from[640]to[1130]px without changing his pose.

Then[six stickers]pop up around him one after another, starting on the word “[front]”, each with a small overshoot. None of them touches him, a word or the edge of the picture.

Next to him show what the line says: “[front up]” with[a stone on a slope of 20 degrees]. Measure the angle in the finished picture.


```

### Page 12

**SCENES 7 TO 10**  

#### Thenalmost nothing  

After the fullest picture comes one word on an empty page. It’s the breath before the end.  


![one word](assets/image-0057.jpeg)


*one word*


![it opens](assets/image-0058.jpeg)


*it opens*


![it turns thin](assets/image-0059.jpeg)


*it turns thin*


![it counts](assets/image-0060.jpeg)


*it counts*


![it’s over](assets/image-0061.jpeg)


*it’s over*


![one word](assets/image-0062.jpeg)


*one word*


![it’s over](assets/image-0066.jpeg)


*it’s over*


![eyes open](assets/image-0063.jpeg)


*eyes open*


![one blinks](assets/image-0064.jpeg)


*one blinks*


![the answer](assets/image-0065.jpeg)


*the answer*

Build one thing in code.A photo of a stone can’t turn round, a simple 3D stone drawn by Claude can. In the first reel it was two paper eyes.  

Give it a rhythm.Three times the stone snaps thin for a moment, like a blink. The paper eyes really do blink.  

End dark and short.The page turns navy and one line stands there for the last half second.  


#### PROMPT 9: THE QUIET PART

```text

Scene 7: everything leaves upward in one fast move and only “[then]” stands on the empty page. Scene 8: “[let it / spin / off your finger]”. Above and below it draw[a flat 3D stone]in code. It keeps turning and snaps thin[three times], like a blink. Scene 9: [the stone hops across the page], and at every landing a number pops up, [1 to 5]. Scene 10: the page fades to[navy]in 0.35 s, “[edited by claude]” gets sharp and holds until the end.


```

### Page 13

#### Fast in, soft landing  

The pictures are stills. What makes them feel alive is how they arrive. Almost everything in this reel uses the same move.  

A word that comes up from below  

Half the way in the first 0.07 seconds. The rest of the time it brakes.  

Steep: fast and blurred. Flat: slow and sharp.  

0 s
0.42 s  

Blur only what’s fast.The blur points the way the thing moves and is gone when it stops.  

Weight.Whoever lands gets squashed a little and springs back.  

In a group, one after another.Letters, stones and stickers start a few frames apart.  

Nothing stands dead still.Everything floats up and down by a few pixels while it waits.  


#### PROMPT 10: THE MOVES

```text

Use these moves everywhere in my reel, 60 frames per second:
- In: from[90 px]below or from outside the picture, 0.3 to 0.45 s, very
fast at first and braking softly.
- Out: slow at first, then fast, 0.2 s.
- Motion blur along the direction, as strong as the speed. No blur when
it stands.
- Landing: squash about 7 %, spring back within half a second.
- Things in a group start 0.03 to 0.1 s apart. While waiting, everything
floats a few pixels.
Go through all frames and tell me where something jumps, stops in the
middle or stands frozen.


```

### Page 14

#### 49 sounds, none too loud  

Paper has no sound of its own, so you give it one. Everything that flies gets a whoosh, everything that lands gets a pop.  

voice  


![Vector figure from page 14](assets/diagram-page-014-02.webp)

Whooshes 16  

Pops 26  

Clicks 4  

Pencil 2  

Sparkle 1  

0 s 3 s 6 s 9 s 12 s  

28 different recordings, each used twice at most.The second time it’s a touch higher or lower.  

The loudest moment sits on the frame.Not the start of the file, the hit itself.  

The hops get quieter.Five landings, five different sounds, the last one the softest.  

One quiet song under it, about 12 dB below the voice. It fades with the last picture.  


#### PROMPT 11: THE SOUND

```text

Make the sound for my reel. Voice: [voice.wav]. Sounds: the folder [sounds]. Music: [song.mp3].

Go through the scenes and list everything that flies, lands, pops up or gets drawn, with its second. Give each one a fitting sound: [a whoosh, a pop, a click, a pencil]. Put the loudest point of the sound on the exact frame. No recording more than twice.

Effects at least[5]dB below the voice, music about[12]dB below it. Finish at −14 LUFS and tell me the three loudest moments.


```

### Page 15

#### Or all of itat once  

Put your pictures, the voice, the fonts and the sounds in one folder, open Claude Code there and paste this.  


#### PROMPT 12: THE WHOLE REEL

```text

You’re my editor. Build a[13]-second paper cut-out reel with Python, OpenCV and ffmpeg: 1080 x 1920, 60 frames per second.

In this folder: [voice.wav, three people, nine stones and six stickers as PNG, one photo, two fonts, sounds, a song]

The idea: a narrator talks and every line becomes a small paper scene. In the first scene the word “[SKIPPING]” loses its[I], and a person drops into the gap.

First find the time of every word and write me a plan: ten scenes with the time, the words, what we see, and which thing stays on screen to carry us into the next scene. Wait for my OK.

Rules:
- Everything has a white rim and a soft shadow, on one[pale blue]
page. Three colors: [coral, navy, yellow].
- Words come in exactly when they’re spoken. Nothing ever covers a
word or a face.
- Fast in, soft landing, blur only while it’s fast.
- After the fullest scene comes an almost empty one.
- “[@my.name]” and Comment “[CLAUDE]” for the full guide stay on
every frame.

Build one scene at a time and show me stills. When all ten are done, watch the whole reel frame by frame and fix what you find before you show it to me.

The first try won’t be perfect.Ours wasn’t either, as you’ll see on page 17. Fix one scene at a time.


```

### Page 16

#### Same edit, new topic  

We made it twice. The order of the scenes and the rhythm are the same. Everything you look at is different.  


![Embedded image from page 16](assets/image-0067.jpeg)


![Embedded image from page 16](assets/image-0039.jpeg)


![Embedded image from page 16](assets/image-0051.jpeg)


![Embedded image from page 16](assets/image-0068.jpeg)


![Embedded image from page 16](assets/image-0064.jpeg)


![Embedded image from page 16](assets/image-0069.jpeg)


![Embedded image from page 16](assets/image-0034.jpeg)


![First reel Second reel](assets/image-0070.jpeg)


*First reel Second reel*


![Embedded image from page 16](assets/image-0071.jpeg)


![Embedded image from page 16](assets/image-0072.jpeg)

Colors cream, green, blue pale blue, coral, navy  

The word EDITING, without its T SKIPPING, without its I  

The pile letters of other alphabets flat stones  

The strips tracks of a timeline paper waves  

The photo a park at dusk a lake in the sun  

Round him emojis stickers and a slope  

The turn two blinking eyes two turning stones  

Fonts Bebas Neue, Montserrat Londrina Solid  

Voice a calm man a cheerful woman  

**BONUS PROMPT: THE NEXT TOPIC**  

My first reel is done. Make a second one with the same ten scenes in the same order, about[a new topic].  

Give me a table first: what knocks out the letter, what piles up, what the strips are, which photo, what turns in the quiet scene. New people, new fonts, a new voice, colors[yellow and dark green].  

Take all times from the new voice. Then put both reels side by side and tell me where they still look too much alike.

### Page 17

#### What we gotwrong  

1. **The picture said the opposite**


![first version](assets/image-0073.jpeg)


*first version*


![in the reel](assets/image-0074.jpeg)


*in the reel*


![first version](assets/image-0075.jpeg)


*first version*


![in the reel](assets/image-0076.jpeg)


*in the reel*

The voice says “front up”, but in our first version the front pointed down. One sign in the code was the wrong way round. Now Claude measures the angle in the finished frame: 20 degrees, front end up.  

2. **A ring ran through the words**

A water ring was painted after “one good” and cut through it. Rings, drops and dots are now always drawn first, words last. A small script checks every frame for anything that touches a word.  

##### How to tell Claude  

“At 1.4 s a white ring runs through the words ‘one good’. Draw all rings behind the words. Then check every frame for anything that covers a word, and list what you find.”

### Page 18


![Before youpost it](assets/image-0077.jpeg)


*Before youpost it*


![Embedded image from page 18](assets/image-0078.webp)

Turn the sound off.Do you still get what it’s about?  

Now close your eyes.Is every word clear, down to the last letter?  

Pause on the swap.Can you read the word with the person in it?  

Look at the feet.Does everyone stand on something?  

Compare words and pictures.Does the picture show what the voice says, or the opposite?  

Look at the edges.No grey fringe round hair and hands?  

Find your call.Same place on the first frame and on the last one?  

Check your rights.Fonts, sounds, music, faces.  


