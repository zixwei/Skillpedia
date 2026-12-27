# Body, hair, clothes, motion

## The body as one solid

Describe it as a **signed distance**: a function that says how far a point is from the skin, negative inside.

- **Trunk, limbs, neck**: tables of cuts. Each row is a height, half width, depth in front, depth behind. Interpolate smoothly between rows.
- **Join them with a smooth minimum**, so shoulders and hips flow without a crease:

```glsl
float melt(float a, float b, float k) { float h = max(0.0, k - abs(a - b)) / k; return min(a, b) - h * h * k * 0.25; }   // k metres of softness
```

- **Mesh it** with surface nets or marching cubes (about 9 mm cells for the body, 2-3 mm for face and hands). Then pull each vertex onto the surface along the gradient, and take the normals from the gradient too. Divide by the gradient's length: a field made of cuts is steeper than a true distance, and points would jump past undersides such as the chin.

This pays off with clothes. **Tight cloth is the same solid grown by 2 mm** and cut off at its hems. It follows the body everywhere, because it is the body.

Without code for solids, lofts through the same tables work, with the joins hidden under clothes.

## Hands

Model them flat with the fingers fanned, so that they come apart cleanly: palm and five fingers of three joints each, melted together. Then bend the bones into a relaxed curl for the rest pose. Fingers taper, the middle one is the longest, and the thumb sits lower and turned toward the palm. Hands are the second thing people look at.

## Hair

1. **A shell** traced from front, side and back gives the outside. Keep it at least 6 mm off the skull, and check the crown from above.
2. **Strands on the shell**: fringe, side locks, back. Each is a curved sheet with a lens-shaped cut, widest near its middle, that ends in a point. Follow traced points: where it leaves its neighbour, and where it ends.
3. Vary width, length and gaps. Equal strands look like a comb.
4. Large clumps first, a few thin loose ones at the end. No single hairs.
5. Long parts get chains of 3-5 bones. Fringe and crown go with the head.

Front locks are where it goes wrong: they must **lie on the chest**. Measure their distance from the real surface of the body and keep it at 5-15 mm, in motion as well.

## Clothes

- **Tight** (top, trousers, gloves): the solid grown by 2 mm, cut along a line, the cut edge rolled in a little so that it shows thickness.
- **Loose** (coat, skirt, sleeves): a sheet laid through cross-sections at several heights, about 3 mm thick, with a separate inner side. Folds are a few broad waves that grow toward the hem.
- **Hard** (belt, buckles, soles, armour): simple solids with small rounded edges, so that they catch the band of light. Lay straps on the solid instead of placing them by hand.
- **Sink hidden skin by 3 mm** below the cloth, or leave it out. That ends most poking through.
- Make lengths depend on each other: trims, zips and linings read the hem's height. A shorter coat is then one number.
- Draw seams, wrinkles, kneecaps and prints; do not model them. Broad soft strokes: thin red ones look like scratches.

A figure like this has 100,000-250,000 triangles. Most go into round outlines, since a corner in the silhouette shows at once in this style.

## Skeleton and weights

- Use the bone names and resting directions of the engine's standard humanoid, and move only the joints. Then ready-made clips still fit.
- Build with the **arms about 60° down**, near how they are carried. From a T-pose the shoulders fold badly.
- **Write the weights as a function of the place on the body** instead of painting them: a smooth step across each joint, 3 cm to either side at elbows and 5 cm along the spine, wider behind the armpit. At most four bones for each point. Automatic weights by distance bleed from arm to ribs.
- **Skin and the cloth on it get the same weights**, from the same function.
- **Knees and elbows** go thin when they bend. Add two helper bones: one on the joint that turns half as far, one in the hollow that is pushed out as the limb closes.

## Walk and run

Write a gait as a small table, and compute the poses: speed, seconds per cycle, share of time a foot stands, how the foot rolls, highest thigh, deepest knee, bounce, lean, and swing of arms, hips and shoulders. One that was accepted: walk 1.45 m/s, cycle 0.93 s, foot down 55 %; jog 4.4 m/s, 0.68 s, 23 %; sprint 7 m/s, 0.585 s, 16.5 %.

- **A standing foot moves back at exactly the ground's speed**, and the leg is solved to reach it. Change speed and gait together, or the feet slide.
- **Landing**: the foot takes up the ground's speed shortly *before* it touches, with place, speed and acceleration all continuous. Otherwise it snaps.
- Boots bend at the toes by about 30° at most. Check the real sole against the real floor at every key pose.
- Keep the shoulders calm, about 2-3° of tilt in a walk. Hips about the same, the other way.
- Nothing happens at the same moment: chest after hips, head after chest, wrists after elbows. Make one side slightly later and calmer.
- Idle: slow breathing, weight on one leg, a look aside, blinking.

## Swinging hair and cloth

Each joint of a chain is a damped spring that pulls toward where the animated body would hold it:

```
acceleration = (goal - tip) * stiff^2  -  2 * damping * stiff * speed  +  air * wind  +  gravity
```

Then put the tip back at its bone's length, limit the bend, and push it out of the body.

| | stiff at root / tip (per s) | damping | largest bend per joint |
|---|---|---|---|
| Long back hair | 17 / 9 | 0.60 | 15° |
| Front locks | 25 / 15 | 0.68 | 11° |
| Open coat | 15 / 9 | 0.50 | 11° |

- Run it after the animation and before drawing, in steps of at most 8 ms (several per frame). The wind is the character's own speed through the air, plus a light breeze that never quite repeats.
- **Body as capsules** for legs and trunk. A skirt or coat needs more: lift every chain near a raised thigh, and its neighbours a bit less, since the cloth *between* two chains must clear the leg too.
- Limits must act softly. A hard stop shows as a twitch at every step.
- Neighbouring chains of a coat may not pass each other, or the cloth folds inside out.
- Test with a sudden start, a sudden stop and a quick turn.
