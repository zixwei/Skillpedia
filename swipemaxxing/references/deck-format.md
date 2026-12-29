# deck.json

One file describes the whole carousel. Paths are relative to it. A complete example is in [`examples/venus`](https://github.com/chacha95/swipemaxxing/tree/main/examples/venus).

```json
{
  "lang": "en",
  "swipe": "SWIPE FOR MORE",
  "duration": 5,
  "brand": { "wordmark": "SLOW ORBIT", "badge": "SPACE", "handle": "@your.handle", "accent": "#C6FF00" },
  "slides": [
    { "type": "cover", "src": "assets/01.mp4", "tag": "Venus", "lines": ["The day outlasts", "the year"] },
    { "type": "body", "src": "assets/02.jpg", "text": "Turning once on its own axis takes it <em>243</em>." },
    { "type": "closing", "src": "assets/02.jpg", "mark": ["Slow", "Orbit"], "tagline": "One odd fact about space", "cta": "Save this for tonight" }
  ]
}
```

## Deck

| Field | Default | Notes |
|---|---|---|
| `lang` | `en` | BCP 47 tag such as `es`, `ko`, `ja`, `zh-Hant`, `ar`. Sets the typeface and text direction. |
| `swipe` | `SWIPE FOR MORE` | Translate it. |
| `duration` | `6` | Seconds per video slide. Keep it at 3 or more. |
| `brand.wordmark` | required | On the cover and every body slide. |
| `brand.handle` | required | On the closing card. |
| `brand.badge` | none | Small label next to the cover wordmark, such as a category. |
| `brand.accent` | `#C6FF00` | Pick a light colour: it sits on dark cards, and the button text on it is black. |

## Slides

| Field | On | Notes |
|---|---|---|
| `type` | all | `cover`, `body` or `closing` |
| `src` | all | `.jpg .png .webp` make a JPG card; `.mp4 .webm .mov` make an MP4 card. A closing card is always a JPG; from a video it uses the first frame. |
| `focus` | all | `[x, y]` from 0 to 1. Which part of the source survives the crop. Default `[0.5, 0.5]`. |
| `start`, `duration` | video | Seconds into the clip, and how long to keep. |
| `lines` | cover | One string per line. Lines never wrap; long ones shrink. |
| `tag` | cover | Optional pill over the photo: the product, person or place. |
| `text` | body | One sentence. Wrap the key words in `<em>` for the accent colour, once per slide. |
| `mark`, `tagline`, `cta` | closing | `mark` is a list of lines. |

`<em>`, `<b>` and `<br>` work in any text. Everything else is escaped.

## Output

```
output/cards/01.mp4, 02.jpg ...   upload these in order (1080x1350)
output/contact-sheet.jpg          check this first
output/reel.mp4                   with --reel (1080x1920, silent)
```

For a second language, put `deck.ko.json` next to `deck.json`. Both use the same assets, and its cards go to `output/ko/`.

Clips are H.264 with a silent audio track. Add music inside Instagram, where it is licensed.

To change the look, edit `assets/template.html`. It is plain HTML and CSS.
