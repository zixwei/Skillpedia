---
title: "One sentence, a scene for every phrase"
category: "visual-storytelling"
subcategory: "scene-based-stories"
original_pages: 19
promotional_pages_excluded: 2
embedded_images_extracted: 75
vector_figure_crops: 3
---

# One sentence, a scene for every phrase

> Visual storytelling / scene based stories

### Page 1

**Etheron Studio  ·  Claude guide**  

#### One sentence, a scene for every phrase  

##### with Claude  


![Embedded image from page 1](assets/image-0001.jpeg)


![Embedded image from page 1](assets/image-0002.jpeg)

One person, one sentence. Her face when she talks about herself, a picture the moment she names something.  

**11 prompts 2 reels, 1 method 4 mistakes**

### Page 2

#### One sentence, 11 scenes  

She says one sentence in 11 seconds, and the picture never sits still: three times we see her, eight times we see what she just said.  


![When I get](assets/image-0003.jpeg)


*When I get*


![scared … new](assets/image-0004.jpeg)


*scared … new*


![I take a breath](assets/image-0005.jpeg)


*I take a breath*


![fear in the face](assets/image-0006.jpeg)


*fear in the face*


![Embedded image from page 2](assets/image-0007.jpeg)


![I’m gonna burn](assets/image-0008.jpeg)


*I’m gonna burn*


![three pancakes](assets/image-0009.jpeg)


*three pancakes*


![paint one](assets/image-0010.jpeg)


*paint one*

**you know what?**  


![ugly sunset](assets/image-0011.jpeg)


*ugly sunset*


![out of tune](assets/image-0012.jpeg)


*out of tune*


![Embedded image from page 2](assets/image-0013.jpeg)

#### 11  

**scenes in 12.5 s**  

**good.**  

**Orange = her face, black = a picture**  

A phrase you could take a photo of gets that photo.

### Page 3


![Embedded image from page 3](assets/image-0014.jpeg)

#### What you need  


![Embedded image from page 3](assets/image-0015.webp)

1. **One sentence**

About 50 words, 11 seconds. Page 4 shows how to split it.  

2. **A host**

Ours comes from Google Flow: a still picture first, then an 8-second Veo clip that speaks the sentence. Your own face works too.  

3. **A picture per phrase**

Stills from Flow, and stock clips whose licence lets you use them.  

4. **Two fonts**

A heavy one for the key word, an italic serif for the small words. Ours: Cabinet Grotesk and DM Serif Display.  

5. **Sounds**

Whooshes, clicks and hits you have the rights to. The soft chords can be made by code.  

6. **Claude Code**

It writes the Python that cuts, draws and mixes every frame.

### Page 4

#### Split the sentence  

Read your sentence out loud and mark every phrase you could take a photo of. Those get a picture. The rest gets your face.  

**She says We see**  

When I get her face  

**scared to start something new**  

a red card with the words, a “new” sticker  

I take a breath her face, “breath” over her  

look that fear in the face a yellow face with googly eyes  

and say, you know what? her face, “what?” in yellow  

I’m gonna burn a burnt pancake flies into a pan  

**the first three pancakes in a row**  

three burnt pancakes land on a plate  

paint one an orange brush stroke  

really ugly sunset an ugly painted sunset  

**and sing completely out of tune**  

a man singing into a toothbrush  

**because that’s how you get good.**  

four windows turn from bad to good  


#### PROMPT 1: THE SPLIT

```text

Here is my sentence: “[your sentence]”. Split it into phrases of 2 to 6 words. For each phrase: does it name something you can see? Then it gets a picture, describe it in one line. If not, it gets my face with the key word on top. No two pictures in a row may look alike. Give me a table: phrase, what we see, key word.


```

### Page 5

#### A host from Google Flow  

Two steps: a still picture, then a clip that starts from it. The still decides the room, the clothes and the framing.  


![the still](assets/image-0016.jpeg)


*the still*


![the 8-second clip](assets/image-0017.jpeg)


*the 8-second clip*


![in the reel](assets/image-0018.jpeg)


*in the reel*

**1**  

**2**  

**3**  

Ask for a blank cube on the mic.AI letters come out garbled, so we drew the orange etheron cube ourselves, on top.  

Hands folded, eyes open.Say it in the prompt: hands still in her lap, eyes open from the first frame, no blink in the first two seconds.  

Give her the exact words.We used two clips, the first half and the second half, joined under the flying pancake.  


#### PROMPT 2: THE HOST

```text

Make a photo, 9:16: [a slim woman in her late twenties with a short dark bob, fitted white T-shirt]in a[cream armchair], a[teal wall]behind her. A podcast mic in front of her chest with a plain blank grey cube under it. Hands folded in her lap, eyes open, looking past the camera to the right. No text, no logos.

Then an 8-second Veo clip from that photo: she says exactly “[my sentence]”, fast and fluent. Hands still, eyes open from the first frame, static camera, no music.


```

### Page 6

#### Cut on the voice  

Every scene change sits on a word. Get the time of each word first, then build the picture on top of it.  


![Vector figure from page 6](assets/diagram-page-006-01.webp)

**scared**  

**fear**  

**burn**  

**paint**  

**sing**  

**breath**  

**what**  

**pancakes**  

**sunset**  

**good**  

**her face
a picture
12.5 s**  

**Our second reel: 50 words in 11.2 seconds, 11 scenes.**  

Word times come from the sound.Claude transcribes the voice and saves the start of every word.  

Cut only in a pause.Never inside a word, never faster or slower.  

Check the lips.In our first clip her lips moved 78 ms before the sound, so the picture moved by that much.  

She never freezes.Even between her phrases her face keeps moving, never still for more than 0.15 s.  


#### PROMPT 3: THE VOICE

```text

Here is[voice.wav]with my sentence: “[my sentence]”. Find the start and end of every word and save them as words.json. Then put a scene change on the first word of every phrase from my list and show me a timeline: time, phrase, scene. Check the lips against the voice. If they are early or late, tell me by how many milliseconds and move the picture.


```

### Page 7

#### Theframe around it  

Every frame has the same layout. Only the inside of the big card changes.  


![6](assets/image-0019.jpeg)


*6*

1. **Opus 5.5 the label over the big card**

**1**  

2. **The big card the edit: her, the words, the pictures**

**3**  

**4**  

3. **Before the same clip, small and black and white**

4. **The words inside the card, on the voice**

**2.5 Your name under the cards**  

6. **The call Comment “CLAUDE” for the full guide**

**5**  

7. **Background purple with soft shapes**

**7**  


#### PROMPT 4: THE FRAME

```text

Draw one frame, 1080 x 1920. Background: [purple, a little lighter at the top]. Right: a big card, about 630 x 1110 px, round corners, a thin[cream] edge, “[Opus 5.5]” above it. Left: a small card, about 330 x 575 px, with the same video in black and white and “[Before]” above it. Under both: “[@my.name]” and Comment “[CLAUDE]” for the full guide, with [CLAUDE]in[yellow].


```

### Page 8

#### Two fonts, one voice  

A heavy font for the word that matters, a small italic serif for the words around it. Each word comes in when she says it.  


![key word + small words](assets/image-0020.jpeg)


*key word + small words*


![a word over her](assets/image-0021.jpeg)


*a word over her*


![eyes first, then the word](assets/image-0022.jpeg)


*eyes first, then the word*


![one idea per line](assets/image-0023.jpeg)


*one idea per line*


![a cream sticker](assets/image-0024.jpeg)


*a cream sticker*


![a yellow ribbon](assets/image-0025.jpeg)


*a yellow ribbon*

The big word is the picture word: scared, breath, fear, burn, three, paint, ugly, good.  

Stickers for the funny ones.“new”, “sunset” and “out of tune” land with a little slap.  


#### PROMPT 5: THE WORDS

```text

Put the words on my reel. Word times: [words.json]. Fonts: [Cabinet
Grotesk Black]and[DM Serif Display Italic].
- Key words ([scared, fear, burn, ugly, good]) big and heavy, the small
words around them in the italic serif.
- Every word appears the moment it is spoken and settles within 0.4
seconds.
- Never on a face, never touching another word.
- [new, sunset, out of tune]land on a sticker with a small slap.


```

### Page 9

#### A picture per phrase  

We made our stills in Flow, all in one look: the same soft daylight, the same coral table, empty space for the words.  


![the pan](assets/image-0026.jpeg)


*the pan*


![an empty plate](assets/image-0027.jpeg)


*an empty plate*


![ugly sunset](assets/image-0028.jpeg)


*ugly sunset*


![lumpy vase](assets/image-0029.jpeg)


*lumpy vase*


![good pancakes](assets/image-0030.jpeg)


*good pancakes*


![good sunset](assets/image-0031.jpeg)


*good sunset*


![good vase](assets/image-0032.jpeg)


*good vase*


![a stock clip](assets/image-0033.jpeg)


*a stock clip*

The plate is empty on purpose.The three burnt pancakes are drawn on top, so each one lands with its own sound.  

Moving pictures from stock.The singer, the brush and the smoke are stock clips we may use. The green paint was turned orange.  

Bad and good in pairs, same angle and light, for the last scene.  


#### PROMPT 6: THE PICTURES

```text

Write me[8]picture prompts for Nano Banana, one for each phrase in my list. All in one look: [soft morning daylight, a coral table, a cream wall], 9:16, the object in the lower half, empty space above it for words. No text, no people. For the last scene make pairs: the same object[bad]and[good], same angle, same light.


```

### Page 10

#### Each scenebecomes the next one  

No hard cuts. Something in the old scene carries you into the new one, in about half a second.  


![Embedded image from page 10](assets/image-0034.jpeg)


![A blurred push to the red card](assets/image-0035.jpeg)


*A blurred push to the red card*


![Embedded image from page 10](assets/image-0036.jpeg)


![Embedded image from page 10](assets/image-0037.jpeg)


![The card shuts like eyelids](assets/image-0038.jpeg)


*The card shuts like eyelids*


![Embedded image from page 10](assets/image-0039.jpeg)


![Embedded image from page 10](assets/image-0040.jpeg)


![A pancake flies at the lens](assets/image-0041.jpeg)


*A pancake flies at the lens*


![Embedded image from page 10](assets/image-0042.jpeg)


![Embedded image from page 10](assets/image-0043.jpeg)


![A paint stroke wipes over](assets/image-0044.jpeg)


*A paint stroke wipes over*


![Embedded image from page 10](assets/image-0045.jpeg)


![The canvas falls away](assets/image-0046.jpeg)


*The canvas falls away*


![Embedded image from page 10](assets/image-0047.jpeg)


![Embedded image from page 10](assets/image-0048.jpeg)


![Embedded image from page 10](assets/image-0049.jpeg)


![The singer folds into a window](assets/image-0050.jpeg)


*The singer folds into a window*


![Embedded image from page 10](assets/image-0051.jpeg)


#### PROMPT 7: THE CHANGES

```text

Join my scenes without hard cuts. For every change use something from the scene: [a push with motion blur, a card that shuts like eyelids, an object that flies at the lens, a paint stroke, a picture that falls away, a clip that shrinks into a window]. Each change starts on a word and takes 0.3 to 0.5 seconds. Render at 60 frames per second with motion blur, and show me five stills of every change.


```

### Page 11

#### End on a grid  

The last line says why. Four windows show the bad tries, then turn good one by one, each with a soft note.  


![10.4 s](assets/image-0052.jpeg)


*10.4 s*


![11.0 s](assets/image-0053.jpeg)


*11.0 s*


![11.3 s](assets/image-0054.jpeg)


*11.3 s*


![11.7 s](assets/image-0055.jpeg)


*11.7 s*


![Our first reel ends the same way, with faces:](assets/image-0057.jpeg)


*Our first reel ends the same way, with faces:*


![Embedded image from page 11](assets/image-0056.jpeg)


![Embedded image from page 11](assets/image-0058.jpeg)


![Embedded image from page 11](assets/image-0059.jpeg)

The grid tells the story again: pancakes, a sunset, a vase and a line for the singing. The viewer knows the bad ones, so the good ones read at once.  

Hold the end.The last window turns at 11.75 s and stays until 12.5 s, while she smiles.  


#### PROMPT 8: THE LAST SCENE

```text

Make the last scene: a 2 x 2 grid inside the card, “[because that’s how you get]” across the middle and “[good.]” big, on the last word. The windows show the bad versions: [burnt pancakes, ugly sunset, lumpy vase, a pitch line off the note]. From[10.6]s, every[0.35]s one window turns over to the good version, with a soft note. The last one turns at least 0.7 s before the end.


```

### Page 12

#### A sound for every move  

Everything that moves gets a sound, and soft held chords sit under it all. No song with a beat.  

**voice**  


![Vector figure from page 12](assets/diagram-page-012-02.webp)

**Whooshes**  

**Clicks & paper**  

**Real sounds**  

**Low hits**  

**Notes & swells**  

**0 s 3 s 6 s 9 s 12 s**  

29 recordings from 17 files, none used more than twice.The pan sizzles, the brush scrubs, plates clack.  

18 sounds made by code: low hits under the key words, swells, and a note for every window that turns.  

Louder in the pauses, softer under the voice, so every word stays clear.  


#### PROMPT 9: THE SOUND

```text

Make the sound for my reel. Voice: [voice.wav]. Sounds: the folder [sounds]. List everything that moves, with its second, and give it a sound: a whoosh for a push, paper for a sticker, a sizzle for the pan, a low hit under the key words. No recording more than twice. Under it all: soft held chords in a major key, no beat, at about −17 dB. Final loudness −14 LUFS.


```

### Page 13

#### Now all of it  

Put everything in one folder, open Claude Code there and paste this. It’s the plan for the whole reel.  

**THE WHOLE REEL, ONE PROMPT**  

You’re my editor. Build a[12.5]-second reel with Python and ffmpeg: 1080 x 1920, 60 frames per second.  

In this folder: [host.mp4, voice.wav, words.json, the pictures, two fonts, sounds]  

The idea: one sentence, a scene for every phrase. My face when I talk
about myself, a picture when I name a thing. It all plays in the big “[Opus
5.5]” card; the small “[Before]” card shows the same clip in black and
white.  

First write me a plan: for every scene the time, the phrase, what we see and how it turns into the next one. Wait for my OK.  

Rules:
- Every word appears exactly when it’s spoken.
- No hard cuts: something in each scene carries you into the next.
- Cut the voice only in pauses, never change its speed.
- “[@my.name]” and Comment “[CLAUDE]” for the full guide stay on
every frame.
- Nothing may jump, flicker or cover a face.  

Render a small version first and check it frame by frame before you show it to me.  

Be honest with yourself: the first try won’t be perfect. Ours wasn’t either. Pages 15 and 16 show what we had to fix.

### Page 14

#### Same edit, new topic  

We made it twice. The method and the frame are the same, everything you look at is new.  


![Embedded image from page 14](assets/image-0060.jpeg)


![Embedded image from page 14](assets/image-0061.jpeg)


![Embedded image from page 14](assets/image-0062.jpeg)


![Embedded image from page 14](assets/image-0063.jpeg)


![Embedded image from page 14](assets/image-0064.jpeg)


![First reel Second reel](assets/image-0065.jpeg)


*First reel Second reel*


![Embedded image from page 14](assets/image-0066.jpeg)


![Embedded image from page 14](assets/image-0067.jpeg)

**Colours black, dark green, white purple, red, yellow**  

**Host warm lamp light a bright teal room**  

**Pictures a book, a TV, a camera pancakes, a sunset, a singer**  

**Fonts Coolvetica + italic serif Cabinet Grotesk + DM Serif**  

**Last scene a grid of faces four windows, bad to good**  

**Length
10.9 s, 30 fps
12.5 s, 60 fps**  

**BONUS PROMPT: THE NEXT TOPIC**  

My first reel is done. Make a second one with the same method: one sentence, a scene for every phrase, the same frame.  

New sentence: “[my new sentence]”, about the same length. Colours: [purple, red, yellow, cream]. A new room for the host, new pictures, new fonts, the same sounds placed differently.  

Calculate all times again from the new voice. Then put both reels side by side and tell me where they still look too much alike.

### Page 15

#### What we gotwrong  

1. **Every clip started with a blink**


![frame 0](assets/image-0068.jpeg)


*frame 0*


![frame 3](assets/image-0069.jpeg)


*frame 3*


![frame 6](assets/image-0070.jpeg)


*frame 6*


![frame 9](assets/image-0071.jpeg)


*frame 9*

Every Veo clip of our first reel opened with a blink, and new takes did the same. We covered those frames with open eyes from the next frames of the same clip. For the second reel we wrote it into the prompt: eyes open from the first frame.  


![2  Her hand started talking](assets/image-0072.jpeg)


*2  Her hand started talking*


![the Veo clip in the reel](assets/image-0073.jpeg)


*the Veo clip in the reel*

The prompt said hands still, but she lifted one and waved it. We took still hands from another moment of the same clip and put them in, frame by frame. Nothing else in the picture changed.

### Page 16

#### Two more mistakes  

3. **The transcript hid a repeat**

**I can bring that side, that side of me out**  

The speaker in our first reel says “that side” twice. The first transcript wrote it once, so our first voice was missing two words. Now Claude transcribes short pieces with the biggest Whisper model, and we check the text word by word against what we hear.  

4. **The voice was too slow**

One Veo clip spoke so slowly that, cut only in pauses, it came in 18 to 27 frames late. We kept only its picture. The lesson: give Veo more words for its 8 seconds, and it speaks faster. In the second reel we went the other way once, 32 words instead of 39, so she has time to smile when she ends on “good”.  

**0 s 8 s**  


![Vector figure from page 16](assets/diagram-page-016-03.webp)

**few words**  

**slow and drawn out**  

**more words**  

**faster, like a real talk**  

**How to tell Claude**  

“In the first 0.2 s her eyes are half shut. Find every frame of that blink and cover it with open eyes from the nearest frames of the same clip. Then show me frames 0 to 12.”  

The time, what’s wrong, what it should be.You don’t need more than that.

### Page 17


![Before youpost it](assets/image-0074.jpeg)


*Before youpost it*


![Embedded image from page 17](assets/image-0075.webp)

Read along.Does every word appear exactly when you hear it?  

Watch her eyes and hands.No blink at the start, no hand that suddenly talks.  

Watch the lips.Do they move with the sound, not before it?  

Stop on every change.Does something carry you into the next scene?  

Close your eyes and listen.Is every word clear above the effects?  

Look for your call.Is it there on every frame, in the same place?  

Check the rights.Fonts, pictures, clips, sounds.  


