# Frontend

Asset tooling, the rendering approach (Hotwire, Inertia, API mode), PWAs and offline work, native shells, i18n, Hotwire mechanics, design tokens, load performance and accessibility. Evidence labels and repo tags are defined in `SKILL.md`.

**This theme is thin on numbers.** No talk compares two frontend approaches with measurements; the only frontend outcome with production numbers is one company's native apps (F6). Treat every "use X" here as practitioner judgement. All four skill repos assume a Hotwire/ERB app; none covers Inertia, Vite, PWAs or client-side i18n.

---

## F1. No build for modest JavaScript; a real bundler (usually Vite) once you need compilation

**Do:** start with import maps and Propshaft for a server-rendered app with a little Stimulus. Move to a bundler as soon as you need TypeScript, JSX, single-file components or npm packages that aren't plain ES modules, and then use Vite through `vite_rails` rather than hand-configuring a bundler.

**Evidence: Strong by count, no numbers.** Nine talks agree on the split. 37signals ships Hey with no JavaScript build. Persona moved through several bundlers to Vite as its React and TypeScript front end grew. Import maps re-download only the changed module (with HTTP/2). Rails dropped Webpacker because wrapping a fast-moving JS toolchain in Ruby made configuration hard.

**Not when:** the stack already decides it (an Inertia + Vue or React app needs compilation; a Hotwire app with a few controllers doesn't).

**Talks:**
- [Opening Keynote](https://www.rubyevents.org/talks/david-heinemeier-hansson-keynote-rails-world-2023), DHH, Rails World 2023
- [Omakase frontend: constraints and a Rails frontend default](https://www.rubyevents.org/talks/cameron-dutro-railsconf-2025), Cameron Dutro, RailsConf 2025
- [Rails Frontend Evolution: It Was a Setup All Along](https://www.rubyevents.org/talks/svyatoslav-kryukov-railsconf-2025), Svyatoslav Kryukov, RailsConf 2025
- [Simplifying at Scale](https://www.rubyevents.org/talks/alex-coomans-railsconf-2025), Alex Coomans, RailsConf 2025
- [Keynote: It's been a minute!](https://www.rubyevents.org/talks/aaron-patterson-keynote-railsconf-2022), Aaron Patterson, RailsConf 2022

**Open skills:** [37signals]/[dhh] assume import maps; silent on Vite. **Version note:** Propshaft is the default since Rails 8.0; Webpacker is retired.

---

## F2. Pick the rendering approach by team skills and client-state needs

**Do:** three shapes. Hotwire for a small team that wants no JS build and mostly server state. Inertia when the team wants a React, Vue or Svelte component ecosystem but keeps Rails routes, controllers, sessions and auth (each action renders a component with props; no JSON API, no client router). API mode only when a separate client renders every page. Don't rewrite an approach that works.

**Evidence: Moderate.** Nine talks, two production stories, no comparative numbers. Flexcar moved internal tools from Turbo to Inertia + React because its engineers were strong in React and an earlier separate React repo made auth awkward; the speaker frames it as a skills choice, not a verdict on Turbo. 37signals runs its apps on Hotwire. Inertia plugs into Rails as an ordinary renderer.

**Contested:** [37signals]/[dhh] forbid SPA frameworks and inline JSON page context; that's a house style from one company's code, not a finding, and would forbid Inertia itself. [igmarin] wants progressive enhancement. Both sides have production stories; the deciding factors are team skills and client state.

**Talks:**
- [Rails Frontend Evolution](https://www.rubyevents.org/talks/svyatoslav-kryukov-railsconf-2025), Svyatoslav Kryukov, RailsConf 2025
- [Keynote: 365 Days Later: Moving From Java To RoR](https://www.rubyevents.org/talks/john-dewsnap-keynote-railsconf-2025), John Dewsnap, RailsConf 2025
- [Lightning Talk: Inertia.js for Rails](https://www.rubyevents.org/talks/brandon-shar-lightning-talk-railsconf-2021), Brandon Shar, RailsConf 2021
- [Lightning Talk: Should you create a new Rails app as API-only?](https://www.rubyevents.org/talks/stefanni-brasil-lightning-talk-railsconf-2021), Stefanni Brasil, RailsConf 2021
- [Hotwiring My React Brain](https://www.rubyevents.org/talks/aji-slater-railsconf-2023), Aji Slater, RailsConf 2023

---

## F3. PWA: serve manifest and service worker from Rails at the root; cache only what's safe

**Do:** render the manifest and the service worker through Rails at the root path, so the worker's scope covers the app and helpers work inside them (generated since Rails 7.2, with routes left commented out). In the worker, intercept only GET requests you chose to cache; precache static assets and an offline page; cache-first for fingerprinted assets, network-first falling back to cache and then to the offline page for HTML; never cache per-user pages. With an SPA-like client such as Inertia, also never cache the JSON responses it fetches for navigation (our extension of the per-user rule). Workbox once the worker grows past a few routes.

**Evidence: Moderate.** Four sources, two production apps, no numbers beyond Lighthouse scores. Every talk names per-user pages as the case where caching is wrong. Caching HTML that contains a form also leaves a stale CSRF token ([37signals], under performance).

**Not when:** the app stays online-only.

**Talks:**
- [Yes, Rails does support Progressive Web Apps](https://www.rubyevents.org/talks/john-beatty-railsconf-2019), John Beatty, RailsConf 2019
- [Building an Offline Experience with a Rails-powered PWA](https://www.rubyevents.org/talks/alicia-rojas-rails-world-2023), Alicia Rojas, Rails World 2023 (same talk at [RailsConf 2023](https://www.rubyevents.org/talks/alicia-rojas-railsconf-2023))
- [Progressive Web Apps for Rails Developers](https://www.rubyevents.org/talks/emmanuel-hayford-rails-world-2024), Emmanuel Hayford, Rails World 2024
- [The Future of: PWAs on Rails](https://www.rubyevents.org/talks/edigleysson-silva-railsconf-2025), Edigleysson Silva, RailsConf 2025

---

## F4. Offline writes: a local queue, a manual sync path, a server that tolerates replays

**Do:** when users must create records without signal, validate in the client (a later background sync can't show form errors); store payloads in IndexedDB through a small wrapper; tell the user it's queued, not saved; replay through Background Sync where supported and an explicit sync button everywhere; delete each item after a confirmed send; make the endpoint idempotent. Decide connectivity by fetching a tiny uncached resource, not the browser's online flag.

**Evidence: Moderate.** One production field app (connected to a network didn't mean having internet there) plus two demos. Background Sync works natively only in some browsers, so the production app chose manual sync first.

**Not when:** data must be live and shared (offline copies would conflict), or the flow needs server-side validation or ordering the client can't replicate.

**Talks:** the Rojas, Hayford and Silva talks in F3.

---

## F5. When store presence matters, wrap the web app natively

**Do:** if users need to find the app in the app stores, build thin native shells around the server-rendered app with Hotwire Native; a PWA alone was perceived as a bookmark and wasn't discoverable.

**Evidence: Moderate, one company.** The StoryGraph: one web developer with little native experience shipped approved iOS and Android apps with in-app payments in about six weeks, and signups rose after launch, on a three-person team serving millions of users. The only production numbers in this theme.

**Not when:** the app needs heavy native features or offline work; an Inertia app doesn't get Hotwire Native's navigation for free and no talk covers alternatives. For known users reached by link (field staff), a PWA holds.

**Talks:**
- [Keynote: Getting to Two Million Users as a One Woman Dev Team](https://www.rubyevents.org/talks/nadia-odunayo-keynote-railsconf-2024), Nadia Odunayo, RailsConf 2024
- [Panel: Rails Then, Now, And Next](https://www.rubyevents.org/talks/panel-rails-then-now-and-next-a-conversation-with-our-community-railsconf-2025), RailsConf 2025

---

## F6. Every user-visible string in locale files, with interpolation and Rails' lookup conventions

**Do:** put every string a person reads (flash messages included) in locale files; pass dynamic values as interpolation variables so translators can reorder words; use lazy lookup and the default Active Record attribute tree; keep code identifiers in English even when the product speaks another language. Client-rendered pages translate in the browser and need their own key convention and missing-key check.

**Evidence: Moderate.** Two talks (one from a company serving hundreds of agencies across many states), plus a skill; no outcome numbers.

**Not when:** a one-language internal tool with no plan to translate.

**Talks:**
- [Internationalization on Rails: Unpacking the Rails I18n Toolkit](https://www.rubyevents.org/talks/chris-fung-railsconf-2025), Chris Fung, RailsConf 2025
- [Localize your Rails application like a pro](https://www.rubyevents.org/talks/david-padilla-railsconf-2019), David Padilla, RailsConf 2019

**Open skills:** [igmarin] routes all visible text through I18n with lazy lookup.

---

## F7. Locale-aware dates, numbers, money, plurals and lists

**Do:** format with `I18n.l`, the number helpers and `to_sentence` against per-locale data (rails-i18n, CLDR), never `strftime` or manual rounding; pluralize with `count` and the language's categories, never a conditional on count in the view. Pick one place per value (server or client `Intl`) so the same amount isn't formatted two ways. Use regional fallbacks (`pt-BR` falling back to `pt`) and keep a missing-key check in CI, because fallbacks hide gaps; machine-translated drafts need human review for legal and brand copy.

**Evidence: Weak to Moderate.** Two talks, no outcome numbers; several languages need more plural categories than one/other.

**Talks:** the Fung and Padilla talks in F6.

---

## F8. Hotwire mechanics (Hotwire apps only)

**Do:** build each page as a normal RESTful server-rendered route first; wrap regions that update independently in Turbo Frames with `dom_id`, keeping a full-page fallback; lazy-load slow regions; Stimulus only for behaviour that must live in the browser, with state in data attributes; prefer page morphing for whole-page refreshes and Turbo Streams over custom Action Cable channels for pushing HTML.

**Evidence: Weak to Moderate.** Four talks, one production story without numbers; the hardest part for a React developer was thinking in pages instead of components.

**Not when:** Inertia or SPA front ends, or rich client state such as collaborative editing.

**Talks:**
- [Hotwiring My React Brain](https://www.rubyevents.org/talks/aji-slater-railsconf-2023), Aji Slater, RailsConf 2023
- [The Empowered Programmer](https://www.rubyevents.org/talks/justin-searls-rails-world-2024), Justin Searls, Rails World 2024

**Open skills:** [37signals], [dhh] and [igmarin] go further: frames never for full-page navigation, unique ids because duplicates break morphing, one Stimulus controller per purpose cleaned up on disconnect, custom cable channels only for small JSON signals, broadcasts from the model scoped by tenant; [igmarin] also checks Hotwire pages with JavaScript off.

---

## F9. Rails leaves typed props and optimistic UI to you

**Do:** with a React or Vue front end, plan to assemble what Rails doesn't ship: types shared between server props and client code, and optimistic updates. Community tools now cover much of it (TypeScript generation from serializers; recent Inertia versions add deferred props, prefetching and optimistic updates); check them before building your own.

**Evidence: Weak to Moderate.** Interviews with startup CTOs ranked these the top unmet needs (counts not given).

**Talks:**
- [Keynote: Startups on Rails in 2024](https://www.rubyevents.org/talks/irina-nazarova-keynote-railsconf-2024), Irina Nazarova, RailsConf 2024
- [Startups on Rails in Past, Present and Future](https://www.rubyevents.org/talks/irina-nazarova-railsconf-2025), Irina Nazarova, RailsConf 2025

**Open skills:** [37signals] has a Hotwire optimistic-UI pattern (a server-rendered template cloned on submit and replaced by the stream).

---

## F10. Encode design decisions as tokens, a small scale and written rules

**Do:** sizes, spacing and colours as tokens; a small type scale; one way to scope CSS. When agents build screens, layer the design system: tokens, primitives, composed patterns, written rules on when to use which, and saved screens showing what the agent got wrong.

**Evidence: Weak to Moderate.** One production story (a new experience built in days on a weak design system); hand-built apps drift to dozens of type declarations.

**Contested:** native CSS with layers and variables ([37signals]/[dhh]) versus Tailwind ([igmarin], used in production by some speakers). Neither is measured; tokens and a constrained scale are the shared ground.

**Talks:**
- [Layered Design, Layered Trust](https://www.rubyevents.org/talks/alicia-rojas-arely-rivera-rails-world-2026), Alicia Rojas and Arely Rivera, Rails World 2026
- [UX & Design for Rails Devs](https://www.rubyevents.org/talks/john-athayde-railsconf-2025), John Athayde, RailsConf 2025

---

## F11. Load performance and accessibility

- **Measure Largest Contentful Paint** (make the LCP element discoverable early, not injected by JS or lazy-loaded); keep JavaScript within a budget for mid-range phones; serve modern image formats with `<picture>` fallbacks. Weak. [Rails Performance Monitoring 101](https://www.rubyevents.org/talks/rishi-jain-railsconf-2023), Rishi Jain, RailsConf 2023; [Faster and cheaper websites: integrating next-gen images](https://www.rubyevents.org/talks/juan-pablo-balarini-railsconf-2023), Juan Pablo Balarini, RailsConf 2023. [37signals] warns that deeply nested `:has()` selectors can freeze Safari and debounces filter inputs.
- **Accessibility decides ties; colour never carries meaning alone** (pair it with an icon, shape or text; check with a colour-blindness simulator). Weak. [I Know I Can, But Should I?](https://www.rubyevents.org/talks/kevin-murphy-railsconf-2019), Kevin Murphy, RailsConf 2019; [UX & Design for Rails Devs](https://www.rubyevents.org/talks/john-athayde-railsconf-2025), John Athayde, RailsConf 2025. [37signals] adds concrete rules: labels on every input, accessible names on icon-only buttons, visible focus, touch targets of at least 44 px, hover styles only for devices that hover.
- **Single-talk notes:** Action Cable doesn't guarantee message order, which breaks streamed LLM output ([A deep dive into Solid Cable](https://www.rubyevents.org/talks/nick-pezza-rails-world-2026)); passkeys need no JS dependency on current browsers ([Passkeys Have Problems](https://www.rubyevents.org/talks/jason-meller-rails-world-2025)); a print stylesheet can replace a PDF engine for printable summaries ([The Empowered Programmer](https://www.rubyevents.org/talks/justin-searls-rails-world-2024)).

## Outdated by later versions

| Older advice | Now |
|---|---|
| Webpacker for JS | Import maps, js/cssbundling, or Vite; Webpacker retired |
| Turbolinks | Turbo (Rails 7) |
| Action Cable pushing partials to Stimulus | Turbo Streams broadcasts |
| Sprockets as default pipeline | Propshaft (Rails 8.0) |
| Hand-written PWA controller and routes | Generated since 7.2 |
| Turbo Native | Renamed Hotwire Native (2024) |
| A load-path glob for nested locale folders | Loaded by default in current Rails |
| Browser support for Background Sync, iOS workers, passkeys | Changes with every browser release; recheck |
