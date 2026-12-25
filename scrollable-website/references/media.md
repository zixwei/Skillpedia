# Pictures and footage

Use the user's own material first. Otherwise find free-licence media and read the licence on each item's page, since collections mix free and restricted items:

- Photos: Unsplash, Pexels, Wikimedia Commons (public domain or CC0), museum open-access collections
- Video: Pexels, Coverr, Mixkit (only items marked with the Free licence)
- Space and Earth: NASA
- 3D and textures: Poly Haven, ambientCG (CC0)

The user's choice of the realistic style, offered with a note about downloads, covers free-licence pictures; otherwise ask before downloading if the session's rules require it. Keep each download in its own folder, and credit sources in the footer.

Choose for the set, not one by one: similar light and lens, no visible brands or recognisable private people, one clear subject with a quiet area for text. Look at every file before using it, because search results are often wrong about their contents. Do not say a picture shows a named place or product unless it does.

## Preparing

- Video: 6 to 10 s, 1600x900, 25 fps, no sound, under 3 MB:
  `ffmpeg -i in.mp4 -t 10 -an -vf "scale=1600:900:force_original_aspect_ratio=increase,crop=1600:900,fps=25" -c:v libx264 -crf 25 -preset slow -pix_fmt yuv420p -movflags +faststart media/name.mp4`
- Its still, from the first frame: `ffmpeg -i media/name.mp4 -frames:v 1 -q:v 3 media/name.jpg`
- Photos: 1600px wide for full screen, 1200 otherwise, JPEG or WebP at quality 80.
- Cut-outs: WebP with transparency, with the shadow drawn in CSS.
- Then `python <skill>/scripts/light_media.py media` for the small set.

If nothing suitable can be found or downloaded for a realistic site, first change the idea to suit the pictures that do exist, then ask the user for their own. Do not replace them with drawings or simple 3D; that is the other style.
