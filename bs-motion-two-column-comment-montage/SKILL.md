---
name: bs-motion-two-column-comment-montage
description: "Produce the Two-Column Comment Wall motion graphic. Short viewer comments stack into two offset columns while the total comment count climbs above them. Keep each response, account and reaction count together. Preserve reading order when the two columns collapse. Use for the requested action or for comment wall, comment section."
---

# Two-Column Comment Wall

Short viewer comments stack into two offset columns while the total comment count climbs above them.

## What to preserve

Keep each response, account and reaction count together. Preserve reading order when the two columns collapse.

Open on the wall in motion: two columns run past each other at an angle while the total rolls in front. When the columns brake, the wall turns to face the camera and every supplied comment can be read. The featured comments then step out of their own places in the wall and grow, with real faces.

Remove punctuation at the end of each final display line, including questions, translated captions and calls to action. Keep internal punctuation, amounts, units, URLs and the unedited source intact. Recheck the actual line breaks in both aspects.

## Visual beat

Watch for the moment described as “both columns become legible”. Match it to the corresponding action in the supplied material. Keep the final subject sharp through the reading pause.

On a ruled surface, the light moves on paired edges. Its reference cue is at 60% of the shot, about 3.96 seconds at native speed. Check the actual source at contact and the time left to read. Preserve a clean field when the subject needs it.

Use av0 onward in displayed comment order. Initials appear where no portrait is supplied. Mark up to two comments as featured. When a face is off center, set positions such as {"av4":57} as a percentage of the source width.

## Bind the creator’s content

Run `node scripts/create.mjs --schema` from this skill directory. Read the field definitions before building. Use the creator’s approved words, units and local assets. Strip out all example claims. If a required part is unavailable, identify the missing item before using the shot.

Supply `badge`, `comments` in `content.json`. A dotted key names a field inside its parent object.

Keep `comments` at 1 to 6 entries. Split a longer passage at a meaningful break.

Pair each supplied `comments` entry with its matching key from `av0` through `av11` where required. Preserve the source order.

Additional controls include `positions`. Use the example only to check the shape.

## Source material

Optional media keys include `av0`, `av4`, `av1`, `av2`, `av3`, `av5`, `av6`, `av7`, `av8`, `av9`, `av10`, `av11`.

Use `--images files.json` with slot names as keys and file paths as values. Paths are absolute or relative to the JSON file. Match the original source type. Review every crop at its closest zoom.

A short take plays once and holds. To change a bound video, pass `--clips cuts.json` with a per-slot instruction. Use seconds for `start` in the finished composition and `offset` in the source. Keep `rate` at 1 for speech, measurements and product evidence. Check the frame just before the cut and the reading hold.

## Frame and export

At native speed the action lasts 6.6 seconds. Use `16:9`, `9:16`, `4:3`, `3:4`. Review the main subject and the longest label after changing aspect. Maintain the original action and the intended reading order.

Use the selected style for the entire shot. Night Elf (`pitch-neon-lime`) is the dark default. Use `--style light` for Frosted White. All 16 looks are in `references/styles-16.json`. The default setting uses `glass`. Keep `--background auto` unless an explicit surface improves legibility. Check available overrides with `--schema`.

Use Node.js 22 or later and FFmpeg with ffprobe. Run from this directory. Replace file names with the provided sources.

```bash
node scripts/create.mjs --authored --data content.json --images files.json --out shot --aspect 16:9 --resolution 4k
node scripts/demo-player.mjs --authored --data content.json --images files.json --out proof.html
```

The first command builds a local editable project. Add `--duration` only to match a spoken cue. Check the last hold when shortening the shot. Add `--render` for `output.mp4` with HyperFrames 0.8.30. The renderer uses npx, which can fetch missing packages. For offline rendering use an already installed CLI on the project. The proof embeds the supplied files for local review.

Check the original wording, source order and actual video frames before, during and after the handoff. Scrub back through the active moment. Return the editable project and verified export. Mention any fallback in the handoff.
---

## Part of Skillry · Skillry Motion

This standalone Skill is one of **20 free MIT-licensed Skillry Motion shots** from **[yihui-dev/skillry-skills](https://github.com/yihui-dev/skillry-skills)** (out of **505 shots across 16 visual styles** in the complete **[Skillry Motion](https://skillry.dev/motion-skill)** library).

- **Browse all 505 Skillry Motion shots**: https://skillry.dev/motion-skill
- **Explore 1,000+ curated creative Agent Skills**: https://skillry.dev/skills
- **Install via Skillry MCP**: `npx --yes skillry-cli@latest mcp`
