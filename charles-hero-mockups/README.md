# charles-hero-mockups

<p align="center">
</p>

See a landing page's look before you build it: poster-like hero images, each with one bold accent colour.

```bash
npx skills add LemonFace0309/charles-skills --skill charles-hero-mockups
```

Add `-g` to install it for every project, or copy this folder into `~/.claude/skills/` (Claude Code) or
`~/.agents/skills/` (Codex).

## What it does

- Builds each hero around one striking subject, big type tied to it, a quiet interface and one accent far around the
  colour wheel from the rest
- Makes each page a close variation of a reference screenshot you give it, rendered with GPT Image
- Checks every render and fixes it with small, targeted edits

Use it to explore a site's art direction before you build it, to pitch directions, or for finished hero graphics. The
six at the top are heroes it made.

## Try it

```text
/charles-hero-mockups four heroes for a ceramics studio, from my reference folder
/charles-hero-mockups three hero directions for my app's landing page, from the screenshots in ./refs
```

## Needs

Python 3 with numpy, requests and Pillow, and an OpenAI API key (`OPENAI_API_KEY`). Renders cost about $0.05 each. The
check that reads every word back only runs on macOS.

## Pairs with

charles-color-analysis to check the palette, and
charles-unreasonable-craft to build the real page.

It was called `charles-accent-heroes` until 16 Nov 2026.
