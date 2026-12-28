---
name: bs-motion-aroll-grid-dock-dual-bars
description: "Produce the Presenter Grid Dock Bars motion graphic. A gridded dock slides up under the presenter while two bars compare a pair of numbers. Bring measured bars into a speaker shot. Reframe the face inside the remaining video above the rising chart. Use for the requested action or for chart below the speaker, chart under."
---

# Presenter Grid Dock Bars

A gridded dock slides up under the presenter while two bars compare a pair of numbers.

## What to preserve

Bring measured bars into a speaker shot. Reframe the face inside the remaining video above the rising chart.

Two tracks cross the frame in front of the speaker's chest and race on one shared scale. Both run together, the smaller value stops, the larger keeps going and the scale stretches with it. The figure rides the front end of its bar. Stamp the supplied difference into the gap last. Never give the shorter bar a false minimum.

Remove punctuation at the end of each final display line, including questions, translated captions and calls to action. Keep internal punctuation, amounts, units, URLs and the unedited source intact. Recheck the actual line breaks in both aspects.

## Visual beat

Watch for the moment described as “speaker makes space for the comparison”. Match it to the corresponding action in the supplied material. Keep the final subject sharp through the reading pause.

On a ruled surface, the light moves left to right in landscape and downward in portrait. Its reference cue is at 62% of the shot, about 3.84 seconds at native speed. Check the actual source at contact and the time left to read. Preserve a clean field when the subject needs it.

## Bind the creator’s content

Run `node scripts/create.mjs --schema` from this skill directory. Read the field definitions before building. Use the creator’s approved words, units and local assets. Strip out all example claims. If a required part is unavailable, identify the missing item before using the shot.

Supply `kicker`, `deltaBadge`, `bars` in `content.json`. A dotted key names a field inside its parent object.

Keep `bars` at 1 to 2 entries. Split a longer passage at a meaningful break.

## Source material

Use `--media` with the actual presenter in this passage. Keep the face legible and coordinate the action with the recorded speech.

A short take plays once and holds. To change a bound video, pass `--clips cuts.json` with a per-slot instruction. Use seconds for `start` in the finished composition and `offset` in the source. Keep `rate` at 1 for speech, measurements and product evidence. Check the frame just before the cut and the reading hold.

## Frame and export

At native speed the action lasts 6.2 seconds. Use `16:9`, `9:16`, `4:3`, `3:4`. Review the main subject and the longest label after changing aspect. Maintain the original action and the intended reading order.

Use the selected style for the entire shot. Night Elf (`pitch-neon-lime`) is the dark default. Use `--style light` for Frosted White. All 16 looks are in `references/styles-16.json`. The default setting uses `grid`. Keep `--background auto` unless an explicit surface improves legibility. Check available overrides with `--schema`.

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
