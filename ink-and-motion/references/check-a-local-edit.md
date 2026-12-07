# Did the revision stay local?

For a correction to a selected plate, mark the smallest region that may change, and name one feature outside it to protect. For the flower edit those are the left-edge blossom and the rider on the curled shore. Always inspect the two actual plates at the same display size first.

If the source and revision are registered on the same pixel canvas, the optional helper shows where RGB values changed. From the installed skill directory, use Python with Pillow 9.1 or later:

```sh
python3 scripts/compare_plates.py before.png after.png --edit-box 0,0.2,0.30,0.85 --sheet edit-review.png
```

Coordinates are fractions of the canvas measured from the top left. The command prints separate changed-pixel counts and percentages inside and outside the box. A protected region with thin line work may move even when relatively few pixels change. Inspect it at full scale. If the whole image was recompressed or the paper texture regenerated, examine the change map and try a higher threshold. If the camera shifted, record that fact and use unchanged landmarks to compare composition; the pixel fractions alone would be misleading. The helper does not align cameras, score beauty, or measure viewer attention.

For a new generation from a style reference, use a side-by-side visual reading instead. A low pixel difference is a meaningful target only for a local revision with protected content.
