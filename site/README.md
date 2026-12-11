# Skillpedia website

Static site for [Skillpedia](https://github.com/zixwei/Skillpedia) — the
free skill library for agents. Built with
[Astro Starlight](https://starlight.astro.build/) and
[Pagefind](https://pagefind.app/) search, deployed to GitHub Pages at
<https://zixwei.github.io/Skillpedia/>.

## Layout

- `site/` — the Astro site. Skill content is **not** copied here: the
  `skills` content collection reads `*/SKILL.md` directly from the
  repository root (glob loader, `base: '..'`).
- `site/categories.yml` — curated category mapping (frontmatter category,
  then tag/slug-prefix mapping, then `uncategorized`).
- `site/scripts/audit-frontmatter.mjs` — frontmatter census. Run
  `npm run audit` from `site/`; `npm run audit:check` fails only on
  duplicate slugs or unparseable frontmatter and runs before every build.
- `.github/workflows/deploy.yml` — builds on push to `main` and deploys
  to GitHub Pages. Pull requests run a build-only check.

## Develop

```bash
cd site
npm install
npm run dev
```

## Audit

```bash
cd site
npm run audit
```

The audit prints field presence (title/name/description/category/tags),
top category/tag values, and the resolved category distribution including
the uncategorized percentage. Keep uncategorized under 10% by extending
`site/categories.yml` from the top-50 tags.
