# Finding pictures and footage

## Where to look

| Order | Source | Good for |
|---|---|---|
| 1 | Files the user gives you | Anything. Ask if they have some. |
| 2 | `search_media.py` (Wikimedia Commons) | People, places, science, history, industry. Photo and video. |
| 3 | `--source openverse` | Everyday scenes, Flickr photos |
| 4 | `--source met`, `--source artic` | Paintings and objects (CC0 only) |
| 5 | Official press kits and media libraries | Product shots, launch footage. Read their terms first. |

Search for physical things, not ideas. "Data center cooling" finds footage. "Artificial intelligence" finds lecture recordings.

## Rights

- "It is on the internet", "it is for education" and "I will credit them" are not licences.
- CC0 and public domain: free to use. CC BY: credit the author. CC BY-SA: credit, and the finished card may need the same licence. NC: not for business accounts. ND: cannot be cropped or captioned, so not usable here.
- An open copyright licence does not cover logos, or the privacy and publicity rights of people in the picture. Do not imply that someone endorses the account.
- For company screenshots and demo videos without a stated licence, tell the user which files they are and let them decide.
- `--get` writes the credit line to `credits.txt`. Add a line yourself for files from anywhere else.

## Downloading

Search results can change order between runs. Pick from the list, then download by exact title:

```bash
python3 "$SKILL_DIR/scripts/search_media.py" "File:Venus in a Minute o-KMLF-OPtg.webm" \
  --video --get 1 --start 57 --seconds 4 --out carousels/venus/assets/01.mp4
```

`--start` and `--seconds` fetch only that part. Commons originals can be hundreds of MB. Send requests one at a time; parallel ones get blocked.

To find the right moment in a long clip, make a sheet with one frame every 3 seconds and look at it:

```bash
ffmpeg -i clip.mp4 -vf "fps=1/3,scale=240:-2,tile=8x8" -frames:v 1 scan.jpg
```

## Choosing

- **Cover:** compare at least three candidates at thumbnail size. Strange, simple shapes beat crowded scenes: one object, strong contrast, nothing important in the bottom third.
- **Body:** the caption covers roughly the bottom fifth. Keep the subject above it.
- Every image must survive a 4:5 crop. If a wide screenshot loses its meaning when cropped, capture it narrower or choose another.
- Prefer sources at least 1350 px tall. Avoid clips with their own subtitles or watermark.
- Do not fill half the deck from one source file.
