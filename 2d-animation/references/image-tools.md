# Which image tool

Any tool works if it can take a **reference picture** and output about 1920x1080 or larger. Editing an existing picture is the most important feature: it keeps drawings aligned.

Look for what the user already has, in this order:

1. **An image tool in this session** (an MCP server or connector). Search your tools for words like *image*, *edit*, *generate*. Read its own description for the input format.
2. **An API key** in the environment. `scripts/openrouter.py` is a ready example with a spending cap. For another service, write a small script the same way: key only from the environment, a log of every call, a cap.
3. **By hand.** Write the prompts to `art/prompts.md`, one numbered block per picture with the file name and which reference to attach. The user makes them in any app and saves them in `art/`. Then go on as usual.

## What to ask for

| You need | Ask the tool for |
|---|---|
| First picture of a shot | reference = character sheet, 16:9, highest quality |
| Next pose, same shot | **edit** = first picture of the shot |
| In-between | edit = pose 1, second reference = pose 2, "halfway between these two" |
| Two characters | both sheets as references |
| Figure to move over a background | figure alone on flat pure green `#00FF00`, the empty background as its own picture |

If the tool has no edit function, give the first picture *and* the sheet as references and repeat "same camera, same position, same size". Expect to throw out more pictures. Small shifts can be corrected with `t.affine`.

## Before a big batch

- Make one test picture and look at it. Then run up to 4 at the same time.
- Tell the user the number of pictures and the price first, if it costs money.
- Name files by shot and pose: `art/s2_A.png`, `art/s2_AB.png` (in-between), `art/s2_B.png`.
- Keep the prompt and the id of every picture in a small log. You will need them to fix a pose later.
- A failed call may still have been billed. Check before you send it again.
- Models or services that are blocked in a region stay blocked: pick another tool, do not work around it.

## Two things most tools cannot do

- **An exact green.** They return a green near `#00FF00`. `t.load(path, key="#00FF00")` measures it, so any flat green works. Never green clothes on green: use blue `#0000FF` as background and as key.
- **A very wide set** for a camera that follows a walk. Make one 16:9 set seen straight from the side, with level lines, and use `t.wide(path)`: the picture, its mirror image, the picture again.
