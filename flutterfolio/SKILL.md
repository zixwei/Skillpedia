---

name: flutterfolio

version: 1.7.0

description: End-to-end autonomous Flutter portfolio generation skill (FlutterFolio). Ingests and analyzes any Flutter project codebase, discovers 100% of screens and user flows, runs live application automation across Mobile, Tablet, and Web/Desktop viewports, captures genuine screenshots across every discovered route, detects responsive overflow issues, builds and stages a ready-to-host Flutter Web release bundle locally (zero automated GitHub repo creation, commits, or pushes — provides clear manual GitHub Pages steps), validates image integrity, renders lossless high-DPI styled executive PDF reports (with colored headings, formatted tables, embedded crisp screenshots, and Mermaid v11 vector diagrams) alongside Markdown deliverables, synthesizes complete professional portfolio assets, and autonomously ingests/adapts personal portfolios (HTML, React/Next.js, Vue, Astro, Flutter Web) with theme-matched interactive multi-device live simulators and visual flows (Stage 9).

---



# FlutterFolio `v1.7.0` — Unified Automation Skill (Zero-GitHub-Automation, App-Themed Showcase & Live URL Handoff Edition)



## Overview

`FlutterFolio` (`flutterfolio`) is an end-to-end, fully automated skill that unites:

1. **Deep Codebase Ingestion & Discovery**: Static inspection of architectural patterns, BLoC/Provider/Riverpod state managers, route tables, navigation hierarchies, user roles, backend models, and responsive layout structures without manual declarations.

2. **Real App Automation (`flutter-skill`)**: Direct orchestration of the real Flutter application using the Dart VM Service Protocol, Chrome DevTools Protocol (CDP) WebSocket bridge, and Playwright automation, operating the real UI (tapping buttons, entering text, navigating tabs).

3. **Multi-Device Responsive Screen Capture (3 Form Factors)**:

   - **Mobile** (`390 x 844 px`, portrait, DPR `2.0x`).

   - **Tablet Portrait** (`1024 x 1366 px`, DPR `2.0x`) & **Tablet Landscape** (`1366 x 1024 px`, DPR `2.0x`).

   - **Web / Desktop** (`1440 x 900 px`, DPR `1.0x` or `1.25x`).

4. **Responsive Integrity & Overflow Audit**: Detection of `RenderFlex` overflow errors, clipped text, unadapted drawer/sidebar layouts, and broken constraints across viewports. High-resolution side-by-side comparison compositions are produced automatically via the built-in comparison compositor.

5. **Interactive Live Application Demo Generation**: Launching, packaging, and delivering a real, working Flutter Web application demo preserving authentic routing, UI transitions, forms, dialogs, and state management, complete with safe demo accounts, seeded data, and launch guides.

6. **Portfolio Asset Synthesis**: Automatic compilation of case studies, multi-device screen galleries, Mermaid user flows, technical breakdowns, responsive comparison matrices, and interactive presentation showcases.

7. **Personal Portfolio Auto-Integration & Live Test Injection (Stage 9)**: Theme-adaptive ingestion of personal portfolio codebases (`PORTFOLIO_PATH`) across HTML, React/Next.js, Vue, Astro, or Flutter Web, extracting design system tokens (colors, fonts, borders, dark/light theme), non-destructively upserting target project entries (preserving custom text, problem solved, tools), and injecting theme-matched interactive multi-device test modals and inline tabbed simulators (`portfolio_integration_snippet.js` & `portfolio_embed_simulator.html`) allowing visitors to test live Flutter apps directly inside the portfolio without leaving.



---



## Input Parameters

The skill operates with **one primary** and **one optional secondary** parameter:

- `PROJECT_PATH` (**Mandatory**): The absolute file system path to the target Flutter project (e.g., `E:\FlutterProjects\my_application`).

- `PORTFOLIO_PATH` (**Optional**): The absolute file system path to the user's personal portfolio website/application codebase (e.g., `D:\Dev\my-portfolio`).

  - If `PORTFOLIO_PATH` is not provided upfront, the agent automatically triggers the Stage 9 interactive question gate (`ask_question`) asking whether to ingest and inject the live demo into their portfolio.



---



## Mandatory 9-Stage Pipeline (Strict Execution Order)

Every invocation of `FlutterFolio` MUST sequentially execute all 9 stages without skipping:

1. `Stage 1: Architectural & Static Discovery`

2. `Stage 2: Codebase Demo Pre-Inspection`

3. `Stage 3: Isolated Local Demo Branch Protocol (Mandatory ask_question Gate)`

4. `Stage 4: Playwright & flutter-skill Automation & 100% Canvas Route Sweep`

5. `Stage 5: Responsive Integrity & Overflow Audit`

6. `Stage 6: Local Web Build, Bundle Staging & Manual GitHub Pages Guide (Zero Remote Git/API Actions)`

7. `Stage 7: Dynamic Initial Route Resolution & Template Hardening`

8. `Stage 8: Portfolio Synthesis & Lossless Executive PDF Rendering`

9. `Stage 9: Personal Portfolio Auto-Integration & Live Test Injection (Mandatory ask_question Gate)`



> [!CAUTION]

> **DO NOT STOP AT STAGE 8:** You are strictly forbidden from concluding the conversation or delivering the final report after Stage 8 without executing Stage 9. If `PORTFOLIO_PATH` was not provided in the user's initial prompt, you MUST call `ask_question` at Stage 9!



---



## Directory Output Contract

The skill generates and writes all deliverables directly inside the target project:

```text

<PROJECT_PATH>/portfolio_assets/

├── Portfolio_Complete_Dossier.pdf  # Unified executive A4 PDF combining all analyses, flows & reports

│

├── analysis/

│   ├── project_analysis.md/.pdf    # Comprehensive project vision, domain & architecture (MD + PDF)

│   ├── screens_inventory.md/.pdf   # Complete table of 100% discovered screens & routes (MD + PDF)

│   ├── features_inventory.md/.pdf  # Classified inventory of features and status (MD + PDF)

│   ├── architecture_analysis.md/.pdf # Detailed technical architecture & state management (MD + PDF)

│   └── user_flows.md/.pdf          # Documented user journeys with step-by-step actions (MD + PDF)

│

├── screenshots/

│   ├── raw/                        # Original captures across all routes from the live app

│   ├── organized/                  # Numbered, categorised captures ready for portfolio display

│   └── screenshot_index.md/.pdf    # Mapping table of images to flows, states, and resolutions

│

├── responsive/

│   ├── mobile/                     # 390x844 mobile viewport genuine captures (all screens)

│   ├── tablet/

│   │   ├── portrait/               # 1024x1366 tablet portrait genuine captures (all screens)

│   │   └── landscape/              # 1366x1024 tablet landscape genuine captures (all screens)

│   ├── web/                        # 1440x900 desktop / web genuine captures (all screens)

│   ├── comparisons/                # Side-by-side multi-device comparison compositions (2400x1350 PNG)

│   └── responsive_report.md/.pdf   # Layout adaptation audit, overflows, and shifts (MD + PDF)

│

├── interactive_demo/

│   ├── README.md/.pdf              # Complete guide to launching and running the live demo

│   ├── demo_config.json            # Dynamic initial route, showcase metadata, and deployment URLs

│   ├── test_accounts.md/.pdf       # Pre-seeded credentials and sandbox accounts

│   ├── run_demo.bat                # 1-click local launch script for Windows

│   └── run_demo.sh                 # 1-click local launch script for Unix/macOS

│

├── scripts/

│   ├── generate_pdfs.py            # Styled executive PDF renderer (Markdown/Tables/Mermaid -> A4 PDF)

│   ├── generate_comparisons.py     # Automated side-by-side comparison compositor (Pillow + Playwright)

│   ├── run_demo.bat                # Root convenience launcher (Windows)

│   └── run_demo.sh                 # Root convenience launcher (Unix/macOS)

│

├── open_web_build_terminal.bat     # Opens terminal directly inside dist_gh_pages/ (100% manual git, zero auto-push)

├── open_web_build_terminal.sh      # Unix/macOS shortcut opening terminal inside dist_gh_pages/

├── DEPLOYMENT_GUIDE.md/.pdf        # 100% manual online hosting guide (GitHub Pages, Vercel, Netlify)

├── vercel.json                     # Instant 1-click Vercel deployment configuration

├── netlify.toml                    # Instant 1-click Netlify deployment configuration

├── index.html                      # Root redirect forwarding to live_demo.html

│

├── flows/

│   ├── flow_01.mmd/.pdf            # Mermaid diagram of primary user flow (Vector SVG in PDF)

│   ├── flow_02.mmd/.pdf            # Mermaid diagram of secondary/exploration flow (Vector SVG in PDF)

│   └── ...                         # Additional discovered user journeys

│

├── portfolio/

│   ├── project_overview.md/.pdf    # Executive product overview and value proposition (MD + PDF)

│   ├── case_study.md/.pdf          # In-depth technical case study (MD + PDF)

│   ├── screen_gallery/

│   │   ├── README.md               # Visual gallery linking screenshots with screen specifications

│   │   └── README.pdf              # Visual gallery PDF with embedded screenshots

│   ├── user_journeys/

│   │   ├── README.md               # Step-by-step visual progression through key app flows

│   │   └── README.pdf              # Step-by-step visual progression PDF

│   └── presentations/

│       ├── live_demo.html          # Multi-device responsive simulator with auto-fit & loading UX

│       └── showcase_presentation.html # 100% data-driven interactive dark-mode portfolio viewer

│

└── reports/

    ├── execution_report.md/.pdf    # Pass/fail audit of all executed journeys and steps (MD + PDF)

    ├── screenshot_validation.md/.pdf # Image integrity, coverage %, and rendering quality gate (MD + PDF)

    └── limitations.md/.pdf         # Documented runtime environment constraints (MD + PDF)

```



Additionally, when **Stage 9** is activated, assets and embed components are staged cleanly inside the user's personal portfolio codebase:

```text

<PORTFOLIO_PATH>/

├── public/projects/<project_slug>/           # High-DPI screenshots, matrices, and user flows

│   ├── comparison_home.png                   # 2400x1350 multi-device comparison matrix

│   ├── mobile/                               # 390x844 responsive captures

│   ├── tablet/                               # 1024x1366 portrait & 1366x1024 landscape captures

│   └── web/                                  # 1440x900 desktop / web captures

├── public/assets/flutterfolio/

│   ├── portfolio_integration_snippet.js     # Drop-in Web Component, Modal & Inline Tabbed injector

│   └── portfolio_embed_simulator.html       # Standalone theme-adaptive responsive simulator frame

└── <project_data_file>                       # (e.g., src/data/projects.ts or index.html) non-destructively updated

```



---



## 9-Stage Execution Protocol



### Stage 1: Codebase Ingestion & Structure Discovery

1. **Project Verification:**

   - Verify `pubspec.yaml`, dependencies, Flutter SDK version constraints, and project plugins.

   - Inspect `analysis_options.yaml` and run `flutter analyze --no-pub` to identify pre-existing warnings, deprecated members, or class modifier constraints.

2. **Directory & Module Mapping:**

   - Scan `lib/` recursively to map the directory structure and identify the architecture pattern (Feature-First, Clean Architecture, Layered, MVC/MVVM).

   - Locate the root application entry point (`lib/main.dart`), examining providers, themes, localizations, and initial routing.

3. **Core Dependencies Discovery:**

   - Detect state management (`flutter_bloc`, `provider`, `riverpod`, `get`, `mobx`).

   - Detect routing solutions (`go_router`, `auto_route`, declarative `MaterialPageRoute`, `GetMaterialApp`).

   - Detect backend and local databases (`firebase_core`, `cloud_firestore`, `supabase`, `hive`, `sqflite`, `shared_preferences`).

   - Detect internationalization (`flutter_localizations`, `easy_localization`, `intl`).

   - Detect responsive utilities (`LayoutBuilder`, `MediaQuery`, `ResponsiveBreakpoints`, `flutter_screenutil`).

4. **Web Compatibility Shimming & Native Guard Protocol:**

   - **Static Import Scan:** Scan `lib/` for native-only libraries (`dart:io`, `package:sqflite`, `package:path_provider`).

   - **Platform Guard Wrapping:** Where `Platform.isAndroid` or `Platform.isIOS` are used without web guards, wrap them during build staging with `kIsWeb` guards (`if (!kIsWeb && Platform.isAndroid)`).

   - **Native-Only Fallback Pipeline:** If deep native dependencies prevent Web compilation, automatically fallback to capturing Mobile and Tablet viewports via Android Emulator / ADB, and generate an interactive clickable screenshot prototype inside `live_demo.html` preserving full interactivity.



---



### Stage 2: Screen & User Journey Discovery

1. **Screen Inventory:**

   - Identify every distinct `StatelessWidget` and `StatefulWidget` serving as a screen, dialog, or drawer view.

   - For each screen, record: Screen Name, Dart File Path, Route/Navigation trigger, Key UI elements, and Required Authentication state.

2. **Feature Inventory:**

   - Catalog features into Core Features, User Features, Business Logic, System/Settings, and Integrations.

   - Classify features as *Fully Implemented* vs. *Partially Implemented / Scaffolding*.

3. **User Flow Discovery:**

   - Identify user personas (e.g., Customer, Cleaner, Admin, Dispatcher, Guest).

   - Map end-to-end user journeys based on navigation calls (`Navigator.push`, `context.go`, tab bars, bottom navigation bars).

   - Formulate prioritized flows:

     - `FLOW-01`: Core Navigation & Primary Dashboard Exploration.

     - `FLOW-02`: Deep Content / Catalog Exploration & Item Details.

     - `FLOW-03`: Personalization (Dark/Light Theming, Multi-language / RTL).

     - `FLOW-04`: Onboarding & Authentication Lifecycle.

4. **Auth Bypass & Seeded State Injection Protocol:**

   - Inspect auth guards (`go_router` redirects, `BlocListener<AuthBloc, AuthState>`, `StreamBuilder<User?>`).

   - For the interactive demo build, ensure that demo visitors are NOT blocked by mandatory login walls:

     - Either inject a pre-authenticated mock repository / demo session state into the root provider.

     - Or populate pre-filled demo account chips directly on the login screen for instant 1-click entry.

   - Document all credentials in `test_accounts.md`.

5. **Pre-Edit Demo Data Audit & Lightweight Interactive Seeding Protocol (Check Before Edit):**

   - **Rule — ALWAYS Check Existing Codebase Before Editing:** Before altering any repository, provider, service, or model file, thoroughly inspect `lib/`, `assets/`, and any existing `mock_*`, `seed_*`, `dummy_*`, or `sample_*` files to check if working offline demo/seed data already exists for all discovered user flows (`FLOW-01`..`FLOW-04`).

   - **If Rich Demo Data Already Exists & Works Offline:** Do NOT overwrite or duplicate existing mock data; reuse it directly during flow testing and Web build.

   - **If Demo Data is Missing OR Flows Fail Against Empty Databases / Blocking Cloud Init:**

     1. Obtain User Consent via the **Isolated Local Demo Branch Gate (`ask_question`)** in Stage 3 before modifying any code.

     2. **Safe-Boot Initialization Guard (`main.dart`):** Wrap blocking/crashing cloud/native initialization (`Firebase.initializeApp()`, `Supabase.initialize()`, `Hive`/`Isar`/`sqflite`, `.env` loaders, or `localhost` APIs) in a safe `try / catch` or inject a lightweight demo bootstrap on the `local-demo-<id>` branch so the app boots to the interactive UI in `< 2 seconds`.

     3. **In-Memory Stateful Demo Data (Just-Enough Interactive CRUD):** Do not leave static lists that fail when mutated. Seed **5–8 realistic, domain-authentic items per primary model** inside a mutable in-memory list/notifier at the Repository/Cubit/Provider level. Wire basic interactive actions (Add item, Toggle status/favorite, Delete item, Search/Filter, Switch Theme/Language, Open Item Details) to mutate that in-memory list and emit updated states immediately.

     4. **CORS-Safe Media & Avatar Assets:** Strictly ban external HTTP image URLs that fail Flutter Web CanvasKit/Wasm CORS checks. Always use existing local project assets (`assets/images/...`), inline SVG data URIs, `Icons` / `CircleAvatar` initials, or CORS-verified canvas placeholders.

     5. **1-Click Demo Role / Scenario Switcher & Hardware Bypass (`image_picker`, `file_picker`, `camera`, AI/ML Inference):** Inject 1-click **"Quick Demo Preset"** / **"Demo Sample"** chips on login or hardware-input screens so BOTH automated Playwright tests (`FLOW-01`..`FLOW-04`) and human visitors can test every flow end-to-end in one click without picking local files or hitting dead backends.

     6. Record seeded datasets in `portfolio_assets/interactive_demo/demo_config.json` (`"demoDataSeeded": true`) and `portfolio_assets/reports/limitations.md`.



---



### Stage 3: Live Application Launch & Automation Setup

1. **Prepare Output Directories:**

   - Create the standardized `portfolio_assets/` tree including `responsive/`, `interactive_demo/`, and `scripts/`.

2. **Isolated Local Demo Branch Protocol (Primary Source Protection — Replaces Risky In-Place Edits):**

   - **Mandatory User Consent Gate (`ask_question`):** Before modifying ANY source file inside `<PROJECT_PATH>` (to seed demo data, bypass auth, wrap `main.dart` safe-boot, disable `DevicePreview`, or clamp `flutter_screenutil`), the agent **MUST** call `ask_question`:

     ```json

     {

       "questions": [

         {

           "question": "This project needs interactive demo preparation (Demo Data / Safe-Boot / Auth Bypass / DevicePreview guard) for screenshot capture and Live Demo playback. Approve creating an isolated local Git demo branch so your primary branch remains 100% clean?",

           "options": [

             "(Recommended) Yes, create an isolated local branch (local-demo-<unique_id>) for safe demo preparation, then switch back to the original branch when done",

             "Use temporary in-place backups (.bak) on the current branch and restore original source files immediately afterward",

             "Do not modify any source code (capture screens strictly as-is)"

           ],

           "is_multi_select": false

         }

       ]

     }

     ```

   - **Option 1 — Conflict-Free Unique Branch Algorithm (Default/Recommended):**

     1. Record `ORIGINAL_BRANCH=$(git rev-parse --abbrev-ref HEAD)` and safely stash any uncommitted work (`git stash push -u -m "pre-portfolio-stash"` if `git status --porcelain` is non-empty).

     2. Generate a candidate branch name: `local-demo-<6_char_hex>` (e.g., `local-demo-a4f9c2`).

     3. **Collision Check Loop:** Check BOTH local refs (`git show-ref --verify --quiet "refs/heads/$CANDIDATE"`) AND remote heads (`git ls-remote --heads origin "$CANDIDATE"`). If already present, regenerate `<new_hex>` until 100% conflict-free.

     4. Checkout the isolated branch: `git checkout -b "$UNIQUE_DEMO_BRANCH"`.

     5. **Strict Local-Only Guarantee:** **NEVER** push `<UNIQUE_DEMO_BRANCH>` to `origin` unless the user explicitly asks to keep and push it. Once `flutter build web --release --no-tree-shake-icons` and all captures complete inside `portfolio_assets/`, commit the demo state locally on `<UNIQUE_DEMO_BRANCH>` (so the user can revisit/inspect it anytime) and immediately run `git checkout "$ORIGINAL_BRANCH"` (restoring any pre-existing stash), leaving the primary branch 100% untouched.

   - **Option 2 — Atomic `.bak` Fallback (When User Selects `.bak` or Project Has No `.git`):**

     - Create `.bak` copies prior to editing and enforce an atomic `try ... finally` restore block guaranteeing original source restoration immediately after build and capture finish.

3. **DevicePreview & ScreenUtil Desktop Guards:**

   - **DevicePreview Elimination:** Inspect `lib/main.dart` for `DevicePreview` wrappers or `builder: DevicePreview.appBuilder`. Ensure `enabled: false` on the `local-demo` branch so desktop/tablet viewports never render fake phone bezels.

   - **`flutter_screenutil` Desktop Guard:** If `flutter_screenutil` is detected with a mobile `designSize` (e.g., `375x812`), check whether Desktop (`1440x900`) and Tablet viewports scale text disproportionately. Document findings in `responsive_report.md` and enable `minTextAdapt: true` or responsive `designSize` clamping on the `local-demo` branch when needed.

4. **Environment & Subpath-Safe Web Compilation & Packaging:**

   - Inspect web support (`flutter devices`).

   - Build the production web bundle cleanly with icon preservation and subpath readiness:

     ```bash

     flutter build web --release --no-tree-shake-icons --base-href "./"

     ```

   - **Mandatory Packaging to `interactive_demo/web/`:**

     Copy the entire compiled web output directly into `portfolio_assets/interactive_demo/web/`:

     ```bash

     mkdir -p portfolio_assets/interactive_demo/web

     cp -R build/web/* portfolio_assets/interactive_demo/web/

     ```

   - **Packaging Verification Gate:** Assert `portfolio_assets/interactive_demo/web/index.html` exists and is non-empty before proceeding to Stage 4. Never leave `interactive_demo/web/` empty.

5. **Semantics Activation & Infinite Animation Stabilization Protocol:**

   - **Semantics Trigger:** Immediately after Flutter Web canvas mounts, dispatch a click to `flt-semantics-placeholder, [aria-label="Enable accessibility"]` (or inject `SemanticsBinding.instance.ensureSemantics()` on `local-demo`), then use the deterministic selector hierarchy:

     - **Level 1:** Accessibility tree (`aria-label`, `role="button"`, `role="textbox"`).

     - **Level 2:** Dart VM Service Protocol widget finder via `flutter-skill`.

     - **Level 3:** Proportional coordinate calculation.

   - **Infinite Animation Stabilization:** Never hang Playwright captures on `networkidle` or infinite `Lottie`, `Shimmer`, or `CircularProgressIndicator` loops. Wait for semantics tree attachment + a deterministic render settle delay (`800–1200ms`) after state emission before calling `page.screenshot()`.



---



### Stage 4: Multi-Device Responsive Screen Capture (100% Route Coverage Sweep)

Never resize mobile images to fabricate tablet/desktop views, and **never stop after capturing only a handful (`7–8`) of primary tabs**:



0. **Mandatory 100% Route & Screen Coverage Sweep (`Coverage Gate = 100%`):**

   - Cross-reference every route (`GoRouter`, `MaterialApp.routes`, `Navigator.push` targets) and every screen/tab/dialog cataloged in `analysis/screens_inventory.md`.

   - Programmatically drive navigation through **100% of discovered screens** (not just bottom-nav tabs: also item-detail views, create/edit modals, drawers, filter sheets, and settings screens).

   - For deep sub-routes that require query/path params (e.g., `/item/:id`), use IDs from the seeded in-memory CRUD list (`demo_config.json`) or navigate directly via `#/route`.

   - Before exiting Stage 4, verify `captured_screens == 100% of screens_inventory.md` (documenting any intentionally hardware-blocked screen in `reports/limitations.md`).

1. **Mobile Viewport Capture:**

   - Viewport: `390 x 844 px`, DPR `2.0`, `mobile: true`.

   - Capture every discovered screen/route and store in `portfolio_assets/responsive/mobile/` and `screenshots/raw/`.

2. **Tablet Portrait & Landscape Capture:**

   - Tablet Portrait: `1024 x 1366 px`, DPR `2.0`, `mobile: true`.

   - Tablet Landscape: `1366 x 1024 px`, DPR `2.0`, `mobile: true`.

   - Inspect navigation drawer vs. permanent rail/bar transitions.

   - Capture every discovered screen/route and store in `portfolio_assets/responsive/tablet/portrait/` and `tablet/landscape/`.

3. **Web / Desktop Viewport Capture:**

   - Viewport: `1440 x 900 px`, DPR `1.0` or `1.25`, `mobile: false`.

   - Ensure `DevicePreview` is disabled so desktop canvas renders naturally at full width with native sidebars and high-density data tables.

   - Capture full-width layout, multi-column grids, desktop sidebars, and data tables across all routes.

   - Store in `portfolio_assets/responsive/web/`.

4. **Automated Side-by-Side Comparison Compositor (3 or 4 Viewports + Arabic RTL):**

   - Execute `scripts/generate_comparisons.py` to composite matching Desktop, Tablet Landscape (optional `--tablet-landscape`), Tablet Portrait, and Mobile screenshots into high-resolution 2400x1350 matrices:

     ```bash

     python scripts/generate_comparisons.py \

       --desktop portfolio_assets/responsive/web/home.png \

       --tablet-landscape portfolio_assets/responsive/tablet/landscape/home.png \

       --tablet portfolio_assets/responsive/tablet/portrait/home.png \

       --mobile portfolio_assets/responsive/mobile/home.png \

       --output portfolio_assets/responsive/comparisons/comparison_home.png \

       --title "Home Dashboard — Multi-Device Responsive Matrix"

     ```

   - Features rounded device cards, resolution pills, subtle shadows, verified zero-overflow badges, and automatic Arabic RTL shaping (`arabic_reshaper` + `python-bidi` in Pillow, or automatic Playwright HarfBuzz fallback when Arabic glyphs `[\u0600-\u06FF]` are detected).



---



### Stage 5: Responsive Integrity & Overflow Audit

1. **Overflow & Constraint Inspection:**

   - Inspect the browser console and Flutter logs during viewport shifts for `A RenderFlex overflowed by ... pixels`.

   - Check for clipped text, wrapped action buttons, or unreachable UI controls.

2. **Layout Adaptation Verification:**

   - Confirm whether the layout gracefully adapts (e.g., BottomNavBar on Mobile -> Permanent Navigation Rail/Drawer on Desktop).

   - Document all responsive behaviors, successes, and flaws in `portfolio_assets/responsive/responsive_report.md`.



---



### Stage 6: Local Web Build, Bundle Staging & Manual GitHub Pages Guide (Zero Remote Git/API Actions)

> [!CAUTION]
> **STRICT ZERO-GITHUB-AUTOMATION POLICY (100% ACCOUNT-SAFE):**
> The agent and all generated scripts are **STRICTLY PROHIBITED** from:
> - Creating GitHub repositories via API (`POST /user/repos`) or CLI (`gh repo create`).
> - Enabling GitHub Pages via API (`POST /repos/.../pages`) or CLI (`gh api`).
> - Running `git init`, `git add`, `git commit`, or `git push` for deployment.
> - Reading or using GitHub credentials (`git credential fill`, `gh auth`).
> - **Generating ANY deployment scripts** (`deploy_gh_pages.bat`, `deploy_gh_pages.sh`, or any `deploy*` shell/batch script). Deployment MUST remain 100% manual by the user!
>
> **Why:** Automated repository creation, force-pushing compiled JS/WASM bundles, and programmatic GitHub Pages activation trigger GitHub's anti-abuse systems and risk account suspension. The skill ONLY builds and stages the web bundle locally and gives the user clear manual steps to publish it themselves.

#### Mandatory Local Staging Workflow (Execute Automatically):

1. **Build the Production Flutter Web Release:**
   - Run `flutter build web --release --no-tree-shake-icons --base-href "./"` inside `<PROJECT_PATH>` (if `portfolio_assets/interactive_demo/web/index.html` is not already present and up to date).
   - Copy the compiled output from `build/web/` into `portfolio_assets/interactive_demo/web/`.

2. **Stage the Ready-to-Publish Static Bundle (`portfolio_assets/dist_gh_pages/`):**
   - Copy all compiled Flutter Web files (`index.html`, `main.dart.js`, `flutter_bootstrap.js`, `assets/`, `canvaskit/`, `icons/`, `manifest.json`, etc.) into `portfolio_assets/dist_gh_pages/`.
   - Copy `portfolio_assets/portfolio/presentations/live_demo.html` -> `portfolio_assets/dist_gh_pages/live_demo.html`.
   - Copy `portfolio_assets/portfolio/presentations/showcase_presentation.html` -> `portfolio_assets/dist_gh_pages/showcase.html`.
   - **Attach Showcase Screenshots & Comparisons for Hosted Live Demo:** Copy `portfolio_assets/responsive/` (`mobile/`, `tablet/`, `web/`, `comparisons/`) -> `portfolio_assets/dist_gh_pages/responsive/` so that `showcase.html` resolves all multi-device screenshots and comparison matrices cleanly from `./responsive/...` when committed and pushed to GitHub Pages / Vercel / Netlify (zero broken images!).
   - Create an empty `portfolio_assets/dist_gh_pages/.nojekyll` file so GitHub Pages serves all Flutter assets cleanly.

3. **Integrity & Source Code Protection Assertions (Anti-404 & Zero-Dart Guard):**
   - Verify `portfolio_assets/dist_gh_pages/index.html` exists.
   - Verify at least one Flutter engine entry file (`main.dart.js` or `flutter_bootstrap.js`) exists.
   - Verify **zero `.dart` source files** exist anywhere inside `portfolio_assets/dist_gh_pages/` (delete any if found).
   - Verify **zero `.git` directories** are created inside `portfolio_assets/dist_gh_pages/`.

4. **Generate Local Preview, Folder Terminal Shortcut & Manual Hosting Assets:**
   - Place `run_demo.bat` and `run_demo.sh` (local HTTP preview on port `5055`).
   - Place `open_web_build_terminal.bat` and `open_web_build_terminal.sh` at `portfolio_assets/` root (simply opens a terminal directly inside `<PROJECT_PATH>/portfolio_assets/dist_gh_pages` and prints the exact full path + manual git reference commands without executing any git/GitHub action automatically).
   - Place `vercel.json` and `netlify.toml` for optional drag-and-drop hosting.
   - Generate `DEPLOYMENT_GUIDE.md` (and its PDF) with step-by-step manual instructions for publishing `<PROJECT_PATH>/portfolio_assets/dist_gh_pages` to GitHub Pages, Vercel, or Netlify — **always substituting the exact full absolute path (`<PROJECT_PATH>/portfolio_assets/dist_gh_pages`)** inside every step and terminal command (never leaving generic relative placeholders).

5. **Mandatory Pre-Handoff Completeness Gate (Populate ALL Folders, Hydrate Showcase & Export ALL PDFs BEFORE Pausing):**
   - **NEVER pause to ask for the Live Demo URL while folders like `screen_gallery/`, `user_journeys/`, `reports/`, `demo_config.json`, or `.pdf` exports are still empty!**
   - Before pausing for the user's Live Demo URL, complete the full Stage 7 & Stage 8 local synthesis first:
     - Populate `screenshots/screenshot_index.md`, `portfolio/screen_gallery/README.md`, `portfolio/user_journeys/README.md`, `reports/execution_report.md`, `reports/screenshot_validation.md`, and `reports/limitations.md`.
     - Populate `interactive_demo/demo_config.json` with the full Landing Page + Presentation schema (`appName`, `tagline`, `description`, `overview`, `features`, `userFlows` with `steps` & `mermaid`, `caseStudyHighlights`, `techStack`, `metrics`, `screens`, `comparisons`, `themes`).
     - **App-Matched Brand Theme Extraction (`brandTheme`):** Extract the target Flutter app's exact color palette (`primary`, `primaryVariant`, `secondary`, `background`, `surface`, `surfaceElevated`, `text`, `textMuted`, `primaryRgb`, `secondaryRgb`, `mode`) from `AppColors` / `AppTheme` / `ThemeData` and include it under `"brandTheme"` in `demo_config.json` so `showcase_presentation.html` adopts the app's exact visual identity.
     - **Detailed Mermaid Flowcharts + Pre-Rendered Inline SVGs:** Author genuinely detailed Mermaid flowcharts (including decision diamonds `{...}`, real route paths, Cubit/BLoC state emissions, and validation/fallback branches — never trivial 3-box placeholders). Pre-render every `userFlows[i].mermaid` to inline vector SVG (`mermaidSvg`) via Playwright + cached `mermaid@11` so `showcase_presentation.html` renders razor-sharp vector diagrams 100% offline over `file://` with zero raw Mermaid text.
     - **Mandatory Offline Inline Hydration & Showcase Responsive QA Gate:** Inject `window.__PORTFOLIO_CONFIG__ = <full JSON>;` directly into `portfolio/presentations/showcase_presentation.html` AND `dist_gh_pages/showcase.html` so opening `showcase_presentation.html` over `file://` renders the complete App-Themed Product Landing Page + Executive Presentation immediately without CORS blank placeholders. After hydration, run a Playwright responsive audit on `showcase_presentation.html` at **Mobile (`390×844`)** and **Desktop (`1440×900`)** verifying:
       - Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
       - Compact single-row mobile sticky navbar (`header.navbar` height `<= 72px`) with working hamburger drawer.
       - 100% app-matched `brandTheme` colors (zero mismatched default accent colors) and smooth scroll-reveal animations.
       - All embedded Mermaid SVGs (`svg` count `>= userFlows.length`) and screenshots (`naturalWidth > 0`) render cleanly.
     - Run `python scripts/generate_pdfs.py --root portfolio_assets` and verify that **every** `.md` and `.mmd` deliverable has a corresponding `.pdf` plus `Portfolio_Complete_Dossier.pdf`, with zero broken tables and zero raw Mermaid text.

6. **Pause & Request the Live Demo URL from the User (Mandatory Human-in-the-Loop Handoff):**
   - Once the web build is compiled, `portfolio_assets/dist_gh_pages/` is staged and verified, AND all local deliverables + PDFs + hydrated showcase are complete, **pause and send a clear message directly to the user** (waiting for their reply before Stage 9):
     - Show the exact absolute path to the ready-to-deploy web build folder: `<PROJECT_PATH>/portfolio_assets/dist_gh_pages/`.
     - Provide concise manual steps to deploy it on **GitHub Pages** (create a Public repo in browser -> update `<base href="/<repo-name>/">` in `index.html` if using a subpath -> upload files or push manually -> enable Pages in Settings -> Pages), **Vercel** (drag & drop `dist_gh_pages/`), **Netlify** (drag & drop `dist_gh_pages/`), or any static host they prefer.
     - Explicitly ask the user to **paste their Live Demo URL** once deployed (e.g., `https://<username>.github.io/<repo-name>/` or `https://<app>.vercel.app`), or reply **`skip`** to continue with local-only links.
   - **Wait for the user's reply** so they have a dedicated place to paste the live link.

7. **Inject User-Provided Live Demo URL Across All Deliverables & Portfolio (Zero GitHub Actions):**
   - When the user provides their `LIVE_DEMO_URL` (strip trailing `/` to form `LIVE_BASE`):
     - Compute:
       - `LIVE_APP`: `<LIVE_BASE>/` (or `<LIVE_BASE>/#/<initialRoute>` if `demo_config.json` defines a non-root `initialRoute`)
       - `LIVE_SIMULATOR`: `<LIVE_BASE>/live_demo.html`
       - `LIVE_SHOWCASE`: `<LIVE_BASE>/showcase.html`
     - Automatically inject these URLs into every generated asset (matching the exact schema used by templates and Stage 9):
       1. `portfolio_assets/interactive_demo/demo_config.json` (and copy to `portfolio_assets/dist_gh_pages/demo_config.json`) under `"deployment"`:
          - `"live_base_url"`, `"live_simulator_url"`, `"standalone_app_url"`, `"showcase_presentation_url"`, and `"provider"` (inferred from host: `"GitHub Pages"`, `"Vercel"`, `"Netlify"`, or `"Custom Host"`).
       2. `portfolio_assets/portfolio/presentations/live_demo.html` (and `dist_gh_pages/live_demo.html`): update `#standaloneLink` `href` to `LIVE_APP` and add/update `#liveBadge` `href` to `<LIVE_BASE>/`.
       3. `portfolio_assets/portfolio/presentations/showcase_presentation.html` (and `dist_gh_pages/showcase.html`): update `#navLiveAppLink`, `#btnOpenSimulator`, and `#btnLaunchWebApp`.
       4. **Stage 8 Reports & Executive PDFs**: include the live demo URLs in the generated Markdown reports and `Portfolio_Complete_Dossier.pdf`.
       5. **Stage 9 Personal Portfolio Integration (`PORTFOLIO_PATH`)**: wire `LIVE_APP` and `LIVE_SIMULATOR` directly into the personal portfolio's project links, in-place interactive simulator (`portfolio_embed_simulator.html?appUrl=...`), `portfolio_integration_snippet.js`, or Flutter Web iframe component.
   - If the user replies **`skip`**, proceed cleanly through Stages 7–9 using local relative paths (`./index.html` / `run_demo.bat`) without blocking.
   - **Never** run `git commit`, `git push`, `gh`, or any GitHub API call at any point during or after URL injection.

---

### Stage 7: Dynamic Initial Route Resolution & Template Hardening



1. **Dynamic Route Resolution Protocol:**

   - **No Hardcoded Routes:** Eliminates hardcoded `#/dashboard` across all templates, scripts, and documentation.

   - Initial routes are resolved dynamically:

     1. URL Query Parameter: `?route=/my-route` or `?route=my-route`.

     2. `demo_config.json` configuration property `initialRoute`.

     3. Clean default fallback: root `./index.html` or `/`.

2. **Anti-White Screen Local Server Protocol (`file://` vs `http://`):**

   - Modern browsers enforce strict security policies blocking `fetch()` requests on the `file://` protocol. Because Flutter Web relies on `fetch()` to load `FontManifest.json`, `main.dart.js`, and Wasm bundles, opening `index.html` directly via `file:///` triggers a blank white screen.

   - `run_demo.bat` (Windows) and `run_demo.sh` (Unix/macOS) serve from `portfolio_assets/` on port `5055`, ensuring CORS compliance and instant Wasm execution.

   - Include a 1-second initialization delay in launch scripts to ensure server socket readiness before triggering the browser.

3. **Interactive Multi-Device Simulator (`live_demo.html`):**

   - Features 4 exact device presets:

     - `Desktop (1440×900)`

     - `iPad Pro (1366×1024)`

     - `iPad Portrait (1024×1366)`

     - `iPhone 14 (390×844)`

   - **Dynamic Auto-Fit Scaler:** Client-side CSS transform auto-scaling (`scaleX/scaleY`) ensuring tall devices fit the monitor without clipping or hidden controls.

   - **Loading Skeleton Overlay:** Smooth loading spinner overlay on the iframe dismissing automatically when the Flutter canvas mounts.

   - **Intelligent Protocol Detection:** If opened via `file://`, probes `http://127.0.0.1:5055` every 1.5s and displays a clean English guidance card with 1-click launch instructions.



---



### Stage 8: Portfolio Synthesis & Showcase Presentation

Synthesize the verified analysis, responsive captures, and interactive demo into professional engineering assets:

1. **`project_overview.md`**: Executive summary, target audience, problem solved, and technical stack.

2. **`case_study.md`**: Deep-dive software case study detailing architecture decisions, state management trade-offs, RTL/LTR adaptation, responsive multi-device design, and performance optimizations.

3. **`screen_gallery/README.md`**: Visual gallery linking high-DPI screenshots with screen specifications across Mobile, Tablet, and Desktop (use max 2–3 images per Markdown table row or standalone full-width embeds so PDF zoom remains razor-sharp).

4. **`user_journeys/README.md`**: Step-by-step visual walkthrough combining modern Mermaid diagrams with live multi-device screenshots.

5. **`flows/*.mmd`**: Standalone Mermaid diagrams for each major flow.

6. **`presentations/showcase_presentation.html` (Product Landing Page + Executive Presentation, 100% Data-Driven & Offline-Safe):** Premium dark-mode HTML presentation & product landing page with **zero hardcoded project strings**, dynamically hydrated from `interactive_demo/demo_config.json` AND **mandatory inline `window.__PORTFOLIO_CONFIG__`** injection so it renders 100% offline over `file://` (never showing generic placeholders):

   - Expand `interactive_demo/demo_config.json` to follow this complete Landing Page + Presentation schema:

     ```json

     {

       "appName": "<Discovered App Name>",

       "tagline": "<Project Subtitle / Domain Badge>",

       "description": "<Full Executive Product Description>",

       "initialRoute": "/",

       "techStack": ["Flutter", "Dart", "GoRouter", "BLoC"],

       "metrics": [

         { "value": "7", "label": "Discovered Screens" },

         { "value": "0", "label": "RenderFlex Overflows" },

         { "value": "4", "label": "Device Viewports" },

         { "value": "< 2s", "label": "Interactive Boot" }

       ],

       "overview": {

         "problem": "<Real-world problem solved by the app>",

         "solution": "<How the app solves it architecturally & functionally>",

         "vision": "<Product vision & cross-platform value>",

         "audience": "<Primary target users and stakeholders>"

       },

       "features": [

         { "category": "Core", "status": "Core", "title": "<Feature Title>", "description": "<Concise capability summary>" }

       ],

       "userFlows": [

         {

           "id": "FLOW-01",

           "title": "<Primary User Journey>",

           "summary": "<What the user accomplishes>",

           "steps": ["Step 1", "Step 2", "Step 3"],

           "mermaid": "flowchart LR\n  A[Start] --> B[Action] --> C[Result]"

         }

       ],

       "caseStudyHighlights": [

         { "tag": "Architecture", "title": "<Decision Title>", "description": "<Trade-off & engineering rationale>" }

       ],

       "screens": [

         { "id": "home", "title": "Home Dashboard", "route": "/home", "description": "Primary multi-column workspace" }

       ],

       "comparisons": [

         {

           "title": "Home Responsive Adaptation",

           "description": "Mobile stacked cards expanding cleanly to desktop rail.",

           "image": "../../responsive/comparisons/comparison_home.png"

         }

       ],

       "themes": [

         { "title": "Light Mode", "subtitle": "Default Theme", "image": "../../screenshots/organized/01_light.png" }

       ]

     }

     ```

   - **Smart Path-Aware Multi-Device Screenshot Viewer (`#responsive-viewer`):** Displays crisp high-DPI captures across Desktop (`1440×900`), iPad Pro (`1366×1024`), iPad Portrait (`1024×1366`), and iPhone 14 (`390×844`) for every screen in `screens[]`, automatically resolving `../../responsive/...` locally inside `portfolio/presentations/` and `./responsive/...` when hosted from `dist_gh_pages/showcase.html` (which bundles `dist_gh_pages/responsive/`).
   - Dynamically populates brand initials/title, hero landing copy, tech stack pills, metrics grid, **Overview / Problem & Solution**, **Core Features & Architecture cards**, **Interactive User Flows with Mermaid v11 diagrams & step pills**, **Multi-Device Screen Viewer (`#responsive-viewer`)**, `#comparisons` matrices, **Case Study highlights & PDF Dossier links**, `#themes-rtl` gallery, and live simulator/app links.

7. **`reports/execution_report.md` & `reports/limitations.md`**: Comprehensive test audit, responsive report summary, and environment notes.

8. **Executive Styled PDF Synthesis (`scripts/generate_pdfs.py` — Mandatory Dual-Format Deliverables):**

   - Execute `python scripts/generate_pdfs.py --root portfolio_assets` after all `.md` and `.mmd` files are finalized.

   - Automatically generates a cleanly styled, print-ready A4 `.pdf` alongside **every** `.md` report, analysis, feature inventory, case study, gallery, and standalone `.mmd` flow file, plus a unified `Portfolio_Complete_Dossier.pdf` binder at `portfolio_assets/`.

   - **Visual Formatting Standards Enforced:** Compact gradient cover header without orphan page breaks, accent-colored `H1/H2/H3` headings, styled GFM tables (dark slate headers, alternating zebra rows, zero CSS shadow/overflow rasterization so screenshots remain lossless and sharp at 400%+ zoom), vector SVG rendering of Mermaid diagrams (`mermaid@11` rounded modern palette + auto-scaled card framing that never splits across pages), and full Arabic RTL + English LTR typography.



> [!IMPORTANT]

> **MANDATORY TRANSITION TO STAGE 9:**

> Immediately after executing `scripts/generate_pdfs.py` and verifying the PDF deliverables, the agent **MUST PROCEED DIRECTLY TO STAGE 9**.

> **DO NOT** output the final user summary report or end the execution at Stage 8. You must either execute Stage 9 (if `PORTFOLIO_PATH` was supplied) OR halt and call `ask_question` via the Stage 9 Interactive Gate below.



---



### Stage 9: Personal Portfolio Auto-Integration & Theme-Adaptive Live Test Injection



#### Step 9.0: Smart Portfolio Candidate Auto-Discovery & Interactive Gate (`ask_question`)



1. **Autonomous Portfolio Discovery:**

   - Prior to asking, the agent MUST proactively inspect adjacent and parent directories of `<PROJECT_PATH>` for potential portfolio codebases:

     - Check parent directory: `dirname("<PROJECT_PATH>")` (e.g. `E:\New folder\`).

     - Scan for sibling directories containing `portfolio` in their folder name (e.g. `E:\New folder\portfolio\`, `..\my-portfolio\`, `..\portfolio_website\`).

     - Verify candidate health: Confirm candidate contains `pubspec.yaml` (Flutter Web), `package.json` (React/Next/Vue), or `index.html` (Static Web) with existing project listings (`projects_section.dart`, `projects.ts`, `index.html`).

   - If a candidate is identified (e.g. `E:\New folder\portfolio`), store it as `DISCOVERED_PORTFOLIO_PATH`.



2. **Mandatory Interactive Question Gate (`ask_question`):**

   - The agent is **STRICTLY FORBIDDEN** from concluding the workflow without calling `ask_question` when `PORTFOLIO_PATH` was not passed upfront.

   - **Case A: When `DISCOVERED_PORTFOLIO_PATH` is found:**

     - **Question:** "FlutterFolio auto-discovered your personal portfolio codebase at `[DISCOVERED_PORTFOLIO_PATH]`. Would you like to automatically integrate this project, its responsive comparison matrices, and the theme-matched live multi-device simulator directly into it?"

     - **Options:**

       1. `(Recommended) Yes, auto-integrate directly into discovered portfolio ([DISCOVERED_PORTFOLIO_PATH])`

       2. `Yes, but I want to use a different PORTFOLIO_PATH (I will provide it)`

       3. `No, keep all generated deliverables standalone inside portfolio_assets only`

   - **Case B: When no candidate is found:**

     - **Question:** "Would you like to auto-integrate this project, its responsive comparison matrices, and an interactive theme-matched multi-device live preview directly into your personal portfolio website/codebase?"

     - **Options:**

       1. `(Recommended) Yes, integrate this project into my personal portfolio (I will provide PORTFOLIO_PATH)`

       2. `No, keep all generated deliverables standalone inside portfolio_assets only`



3. **Execution Branching:**

   - If User selects Option 1 in Case A: Set `PORTFOLIO_PATH = DISCOVERED_PORTFOLIO_PATH` and immediately execute Steps 9.1 through 9.5 below.

   - If User selects Option 2 (or Option 1 in Case B): Prompt user for `<PORTFOLIO_PATH>`, verify it, and proceed to Step 9.1.

   - If User selects Option 3 (or Option 2 in Case B): Proceed directly to output the final deliverables summary report.



When the user provides their personal portfolio path (`PORTFOLIO_PATH`) or approves the Stage 9 prompt, `FlutterFolio` integrates the discovered application, its visual assets, and a live interactive testing lab directly into their existing personal portfolio.



#### Step 9.1: Safe Portfolio Branching & Backup Guard

1. **Repository & Workspace Check:**

   - Check if `<PORTFOLIO_PATH>` is a Git repository (`git -C "<PORTFOLIO_PATH>" rev-parse --is-inside-work-tree`).

   - If Git is present:

     - Record `PORTFOLIO_ORIGINAL_BRANCH=$(git -C "<PORTFOLIO_PATH>" rev-parse --abbrev-ref HEAD)`.

     - Stash uncommitted changes safely if non-empty (`git -C "<PORTFOLIO_PATH>" stash push -u -m "pre-flutterfolio-integration"`).

     - Create a conflict-free local branch: `portfolio-update-<project_slug>-<short_hex>` (e.g., `portfolio-update-foodapp-b7e12c`).

     - Checkout the branch: `git -C "<PORTFOLIO_PATH>" checkout -b "$UPDATE_BRANCH"`.

   - If Git is not present:

     - Create an atomic timestamped backup directory: `<PORTFOLIO_PATH>/.flutterfolio_backup_<timestamp>/`.

2. **Strict Code Preservation:**

   - Under no circumstances shall original portfolio code be discarded. If integration encounters unforeseen conflicts, the user can instantly restore their original branch or backup.



#### Step 9.2: Portfolio Tech Stack & Design System Extraction

1. **Framework & Architecture Scan:**

   - Scan `<PORTFOLIO_PATH>` to identify the framework:

     - **HTML / CSS / JS (Vanilla, Tailwind, Bootstrap)**: Scans `index.html`, `style.css`, `tailwind.config.js`.

     - **React / Next.js / Vite**: Scans `package.json`, `src/data/projects.ts` (or `.json`), `components/ProjectCard.tsx`.

     - **Vue / Nuxt / Astro**: Scans `src/pages/`, `src/content/projects/`, `astro.config.mjs`.

     - **Flutter Web Portfolio**: Scans `lib/data/projects.dart`, `ThemeData`.

2. **Visual Identity & Design Tokens Extraction:**

   - Inspect CSS variables and computed styles in the portfolio:

     - Backgrounds: `--bg-primary`, `--background`, `--bg`, `--card-bg`, surface fills.

     - Brand / Accents: `--primary`, `--accent`, gradient highlights.

     - Typography: `font-family`, font weights, line heights, RTL/LTR body direction.

     - Geometry: Card border-radius (`--radius`), card shadows, glassmorphism borders.



#### Step 9.3: Smart Project Matching & Non-Destructive Content Enrichment (Upsert)

1. **Locate Existing Project Entry:**

   - Search the portfolio's project data store (`projects.ts`, `projects.json`, `index.html`, etc.) for matches by project slug, title, or repository URL.

2. **If Target Project Already Exists:**

   - **PRESERVE 100% of the User's Hand-Authored Text:**

     - Retain Project Title, Problem Solved, How It Works, Architectural Challenges, Tools/Tech Stack tags, and existing GitHub/App Store links.

   - **ENRICH with Multi-Device Visual Assets:**

     - Create directory: `<PORTFOLIO_PATH>/public/projects/<project_slug>/` (or `assets/projects/<project_slug>/`).

     - Copy verified high-DPI comparison matrix: `<PROJECT_PATH>/portfolio_assets/responsive/comparisons/comparison_*.png` -> `comparison_matrix.png`.

     - Copy organized screenshots (Mobile, Tablet, Desktop) and Mermaid user flows.

   - **ENRICH with Interactive Live Preview Component (Direct App URL Only):**

     - Link the direct compiled Web Release bundle (`<PORTFOLIO_PATH>/public/demos/<project_slug>/index.html`) OR the direct live GitHub Pages root URL (`https://<owner>.github.io/<project_slug>-demo/`).

     - **STRICTLY FORBIDDEN:** NEVER inject `.../live_demo.html` or `.../portfolio_embed_simulator.html` into the portfolio! The host portfolio's own `InteractiveAppSimulator` already provides device frames (Mobile phone, iPad, Desktop macOS window) and switcher tabs. Passing `live_demo.html` causes recursive "preview inside preview" nesting (showing a phone inside a desktop window with duplicate toolbars). Always inject the raw live Flutter application URL directly!

3. **If Project Does Not Exist in Portfolio:**

   - Synthesize a new project entry matching the host portfolio's exact data schema and layout, populated with:

     - Discovered Title & Domain Tagline.

     - Problem Solved & Executive Solution (from `portfolio_assets/portfolio/project_overview.md`).

     - Tech Stack pills (Flutter, Dart, BLoC/Provider, GoRouter, Wasm).

     - Verified multi-device screenshots & comparison matrix.

     - Discovered User Flows (`flow_01.mmd`).

     - 1-Click Interactive Live Test button and inline preview component.



#### Step 9.4: Injecting the Theme-Matched In-Place Multi-Device Live Preview Component

1. **Mandatory In-Place Embed Policy (Never Rely on New-Tab External Redirects):**

   - Strictly ban adding a solitary external link button that merely launches the simulator in another browser tab.

   - The interactive experience MUST be embedded directly **IN-PLACE** inside the portfolio's project card or details view, allowing visitors to test the real application without navigating away.

2. **Framework-Specific In-Place Integration:**

   - **For Flutter Web Portfolios:**

     - Inject `InteractiveAppSimulator` (`lib/widgets/interactive_app_simulator.dart`) and the conditional Web iframe bridge (`lib/widgets/web_iframe/web_iframe.dart` using `dart:ui_web`).

     - Mount the widget directly inside `ProjectDetailsPage` or the project card.

     - Inherits `AppTheme.gold`, `GoogleFonts.cinzel`, `GoogleFonts.inter`, and the exact host dark/light theme tokens.

   - **For HTML / React / Vue / Astro Portfolios:**

     - Copy `templates/portfolio_integration_snippet.js` to `<PORTFOLIO_PATH>/public/assets/flutterfolio/portfolio_integration_snippet.js`.

     - Mount `FlutterFolioEmbed.renderInPlaceShowcase(containerEl, config)` directly inside the project card.

3. **Core In-Place Showcase Capabilities & Visual Ergonomics:**

   - **Tightly Coupled Side-by-Side Architecture:** On wide laptop and desktop displays (`width >= 920px`), render a side-by-side showcase card with a constrained maximum width (`maxWidth: 1040px`). Position project intelligence, domain tags, device pills, and action controls on the left, directly hugging the device mockup on the right. Strictly avoid full-width unconstrained containers (`width: double.infinity`) that cause empty voids or push phone frames away from the content.

   - **Proportional Dual-Axis Scaling (`scale = min(scaleH, scaleW)`):** Calculate device scale constrained by BOTH available width and screen viewport height (`maxHeight: 620–640px` for mobile/tablet). This guarantees the phone mockup appears comfortably large and commanding while remaining 100% visible from top to bottom (clean bezel to bottom chin without artificial notch overlays obstructing the app's native AppBar/headers) without vertical cutoffs on laptop screens.

    - **Unobstructed Viewport (No Notch Overlay):** Never place artificial notch or Dynamic Island overlays on top of the live web iframe. Flutter Web apps already render their own AppBars and header titles; an artificial overlay obscures text, action icons, and navigation buttons. Keep the screen viewport 100% unobstructed.

   - **Device Viewport Switcher:** Instant switching between `📱 Mobile (390×844)` (Default), `📟 iPad / Tablet (768×1024)`, and `💻 Desktop (1080×680)` with native macOS window header.

   - **Scrollable Real UI Preview:** Displays genuine high-DPI screenshots inside the device frame with vertical scrolling enabled (`overflow-y: auto`), allowing visitors to scroll and inspect the screen content naturally.

   - **1-Click In-Place Live Launch:** Includes a prominent floating CTA button `[ ▶ Start Live Demo ]` (styled with host accent/gold) that mounts the real Flutter Web application directly **inside the phone frame on the portfolio page**.

   - **External Session Controls:** Position session indicators and controls (`[ 🟢 Live Session Active | ↺ Reset | ✕ Exit Demo ]`) in an external pill bar above or beside the device frame to prevent obstructing the running Flutter application.

4. **Mobile-First Responsiveness & Touch Optimization:**

   - On smartphone screens (`viewport <= 768px`), both the in-place simulator and standalone `live_demo.html` / `portfolio_embed_simulator.html` must:

     - Automatically detect mobile screen size and default to **Mobile Portrait (iPhone 14)** preset.

     - Provide touch-friendly, horizontally scrollable device tabs (`overflow-x: auto; -webkit-overflow-scrolling: touch;`) with zero horizontal clipping.

     - Auto-scale device bezels proportionally (`scale = Math.min((availWidth - 24) / targetWidth, 1.0)`) so the frame fits 100% within the mobile screen without overflowing.

     - Preserve native vertical page scrolling so mobile visitors can easily scroll past the project without getting trapped.



#### Step 9.5: Live Portfolio Verification Gate

1. **Local Portfolio Startup & Audit:**

   - Launch the updated portfolio locally (or serve via local HTTP server).

   - Use Playwright to navigate to the portfolio home page and project details.

2. **Quality Assertions:**

   - **Content Preservation:** Verify that pre-existing project copy (Problem Solved, Tools Used) is 100% intact.

   - **Asset Health:** Confirm all injected screenshots and comparison images load with `naturalWidth > 0` (zero broken images).

   - **Live Simulation Test:** Click the "🚀 Test Live App" button or inline tab, verify that the interactive simulator mounts, and test switching between Mobile, Tablet, and Desktop viewports.

   - **Theme Consistency:** Confirm simulator controls adopt host portfolio accent and background colors.



---



## Critical Operating Rules

- **Mandatory Stage 9 Pipeline Gate:** It is strictly prohibited to stop after Stage 8. Every run must trigger the Stage 9 `ask_question` prompt if `PORTFOLIO_PATH` was omitted from the initial user prompt. Never conclude the workflow without either receiving `PORTFOLIO_PATH` or having the user explicitly select to skip portfolio integration via `ask_question`.

- **English-Only Questions & Deliverable Output:** Write **all** `ask_question` prompts, options, security/OAuth notices, generated Markdown reports, Mermaid diagram labels, HTML presentations (`live_demo.html`, `showcase_presentation.html`), `DEPLOYMENT_GUIDE.md`, and executive PDFs strictly in clear, professional English (except when capturing an app's native RTL UI screens in screenshots).

- **Personal Portfolio Safety & Non-Destructive Upsert (Stage 9):** Before altering any portfolio codebase, check git repo status and create an isolated branch `portfolio-update-<slug>-<hex>` (or `.bak` fallback). Always preserve the user's custom copy (Project Title, Problem Solved, How It Works, Tools/Tech Stack badges, GitHub/Store links), enriching existing projects with responsive galleries and theme-matched interactive multi-device preview components rather than overwriting.

- **Dynamic Theme Token Extraction & Universal Embed:** `portfolio_integration_snippet.js` and `portfolio_embed_simulator.html` inherit host portfolio CSS custom properties (`--bg-primary`, `--accent`, `--surface`, `--radius`, `--font`) ensuring 100% visual parity across any web framework (Vanilla, React/Next.js, Vue, Astro).

- **Genuine Renders Only:** Never synthesize, draw, or mock screenshots. Every image must be an authentic capture of the running Flutter application at its specific viewport.

- **No Resized Mobile Trickery:** Tablet and Web screenshots must be captured from the application rendered at tablet and web viewports, never scaled up from mobile captures.

- **100% Route Coverage Gate (Zero Skipped Pages):** Iterate systematically across every screen and sub-route in `analysis/screens_inventory.md` across Mobile, Tablet, and Desktop; never stop at an arbitrary 7–8 screen cap. Document coverage % in `reports/screenshot_validation.md`.

- **Dual-Format Executive Deliverables (`.md/.mmd` + Styled `.pdf`):** Never leave only raw code/Markdown files for human review. Run `scripts/generate_pdfs.py` to generate richly styled PDFs (colored titles, formatted tables, visual Mermaid diagrams, embedded screenshots) matching every deliverable plus `Portfolio_Complete_Dossier.pdf`.

- **Isolated Local Demo Branch Primary Guard:** With user consent (`ask_question`), isolate all temporary demo edits (`Demo Data`, `Safe-Boot`, `Auth Bypass`, `DevicePreview: false`, `ScreenUtil`) onto a conflict-free `local-demo-<unique_id>` branch, **never** push that branch to `origin`, commit demo changes locally there, and switch back to the original branch immediately after capture/build. Use atomic `.bak` backup/restore only when chosen or when `.git` is absent.

- **Pre-Edit Demo Data Check, Safe-Boot & Stateful CRUD Seeding:** Always inspect the codebase first before editing repositories or UI state. If realistic demo data and 1-click test presets already exist, preserve and reuse them untouched; otherwise inject blocking-safe `try/catch` startup guards, in-memory stateful CRUD lists (5–8 items per primary model), strictly CORS-safe local/SVG media assets, and 1-click **"Quick Demo Preset"** buttons so every flow runs end-to-end.

- **Flutter Web Semantics & Animation Settle:** Activate semantics accessibility (`flt-semantics-placeholder`) immediately after canvas load and never hang on `networkidle` or infinite Lottie/Shimmer loops; wait for semantics stabilization + `800–1200ms` settle delay before capturing.

- **Zero DevicePreview Artifacts:** Proactively inspect and disable `DevicePreview` on `local-demo` prior to capture so fake phone bezels never appear in tablet or desktop assets.

- **Zero Automated GitHub Actions + User Live URL Handoff (100% Account-Safe):** Strictly prohibits creating GitHub repositories (`POST /user/repos`, `gh repo create`), activating GitHub Pages via API, or executing `git commit` / `git push` for deployment. Stage the compiled web bundle locally in `portfolio_assets/dist_gh_pages/` (with 0 `.dart` files and 0 `.git` directories), pause to give the user the build path + manual publish steps and ask for their deployed Live Demo URL (or `skip`), then inject that URL into `demo_config.json`, `live_demo.html`, `showcase_presentation.html`, reports/PDFs, and Stage 9 personal portfolio integration.

- **Subpath-Safe Flutter Web & Anti-404 Complete Bundle Guarantee:** Build with `--no-tree-shake-icons --base-href "./"`, stage the complete compiled web bundle (`index.html`, `main.dart.js`, `flutter_bootstrap.js`, `assets/`, `canvaskit/`, `.nojekyll`) alongside `live_demo.html` and `showcase.html` into `dist_gh_pages/`, enforce hard file existence assertions (never stage empty simulators without `index.html`), synchronize root and `scripts/` launch scripts, and pass the automated live browser health check (>100 distinct colors, 0 console errors).

- **Credential Safety:** Never expose production API keys, database passwords, or private backend data. Use seeded test data and sandboxed demo repositories.

- **Dynamic Adaptability:** Zero hardcoding of project names or paths across templates or generators (`showcase_presentation.html` must render 100% from `demo_config.json`).

- **Full Workspace Hygiene:** Clean up all temporary scripts, test runners, or background processes immediately upon task completion.

