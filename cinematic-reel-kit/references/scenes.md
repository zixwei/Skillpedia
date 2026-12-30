# Writing scenes

```json
{
 "palette": {"accent":"#A8431F","light":"#FF9A57","color":"#A03E1C","dark":"#0B0807","cream":"#F3EDDF","ink":"#0B0A08"},
 "keyFont": "ruqaa",            // "ruqaa" = calligraphic, for wisdom, religion, stories. "cairo" = bold modern, for tutorials and business
 "source": "Source: CBC", "logoCorner": "left", "logoH": 124,
 "full": {"scale":1.12,"y":-330},   // moves the footage in every "full" scene; can also sit inside one scene
 "cover": {"at":5.9, "bg":"dark", "footage":"full", "lines":[{"t":"إياك أن","role":"small","s":130},{"t":"تتكبر","role":"accent","s":330}]},
 "scenes": [
  {"at":0, "bg":"dark", "footage":"full", "tr":"z",
   "lines":[{"t":"فإياك@.05 أن@1.2","role":"small"},{"t":"تتكبر@1.4","role":"accent"},{"t":"بما@2.24 أُعطيت@2.6","role":"mid"}]},
  {"at":3.72, "bg":"dark", "prop":"gift", "beam":true, "cues":[4.75],
   "lines":[{"t":"لتنسى@3.8","role":"key"},{"t":"مَن@4.54 أعطاك@4.82","role":"accent","slot":"bottom"}]},
  {"at":5.62, "bg":"cream", "footage":"card", "lines":[ ... ]}
 ]
}
```
(The file itself must be plain JSON, no comments. Leave the `auto` block alone; scripts write it.)

- **All times are seconds in the source clip**, even after cuts. `word@time` is when it is spoken. A word without a time appears with the one before it. Use `_` for a space inside one word group.
- `at`: scene start, about 0.1 s before its first word. `bg`: `cream`, `dark`, `color`. `tr` (how this scene enters): `u` up, `l` side, `z` zoom.
- `footage`: `full` (always `bg: dark`), `card`, `cutout` (options `scale`, `headTop`). A scene has footage or a prop, not both.
- Line options: `role`, `slot` (`top` default, `bottom`), `s` size, `strike` time (line through it), `out` time (disappears), `group` 0/1 (two sets of lines sharing the space one after the other: give the first set `out`).
- Roles: `small` light connecting words, `mid`, `key` main word, `huge` one or two short words, `accent` main word in colour, `pill` in a coloured box. Typical scene: small + key or accent + pill.
- **English or mixed lines**: write words in normal reading order. A line with Arabic runs right to left and keeps English phrases inside it in English order; a line with no Arabic runs left to right.
- The picture moves in slightly on the first big word of a footage scene. `"punch": false` turns it off (one scene or the whole project), a number sets the time.
- `cover`: a still image, words without times. `at` = source second of the frame. It can use `prop` instead of footage; `q` = seconds after the prop's cue.
- `outro` is written by brand.py: `{"dur":2.4,"cta":"","handle":"","bg":"dark"}`. Delete it for no end card.
- `cues`: times that drive the prop. `hits`: times for a low impact sound with `--sfx`. `beam`: light rays, dark scenes only.
- Write what is said. Fillers (يعني، إيه) and stutters may be left out of the text; nothing may be added. English terms stay in English.

## Layout is automatic
Lines are stacked by their real ink height, so they cannot touch each other, and the prop is scaled into the space left. `check` prints warnings:
`text shrunk` or `only N px left` = shorten or split the scene. `timed outside this scene` = wrong `at` or word time.

Words stay out of the bottom of the frame, where phone apps put the caption and buttons. `"safe": false` uses the full height (for clips that will not go to Reels, TikTok or Shorts).
In `full` scenes the text sits from y 1050 down (1130 with `safe` off). The chin must end above about y 1000: set `full.y` negative until it does. `full.x` and `scale` move a speaker who sits at the edge back to the middle.

## Props (what each one says)
| Prop | Meaning | cues |
|---|---|---|
| rock_lift | burden or harm being lifted | 0 lift |
| rock_fall | something falls on you, impact | 0 impact |
| shatter | a problem breaking apart, dissolving | 0 burst |
| chain_break | release, freedom, end of hardship | 0 snap |
| lock | difficult, blocked, needs access | 0 lock closes |
| door | condition met, opportunity, answer | 0 opens |
| stairs | many steps, long process | |
| infinity | keeps going, repeats, never ends | |
| hourglass | time passing, waiting | |
| domino_row | long line of similar things, drawn out | |
| towers | ambition, growth, achievements | |
| coins | poor to rich, money, savings | 0 stacks arrive |
| balloon | pride, hype, inflated ego or price | 0 deflates (leave out to stay full) |
| balance | balance, justice, comparison | |
| water | calm, contentment, ripple effect | |
| clay | origin, being shaped. `opts.reverse` = lump becomes a pot | 0 change |
| gift | a gift, blessing, surprise | 0 opens |
| lantern | wisdom, idea, guidance | 0 lights up |
| ring_missing | something is missing, incomplete | 0 piece drops |
| code_glyph | code, HTML, technology | |
| paper_flip | A is like B. `opts {front, back, frontCode}` | 0 flips |
| file_cards | file types, options. `opts.cards` up to 4 | one per card, then one more = fly away |
| wifi | internet. No cues = working | 0 dies, 1 slash |
| browser | website, app. `opts {url,title,sub,button}` | 0 click |
| orbit | animation, creativity, many elements | |

Pick the picture behind the sentence, not a literal drawing of a word. If two props fit, take the one that changes at the key word. If nothing fits, write a new one.

## A new prop
Put `custom.js` in the project: `import {THREE,cl,io,back,mesh,mat,rb,stage,ACC,GLOW,INK,CHROME,CREAM,GOLD,STONE} from '/kit/core3d.js'; export const PROPS={ my_prop:{ build(o){const st=stage(); ...; st.s.add(obj); return st}, draw(st,u,q,o){ ... } } };`
`u` = seconds since the scene began, `q[0]` = seconds since cue 0 (negative before it). Stay inside 4.0 wide by 4.6 high around the origin. Everything must be computed from `u` and `q`, never from the previous frame. Use the palette materials. Copy a similar prop from `engine/props.js` as a start. No figures of God, prophets or angels, and no real people.

## Palettes
If the user has a logo or colours, `brand.py` writes the palette: do not edit it by hand. Use this list only when they have none.
Three tones and one accent. `light` is the accent as it glows on black.
- Yellow, energetic, tutorials: #E0A800, #FFCA00, #B98500, keyFont cairo
- Calm, faith: #0C7A50, #4BE3A4, #0B6341, dark #070B09
- Earth, humility, stories: #A8431F, #FF9A57, #A03E1C, dark #0B0807
- Drama: #B00020, #FF5468, #9C0A20
- Business, tech: #1F4FD8, #7FA6FF, #173CA6, dark #070A12
