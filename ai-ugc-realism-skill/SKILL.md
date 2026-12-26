---
name: ai-ugc-realism
author: "@esrhengwu"
description: Generate photorealistic, phone-shot UGC-style AI videos (unboxings, product reveals, everyday moments) that look captured by a person in the room instead of rendered. Use when the user wants realistic AI video, fake-UGC ads, product demo clips, or asks why their AI video looks too perfect, too clean, or like an ad.
---

# AI UGC Realism

Make AI video that reads as a real moment someone happened to film, not as a polished render. The core shift: stop asking the model for a beautiful shot. Ask it for an imperfect recording of ordinary life, made by a specific person standing in a specific room.

This method is model-agnostic. It works with any text/image-to-video model that accepts reference images and native audio (for example Muse Video, Kling, Seedance, Veo, Runway). Adapt parameter names to the provider you actually call, and verify the provider's field mapping for aspect ratio, resolution, duration, audio, and reference images before submitting a paid job.

## Why most AI UGC looks fake

The usual prompt ("shot on iPhone, UGC style, natural lighting") produces a person, light, and background that are all too perfect. It looks like an advertisement pretending to be a phone video. Realism does not come from camera buzzwords. It comes from imperfection in six places at once.

The classic failing prompt looks like this: "UGC video shot on a phone, slightly shaky camera, a 25-year-old woman presents the product to camera, realistic skin." Every phrase in it is a trap: "presents the product" forces a demo, "slightly shaky" gives the model no concrete flaw to render, and "realistic skin" with no specifics produces beauty-filter skin. If a prompt you are about to submit contains phrases like these, rewrite it with the ten blocks below before spending a generation.

## The six realism rules

Apply all six in every generation. Missing one is usually what gives the clip away.

1. **Nobody performs for the camera.** The subject behaves as if the recording is incidental. No posing, no presenting the product to the lens, no influencer smile, no eye contact held for the viewer. Glances at the camera are brief and accidental.
2. **The camera operator makes mistakes.** Name concrete operator flaws: the frame lags a beat behind the subject's movement, zoom overshoots then corrects, autofocus hunts for a moment when a hand crosses the lens, slight handheld drift and micro-shake, framing that is a little too tight or off-center. A flawless tracking shot reads as rendered.
3. **Appearance is specific and lived-in.** Describe ordinary, concrete details: a slightly worn sweater with a loose thread, minimal or smudged makeup, visible skin texture and pores, hair that is not freshly styled, chipped nail polish. Ban beauty-filter language ("flawless skin", "stunning", "perfect features") from the prompt.
4. **The background has a life in it.** Keep everyday clutter: a mug left on the table, a charging cable, laundry on a chair, a half-open door, warm practical lamps mixed with window light. A tidy showroom background reads as a set. End the scene block with the instruction: leave the background alive.
5. **Sound belongs to the room.** Request environmental audio: room tone, fabric rustle, packaging sounds, a fridge hum, street noise through a window. Dialogue has natural pauses, breaths, half-finished sentences, and people talking over each other slightly. The operator's voice is closer and louder than the subject's, because the operator is holding the phone. Each quoted line is said once, in order, as if just thought of, and at least one reply starts on the tail of a laugh. No voiceover polish, no background music unless the scene itself would have it.
6. **Identity is locked by a character sheet.** Generate a character reference sheet first and pass it on every run, so the same ordinary person appears across clips instead of a new model-perfect face each time.

## Workflow

### Step 1: Build the character sheet

- Generate one 16:9 reference image on a seamless mid-grey backdrop with four views of the same person: a tight head-and-shoulders portrait (the identity anchor), then full-length front, profile, and back at one scale. A copy-ready template lives in `references/character-sheet-prompt.md`.
- Generate two sheets and keep the one whose age actually matches the character. Image models skew young, and a sheet that reads as a teenager will pull the whole video younger.
- The outfit in the sheet must be the outfit worn in the video. Changing clothes between sheet and clip breaks consistency.
- Describe the person in plain, specific, unglamorous terms: approximate age, ordinary features, one or two distinguishing details (a mole, uneven teeth, tired eyes). Avoid superlatives.
- Turn off any prompt-enhancement or beautification feature in the image tool. Enhancement is trained to make people prettier, which is the opposite of the goal.
- A character sheet should cost almost nothing (well under one cent with current image models). Regenerate until the person looks like someone you could pass on the street.

### Step 2: Prepare product reference images

- Collect one reference image per detail that must survive generation. For a product reveal that typically means: the product closed or packaged, the product opened or in use, and a close-up of any small detail that matters (engraving, logo, texture, clasp, label).
- Add the character sheet as its own reference.
- In the prompt, name each reference image and state what to keep, using your platform's reference syntax (for example `@Image1`): "Keep the product exactly as in @Image1." If your platform tags references differently, swap the tags and keep the sentences.
- For the character sheet, say explicitly that it is identity only: same face, eyes, skin, hair and outfit, ignore the grey studio backdrop and the several views. Without that sentence the model may reproduce the grey backdrop, or put the same person in the scene twice.
- Expect small text and engraving to stay imperfect at video resolution. If a detail must be legible, plan a separate close-up shot or a post-production overlay instead of trusting the model.

### Step 3: Write the prompt in ten blocks

Write the video prompt as ten ordered blocks. Keep the structure, swap the contents per scene. A fill-in template and a worked example live in `references/prompt-template.md`.

1. **Documentary opening.** Frame it as found footage, not a produced clip. A proven shape: an unguarded slice of real life, candid vertical phone footage of the kind someone films for their own camera roll, with fly-on-the-wall documentary immediacy. This sentence sets the tone for everything after it; describe a moment of real life captured by someone who was there, not an image.
2. **Specific place and time.** A city, a day of the week, a month: "a small Paris apartment on a weekday evening in December", not "a cozy apartment". Specificity beats adjectives.
3. **The subject.** Who they are, what they are doing before the product appears, their mood, and the lived-in appearance details from rule 3.
4. **The camera operator.** Who is filming and their relationship to the subject (partner, roommate, friend). This relationship drives the dialogue tone and the operator flaws.
5. **Product references.** What each reference image is for, per Step 2, and the order in which the product states appear.
6. **Lived-in scene.** The room's clutter, practical light sources, and background activity from rule 4.
7. **Camera flaws and no-performance rules.** The concrete operator mistakes from rule 2, plus explicit bans: no posing, no presenting to lens, no beauty filter, no cinematic color grade.
8. **Room sound and two-person dialogue.** Environmental audio from rule 5, plus short, natural lines for subject and operator. Write dialogue in the language the scene would actually use.
9. **Three-beat timing.** Split the clip into three beats with time ranges. For 15 seconds, 0-4s / 4-9s / 9-15s works well. Each beat pairs one physical action with one short quoted line. Lines stay unfinished ("Wait...", "You idiot..."), reactions land in the middle beat, not at second zero, and the last beat ends on a spontaneous gesture that shakes the phone: a shove, a grabbed sleeve, a laugh that moves the operator.
10. **Unfinished ending.** They carry on with what they are doing as recording stops. State the negatives explicitly: natural motion, ordinary exposure, no slow motion, no titles, no subtitles, no logos, no camera interface. The video stops in the middle of life, not on a final pose.

### Step 4: Generate, review, iterate

- Default settings for this style: vertical 9:16, 720p is enough (higher resolution exposes rendering artifacts and costs more), around 15 seconds, native audio on, all reference images attached.
- Write dialogue in the audience's language inside the quotes; the model speaks whatever language the quoted lines are in.
- When adapting a working prompt to a new scene, change the place, character, product, and lines. Do not rewrite the camera-flaw and sound sentences; they are the part that makes it real.
- Review the output against the six rules, not against beauty. Ask: did anyone perform, was the camera too good, was the room too clean, did the sound feel produced?
- Budget for two or three attempts. Generation is stochastic; a failed run usually needs one block tightened, not a new concept.
- Change one block per retry so you learn which block fixed it.

## Costs and expectations

- Character sheet: under $0.01 with current image models.
- A 15-second clip with audio and references: roughly $0.04 per second on budget API routes (about $0.60) and around $0.10 per second on premium aggregators (about $1.50) at the time of writing. Check current provider pricing before quoting numbers.
- The prompt structure cannot rescue a weak idea. It makes a good everyday moment believable; it does not invent the moment.

## Disclosure

Photorealistic synthetic UGC can mislead viewers into believing a real customer filmed a real product. When the clip promotes a product, disclose that it is AI-generated, in the caption and anywhere the platform requires it. Realism is a craft choice, not a license to fake testimonials.

## Quick checklist before submitting

- Character sheet attached, outfit matches the scene
- One reference image per product detail that must survive
- Each reference image's job stated in the prompt
- All six realism rules present as concrete details, not buzzwords
- No beauty or advertising language anywhere in the prompt
- Dialogue short, natural, unfinished in places
- Three beats timed, ending left unfinished
- Aspect, duration, audio, and reference fields verified against the provider you are calling
