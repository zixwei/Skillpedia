# Changelog

All notable architectural upgrades and releases for **FlutterFolio** (`flutterfolio`) are documented in this file.

## [v1.7.0] — 2026-12-06
### Added & Improved
- **App-Themed Responsive Product Landing Page (`showcase_presentation.html`):** Upgraded into a full product landing page + executive presentation adopting the target Flutter app's exact `brandTheme` palette, with smooth scroll-reveal animations, compact single-row mobile navbar + hamburger drawer, uniform open-document PDF buttons, and automated Playwright responsive QA (`390×844` & `1440×900`).
- **Pre-Rendered Offline Mermaid v11 Vector SVGs:** Detailed multi-branch user flowcharts are pre-rendered to inline vector SVGs so they display crisply over `file://` and HTTPS without raw text or CDN/CORS failures.
- **Hosted Showcase Asset Bundling (`dist_gh_pages/responsive/`):** Automatically attaches `responsive/` (`mobile/`, `tablet/`, `web/`, `comparisons/`) inside `dist_gh_pages/` and resolves `./responsive/...` vs `../../responsive/...` cleanly so all screenshots work both locally and on GitHub Pages.
- **Executive PDF Engine Fixes (`generate_pdfs.py`):**
  - Fixed GFM table separator parsing for single-hyphen centered columns (`:-:`).
  - Fixed PDF table image overflow & page-break clipping (`max-height: 280px`, `width: auto`, auto column layout, and `.table-wide` wrapping).
  - Resolved relative Markdown file links (`../responsive/...`) to valid absolute `file:///` URIs so clickable links inside exported PDFs open cleanly.
- **100% Manual Hosting Terminal Shortcut:** Added `open_web_build_terminal.bat/.sh` (opens terminal directly inside `dist_gh_pages/` without executing any automated git or GitHub API action) and ensured `DEPLOYMENT_GUIDE.md` always includes the exact full absolute path.

## [v1.6.0] — 2026-12-06
### Changed (100% Zero-GitHub-Automation Safety Overhaul)
- **Strict Local-Only Web Build & 100% Manual Hosting (Stage 6):** Completely removed `deploy_gh_pages.bat` and `deploy_gh_pages.sh` and prohibited generating any deployment scripts, GitHub repository creation (`POST /user/repos`, `gh repo create`), GitHub Pages API activation (`POST /repos/.../pages`), `git credential fill`, `git commit`, or `git push`.
- **Manual Publishing Guide & Live Demo URL Handoff:** The skill now builds the production Flutter Web release, stages all static files (`index.html`, engine scripts, `assets/`, `live_demo.html`, `showcase.html`, `.nojekyll`, with 0 `.dart` files) into `portfolio_assets/dist_gh_pages/`, pauses to share the build path and manual hosting steps (GitHub Pages / Vercel / Netlify) while asking the user for their deployed Live Demo URL (or `skip`), and automatically injects the user-provided link across `demo_config.json`, `live_demo.html`, `showcase_presentation.html`, PDFs, and Stage 9 personal portfolio integration — without ever touching GitHub.

## [v1.5.0] — 2026-11-14
### Added & Changed
- **Unified Demos Hub Architecture (Stage 6):** Replaced repetitive single-repo spawning (`<project>-demo`) with a unified multi-project hub architecture (`<owner>/flutter-demos/<project-name>/`). Multiple Flutter project demos now coexist within distinct subdirectories of a single public GitHub Pages repository, preserving sibling projects upon each deployment.
- **Anti-Suspension Safety Protocol (100% Anti-Abuse Protection):**
  - Completely eliminated rapid automated `POST /user/repos` API calls that triggered GitHub's anti-abuse ML heuristics and automated account flagging.
  - On repeat runs, the skill strictly performs legitimate Git commits/pushes to the existing unified repository with zero new repository creation.
  - If a user explicitly chooses a standalone repository, the skill enforces a mandatory Human-in-the-Loop gate requiring the user to confirm or create the repository manually in the browser first.
- **Subpath-Aware Base-Href & Asset Rewriting:** Automatically rewrites `<base href="/<demos_hub>/<project_name>/">` inside `dist_gh_pages/<project_name>/index.html` to guarantee subpath routing works out-of-the-box on GitHub Pages.
- **Release Packaging:** Upgraded skill distribution archive to `releases/FlutterFolio-v1.5.0.zip`.

## [v1.4.0] — 2026-11-14
### Added & Changed
- **Personal Portfolio Ingestion & Theme-Adaptive Live Test Injection (Stage 9):** Added autonomous integration capabilities for personal portfolios (`PORTFOLIO_PATH`) across HTML/CSS/JS, React/Next.js, Vue/Astro, and Flutter Web.
- **In-Place Portfolio Embed Policy (Direct Interactive Simulator):** Mandated that live simulators MUST be embedded directly in-place inside portfolio project pages/sections rather than opening an external tab or redirecting away. Visitors can interact with the app, scroll its views, switch viewports, and launch the live interactive demo without leaving the host portfolio.
- **Mobile-First Responsive Overhaul (`live_demo.html` & `portfolio_embed_simulator.html`):**
  - Added full mobile-first CSS architecture (`@media (max-width: 768px)`) with touch-scrollable device switcher pills (`overflow-x: auto`), wrapping header controls, and dynamic auto-fit viewport scaling.
  - Enabled native vertical touch scrolling on mobile (`-webkit-overflow-scrolling: touch`) and eliminated viewport clipping and horizontal overflows.
  - Added automatic mobile viewport detection on load to default immediately to `Mobile (390×844)` on smartphone screens.
- **Flutter Web Native In-Place Component Support:**
  - Implemented conditional Web IFrame bridge (`web_iframe.dart` via `dart:ui_web.platformViewRegistry`) and interactive mockup widget (`InteractiveAppSimulator`) matching the host portfolio's exact theme, gold accents, and custom typography.
- **Safe Portfolio Branching & Backup Guard (Step 9.1):** Protects personal portfolios by creating conflict-free branches (`portfolio-update-<slug>-<hex>`) or atomic backups prior to making any file modifications.
- **Design System & Theme Token Extraction (Step 9.2):** Inspects the host portfolio to extract CSS custom properties and computed styles (`--bg-primary`, `--bg-card`, `--primary`, `--accent`, `font-family`, `--radius`) ensuring 100% aesthetic match.
- **Non-Destructive Content Upsert (Step 9.3):** Preserves 100% of user-authored project descriptions, problem solved, how it works, tools, and links while enriching project entries with multi-device screenshots, comparison matrices, and user flows.
- **Universal Multi-Device Embed Components (Step 9.4):**
  - Updated `templates/portfolio_integration_snippet.js`: Zero-dependency Vanilla JS Web Component, in-place showcase renderer (`renderInPlaceShowcase`), and interactive modal injector (`window.FlutterFolioEmbed`) featuring viewport switcher (Mobile `390×844`, Tablet `1024×1366`, Desktop `1440×900`), loading skeleton, and auto-fit scaling.
  - Updated `templates/portfolio_embed_simulator.html`: Lightweight, theme-customizable standalone iframe simulator accepting URL query parameters (`?appUrl=...&themeBg=...&themeAccent=...&defaultDevice=...`).
- **Live Portfolio Verification Gate (Step 9.5):** Added Playwright-driven verification ensuring original text preservation, zero broken image links (`naturalWidth > 0`), and seamless multi-device live testing inside the host portfolio.
- **Anti-404 Web Bundle Staging & Multi-Layer Deployer Verification Gate:**
  - Fixed an architectural vulnerability where `dist_gh_pages` could be staged and pushed to `gh-pages` with only simulator presentation HTML files (`live_demo.html`, `showcase.html`) without the compiled Flutter Web application (`build/web/*`), which caused a "404 File Not Found" error inside the simulator iframe.
  - Added auto-synchronization in `deploy_gh_pages.bat` and `deploy_gh_pages.sh` that automatically detects and syncs compiled web assets from `<PROJECT_PATH>/build/web/` if `interactive_demo/web/` is unpopulated, with auto-build fallback.
  - Added unskippable Pre-Push Build Integrity Assertions in `deploy_gh_pages.bat` and `deploy_gh_pages.sh` halting execution with fatal errors if `index.html`, `flutter_bootstrap.js`, or `main.dart.js` is missing.
  - Enforced mandatory Stage 3 packaging (`cp -R build/web/* portfolio_assets/interactive_demo/web/`) and Stage 6.1 complete distribution bundle staging in `SKILL.md`.
  - Added mandatory Stage 6.5 Dual-Route HTTP & Iframe Smoke Test probing both `live_demo.html` and `index.html` to guarantee 100% live uptime and zero 404 errors.
- **Release Packaging:** Upgraded skill distribution archive to `releases/FlutterFolio-v1.4.0.zip`.

## [v1.3.0] — 2026-11-12
### Added & Changed
- **Full English-First Prompts & Deliverables Policy:** Standardized all interactive `ask_question` gates, GitHub OAuth security notices, templates (`templates/live_demo.html`), `references/DEPLOYMENT_GUIDE.md`, and generated portfolio deliverables (`Markdown`, `Mermaid`, `HTML`, and `PDF`) to crisp, professional English.
- **Standalone Open-Source GitHub Package:** Added MIT `LICENSE`, `.gitignore`, flagship `README.md`, `CHANGELOG.md`, `GITHUB_PUBLISH_CHECKLIST.md`, high-DPI preview assets (`assets/`), and release packaging (`releases/FlutterFolio-v1.3.0.zip`).

## [v1.2.0] — 2026-11-12
### Added & Changed
- **Official Rebrand to `FlutterFolio` (`flutterfolio`):** Updated skill identifier, script footers (`generate_pdfs.py`, `generate_comparisons.py`), HTML showcase footers, deployment banners, and `User-Agent` headers across all 14 package files.
- **Canonical Slug Lookup & Fast GitHub Pages Reuse (`DEPLOY_REUSE_IF_LIVE=1`):** Updated `deploy_gh_pages.bat`, `deploy_gh_pages.sh`, and `SKILL.md` Stage 6 to derive deterministic repo names from `pubspec.yaml` / parent `.git`, scan existing public `*-demo` repositories (`FIND_DEMO_AND_PAGES`), and reuse live GitHub Pages deployments without redundant rebuilds or duplicate repos — even if `portfolio_assets/` was previously deleted.
- **Batch Deployer Bug Fix:** Fixed a nested `if ... else` evaluation edge case in `deploy_gh_pages.bat` where `LIVE_APP` evaluated empty when `initialRoute` was unset.

## [v1.1.0] — 2026-11-12
### Added & Changed
- **Executive A4 PDF Synthesizer (`scripts/generate_pdfs.py`):** Added automated Markdown & Mermaid `.mmd` to styled A4 PDF conversion plus `Portfolio_Complete_Dossier.pdf`, featuring accent headings, zebra GFM tables, `Mermaid v11` curved vector diagrams, auto-scaled diagram cards that prevent mid-card page splits, smart per-block RTL/LTR handling, and zero-rasterization CSS so embedded screenshots stay crisp at 400%+ zoom.
- **100% Route Coverage Gate (`Stage 4`):** Enforced full sweep across every discovered route, tab, modal, and detail view rather than capping captures.
- **Isolated Local Demo Branch Protocol (`Stage 3`):** Added `ask_question` consent gate and conflict-free `local-demo-<hex>` branching (keeping the primary branch 100% untouched), with `.bak` fallback for non-Git workspaces.
- **Safe-Boot & In-Memory CRUD Seeding:** Added blocking `try/catch` bootstrap guards, 5–8 domain-authentic mutable demo items per model, CORS-safe assets, and 1-click Demo Preset chips.
- **100% Data-Driven `showcase_presentation.html`:** Removed hardcoded showcase strings and wired all metrics, viewports, comparisons, and themes dynamically from `demo_config.json`.
- **Dual-Engine GitHub Auto-Deploy & In-Flight Sign-In:** Added GitHub REST API fallback via `git credential fill` when `gh CLI` is absent, plus interactive browser OAuth launch with a private source code guarantee.

## [v1.0.0] — Initial Release
### Added
- 8-stage autonomous Flutter portfolio workflow (`SKILL.md`).
- Playwright + `flutter-skill` multi-device responsive screenshot capture (`Mobile`, `Tablet Portrait`, `Tablet Landscape`, `Desktop`).
- `scripts/generate_comparisons.py` 2400x1350 responsive comparison compositor (Pillow + Playwright HarfBuzz RTL fallback).
- `templates/live_demo.html`, `run_demo.bat` / `run_demo.sh` local server scripts (port `5055`), and `deploy_gh_pages` Git-isolated deployer scripts.
