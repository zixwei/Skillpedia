---
name: bs-motion-stacked-column-share-shift
description: "Produce the Share Shift Stacked Columns motion graphic. Stacked 100% columns show how shares move between a few groups over time. Use the same category ordering in every period. The end label belongs to the final column and the named series. Use for the requested action or for share shift, market share over time."
---

# Share Shift Stacked Columns

Stacked 100% columns show how shares move between a few groups over time.

## What to preserve

Use the same category ordering in every period. The end label belongs to the final column and the named series.

Stand the columns edge to edge and put the winning series on the floor of each one, so its shares read as a flight of stairs. The camera climbs one landing per period. When the last column is reached it pushes the others aside and carries its figure as the largest thing in the frame. All heights are true shares of one hundred percent. The other series stay in quiet tones and are named once, where they had the most room.

Remove punctuation at the end of each final display line, including questions, translated captions and calls to action. Keep internal punctuation, amounts, units, URLs and the unedited source intact. Recheck the actual line breaks in both aspects.

## Visual beat

Watch for the moment described as “shares change sides”. Match it to the corresponding action in the supplied material. Keep the final subject sharp through the reading pause.

On a ruled surface, the light moves left to right in landscape and downward in portrait. Its reference cue is at 60% of the shot, about 4.20 seconds at native speed. Check the actual source at contact and the time left to read. Preserve a clean field when the subject needs it.

## Bind the creator’s content

Run `node scripts/create.mjs --schema` from this skill directory. Read the field definitions before building. Use the creator’s approved words, units and local assets. Strip out all example claims. If a required part is unavailable, identify the missing item before using the shot.

Supply `title`, `series`, `years`, `callout` in `content.json`. A dotted key names a field inside its parent object.

Keep `series` at 1 to 4 entries and `years` at 1 to 8 entries. Split a longer passage at a meaningful break.

## Frame and export

At native speed the action lasts 7 seconds. Use `16:9`, `9:16`, `4:3`, `3:4`. Review the main subject and the longest label after changing aspect. Maintain the original action and the intended reading order.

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
