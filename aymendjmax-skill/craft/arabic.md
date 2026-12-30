# Arabic and right-to-left text
- Use an Arabic typeface from the client's identity. Without one, propose an open font (IBM Plex Sans Arabic, Tajawal, Cairo) and keep the file in the project.
- Load it before the first frame:
  `const f = new FontFace('Brand', 'url(fonts/brand.woff2)'); document.fonts.add(f);` then `fonts: ['600 80px Brand']` in `Motion.create`.
  Browsers may block font files on `file://`: embed the font as a data URL.
- Include `engine/text.js` and use `Motion.words`. Animate words, never letters; no letter spacing; no typewriter effect.
- Line height about 1.5 so diacritics are not clipped.
- Mixed Arabic and Latin: check the word order in an exported still. Put punctuation with its word.
