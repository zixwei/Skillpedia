# charles-print-design

<p align="center">
</p>

Posters and postage stamps that look printed: a real plate or photograph, live type, true words, and foil when
you want it.

```bash
npx skills add LemonFace0309/charles-skills --skill charles-print-design
```

Add `-g` to install it for every project, or copy this folder into `~/.claude/skills/` (Claude Code) or
`~/.agents/skills/` (Codex).

## What it does

- Reads your request, or a reference image, and picks one look: botanical plates, Japanese Swiss or neo-Swiss. It
  asks you once when two fit, and never blends them
- Makes a poster unless you ask for a stamp. A stamp can be a single, a se-tenant pair, a strip, a block of four or
  a cluster, with real perforations
- Finds a real picture in open collections (museums, the Library of Congress, NASA, the Biodiversity Heritage
  Library) and credits it. Nothing is generated
- Sets every word as live type, and fills the small type with facts you can check: the species in the crop, the
  hour the sun rises, the negative number
- Lays a finish through the artwork's own shapes when you ask: holographic, gold, silver or copper foil, liquid
  chrome, frosted glass, a prism, a blind emboss
- Renders at 2x with a phone-size copy, and can write a poster's build step by step for a tutorial

## Examples

<p align="center">
</p>

Three looks. The Sakurajima poster and both neo-Swiss posters were made by agents that had only the skill.

<p align="center">
</p>

Stamps: a pair that shows one lily shut and open, and an etching's own lines stamped in holographic foil.

## Try it

```text
/charles-print-design a poster about the first sunrise of the year on Mount Fuji
/charles-print-design a poster for our studio's open day, something Swiss and grainy
/charles-print-design a block of four stamps about the mushrooms of an English wood
/charles-print-design a holographic foil stamp of a stag beetle from an old engraving
/charles-print-design which look is this? ./reference.jpg
```

## Needs

Node 18+, Google Chrome and the npm package `playwright-core` (`npm install` in `kit/`). Python 3 with Pillow for
the contact sheets of search results, and NumPy for the Japanese Swiss tools. Pictures, fonts and the study
references are free and download as you go; the Japanese checks call Wikipedia's and Jisho's public APIs.

## Pairs with

For a poster built on one witty picture for a brand, use
charles-create-posters. To see a landing page's look before you build it,
use charles-hero-mockups.

## Credits

The bar it's held to is Alex Socoloff's posters and stamps ([produx.design](https://produx.design)). It takes the
art direction, never his pictures or words.

The pictures in the examples: Alpsdake's photograph of Mount Fuji from Mount Tonmaku, 2026, and Suicasmo's
photograph of Sakurajima, 2026 (both CC0, Wikimedia Commons). Jet Lowe's "View looking E at Manhattan Tower with
Manhattan Bridge in background", 1982, HAER NY-18-36, Historic American Engineering Record, Library of Congress
(public domain). Hasegawa Tōhaku's *Pine Trees*, about 1595, Tokyo National Museum (public domain, via Wikimedia
Commons). J. L. Prévost, *Collection des fleurs et des fruits*, Paris 1805, and J. B. Monnoyer, *Bouquet*, about
1690 (both Cleveland Museum of Art, CC0), with a hoverfly from Jacob Hoefnagel's *Diversae insectarum volatilium
icones*, 1630 (Rijksmuseum, public domain). *Lilium tigrinum splendens* from *Flore des serres et des jardins de
l'Europe*, vol. 19, Ghent 1873 (Missouri Botanical Garden, via the Biodiversity Heritage Library; public domain).
The Kind of Blue poster uses no picture: its timings are those printed on Columbia CL 1355, 1959.
