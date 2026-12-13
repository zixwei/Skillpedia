---
name: artled
description: Design websites, landing pages, dashboards and app UIs that do not look AI-generated. Picks one of four art-led styles (Painted, Woodblock, Gouache, Poster), writes a DESIGN.md, makes or briefs the art, builds from a starter, and checks the result against a rulebook (no fake stats or testimonials, WCAG AA contrast, real mobile layouts, every state, honest copy). Use for any landing page, marketing site, pricing page, product site, SaaS dashboard, admin panel or app screen, for a redesign of a page that "looks generic", or when the user gives only a one-line brief.
---

# artled

Most people prompt in one line: "make a site for my bakery", "build a dashboard for my energy app".
Without guidance the agent answers with the same template: a purple gradient, three feature cards,
an invented "10,000+ happy users" and a testimonial from someone who does not exist. artled replaces
that habit with a workflow, four distinct visual styles and a rulebook every result has to pass.

Read this file, then `RULES.md`, then the style file you pick. Load `references/` only when a step
needs it. Every word on the page follows the `artled-copy` skill.

Before the first edit, say once: `artled active: <style>, rules during, gate at the end.`
For an existing site the user wants reviewed rather than rebuilt, use audit mode (RULES.md).

## antislop, loaded alongside

This package bundles the antislop skills unchanged. artled builds on them, so load them with it:
the `antislop` core (its `antislop.md` sits beside its `SKILL.md`) on every task, plus the one that
matches the work.

| Work | Load with artled |
|---|---|
| Any interface: colour, layout, components, motion, performance | `antislop-ui` |
| Text of any kind | `antislop-copywriting`, with `artled-copy` |
| Contrast, keyboard, focus, states | `antislop-human` |
| Layouts from phone to desktop | `antislop-layoutmobile` |
| Code comments | `antislop-code`, with `artled-code` |
| Generated images or video | `antislop-media`, with the style's Media Lock |

Where the two rule sets differ, the stricter reading wins. artled sets the antislop mode to `during`
(rules apply while you work, its Delivery Gate runs before delivery alongside the artled Gate), so
do not stop to ask for a mode. Where antislop asks for the `design-direction` skill or a DESIGN.md,
workflow steps 1 to 3 below write that DESIGN.md.

## The four styles

All four share one structure: a full-bleed artwork of what the product means, one huge headline in the
calmest part of it, one glass bar with something real, cards in the art's colours, the art returning
in bands, and a final call to action on art. Apps and dashboards in every style follow the product UI
rules (U1 to U12) and open on a banner cut from the same art set.

| Style | Medium | Theme | Best for | Default dials E/R/M |
|---|---|---|---|---|
| **Painted** (`styles/painted/STYLE.md`) | Anime matte painting, cel-shaded clouds | Dark | Launches, consumer products, premium tools, anything with a story | 3 / 3 / 2 |
| **Woodblock** (`styles/woodblock/STYLE.md`) | Edo-period woodblock print, indigo and keylines | Light paper | Writing, reading, calm productivity, culture, studios | 2 / 3 / 1 |
| **Gouache** (`styles/gouache/STYLE.md`) | Sunlit storybook painting, opaque matte paint | Light | Family, home, food, gardening, education, wellbeing | 2 / 3 / 2 |
| **Poster** (`styles/poster/STYLE.md`) | 1930s Art Deco travel lithograph, gold rays | Dark | Energy, travel, mobility, hardware, events, confident finance | 3 / 3 / 1 |

### Picking the style

Take the first of these that applies, and say which one decided it:

1. This prompt. The user names a style: "painted", "woodblock", "gouache", "poster", in any form
   ("in the Painted style", "style: poster", "/artled:woodblock", "make it gouache"). This wins, for
   this request only.
2. This project. The project's DESIGN.md has a line `style: <name>`. Use it for every page and app in
   the project.
3. Always. The agent's instruction file (`CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, `.cursor/rules`,
   `.github/copilot-instructions.md`) has a line `artled style: <name>`, or a hook injected
   `[artled] style: <name>` into the prompt. Use it unless step 1 overrides it.
4. Inferred. Match the audience and feeling: a story, a launch or a place at night means Painted;
   words, calm and craft, Woodblock; home, family and daylight warmth, Gouache; energy, travel,
   journeys and confidence, Poster. An app or dashboard takes the same style as its site.

Say the pick and the one-line reason before building ("Style: Gouache, from DESIGN.md"). The user can
switch with one word. One style per product: mixing two styles on one page is a defect.
`artled style: auto` in an instruction file means step 4.

## Workflow

Run these in order. Each step produces a file or a decision. Do not skip to code.

### 1. Read the brief, infer the rest
Write five lines and infer what is missing, saying each inference so the user can correct it: what it
is, who it is for, the moment (what the visitor feels and decides in ten seconds), the one action,
and the category default to avoid. Ask at most one question, and only when the answer changes the
identity element, for example when the product's name or meaning is unknown.

### 2. Find the idea
Every style needs one scene specific to this product, set in that style's medium. Look at the name
first, then the job, then the feeling the user wants. Write it in one line.
`references/art-direction.md` has patterns.

### 3. Write DESIGN.md
Copy `templates/DESIGN.template.md` to the project root and fill it with the style's tokens as the
starting point, adjusted to the idea. Set the dials. Write the "never" list. Run
`scripts/contrast-check.py` on every text pair and record the ratios (H7).

### 4. Write the build prompt
Fill `templates/BUILD-PROMPT.template.md`: every page and section with the question it answers, the
exact copy, the motion list with each animation's purpose, and what "done" means. Show the user a
short version, then build. This is the cheap place to change direction.

### 5. Make the art
Read `references/media-pipeline.md` and the style's Media Lock. Quote the cost and get an explicit OK
before every paid generation (H21). Without a generator, use the user's images or a clearly labelled
slot and say so. Never pass stock photos off as the concept. Export WebP at the sizes the layout uses
and list every asset in a credits file.

### 6. Build
Start from the style's `tokens.css` and the shared starter in `templates/starter/`. Use
`references/components.md` for section recipes. Keep each section's composition different from the
one before it (RHYTHM). App screens follow the U rules and `references/app-harmony.md`.

### 7. Copy
Follow `artled-copy` and Q10. Headline 3 to 6 words. One-sentence sub. Buttons name the action.

### 8. Motion
Follow `references/motion.md` and the style's motion list. Every animation has a one-line purpose
and stops under `prefers-reduced-motion`.

### 9. Something real
At least one element is real: live data from a public API, a working calculator, a real search or a
real demo, with loading, empty and error states (`references/live-data.md`).

### 10. Honest by default
`references/honesty.md`: sample data carries a visible label, and nothing is invented.

### 11. Verify and report
`references/checklist.md` in a real browser at 390, 820 and 1440px, then `node scripts/audit.mjs
<site>`, then the Gate report from RULES.md with evidence on every line. A report with a FAIL is not
delivered.

## Files

- `RULES.md`: the rulebook and the Gate
- `styles/<style>/STYLE.md`: identity, tokens, type, components, motion, Media Lock, S rules, never
  list
- `styles/<style>/tokens.css`: drop-in CSS custom properties for the style
- `references/`: art direction, media pipeline, components, motion, live data, app harmony, honesty,
  checklist, accessibility, WCAG, Core Web Vitals, production baseline
- `scripts/audit.mjs`, `scripts/contrast-check.py`: machine checks
- `templates/`: DESIGN.md and build prompt templates, starter HTML, CSS and JS
- `../antislop*/`: the bundled antislop skills (core, UI, copywriting, human, layout, code, media)
