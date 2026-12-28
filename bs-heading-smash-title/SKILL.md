---
name: bs-heading-smash-title
description: "Produce the Smash Title motion graphic. Slide a glowing title over the presenter with motion blur, then smash to black where it multiplies and recenters. Bring down the actual title on the strongest beat. Keep the supporting caption readable after the impact has passed. Use for the requested action or for smash title, impact title."
---

# Smash Title

Slide a glowing title over the presenter with motion blur, then smash to black where it multiplies and recenters.

## What to preserve

Bring down the actual title on the strongest beat. Keep the supporting caption readable after the impact has passed.

Hurl the title across the speaker with real blur, let it drift, then run it at the lens. Cut to black on contact and stand the title there three times, out of register, before the outer two slam into the middle one. The second line has no motion: each word is simply there on its beat.

Remove punctuation at the end of each final display line, including questions, translated captions and calls to action. Keep internal punctuation, amounts, units, URLs and the unedited source intact. Recheck the actual line breaks in both aspects.

## Visual beat

Watch for the moment described as “headline hits its hold”. Match it to the corresponding action in the supplied material. Keep the final subject sharp through the reading pause.

On a ruled surface, the light moves in a slow pulse. Its reference cue is at 50% of the shot, about 2.25 seconds at native speed. Check the actual source at contact and the time left to read. Preserve a clean field when the subject needs it.

Keep the title short enough for a three-column lockup. The caption appears in the last beat.

## Bind the creator’s content

Run `node scripts/create.mjs --schema` from this skill directory. Read the field definitions before building. Use the creator’s approved words, units and local assets. Strip out all example claims. If a required part is unavailable, identify the missing item before using the shot.

Supply `title`, `caption` in `content.json`. A dotted key names a field inside its parent object.

## Source material

Use `--media` with the actual presenter in this passage. Keep the face legible and coordinate the action with the recorded speech.

A short take plays once and holds. To change a bound video, pass `--clips cuts.json` with a per-slot instruction. Use seconds for `start` in the finished composition and `offset` in the source. Keep `rate` at 1 for speech, measurements and product evidence. Check the frame just before the cut and the reading hold.

## Frame and export

At native speed the action lasts 4.5 seconds. Use `16:9`, `9:16`, `4:3`, `3:4`. Review the main subject and the longest label after changing aspect. Maintain the original action and the intended reading order.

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
