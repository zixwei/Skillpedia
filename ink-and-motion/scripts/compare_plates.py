"""Compare a local edit on two registered still illustrations. Requires Pillow."""
import argparse
import json
import math
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageOps


def load_plate(path):
    with Image.open(path) as source:
        if getattr(source, "n_frames", 1) != 1:
            raise ValueError(f"{path} has multiple frames. Export the intended still first.")
        rgba = ImageOps.exif_transpose(source).convert("RGBA")
        return Image.alpha_composite(Image.new("RGBA", rgba.size, "white"), rgba).convert("RGB")


def edit_region(value):
    try:
        left, top, right, bottom = (float(part) for part in value.split(","))
    except ValueError as exc:
        raise argparse.ArgumentTypeError("Use left,top,right,bottom as fractions from 0 to 1.") from exc
    if not (0 <= left < right <= 1 and 0 <= top < bottom <= 1):
        raise argparse.ArgumentTypeError("The edit box must have positive area inside the canvas.")
    return left, top, right, bottom


def inspect(before, after, region, threshold):
    if before.size != after.size:
        raise ValueError(f"Different pixel sizes: {before.size} and {after.size}. Register both crops at the same size before comparing.")
    width, height = before.size
    l, t, r, b = region
    box = (math.floor(l*width), math.floor(t*height), math.ceil(r*width), math.ceil(b*height))
    dr, dg, db = ImageChops.difference(before, after).split()
    maximum = ImageChops.lighter(ImageChops.lighter(dr, dg), db)
    changed = maximum.point(lambda delta: 255 if delta > threshold else 0)
    inside_pixels = (box[2] - box[0]) * (box[3] - box[1])
    outside_pixels = width * height - inside_pixels
    inside_count = changed.crop(box).histogram()[255]
    outside_count = changed.histogram()[255] - inside_count

    def summarize(count, total):
        return {"changed_pixels": count, "total_pixels": total,
                "changed_percent": round(100 * count / total, 3) if total else None}

    return {"size": [width, height], "edit_box_pixels_xyxy": box,
            "max_channel_threshold_0_255": threshold,
            "inside": summarize(inside_count, inside_pixels),
            "outside": summarize(outside_count, outside_pixels)}, changed


def save_sheet(path, before, after, mask, box):
    difference = ImageOps.grayscale(after).convert("RGB")
    difference = Image.blend(difference, Image.new("RGB", after.size, "#fcf7ed"), 0.77)
    difference.paste("#a63840", (0, 0, *after.size), mask)
    outlined = difference.copy()
    draw = ImageDraw.Draw(outlined)
    draw.rectangle((box[0], box[1], box[2]-1, box[3]-1), outline="#1e714c", width=max(1, before.width//350))
    cell_w = min(500, before.width)
    cell_h = max(1, round(before.height*cell_w/before.width))
    sheet = Image.new("RGB", (3*cell_w+32, cell_h+40), "#faf6ea")
    labels = ["Before", "After", "Red: changed   Green: edit box"]
    for i, plate in enumerate((before, after, outlined)):
        x = 8+i*(cell_w+8)
        sheet.paste(plate.resize((cell_w,cell_h),Image.Resampling.LANCZOS),(x,27))
        ImageDraw.Draw(sheet).text((x,7),labels[i],fill="#251d22")
    sheet.save(path, format="PNG")


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("before", type=Path)
    p.add_argument("after", type=Path)
    p.add_argument("--edit-box", type=edit_region, required=True, metavar="L,T,R,B",
                   help="Normalized coordinates, origin at top left. Right and bottom are exclusive.")
    p.add_argument("--threshold", type=int, default=24, help="Mark pixels where any RGB channel changed by more than this amount.")
    p.add_argument("--sheet", type=Path, help="Optional PNG of both plates and their change map.")
    args = p.parse_args()
    if not 0 <= args.threshold <= 255:
        p.error("Threshold must be from 0 to 255.")
    if args.sheet and args.sheet.resolve() in (args.before.resolve(), args.after.resolve()):
        p.error("Use a separate output file for the sheet.")
    try:
        before, after = load_plate(args.before), load_plate(args.after)
        result, mask = inspect(before, after, args.edit_box, args.threshold)
        if args.sheet:
            save_sheet(args.sheet, before, after, mask, result["edit_box_pixels_xyxy"])
    except (OSError, ValueError) as exc:
        p.exit(1, f"{exc}\n")
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
