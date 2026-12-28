---
name: bs-motion-chapter-label-stack
description: "Produce the Chapter Label Stack motion graphic. A chapter pill, a big headline and a short subtitle stack in the center to open a new section. Stack the section label, main point and supporting line in their original reading order. Preserve the final line break. Use for the requested action or for chapter subtitle, section heading."
---

# Chapter Label Stack

A chapter pill, a big headline and a short subtitle stack in the center to open a new section.

## What to preserve

Stack the section label, main point and supporting line in their original reading order. Preserve the final line break.

The words act out two speeds. Fire the first half in and let it land crooked, then set the second half letter by letter into its outline without any bounce. A steel rule carries the line and fills the foot of the frame. The chapter plate overshoots along its edge and returns at the pace of the letters. The last letter pulls the whole line straight, and only then does the subtitle rise on the face of the rule.

Remove punctuation at the end of each final display line, including questions, translated captions and calls to action. Keep internal punctuation, amounts, units, URLs and the unedited source intact. Recheck the actual line breaks in both aspects.

## Visual beat

Watch for the moment described as “subheading clears the chapter mark”. Match it to the corresponding action in the supplied material. Keep the final subject sharp through the reading pause.

On a ruled surface, the light moves downward. Its reference cue is at 60% of the shot, about 4.08 seconds at native speed. Check the actual source at contact and the time left to read. Preserve a clean field when the subject needs it.

## Bind the creator’s content

Run `node scripts/create.mjs --schema` from this skill directory. Read the field definitions before building. Use the creator’s approved words, units and local assets. Strip out all example claims. If a required part is unavailable, identify the missing item before using the shot.

Supply `chapter`, `title`, `subtitle` in `content.json`. A dotted key names a field inside its parent object.

## Frame and export

At native speed the action lasts 6.8 seconds. Use `16:9`, `9:16`, `4:3`, `3:4`. Review the main subject and the longest label after changing aspect. Maintain the original action and the intended reading order.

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
