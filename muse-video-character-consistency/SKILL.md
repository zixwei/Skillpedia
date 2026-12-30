---
name: muse-video-character-consistency
description: "Anime character consistency for AI video generation — keep the same character identical across shots in Muse Video 2 and other reference-image video models. Locked trait profile, identity anchors in every video prompt, anti-drift negatives, frame-check acceptance. Use for multi-shot anime video, character drift, face changing between clips, or consistent character video prompts."
---

# Anime character consistency for AI video

Video models drift harder than image models: hair color shifts mid-clip,
a braid dissolves by shot two, the hair ornament vanishes. The fix is
structural, not luck. Lock the character once, repeat the lock in every
shot, and check frames before accepting a clip.

## 1. Build the character profile first

Before any prompt, write the profile as fixed fields. Identity traits
only — the things that make viewers say "same girl":

```text
name:        (working name)
hair:        color + style + length        e.g. brown hair, long hair, side braid
eyes:        color + shape                 e.g. blue eyes
ornament:    signature accessory           e.g. white X hair ornament, left side
outfit:      base outfit                   e.g. cream turtleneck sweater, navy pleated skirt
features:    mole / scar / glasses / etc.  e.g. star charm on bag
style:       art style                     e.g. soft anime coloring, cinematic light
```

Rules:

- 5–7 locked traits is the sweet spot. Locking everything makes prompts
  brittle; lock identity, let scenes breathe.
- Accessories and ornaments are the strongest anchors. A hair ornament
  does more for recognizability than hair color alone.
- Note the side for asymmetric traits (braid side, ornament side, mole
  side) — models flip them unless told. Also note counts: "exactly one
  side braid, the other side loose unbraided hair, never twin braids."
  Models happily grow a second braid mid-spin if the count is unstated.

## 2. Make a reference sheet before video

Generate or pick reference images first, then feed them to the video
model as references:

1. **Front portrait** — face, hair, ornament clearly visible.
2. **Three-quarter / side view** — braid, profile, outfit silhouette.
3. **Full body** — outfit and proportions.
4. **Expression set** (optional) — neutral, smile, surprised.

Accept a reference only if every locked trait is correct in it. A wrong
reference poisons every shot downstream.

For multi-scene sequences, also make one **anchor image per scene**
(the character in that scene's setting and pose) and verify sides and
counts in each anchor before generating video from it. Scene anchors
catch mirror flips and extra braids while they are still cheap to fix.

## 3. Compose every shot prompt with anchors

Every shot prompt repeats the identity block verbatim — same words, same
order — then adds scene, action, camera. Never paraphrase the identity
block between shots; wording drift becomes character drift.

Template:

```text
[identity block] , [scene], [action], [expression], [camera], [style]

identity block:
"the same anime girl: brown hair in a side braid over her left shoulder,
white X hair ornament, blue eyes, cream turtleneck sweater,
navy pleated skirt"
```

- Put the identity block first. Models weight early tokens more.
- Repeat the ornament and braid in the action line too if hands or wind
  interact with hair ("her side braid sways as she turns").
- One action per shot. Multi-action prompts spend the model's attention
  budget and identity is what gets dropped.

## 4. Anti-drift negatives

Derive negatives from the profile, don't hand-write them from memory:

- Every other hair color: `blonde hair, black hair, pink hair, red hair`
  (whatever the profile is not).
- Every other eye color.
- Missing-anchor terms: `missing hair ornament, no braid, loose hair`.
- Generic guards: `different character, inconsistent character,
  face change, morphing, identity drift`.
- Side flips: `braid on wrong side, mirrored` when asymmetry matters.

## 5. Shot list, then generate

Write the shot list before generating anything. Each shot: scene, action,
expression, camera, duration. 3–6 shots is a good first sequence.

Example (same profile as above):

```text
1. rainy neon street at night | holding a clear umbrella, looking up |
   wistful | medium shot, slow push-in
2. classroom by the window | reading a book, page turn |
   gentle smile | close-up over shoulder
3. snowy forest path | looking up at falling snow |
   quiet wonder | side profile, slow pan
```

Generate shot 1 first and pass it through the frame check before doing
the rest — if the lock fails, fix the prompt once, not six times.

## 6. Frame-check acceptance

Extract frames (start / middle / end of each clip) and check every
locked trait:

- [ ] Hair color and style unchanged, braid present, on the correct
      side, and the braid **count** is still exactly what the profile
      says (one braid has not become two during a spin)
- [ ] Ornament present in every frame where the head is visible, and
      still on the correct side — check sides, not just presence.
      A mirrored ornament is the most common silent failure.
- [ ] Eye color unchanged
- [ ] Outfit matches the profile (or the planned outfit change)
- [ ] No face morphing between first and last frame

A clip that fails one trait gets regenerated with that trait's wording
strengthened ("white X hair ornament clearly visible") — not accepted
with "close enough". Drift compounds across a sequence; viewers notice
the one shot where she became someone else.

### Retry cap: stop regenerating, escalate

Regeneration is not free, and a trait that keeps failing is usually a
wording or reference problem, not bad luck. Cap retries per shot and
per trait:

- At most **2 regenerations for the same failed trait in the same
  shot** (3 attempts total for that shot). Each retry must change
  something specific — stronger wording, a larger/clearer reference,
  a simpler action — never re-roll the identical prompt hoping.
- If the cap is hit, stop generating. Show the user the **best frame
  so far** and name the **one trait that keeps failing**, then let
  them choose: change the wording or reference and retry, accept the
  best frame as-is, or drop / re-stage the shot so the trait is not
  load-bearing (e.g. turn the head away from a side the model flips).
- Never silently burn generations past the cap, and never silently
  accept a failed trait either. The cap exists so the decision — and
  the cost — stays with the user.

## Troubleshooting

- **Ornament keeps vanishing** → move it earlier in the identity block,
  add it to the action line, check the reference sheet shows it large.
- **Hair color drifts warm/cool between shots** → lock lighting words
  too ("consistent soft daylight"), avoid scene lighting that recolors
  hair (neon, sunset) or accept it as lighting, not identity.
- **Face changes but traits hold** → stronger reference images beat
  longer prompts; regenerate the reference sheet with a clearer front
  portrait.
- **Everything drifts in long clips** → shorten shots. Two 5-second
  locked shots beat one 10-second morph.

## Honest boundary

This is prompt-and-reference level consistency. It greatly reduces drift
but is not an identity guarantee like a trained LoRA. Say so when the
user asks for "exactly the same face" — then offer the LoRA route as
the heavier option.
