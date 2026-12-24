# Quick creation recipes

Each recipe: the tool and settings, then the prompt. `<input: default>` is filled by the user's value or the
default; `<input>` with no default is required.

## Brand logo

`generate_image`, `model` nano-banana-pro, `aspect_ratio` 16:9 when the style says horizontal or wide, else 1:1.
Styles: monogram initials, icon + text horizontal, bold sans-serif wordmark, badge/emblem, abstract mark.
Background: white, black or transparent.

> Professional logo for "<brand name>", <style: modern wordmark with icon, minimal>, <industry: technology> brand. Color scheme: <colors: brand blue and white>. <background: white> background. Clean, scalable, vector-quality logo design. Legible brand name text, balanced proportions. Modern 2025 logo design, no drop shadows, no gradients unless requested, isolated on <background> background.

## 3D logo reveal

Two steps. Needs the flat logo (offer the Brand logo recipe first if there is none).

1. `generate_image`, `model` nano-banana-2, `aspect_ratio` 1:1, `image_url` the logo:
   > Transform the supplied flat 2D logo into a premium, high-quality 3D version. Render it as a <material: glossy glass and chrome> material with realistic reflections, studio lighting, soft shadows, and subtle depth and bevels. Preserve the original logo's exact shapes, proportions, lettering, and composition. Clean neutral studio background, sharp focus, high detail, professional product-render quality.
2. `generate_video`, `model` veo-3.1-fast, `aspect_ratio` <16:9>, `duration` <6>, `resolution` <1080p>, `image_url` the 3D logo:
   > Cinematic 3D logo animation. Animate the supplied 3D logo (a <material> material) with a smooth, elegant rotation that shows off its depth and bevels, dynamic studio lighting sweeps and lens flares catching the reflective surface, and polished motion-graphics flourishes. Build to a clean hero hold of the logo facing the camera. Premium brand-reveal aesthetic, soft volumetric light, shallow depth of field, smooth refined camera motion, photorealistic, advertising quality.

## Thumbnail

`generate_image`, `model` nano-banana-pro, `aspect_ratio` 16:9. Reply with 2 or 3 overlay options of 3 to 5 bold
words from the title, where to place them (the empty side), two bold fonts, and that the text is added
afterwards in Canva or Photoshop.

> YouTube thumbnail for a video about: <title>. Featured subject: <subject: optional>. Channel style: <style: bold, high contrast, bright colors>. High click-through-rate design, one dominant focal subject with an exaggerated emotional hook (surprise, excitement, curiosity), dramatic studio lighting, punchy saturated colors and strong contrast that pops against YouTube's grid, crisp depth of field. Rule-of-thirds composition with the subject offset and clean, uncluttered negative space on one side reserved for a text overlay. Photorealistic, eye-catching, professional. IMPORTANT: do NOT render any text, words, letters, numbers, captions, logos, or watermarks in the image, leave the negative space empty for a text overlay added afterward.

## Instagram post

`generate_image`, `model` nano-banana-pro, `aspect_ratio` <4:5> (or 1:1, 9:16). Reply with a 2 to 4 line caption
(hook, message, call to action) and a separate block of 15 to 20 broad, niche and branded hashtags. Nothing is
posted: never say or imply it was.

> Instagram hero image for: <brief>. Brand style: <style: modern, vibrant, clean typography, lifestyle photography aesthetic>. Scroll-stopping, social-media-ready composition that communicates the concept within two seconds, strong focal point, clean negative space for text overlay, vibrant social-optimized color and lighting. High-quality, professional, on-brand.

## Interior

`generate_image`, `model` nano-banana-pro, `aspect_ratio` <16:9>, `image_url` the room photo when redesigning one.

> Professional interior design visualization of a <room type>. Style: <style: modern minimalist>. Color palette: <palette: neutral tones with wood accents>. <specific elements: optional>. Cinematic lighting, architectural photography style, wide angle lens, 8k resolution, photorealistic textures. High-end interior design magazine quality.

With a room photo, add: Maintain the structural layout and window placement of the reference room. Completely transform the furniture, decor, and wall finishes to match the new style.

## Drone video

`generate_video`, `model` veo-3.1, `image_url` a reference photo of the place when given; `aspect_ratio`,
`duration`, `resolution` only when the user set them. Start by shot type <reveal>, then the ending.

- reveal: Drone camera starts low, slowly ascends and reveals <subject>, sweeping wide aerial perspective, <style: golden hour, cinematic, 4K, ultra-detailed>
- orbit: Drone camera orbits <subject> in a smooth circular arc, 360-degree aerial rotation, <style>
- flyover: Drone camera flies low and fast over <subject>, tracking forward momentum, depth of field, <style>
- top-down: Perfect overhead bird's eye view of <subject>, drone looking straight down, minimal distortion, <style>
- ending: , DJI-quality drone footage, stabilized gimbal, no shake, cinematic color grade, photorealistic

## Giant product

`generate_image`, `model` nano-banana-pro, `aspect_ratio` 3:4, `image_url` the <product photo>. Offer a short
video of the result with `generate_video`.

> Surreal advertising visual: the product is enlarged to a massive, building-sized scale, towering over <person: a stylishly dressed man> who stands beside it for scale comparison. Professional studio lighting, dramatic low-angle perspective emphasizing the enormous scale, clean background, hyper-realistic product detail, high-end commercial advertising photography, high resolution, photorealistic.

## Product ad

`generate_video`, `model` veo-3.1, `resolution` <1080p> (720p, 1080p or 4k), `image_url` the <product photo>;
`aspect_ratio` and `duration` only when the user set them. Mood is optional; when given, add its clause after the
brief:

- luxury: elegant gold and black palette, opulent and premium atmosphere, dramatic key lighting
- playful: bright, saturated, vibrant colours, energetic and fun atmosphere, lively lighting
- minimal: clean minimalist palette, soft neutral tones, uncluttered studio backdrop
- tech: sleek modern palette, cool tones, crisp futuristic lighting

> Cinematic product advertisement video. <brand brief>, <mood clause: optional>, slow cinematic push-in, soft volumetric light, subtle product micro-rotation, shallow depth of field, premium commercial cinematography, smooth gimbal motion, professional colour grade, photorealistic, 4K, advertising quality

## UGC try-on

`generate_image`, `model` nano-banana-pro, `image_url` the <product photo>, `aspect_ratio` by platform:
instagram 4:5 (default), tiktok 9:16, pinterest 2:3, amazon 1:1. The verb is "wearing" for something worn,
"using" for an accessory, otherwise "wearing or using".

> Authentic user-generated content lifestyle photo of a <person: woman, 25-30 years old, natural look, diverse> <verb> <product name>, with the <product name> naturally featured and clearly visible, in a <setting: casual lifestyle, natural lighting> setting, candid and relatable, social-media-ready, natural lighting, subtle film grain, shot on a phone, slightly unpolished and accidental composition, avoid overly polished or symmetrical framing, photorealistic, real-world environment, authentic atmosphere

## Jewelry video

Two steps, both at `aspect_ratio` <1:1>. The piece is rendered from its description, not a photo: describe the
user's piece exactly and say the result shows a piece like theirs.

1. `generate_image`, `model` nano-banana-2:
   > Style: Luxury product ad, high-end commercial feel. Scene: <piece: a delicate rose gold ring with a lotus design and a sparkling diamond> resting on <surface: a beige surface>. A soft, warm light highlights the diamond, creating subtle highlights on the metal. 100mm macro lens photography, shallow DOF, incredible detail, elegant and minimal composition.
2. `generate_video`, `model` kling-2.6-pro, `duration` <5>, `resolution` <1080p> (720p, 1080p or 4k), `image_url` the still:
   > Luxury jewelry advertisement, high-end commercial cinematography. Animate the supplied product still of <piece> resting on <surface>. Open with a close-up macro shot, 100mm lens, shallow depth of field, a soft, warm light highlights the diamond, creating subtle highlights on the metal, with a slow, elegant camera rotation around the piece. Then push into an extreme close-up on the diamond, 200mm macro lens, razor-thin depth of field, a focused LED light catching every facet as the camera glides slowly over the stone, showcasing its brilliance with ethereal, sparkling highlights. Smooth, refined movement throughout, premium macro product cinematography, photorealistic, advertising quality.

## Cooking video

Two steps, both at `aspect_ratio` <16:9>. Needs a <photo of the person>: the user, or someone who gave
permission, never a minor. Defaults: dish fresh pasta, kitchen Italian rustic-modern, outfit "a clean apron over
smart-casual clothing, sleeves rolled up", seconds 15.

1. `generate_image`, `model` gpt-image-2, `image_url` the photo:
   > Create one single composite reference sheet for a <seconds>-second realistic <dish>-making tutorial video. The image should be a clean, high-end production reference board, not a poster with heavy text. Format: wide reference sheet, elegant white margins, clean grid layout, realistic cinematic photography style. Concept: <dish> tutorial in a <kitchen> kitchen. Top row: motion / choreography guide with 9 numbered cinematic action panels showing the <dish> process step-by-step from raw ingredients to final plated dish. Middle-left: realistic character reference sheet of the uploaded person, preserve their exact face, hair color, hair texture, eye color, skin tone, and all facial features with 100% accuracy. Show the same person in: face close-up, full-body front view, side/action working pose, and back view. Dress them in <outfit>. Keep them grounded, approachable, skilled, and cinematic. Middle-right / background: location reference sheet of an elegant <kitchen> kitchen with tactile surfaces, natural daylight from a large window, hanging cookware, herbs, and premium cooking atmosphere appropriate to the cuisine. Style: realistic, cinematic, warm natural light, shallow depth of field, tactile food photography, premium cooking show aesthetic, rich surface textures. Bottom strip: simple visual icons only. Minimal text, no dense paragraphs. Let the visuals do the heavy lifting.
2. `generate_video`, `model` seedance-2.0-fast, `duration` <seconds>, `resolution` <720p> (480p, 720p or 1080p), `image_url` the board:
   > Use the supplied reference sheet as the visual and narrative guide, preserve the exact face, hair, eye color, skin tone, and all facial features of the person shown in its character reference with 100% accuracy throughout the entire video, and follow the cooking steps, kitchen setting, outfit, and atmosphere it shows exactly. A single continuous cinematic video of that person making <dish> in the <kitchen> kitchen from the reference sheet. They wear <outfit> throughout. VIDEO STRUCTURE: Follow the exact 9-step sequence shown in the reference sheet, beat by beat, from raw ingredients through preparation to a final plated close-up. MOTION STYLE: slow, deliberate, satisfying transitions between each step; natural hand and body movement with clear culinary intent; continuous flow with no jump cuts; warm and immersive pacing. CAMERA & CINEMATOGRAPHY: close-up shots for hands during mixing, kneading, cutting, plating; medium shots showing the person working at the counter; pull back slightly for the final plating to reveal the full kitchen; shallow depth of field, focus on hands and food, soft background blur; no abrupt cuts, smooth match cuts and fluid transitions. VISUAL STYLE: warm natural daylight from a large kitchen window; rich tactile textures matching the reference sheet's environment; full color, warm cinematic color grading. CONSISTENCY RULES: same character throughout, the face from the reference sheet in every frame; same outfit across the entire video; same kitchen environment as shown in the reference sheet. AUDIO: soft kitchen ambience, gentle culinary SFX (chopping, sizzling, pouring), light cinematic underscore; no dialogue, no narration. OUTPUT STYLE: duration approximately <seconds> seconds; polished, cinematic, premium cooking show quality; ends with a beautiful close-up of the finished plated <dish>.

## Talking avatar

A person talking to camera, made with Frame 1.0: the face, the script read in a chosen voice, then a video
where they say it. Up to three steps; say first that it makes one read and one video (and one image when the
face has to be made).

Needs <who speaks>: a photo of the user or of someone who agreed to it, or a person to create. Never a photo
of anyone else, and never of a minor. Needs the <script>, or what it must say and roughly how long. Format
<9:16> for Reels and TikTok (16:9 for YouTube and decks, 1:1 or 4:5 for feeds). Voice: offer 2 or 3 from
`list_options` (kind `voice`) with their preview links. When the request already says who and what, don't stop
to ask: use 9:16 and a voice that fits the person.

1. The face. Use the user's photo as is when it is a clear, front-facing head-and-shoulders shot. Otherwise
   `generate_image` at the video's `aspect_ratio`: one person, head and shoulders, looking into the lens, mouth
   closed, even light, the background they asked for. With their photo as `image_url`, ask to keep the same face.
2. The voice. Write the script for the ear, short sentences, then `generate_speech` with the chosen voice. Keep
   each read under two minutes; for a longer script, split it at paragraph breaks and make one read per part.
3. The video. `generate_video`, `model` frame-1.0, exactly one `image_url` (the face) and one `audio_url` (the
   read from `generate_speech`), the `aspect_ratio`, `resolution` 720p, and no `duration`: the video lasts as
   long as the read. The prompt sets the delivery in three lines:
   > Face: warm and engaged, easy smiles, lively brows, emphasis on key words.
   > Body: natural nods and head tilts, relaxed chest-height gestures on main points.
   > Eyes: on the lens, a brief glance away when thinking.

Change the lines to fit the tone: calm, confident, enthusiastic, serious. For several parts, make one video per
part with the same face and voice.

## Photo edit

Change one thing in an existing photo and keep the rest identical. Needs the <source photo> and <the change>.
`generate_image` with the photo as `image_url` (image-to-image) and `aspect_ratio` the photo's own, or the
nearest the model lists, so nothing is cropped. Leave `model` unset unless the user names one; it must be one
the `generate_image` description lists as taking `image_url` (flux-kontext only edits and fails without one).
When the user gives a mask of the area to change, pass it as `mask_url` on a model that description lists
for it (gpt-image-2.5-flare or gpt-image-2.5-sunburst today).

The prompt says what stays, then the one change:

> Edit the supplied photo. Keep everything else exactly the same: the person's identity, face, hair, skin tone and expression, the pose, the composition and framing, the camera angle, the lighting and colours, the background, and any text or logos, unchanged and in the same place. Change only this: <the change>.

- Drop from the keep list only what the change touches (for "remove all text", drop "any text or logos" and
  write: remove all text, captions and lettering, and fill each area with the surrounding background so no
  trace remains).
- One change per call. For several changes, edit in sequence, each from the last result.
- "Recreate image 1 exactly but ...": the same prompt, opening "Recreate image 1 exactly". With several
  images, pass them all as `image_url` in the user's order and call them image 1, image 2 in the prompt
  ("take only the jacket from image 2").
- Check the result against the source: face, framing, text. If something drifted, retry once with that item
  named first in the keep list.
- Do not remove a watermark or credit from an image the user does not own.

## Restyle

Turn a photo into a sketch or another art style. Same call and settings as Photo edit.

> Redraw the supplied photo as <style: a detailed graphite pencil sketch on white paper>. Keep the same subject, identity and likeness, pose, composition, framing and proportions; change only the rendering style. No added objects, no text, no border.

Describe the medium and technique (pencil, watercolour, anime cel shading, oil paint); never name a living artist.

## Video edit

Change one thing in an existing video and keep its cuts. Needs the <source video> as a link (one made here, a
public URL, or a file uploaded with `create_upload_link`) and <the change>. `generate_video` with the video as
the single `video_url` and a `model` the `generate_video` description lists for video editing
(google-omni-flash, kling-o1-edit or kling-o3-edit today). An edit keeps the source's framing and length.
kling-o1-edit and kling-o3-edit also take up to four `image_url` references (the new person, product or
outfit); google-omni-flash ignores `image_url` while editing.

> Edit the supplied video. Keep the same cuts and timing, camera movement, framing, setting, lighting, and every other person and object exactly as they are. Change only this: <the change: replace the man in the red jacket with the woman in the reference image>.

To recast one person, use a model that takes `image_url` with the new person's photo, and only someone who
agreed to it. A new edit in the style of a reference video, with new scenes, is the `sabre` tool, not this.

## Animate a photo

A still brought to life (a "living portrait"). Needs the <photo>. `generate_video` with the photo as the one
`image_url` (it becomes the first frame) and `aspect_ratio` nearest the photo's; `model`, `duration` and
`resolution` only when the user set them.

> Animate the supplied photo. Everything stays exactly as in the photo: the same face and identity, hair, clothing and background, no morphing. Subtle natural motion only: <motion: a slow blink, a slight smile, gentle breathing, hair and fabric moving in a light breeze>. Camera: <camera: locked off, with a very slow push-in>. No new people or objects, no text.

If the person should speak, use Talking avatar.

## POV walkthrough

A first-person walk through a real interior, showroom, restaurant or property. Needs <photos of the space>.
`generate_video` with the photos as `image_url` (the first is the opening frame; several photos need a model
the `generate_video` description lists for reference-to-video), `aspect_ratio` <16:9> (9:16 for Reels),
`duration` and `resolution` only when the user set them.

> First-person POV walkthrough of <space>, as if the viewer walks in at eye level. Smooth stabilised gimbal movement, slow steady forward walk <path: from the entrance through the main room>, wide lens, one continuous take with no cuts. Keep the real space exactly as in the reference photos: the same layout, furniture, materials, colours, signage and lighting; invent nothing. <people: no people>. Photorealistic, natural light, no text or captions.

Say that it is a visualisation made from the photos, not footage, and that it must not be used to show rooms
or features the place does not have.

## Print design

A poster, book cover, flyer, menu, editorial or print-ready frame, or cover art. `generate_image`, `model`
gpt-image-2.5-flare when the design carries words (it renders short text well), otherwise unset;
`aspect_ratio` by piece: poster and book cover 2:3, flyer and menu 3:4, editorial frame 4:5, album or
podcast cover 1:1; the highest `resolution` the model lists when it will be printed.

> <piece: Poster> for <subject>. Style: <style: bold modern editorial design>. Layout: <layout: title across the top third, hero image in the centre, details strip along the bottom>. Title text, exact: "<title>". <secondary text: optional, exact, in quotes>. Palette: <palette: brand colours, or two strong colours and a neutral>. Clear hierarchy, generous margins, nothing important near the edges, flat front-on artwork with no mock-up frame. No other text, no watermarks.

- Only the title and one or two short lines go in the prompt, each in quotes. Body copy, menu items, prices,
  dates and small print are set afterwards over the artwork (leave clear panels for them), as rule 6 in
  `references/imagineart-tools.md` says.
- Verify every word on the result, letter by letter; retry once if a word is wrong.
- A book cover is the front cover only unless a spine and back are asked for; no invented publisher logos,
  awards or quotes.
- For print, `references/design-rules.md` section 8 has sizes at 300 dpi, bleed and colour; offer
  `enhance_image` when the file is too small for the print size.

## Product photo

One product or e-commerce photo from the user's product photo. `generate_image` with the <product photo> as
`image_url`, `aspect_ratio` 1:1 for a store listing, 4:5 for a feed. For the whole set (cutout, white
background, lifestyle scenes, hero shot, video), use the product shots mode of `ads-create`.

> Commercial product photo of the supplied product. Keep the product exactly as it is: the same shape, proportions, colours, label text and logo. <scene: centred on a seamless pure white background, soft even studio light, gentle contact shadow>. <props: no props>. Sharp focus, true colours. No added text, no watermarks.

For a lifestyle shot, the scene is the moment of use ("on a kitchen counter in morning light, a hand
reaching for it"). Check the result against the photo: a changed label or colour is a misleading product image.

## Food photo

A menu or restaurant food shot. `generate_image`, `aspect_ratio` <4:5> (1:1 for delivery apps, 16:9 for a
menu board), with the user's photo of the real dish as `image_url` when they have one, so the picture shows
what is served.

> Professional food photograph of <dish>, <angle: 45-degree angle>, on <surface: a dark slate table>, <light: soft natural window light from the side>, shallow depth of field, fresh appetising textures, true-to-life portion and ingredients, restaurant menu quality. <garnish and props: optional>. No text, no hands.
