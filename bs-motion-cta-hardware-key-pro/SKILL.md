---
name: bs-motion-cta-hardware-key-pro
description: "Produce the Living Wordmark motion graphic. A hardware device rises onto a reflective floor in front of a giant word whose letters are windows onto moving textures, and two light sweeps swap the texture and finish before a tagline lands. Use the correct product name and actual available finishes. Reveal material changes within the word shape without altering its letters. Use for the requested action or for material wordmark, finish options."
---

# Living Wordmark

A hardware device rises onto a reflective floor in front of a giant word whose letters are windows onto moving textures, and two light sweeps swap the texture and finish before a tagline lands.

## What to preserve

Use the correct product name and actual available finishes. Reveal material changes within the word shape without altering its letters.

The word is a row of standing slabs whose faces look into moving material. The slabs climb out of a wet floor, the device pushes up between them and wedges the two halves apart. Two passes of light change the material, and each slab hops as the light reaches it. The promise is laid on the wet floor last.

Remove punctuation at the end of each final display line, including questions, translated captions and calls to action. Keep internal punctuation, amounts, units, URLs and the unedited source intact. Recheck the actual line breaks in both aspects.

## Visual beat

Watch for the moment described as “reflection reveals the last edge”. Match it to the corresponding action in the supplied material. Keep the final subject sharp through the reading pause.

On a ruled surface, the light moves near the outer edges. Its reference cue is at 57% of the shot, about 4.22 seconds at native speed. Check the actual source at contact and the time left to read. Preserve a clean field when the subject needs it.

## Bind the creator’s content

Run `node scripts/create.mjs --schema` from this skill directory. Read the field definitions before building. Use the creator’s approved words, units and local assets. Strip out all example claims. If a required part is unavailable, identify the missing item before using the shot.

Supply `big-word`, `product-name`, `finish-1`, `finish-2`, `finish-3`, `tagline`, `chip-1`, `chip-2` in `content.json`. A dotted key names a field inside its parent object.

Visible on request only, `chip-3`. Omit unused detail so the action keeps its original reading order.

## Source material

Match the active source slots `device`, `texture-cloud`, `texture-cloud`, `texture-storm`, `texture-storm`, `texture-strata`, `texture-strata`. Check conditional and repeated slots against the actual records.

Use `--images files.json` with slot names as keys and file paths as values. Paths are absolute or relative to the JSON file. Match the original source type. Review every crop at its closest zoom.

Visible footage can enter with the reveal. At the native duration use `texture-cloud` at 2.2s, `texture-storm` at 4.1s. Bind only slots present in this framing.

A short take plays once and holds. To change a bound video, pass `--clips cuts.json` with a per-slot instruction. Use seconds for `start` in the finished composition and `offset` in the source. Keep `rate` at 1 for speech, measurements and product evidence. Check the frame just before the cut and the reading hold.

## Frame and export

At native speed the action lasts 7.4 seconds. Use `16:9`, `9:16`, `4:3`, `3:4`. Review the main subject and the longest label after changing aspect. Maintain the original action and the intended reading order.

Use the selected style for the entire shot. Night Elf (`pitch-neon-lime`) is the dark default. Use `--style light` for Frosted White. All 16 looks are in `references/styles-16.json`. The default setting uses `plain`. Keep `--background auto` unless an explicit surface improves legibility. Check available overrides with `--schema`.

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
