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
- `site/src/lib/skill-dirs.mjs` — which root directories count as skills
  (shared by the loader and the audit).
- `site/scripts/audit-frontmatter.mjs` — frontmatter census. Run
  `npm run audit` from `site/`; `npm run audit:check` fails only on
  duplicate slugs or unparseable frontmatter and runs before every build.
- `.github/workflows/deploy.yml` — builds on push to `main` and deploys
  to GitHub Pages. Pull requests run a build-only check.

## Counting skills

One standard, used by the site, the audit and the static API (shared code:
`src/lib/skill-dirs.mjs`):

> A skill is a root-level directory containing a `SKILL.md` with parseable
> YAML frontmatter, excluding `_template`, `_selftest` and `student-skill`
> (templates / self-tests).

Always report the number with the commit it was measured at, e.g.
"16,777 skills @ 73c6223". `npm run audit` prints it on the
`skills (count standard ...)` line. Other figures are different things and
must be named as such: `SKILLS-INDEX.md` entries (include 123 aliases),
distinct index targets, nested sub-skill `SKILL.md` files, and site pages
(skill pages plus browse/category pages).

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
