---
title: "Rebuild a viral reel from the source"
category: "video-editing"
subcategory: "rebuild-and-restyle"
original_pages: 12
promotional_pages_excluded: 2
embedded_images_extracted: 13
vector_figure_crops: 0
---

# Rebuild a viral reel from the source

> Video editing & reels / rebuild and restyle

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### Rebuild a viral reel.Own every frame of it.  

The exact workflow behind the before/after you just watched — and the prompts to run it with Claude.  


![Raw footage](assets/image-0001.webp)


*Raw footage*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### Same cuts, same rhythm.Every graphic ours.  


![BEFORE — THE INTERVIEW AFTER — THE EDIT](assets/image-0003.webp)


*BEFORE — THE INTERVIEW AFTER — THE EDIT*


![Embedded image from page 2](assets/image-0004.webp)

01. **Her shots re-cut from the 4K original — sharper than the reel.**

02. **Every caption, card and logo redrawn in our type and colours.**

03. **Their text, numbers and logos cleaned off the B-roll.**

04. **Our own sound effects. No music in the file.**

### Page 3

**STEP 01 / 07**  

#### Start from the source,  

#### not the reel.  

A reposted reel is the worst copy you’ll find: 720p, compressed twice, text burned in. Transcribe it, search one unusual sentence, and you’ll usually findthe full interview it was cut from— this one was on YouTube in 4K. Only use footage you’re allowed to use.  

TERMINAL — FIND THE ORIGINAL  

pip install faster-whisper yt-dlp yt-dlp --flat-playlist --print "%(id)s %(title)s" "ytsearch10:<name> <quote>"  


#### PROMPT — COPY INTO CLAUDE

```text

Here's the transcript of a reel. Pick the 3 most unusual sentences and write search queries that would find the full original video it was cut from (interview, podcast, talk). Add the speaker's name if you can tell who it is.


```

### Page 4

**STEP 02 / 07**  

#### Map the edit, cut by cut.  

Before you rebuild anything, write down what the reel does: every cut, what’s on screen, and which second of the interview each line comes from. Matching the reel’s audio against the interview finds thehidden jump cutstoo — this 40 s reel has 11 of them.  

THIS REEL, SHOT BY SHOT  

0 s 40 s  

her (9 shots) B-roll (15) scenes (3)  

THE MAP, FIRST ROWS  

0.0–2.0 S
B-roll: article screenshots, a new one every 5
frames  

2.0–3.5 S
her, close-up — interview 1:56 — caption “unicorns”  

4.0–8.4 S
3 B-roll clips — names, numbers 1-2-3, brands  

11.5–14.4 S
her, wide — interview 2:17 — lower third  


#### PROMPT — COPY INTO CLAUDE

```text

Below: the transcript of a reel with timestamps, and the transcript of the full interview it was cut from. Match every line of the reel to its timestamp in the interview, flag the jump cuts, and return a table: reel in/out, interview in/out, what's on screen (her / B-roll / graphic), text.


```

### Page 5

**STEP 03 / 07**  

#### Re-cut her shots from the4K  

#### file.  

For every shot, find the same frame in the original and copy theframing: the crop, the punch-ins, the pans. Same moves, four times the pixels, and nothing burned in. Sync the picture to the voice by eye on a few words — this source runs 2 frames late.  


![THE REEL — 720P THE SOURCE — 4K](assets/image-0005.webp)


*THE REEL — 720P THE SOURCE — 4K*


![Embedded image from page 5](assets/image-0006.webp)

TERMINAL — ONE SHOT, SAME FRAMING  

ffmpeg -ss 114.27 -i interview_4k.webm -t 1.5 \ -vf "crop=1200:2133:1610:12,scale=1080:1920" shot_01.mp4

### Page 6

**STEP 04 / 07**  

#### Make every graphic  

#### yours.  

Keep the layout and the timing — that’s what makes the edit work. Change everything that’s recognisably theirs: fonts, colours, icons, logos and sound.  

**OUR VERSION OF THIS REEL**  

TYPE Hanken Grotesk, Cormorant Garamond Italic, Unbounded  

COLOUR ink navy, cobalt, cream — theirs was maroon + white  

BRANDS SKIMS, PRIME, PayPal set as type — never the logo file  

MOTION same entry frames, our own easing  


![Embedded image from page 6](assets/image-0007.webp)


![Embedded image from page 6](assets/image-0008.webp)


![Embedded image from page 6](assets/image-0009.webp)


![Embedded image from page 6](assets/image-0010.webp)

### Page 7

**STEP 05 / 07**  

#### Clean their text off theB-roll.  

Average all frames of a clip: the moving picture blurs out, their text stays sharp — that’s your mask. Inpaint it from the frames around it. Where text sat on a face, don’t fake it: cover it with your own card.  


![1 Average the clip](assets/image-0011.webp)


*1 Average the clip*


![2 Mask what stays sharp](assets/image-0012.webp)


*2 Mask what stays sharp*


![3 Inpaint from nearby frames](assets/image-0013.webp)


*3 Inpaint from nearby frames*

TERMINAL — VIDEO INPAINTING  

git clone https://github.com/sczhou/ProPainter python inference_propainter.py --video clip/ --mask masks/

### Page 8

**STEP 06 / 07**  

#### Your own sound.  

01. **Voice from the source**

The interview’s own audio is clean — nothing of the reel’s mix comes along.  

02. **Every effect is yours**

Clicks, pops, whooshes and hits from your own library — or synthesised.  

03. **Level against the voice**

Clicks about 20 dB under the voice, hits about level with it.  

04. **No music in the file**

Add a licensed track in the app when you post.  

05. **Export right**

1080×1920, 30 fps, about −14 LUFS.

### Page 9

**STEP 07 / 07**  

#### The QA pass before  

#### you post.  

No trace of their text, numbers or logos — check every frame of each fade.  

Lips in sync on every shot.  

No font, colour, logo or sound from the original.  

No music in the file.  

Every caption lands on the spoken word.  

Every graphic readable in one second.  

Then watch it once on your phone, sound on — the way your audience will.

### Page 10

**RUN IT ALL WITH CLAUDE**  

#### One prompt. The whole rebuild plan.  

Give Claude both transcripts and it plans the rebuild. With Claude Codeit can also run it on your computer — transcripts (Whisper), finding the source (yt-dlp), matching sound and picture (Python), cleaning (ProPainter), graphics and render (ffmpeg). That’s how the reel in this guide was made.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my short-form video editor. Below: the transcript of a
reel I want to remake, and the transcript of the original
interview it was cut from.
1. Match every line of the reel to its time in the interview.
2. List the shots: in, out, her / B-roll / graphic, what's on
screen.
3. Redesign each graphic in my style: [fonts, colours].
4. An SFX cue for every cut and graphic. No music.
Return an edit list: in, out, source time, shot, text,
graphic, SFX.

[paste both transcripts]


```
