# Text in and out (reusable patterns)
| Pattern | Recipe | Function |
|---|---|---|
| Focus pull | alpha p^0.85, blur max→0, rises from below | `focusWord` |
| Zoom landing | 2.4× to 1× with expoOut in ~4f, blurred | `zoomWord` |
| Word by word | each word on its timestamp, line re-centers | `wordLine` |
| Typed | letter by letter, fading and rising 5px (Latin only) | `typed` |
| Vertical roller | phrase holds, last word rolls, quintOut ~9f | `roller` |
| Exit | blur, scale 1.07, rise 4px, faster than entrance | `focusWord` with `out` |

No more than 2-3 patterns in a short video.

## Preset library

For reusable text motion, use `text-motion-presets.md` and `../primitives/text-motion.js`. The preset is selected after the motion role, not before it. The preset catalog is also available as `../library/index/text-motion.json` for metadata-first selection.

Every selected preset must record:

- preset ID and motion role;
- granularity: whole layer, line, word, or character;
- duration and stagger;
- properties being changed: position, opacity, blur, scale, rotation, or tracking;
- `use_for` and `avoid_for` decision;
- a generated board with arrows, numbered steps, and a legend.

Do not translate a browser CSS preview into runtime code. Use the independent deterministic Canvas implementation and validate it at arbitrary frames, including RTL and mixed-script text.
