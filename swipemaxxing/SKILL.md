---
name: swipemaxxing
description: Swipemaxxing (인스타 쌀먹 스킬). Create finished Instagram carousels (1080x1350, photo and video slides) from a topic, in any language. Researches and checks the facts, writes the hook and one-sentence slides, finds real openly licensed photos and footage, renders the cards, writes the caption, and can help post them. Use when the user asks for an Instagram carousel, insta carousel, swipe post, slide post, card news, 카드뉴스, 인스타 카드뉴스, carrusel de Instagram, carrossel, カルーセル投稿, 轮播图, or wants a topic, article or product update turned into swipeable Instagram slides.
---

# Swipemaxxing

Topic in, a folder of ready-to-post cards out: cover, 5 to 7 one-sentence slides, closing card, caption and a credits file.

`SKILL_DIR` below means the folder that holds this file.

## 1. Know the account (first run only)

```bash
cat ~/.insta-carousel/profile.json 2>/dev/null || echo NO_PROFILE
```

If a profile exists, use it without asking again. If not, ask for one thing only: **the Instagram account link or handle**. Open the profile in a browser if you have one and read the bio and recent posts. If you cannot see it, ask for what is missing instead of guessing. Show the values below, let the user correct them once, then save:

```json
{
  "handle": "@your.handle",
  "wordmark": "YOUR NAME",
  "badge": "SPACE",
  "accent": "#C6FF00",
  "language": "en",
  "audience": "who follows this account, and what they come for",
  "tone": "how the account talks"
}
```

If the user has no account yet or wants a quick sample, use placeholders and say so.

Reply to the user in their language. Write the deck in the profile language unless they ask for another one.

## 2. Pick the topic and check it

A bare topic is enough to start. Ask only when there is no topic at all, and then offer five that fit `audience`.

Good topics carry a checkable surprise: something true that sounds wrong. Confirm every number, date, version and name with a primary source, and write the source URLs into `sources.md`. **If you cannot confirm a claim, drop it.**

## 3. Look for footage before writing the outline

What exists decides what the slides can say. Read [references/sourcing.md](references/sourcing.md), then search:

```bash
python3 "$SKILL_DIR/scripts/search_media.py" "venus nasa" --video
python3 "$SKILL_DIR/scripts/search_media.py" "magellan radar venus"
```

- Aim for 3 to 5 video slides and 2 to 4 stills. Video carries movement and texture. Stills carry proof: a named person, place, product or number.
- Show the actual thing the sentence is about. If a slide names something and you have no picture of it, change the sentence.
- Use real images. Generate one only if the user asks for that.
- Never use the same file twice in a deck, except on the closing card. Never reuse one from an earlier deck.

## 4. Write the slides

Read [references/copywriting.md](references/copywriting.md). In short:

- **Cover:** two short lines with one tension. No version numbers and no feature description.
- **Body:** one sentence per slide, two lines on the card, three at most. Every card must make sense on its own.
- **Slide 2** sets the scene. **The last body slide** asks the reader a question.
- **Closing:** wordmark, one line on what the account gives, one call to action.

## 5. Build

Create `carousels/<slug>/` with `assets/`, `deck.json` and `credits.txt`. Every field is in [references/deck-format.md](references/deck-format.md).

```bash
python3 "$SKILL_DIR/scripts/build_deck.py" carousels/<slug>/deck.json
python3 "$SKILL_DIR/scripts/check_dupes.py" carousels --deck <slug>
```

The builder picks a typeface for the language, flips the layout for right-to-left scripts, shrinks cover lines that are too long, blurs the photo behind the caption, crops everything to 4:5 and keeps each clip under 1 MB. Add `--reel` for a 1080x1920 version.

## 6. Look at it

**Open `output/contact-sheet.jpg` and look.** It shows every still, plus the start, middle and end of every clip. Fix and rebuild if you see any of these:

- a clip that cuts to a different subject, or footage with its own captions, logo or watermark
- a face or object lost in the 4:5 crop (move `focus`)
- a cover you cannot read at thumbnail size
- a word stranded on its own line
- a picture that does not match its sentence

## 7. Caption

Write `caption.md`: the text to paste and nothing else. The rules are in the copywriting reference. If a licence requires attribution (any CC BY or CC BY-SA file), the credit line goes in the caption. Check `credits.txt`.

## 8. Hand over, or post

Show the contact sheet, the caption, the folder path and any file whose licence is unclear.

If the user wants it posted, follow [references/publishing.md](references/publishing.md). **Never press Share until the user has seen the final preview and said yes to this post.**

## Several decks at once

Agree on the list of topics first. Then make one folder per deck, vary the cover pattern, and show one contact sheet per deck instead of asking about each slide.
