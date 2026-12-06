# Skill Demos

Every tracked skill has a portable demo and the exact prompt needed to recreate or remix it.

## Folder contract

```text
agent-skills/<category>/<skill-name>/
  SKILL.md
  demo/
    index.html
    PROMPT.md
    preview.jpg         # rendered 1280 x 720 browser screenshot
    source.json          # Neuform provenance and ranking snapshot
    assets/              # only when local assets are required
    input.md             # workflow skills
    expected-output.md   # workflow skills
```

- Keep HTML, CSS, and JavaScript in demo/index.html.
- Keep images, fonts, models, textures, and vendored files inside demo/assets/.
- Keep one rendered 1280 x 720 browser screenshot in demo/preview.jpg.
- Use relative paths and no build step.
- Keep the exact recreation prompt and a shorter remix prompt in demo/PROMPT.md.
- Use fictional portable data in workflow examples.
- Neuform-sourced demos preserve the real generated HTML and may retain pinned CDN runtime dependencies.
- Browse every rendered example in [SCREENSHOTS.md](SCREENSHOTS.md) or the visual browser gallery.

Run any demo with:

```bash
python3 -m http.server 4173 -d agent-skills/<category>/<skill-name>/demo
```

Fill missing demo files without replacing hand-tuned examples:

```bash
node scripts/backfill-skill-demos.mjs
```

Refresh exact Neuform matches from their current top-ranked public design:

```bash
node scripts/sync-neuform-skill-demos.mjs
```

Rebuild the screenshot gallery after refreshing browser captures:

```bash
node scripts/build-demo-screenshot-gallery.mjs
```

Use --force only when every locally generated demo should be intentionally regenerated. Source-derived demos are never replaced by the generic backfill.

## Library coverage

- Total: 98
- 3d: 5
- codex: 13
- game-development: 1
- media: 2
- ui: 1
- web-design: 78

## Demo index

| Skill | Category | Demo | Preview | Prompt | Source |
| --- | --- | --- | --- | --- | --- |
| 3d-construction-sequence | 3d | Open | Preview | [Prompt](agent-skills/3d/3d-construction-sequence/demo/PROMPT.md) | Local |
| 3d-harbour-water | 3d | Open | Preview | [Prompt](agent-skills/3d/3d-harbour-water/demo/PROMPT.md) | Local |
| 3d-modular-buildings | 3d | Open | Preview | [Prompt](agent-skills/3d/3d-modular-buildings/demo/PROMPT.md) | Local |
| 3d-survey-scan | 3d | Open | Preview | [Prompt](agent-skills/3d/3d-survey-scan/demo/PROMPT.md) | Local |
| relight-painted-surfaces | 3d | Open | Preview | [Prompt](agent-skills/3d/relight-painted-surfaces/demo/PROMPT.md) | Local |
| article-prompts-to-skills | codex | Open | Preview | [Prompt](agent-skills/codex/article-prompts-to-skills/demo/PROMPT.md) | Local |
| audit-verify-explain-grade-5 | codex | Open | Preview | [Prompt](agent-skills/codex/audit-verify-explain-grade-5/demo/PROMPT.md) | Local |
| browser-video-recording | codex | Open | Preview | [Prompt](agent-skills/codex/browser-video-recording/demo/PROMPT.md) | Local |
| daily-ui-inspiration-capture | codex | Open | Preview | [Prompt](agent-skills/codex/daily-ui-inspiration-capture/demo/PROMPT.md) | Local |
| elevenlabs-tts | codex | Open | Preview | [Prompt](agent-skills/codex/elevenlabs-tts/demo/PROMPT.md) | Local |
| html-to-interaction-prompts | codex | Open | Preview | [Prompt](agent-skills/codex/html-to-interaction-prompts/demo/PROMPT.md) | Local |
| optimize-web-animations | codex | Open | Preview | [Prompt](agent-skills/codex/optimize-web-animations/demo/PROMPT.md) | Local |
| performance-profiling | codex | Open | Preview | [Prompt](agent-skills/codex/performance-profiling/demo/PROMPT.md) | Local |
| stitched-full-page-capture | codex | Open | Preview | [Prompt](agent-skills/codex/stitched-full-page-capture/demo/PROMPT.md) | Local |
| video-to-superprompt | codex | Open | Preview | [Prompt](agent-skills/codex/video-to-superprompt/demo/PROMPT.md) | Local |
| x-bookmark-quote-posts | codex | Open | Preview | [Prompt](agent-skills/codex/x-bookmark-quote-posts/demo/PROMPT.md) | Local |
| game-dev-character-model | game-development | Open | Preview | [Prompt](agent-skills/game-development/game-dev-character-model/demo/PROMPT.md) | Local |
| aura-asset-images | media | Open | Preview | [Prompt](agent-skills/media/aura-asset-images/demo/PROMPT.md) | Neuform #1 · 2,154 views |
| unsplash-asset-images | media | Open | Preview | [Prompt](agent-skills/media/unsplash-asset-images/demo/PROMPT.md) | Local |
| design-first-ui-prompting | ui | Open | Preview | [Prompt](agent-skills/ui/design-first-ui-prompting/demo/PROMPT.md) | Local |
| neoclassical-ledger-ui | web-design | Open | Preview | [Prompt](agent-skills/web-design/neoclassical-ledger-ui/demo/PROMPT.md) | Local |
| dither-ascii-ink-hover | web-design | Open | Preview | [Prompt](agent-skills/web-design/dither-ascii-ink-hover/demo/PROMPT.md) | Local |
| generate-ledger-logo-register | web-design | Open | Preview | [Prompt](agent-skills/web-design/generate-ledger-logo-register/demo/PROMPT.md) | Local |
| painted-product-showcase | web-design | Open | Preview | [Prompt](agent-skills/web-design/painted-product-showcase/demo/PROMPT.md) | Local |
| scroll-scrubbed-object-handoff | web-design | Open | Preview | [Prompt](agent-skills/web-design/scroll-scrubbed-object-handoff/demo/PROMPT.md) | Local |
| agency-grid-layout-minimal | web-design | Open | Preview | [Prompt](agent-skills/web-design/agency-grid-layout-minimal/demo/PROMPT.md) | Neuform #1 · 731 views |
| ambient-section-particles | web-design | Open | Preview | [Prompt](agent-skills/web-design/ambient-section-particles/demo/PROMPT.md) | Local |
| animation-on-scroll | web-design | Open | Preview | [Prompt](agent-skills/web-design/animation-on-scroll/demo/PROMPT.md) | Local |
| animation-systems | web-design | Open | Preview | [Prompt](agent-skills/web-design/animation-systems/demo/PROMPT.md) | Local |
| atmosphere-background | web-design | Open | Preview | [Prompt](agent-skills/web-design/atmosphere-background/demo/PROMPT.md) | Local |
| background-grid-webgl | web-design | Open | Preview | [Prompt](agent-skills/web-design/background-grid-webgl/demo/PROMPT.md) | Neuform #1 · 351 views |
| beautiful-shadows | web-design | Open | Preview | [Prompt](agent-skills/web-design/beautiful-shadows/demo/PROMPT.md) | Neuform #1 · 1,953 views |
| blue-cloudy-clean-modern | web-design | Open | Preview | [Prompt](agent-skills/web-design/blue-cloudy-clean-modern/demo/PROMPT.md) | Neuform #1 · 351 views |
| blue-laser-clean-glass-layout | web-design | Open | Preview | [Prompt](agent-skills/web-design/blue-laser-clean-glass-layout/demo/PROMPT.md) | Local |
| book-serif-index | web-design | Open | Preview | [Prompt](agent-skills/web-design/book-serif-index/demo/PROMPT.md) | Neuform #1 · 80 views |
| bright-green-tech-system-webgl | web-design | Open | Preview | [Prompt](agent-skills/web-design/bright-green-tech-system-webgl/demo/PROMPT.md) | Local |
| cinematic-gsap-lenis-motion-system | web-design | Open | Preview | [Prompt](agent-skills/web-design/cinematic-gsap-lenis-motion-system/demo/PROMPT.md) | Local |
| cinematic-scroll-storytelling | web-design | Open | Preview | [Prompt](agent-skills/web-design/cinematic-scroll-storytelling/demo/PROMPT.md) | Local |
| clean-minimal-beige-light-mode | web-design | Open | Preview | [Prompt](agent-skills/web-design/clean-minimal-beige-light-mode/demo/PROMPT.md) | Neuform #1 · 744 views |
| cobejs | web-design | Open | Preview | [Prompt](agent-skills/web-design/cobejs/demo/PROMPT.md) | Local |
| company-logos | web-design | Open | Preview | [Prompt](agent-skills/web-design/company-logos/demo/PROMPT.md) | Neuform #1 · 435 views |
| container-lines | web-design | Open | Preview | [Prompt](agent-skills/web-design/container-lines/demo/PROMPT.md) | Neuform #1 · 2,154 views |
| corner-diagonals | web-design | Open | Preview | [Prompt](agent-skills/web-design/corner-diagonals/demo/PROMPT.md) | Neuform #1 · 1,953 views |
| corner-lasers | web-design | Open | Preview | [Prompt](agent-skills/web-design/corner-lasers/demo/PROMPT.md) | Neuform #1 · 278 views |
| css-alpha-masking | web-design | Open | Preview | [Prompt](agent-skills/web-design/css-alpha-masking/demo/PROMPT.md) | Local |
| css-border-gradient | web-design | Open | Preview | [Prompt](agent-skills/web-design/css-border-gradient/demo/PROMPT.md) | Neuform #1 · 2,154 views |
| dark-blue-contrasting-clean | web-design | Open | Preview | [Prompt](agent-skills/web-design/dark-blue-contrasting-clean/demo/PROMPT.md) | Local |
| dark-glass-clean-layout | web-design | Open | Preview | [Prompt](agent-skills/web-design/dark-glass-clean-layout/demo/PROMPT.md) | Local |
| dither-background | web-design | Open | Preview | [Prompt](agent-skills/web-design/dither-background/demo/PROMPT.md) | Neuform #1 · 1,043 views |
| dither-laser-dark-mode | web-design | Open | Preview | [Prompt](agent-skills/web-design/dither-laser-dark-mode/demo/PROMPT.md) | Neuform #1 · 322 views |
| documentary-brutalist-agency | web-design | Open | Preview | [Prompt](agent-skills/web-design/documentary-brutalist-agency/demo/PROMPT.md) | Local |
| editorial-portfolio-chapters | web-design | Open | Preview | [Prompt](agent-skills/web-design/editorial-portfolio-chapters/demo/PROMPT.md) | Local |
| editorial-service-booking | web-design | Open | Preview | [Prompt](agent-skills/web-design/editorial-service-booking/demo/PROMPT.md) | Local |
| editorial-tech | web-design | Open | Preview | [Prompt](agent-skills/web-design/editorial-tech/demo/PROMPT.md) | Neuform #1 · 607 views |
| framed-grid-layout | web-design | Open | Preview | [Prompt](agent-skills/web-design/framed-grid-layout/demo/PROMPT.md) | Neuform #1 · 1,043 views |
| framed-tech-dark-border-gradient | web-design | Open | Preview | [Prompt](agent-skills/web-design/framed-tech-dark-border-gradient/demo/PROMPT.md) | Local |
| funky-purple-container-tech | web-design | Open | Preview | [Prompt](agent-skills/web-design/funky-purple-container-tech/demo/PROMPT.md) | Local |
| glass-dark-mode-clock | web-design | Open | Preview | [Prompt](agent-skills/web-design/glass-dark-mode-clock/demo/PROMPT.md) | Neuform #1 · 1,043 views |
| glass-dark-ui | web-design | Open | Preview | [Prompt](agent-skills/web-design/glass-dark-ui/demo/PROMPT.md) | Local |
| globe-gl | web-design | Open | Preview | [Prompt](agent-skills/web-design/globe-gl/demo/PROMPT.md) | Local |
| globe-particles | web-design | Open | Preview | [Prompt](agent-skills/web-design/globe-particles/demo/PROMPT.md) | Neuform #1 · 607 views |
| gooey-blob-system | web-design | Open | Preview | [Prompt](agent-skills/web-design/gooey-blob-system/demo/PROMPT.md) | Neuform #1 · 170 views |
| gsap-scrolltrigger-storytelling | web-design | Open | Preview | [Prompt](agent-skills/web-design/gsap-scrolltrigger-storytelling/demo/PROMPT.md) | Neuform #1 · 78 views |
| gsap | web-design | Open | Preview | [Prompt](agent-skills/web-design/gsap/demo/PROMPT.md) | Neuform #1 · 857 views |
| high-contrast-skeuomorphic-clean | web-design | Open | Preview | [Prompt](agent-skills/web-design/high-contrast-skeuomorphic-clean/demo/PROMPT.md) | Neuform #1 · 851 views |
| image-first-grid-layout | web-design | Open | Preview | [Prompt](agent-skills/web-design/image-first-grid-layout/demo/PROMPT.md) | Neuform #1 · 2,154 views |
| landing-page | web-design | Open | Preview | [Prompt](agent-skills/web-design/landing-page/demo/PROMPT.md) | Local |
| light-mode-paper-technical | web-design | Open | Preview | [Prompt](agent-skills/web-design/light-mode-paper-technical/demo/PROMPT.md) | Neuform #1 · 351 views |
| marquee-loop | web-design | Open | Preview | [Prompt](agent-skills/web-design/marquee-loop/demo/PROMPT.md) | Neuform #1 · 353 views |
| masked-reveal | web-design | Open | Preview | [Prompt](agent-skills/web-design/masked-reveal/demo/PROMPT.md) | Neuform #1 · 2,154 views |
| matterjs | web-design | Open | Preview | [Prompt](agent-skills/web-design/matterjs/demo/PROMPT.md) | Local |
| mesh-gradient-dark-blue-clean | web-design | Open | Preview | [Prompt](agent-skills/web-design/mesh-gradient-dark-blue-clean/demo/PROMPT.md) | Neuform #1 · 1,043 views |
| nested-container-clean-agency | web-design | Open | Preview | [Prompt](agent-skills/web-design/nested-container-clean-agency/demo/PROMPT.md) | Neuform #1 · 351 views |
| nested-container-frames | web-design | Open | Preview | [Prompt](agent-skills/web-design/nested-container-frames/demo/PROMPT.md) | Neuform #1 · 351 views |
| number-details | web-design | Open | Preview | [Prompt](agent-skills/web-design/number-details/demo/PROMPT.md) | Neuform #1 · 322 views |
| operational-enterprise-ai | web-design | Open | Preview | [Prompt](agent-skills/web-design/operational-enterprise-ai/demo/PROMPT.md) | Local |
| orange-clean-paper-saas | web-design | Open | Preview | [Prompt](agent-skills/web-design/orange-clean-paper-saas/demo/PROMPT.md) | Neuform #1 · 542 views |
| pricing-page | web-design | Open | Preview | [Prompt](agent-skills/web-design/pricing-page/demo/PROMPT.md) | Local |
| product-proof-saas | web-design | Open | Preview | [Prompt](agent-skills/web-design/product-proof-saas/demo/PROMPT.md) | Local |
| progressive-blur | web-design | Open | Preview | [Prompt](agent-skills/web-design/progressive-blur/demo/PROMPT.md) | Neuform #1 · 381 views |
| reveal-hover-effect | web-design | Open | Preview | [Prompt](agent-skills/web-design/reveal-hover-effect/demo/PROMPT.md) | Local |
| scroll-progress-timeline | web-design | Open | Preview | [Prompt](agent-skills/web-design/scroll-progress-timeline/demo/PROMPT.md) | Local |
| scroll-scrubbed-visual-sequence | web-design | Open | Preview | [Prompt](agent-skills/web-design/scroll-scrubbed-visual-sequence/demo/PROMPT.md) | Local |
| scroll-scrubbed-word-reveal | web-design | Open | Preview | [Prompt](agent-skills/web-design/scroll-scrubbed-word-reveal/demo/PROMPT.md) | Local |
| scroll-world-storytelling | web-design | Open | Preview | [Prompt](agent-skills/web-design/scroll-world-storytelling/demo/PROMPT.md) | Local |
| skeuomorphic-ui | web-design | Open | Preview | [Prompt](agent-skills/web-design/skeuomorphic-ui/demo/PROMPT.md) | Neuform #1 · 2,154 views |
| solar-duotone-bold | web-design | Open | Preview | [Prompt](agent-skills/web-design/solar-duotone-bold/demo/PROMPT.md) | Neuform #1 · 351 views |
| split-layout-technical | web-design | Open | Preview | [Prompt](agent-skills/web-design/split-layout-technical/demo/PROMPT.md) | Neuform #1 · 2,154 views |
| staggered-word-reveal | web-design | Open | Preview | [Prompt](agent-skills/web-design/staggered-word-reveal/demo/PROMPT.md) | Local |
| tailwindcss | web-design | Open | Preview | [Prompt](agent-skills/web-design/tailwindcss/demo/PROMPT.md) | Local |
| tech-green-dark-mode-modern | web-design | Open | Preview | [Prompt](agent-skills/web-design/tech-green-dark-mode-modern/demo/PROMPT.md) | Local |
| technical-wireframe-info-layout | web-design | Open | Preview | [Prompt](agent-skills/web-design/technical-wireframe-info-layout/demo/PROMPT.md) | Neuform #1 · 1,424 views |
| threejs | web-design | Open | Preview | [Prompt](agent-skills/web-design/threejs/demo/PROMPT.md) | Local |
| unicorn-studio | web-design | Open | Preview | [Prompt](agent-skills/web-design/unicorn-studio/demo/PROMPT.md) | Local |
| vantajs | web-design | Open | Preview | [Prompt](agent-skills/web-design/vantajs/demo/PROMPT.md) | Local |
| webgl-3d-object | web-design | Open | Preview | [Prompt](agent-skills/web-design/webgl-3d-object/demo/PROMPT.md) | Neuform #1 · 405 views |
| webgl-landing-steering | web-design | Open | Preview | [Prompt](agent-skills/web-design/webgl-landing-steering/demo/PROMPT.md) | Local |
| webgl-laser | web-design | Open | Preview | [Prompt](agent-skills/web-design/webgl-laser/demo/PROMPT.md) | Neuform #1 · 351 views |
