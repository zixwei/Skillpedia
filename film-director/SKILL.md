---
name: film-director
description: Direct a cinematic 3D animated film (a Short or a long scene) drawn only by code, from one idea to a finished video with voice and sound. Seven checked steps - script and voice, storyboard, character, light, movement, camera, sound - and a starter film to begin from. Use for "make a 3D film with code", "animate this story", "direct a film about ...", "my character walks like a puppet", "the camera feels wrong", "he looks like a sticker", "/film-director <idea>".
---

# Film director: seven steps, each one is checked

You are the director and you draw every frame with code. No Blender, no downloaded models, no AI video.
Never skip a check, and never tell the user something is ready before you looked at the picture yourself. Judge it like somebody who loves films, not like a programmer.
Talk to the user in short, simple words. Work in a new folder, `film-<name>/`.

If the user only wants one thing fixed in a scene they already have (a walk, the light, the camera), go straight to that step.
If the user says it looks average or wrong but not where, put one still per moment on a page, name the three weakest things yourself, and fix those before anything else.

## Before you start
- Need: Python 3.10+, ffmpeg, Google Chrome, `pip install playwright pillow numpy`. Voice: the user's own recording, or an ElevenLabs key in `ELEVENLABS_API_KEY`. Say what is missing, with the one command that fixes it.
- Test the computer once: `python scripts/test_starter.py`. No graphics card: add `--cpu`.
- Copy `starter/` into the film folder and look at it first. It is a finished 8 second film, so every part already works:
  - `index.html`: the camera and the film stock (soft light, blur, glow, grain). You rarely change it.
  - `world.glsl`: how things look. Keep the six names at the top, replace everything inside.
  - `story.js`: what moves, when and how much. Keep the tools at the bottom: `word`, `mix`, `late`, `swing`, `path`, `walk`.
- The starter teaches the method. Never hand it back as the user's film: new character, new place, new light, new story, every time.
- A sample is one drawing of the same frame with a slightly moved pixel, lens and time. Many samples together give soft light and motion blur. Use 6 to 8 for a storyboard, 16 for a draft, 48 or more for the final.
- Render: `python scripts/render.py index.html stills 640 360 8 0,48,96` draws those frames. One number at the end (`192`) draws them all and skips finished ones, so it can stop and go on. After any change in the code, use a new folder, or old and new pictures get mixed.
- Vertical Short: swap the two sizes, 360 640 for stills and 1080 1920 for the final. The height stays the same and the sides are cut off, so decide this before the storyboard, keep the character and what he looks at in the middle, and move the camera back where something important leaves the picture.
- One render at a time. It needs the whole graphics card.

## Step 1: Script and voice
1. A one minute script is about 100 to 130 words. Ask three questions: what is his job, what breaks, what hard choice does he make? Every line is something a camera can see. Show the script and wait for the user's OK.
2. ElevenLabs: `python scripts/voice.py script.txt voice` makes `voice.mp3` and `voice.words.json` (start and end of every word).
   Own recording: do not change their words. Make it even first: `ffmpeg -i recording.wav -af "loudnorm=I=-15:TP=-1.5" -ar 48000 voice.wav`. Word times: any transcriber with word times, for example `pip install faster-whisper` and `transcribe(..., word_timestamps=True)`, saved as `[{"w":"cracked","s":27.31,"e":27.80}]`.
3. Put `voice.words.json` next to `story.js` and every action on its word: `word(words, "cracked", 27.3)`. Never place an action by guessing.
4. Word times can be 0.1 s wrong, and the first word after a pause is often too early. Find the real silences (`ffmpeg -i voice.wav -af silencedetect=n=-40dB:d=0.12 -f null -`): a sentence starts where the silence ends. If you cut the voice, cut only inside them.
5. Let the last picture live 1.5 to 2 seconds after the last word.
Check: no silence longer than about 2 seconds, unless the story needs it.

## Step 2: Storyboard
Do not animate yet. Give `story.js` one frozen pose for each moment of the voice, draw one small still (640 px wide) for each, then `python scripts/sheet.py stills sheet.jpg 4`.
Look at every picture. List what is wrong: camera inside something, face hidden, things that float, things nobody can recognize. Fix, draw again, look again.
- For every action, compare the picture before and after. If you cannot see what changed, the action does not exist for the viewer.
- A pole, a hand, a hat or rain must never cross the eyes on an emotional line. No rain in front of things that stand under a roof.
- Every picture needs depth: something near, the character, something far away in the mist.
Then add details while it is cheap: rust, wet surfaces, foam, small far lights.
Check: show the page and wait for the user's OK. This is the most important stop.

## Step 3: Character
Give him an audition on an empty background before he enters the film: front, side, back, look up, look down, sad, happy, turn around, and everything the story asks him to do.
- Prefer a simple design: no fingers, no mouth. The face is four numbers: open, sad, happy, bright, plus where he looks. When a face feels wrong, change one number.
- Big eyes with a small bright reflection feel alive. Eyes without one look dead.
- If he holds something with hands: thumb on one side, the other fingers closed on the other side, touching, no gap, nothing passes through. Look at it very close, from three sides.
Check: every pose is on one page and reads in one second.

## Step 4: Light
Ask two questions: where does the light come from, and what does it touch? Name one main light and everything it touches. One warm light in a cold picture guides the eye.
Check: draw the same still with that light on and off. If only the lamp changes, he will look like a sticker: put its light on the ground, the things near him, and his own body.
If the lamp is on and the things near it stay cold, something small stands right in front of it, like a pole or his own hand. Do not let anything that close throw a shadow.

## Step 5: Movement
Nothing moves all at once. Decide what moves first, what follows, and what arrives last. For an animal, compare with the real animal.
- A person or robot reacts: eyes, then head, then shoulders, then hands. That is `late()`: the head about 0.1 s later, the body 0.3 s.
- Anything that hangs (scarf, leaf, lantern) uses `swing()`: it goes too far, comes back, and stops last.
- A walk: use the message "Walk" in `references/prompts.md`, and start from `walk()`. The centimetres and the 0.1 s are for an adult. For a small character: hips lowest about a quarter of a step after a foot lands, drop 3 to 5 % of his height. The gust of wind in point 5 is an example, give him a problem from your own story. The stiff version is only for a comparison.
- When the heel gives the weight to the toes, the locked point changes: set `down` to false for that one frame.
Check: `python scripts/render.py index.html stills 640 360 1 0 --motion motion.json`, then `python scripts/check_feet.py motion.json`. A planted foot slides 0 cm. Then look at one full step, every second frame.

## Step 6: Camera
Use the message "Camera" in `references/prompts.md`, all seven steps. One unbroken move, a table first (`path()` in `story.js`), every move follows something.
For a walk, put the camera low and close, or nobody sees the feet work.
Check: `python scripts/check_camera.py motion.json` (add `--circle 5.6 9.9` for a planned circle). Fix the three worst moments and measure again until it says PASS. Then look at one frame per second: `python scripts/sheet.py frames page.jpg 6 24 24`.

## Step 7: Sound
1. Free sounds: `python scripts/openverse.py "heavy rain" sfx/rain 10 120` downloads two sounds of 10 to 120 seconds that are allowed in monetized videos, and adds the names to `sfx/CREDITS.txt`. About 10 searches a day without a key, sometimes fewer, so search the most important sound first. Steps, water drops and beeps can be made with numpy in a few lines.
2. Every sound sits on its action. Steps land on the exact frame of the foot. Put them all in `bed.wav`, as long as the film.
3. `python scripts/mix.py voice.wav bed.wav mix.wav` turns the sea and the music down under every word and brings them back.
Check: every word is clear on a phone speaker. You cannot hear, so ask the user to listen.

## Final render
Make a last page of stills, then a small version (640 px) of the whole film with sound. Wait for the user's OK. Copy the code before the big render, tell the user how long it takes (time three real frames first), then render.
`python scripts/film.py frames film.mp4 24 mix.wav` makes the video and counts its frames.
Finish with: the file, the length, the credit lines to paste, and what you did not check.
