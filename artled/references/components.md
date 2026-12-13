# Components

Recipes for every section. Class names match `templates/starter/site.css`. Swap copy, keep structure.

## Header

```html
<header class="nav" id="nav">
  <div class="wrap">
    <a class="logo" href="index.html" aria-label="Brand home"><svg aria-hidden="true"><use href="assets/media/brand.svg#mark"></use></svg>Brand</a>
    <ul class="nav-links" id="nav-links">
      <li><a href="#live">Live</a></li><li><a href="#how">How it works</a></li>
      <li><a href="#app">App</a></li><li><a href="#faq">FAQ</a></li>
      <li class="only-menu"><a href="pricing.html">Pricing</a></li>
      <li class="only-menu"><a href="pricing.html#trial">Start free trial</a></li>
    </ul>
    <div class="nav-right">
      <a class="link" href="pricing.html">Pricing</a>
      <a class="btn btn-ghost btn-sm" href="pricing.html#trial">Start free trial</a>
      <button class="btn btn-ghost btn-sm menu-btn" type="button" id="menu-btn" aria-expanded="false" aria-controls="nav-links"><i class="ph ph-list" aria-hidden="true"></i><span>Menu</span></button>
    </div>
  </div>
</header>
```

Transparent over the hero; `.solid` (glass) after 40px of scroll. Under 900px the links become a
labelled "Menu" disclosure that closes on Escape and on link click; under 480px the header button
moves into the menu.

## Hero

```html
<section class="hero" aria-labelledby="hero-h">
  <div class="art" data-parallax>
    <picture>
      <source media="(max-width: 700px)" srcset="assets/media/hero-mobile-720.webp 720w, assets/media/hero-mobile-1080.webp 1080w" sizes="100vw">
      <img src="assets/media/hero-1600.webp" srcset="assets/media/hero-960.webp 960w, assets/media/hero-1600.webp 1600w, assets/media/hero-2560.webp 2560w" sizes="100vw" width="2560" height="1097" alt="Describe the scene" fetchpriority="high">
    </picture>
  </div>
  <div class="hero-inner">
    <h1 id="hero-h">Three to six words.</h1>
    <p class="sub">One sentence under twenty words that says what it does.</p>
    <div class="livebar"><!-- see Glass bar --></div>
  </div>
  <p class="hero-note">One quiet line that explains something on screen.</p>
</section>
```

Scrim: a radial darkening behind the headline plus a fade to the page background at the bottom (in
`.hero::after`). Measure headline contrast over the art's lightest point under the text.

## Glass bar

The bar holds the page's one most interesting real thing: segments with a mono label and value, then
one cream pill.

```html
<div class="livebar" aria-live="polite">
  <div class="seg"><span class="k"><span class="dot"></span>Window</span><span class="v">5m · 2:41 left</span></div>
  <div class="seg"><span class="k">Ours</span><span class="v accent">63.7%</span></div>
  <div class="seg"><span class="k">Market</span><span class="v">69.5%</span></div>
  <a class="btn btn-cream btn-sm" href="#live">Watch live</a>
</div>
```

Alternatives when there is no live data: a command with a copy button (developer tools), a postcode
or availability check (local business), a search box (catalogues), a short form (waitlist). It must
work.

## Section head

```html
<div class="head rise">
  <span class="kicker"><i class="ph ph-compass" aria-hidden="true"></i> How it works</span>
  <h2>Four ideas. No magic.</h2>
  <p>One sentence of context.</p>
</div>
```

## Concept grid (custom symbols)

Asymmetric spans (7 + 5, then 5 + 7). One custom vector symbol per idea, one sentence each, at most
one formula or snippet.

## Art band

```html
<section class="artband left">
  <div class="art" data-parallax><img src="assets/media/band-1400.webp" srcset="..." sizes="100vw" width="2400" height="1029" loading="lazy" alt=""></div>
  <div class="wrap">...</div>
</section>
```

`.left` darkens the left side for a frame or text; the default darkens top and bottom.

## Showcase frame (app or product)

A glass frame with a chrome row (address, "Open full screen") holding a live iframe of the real app
in demo mode, next to a glass list of six capabilities with icons. Never a static screenshot of a UI
that does not exist.

## Steps

Numbered circles with a one-word title and one sentence. Only for a real sequence; the count is
whatever the process has.

## Record / proof table

Real data only (an account read live, a changelog, real customers with permission). Ships loading,
empty and error states with retry. Never "Trusted by" logo bars.

## FAQ

`<details>` with a plus icon that rotates 45 degrees. Six questions at most, one or two sentences
each, specific to the product.

## Final call to action

Art band, centred: a headline that restates the action ("Start your 24-hour trial."), one sentence,
two pills (primary cream, secondary ghost).

## Pricing page

Its own art header ("One price. Yours to keep."). Tiers as rounded cards in a 3-column grid that
stacks under 1100px. The recommended tier gets an accent border and a faint accent gradient at the
top, never a "Most popular" badge. Feature lists use check and minus icons, plus a comparison table
and a pricing-only FAQ. Never invent payment methods, refund terms or per-seat rules the owner did
not set.

## Footer

Logo and one-line risk or legal note, then three to four columns of real links only.
