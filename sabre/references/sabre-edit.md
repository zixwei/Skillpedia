# Sabre: cutting the edit

How to assemble the generated clips into the finished video in your own code environment, then check it. If
your environment cannot download the clips or run ffmpeg, cut it on the server with `render_edit` (end of this file).

## Contents

- Get the clips
- Normalise
- Cut to the reference's timing
- Transitions
- Effects
- Text
- Sound
- Render and check
- Rendering on the server

## Get the clips

Each finished clip has a `mediaUrl` from `fetch_status`. Download it:

```
curl -L -o clips/s01.mp4 "<mediaUrl>"
```

If downloads are blocked in your environment, go to Rendering on the server.

## Normalise

Bring every clip to one format before cutting, so the joins are clean:

```
ffmpeg -v error -i clips/s01.mp4 -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,format=yuv420p" \
  -c:v libx264 -crf 16 -an work/s01.mp4
```

Match the size and frame rate to the plan's output (1080x1920 for 9:16). Keep the generated audio aside only
if a shot needs its own sound.

## Cut to the reference's timing

The output's cut points are the reference's cut points, taken from the beat sheet, to the frame. Write the
edit list as a file first: one line per shot with its take, in point, and the exact start and end time it
fills on the output timeline. Several shots often draw on one take at different in points, which is what
makes the cuts in a setup land without a second generation. Each take was generated longer than the shots it
covers; choose each in point where the action matches that reference shot's first frame. Then trim each piece exactly:

```
ffmpeg -v error -ss 1.20 -i work/s01.mp4 -t 0.48 -c:v libx264 -crf 16 cut/01.mp4
```

Join the pieces in order:

```
printf "file 'cut/%s'\n" 01.mp4 02.mp4 03.mp4 > cut/list.txt
ffmpeg -v error -f concat -safe 0 -i cut/list.txt -c copy work/picture.mp4
```

When a clip's action is slower or faster than the reference shot, retime that piece with `setpts` (0.8 to
1.25 looks natural) rather than cutting the action short. Never let a piece run long to fill time: a shot
that lasts 1.5 s in the reference lasts 1.5 s in the remix. Two pieces may come from one take, but they must
be different spans of it: never place the same span twice unless the reference repeats footage there, and keep every cut outside the bad ranges you noted. Before going on,
compare the joined picture's cut times with the reference's: they should match within one frame.

## Transitions

Rebuild each transition the way the reference does it, at the same length in frames, from the detail frames
of that moment:

- **Hard cut:** nothing to add.
- **Whip pan:** a fast directional smear across the join, not a soft blur. Speed up the last and first 4 to 6
  frames and add motion blur in the pan's direction: `setpts=0.5*PTS` on those frames, then
  `tmix=frames=5` for the smear, and slide the frame in the pan direction with a short `crop` offset that
  ramps over the same frames. Or join with `xfade=transition=slideleft:duration=0.2` and add `tmix` on top.
- **Flash:** a white frame or two exactly on the join.
- **Zoom or spin transition:** a scale or `rotate` ramp on the out and in frames.

Check every transition at full frame rate with the detail-frame command from `references/sabre-analysis.md`
on the output, next to the reference's.

## Effects

Apply only the effects the plan takes from the reference, at its rates. Common ones with plain ffmpeg:

- **Flash**: a white frame or two on a hit: `-vf "fade=out:st=1.90:d=0.06:color=white,fade=in:st=1.96:d=0.06:color=white"`.
- **Zoom punch**: a quick scale up that settles: `-vf "scale=w='iw*(1+0.12*exp(-12*t))':h=-2:eval=frame,crop=1080:1920"`.
- **Shake**: a jittering crop: `-vf "scale=1188:2112,crop=1080:1920:x='54+30*sin(83*t)':y='96+30*sin(71*t)'"`.
- **Speed ramp**: `setpts` on a piece, for example `-vf "setpts=0.5*PTS"` for double speed.
- **Grade**: `eq=contrast=1.1:saturation=1.15`, `colorbalance`, or a `curves` preset to match the reference's palette.
- **Texture**: `noise=alls=8:allf=t` for grain, `gblur` for softness, `unsharp` for crunch.

Check each effect on a short preview before applying it to the whole edit. If a needed effect is beyond plain
ffmpeg, render it frame by frame with code in your environment, but never touch faces this way.

## Text

Text is part of the reference's style, so copy its treatment exactly: the same words-per-card rhythm, the same
pop-on timing word by word, the same placement, size contrast (small words beside one huge word), font
family, colour, and whether it sits in front of or behind the subject. Write a text list first, one line per
word or word group with its exact in and out time on the output timeline, read from the reference's detail
frames.

**Check `drawtext` first:** `ffmpeg -hide_banner -filters | grep drawtext`. Many ffmpeg builds (Homebrew's
included) ship without it. If it is there, render text as its own layer with a font file that matches the
reference's style (download a free one, such as from Google Fonts, if none is installed):

```
-vf "drawtext=fontfile=fonts/Anton.ttf:text='NO DAYS OFF':fontsize=120:fontcolor=white:borderw=6:bordercolor=black:x=(w-tw)/2:y=h*0.72:enable='between(t,2.40,3.10)'"
```

**If `drawtext` is missing,** render each word or word group as a transparent full-frame PNG with any image
library in your environment (Pillow runs without installing through `uvx --with pillow`), and lay them on with
`overlay=0:0:enable='between(t,IN,OUT)'`, one overlay per card. For pop-on animation, render two or three
sizes of the same card and switch between them over the first 3 frames. Run long overlay chains from a
bash script, not inline in zsh, where brackets in the filter graph are globbed.

**Text behind the subject.** When the reference puts a big word behind the person, cut the person out of
each frame and stack the layers: picture, then the word, then the cut-out person on top. Make the cut-out
with a background-removal model in your environment (for example `rembg` through `uvx`, run on extracted
frames for that shot only) and composite with `overlay` using the mattes as alpha. If you cannot make a
clean matte, place the word where it does not cross the face and say so; never lay it over the face.

Check every glyph renders, nothing touches the frame edge, and nothing covers the face. Keep the user's
wording exactly.

## Sound

- One continuous track under the whole edit: the user's own, a voiceover from `generate_speech`, or an
  instrumental from `generate_music` sized to the edit's length. Speech generated inside separate clips does
  not join into one natural line; use it only when each shot's line stands alone.
- The reference's audio only when the user has the right to use it.
- The reference's whooshes, hits and risers from `generate_sound_effect`: make each sound once and place it
  at every cut it lands on.
- Line the track up so its drop lands on the edit's biggest cut. Trim, fade and mix with `atrim`, `afade`,
  `adelay` and `amix`, then even the loudness with `loudnorm=I=-14:TP=-1`.

## Render and check

```
ffmpeg -v error -i work/picture_fx.mp4 -i work/mix.wav -map 0:v -map 1:a -c:v libx264 -crf 18 -preset slow \
  -c:a aac -b:a 192k -shortest -movflags +faststart out/final.mp4
```

Then check the whole result before delivering:

1. A contact sheet of the output at 4 frames per second: every shot, transition and text card in order.
2. The output and the reference side by side, as two contact sheets at the same times: every shot's framing,
   move, transition and text card should line up. Fix any that do not before delivering.
3. Cut times against the beat sheet: within one frame of the reference's.
4. Faces, hands and clothing in every shot; the product's shape and label if there is one.
5. Text: spelling, timing, edges, and never over the face.
6. Audio runs to the last frame, and the levels do not clip.

Fix assembly problems in the edit. Fix a generated problem only within the retry limits, or report it.

Keep `final.mp4` for download and make a small preview if it is over about 50 MB:
`ffmpeg -i out/final.mp4 -vf scale=720:-2 -crf 26 out/final-small.mp4`.

## Rendering on the server

When you cannot download the clips or run ffmpeg, call `render_edit` with each piece's `mediaUrl`, in and out
point, and every track and sound effect with its start time. It joins the pieces with hard cuts and saves the
video to the user's library. The clips' own sound drops to a bed under any track you pass; give a voiceover
`volume` 1 and music about 0.6 so the words stay clear. It adds no text or effects, so name the ones the plan
needed in the delivery note.
