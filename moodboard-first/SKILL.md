---
name: moodboard-first
description: Turns a brief and a moodboard into a consistent design in Figma, without the generic AI look and without invented content. Use it whenever someone wants to design or restyle a screen, landing page, social post, poster, deck or brand visual, shares inspiration images or a moodboard, asks to keep several designs consistent, or says a design "looks AI", "looks generic" or "doesn't match the others", even if they never mention a moodboard.
---

# Moodboard first

When a design is missing information, AI fills the gap with the most common answer it knows. That is why AI designs look alike, and why screen 2 doesn't match screen 1. This skill closes the gaps first: a brief, a moodboard with one clear direction, and one written file that every design follows.

The person may be new to working with AI. Use plain words, ask few questions at a time, and say what you need next.

## 1. Get the brief

You need to know:

- who the client is and what they do
- who will look at this design
- what to make, and at what size
- the one thing people should understand or do
- what already exists: logo, fonts, colours, real text, a Figma file
- where images can come from: the client's photos, their own, or only Figma

Read everything the person gave you first, then ask only for what is missing, in one message.

## 2. Read the moodboard

Ask for 5 to 10 images if there are none. The moodboard is the person's taste, and it is the part you cannot guess. If they don't have one, help them look: suggest three directions in words, with what to search for, and let them bring the images back.

Open every image, then answer:

1. **What do they share?** Name it in one sentence a stranger could picture: "Quiet black and white photography, one large serif, a lot of empty paper."
2. **Which images don't belong?** Say which and why. A good moodboard shows its direction at a glance.
3. **Is there more than one direction?** If so, describe each one and ask the person to choose. Mixing two directions gives an average of both.

Recommend a direction the person can make with what they have. If the moodboard is full of 3D renders and they only have Figma, keep its colours, light and composition, and say what will change.

Show this reading and wait for a yes before you design.

Take principles from the images (contrast, density, type, light, framing). Don't copy someone's layout, illustration or logo.

## 3. Write DESIGN.md

Fill in [assets/DESIGN-template.md](assets/DESIGN-template.md) and save it with the project. If you can't save files, give it to the person to keep and paste into the next conversation.

Mark where each choice comes from: `given` (the client's brand), `seen` (the moodboard) or `proposed` (your idea, to be approved). This shows the person exactly what you made up.

## 4. Design one piece, then the rest

Read DESIGN.md again before every design, including the tenth one. Memory drifts; the file doesn't.

Make one screen or visual first and get it approved. It becomes the reference for the others, and a wrong direction costs one screen instead of ten. Once it is approved, update DESIGN.md with the exact sizes and values you ended up using.

Use only what DESIGN.md contains. If a design needs a new colour, size or component, propose it, add it to the file once approved, then use it.

In Figma:

- Look for existing components, styles and variables first, and reuse them.
- Create text styles and colour variables from DESIGN.md, then apply them, so that one change updates everything.
- Set the line height on every text style. "Auto" is rarely right for large titles.
- Check that the chosen font is available. If it isn't, ask; don't swap it silently.

If Figma isn't connected, say so and let the person choose: connect it, get exact values to build by hand, or get an image made with code, which won't have Figma layers.

### Choose the main image early

The main image often decides whether a design works. It doesn't need an image generator. Use the first of these that fits the direction:

1. **The client's images**: photos, product screens, illustrations.
2. **The person's own**: a phone photo, a scan, a drawing. A tight crop can make an ordinary photo strong.
3. **A free image** whose licence allows this use. Tell the person what to search for, let them choose, and note the source.
4. **Shapes made in Figma**: circles, gradients, blur, a grid of squares. Suggest the subject with a few large forms, and crop it. A frog can be seven ellipses: back, head, eye bump, throat, thigh and a sharp two-part eye. Don't draw details such as hands, faces or feathers: they usually come out clumsy.
5. **Type alone**: one large title and empty space.

If the person already uses an image generator, it is one more option: write the prompt from DESIGN.md and use the first approved image as the style reference for the next ones. Never build a direction on a tool they don't have.

Look closely at any image before you use it. Generated ones often contain mistakes: extra fingers, fake text, a cricket singing with its mouth.

Keep to one strong idea per design. Textures, 3D letters and shadows added on top make it heavier, not better.

### Never invent facts

Use the client's real words, numbers, names and logos. When something is missing, design without it if you can. If the layout needs it, as an event needs its date, put a short placeholder such as `[date]` in its place. Either way, list what is missing in your message. Never make up a statistic, a testimonial, a partner or a feature, and never redraw a logo: a believable fake can end up published.

### Avoid the AI look

These give it away fastest:

- **A small label above the title**, especially in spaced-out capitals. Start with the title.
- **Filler words**: taglines, tags, fake dates, "01 / 03", version numbers. If removing a text loses no information, remove it.
- **Flat little pills** around words. Keep them for real tags, filters and statuses.
- **Something in all four corners** of the image. Leave corners empty unless the content needs them.
- **The same font every time.** Choose from the moodboard, and be able to say why.
- **Loose line spacing on big titles.** The larger the text, the tighter the lines.

Read [references/ai-look.md](references/ai-look.md) before the first design and again when checking. The brief wins over this list: if the client's brand really uses pills, use pills. The moodboard wins only for what makes its direction. A pill or a corner mark in one image is a detail of that image, not a reason to use it.

## 5. Check before showing

Look at an image of the result, not only at the layers. Then check:

1. **Moodboard**: placed next to the images, would it belong?
2. **DESIGN.md**: is every colour, font, size, line height, spacing and radius in the file?
3. **Facts**: did every word and number come from the person?
4. **AI look**: is anything from the list there without a reason?
5. **Other pieces**: side by side, do they look made by the same hand?
6. **Reading**: at phone size, is every text easy to read against its background?

Fix what fails and look again. Then show the design with a short note: what you fixed, what is still `proposed`, and what the client must provide. If you couldn't check something, say so.

When the person corrects you, fix it and add the rule to "Corrections" in DESIGN.md, so they never have to say it twice.
