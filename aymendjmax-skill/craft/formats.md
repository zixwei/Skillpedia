# Formats (16:9, 9:16, 1:1)
- Lay out from `info.W`, `info.H`, `info.unit` and `info.area`, branching on `info.portrait` where composition must change. Don't just shrink the wide layout.
- Text and key elements stay inside `info.area`; backgrounds and front-plane shapes may bleed.
- 9:16: stack vertically, larger type, one hero per shot.
- Export each size: `python scripts/export.py video.html --size 1080x1920 --out vertical.mp4`, then review each separately.
- Center text on `area.x + area.w / 2`, not `W / 2`: the 9:16 area is off-center.
