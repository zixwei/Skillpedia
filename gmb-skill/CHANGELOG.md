# Changelog

All notable changes to the Google Business Profile Manager agent skill will be documented here.

## [Unreleased]

### Added
- Muse installation guide in the README, with one-command install into the Muse custom skills folder.

## [1.0.1] - 2026-11-30

### Fixed
- LICENSE replaced with the exact standard MIT License text, so GitHub detects the license as MIT instead of Other.

### Added
- CONTRIBUTING.md with contribution ground rules for this skill.
- GitHub issue templates for bug reports and feature requests.

## [1.0.0] - 2026-11-30

### Added
- **Tier 1 Quick Audit Mode**: Instant 100-point audit requiring only business name and city.
- **100-Point Scoring System**: Quantitative breakdown across Completeness, Services, Media, Reviews, and Posts.
- **Reference Library (`references/`)**:
  - `audit-rubric.md`: Scoring breakdown and grading tiers.
  - `category-guide.md`: Primary vs secondary category strategy.
  - `policy-guardrails.md`: Core policies, human-in-the-loop, and anti-spam rules.
- **Template Suite (`templates/`)**:
  - `business-description.md`: 750-character fill-in template with character budgets.
  - `30-day-posts-calendar.md`: 10-post monthly content calendar with varied CTAs.
  - `review-reply-bank.md`: Response templates for 5-star, 4-star, 3-star, and critical reviews.
  - `photo-checklist.md`: Visual asset specs, dimensions, and shot list.
  - `categories-cheat-sheet.md`: Category pairing tables for clinics, shops, restaurants, salons, and contractors.
- **Open Source Packaging**: Added `LICENSE` (MIT), `.gitignore`, and detailed multi-agent installation guides.
- **Antigravity Integration**: Native auto-discovery in Antigravity custom skills.

### Changed
- Refactored `SKILL.md` into a lean coordinator to improve agent invocation speed and reliability.
- Enhanced skill trigger keywords to include "Google My Business", "GMB", "Google Business Profile", and "GBP".
- Standardized business identity handling to be 100% vendor-neutral.
