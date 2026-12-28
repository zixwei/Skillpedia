---
name: bs-motion-aerial-year-pill-stamp
description: "Produce the Year Pill Era Ruler motion graphic. A black pill counts up to a year over full-frame footage, with an era ruler, for documentary time stamps. Travel between two specified years. Keep tick labels and the moving year synchronized even when the sequence runs backwards. Use for the requested action or for year by year, over the years."
---

# Year Pill Era Ruler

A black pill counts up to a year over full-frame footage, with an era ruler, for documentary time stamps.

## What to preserve

Travel between two specified years. Keep tick labels and the moving year synchronized even when the sequence runs backwards.

Set the year across the whole sky and roll it with one value that also drives the ruler. Brake both hard under the fixed mark, then draw the ruler back until the full era is in frame. The caption stays quiet: no strike, only a slow arrival.

Remove punctuation at the end of each final display line, including questions, translated captions and calls to action. Keep internal punctuation, amounts, units, URLs and the unedited source intact. Recheck the actual line breaks in both aspects.

## Visual beat

Watch for the moment described as “target year reaches the notch”. Match it to the corresponding action in the supplied material. Keep the final subject sharp through the reading pause.

On a ruled surface, the light moves left to right. Its reference cue is at 58% of the shot, about 3.48 seconds at native speed. Check the actual source at contact and the time left to read. Preserve a clean field when the subject needs it.

## Bind the creator’s content

Run `node scripts/create.mjs --schema` from this skill directory. Read the field definitions before building. Use the creator’s approved words, units and local assets. Strip out all example claims. If a required part is unavailable, identify the missing item before using the shot.

Supply `startYear`, `targetYear`, `coordTag`, `archiveTag`, `spanStart`, `spanEnd`, `caption` in `content.json`. A dotted key names a field inside its parent object.

## Source material

Supply the source take in `--media` or its still in `--poster`. Reframe the original subject for the requested aspect.

A short take plays once and holds. To change a bound video, pass `--clips cuts.json` with a per-slot instruction. Use seconds for `start` in the finished composition and `offset` in the source. Keep `rate` at 1 for speech, measurements and product evidence. Check the frame just before the cut and the reading hold.

## Frame and export

At native speed the action lasts 6 seconds. Use `16:9`, `9:16`, `4:3`, `3:4`. Review the main subject and the longest label after changing aspect. Maintain the original action and the intended reading order.

Use the selected style for the entire shot. Night Elf (`pitch-neon-lime`) is the dark default. Use `--style light` for Frosted White. All 16 looks are in `references/styles-16.json`. The default setting uses `plain`. Keep `--background auto` unless an explicit surface improves legibility. Check available overrides with `--schema`.

Use Node.js 22 or later and FFmpeg with ffprobe. Run from this directory. Replace file names with the provided sources.

```bash
node scripts/create.mjs --authored --data content.json --media take.mp4 --out shot --aspect 16:9 --resolution 4k
node scripts/demo-player.mjs --authored --data content.json --media take.mp4 --out proof.html
```

The first command builds a local editable project. Add `--duration` only to match a spoken cue. Check the last hold when shortening the shot. Add `--render` for `output.mp4` with HyperFrames 0.8.30. The renderer uses npx, which can fetch missing packages. For offline rendering use an already installed CLI on the project. The proof embeds the supplied files for local review.

Check the original wording, source order and actual video frames before, during and after the handoff. Scrub back through the active moment. Return the editable project and verified export. Mention any fallback in the handoff.
---

## Part of Skillry · Skillry Motion

This standalone Skill is one of **20 free MIT-licensed Skillry Motion shots** from **[yihui-dev/skillry-skills](https://github.com/yihui-dev/skillry-skills)** (out of **505 shots across 16 visual styles** in the complete **[Skillry Motion](https://skillry.dev/motion-skill)** library).

- **Browse all 505 Skillry Motion shots**: https://skillry.dev/motion-skill
- **Explore 1,000+ curated creative Agent Skills**: https://skillry.dev/skills
- **Install via Skillry MCP**: `npx --yes skillry-cli@latest mcp`
