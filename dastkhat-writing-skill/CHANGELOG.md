# Changelog

Versions up to 1.4.0 are from the upstream project [ali2000hos/persian-writing](https://github.com/ali2000hos/persian-writing).

- **2.4.0**: Features from a survey of other Persian-writing skills.
  New `references/translation.md` (EN↔FA routes, twelve translationese
  pitfalls, seven review lenses, glossary rules), `references/locale-dates-numbers.md`
  (fa-IR vs Dari, Solar Hijri dates, تومان/ریال, separators, weekend, تعارف
  and address form) and `references/iran-market-copy.md` (claims check,
  payment/OTP/delivery microcopy, no invented urgency). `fa_lint.py` gains
  `--translationese`, `--json` and a `tatweel` check. Evals 5–7 added.
- **2.3.0**: Anything important goes inside «گیومه»: key terms, names of
  buttons and menus, titles, quoted words, and the one point a sentence
  hinges on. It replaces bold and italic inside Persian sentences, applies
  to all three styles, and existing «» are never removed when editing.
  Rules in `references/orthography.md` §4.1.
- **2.2.2**: Single-file edition renamed to
  `universal/dastkhat-writing-universal.md`; all links updated.
- **2.2.1**: The single-file edition (`universal/`) now includes the
  styles, Academy spelling and plain-documentation guides, and its header
  states the خودمونی default. The register procedure in `writing-style.md`
  now maps to the three styles and ends in خودمونی instead of
  formal-but-human, so the skill no longer contradicts itself.
- **2.2.0**: Dastkhat Bar is the default font for titles, headings and
  visuals (covers, posters, slides, social images); Vazirmatn stays the body
  font. Four weights bundled in `assets/fonts/` with their OFL license;
  family names per format, CSS `@font-face` and glyph coverage in
  `references/fonts.md`.
- **2.1.0**: Three named styles in `references/styles.md`: **خودمونی**
  (default: «رو»، میشه/می‌خوام، relaxed tone), **معمولی** (newspaper/blog
  standard) and **رسمی** (letters, official texts). `fa_lint.py --style`
  checks the chosen style (را/رو consistency, attached می only flagged outside
  خودمونی).
- **2.0.0**: Dastkhat fork. New `references/imla-academy.md` (Persian
  Academy دستور خط: joined/separate writing, hamza, tanvin, homophone traps,
  Academy word choices, conflict order) and `references/neutral-documentation.md`
  (plain-formal docs, UI strings and error messages, number+noun singular,
  units/dates per CLDR, terminology, inclusive language), distilled from the
  Microsoft fa-IR style guide, CLDR, Persian-HIG and W3C alreq. Routing and
  register rules in SKILL.md updated.
- **1.4.0**: source-faithful academic paraphrase. Rewriting a paper into a
  thesis chapter now follows one rule: change wording and structure only. No
  inference or bridging link is added, nothing is dropped, and every qualifier
  keeps its strength: a mapping table for approximately, mainly, may, suggest,
  up to, at least, significantly and more, plus the four drifts that change a
  finding (rounding, hardening, softening, scope creep). The researcher's own
  reasoning is marked «این بخش در مقاله وجود ندارد» rather than folded in, and
  a four-question fidelity check runs before handover (academic.md §5.5). Also
  new: instruction-residue and decorative-vocabulary tells, list-vs-prose rules
  for thesis parts, and §7.5 on house style. A department's banned-word list is
  honoured, but never at the cost of a hedge the source has, and a negative
  finding is never rewritten as a positive one. The linter no longer reads
  section references (§5.5) as Latin digits.
- **1.3.9**: Persian text that mixes in English words no longer renders
  backwards. Chat apps, GitHub, Telegram and most editors set a paragraph's
  direction from its first letter, so a Persian line opening with a Latin word
  («React یک کتابخانه است.») displayed left-to-right: wrong alignment, the
  period on the wrong side, words scrambled. New non-negotiable rule: every
  Persian sentence, bullet, heading and table cell starts with a Persian word
  («کتابخانه‌ی React…»), with a full guide in orthography.md §9.
  `fa_lint.py` reports offending lines as `bidi-start`, and the new opt-in
  `persian_cleanup.py --bidi` adds an invisible RLM (U+200F) to exactly those
  lines for plain-text output. It skips code and English lines, is idempotent,
  and is never applied by default. Reported by
  [@aliamini587](https://github.com/aliamini587) in
  [#4](https://github.com/ali2000hos/persian-writing/issues/4).
- **1.3.8**: `--edit` stopped corrupting the non-prose inside Persian
  documents. URLs (`?lang=fa` became `؟lang=fa`), email addresses, IBANs,
  international phone numbers, software versions, DOIs and English citations
  are now protected before the typographic pass, so their digits and
  punctuation stay exact. Fixed: ezafe on a final ه produced a doubled heh
  (`خانهۀ` → `خانهٔ`); the prepositions بی/در/بر were fused onto verbs
  (`در گفتن` → `درگفتن`); `أ` and `ؤ` were stripped of hamza, turning
  standard spellings like مؤلف، تأکید، سؤال into nonstandard ones; «تر و تازه»
  got a ZWNJ; commas inside numbers now become the Persian thousands separator
  (`۴٬۷۵۰٬۰۰۰`); deliberate wide spacing (signature lines, aligned columns)
  survives. `fa_lint.py` shares the same protected regions, no longer flags
  -انه adverbs (همکارانه) as هکسره, and skips the rhythm warning on technical
  text. `verify_docx.py` reads style-level `w:rtl`/`w:cs`/`w:szCs` from
  `styles.xml`, and `verify_pdf.py` ignores en-dashes in numeric ranges.
  First test suite added under `tests/`. Contributed by
  [@nimagh-18](https://github.com/nimagh-18) in
  [#3](https://github.com/ali2000hos/persian-writing/pull/3).
- **1.3.7**: the linter stopped crying wolf. Unicode codepoint notation
  (`U+06CC`) was reported as Latin digits and rewritten by `convert_digits`
  into `U+۰۶CC`, which damaged the typography documents this toolkit exists
  for. Persian rules are now scoped to Persian prose: an em dash or Latin
  comma is flagged only between two Persian words, so bilingual glosses and
  English sentences quoting a Persian term are left correct instead of being
  reworded. Deliberate error examples can be marked with
  `<!-- fa-lint-ignore-next-line -->` or a `…-start`/`…-end` block, and `--fix`
  restores them instead of quietly repairing them. Also fixed: `--fix` glued
  punctuation onto Markdown list markers (`- !` → `-!`), and the dictionary is
  now located by search rather than one hardcoded path, so the scripts work
  from any call site while the repository keeps a single copy. Across the
  bundled docs, reported issues fell from 246 to 73 with no rule weakened;
  `references/orthography.md` now passes clean. The codepoint bug was found and
  fixed by [@bbmo9892-cpu](https://github.com/bbmo9892-cpu) in
  [#2](https://github.com/ali2000hos/persian-writing/pull/2). New
  `CONTRIBUTING.md` documents the design contract.
- **1.3.6**: `--edit` no longer damages structured files. Code fences, inline
  code and table rows are now lifted out before the typographic pass and
  restored unchanged, and leading indentation is preserved. Previously the
  Persian rules ran over everything: straight quotes inside a code block became
  «guillemets» (breaking the code), ASCII digits became Persian, and collapsing
  runs of spaces flattened both indentation and table alignment. Verified across
  four real reference files and nine edge cases; the pass is idempotent.
- **1.3.5**: fixed a silent structure-destroying bug: `persian_cleanup.py --edit`
  used `\s` in its punctuation-spacing rules, and since `\s` matches newlines, a
  sentence-ending period followed by a blank line collapsed into one line. Running
  it on a Markdown file merged paragraphs and folded lists into prose. Both rules
  now use `[ \t]`, a trailing newline is preserved, and the behaviour is verified
  against a real reference file (line count, blank lines, headings and table rows
  all unchanged). Repo banner added.
- **1.3.0**: the mechanism behind AI-sounding prose (predictability and uniformity),
  measured on the bundled samples, plus `fa_lint.py --rhythm` for sentence-rhythm
  hints; evidence on AI-detector unreliability and its heavy bias against
  second-language writers, with an explicit boundary: this skill improves writing
  and never helps disguise authorship.
- **1.2.0**: content craft from professional editorial practice: point-of-view
  discipline (impersonal / second person / «ما»), separation of teaching from
  selling, the واقعیت-نظر-پیش‌بینی-ادعا distinction and source-fidelity rules,
  six body patterns for educational content, and a Telegram/Instagram module
  (formats, hooks, carousels, reels, stories, captions, repurposing, and the
  bidi reason the first word after an emoji must be Persian).
- **1.1.0**: هکسره detection (ezafe kasre vs the colloquial «ـه» clitic) with a
  dictionary-backed linter in both directions; OOXML package-integrity validation
  (Content_Types ordering, dangling relationships, malformed XML, control chars)
  and `--sanitize` to strip the Word-for-Mac template artifacts python-docx
  inherits (the classic "file is corrupt" fingerprint). Repairs are validated
  before replacing the original.
- **1.0.2**: verified RTL fixes: section-level `<w:bidi/>` position (silent column reversal), built-in list numbering producing Latin digits, Word template heading colors, font fallback. New `scripts/verify_docx.py` with `--fix`.
- **1.0.0**: initial release: 4 registers + detection procedure, 18 AI-tell
  patterns, paknevis+davat cleanup with frequency-ranked spell-check, RTL
  recipes for docx/pptx/html/xlsx/images, PDF verification, academic + SEO +
  copywriting modules, Vazirmatn/Lalezar bundled. Benchmarked at 100% vs 79%
  (with/without skill) on register, orthography and RTL-structure assertions.
