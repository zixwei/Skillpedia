# Sabre: reading the reference

How to turn a reference video into a beat sheet in your own code environment. ffmpeg measures; you look.
Write every output to a working directory such as `ref/` and print only short summaries to the chat.

## Contents

- Reading it with inspect_video
- Probe
- Cuts
- Contact sheets
- Every frame of a moment
- Energy: flashes, motion and shake
- Audio: beats and the drop
- Text on screen
- The beat sheet

## Reading it with inspect_video

When your environment cannot download the reference, `inspect_video` returns in one call what this page's
ffmpeg commands measure and you cannot otherwise see: duration, size, frame rate, the cut times and the
audio peaks, followed by contact sheets of the frames as images you can look at directly.

It stops there on purpose. Flashes, the grade, the text treatment and the camera moves you read off the
sheets, exactly as you would off sheets you rendered yourself; the cut rate, the tempo and where the drop
lands you work out from the times it gave you.

- Pass `asset_id` from `list_assets` (the user's own uploads are service `user`), or `video_url` for an
  ImagineArt-hosted file. Nothing else can be read.
- One call measures at most 180 seconds and returns 4 sheets by default, 20 frames each. A longer reference
  needs a second call with `from_seconds` set past where the first stopped. The result says when the sheets
  stop short of the window.
- To read a transition frame by frame, call again over just that moment with a high `frames_per_second`, for
  example `from_seconds` 3.2, `to_seconds` 4.0, `frames_per_second` 12. This is the server-side version of
  "Every frame of a moment" below.
- Treat the cut list the same way you would your own: it is hard cuts only, so dissolves are missing and fast
  motion is over-counted. Correct it against the sheets before writing the beat sheet.

Everything after this section assumes you have the file locally. Skip to "The beat sheet" when you are
working from `inspect_video` output, and build the same table from what it returned.

## Probe

```
ffprobe -v error -show_entries format=duration:stream=codec_type,width,height,r_frame_rate,nb_frames \
  -of compact ref.mp4
```

Record duration, resolution, aspect ratio, frame rate and whether there is audio. Keep the original file
unchanged; make working copies for anything else.

## Cuts

```
ffmpeg -hide_banner -i ref.mp4 -an -vf "select='gt(scene,0.25)',showinfo" -f null - 2>&1 \
  | grep -o 'pts_time:[0-9.]*' | cut -d: -f2 > ref/cuts.txt
```

This finds most hard cuts. It misses soft dissolves and over-counts fast motion and flashes, so check every
detected cut against the frames, and add one-frame inserts and cuts hidden by a flash by eye. From the corrected
list work out the shot lengths and the cut rate per second, and where the rate changes (edits usually speed up
into the drop).

## Contact sheets

One sheet per 5 seconds at 4 frames per second, with each frame's time printed on it:

```
ffmpeg -v error -i ref.mp4 -vf "fps=4,scale=360:-1,drawtext=text='%{pts\:hms}':x=6:y=6:fontsize=18:fontcolor=white:box=1:boxcolor=black@0.6,tile=5x4" \
  ref/sheet_%02d.png
```

Look at every sheet in order. For each second note: what is on screen, the subject, the camera move, effects,
text, and how the shot starts and ends. If `drawtext` fails for lack of a font, add `fontfile=` with any
.ttf on the system. If the filter is missing altogether (`ffmpeg -filters | grep drawtext` prints nothing),
drop the `drawtext=...,` part: frames run left to right, top to bottom, every 0.25 s from the sheet's start.

## Every frame of a moment

When a transition, flash or effect happens too fast to read at 4 fps, pull every frame of that range:

```
ffmpeg -v error -ss 3.2 -t 0.8 -i ref.mp4 -vf "scale=480:-1,drawtext=text='%{pts\:hms}':x=6:y=6:fontsize=18:fontcolor=white:box=1:boxcolor=black@0.6,tile=4x4" \
  ref/detail_3.2.png
```

Use this for every effect, transition and text card you plan to borrow: record where it starts, peaks and
ends, its direction, and how long it lasts in frames. For text, note the frame each word appears on.

## Energy: flashes, motion and shake

Brightness per frame (flashes are sudden spikes; fades are slopes):

```
ffmpeg -v error -i ref.mp4 -vf "signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=ref/luma.txt" -f null -
```

Change between frames (camera moves and shakes show as sustained high values between cuts):

```
ffmpeg -v error -i ref.mp4 -vf "select='gte(scene,0)',metadata=print:key=lavfi.scene_score:file=ref/motion.txt" -f null -
```

From these, list each flash (time, length in frames), each burst of shake or fast motion, and each zoom
punch or speed ramp you can see on the sheets. Count them per second: these rates are what the remix must
match.

## Audio: beats and the drop

Extract the audio and a loudness curve in 50 ms steps:

```
ffmpeg -v error -i ref.mp4 -vn -ac 1 -ar 22050 ref/audio.wav
ffmpeg -v error -i ref/audio.wav -af "asetnsamples=1102,astats=metadata=1:reset=1,ametadata=print:key=lavfi.astats.Overall.RMS_level:file=ref/rms.txt" -f null -
```

Peaks that rise sharply above the running level are hits. The spacing that repeats between hits gives the
tempo (60 divided by the spacing in seconds is the BPM). The drop is where the level jumps and stays high.
If a beat tracker is available in your environment, use it and compare with this reading.

Then line up the audio with the picture: which cuts and flashes land on hits, and which fall between them.
That relationship is part of the style.

If the reference has speech or lyrics that matter, transcribe them with whatever speech tool you have and
check the words against what you hear on the sheets' timings.

## Text on screen

Read text from the sheets and detail frames: the exact words, when each word appears and leaves, placement,
size, weight, case, colour, outline or shadow, and how it animates (pop, slide, type-on, flash). Note the
nearest matching free font by shape: condensed or wide, serif or sans, weight.

## The beat sheet

Save the beat sheet as a table in `ref/` with one row per reference cut:

| # | Time | On screen | Camera | Effects | Text | Audio |
|---|---|---|---|---|---|---|
| 1 | 0.00 to 0.42 | Close-up, subject turns to camera | Push in | Flash out | none | Hit at 0.40 |

Below the table add:

- **Signature moves**: the three to five techniques that make this edit recognisable.
- **Rates**: cuts, flashes and shakes per second, overall and in the drop.
- **Grade and texture**: palette, contrast, grain, blur, glow.
- **Text style**: font family match, placement and animation.
- **Uncertain**: anything you could not read clearly. Do not guess and present it as fact.
