---
name: anime-character-in-code
description: How to build a stylised anime or cel-shaded 3D character in code, in any engine (three.js, Unity, Godot, Unreal, Blender scripts, Clay) - getting and measuring reference drawings, headless rendering for fast compare-and-adjust loops, toon shading, outline, anime face and eyes, hair, body, clothes, rig, swinging cloth and walk. Use this whenever the user wants an anime, Genshin-style, toon or stylised humanoid (hero, player, NPC, villager), hands over character art to turn into a model, asks how to do any one part of the look (cel shading, outlines, eyes that glisten, hair highlights, a face that works in profile, cloth physics), or wants such a character fixed, even if they only say "make this character" or "make another one like the pilot".
---

# Anime character in code

The method in one line: **measure a drawing, write the measurements down as tables of numbers, compute every part from them, render without a window, lay the render over the drawing, and change the number that is wrong.**

It works because every step can be checked. Judging by impression ("looks close") failed again and again; laying one picture over the other did not.

## What to read

| Page | For |
|---|---|
| [references/iterate.md](references/iterate.md) | Getting reference pictures, measuring them, rendering headless in each engine, the adjust loop. **Read first** |
| [references/shading.md](references/shading.md) | Two-tone light, shade colours, outline, rim, hair bands, baked contact shade, with shader code |
| [references/face.md](references/face.md) | Proportions, eyes drawn in the shader, glisten, blinking, why the face must change shape in profile |
| [references/body.md](references/body.md) | Body, hands, hair, clothes, bone weights, walk, swinging hair and cloth |
| [references/clay.md](references/clay.md) | Only for Clay Engine: beginning from the finished character in this repository, commands, traps |

`scripts/compare.py`, beside this file, measures drawings and overlays renders. It takes pictures from any engine and needs Python with Pillow.

The repository this skill comes from, https://github.com/andrewtdiz/anime-pilot, is a finished character that uses every technique here. Paths are from its root. It is TypeScript with three.js names, so it reads well from any engine:

| Technique | File |
|---|---|
| Two-tone light, outline | `src/player/toon.ts` |
| Eyes, blinking, profile | `src/player/face.ts` |
| Body as a solid, meshing it | `models/figure.ts`, `models/form.ts` |
| Head, hair, coat | `models/head.ts`, `hair.ts`, `coat.ts` |
| Hair bands, prints | `src/player/paint/` |
| Contact shade | `models/shade.ts` |
| Walk, springs, knees | `models/gait.ts`, `src/player/springs.ts`, `knees.ts` |
| Studio for photographs | `tests/studio.ts` |

## The order

Each step is measured from the one before it. A change late in the list is cheap; one at the top is not.

1. **References.** Flat front, side and back of the full body, and a turnaround of the head. Do not start from one pretty perspective picture.
2. **The render loop.** One command that builds, photographs fixed views and compares them, in under a minute. Make it before the model.
3. **Skeleton**, with the joints where the drawing has them.
4. **Bare body** as one solid. Clothes are cut from it or laid on it, so everything fits.
5. **Shader**: flat colour, one tone of shade, outline. Early, because shapes can only be judged in the final look.
6. **Head and face.** Get this accepted before the clothes. It decides whether people like the character.
7. **Hair**, then **clothes**, then small hard things.
8. **Contact shade**, seams and prints.
9. **Walk and idle**, then **springs** for hair and cloth.
10. **The real scene**, with its light and camera.

Always keep a whole figure on screen. Start with a rough version of every part and replace them one by one. A bald head or missing hands is all anyone will see.

## What makes it look anime

- **Drawn, not lit.** Flat colour with one crisp step to shade. No gradients, no realistic skin.
- **Shade has a colour.** Lavender on white cloth, deep blue on black, rosy on skin. Grey shade looks dirty.
- **The face is a drawing on a nearly flat surface.** It stays lit and clean; light never carves it.
- **Eyes carry the character.** Large, layered, darker at the top, with lights that slide as the view moves.
- **Lines of one width** at any distance, dark but tinted by what they surround.
- **Big calm shapes, few details in the right places.** Seams and folds are drawn, not modelled.
- **Nothing hovers and nothing pokes through.** Hair rests on skull and chest, cloth on the body.
- **Never quite still.** Breathing, blinking, hair and cloth that arrive late.

## Working rules

- **Every number has a name and a source** ("half width of the waist, front drawing"). Then "a bit narrower" is one edit.
- **Change one thing per round**, and look at before and after on one sheet.
- **Not sure about a value? Render five of them** side by side and pick.
- **Compare lines and numbers, then ask someone who did not build it.** After an hour your eye accepts anything.
- **Keep the last accepted version** of each part until the new one is better.
- **Match the world.** A realistic figure in a painted world, or the other way round, looks out of place whatever its quality.
- **Make it your own.** A new character gets its own numbers, colours, clothes, name and emblem. Leave logos and lettering in the reference out.
- With sub-agents: fix skeleton, bare body and colours yourself first. Then give one part to each (face, hair, upper body, coat or dress, legs, motion), with the drawings, the scale, the render command and the check list below.

## Before you say it is done

People find each of these within seconds:

| View | Look for |
|---|---|
| Head, every 5-15° all round | squashed or swimming features, black strips, no nose in profile, steps under the chin |
| Sides and back, in the walk and in extreme poses | cloth cutting through, hair or cloth hovering, hollow knees |
| Close on hands, eyes and hems | bad fingers, soft or stepped edges |
| Feet at every key pose, against the real floor | sinking in, floating, snapping on landing, sliding, boots folding |
| Slow orbit in the game's own light and camera | flicker, face lost in haze or shadow, black clothes lost in a dark room |
