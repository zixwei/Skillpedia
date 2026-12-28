---
name: bs-motion-comparison-feature-matrix
description: "Produce the Feature Matrix Reveal motion graphic. Two options side by side. Each row names a dimension, then both values land on one line. Compare equivalent fields across actual options. Keep prices, seats and setup durations in separate rows and choose emphasis from the script. Use for the requested action or for compare plans, feature matrix."
---

# Feature Matrix Reveal

Two options side by side. Each row names a dimension, then both values land on one line.

## What to preserve

Compare equivalent fields across actual options. Keep prices, seats and setup durations in separate rows and choose emphasis from the script.

Two walls slam together under the option names, then split into rows with the dimensions standing between them. In every row both values rush in, crush the word and bounce back, and the side set by accentOption ends further forward each time before it shoves the whole front. Use accentOption 0 or 1 to follow the brief, or -1 for a neutral matrix with an even front.

Remove punctuation at the end of each final display line, including questions, translated captions and calls to action. Keep internal punctuation, amounts, units, URLs and the unedited source intact. Recheck the actual line breaks in both aspects.

## Visual beat

Watch for the moment described as “selected feature remains”. Match it to the corresponding action in the supplied material. Keep the final subject sharp through the reading pause.

On a ruled surface, the light moves toward the center. Its reference cue is at 54% of the shot, about 4.32 seconds at native speed. Check the actual source at contact and the time left to read. Preserve a clean field when the subject needs it.

## Bind the creator’s content

Run `node scripts/create.mjs --schema` from this skill directory. Read the field definitions before building. Use the creator’s approved words, units and local assets. Strip out all example claims. If a required part is unavailable, identify the missing item before using the shot.

Supply `options`, `rows` in `content.json`. A dotted key names a field inside its parent object.

Additional controls include `compareLabel`, `accentOption`, `optionLabels`. Use the example only to check the shape.

## Frame and export

At native speed the action lasts 8 seconds. Use `16:9`, `9:16`, `4:3`, `3:4`. Review the main subject and the longest label after changing aspect. Maintain the original action and the intended reading order.

Use the selected style for the entire shot. Night Elf (`pitch-neon-lime`) is the dark default. Use `--style light` for Frosted White. All 16 looks are in `references/styles-16.json`. The default setting uses `plain`. Keep `--background auto` unless an explicit surface improves legibility. Check available overrides with `--schema`.

Use Node.js 22 or later and FFmpeg with ffprobe. Run from this directory. Replace file names with the provided sources.

```bash
node scripts/create.mjs --authored --data content.json --out shot --aspect 16:9 --resolution 4k
node scripts/demo-player.mjs --authored --data content.json --out proof.html
```

The first command builds a local editable project. Add `--duration` only to match a spoken cue. Check the last hold when shortening the shot. Add `--render` for `output.mp4` with HyperFrames 0.8.30. The renderer uses npx, which can fetch missing packages. For offline rendering use an already installed CLI on the project. The proof embeds the supplied files for local review.

Check the original wording, source order and actual video frames before, during and after the handoff. Scrub back through the active moment. Return the editable project and verified export. Mention any fallback in the handoff.
---

## Part of Skillry · Skillry Motion

This standalone Skill is one of **20 free MIT-licensed Skillry Motion shots** from **[yihui-dev/skillry-skills](https://github.com/yihui-dev/skillry-skills)** (out of **505 shots across 16 visual styles** in the complete **[Skillry Motion](https://skillry.dev/motion-skill)** library).

- **Browse all 505 Skillry Motion shots**: https://skillry.dev/motion-skill
- **Explore 1,000+ curated creative Agent Skills**: https://skillry.dev/skills
- **Install via Skillry MCP**: `npx --yes skillry-cli@latest mcp`
