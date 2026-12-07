# The two frames that changed the drawings

The art team attached these two JPEGs from makemepulse's *Nomadic Tribe* to the Gemini conversation. The creator's making-of was published by Awwwards in April 2019. The original files can be viewed directly at the publisher. [Making-of and credits](https://www.awwwards.com/nomadic-tribe-by-makemepulse-wins-site-of-the-month-february.html)

| Original attachment | What to look at | Publisher file |
| --- | --- | --- |
| Nomadic-Tribe-Flower.jpg · 941 × 575 | A solitary blue flower with a thin stem interrupts an open green field. Observe how much space the plant needs before you add more blossoms. | [View the flower](https://assets.awwwards.com/awards/gallery/2019/03/image02.jpg) |
| Nomadic-Tribe-Island.jpg · 1500 × 917 | Tiny dark figures gather around enormous pale crystals. The relative sizes do more to establish the scene than detail on the figures. | [View the island](https://assets.awwwards.com/awards/gallery/2019/03/image03b.jpg) |

To obtain the **exact two JPEGs**, use the publisher links or run this optional helper from the repository root with Python 3.8 or later. It requests only those two URLs, verifies each SHA-256 against the original attachment and saves them locally under the original names.

```sh
python3 ink-and-motion/scripts/get_source_frames.py
```

From an installed copy of the skill, run `python3 scripts/get_source_frames.py` inside the skill directory. Use `--directory /path/to/study` to choose a different folder. The destination defaults to `assets/source-frames/` inside the skill. The cover and later study images in `assets/case/` are optimized review copies of the Gemini illustrations.

The published skill links to the artist's frames at their source. Their credits and rights remain with their respective owners. A separate drawing and a rough position guide were used later as editing attachments. The [actual prompts](prompt-history.md) identify which image governed the art and which supplied the size boundary.
