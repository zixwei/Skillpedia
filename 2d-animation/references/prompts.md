# Prompts that worked

Fill in the CAPITALS. Always keep the style block the same, word for word, in every prompt of a project.

## Style block (flat storytime look)

> Premium hand-drawn 2D storytime animation. Pure black outline from one round brush, nearly even thickness, confident long strokes with blunt round ends. Completely flat colours, no shading, no gradients, no highlights, no texture, no blush. Skin is pure white. No nose. Plain solid black tall-oval eyes set wide apart. No text, no letters, no watermark.

Another look is fine. Describe line, colour, shading, eyes and skin just as exactly. The lip-sync helpers expect dark outlines, plain dark oval eyes and one flat skin colour; for other faces, draw the mouths in the pictures.

## Character

> CHARACTER "NAME": AGE, build, head shape. Eyes, eyebrows, ear. Hair as one flat mass, colour #HEX, shape of the fringe. Clothes with #HEX colours. Hands: four fingers and a thumb.

Give the age, and use hex colours for everything. A vague "young" easily becomes a child.

## Model sheet

> Character model sheet on plain white. Top row: the SAME character standing, full body, four views: front, three-quarter, side, back, all the same height. Below: eight heads of the same character: talking happily, laughing with closed eyes, shocked with wide round eyes, deadpan, worried, smug, angry with clenched teeth, exhausted. Same face, hair, clothes, line weight and colours everywhere. STYLE BLOCK. CHARACTER.

If one picture gets messy, make body views and heads as two pictures and join them.

## First picture of a shot

> The reference is the model sheet of this character. Make ONE NEW full 16:9 picture, not a sheet. Keep the SAME face, head shape, hair, clothes, finger style, line weight and colours. PICTURE: framing (medium shot, figure in the left third), pose, hands, look, expression, mouth closed. BACKGROUND. STYLE BLOCK.

For talking poses ask for a **small closed mouth**: the engine replaces it with lip-sync mouths.

## Next picture of the same shot

> SAME camera, SAME position in the frame, SAME size, SAME black line thickness. Everything not mentioned stays exactly where it is. Only this changes: WHAT CHANGES. STYLE BLOCK.

## Extreme pose (every big reaction and every action)

Image models draw polite, stiff poses. Ask for the spine, the weight and the silhouette, one after the other:

> SAME character, SAME size, SAME line thickness, SAME camera. NEW POSE, very exaggerated like a cartoon key drawing: LINE OF THE SPINE (one long C-curve bent backwards). WEIGHT (on the toes, about to fall). ARMS AND HANDS. HEAD (pulled in between the shoulders). FACE: EYES, BROWS, MOUTH. Clear outline: arms and legs away from the body. Full normal colours, face and hands SKIN COLOUR. STYLE BLOCK.

If it comes back stiff, use the stiff one as the reference and write: "Same picture, but push the pose twice as far: ...". Two tries are normal. Then ask yourself: does the outline alone tell the action? Describe only the body: "a door slams" makes the tool draw a door. If parts come back in the wrong colour: "Right pose, wrong colours. Keep pose, position, size. Colour it like the second picture." Whole figures for actions: on flat pure green #00FF00, nothing cut off.

## Squashed by a hit

> SAME character in the moment he is hit from ABOVE: head pressed flat and wide, neck gone, shoulders up at the ears, eyes pressed shut like > <, small wavy mouth. One drawing, same position, same camera. STYLE BLOCK.

## When he holds something

Edits like to double it. Say where it is now and that nothing is left in the old place, and count the props in every picture. Use a second reference only for colours or for an in-between, never to take one part from it.

## In-between

> The first picture is the start, the second is the end of one movement. Draw the drawing exactly halfway: DESCRIBE THE ARM, HEAD AND BODY HALFWAY. Same camera, size and line thickness. STYLE BLOCK.

Wind-up before a big move: "he dips down and away from where he is going to move, eyes closed for a moment".

## Background

> Empty set, no people. PLACE, seen from HEIGHT AND ANGLE. Flat lavender-grey colours only: #E1E0E9 #C4C4D8 #8484B0 #686898 #50547C, with thin LAVENDER lines instead of black, clean unbroken lines, simple shapes, large empty areas. STYLE.

Pale one-colour sets with one or two full-colour objects make the character stand out. Black outlines are for characters and the one prop that matters.

## Mouth chart

`assets/mouths_plain.png` and `assets/mouths_happy.jpg` fit most simple faces. For your own: a 4 x 3 grid on pure white in this order: flat, smile, uh, eh / ah, laugh, oo, oh / ee (teeth), fv, l, worry. Then `t.CHART["mine"] = "/full/path/mouths.png"` and `chart="mine"`.
