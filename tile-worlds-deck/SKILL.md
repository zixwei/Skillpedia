---
name: tile-worlds-deck
description: Make an interactive 3D presentation on any subject as one offline HTML file, the same product as «أوان» (Awan.html) - a living floor of tiles, a camera that dives from one slide into the next, and a world on every slide that viewers press - with optional voice, music and effects. The author writes one deck.json; bundled scripts build the page, check it in a browser and say in words what to fix. Arabic RTL and English. Use whenever someone asks for a deck or an explainer page "like Awan", «مثل عرض أوان», «مثل Awan.html», «بنفس أسلوب أوان», «عرض تفاعلي ثلاثي الأبعاد», «عرض البلاطات», «عوالم متداخلة», «صفحة ما هو كذا», an interactive or 3D HTML presentation of a product, plan, report, course or idea, or a deck that plays itself with narration. Not for .pptx files or MP4 video.
---

# Tile worlds deck

You write **one file, `deck.json`**. The engine in this folder is the code of the Awan page itself; it draws, moves, frames, colours and sounds everything. You choose what each slide says and which of 19 worlds says it.

`SKILL` below is the folder of this file. The scripts need Node 20+ and Chrome (or Chromium, Edge, or Playwright's browser), and install nothing.

## Rules

1. **Never write HTML, CSS, JavaScript or shaders for a deck, and never edit the built HTML.** Everything is in `deck.json`. If a world lacks what you need, use another world, or `model`, which builds anything.
2. **Use only names the library has.** Icons, ready things, places and fields come from `find.mjs`, not from memory.
3. **Every number, name and claim has a source** in what the person gave you or in what you looked up. When you must invent an example, say so in the deck's `note` («الأسماء والأرقام للتوضيح.»).
4. **A deck is finished when `check.mjs` says `Nothing to fix`,** every `look` line has been fixed or judged harmless, and, if you can see pictures, you have looked at the four contact sheets it makes.

## Make a deck

**1. Know what it must do.** Who watches, what they should believe or do at the end, and what is true about the subject. Read whatever the person gave you. Ask only what you cannot find out or safely assume.

**2. Write the story as titles.** 6 to 12 slides. Each title is a full claim that someone could agree or disagree with, in 34 letters or fewer: «التأخير يكلّفنا ساعة كل يوم», not «المقدمة» or «الإحصائيات». Read the titles alone, in order: they must tell the whole story. Usual path: name → the problem → its size → the answer → how it works → proof → what to do now.

**3. Give each title a world.** Ask what the title *is*, then take the world that shows it:

| The title says | World |
|---|---|
| here is its name; here is the promise | `emblem` (first and last slide) |
| this one word, number or place; this became that | `shape` |
| it happens here | `rooms` |
| the app does this | `devices` |
| scan this; the code changes | `code` |
| it is safe; it works without that | `shield` |
| these belong together; this side against that side | `groups` |
| so many of each | `counts` |
| this is more than that; it grew | `bars` |
| so many out of a hundred | `crowd` |
| first this, then that | `steps` |
| remember these | `list` |
| choose one; question and answer | `cards` |
| under this lies that | `layers` |
| all of these meet here | `hub` |
| here is the document | `pages` |
| look at this one thing; put your name on it | `exhibit` |
| see the real place | `photos` |
| here is the thing itself and its parts | `model` |

Use each world once if you can, and never twice in a row. A subject with a body (a machine, a plant, a building, an organ) deserves one `model`. `references/worlds.jpg` shows all of them.

**4. Start the file,** with the worlds in order:

```bash
node SKILL/scripts/new.mjs my-deck emblem bars crowd model steps cards emblem --title "…" --brand "#1F7A4D" --accent "#E3A83B"
```

Add `--en` for English. `brand` is the subject's own colour; every other shade is derived from it. Each slide now holds example words about something else and `"sample": true`.

**5. Read the worlds you chose, then replace the example words.**

```bash
node SKILL/scripts/find.mjs --world bars,crowd,model     # fields, limits, two examples each
node SKILL/scripts/find.mjs ماء سرعة شراكة             # icons, ready things, places for an idea
```

Write your own `title`, `text` and `data` in each slide, and `say` if the deck will have a voice (if not, delete it), then delete its `sample` line. The build refuses a slide that still has it. Fields common to all slides are in `references/deck.md`; before giving numbers to a `model`, read `references/model.md`.

**6. Build and check.**

```bash
node SKILL/scripts/build.mjs my-deck      # writes my-deck/deck.html
node SKILL/scripts/check.mjs my-deck      # five window sizes, every button pressed
```

Errors name the slide, the field and the cure. `FIX` must be fixed; `look` must be looked at. `references/fix.md` explains each message. `check.mjs` builds again by itself after a change; `--only 3,5` and `--quick` make a round shorter, but the last round is the full one.

**7. Look.** Open `my-deck/check/computer.jpg`, `phone.jpg`, `journeys.jpg` and `after.jpg`. Ask of each slide: does the world say the title even without reading it? Is it the subject's own, or could it stand in any deck? If you cannot see pictures, the words of `check.mjs` are enough to deliver; say that you did not see them.

**8. Sound, only when it is wanted.** Without it the first button still plays the deck, in silence. With it, write `say` on every slide, then:

```bash
node SKILL/scripts/sound.mjs my-deck --lines    # the lines to record
node SKILL/scripts/sound.mjs my-deck            # voice, music, effects, timing
node SKILL/scripts/build.mjs my-deck && node SKILL/scripts/check.mjs my-deck
```

Sound adds a word to the first button and a button to the bar, so the last check comes after it. Recordings go in `my-deck/voice/<slide id>.wav`; a missing one is read by the computer's voice, which is fit for a draft. Read `references/sound.md` first.

**9. Deliver `deck.html`.** One file; it opens by a double click, with no internet and nothing beside it. Tell the person: arrows, swipe or wheel to move, the buttons on each slide to touch it, the first button to play it all. Say what was invented, and what `check.mjs` still mentions.

## What makes it good

- **One idea a slide.** `title` claims, `text` adds one or two short sentences, `note` holds the detail and is seen only after a press. When words do not fit, move them to `note`; do not shrink the idea into jargon.
- **The world must carry the claim.** Colour what the title talks about (`peak`, `tone`), and leave the rest quiet. `good`, `warn` and `bad` keep their meaning through the whole deck.
- **Something to press on every slide** except the first and last. The press must teach: a number, a reason, another year. Not the same words again.
- **Let the transitions tell the story.** `in` (default) dives inside: a detail of what we just saw. `out` pulls back: the bigger picture. `flip` turns every tile over: a contrast, a new chapter, «لكن». Two or three `flip` in a deck are plenty.
- **Change the floor with the mood,** or leave it out: every world has a good one.
- **Arabic:** correct formal Arabic, one kind of digits through the deck (Western by default), Arabic marks «» ، ؛ ؟, the counted noun in its right form (3 ساعات، 11 ساعة، 100 ساعة), and vowel marks only where a word could be misread. No emoji.
- **People are small figures without faces.** `"hair": false` in `rooms` draws them without hair.

## A whole small deck

```json
{
  "title": "نوم أفضل",
  "description": "ثلاث عادات تعيد إليك ساعة نوم كل ليلة.",
  "lang": "ar",
  "theme": {"brand": "#3B4BA3", "accent": "#E8B04A"},
  "note": "الأرقام للتوضيح.",
  "slides": [
    {"id": "name", "world": "emblem", "size": "big", "title": "نوم أفضل", "text": "ثلاث عادات تعيد إليك ساعة كل ليلة.",
     "say": "نوم أفضل. ثلاث عادات تعيد إليك ساعة كل ليلة.",
     "data": {"ring": "circle", "core": {"icon": "moon"}, "color": "brand"}},
    {"id": "phone", "world": "bars", "title": "الهاتف يسرق ساعة من نومك", "text": "متوسط ساعات النوم، مع الهاتف وبدونه.",
     "say": "من ينام وهاتفه في يده يخسر ساعة كل ليلة.",
     "data": {"peak": 0, "bars": [{"name": "مع الهاتف", "value": 6, "label": "6 ساعات", "icon": "smartphone"}, {"name": "بدونه", "value": 7, "label": "7 ساعات", "icon": "moon"}]}},
    {"id": "habits", "world": "steps", "enter": "flip", "title": "ثلاث خطوات قبل النوم", "text": "ابدأ بها قبل ساعة من موعدك.",
     "say": "أطفئ الشاشات، | وخفّف الإضاءة، | ثم اقرأ صفحتين.",
     "data": {"steps": [{"name": "أطفئ", "icon": "smartphone", "note": "ضع الهاتف **خارج الغرفة**."}, {"name": "خفّف", "icon": "lamp", "note": "مصباح واحد خافت يكفي."}, {"name": "اقرأ", "icon": "book-open", "note": "**صفحتان** من كتاب ورقي."}]}},
    {"id": "tonight", "world": "emblem", "title": "ابدأ الليلة", "text": "الهاتف خارج الغرفة، والكتاب بجانب السرير.",
     "say": "ابدأ الليلة، | وستشعر بالفرق غدًا.",
     "data": {"ring": "circle", "core": {"icon": "sun"}, "color": "accent"}}
  ]
}
```

Longer ones to learn from: `examples/saqya/deck.json` (a neighbourhood project, 10 slides), and `examples/worlds-ar` and `worlds-en` (every world once). Learn how they are built; do not reuse their words, colours or order.

## Without a terminal

If you can only write text, write the whole `deck.json` (read `references/worlds.md` for the fields) and give it to the person with `player.html` from this folder. They open `player.html`, paste or drop the JSON and its pictures, and press start; it lists any mistakes in words for you to correct, and saves the deck as one file. It has no recorded sound, and nobody has checked the sizes, so keep well inside the letter limits.

## The files

| File | When |
|---|---|
| `references/worlds.md`, `worlds.jpg` | the fields of every world with examples; read one at a time with `find.mjs --world` |
| `references/deck.md` | fields of the deck and the slide: theme, fonts, floors, transitions, `say`, words of the buttons |
| `references/model.md`, `things.jpg` | building an object; the 36 ready things and their sizes |
| `references/places.jpg` | the 17 places of `rooms` |
| `references/sound.md` | recording, voices, music, timing |
| `references/fix.md` | what to do for each message of the build and the check |
| `references/engine.md` | only to change the library itself: a new world, thing or icon |
| `scripts/doctor.mjs` | when a script does not run: says what this machine lacks |
