# Tools: which one to use for each job

Every style in this repo picks its tools from this page. Each style's own `tools.md` lists what that style uses; this page says why, and what to reach for when a video needs something the style doesn't cover.

It is based on every video we have made: the Glass 3D example, the explainer and promo styles in `styles/`, several five-minute SaaS explainers built in code, a dark interface channel series with 3D shots, and the tests that were thrown away. Where a tool failed for us, it says so.

## The one rule

**Pick the tool that gives the highest-quality result for the shot.** Cost and speed only decide between two tools that give the same quality. A cheaper tool that makes the video look worse is the wrong pick.

That means:

- Choose per job, and often per shot. One video can use OpenArt for its illustrated hero shots, Blender for a product model and code for every on-screen word.
- If the best tool for a shot is not connected, say so before the storyboard: name the tool, what the shot loses without it, and the fallback. Never swap in a weaker tool silently.
- Say what the paid tools will cost before spending anything (stage 4 of [`playbook.md`](playbook.md)). Quality picks the tool; the person still approves the spend.

## Complex 3D and lifelike scenes

**Use Blender and Python, run by Claude Opus 5.6.** Landscapes, sunrise light, planets, cities, water, long flights and worlds that change look can all be built this way, for free, with no image or video model. The [Endless Take](styles/endless-take/) example was made like this: a valley at sunrise, its wireframe twin, paper and toy brick worlds, a planet and a dive through cloud.

It has to be Opus 5.6. Earlier builds of our 3D styles on other models looked cheap beside it. If you are on another model, switch before you build the scenes.

## Quick pick

Find the job, then the line that matches the shot. The details for each tool are further down.

| Job | If the shot is... | Use | Not |
| --- | --- | --- | --- |
| 3D | A complex 3D world or a lifelike scene: landscapes, weather, cities, planets, a long flight, one place in several looks | **Blender and Python, run by Claude Opus 5.6** | OpenArt. It costs credits, and the place changes from clip to clip |
| 3D | Painted or illustrated 3D: storybook scenes, characters, anything that looks drawn by an artist rather than modelled | **OpenArt** (image model, then an image-to-video model for motion) | Blender. It struggles to match a hand-painted finish |
| 3D | Model-based 3D: one object that must look identical in every shot, an exact camera path, a product or device model, a long continuous move, an object that must turn to show a particular side | **Blender** (renders take longer; plan for it) | OpenArt. Generated clips drift: the object changes shape and the camera does what it wants |
| 3D | A screen, card or UI panel tilting in space | **Code** (CSS 3D transforms or Python) | Blender or OpenArt. Code keeps the text sharp and exact |
| Still pictures | Illustrations, cut-out photo subjects, collage pieces, textures, backgrounds, hero objects | **OpenArt** image models | Stock photos (look generic), code-drawn pictures (look flat) |
| Still pictures | Icons, logos, simple flat shapes | **Code** (SVG), or OpenArt's Recraft model for a vector icon set | A photo-style image model |
| Moving pictures | A generated still that should move: a camera push, an object turning, light moving | **OpenArt** image-to-video, from the approved still | Text-to-video (you lose the approved look) |
| Moving pictures | A still that only needs a gentle move, or a shot where the generated clip came out wrong | **Code**: parallax layers, a push in, light sweeps | A slow zoom alone. It does not count as animation |
| Words on screen | Every headline, label, number, chart and caption | **Code**: HTML/CSS in headless Chrome, or Python with Pillow | Any image or video model. They misspell and wobble |
| Motion graphics | Kinetic type, UI built from scratch, charts that count up, cards, transitions | **Code**: HTML/CSS/JS rendered frame by frame in headless Chrome (our default), or Python with Pillow and NumPy | After Effects-style templates. Code is exact and repeatable |
| Real product or website | Any shot that shows a real site or app | **Real screen recordings** of the page, or the person's own screenshots | A drawn or generated copy of the screen |
| Voice | Any narration | **ElevenLabs**, the style's named voice, with word timings | Any other text-to-speech unless the person asks |
| Presenter face | A person talking to camera | **HeyGen** Avatar 6 at 1080p, the person's own digital twin, for the face share they pick (about 20% recommended) | Generated people from a video model |
| Sound effects | Clicks, whooshes, hits, risers | The style's **`sounds/`** set (public domain). **ElevenLabs** for custom ones on request | Sounds synthesised in code (they sound cheap) |
| Music | The bed under the voice | The style's **`sounds/music.ogg`**. **ElevenLabs** music on request | Music from a generator whose terms you haven't checked |
| Cut-outs | Taking a subject off its background | **rembg**, or OpenArt's Seedream 5.5 (makes transparent PNGs directly) | Hand masking |
| Word timings | Lining up words and cuts with the voice | **ElevenLabs** timings, checked against the audio. **Whisper** when the voice came from somewhere else | Guessing from the script |
| Assembly | Joining shots, mixing, encoding | **ffmpeg** | Anything else |

## The tools

### Claude (Claude Code)

**Job:** the agent. Reads the style, writes the script and shot list, writes and runs all the code, checks its own frames.
**Cost:** a Claude plan. Claude Pro ($20 a month, checked 23 Dec 2026) is the cheapest plan that includes Claude Code. Use the strongest model you have for the build; it writes the motion code.
**Pros:** does every step end to end; can look at its own frames and fix them.
**Cons:** cannot hear audio. It picks sounds from descriptions and loudness, so a person should listen before publishing.
**Required:** always.

### OpenArt: image models

**Job:** every picture that should look painted, rendered or photographed: hero objects, illustrated scenes, stylised 3D objects, cut-out subjects for collage styles, backgrounds.

**Cost:** about 10 to 45 credits a still, depending on the model (December 2026 prices). A 30 second video with one still per shot is usually 12 to 15 stills.

**Pros:**
- The best finish for painted and illustration-heavy looks. For lifelike scenes and complex 3D, use Blender and Python with Claude Opus 5.6 instead.
- Takes reference images, so every still can match the style's `reference/stills/`.
- Many models in one place, so you can pick the best one per job.

**Cons:**
- No two stills are identical. A recurring object drifts between shots unless you pass the earlier still as a reference every time.
- Cannot be trusted with words, logos or exact UI.
- Costs credits for every try, including the bad ones.

**Choose it when** the picture is the star of the shot and should look rich: Glass 3D, Grid Noir, Mono Collage, Red Dot Poster.

**Don't choose it when** the shot is mostly words or UI (use code), when one exact object must stay identical through many moves (use Blender), or when the shot shows a real product (use the real screens).

**Which model** (check `openart_model_list` for current names and prices; the list changes):

| Need | Model |
| --- | --- |
| Highest image quality and the most precise edits; realistic and stylised 3D, hero shots | GPT Image 2.5 Sunburst (good value) or GPT Image 2.6 Sunburst |
| Matching a reference look across many stills, cut-out subjects, realistic detail | Nano Banana 2 or Nano Banana 3 (up to 14 reference images) |
| Very high resolution (4K to 8K) | Kling Image 4.0 |
| A subject on a transparent background, ready to composite | Seedream 5.5 |
| Anime or flat 2D illustration | Seedream 5 Pro |
| Vector icons and logos as SVG | Recraft V4.1 |

Tips that worked:
- Give two or three of the style's reference stills on every call. It is the single biggest help to staying on-style.
- Describe the shot as an object or scene, never the words on it. Add the words in code.
- Keep the stills that drifted off-style in `reference/avoid/` so the next run knows what to avoid.
- Downloads from `cdn.openart.ai` can be blocked on some networks. If you can't fetch the files, say so; don't work around it.

### OpenArt: video models (image-to-video)

**Job:** turning an approved still into a short moving clip: the camera pushes in, the object turns, light moves across it.

**Cost:** expensive. PixVerse V6 was about 84 credits per 6 second clip at 720p when the Glass 3D example was made (ten clips, about 80 seconds of video, about 1,040 credits with the stills). Premium models run 120 to 1,300 credits a clip.

**Pros:**
- Real motion inside the picture (glass refracting, light moving, depth) that code cannot fake.
- Starting from the approved still keeps the look you signed off.

**Cons:**
- Each clip is a lottery: shapes melt, extra objects appear, camera moves you didn't ask for. Budget for retries.
- Realistic documentary scenes (hands at a laptop, a desk at night) came out looking fake and were thrown away. Stylised 3D objects worked far better than realistic people and rooms.
- Models with "native audio" add their own sound. Mute it; the style's sounds go on top.

**Choose it when** the style's look is a generated still and the shot needs motion inside the picture: Glass 3D.

**Don't choose it when** a code move (parallax, push in, light sweep) gives the same feeling, when the shot needs an exact or repeatable camera path (use Blender), or for realistic people.

**Which model:**

| Need | Model |
| --- | --- |
| Stylised 3D objects with calm, natural camera moves, good value (our proven pick) | PixVerse V6 |
| The same object or character across several clips, precise camera moves | Kling 4.0 |
| Highest fidelity, up to 4K | Veo 3.1 |
| Realistic people or animals (only if a style needs them) | Seedance 2.0 |
| A long single shot (up to 30 s) that stays consistent | Wan 3.0 |
| Quick, cheap tests of an idea before the real render | MiniMax H3 Swift |

### Blender

**Job:** complex 3D, lifelike scenes and model-based 3D. Claude Opus 5.6 builds the objects, materials, lights and camera in code, then renders frames. Python adds what Blender is slow at: haze, clouds, planets, labels and colour.

**Cost:** free. The cost is time: about 15 seconds a frame at 720p with 12 samples and denoising on a 4-core machine, about 40 seconds a frame for glass at 96 samples. A 10 second shot at 30 fps is 300 frames, so 1 to 3 hours on a laptop CPU; a GPU is many times faster.

**Pros:**
- Total control: the object is identical in every shot, the camera goes exactly where you say, and a fix is a re-render, not a new lottery.
- A product or device can be modelled once and reused across a whole video or series.
- Can render with transparent backgrounds for compositing.

**Cons:**
- Slow to render. Heavy renders also make a laptop unusable, so render on a cloud machine or a GPU if you can.
- Hard to match OpenArt's painted finish.
- The result depends on the model that writes the scene. Use Claude Opus 5.6.
- Long background renders can be cut off. Render in chunks of 30 to 40 frames and skip frames that already exist.

**Choose it when** the scene is complex or should look lifelike, or the 3D is built from models: a landscape, a city, a planet, a product or device shown from several angles, an object that recurs and must not change, an exact camera path, a long continuous move, a shot you will need to re-render after a script change.

**Don't choose it when** the shot should look hand-painted or illustrated (use OpenArt), or when a flat or 2.5D code shot would read just as well.

**Set up:** install Blender, or without the app `pip install bpy` (the newest version that installs) and run scripts with `python script.py -- <args>`. Render with Cycles (GPU or Metal where you have it), then join the frames with ffmpeg. Gotcha seen with bpy 5.3: applying scale also applies location unless you pass `location=False`.

### Code: HTML, CSS and JavaScript in headless Chrome

**Job:** motion graphics. Kinetic type, UI built from scratch, cards, charts, icons, transitions, and the on-screen words for every style. The page is driven to an exact time for each frame and captured with Puppeteer or Playwright, then the frames are joined with ffmpeg.

**Cost:** free.

**Pros:**
- Words, numbers and UI are pixel-exact and on-brand: real fonts, real colours, real logos.
- Every move is repeatable and timed to the voice's word timings.
- Fixing a typo is a re-render, not a regeneration.
- CSS 3D transforms give tilting screens and cards with sharp text.

**Cons:**
- Graphics alone can feel flat or "AI generated" over a long video. On long videos, keep coded graphics to about half the shots and mix in real recordings or generated pictures.
- Slow camera drift under text makes the letters shimmer as they snap to pixels. Keep the camera still while words are on screen, or render at 2x and scale down.
- Plain fade-ups look cheap. Words should arrive with a designed move (word by word, a slight tilt and blur that settles).

**Choose it when** the shot is about words, numbers, UI or diagrams, and for every on-screen word in every style.

**Remotion** is the same idea in React, with a timeline and a preview player. Use it if the person's team already works in React or wants to edit the video as a project later. It gives the same quality; our kits use plain HTML or Python so nothing extra has to be installed.

### Code: Python with Pillow and NumPy

**Job:** drawing frames directly: compositing stills, cut-outs, grids, grain, colour splits, overlays and transitions. Most kits in this repo (`kit/*.py`) work this way.

**Cost:** free.

**Pros:** no browser needed; full control of every pixel; fast for 2D compositing and texture effects (grain, RGB split, paper).
**Cons:** typography is harder to get right than in CSS (kerning, font features); complex layouts take more code.

**Choose it when** the style is built from pictures composited in layers (collage, poster, cut-out styles), or needs pixel effects. Choose HTML when the style is mostly type and UI.

### Real screen recordings

**Job:** showing a real website, app, search result or tool on screen.

**Cost:** free.

**Pros:** nothing builds trust like the real thing. A real recording is the strongest proof a video can show, and it breaks up drawn graphics so the video doesn't feel generated.
**Cons:** needs a clean browser (no personal accounts, bookmarks or faces visible), a fixed window size, and a page that loads the same each time.

**Choose it when** the script points at something real. Record the screen as video, not screenshots; still screenshots look weak in motion. In promo and demo styles, use the person's own screenshots or recordings and never draw a fake one.

### ElevenLabs

**Job:** the voice-over (with word timings), and on request custom sound effects and music.

**Cost:** a paid plan; credits per character of voice and per second of sound or music.

**Voice:** every style uses the public library voice "Bill - Warm, Trusted, Authoritative" (voice ID `qPESHlSSuE2QWQXMt6DT`), the newest model, default settings, normal speed. Never a private or cloned voice in a shared prompt.

**Pros:** natural voices; word timings come back with the audio; sound effects and music from a text prompt.

**Cons and gotchas:**
- Long pieces read fast (around 190 words a minute). Split the script into short pieces at natural pauses and aim for 145 to 170 words a minute. Never slow the audio down to fix pace.
- Word timings can be up to half a second off at a pause. Measure the real start and end of speech on the audio before cutting to it.
- Sound effects and music made with ElevenLabs may be used inside your video but may not be shared as separate audio files. They never go in this repo; that is why every style ships its own public-domain `sounds/`.

**Without it:** the person records the voice, or uses any text-to-speech they have; Whisper gives the word timings.

### HeyGen

**Job:** a presenter talking to camera, from the person's own digital twin and the video's voice track.

**Model:** Avatar 6 (Pro) at 1080p. This is what our videos use; older avatar models looked clearly worse.

**Cost:** high. HeyGen charges per minute of face rendered, and Avatar 6 at 1080p is the most expensive part of any video. Check the current price (HeyGen's `get_video_model_costs`) and tell the person before rendering. The cost scales with the face share, which is why presenter styles ask for it: about 20% of the video (short spots at the start, middle and end) is the recommended, cheaper choice; 10%, 30% or the whole video are the others.

**Pros:** builds trust when the face is the person's own; lip-syncs to the ElevenLabs voice track.

**Cons and gotchas:**
- Use the newest avatar model only. Older ones looked clearly worse in our tests.
- The avatar blinks just as each line starts. Pick each cut-in from the frames so the eyes are open.
- Measure the lip-sync offset by matching the clip's audio to the voice track. Calculated offsets were half a second out.
- Leave the face the moment speech ends (within about 0.05 s). A face holding a blank stare after speaking is what gives it away as AI.
- Excited lines make the avatar grin. Calm the line in the script rather than switching to an older model.
- Put the first face spot in the first 15 seconds.

**Choose it when** the video is the person's own channel or brand and they have a twin. Never generate a fake presenter. Render only the lines for the face share the person picked, in one render, and cut the spots from it.

### ffmpeg

**Job:** joins frames into video, mixes voice, music and effects, sets loudness, encodes the final MP4, pulls frames and audio for checks.
**Cost:** free. **Required:** always.
**Levels that worked:** voice at about -16 LUFS for the final mix; music about 25 LU under the voice (17 LU was "way too loud"); effects 16 to 24 dB down, a few a minute, never a stock "ding".

### Whisper

**Job:** word timings and speaking pace from any audio: the person's own recording, or any other voice track.
**Cost:** free (runs locally).

### rembg

**Job:** cuts a subject off its background so it can be composited (collage and cut-out styles).
**Cost:** free. `pip install rembg`. For a cleaner edge on a generated subject, generate it on a transparent background in the first place (Seedream 5.5).

### Sound libraries (public domain)

**Job:** the sound effects and music that ship with each style.
**Cost:** free. Only CC0 (public domain): Kenney's packs and music by artists who release CC0 on opengameart.org, and freesound.org filtered to Creative Commons 0. Record the file, pack, link and licence in the style's `sounds/README.md`.
**Never:** sounds synthesised in code, or output from a generator whose terms forbid sharing the files.

### Fonts

Free fonts only, from Google Fonts or the type designer's own site, with the licence checked. Name the closest free match when a look uses a paid font.

## Adding a tool

If a better tool comes along for a job, add it here with its job, cost, pros, cons and "choose it when", and say which shots it beats the current pick on. Then update the styles that should switch to it.
