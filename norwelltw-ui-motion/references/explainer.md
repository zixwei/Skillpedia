# Explainers: show the mechanism working

"How does X work?" The film succeeds when someone who watched it once, muted, can explain it back. So the picture must **do** the thing, not
illustrate the sentence about it. A whole film made this way: `examples/heat-pump/` (the refrigerant is a creature, the heat four embers that can be counted).

## 1. Find the mechanism

Write three lines before any drawing:

- **The surprise:** what people believe, and what is true ("it does not make heat, it moves it"). It is the film's hook and its last line.
- **The quantity:** what moves, changes hands, or is kept (heat, money, a packet, a person's request). It gets one shape and one colour for the
  whole film, and **it is conserved**: if 1 unit goes in with 2.5 others, 3.5 come out, and the viewer can count them. A particle that appears from nowhere is a lie. **The same units, in the same number, from the hook to the last frame:** those of the first shot go into the machine, cross each part, and are the ones that line up at the end. A swarm of dots in the middle breaks the proof.
- **The parts:** four at most, each named once, at the moment it acts.
- **What each part does to the quantity, as a change of shape:** a compressor makes a volume smaller and hotter, a valve lets it spread and cool, a filter keeps one of two things. If the drawing of the part does not visibly do that, its name is only a label. The step everyone skips (why the liquid boils, why the packet comes back) is the one to give the most time.
- **The step a sceptic would refuse** (air at 2 °C heats something? yes: a liquid at −8 °C). It is proven by something seen, never asserted by the title. It is the centre of the film: full screen, the longest shot, its own two figures. When it happens inside a pipe, the camera goes **into** the pipe until the
  pipe is the frame; a small round magnifier over the machine buries the one thing they needed to see, and hides the machine.
- **The chain of causes,** written as "because": the room cools, *because of that* the metal strip bends, *because of that* the contact closes, *because of that* the burner lights. Each link is one thing seen, in that order, and the film never shows an effect before its cause. A link that only the caption says is a link that is missing.
- **The contact that decides** (the pawl in the tooth, the key's last pin, the valve on its seat): one close-up, full frame, held 1.5 s. The part arrives, **seats**, and what pushed against it stops dead: three things seen in that order. Engaged and at rest are two drawings one tells apart on a phone. The sentence has left before the camera goes in.
- **What the last line claims is shown, not said:** "it holds" is a rope that goes taut and a load that stops, with what caused it still in the frame.
- **Figures that agree with each other:** the temperatures, the ratio and the unit count tell the same story (a pump that gives 3 to 4 for 1 does not send out 65 °C water in the cold). Check the pair, not each one alone.
- **What the unit could be mistaken for:** a drop says water, a coin says money, snow says weather. Show the still to someone and ask what it is.

Check the facts of the mechanism in a source before drawing it (order of the parts, direction of the flow, orders of magnitude), and say in your
answer which figures are typical values.

## 2. The structure

| Beat | Share | On screen |
|---|---|---|
| A real situation | 10-15 % | someone, somewhere, with the problem: cold street, warm window |
| The false idea, broken | 10 % | what everyone thinks happens, **played** as they imagine it, then what happens, from the same place: the difference is the film |
| Go inside | 5 % | the camera passes the wall: one continuous move from the world into the machine |
| Part by part | 45 % | follow **one unit** of the quantity through the parts; the camera travels with it, close |
| The whole at work | 15 % | the same machine seen whole, all parts running at once: now it is readable |
| The answer | 10 % | back to the situation, changed; then the machine goes, and the surprise stays alone, large, as a sentence or as the few objects that count |

**When the claim itself sounds false** ("1 in, 4 out"), open on it: the claim as large countable objects, one of them questioned, then those same objects fly into the world and become the quantity. The situation comes second.

## 3. Drawing a machine that reads

- **One set, drawn once, large.** A cutaway: outer shell cut open, parts in their true places. Build it as SVG (or HTML) about 3 to 4 times the frame, in `#cam`, and move
  the camera from part to part. No card, no panel, no second diagram beside it.
- **Three depths.** Outline and shell quiet; the working parts filled; the quantity brightest. A shape is one flat fill and one darker tint for its shaded
  side; no glow, no thin neon line art on navy (the default look of generated explainers).
- **A light system:** decide where the light comes from and which colour is hot, cold, active, idle. The colour carries the state everywhere: the pipe, the token,
  the word.
- **Every change has its hand.** A gate that closes by itself, a lever that drops alone: the viewer looks for who did it and loses the thread. Someone pushes the beam, a float pulls the arm, the water's weight does it: draw what acts, let it move first (0.1 to 0.2 s), then the part answers. If nobody works it in reality, show what does.
- **What is fixed on a moving part moves with it:** its handle, its bolt, its arrows, its label are drawn inside its group, in its own coordinates. Freeze each part before, half way and after, and look for what stayed behind: no script sees a rod left standing in the air.
- **A state is read on the object, with the sound off and the caption covered.** Open is a hole one sees through, closed is a wall that touches both sides; full, empty, locked, hot: two drawings that a child would not mix up. Look at each still of the two states side by side.
- **A force is drawn at its size.** What pushes, weighs, pulls or heats cannot be seen: arrows whose length is the value (longer at the bottom of the water, where it pushes more), the same on both sides, that shrink as the difference does. "It cannot open" is then seen before it is said, and so is the moment when it can.
  They stay on **from the first time to the last frame, on every part of the same kind** (both gates, not the one the line is about), and each part says its state in one word where it acts, `held` then `free`, that flips on the frame where the forces are equal. That is the film a viewer can explain back.
  A close-up holds a whole part with its arrows and its word; those of a part the frame cuts leave as the camera moves in and come back with it. A label starts once the camera has brought its whole place into the frame: born half outside, it reads as a mistake.
- **Seen from where it can be understood.** A gate, a valve, a hinge say nothing from the side. Cut to the view from above or behind, **full frame**, for the 1.5 s it takes, and come back; not a small inset in a corner. How to draw a section with depth: `references/drawn.md`, §6.
- **What goes through a thing is drawn going through it.** A lorry past a barrier, a ball through a valve: the way is open and empty before it arrives (the leaf folded in its recess, in the view that shows it), and one is in front of the other for a reason. Write each crossing in the plan with its time and look at three full-size frames of it: a cab drawn over
  a post is the first thing people see. Same for feet: whoever walks, pushes or waits stands on something, at every frame.
- **What bends round a solid has a front and a back.** A rope on a pulley, a belt on its wheels, a hose through a clamp: which side is in front is often the whole explanation. Draw it in two halves, one under the solid and one over it, each with its own shade; turn the set a little for the second when the two must be seen apart; what drives it (the hand that hauls, the wheel that turns) is in the frame while it tightens.
- **One body of water, one gas, one crowd is one shape** with one surface. **What comes in keeps the colour it had where it came from:** the cold blue drawn from the street, followed by eye through the pump and seen to warm in the radiator, says where the heat comes from before any caption does. The two colours meet in a soft edge that moves (a hard line reads as two liquids), and the new one is named once, on itself.
- **Nothing starts that is not explained,** and no small line at the end brings in a part or a case that was never shown. A chamber that empties behind the last line, a wheel that goes on alone, asks a question when the film has no time left. The last picture is a state at rest, or the cycle that has been explained.
- **Time that is squeezed is said by the picture:** a clock, a shadow that turns, a cup of tea that empties, beside "10 minutes".
- **The picture says what the caption says, to the word.** Read each caption over its own still, as somebody who wants to catch you out: a pipe said to be buried runs under the grass, a wire said to be cut has two ends, "slowly" is not half a second. One word contradicted, and the rest is no longer believed.
- **What must be compared shares a mark:** two levels, two sizes, before and after. One line drawn across the whole set (the high water, the full tank) and left there is what makes "now it is level" visible.
- **Cause and effect share the frame.** Going closer to the hand that opens must not push out what it changes: the switch, the current it lets through and the wheel that starts to turn are in one picture. If they cannot be, the close shot comes before, never at that moment.
- **No word that can point at two things.** "It pushes it open" beside a piston and a valve: say which, "the steam pushes the valve open".
- **People and places give scale:** a door, a hand, a plant. A machine floating on a gradient could be any size.
- A style from the account's art direction (`references/art-direction.md`) or a plate for the world outside (`references/scenes.md`), the mechanism drawn over it.

## 4. Continuous work, exact at every frame

A machine runs all film long. Write its motion as **a function of time**, on one tween, not as hundreds of tweens:

```js
const o = { t: 0 };
tl.to(o, { t: LEN, duration: LEN, ease: "none", onUpdate: () => {
  tokens.forEach((el, i) => {
    const u = (o.t * SPEED + i / tokens.length) % 1;          // where it is on the loop
    const p = path.getPointAtLength(u * L);                   // <path id="loop">
    gsap.set(el, { x: p.x, y: p.y, scale: size(u) });
    el.style.fill = heat(u);                                  // its state depends on the part it is in
  });
  gsap.set("#fan", { rotation: o.t * 540 });
} }, 0);
```

- Everything visible is computed from `o.t`: the renderer jumps from frame to frame, so a counter that adds at each update is wrong.
- **A unit that changes owner** (air, then pipe, then room) has one position per owner and a flight between them: `lerp(ownerA(t), ownerB(t), ease(p))`, both computed at `t`, so it lands on a slot that is itself moving.
- Mix the machine's speed with a second value tweened over the film (`o.v`) when it has to start, slow down or stop: integrate it once in a table, do not add.
- **Its sound follows it.** A flow, a motor, a boil are one lasting sound whose loudness is the simulation's own value: `kCue(tl, "river", 6, { dur: 8, level: () => flow(o.t) })`, 0 to 1. The water is heard to slow down as the levels meet, on the same frames as it is seen to.
- Exchange is visible: the unit **touches** the part, the part reacts (swells, shakes, changes colour), the unit leaves changed. On the same frame, a cue.
- The catch, the click, the seat: `python3 scripts/hinge.py film.mp4 --at 11.2` shows it every 0.1 s, large. Somebody who has not read the plan must say which part takes which.
- Inspect any drawn path with `snapshot` at three times before animating the rest: `node scripts/framing.mjs` prints page errors, an unrendered page looks like a design choice.

## 5. The camera is the teacher

- Close on the part the line is about (×2 to ×4), wide twice only: when we enter, and when everything runs. `framing.mjs` asks ×1.6 between the closest
  and the widest camera on an explainer (`Film: explainer`): that is the floor, and a film that stays there shows one drawing for 25 s. At least two shots at ×2.5 or more, on the instant that proves the thing: the hand on the lever, the water at the sluice.
- Travel **along the flow**, in its direction, at its speed. Never jump to a part the quantity has not reached.
- **The caption has its own band** (the top 18 % or the bottom 18 % of the frame) and the camera frames the part in the rest: aim at the part's centre moved by half the band. The band is empty in the drawing itself (sky, ground): no dark veil laid over a lever, an arrow or a wheel to make the words readable. A caption that covers a label or a gauge in the close shots is the usual defect, and only stills show it: one per part.
- **Labels that must stay readable while the camera moves** live outside it: `kPin(tl, "#name", "#part", { side: "top", keep: { bottom: 190 } })` (`kit/motion.js`) holds one beside its part at one size, clear of the caption's band, and lets it go when the part leaves. In a canvas, the target is a function that gives the point on screen. **Never on the contact itself:** the place where two parts meet is what is being shown, so the name stands beside it, on a short line that leads to the part, and no script sees it there.
- The camera anticipates by 0.2 s: it leaves for the next part just before the unit does.

## 6. Words

- One sentence per part, 7 words at most, said in the order the eye travels. It names what **happens**, not what it is called: "The outside air boils it."; the part's name is a small
  label on the part.
- **It is set at once,** whole, in a box of its size. A title that writes itself word by word in a box already full-size shows "it." alone in an empty panel for half a second.
- **A range is a range:** given "3 to 4", the picture that counts 4 says so in its title, not in a footnote.
- The sentence lives **outside the camera**, always in the same place, on a ground kept calm for it; labels live inside the drawing. Labels on the part being
  explained reach the legibility floor on screen (`references/text.md`); in the wide shots, where they cannot, they go.
- A comparison is worth more than a definition, **if it is drawn**: "a fridge, turned around" needs a fridge that turns around. Named and not shown, it is a line that stops the film: leave it out.
- With a voice-over, the pictures lead by 0.1 to 0.2 s, and the on-screen sentence shrinks to its key words: `references/voice.md`.

## 7. Check it

Show the contact sheet to someone (a new subagent) who has not read the brief: "How does it work?" If the quantity or the direction is wrong in their
answer, the picture is wrong, not the reader.
