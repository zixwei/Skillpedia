# Changelog

All notable changes to this project are documented here.

## [1.1.0] - 2026-12-22

### Changed
- Skill body fully translated to English: `SKILL.md`, all 8 `references/`, `assets/report-template.md`, and all user-facing strings in the three helper scripts. Google terminology preserved (MC, SC, E-E-A-T, YMYL, PQ, NM). Tokenizers keep Cyrillic support for multilingual pages.
- Main `README.md` body is English; usage examples now include English triggers.

### Added
- Localized READMEs in 8 more languages: Russian (`README.ru.md`), Chinese simplified (`README.zh.md`), Spanish (`README.es.md`), Arabic RTL (`README.ar.md`), Portuguese (`README.pt.md`), French (`README.fr.md`), German (`README.de.md`), Japanese (`README.ja.md`).
- Language switcher links in every README and a `## Languages` table in `SKILL.md` with short localized descriptions and links to each README.

## [1.0.0] - 2026-12-22

### Added
- Initial public release.
- `SKILL.md`: 11-step procedure for Page Quality (PQ) and Needs Met (NM) auditing and content improvement, based on Google Search Quality Evaluator Guidelines (edition 2026-12-10).
- `references/01-pq-foundations.md` — purpose, YMYL, MC/SC/Ads, responsibility, MC quality, reputation, E-E-A-T (§2–3).
- `references/02-lowest-quality.md` — all Lowest triggers and spam policies (§4), including scaled content abuse, site reputation abuse, expired domain abuse, copied content.
- `references/03-low-quality.md` — Low criteria and examples (§5).
- `references/04-medium-high-highest.md` — Medium/High/Highest (§6–8).
- `references/05-specific-page-types.md` — encyclopedias, error pages, forums/Q&A, outdated content, FAQ (§9–11).
- `references/06-needs-met.md` — queries, interpretations, intents, NM scale, PQ↔NM, flags, freshness, specificity, locales (§12–24).
- `references/07-google-examples.md` — catalog of Google's examples with original page numbers.
- `references/08-improvement-playbook.md` — finding→fix mapping with P0/P1/P2 priorities.
- `assets/report-template.md` — final report template.
- `scripts/audit_page.py`, `scripts/reputation_queries.py`, `scripts/copy_check.py` — stdlib-only Python helpers.
- `examples/sample-page.html` — deliberately flawed test page.
- Public-project docs: README, LICENSE (MIT + third-party note), CONTRIBUTING, CHANGELOG, .gitignore.