# ImagineArt tools

How the skills in this library turn a plan into finished assets with the ImagineArt tools connected in this
conversation. Each tool's own description is the authority on its arguments; this file says which tool fits
which job and the rules every hand-off follows.

## Contents

- Rules for every hand-off
- Which tool for which asset
- Images
- Social formats
- Video and audio
- Ads with a presenter
- Products
- Brand
- When a tool is missing

## Rules for every hand-off

1. **Plan first, then make.** Finish the skill's thinking (the brief, the copy, the script, the concepts) and
   show it. Generate only after the user says yes to that plan, for example "Make these 5 now?". A request that
   already says "make it" counts as the yes for what it names, and only for that.
2. **Say what it costs before spending.** Generations use the user's ImagineArt credits. Before a batch (more
   than one image, any video, any music) say how many assets will be made. If the user asks about credits,
   call `get_balance`. Never raise a count, length or resolution beyond what the user agreed.
3. **Organization.** Every generation tool takes `org_id`. Do not call `select_organization` at the start: call
   the tool with an empty `org_id`: the server uses the organization the user last worked in, else their
   primary one. Call `select_organization` only when a tool says none could be resolved, or the user
   asks to switch. Never show `org_id` or any other id to the user.
4. **The user's own images.** When the user attaches a photo (a product, a logo, a past post) and no image link
   is available, upload it yourself with `create_upload_link` when you can read the file and run commands, and
   call `request_image_upload` only if you cannot or that upload fails; both return links to pass as `image_url`. A public link the user
   pasted can be passed as it is. Only use photos of people who are the user or who gave permission, never
   of a minor.
5. **Let the widget work.** Generation tools return at once and show a progress card that updates itself. Do
   not call `fetch_status` in a loop. In a client that shows no cards, call `fetch_status` once with
   `sync: true` per asset.
6. **Text stays exact.** Image models render long text poorly. Keep headlines, prices and CTAs out of image
   prompts and give them as overlay text, unless the text is the point of the image (carousel
   slides, a logo from the Brand logo recipe in `make-asset`).
7. **Nothing is published.** These tools make files. They do not post, schedule or upload to any social or ad
   platform. Never say or imply that something was posted.
8. **One brand look.** Reuse the palette, style words and products from the brand kit (see the brand skills)
   in every prompt of a session, so the assets look like one campaign.

## Which tool for which asset

| The plan calls for | Tool |
|---|---|
| A single image: post visual, background, lifestyle shot, poster art | `generate_image` |
| An Instagram post: image plus caption and hashtags | `generate_image`, Instagram post recipe in `make-asset` |
| A multi-slide carousel | `generate_image_batch`, one prompt per slide (the `social` skill's carousel mode) |
| A YouTube thumbnail or video cover | `generate_image`, Thumbnail recipe in `make-asset` |
| A video clip or shot | `generate_video` |
| A person talking to camera from a photo and a script | `generate_speech` then `generate_video`, Talking avatar recipe in `make-asset` |
| Captions burned into a finished video | `generate_video_captions` |
| Finished clips cut into one video, when you cannot run ffmpeg | `render_edit` |
| Music, a jingle, a background track | `generate_music` |
| A sound effect: whoosh, hit, riser, ambience | `generate_sound_effect` |
| A video ad with a presenter (UGC, review, demo, hyper-motion) | `create_ad`, then `generate_ad` |
| Product cutout, white background | `remove_background` |
| A giant, building-sized product hero shot | `generate_image`, Giant product recipe in `make-asset` |
| Jewelry product video | `generate_image` then `generate_video`, Jewelry video recipe in `make-asset` |
| Sharper or larger version of an image | `enhance_image` |
| A logo | `generate_image`, Brand logo recipe in `make-asset` |
| Fashion shoot: clothing on models | `create_fashion` |
| A read of an existing video: timing, cuts, beats and its frames | `inspect_video` |
| What the user already made | `show_assets` |

## Images

`generate_image`: `prompt`, `aspect_ratio`, optional `image_url` (one link edits or varies that image; two or
more combine, for example a product plus a setting), optional `count`, `model`, `resolution`.

- Write the prompt as subject, setting, light, camera, composition (leave room where overlay text goes),
  palette and what must not appear ("no text, no logos, no watermarks").
- Pick the frame from the destination: 4:5 or 1:1 feed, 9:16 stories and reels, 16:9 YouTube and web
  banners, 1.91:1 link previews (use 16:9 and crop).
- Leave `model` unset unless the user names one.
- For a product the user owns, pass its photo as `image_url` so the product stays accurate.

## Social formats

Instagram post: the image prompt in the Instagram post recipe in `make-asset` on `generate_image` (1:1, 4:5 or 9:16). You write
the caption and hashtags in the reply, using the skill's caption rules instead of generic ones.

A carousel is one `generate_image_batch` call: one full prompt per slide, in order, the same `aspect_ratio` (4:5 default) and `model` `gpt-image-2.5-flare` for legible slide
text. Before the first carousel, ask slide count (3 to 10, default 5) and frame in one question unless the
user already said.

YouTube thumbnail: the prompt in the Thumbnail recipe in `make-asset` on `generate_image` at 16:9. The image has no text; give 2
or 3 overlay options of 3 to 5 words.

## Video and audio

`generate_video`: `prompt`, `aspect_ratio`, `duration` (a string the model lists), optional
`image_url` (one image animates that still; several become references), `resolution`, `model`.

- One call per shot. Turn each beat of a script into a shot prompt: subject, action, camera move (see
  `list_options` (kind `camera_movement`)), setting, light, and the frame (9:16 for reels, shorts and TikTok).
- Animate an approved still (a generated image or the user's product photo) with `image_url` when the look
  must match across shots.
- The tools make separate clips. Say so: the user assembles them in their editor, or keeps the strongest one.

`generate_music`: `prompt` (genre, mood, tempo, instruments), `duration` (1 to 90 seconds), `variation`
("music" or "instrumental"; use instrumental under a voiceover).

`generate_sound_effect`: `prompt` (one sound), `duration` (0.5 to 22 seconds), `loop`.

`inspect_video`: `org_id` plus `asset_id` (from `list_assets`) or `video_url`, for an ImagineArt-hosted video
only. Measures the file on the server and returns its duration, size, frame rate, cut times and audio peaks,
plus contact sheets of its frames as images. Use it to read a video you cannot download yourself; optional
`from_seconds` / `to_seconds` / `frames_per_second` / `max_sheets` narrow the window or sample it more
closely. Everything else (flashes, tempo, the drop, the grade) you read off the frames and the numbers
yourself. It generates nothing and costs no credits.

`generate_video_captions`: needs `asset_id` of a finished ImagineArt video and a style `preset` from
`list_options` (kind `caption_preset`) (or let `select_caption_preset` show the choices). Only after the video exists.

## Ads with a presenter

`create_ad` opens the ad studio, one card where the user sets product, presenter, format, hook, setting,
project and output settings. Then stop and wait: the card collects whatever is still missing, including
product photos and new presenters. When the user presses Generate, the chosen ids arrive together; call
`generate_ad` once with exactly those ids.

- **Pass what is already decided, never ask twice.** Anything the user chose earlier in the chat, or that
  the approved concept settles, goes into `create_ad` so the studio opens with it selected: `format`, `hook`
  and `setting` (by name, such as "UGC", or id), `product_id` and `avatar_id` when known, `aspect_ratio`,
  `resolution`, `duration`, and `prompt` (the concept's one-paragraph direction). Leave out what is not
  decided. The result says what was preset and what could not be matched; tell the user in one line.
- Show the user the concept card with the same choices before opening the studio, so the card and the
  studio agree.
- For variants of an ad already made in this chat, `generate_ad` can run again with the same product, format
  and project and a different `hook_id`, `avatar_id` or `setting_id`. Map hook and format names to their
  numeric ids with `list_options` (kinds `hook` and `format`); never pass a name as an id. Confirm `resolution`,
  `aspect_ratio` and `duration` with the user first.

## Products

- Clean cutout or white background: `remove_background` on the product photo, then `generate_image` with that
  image as `image_url` and a plain studio prompt if the user wants a styled white set.
- Lifestyle scene: `generate_image` with the product photo as `image_url` and the scene in the prompt.
- Hero shot at monumental scale: the Giant product recipe in `make-asset`.
- Product video: `generate_video` with the product photo as the one `image_url`; the Jewelry video recipe in `make-asset` for
  jewelry.
- Carousel about a product: `generate_image_batch` with the product photo as `image_url` for every slide.

## Brand

- Logo: the Brand logo recipe in `make-asset` with the brand name, style, industry, colors and background taken from the brand kit. An
  animated 3D version: the 3D logo reveal recipe in `make-asset`.
- Brand look in every later prompt: carry the kit's palette (names and hex), style words and what to avoid.
- Clothing brands: `create_fashion` opens the fashion studio for lookbooks, editorials and campaign shots.

## When a tool is missing

If the ImagineArt generation tools are not available in this conversation, deliver the plan with complete,
copy-ready prompts for each asset, and say that connecting ImagineArt would make them directly.
