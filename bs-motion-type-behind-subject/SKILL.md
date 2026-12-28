---
name: bs-motion-type-behind-subject
description: "Produce the Title Behind Subject motion graphic. A huge title punches out from behind the presenter's head. Use it to stamp one short phrase. Use matching footage and alpha. Preserve manually chosen line breaks and keep a single product name intact on one side. Use for the requested action or for behind the subject, masked title."
---

# Title Behind Subject

A huge title punches out from behind the presenter's head. Use it to stamp one short phrase.

## What to preserve

Use matching footage and alpha. Preserve manually chosen line breaks and keep a single product name intact on one side.

Build the title as a wall behind the speaker. Heave the letters up from below the shoulders one at a time and let each fall onto its line. The last line comes up on a full-width slab, and its impact makes the earlier letters jump. Lean the take in after that, with the wall moving less than the body. Honor a manual line break or breakAfter, and check the cutout edge during the push.

Remove punctuation at the end of each final display line, including questions, translated captions and calls to action. Keep internal punctuation, amounts, units, URLs and the unedited source intact. Recheck the actual line breaks in both aspects.

## Visual beat

Watch for the moment described as “title clears the silhouette”. Match it to the corresponding action in the supplied material. Keep the final subject sharp through the reading pause.

On a ruled surface, the light moves near the outer edges. Its reference cue is at 60% of the shot, about 4.08 seconds at native speed. Check the actual source at contact and the time left to read. Preserve a clean field when the subject needs it.

Match the alpha matte to the speaker. breakAfter is a manual line-break override.

## Bind the creator’s content

Run `node scripts/create.mjs --schema` from this skill directory. Read the field definitions before building. Use the creator’s approved words, units and local assets. Strip out all example claims. If a required part is unavailable, identify the missing item before using the shot.

Supply `title` in `content.json`. A dotted key names a field inside its parent object.

Additional controls include `breakAfter`. Use the example only to check the shape.

## Source material

Use `--media` with the actual presenter in this passage. Keep the face legible and coordinate the action with the recorded speech.

Keep the original take and its alpha video registered at the same size, crop and time. Pass `--matte cutout.webm` to use a ready alpha layer. Automatic matting can fetch a model. For an offline run use a local cutout or a supported `--matte off` front-layer treatment.

A short take plays once and holds. To change a bound video, pass `--clips cuts.json` with a per-slot instruction. Use seconds for `start` in the finished composition and `offset` in the source. Keep `rate` at 1 for speech, measurements and product evidence. Check the frame just before the cut and the reading hold.

## Frame and export

At native speed the action lasts 6.8 seconds. Use `16:9`, `9:16`, `4:3`, `3:4`. Review the main subject and the longest label after changing aspect. Maintain the original action and the intended reading order.

Use the selected style for the entire shot. Night Elf (`pitch-neon-lime`) is the dark default. Use `--style light` for Frosted White. All 16 looks are in `references/styles-16.json`. The default setting uses `plain`. Keep `--background auto` unless an explicit surface improves legibility. Check available overrides with `--schema`.

Use Node.js 22 or later and FFmpeg with ffprobe. Run from this directory. Replace file names with the provided sources.

```bash
node scripts/create.mjs --authored --data content.json --media take.mp4 --matte cutout.webm --out shot --aspect 16:9 --resolution 4k
node scripts/demo-player.mjs --authored --data content.json --media take.mp4 --matte cutout.webm --out proof.html
```

The first command builds a local editable project. Add `--duration` only to match a spoken cue. Check the last hold when shortening the shot. Add `--render` for `output.mp4` with HyperFrames 0.8.30. The renderer uses npx, which can fetch missing packages. For offline rendering use an already installed CLI on the project. The proof embeds the supplied files for local review.

Check the original wording, source order and actual video frames before, during and after the handoff. Scrub back through the active moment. Return the editable project and verified export. Mention any fallback in the handoff.
---

## Part of Skillry · Skillry Motion

This standalone Skill is one of **20 free MIT-licensed Skillry Motion shots** from **[yihui-dev/skillry-skills](https://github.com/yihui-dev/skillry-skills)** (out of **505 shots across 16 visual styles** in the complete **[Skillry Motion](https://skillry.dev/motion-skill)** library).

- **Browse all 505 Skillry Motion shots**: https://skillry.dev/motion-skill
- **Explore 1,000+ curated creative Agent Skills**: https://skillry.dev/skills
- **Install via Skillry MCP**: `npx --yes skillry-cli@latest mcp`
