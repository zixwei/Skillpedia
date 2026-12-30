# Handing over

Contents: what to give, pictures, drawings, the page, words, closing message.

Small jobs: the STEP file, one drawing, and a short answer with the main numbers, assumptions and what to confirm. The rest of this file is for bigger ones.

## Order at the end

Final test of everything together, then drawings, STEP (`tools.step --all`), parts list (`tools.bom`), pictures (`tools.pictures`), sheets for the page (`tools.sheets`), pack (`tools.bundle`), read the
page through once as a stranger, hand over. Anything made before the last design change is out of date: make it again or say so.

## Pictures

Name the views in `project.PICTURES`. Three to five carry a report: the whole thing outdoors or on a plain backdrop, one spectacular cutaway, one mechanism with its cover off, one assembly on
its supports. `draft` first (`--draft`), look, then full size. Reasonable camera: elevation 6 to 20, field of view 18 to 26. For cutaways use `light="studio"` and `ground=False`. No Blender: `tools.shot` pictures are fine.

## The page

`share/` is an interactive page: the 3D model stays on screen and moves to each part as the text explains it, then the written report follows. Two files hold the content:

- `share/walk.js`: title, opening view and the tour. Follow the force, the power or the material through the machine, one idea per stop, 6 to 20 stops. Each needs a view that really shows the part, up to
  four labels on parts that can be seen from there, one or two figures, two short paragraphs. Cut, hide or run where that explains more than words.
- `share/content.js`: the report. Lists left empty leave their section out.

Test it by serving the folder (`py -m http.server <port>` inside `share`) and stepping through every stop: is the labelled part in view, does the text match the model, are the numbers current? Then
phone width and dark theme, and the console for errors.

To share it, publish the `share` folder as a private artifact if the session can (files keep their paths; model files are `.json` because some hosts refuse binary ones), or give the user the folder and the
command to serve it. Opening `index.html` by double-click does not work, since the page loads its model.

## What the report has to say

1. **What was done**, in order, briefly.
2. **Problems the numbers caught**, with before, after and the limit. The most convincing part for an engineer, your own mistakes included.
3. **What the reviewer found**, each marked fixed, partly fixed or still open.
4. **The big decisions**, each with its reason and what it cost.
5. **How the work was organized**, if a team was used.
6. **What is left before it could be built**: data only a supplier has, engineering not done, parts not drawn, permission and proof. Sort by who has to do it. Never soften this list.
7. **Every check** with its limit and method. The page makes this table by itself.

Write for a smart reader who is not in the field: plain words first, the technical term where an engineer will look for it. Every number in the text must match the model and the checks at the moment of
handing over. No claims the checks do not carry: "calculated", "assumed" and "tested" mean different things.

## Closing message

Lead with what it is and whether it holds. Then the three or four numbers that matter, what is still open, what was not tested, and links to the files. Offer the next step only if there is a real one.
