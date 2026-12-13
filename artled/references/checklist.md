# Verification gate

Run in a real browser before calling anything done. Report each line with evidence (what you clicked,
what happened), then report through the Gate in RULES.md.

## Look

- [ ] The hero art depicts the product's meaning, not a generic scene.
- [ ] One headline, 3 to 6 words, in the calmest part of the art; contrast measured over the lightest
      point under it.
- [ ] Palette, type and shapes match DESIGN.md on every page, including the app.
- [ ] No two consecutive sections share a composition.
- [ ] Glass only on the header after scroll, the hero bar, and cards on art (and the app top bar).

## Copy

- [ ] Headlines and subs within the lengths in copy.md.
- [ ] No implementation detail, hype words, em dashes, or prices outside the pricing page.

## Real and honest

- [ ] The live element works, with loading, empty and error states and a retry.
- [ ] Every number is live, from the product's own data, or a labelled sample.
- [ ] No invented testimonials, logos, ratings or policies.
- [ ] Every generated asset is approved, inspected and listed in CREDITS.md.

## Works

- [ ] Widths 390, 820, 1440: no horizontal overflow, nothing clipped, tap targets at least 44px.
- [ ] Mobile menu opens, closes on Escape and on link click, returns focus.
- [ ] Every button, link, form, tab, drawer and dialog clicked; console has no errors.
- [ ] Both themes if the app has a toggle.
- [ ] Keyboard: visible focus ring, logical tab order, skip link.
- [ ] `prefers-reduced-motion`: parallax, rises, draws and flashes off.
- [ ] Logo and icons render at their real size (an SVG in a flex row can collapse to 0 width).
- [ ] Asset URLs versioned; media sources excluded from the deploy.
