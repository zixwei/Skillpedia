---
name: bs-motion-comparison-calculation-roi
description: "Produce the Calculation to Return motion graphic. A quick multiplication counts up to a total, then cost and value bars resolve into a return multiple. Show the arithmetic before comparing cost and value. Preserve refunds, negative returns, decimal amounts and a zero investment edge case. Use for the requested action or for return on investment, return multiple."
---

# Calculation to Return

A quick multiplication counts up to a total, then cost and value bars resolve into a return multiple.

## What to preserve

Show the arithmetic before comparing cost and value. Preserve refunds, negative returns, decimal amounts and a zero investment edge case.

Show the arithmetic with objects. One amount is a disc that copies itself as often as the factor says, and the stack melts into a single column with the total. The cost stands beside it on the same scale and copies itself until both are level, so the number of copies is the return. Display a dash for an undefined multiple and never carry the sample conclusion into a changed calculation.

Remove punctuation at the end of each final display line, including questions, translated captions and calls to action. Keep internal punctuation, amounts, units, URLs and the unedited source intact. Recheck the actual line breaks in both aspects.

## Visual beat

Watch for the moment described as “return overtakes cost”. Match it to the corresponding action in the supplied material. Keep the final subject sharp through the reading pause.

On a ruled surface, the light moves left to right in landscape and downward in portrait. Its reference cue is at 60% of the shot, about 5.40 seconds at native speed. Check the actual source at contact and the time left to read. Preserve a clean field when the subject needs it.

## Bind the creator’s content

Run `node scripts/create.mjs --schema` from this skill directory. Read the field definitions before building. Use the creator’s approved words, units and local assets. Strip out all example claims. If a required part is unavailable, identify the missing item before using the shot.

Supply `unitAmount`, `quantity`, `investment`, `currency`, `labels`, `compareLabels`, `multipleLabel`, `conclusion` in `content.json`. A dotted key names a field inside its parent object.

Additional controls include `formulaHeading`, `returnHeading`. Use the example only to check the shape.

## Frame and export

At native speed the action lasts 9 seconds. Use `16:9`, `9:16`, `4:3`, `3:4`. Review the main subject and the longest label after changing aspect. Maintain the original action and the intended reading order.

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
