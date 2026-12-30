# The edit on a laptop

`device` in project.json:
```json
{"file":"clip.mov","ask":"what the user asked, in their words","model":"","originalLabel":"CBC","originalFocus":0.5,
 "chat":[{"scene":1,"lines":["الكلام كامل من غير قص"]},{"scene":3,"lines":["«أعطاك»: هدية بتتفتح"]},{"scene":12,"lines":["خلص"],"note":"40 ثانية"}]}
```
`scene` starts at 1; the end card counts as the last one. One or two short lines each, 6 to 9 entries across the film. Say only what was really done.

## A photo of the user's own computer
1. Open the photo and zoom into the screen corners. Write `spec.json` in photo pixels: `screen` [top-left, top-right, bottom-right, bottom-left], extended to where the edges would meet if the corners are round. A corner may lie outside the photo.
2. `width`: how much of the photo, from its left edge, stays in view. Include anything the user wants seen (a sticker, a mug). `zoom` [start, end] is output px per photo px: 1080 / end must still include it.
3. `notch`: polygon of the camera notch, or null. `cover`: polygons over anything private. `keep`: outline of objects that must keep true colours (a flag, a logo); follow the edge exactly or a halo shows.
4. `python3 device.py plate PHOTO spec.json PROJECT/plate`, then add `--plate PROJECT/plate` to `still` and `final`.
5. Zoom into the screen edges and the kept objects on a still before rendering.

The screen drawing is 1860x1200 (laptop shape). It suits any landscape screen close to that ratio.
