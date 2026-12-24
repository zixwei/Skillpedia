# How every style runs

Every `VIDEO.md` in this repo follows the same six stages, so a person always knows what happens next. The "Start here" section at the top of each `VIDEO.md` is a copy of this page. If you change one, change them all.

## Before stage 1. Get the references

Words alone do not carry a look. Each style folder holds reference images (`reference/`), a finished example (`examples/`) and working code (`kit/`). A person pastes only a one-line prompt ("Make a [style] video with" and this repo's address), so the README, `AGENTS.md` and the first lines of every `VIDEO.md` all say the same thing: download this style's folder if it is not already here (only that folder, with a sparse checkout, so the download stays small as the repo grows), then look at the reference images, the key frames in `examples/keyframes/` and frames pulled from the example video. The video is the source of truth; the key frames are supporting context that help the result match the video's look as closely as possible. Where they differ, the video wins. The agent looks at them again when it judges its own stills and frames.

Then open the style's live page, `https://videoaeo.com/awesome-videos-md/<style-folder>/`, and go through all of it: the example video, every move clip and its caption, the shot types, fonts, sound, and do's and don'ts. It shows how each move animates, which `VIDEO.md` can only describe. Go back to it at the storyboard, before building each move and when checking frames. Where the page and `VIDEO.md` differ, the page wins.

## Stage 1. Ask what video they want

Ask, in one message:

1. **What is the video about?** They can drop in a URL (a blog post, guide or page), paste text, or just describe it.
2. **Brand:** if they gave no link, ask for the name, one accent colour, and a logo if they have one. If they gave a link, do not ask for these: see "If they gave a link" below.
3. **Length:** suggest one that fits the content.
4. **Where will this video be used?** The answer sets the size of every still and the final file:
   - YouTube or a website: 1920x1080 (16:9)
   - Shorts, Reels or TikTok: 1080x1920 (9:16)
   - LinkedIn or Instagram feed: 1080x1350 (4:5)

   If they name somewhere else, ask for the size. Each style is written for one shape first; in another shape, keep the look and follow the style's notes on how to lay the frame out.
5. **What type of video is it?** One of the types under "Video types" below. Read the style's "Video type and assets" section:
   - If the style does not make that type, say so and suggest a style from `styles/index.md` that does.
   - If it lists required assets for that type, ask for them: what, how many and what size. Then check them as "Checking the assets" below says. Do not write the script until the required assets are in.
   - Whether screenshots are needed depends on the type. See "Real product or general vibe" below.

6. **Presenter styles only: how much of the video should show the face?** Offer the choices from the style's "Presenter" section: about 10%, about 20% (recommended: short spots at the start, middle and end), about 30%, or the whole video. Say why it matters: every second of face is rendered with HeyGen (Avatar 6 at 1080p), which costs a lot of credits, so the cost goes up with the share. Give the rough cost of each choice for their length (see [`tools.md`](tools.md#heygen)).
7. **Screen-heavy styles only:** if the style's "Presenter" or "Video type and assets" section says it works best with screen recordings or screenshots, tell them so up front and ask whether they have them. It is their choice unless their video type requires them.

**If they gave a link, confirm the brand before anything else.** Open the link and read that site's brand: the name, the main colours (as hex codes), the fonts and the logo. Show what you found in a few lines and ask one question: "Should the video use this brand?" If they say yes, use it for the whole video and do not ask for brand details again. If they say no, or the link is not their own site (an article they want to talk about, say), ask for the name, accent colour and logo instead. If the site cannot be read, say so and ask. Do not write the script until the brand is settled.

A brand changes only what the style lets it change (usually the accent colour, the wordmark and sometimes the font). The style's look stays the style's look.

Then check the tools. Read the style's "Recommended tools" section and check which ones are connected. The agent, the free tools and anything the table marks Required must work before going on: if a Required tool is not connected, stop and say how to connect it. Every other paid tool has a free fallback in that table (stills moved in code, the person's own voice; sound effects and music ship in the style's `sounds/` folder), so a missing paid tool is never a reason to stop: say which fallback you will use, what the video loses without the better tool, and carry on. If a shot needs a job the style's table does not cover (a 3D product model, a real screen recording), pick the tool from the top-level [`tools.md`](tools.md): always the one that gives the highest-quality result.

## Stage 2. Write the script

If they gave a URL, read it. Write the spoken script from their content: about 150 words a minute, opening on a moment the viewer recognises, every fact taken from the source. Show it as plain text. Make no images and spend no credits at this stage.

## Stage 3. Wait for a yes on the script

Ask what to change. Apply changes and show it again if they ask for any. Do not start the storyboard until they approve the script.

## Stage 4. Make the storyboard

1. Split the approved script into shots. For each shot: the voice line, what is on screen, the on-screen words, the motion, and which of their assets it uses. Check the assets again now that the shots are known (see "Checking the assets").
2. Make every still in the video's shape from stage 1.
3. Tell them what the full video will cost in paid credits before spending any.
4. Make the storyboard the way the style says (most styles: one still per shot on a single sheet, with the voice line under each). Give the style's reference stills to the image tool as a style reference, and compare each new still with them and with the key frames in `examples/keyframes/` before showing anything. Where a key frame and the example video differ, go by the video.

## Stage 5. Wait for a yes on the storyboard

Show the storyboard. Ask what to change. Apply changes and show it again if they ask for any. Do not build until they approve it.

## Stage 6. Build the final video

Before building, check the assets against the approved storyboard once more. If anything is short, say what and for which shot, and wait.

Build it the way the style says: voice, picture, on-screen words, **sound effects** and music, then the mix. Check your own work against the style's checks, deliver one MP4 at the size from stage 1, and say what it cost.

**Nothing ever shakes.** Words, screens, logos and the cursor either hold perfectly still or move smoothly as one piece: never shivering, creeping, hopping a pixel or changing shape between frames.

- No slow camera move (drift, push, rotation) over words that are meant to be read still. A fast whip or dive is fine.
- For a push in, zoom or pan over text, never redraw the text at a new size or a rounded position each frame. Draw that screen once per state (each letter typed, each box ticked) at the deepest zoom it reaches, as one picture, then crop and scale it each frame with sub-pixel precision (in a browser build: move one layer with a CSS transform). `styles/daylight-desktop/kit/preview.py` shows how.
- A cursor or icon rim is the shape grown outwards, never a thick stroked outline (that leaves spikes and stray lines).
- Check: two frames 0.4 s apart on a settled text screen are identical in the text area; on every push in, 8 frames in a row cropped on the same words grow smoothly with no letter jumping back, thinning or thickening; the cursor looks clean at full size. Any shake is fixed before delivery.

## Video types

Every style lists which of these types it makes, in its "Video type and assets" section. Use these names only; add a new type here first if a style needs one.

| Type | What it is | Assets it usually needs from the person |
| --- | --- | --- |
| Promo | Sells a product, offer or launch | Product screenshots or product photos, at least one per shot that shows the product; logo |
| Product demo | Walks through how a product works, step by step | A screenshot or screen recording of every step shown; logo |
| Explainer | Teaches an idea or how something works, including tutorials | None. Screenshots only if they choose to show their own product |
| Thought leadership | Makes an argument or shares a point of view, often from a blog post | None; the source link if there is one |
| Social short | One quick point for Shorts, Reels or TikTok | None. Screenshots only if they choose to show their own product |
| Testimonial | A customer's story and results | The customer's exact quote, their name and company, the result figures, and their permission to use them |

The style's own table decides what is required for that style; this table is only the usual case.

## Real product or general vibe

Some styles are built around product screens. Whether the person must send screenshots depends on the type of video they picked:

- **Promo, product demo and testimonial: real assets are required.** These videos sell or show a real product or customer, so they need the real screenshots, photos, quotes and figures the style's table lists. There is no general-vibe option for them.
- **Explainer (including tutorials), thought leadership and social short: the person chooses.** If the style shows screens, ask one question in stage 1: "Do you want to show your own product, or just the general vibe of this style?"
  - **Their own product:** ask for the screenshots the style's table lists as optional for that type, and check them like any other asset.
  - **General vibe:** ask for no screenshots. Every shot that would show a product screen shows a generic screen instead: an unbranded interface built in code (blocks, bars, plain labels such as "Dashboard" or "Step 1") in the style's look, or the style's own non-screen visuals. It must not look like any real product, theirs or anyone else's, and never carries a real company's name or logo.

Each style's "Video type and assets" section has a "General vibe" line saying which of its types allow it and what replaces the screens.

## Presenter (face) styles

Some styles put a presenter on screen: the person's own HeyGen digital twin talking to camera. Two extra rules apply to them:

- **The face share is the person's choice.** Ask it in stage 1 (question 6). The default recommendation is about 20%, in short spots at the start, middle and end, because the face is the most expensive part of the video. Never render more face than they picked. Put the first spot in the first 15 seconds and leave the face the moment speech ends.
- **Say when a style needs screens.** Many presenter styles cut between the face and screen recordings. If a style is screen-share heavy, its "Presenter" section says so, and stage 1 tells the person that it performs best with their screen recordings or screenshots.

The style's `VIDEO.md` has a "Presenter" section with the face share choices, where the spots go, and whether it is screen-share heavy.

## Checking the assets

Asking for assets is not a one-off. Check what you have against what the video needs three times: when they send the assets (stage 1), when the script is split into shots (stage 4), and before the build (stage 6). Each time:

1. Count them against the style's table and the shots: for example, one screenshot for every shot that shows the product.
2. Open each one. Check it is the kind asked for, readable, and big enough (at least the video's short side, usually 1080 px, unless the style says otherwise).
3. If anything is short, tell them exactly what is missing and for which shot ("Shot 4 shows the pricing page, and I have no screenshot of it"), ask for it, and wait. Offer to cut or rewrite that shot if they would rather not send more.

Never fill a gap with a made-up copy of their product's screens, a stock photo or another company's product. In general-vibe mode the generic, unbranded screens are not a gap: they are the plan the person chose.
