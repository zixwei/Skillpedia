# Create ads: product shots mode

A mode of the `ads-create` skill; its rules apply here too.

Take one product photo and make the set an ad account and a store both need: a cutout, a white-background
shot, lifestyle scenes, a hero shot and a short video, each in the frame its destination uses. The real product
stays the real product: same shape, colour, label and logo in every shot.

Follow `references/imagineart-tools.md` for every generation. Take frames and safe zones from
`references/ads-platform-specs.md`, and the static-ad and policy rules from `references/creative-playbook.md`
(sections "5. Formats and structures" and "9. Policy and disclosure").

## Step 1: intake

Ask once for what is missing:

- **The product photo**: the sharpest, most front-on photo the user has, on any background. Attached photos go
  through `request_image_upload`; a public link can be passed as it is. Ask for a second angle if the product
  has a back or side that matters.
- **What it is**: the product, the material and finish, and what must never change (label text, logo, colour).
- **Where the shots go**: which ad platforms and placements, which store or marketplace.
- **The buyer and the moment of use**: who uses it, where, when. This decides the lifestyle scenes.
- **Brand look**: palette, style words, what to avoid (from `brand-kit` if the user has one).

## Step 2: pick the frames

Frame each shot for its destination (`references/ads-platform-specs.md`):

| Destination | Frame | Notes |
|---|---|---|
| Meta Facebook and Instagram feed | 4:5 (1440 x 1800) or 1:1 | 4:5 fills more of the feed |
| Stories and Reels, TikTok, Snapchat | 9:16 (1440 x 2560) | Keep 14% top, 35% bottom and 6% each side clear on Meta; Snapchat 10% top, 35% bottom, 6% sides |
| Performance Max | 1.91:1 and 1:1 required, 4:5 optional; up to 20 images | Use 16:9 and crop for 1.91:1 |
| Pinterest | 2:3 (1000 x 1500) | |
| LinkedIn | 1.91:1, 1:1 or 4:5 | Vertical serves on mobile only |
| X | 1:1 or 1.91:1 | |
| Store and marketplace listing | 1:1 | Main image: the product alone on white |

Marketplaces set their own main-image rules (most require the product alone on a plain white background, with
no added text or props); check the marketplace's current image policy before uploading. When an aspect ratio is
not offered, pick the nearest one the model lists in `generate_image`, then crop.

## Step 3: the shot list

Build the set from these, sized to what the user needs:

1. **Cutout**: `remove_background` on the product photo. A transparent product for any layout.
2. **White-background shot**: `generate_image` with the cutout as `image_url` and a plain studio prompt
   ("product centred on a seamless pure white background, soft even studio light, gentle contact shadow, no
   props, no text, no logos added, no watermarks").
3. **Lifestyle scenes**, two or three: `generate_image` with the product photo as `image_url` and the scene in
   the prompt. Write each as subject, setting, light, camera, composition (leave clear space where the
   headline will sit), palette, and what must not appear. Each scene shows a different moment of use from Step
   1, not the same room three times.
4. **Giant hero shot**: follow the Giant product recipe in `make-asset` with the product
   photo and a person that fits the buyer ("a woman in running gear looking up"). Strong for a pattern-break
   first frame or a launch.
5. **Product video**: `generate_video` with the product photo as the one `image_url`, a shot prompt (subject,
   action, camera move from `list_options` (kind `camera_movement`), setting, light), 9:16 for Reels and TikTok, and a duration
   the model lists in `generate_video`. For jewelry, follow the Jewelry video recipe in `make-asset`; it renders the piece from a
   description rather than from the photo, so describe the user's piece exactly and say the result shows a
   piece like theirs, not their exact item.

Images carry no text. Headlines, prices, offers and calls to action go as overlay text in the ad manager or a
design tool; image models misspell and misplace type.

## Step 4: the plan and the yes

Show the shot list: each shot, its tool, its frame and its prompt in one line, and the total count, for example
"Make these 6 images and 1 video now?". Generate only after a yes, and never raise the count, video length or
resolution beyond what was agreed. A request that already said "make it" is the yes for what it named.

## Step 5: make and check

Run the agreed calls (the cutout first, since the white-background shot uses it). Let the progress cards update
themselves. Then check every result against the original photo:

- **Product accuracy**: shape, proportions, colour, label text, logo and finish match. A changed label or a
  wrong colour is a misleading product image; regenerate it, or drop it and say why.
- **Frame and safe zone**: the product and the space for overlay text sit inside the placement's safe zone.
- **Nothing added** that the product does not include (extra items, accessories, a different variant).

## Output

```
## Product shot set: [product]
| # | Shot | Tool | Frame | Destination | Status |
| 1 | Cutout | remove_background | original | layouts | made |
| 2 | White background | generate_image | 1:1 | store main image | made |
| 3 | Lifestyle: [moment] | generate_image | 4:5 | Meta feed | made |
...
Overlay text suggestions: [headline, offer, call to action per ad shot]
Checks: [accuracy notes; anything regenerated or dropped]
Next: ad copy and video ads with a presenter, with the concept steps in ads-create
```

## Rules that protect the user

- **The product must stay true.** No changed labels, colours, sizes or features, and no props implying the
  product includes what it does not. An image that misrepresents the product is a misleading ad.
- **No text in the image**; it goes as overlay.
- **People in the user's photos** only with their permission, never a minor.
- **Pinterest**: its policy on synthetic-media misrepresentation starts on 12 November 2026; check
  `references/ads-platform-specs.md`.

## The fast version

For "make product shots from this photo": cutout, a 1:1 white-background shot, two 4:5 lifestyle scenes and one
9:16 video, shown as a five-line plan with "Make these 5 now?", then made and checked against the photo.
