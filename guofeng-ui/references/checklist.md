# Before you deliver — self-check

Run this on every page before handing it over. If you can open a browser, look; if you can't, check the source against each line. Fix what fails, then check again. Report anything you couldn't verify.

## 1. Look at it three times
- [ ] **Desktop light** (~1280px), **desktop dark**, **phone** (375px). Screenshot each if you can.
- [ ] Nothing overflows sideways on the phone (`document.documentElement.scrollWidth` equals the window width).
- [ ] Dark mode: every text readable, seals and accent still visible, no white boxes left over.
- [ ] Reload once and watch the first screen: settled in ≈ 2s, heading readable within 1s, seal lands last (motion.md).
- [ ] Scroll to the bottom: nothing stays invisible (a reveal that never fired = content lost).
- [ ] No console errors.

## 2. Count — these are the rules people notice when broken
| Rule | Limit | How to check |
|---|---|---|
| Primary (ink) button | 1 per view region (header, hero, featured plan, form) | each region has at most one filled ink button; everything else line / ghost |
| Accent colour | 1 key use per view (AI action, seal, one word) | no accent fills, no accent body text, no accent on more than ~2 things per screen |
| Seals | 1 per screen region + chapter seals (≤ 5) + brand seal | count `.gf-seal` per screen |
| Pattern fields | 1 per view, default opacity ≈ 0.1 | a pattern strip doesn't count; a second field does |
| Showpiece motion | 0 / 1 / 1 per view (dianmo / tihua / changjuan) | verse inking, handscroll, ink-spread never together |
| Vertical verse | ≤ 2 columns, ≤ 10 characters each | |
| Fonts | brush font ≥ 20px and ≤ ~20 characters; body sans (or Song for long-form reading) | |

## 3. Level and theme fit the request
- [ ] Level matches the page type **and** the user's words (restraint wording steps down; product UI stays dianmo).
- [ ] Theme matches the subject (ink: literature, tea, writing; song: ceramics, craft, quiet; qinghua: brands, museums, gifts; festive: festivals, openings; imperial: palace / heritage brands, premium gifts; dunhuang: cultural tourism, museum education). Festive pieces (couplet, 福, lanterns) ≤ 1 couplet and ≤ 2 lanterns per screen; couplets are real, correctly paired lines.
- [ ] Decoration marked `data-gf-min` / `data-gf-max` where it should disappear at other levels.

## 4. Code that keeps the style working
- [ ] Only semantic tokens in page CSS (`var(--text-2)`, `var(--accent)`…); palette tokens only for fixed illustration colours. No raw hex.
- [ ] Kit files copied, not retyped; CSS in kit order; head.js inline in `<head>`.
- [ ] Every class used exists in `classes.md` or in your own page CSS.
- [ ] Every Enter-to-submit input keeps the IME guard.
- [ ] Framework project: frameworks.md checklist done (observe on route change, static reveal classes).

## 5. Content
- [ ] No placeholder text left where the user gave real content; sample content clearly marked where they didn't.
- [ ] Verse is original or attributed; dates, solar terms and dynasties are right.
- [ ] Images have `alt`; decorative SVG has `aria-hidden="true"`; charts have an `aria-label` that states the takeaway.

## 6. Tell the user
In your reply, say in one or two lines which theme and level you chose and why, and list anything from this checklist you could not verify.
