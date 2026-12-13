# artled rules

The rulebook every artled build follows, whatever the style. It has hard rules (H), purpose rules (P),
quality locks (Q), product UI rules (U), craft principles (C), the liveliness dials and the Gate. Each
style in `styles/` adds its own S rules on top. Text rules live in the `artled-copy` skill and apply to
every word on the page. Origins and licences are in `CREDITS.md` at the repository root.

## How the rules run

- Apply the rules while you write, not after. Before the first edit, say once:
  `artled active: <style>, rules during, gate at the end.`
- Audit mode, for an existing site or app: produce a numbered findings list, each with its rule
  number, tier and one-line reason (H = HIGH, P and U = MEDIUM, Q = LOW). Change nothing until the
  owner picks numbers. Save it as `artled-audit-YYYY-MM-DD.md`.
- Three steps never skip: settle direction before building (H16), ask before creating identity
  assets or spending money (H5, H21), run the Gate before delivering (H14).
- Machine checks first, eyes second. `scripts/audit.mjs` and `scripts/contrast-check.py` catch what
  review misses. A clean run is necessary, not sufficient.
- When two rules seem to disagree, the stricter reading wins. The same holds between these rules and
  the bundled antislop skills, which load alongside (see SKILL.md); their Delivery Gate runs with
  this one.

## The core idea

A technique is never banned for existing. It is rejected when it has no purpose. Before using a
visual technique, write down what it serves (Q9). Removing slop is half the job: a page with no slop
and no life is a sterile default, which also fails.

> Swap the logo and product name. Would the design still belong to this product?

If yes, start over. In every artled style something specific to the product answers this question: the
painting, the illustration, the data or the object.

## Craft (C1 to C7)

| # | Principle | In practice |
|---|---|---|
| C1 | Intentional. Every decision has a reason you can say. | DESIGN.md records the reason for palette, type, shapes and motion. |
| C2 | Complete. Every interactive element works or does not exist. | Demos are real apps in demo mode; calls to action go somewhere. |
| C3 | Content-driven. Sections exist because the content needs them. | Each section in the build prompt names the question it answers. |
| C4 | Resilient. Every state, theme, breakpoint and keyboard path holds up. | Loading, empty, error, retry; checks at 390, 820 and 1440px. |
| C5 | Evidenced. Facts are real and checkable, or absent. | Live data, the product's own data, or a labelled sample. |
| C6 | Meaningful. The visuals depict what the product means. | The style's identity element is about this product, not the category. |
| C7 | Harmonious. Site, pricing, legal pages and app read as one company. | Shared tokens, type, shapes and icons across every surface. |

## Tier 1: Hard rules (absolute)

Breaking any of these fails the Gate, whatever the purpose.

### H1 No em dashes, natural text

No em dash in any text the agent writes. Use a full stop, comma, colon or parentheses. Text reads as
written by a person (see `artled-copy`). A user's own sample that uses em dashes is a direction: name
the character and the rule, ask, keep only if the owner says so.

### H2 Mobile is designed

No horizontal overflow, nothing escaping its container, no colliding cards, a usable navbar, tap
targets of at least 44px, and consistent spacing at every breakpoint.

### H3 No number without a source

If real data is not available, show no number. Empty beats deceptive.

### H4 No invented testimonials

No AI avatars, invented names, job titles or reviews. No testimonial section without real,
verifiable quotes.

### H5 Ask before identity assets

Logos, photos of people, statistics, testimonial identities and the navigation structure are asked
for, or shown as honest placeholders (`[LOGO]`, initials, `[REAL DATA]`). With explicit instructions,
generate directly.

### H6 Navigation goes somewhere

Every nav item has a real destination. Unbuilt features are left out or labelled "Coming soon".

### H7 Contrast meets WCAG AA

4.5:1 for normal text, 3:1 for large text (24px, or 18.5px bold). For text on images or gradients,
measure the lightest point under the glyphs, not the average.

### H8 Every control works

A link to a section that exists, a dialog that opens and closes with Escape, a toggle, an external
action or a form with feedback. No dead buttons. A placeholder needs a code `TODO` and a visible
"Coming soon". Calls to action without a backend use a real `mailto:` with a subject.

### H9 Every data view has its states

Empty, loading and error, each saying what is happening and what to do next.

### H10 No template FAQ

Every question is a real concern of this product's users, or there is no FAQ.

### H11 Keyboard first-class

Everything is reachable and operable by keyboard in visual order. Enter and Space activate; Escape
closes dialogs and menus; focus is always visible (never `outline: none` without a stronger
replacement); a skip link on long pages.

### H12 No patch scripts

Features are written in the source, never added by scripts that rewrite shipped files with string
replacement. Generators that build pages from templates are fine.

### H13 Every theme you ship works

With a theme toggle, both modes are designed and verified, including contrast and every component.

### H14 Verify before delivering

Run it. Read the console. Click every control and watch it work. Check 390, 820 and 1440px and every
theme. Report the click-through element by element.

### H15 No fabricated claims

No invented security, compliance or performance claims, statistics or names.

### H16 Direction before building

Load DESIGN.md or explicit brand guidance. Without it, run the workflow's direction step or ask.
Never fall silently into a default. A direction that asks for a named slop pattern is named, cited by
rule, asked about and recorded.

### H17 Real content or a labelled placeholder

Every claim, feature, statistic, nav item or visual is real or explicitly marked as a placeholder. An
empty section beats a fabricated one.

### H18 Accessible semantics

Pointer cursor on enabled controls and `not-allowed` on disabled ones. Actions are `<button>`,
navigation is `<a href>`. Every control has an accessible name; icon-only buttons have `aria-label`
and the icon `aria-hidden="true"`. Every image has `alt` (empty when decorative). Every field has a
visible label. Hover, active and disabled states differ by more than colour. Motion stops under
`prefers-reduced-motion`; anything moving over five seconds can be paused. Pages have `<html lang>`,
a unique `<title>`, landmarks, one `h1`, no skipped heading levels, and never block zoom.

### H19 Performance basics

Every `<img>`, `<video>` and `<iframe>` has width and height or an aspect ratio. The largest
above-the-fold image is in the HTML with `fetchpriority="high"` and never lazy. Late content has
reserved space. No render-blocking third-party script in `<head>`. Never report a performance number
you did not measure.

### H20 Generated media is honest

No text baked into images. No generated person presented as a customer, team member or reviewer
(figures from behind or in silhouette only). No generated screenshot presented as the product. Every
kept asset is inspected at full size and listed in a credits file.

### H21 Spending needs approval

Before every paid generation or billed API call: get the exact quote, tell the owner the cost and what
each item is for, wait for an explicit OK. Approval covers that request only. Retry a failure once,
then report. Never loop.

### H22 Logos are checked

Logos are generated only when asked. Compare a mark with well-known marks in the same shape family
and reject close matches.

### H23 Showcase data is labelled

Demo data may look healthy, but carries a visible one-line label on the screen where it appears.
Keep it believable. Truly live parts stay live.

### H24 Owner-only claims stay with the owner

Never state prices, payment methods, refund terms, licence limits, support hours, legal entity or
jurisdiction the owner has not given. Agent-written legal pages are drafts until a lawyer reviews
them, and the owner is told so.

### H25 Failure is never shown as absence

A failed request reaches the error state; it never renders as "none", zero or empty. Retry transient
failures once.

## Tier 2: Purpose rules (allowed with a written reason)

Each technique is allowed. It fails only as a default without a stated purpose, or above its dose.
Styles may set a different dose; the style file wins for that style.

| Rule | Technique | The default to avoid | A purpose that passes |
|---|---|---|---|
| P1 | Colour and gradients | Blue to purple, purple to pink, neon, rainbow, radial orbs, coloured glows | Palette taken from the style's identity element; gradients as scrims or to encode data |
| P2 | Icons | Sparkles, robots, orbs, lightning; an icon set picked for its library look | One set for UI, each icon matching its label; custom symbols only for the product's own ideas |
| P3 | Typography | Monospace headings for a "tech" mood; wide-tracked uppercase labels; Inter by default | A face chosen for the brand with the reason written down; mono for numbers and code |
| P4 | Background | Grid squares, blueprint lines, dot patterns | The style's identity element is the background identity |
| P5 | Button arrows | An arrow on nearly every button | One arrow where direction matters |
| P6 | Badges | "AI Powered", "Beta", "New"; a pill above the H1 repeating the headline | Real status only (Live, Open, Paused) |
| P7 | Glass | Blur on navbar, cards, modals and sidebar at once | Header after scroll, bars and cards that sit on art; apps: top bar only |
| P8 | Shadow | A big soft shadow on everything | Hairline borders; shadow for one real elevation (a style file may set its own dose) |
| P9 | Glow | Glow on cards, buttons, badges, icons | None by default; one focus accent |
| P10 | Feature cards | Identical size, icon and padding for every card | Asymmetric spans with distinct content; not every idea is a card |
| P11 | Motion | Fade-up, float, scale and bounce on everything | Each animation has a written purpose and fits the MOTION dial |
| P12 | Illustration | Undraw, Storyset, 3D blobs, stock photos | Art made for this product under one Media Lock, depicting its meaning |

Also test: decorative status dots (must mark a real state, no endless pulse), coloured left stripes
(must mark a state), emoji in UI text (remove), fake terminal windows (only a real working demo),
skeleton bars posing as a product shot.

## Tier 3: Quality locks

### Q1 Structure follows content

No template layouts: hero plus three cards, hero plus fake stats, a "How it works" always in three
round steps, a bento mosaic by default, a "Trusted by" logo bar, pricing always in three columns
with the middle highlighted, a four-column footer by default, or identical centred-title-plus-grid
sections in a row. Composition variety follows the RHYTHM dial.

### Q2 Radius is a hierarchy

Consistent radii from the style's tokens. Not everything is a pill.

### Q3 Calls to action name the action

Verb plus object, specific to this product ("Check tomorrow's swell", "Start a draft"). Never "Get
Started", "Learn More", "Try Now", "Explore", "Discover" by default.

### Q4 No buzzwords

See `artled-copy` for the full list and the fixes.

### Q5 Identity

A specific palette, a typeface with a reason, a composition of its own and a clear hierarchy in every
section. Identity comes from deliberate choices, not added decoration.

### Q6 Theme by reason

Choose light or dark from the brand and the identity element, never because "dark looks tech". Apps
ship both themes (U9).

### Q7 Palette discipline

Two or three core colours plus one accent; neutrals do not count. Data roles are allowed where data
appears, and only there.

### Q8 No clones

No overall look of Linear, Vercel, Stripe, Notion or Apple unless asked.

### Q9 Write the reason down

One line per major decision. If it does not fit in one line, revisit it.

### Q10 Copy lengths

Hero headline 3 to 6 words; hero sub one sentence under 20 words; section headline 2 to 5 words; card
and FAQ bodies one or two sentences; buttons 2 to 4 words. (App UI labels follow U.)

### Q11 No implementation detail in marketing copy

Languages, hosting and frameworks belong in docs, unless the buyer is a developer and it is the
reason to buy.

### Q12 Prices live on the pricing page

Or the one section the nav calls Pricing.

### Q13 App harmony

Apps, dashboards and demos reuse the site's tokens, type, shapes and icon set.

### Q14 Ship hygiene

Versioned asset URLs (`?v=n`); generator sources in a `raw/` folder that is not deployed; never
hotlink generator URLs; SVG marks cropped to their bounding box with `flex: none`.

## Tier 2b: Product UI rules (U1 to U12)

For dashboards, admin panels, SaaS apps, internal tools and any screen people work in rather than
read.

### U1 Where am I

The current section is marked in the nav, and the page title matches it.

### U2 Shape follows task

Tables for comparing, lists for scanning, cards for browsing objects with pictures. Never cards for
tabular data, never a table for three numbers.

### U3 Tables that read

Numbers right-aligned in tabular figures, units in the header not every cell, sticky header when
long, sort only where it works and shows its direction, row actions reachable by keyboard.

### U4 Forms that forgive

Visible label above each field, help text before the error not after, validate on blur and on
submit, say how to fix the error, keep what the user typed, and show the submit button's busy and
done states.

### U5 Destruction is reversible or confirmed

Delete, revoke and overwrite either offer undo or ask with the object's name in the question.

### U6 Charts tell the truth

Bars start at zero; axes carry units; no 3D, no pie with more than five slices, no dual axes without
labels; series differ by more than colour (shape, dash or direct label); the colour roles match the
legend everywhere.

### U7 Feedback is immediate

A response within 100ms, a progress indicator for anything over a second, and an optimistic update
that visibly rolls back on failure.

### U8 Empty states teach

Say why it is empty and offer the one action that fills it.

### U9 Both themes

Apps ship light and dark from the same tokens, both verified (H13).

### U10 Density with air

Dense data, generous gutters. Base spacing unit fixed (4 or 8px) and used everywhere.

### U11 Numbers carry context

Every metric shows its period, unit and comparison ("vs last week"), and a change shows direction
with a symbol and a word, not colour alone.

### U12 Dialogs manage focus

Focus moves into a dialog, is trapped while it is open, and returns to the control that opened it.

## Liveliness

The dials below set how alive the page is, and the output must match them from the first section to
the last.

### Three dials

| Dial | 1 Calm | 2 Balanced | 3 Bold |
|---|---|---|---|
| ENERGY | Government service, plain docs | Mainstream SaaS | Agency, launch page |
| RHYTHM | Uniform grid | Consistent with breaks | Asymmetric, mixed compositions |
| MOTION | Hover states only | Scroll reveals, transitions | Choreography, signature moments |

Each style sets default dials. The output must match the declared dials.

### Levers

One focal point per screen; contrast in size, weight and colour; whitespace as structure; one
deliberate accent; one identity motif repeated.

### Design Read

Before generating, declare: "Reading this as: <page kind> for <audience>, in <style>, dial
<E/R/M>."

## Slop patterns to scan for

Clusters without purpose are slop; anything a hard rule covers is absolute.

- Visual: blue-purple gradient; glass everywhere; everything a pill; soft shadows everywhere; glow;
  background grid; dark mode for no reason; five or more colours; accent on everything; sterile
  default (flat white, thin grey borders, no identity); skeleton bars as the product shot.
- Layout: hero, subtitle, two CTAs, screenshot, feature grid, testimonials, FAQ, CTA, footer, in that
  order; identical feature cards; bento by default; fake terminal; uniform spacing; three round
  steps; "Trusted by" bar; "Most popular" middle pricing card; four-column template footer.
- Copy: em dashes; generic CTAs; buzzwords; fake statistics and testimonials; invented trust claims.
- Decoration: sparkle and robot icons; one thin-stroke library look; arrows on every button; eyebrow
  pill above the headline; monospace headings; wide-tracked uppercase labels.
- Function: dead buttons; happy path only; template FAQ; links to nowhere.
- Identity: swap the logo and nothing changes; a clone of a famous product.
- Access: poor contrast; not keyboard navigable.

## The Gate (before delivery)

Output a PASS or FAIL report with evidence on every line. A report with any FAIL is not delivered:
fix, re-run, then ship.

### Step 1: machine checks

```bash
node scripts/audit.mjs <site-folder>
python scripts/contrast-check.py "#F2F2EF" "#0A0C0B"   # every text/background token pair
```

### Step 2: browser click-through

At 390, 820 and 1440px and in every theme: click every control, read the console, check overflow,
open and close the mobile menu (Escape returns focus), check reduced motion, and measure text over
images.

### Step 3: report

- Block 1, hard rules. Every answer must be no: a breach of any of H1 to H25.
- Block 2, purpose and UI rules. Every answer must be no: a P technique without a written purpose or
  over its dose; a breach of U1 to U12 on app screens; a breach of the style's S rules.
- Block 3, liveliness. Every answer must be yes: dials declared and matched, one focal point per
  screen, structural whitespace, one deliberate accent, an identity motif, a Design Read.
- Block 4, craft and locks. Every answer must be no: a breach of C1 to C7 or Q1 to Q14.

Each line: `H7 PASS: <evidence>` or `H7 FAIL: <what and where>`.
