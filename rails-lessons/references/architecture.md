# Architecture

How to shape a Rails app: one app or several, where business operations live, callbacks, providers, queries, tenancy, events and abstractions. Evidence labels (Strong, Moderate, Weak) and repo tags are defined in `SKILL.md`. Each lesson ends with the talks it rests on; open the RubyEvents link to judge the source yourself.

---

## A1. Keep one Rails app; don't split into services to cure team friction

**Do:** build new features in the existing monolith. Extract a service only when a workload or an isolation need really differs from the rest (very different scaling, a hard security or compliance line), never because CI is slow, code is tangled or teams want independence.

**Evidence: Strong.** Seventeen talks, several with production figures from different companies. A team that folded about 80 Java services into one Rails app reports roughly doubling projects per quarter with smaller teams (self-reported, confounded by the rewrite). A client that split two apps sharing one database saw repeated rollbacks and a third to almost half of main builds failing. Intercom extracted several parts and later brought some back; teams building on the monolith delivered more. Small teams report running apps with millions of users on Rails with three or four engineers. Splitting costs SQL joins, database transactions (every cross-service action needs a compensating action) and makes network calls look like method calls. Uchitelle argues that a split fixes none of slow CI, coupling, onboarding or ownership.

**Applies when:** small and mid-size teams with limited operations capacity.
**Not when:** the workload is genuinely different (Intercom's example: millions of websockets), a hard isolation boundary exists, or several large teams need independent releases. DHH puts that at about one case in a hundred.

**Talks:**
- [Monolith-ifying Perfectly Good Microservices](https://www.rubyevents.org/talks/brian-scanlan-rails-world-2023), Brian Scanlan, Rails World 2023
- [Keynote: 365 Days Later: Moving From Java To RoR](https://www.rubyevents.org/talks/john-dewsnap-keynote-railsconf-2025), John Dewsnap, RailsConf 2025
- [Silent killers: lessons from the brink](https://www.rubyevents.org/talks/joe-leo-railsconf-2025), Joe Leo, RailsConf 2025
- [The Myth of the Modular Monolith](https://www.rubyevents.org/talks/eileen-m-uchitelle-keynote-rails-world-2024), Eileen M. Uchitelle, Rails World 2024
- [Keynote: Getting to Two Million Users as a One Woman Dev Team](https://www.rubyevents.org/talks/nadia-odunayo-keynote-railsconf-2024), Nadia Odunayo, RailsConf 2024
- [Service Architectures for Mere Mortals](https://www.rubyevents.org/talks/jamie-gaskins-railsconf-2019), Jamie Gaskins, RailsConf 2019
- [Simplifying at Scale: 7 Years of Rails Architecture at Persona](https://www.rubyevents.org/talks/alex-coomans-railsconf-2025), Alex Coomans, RailsConf 2025
- [A conversation with DHH and Evan Phoenix](https://www.rubyevents.org/talks/david-heinemeier-hansson-evan-phoenix-keynote-railsconf-2020), DHH and Evan Phoenix, RailsConf 2020

**Open skills:** [37signals]/[dhh] agree (one app serving HTML and JSON, fewer moving parts). [igmarin] versions APIs in the path, which is about API shape, not about splitting.

---

## A2. Replace systems incrementally, and prove the new path matches the old before cutting over

**Do:** build the new path beside the old one, compare outputs on real inputs (shadow runs, mirrored traffic, a full data comparison), move callers step by step, then delete the old path. Change one thing at a time: if the input data and the algorithm change together, a comparison means nothing.

**Evidence: Strong.** Fourteen talks. A from-scratch rewrite produced nothing in two years; the incremental replacement went controller by controller and shipped. Doximity replaced a vendor by mirroring traffic and comparing data first, saving over $250k a year. Ibotta changed data and algorithm at once and its dry runs were useless. A consultant saw rewrites overrun on every project in nine years.

**Applies when:** the logic involves money or access, or the product earns money while you replace part of it.
**Not when:** greenfield work with nothing to compare against, traffic too low for shadow comparisons, or an app small enough to replace in weeks. One counterexample (a four-engineer consolidation that went all in and was live in four months, with two months of bug fixing) is a single self-reported story.

**Talks:**
- [Taylor's Guide to Big Rewrites](https://www.rubyevents.org/talks/andy-croll-railsconf-2023), Andy Croll, RailsConf 2023
- [Startup Speed, Enterprise Scale: Rails Powers 3k Events/Sec Throughput](https://www.rubyevents.org/talks/austin-story-rails-world-2025), Austin Story, Rails World 2025
- [You have 2 seconds to respond](https://www.rubyevents.org/talks/justin-powers-railsconf-2022), Justin Powers, RailsConf 2022
- [Mistakes Were Made](https://www.rubyevents.org/talks/jesse-spevack-railsconf-2020), Jesse Spevack, RailsConf 2020
- [Bringing Your Rails Monolith Along As The Business Grows](https://www.rubyevents.org/talks/carrick-rogers-railsconf-2022), Carrick Rogers, RailsConf 2022
- [Rescue Mission Accomplished](https://www.rubyevents.org/talks/mercedes-bernard-railsconf-2021), Mercedes Bernard, RailsConf 2021
- [Tidy First?](https://www.rubyevents.org/talks/kent-beck-railsconf-2020), Kent Beck, RailsConf 2020

**Open skills:** [igmarin] agrees (characterization tests before a refactor, never mix behaviour and structure changes in one step). [37signals] and [igmarin] use expand-and-contract for schema changes.

---

## A3. Pick one pattern per kind of recurring work, finish the migration, and encode it

**Do:** for each recurring kind of code (integrations, operations, serializers, queries) declare the current pattern, move old instances by rule (new code and code you touch use it), and encode it in a generator, a canonical example or a custom lint rule. Agents and new hires treat every pattern they find in the repo as equally valid.

**Evidence: Strong,** and growing for agent-written code. A Rails Foundation agent benchmark cited at Rails World 2026 found agents often saw the right Rails API and still wrote something else. Five integrations written five ways were followed, after a generator, by five more in about six weeks. An install generator for a shared engine cut a feature from four changes to one across nine services. A client with four integration patterns needed a decision, not new architecture. A custom lint rule stopped an agent repeating a tenant-scoping bug (anecdotal).

**Applies when:** a growing team or coding agents copy whatever example is nearest.
**Not when:** the older patterns really are different cases, or a labelled experiment with an end date.

**Talks:**
- [10 Years In: The Realities of Running a Rails App Long Term](https://www.rubyevents.org/talks/anthony-eden-railsconf-2021), Anthony Eden, RailsConf 2021
- [Keynote: The Most Valuable Engineer Isn't Shipping Features](https://www.rubyevents.org/talks/robby-russell-keynote-rails-world-2026), Robby Russell, Rails World 2026
- ["Build vs Buy" on Rails](https://www.rubyevents.org/talks/colin-loretz-railsconf-2022), Colin Loretz, RailsConf 2022
- [Agent-Proof Your Rails App: Your Codebase Is the Prompt](https://www.rubyevents.org/talks/kinsey-durham-grace-rails-world-2026), Kinsey Durham Grace, Rails World 2026
- [Using Rails Engines to Supercharge Your Team](https://www.rubyevents.org/talks/austin-story-railsconf-2023), Austin Story, RailsConf 2023
- [Harness Engineering on Rails](https://www.rubyevents.org/talks/joel-quenneville-rails-world-2026), Joël Quenneville, Rails World 2026

**Open skills:** [igmarin] agrees (when two patterns exist, don't pick one silently; read a neighbouring file per layer first). [37signals] asks for one term per concept.

---

## A4. Modularize inside the monolith gradually, and only when several teams collide

**Do:** start with namespaces or feature folders. When several teams share the app, declare packs (Packwerk) with explicit dependencies and a todo file so CI fails only on new violations. Use engines only for code that must be portable or is headed for extraction. Don't expect modules to fix CI or coupling by themselves.

**Evidence: Strong, but only from large organizations.** Meraki (600+ contributors) reports higher coverage, lower complexity and easier ownership in modularized code. Gusto saw violations trend down over a year, though some teams regenerated the todo file just to pass. Shopify accumulated dozens of todo files with no burn-down, and strict boundaries produced ID passing, duplication and packs that mirror the org chart. Packwerk only checks static constant references.

**Applies when:** several teams in one app that no longer fits in one head.
**Not when:** one small team or a few hundred thousand lines (Uchitelle calls it premature), or domains still unknown (early boundaries cost more than none).

**Contested:** group packs by business domain (Gusto) or by function (Shopify, larger scale and reports its failures); everyone rejects grouping by team. Strict "each module owns its tables" rests on an agent benchmark; production reports of friction outweigh it. Packs first, engines later is better supported than engines first.

**Talks:**
- [The Myth of the Modular Monolith](https://www.rubyevents.org/talks/eileen-m-uchitelle-keynote-rails-world-2024), Eileen M. Uchitelle, Rails World 2024
- [Laying the Cultural and Technical Foundation for Big Rails](https://www.rubyevents.org/talks/alex-evanczuk-railsconf-2022), Alex Evanczuk, RailsConf 2022
- [Derailing Our Application](https://www.rubyevents.org/talks/fito-von-zastrow-alan-ridlehoover-railsconf-2025), Fito von Zastrow and Alan Ridlehoover, RailsConf 2025
- [Keeping the Rails Magic Alive After 18 Years](https://www.rubyevents.org/talks/wade-winningham-railsconf-2025), Wade Winningham, RailsConf 2025
- [Between monoliths and microservices: component-based Rails with engines](https://www.rubyevents.org/talks/vladimir-dementyev-railsconf-2020), Vladimir Dementyev, RailsConf 2020
- [Rails at GitHub scale: batch loading and code ownership](https://www.rubyevents.org/talks/john-crepezzi-railsconf-2022), John Crepezzi, RailsConf 2022
- [What's in a Name: From Variables to Domain-Driven Design](https://www.rubyevents.org/talks/karynn-ikeda-railsconf-2024), Karynn Ikeda, RailsConf 2024

**Version note (ours, verify):** later Packwerk versions renamed the deprecation files to package todo files and moved the privacy check into `packwerk-extensions`.

---

## A5. Keep model callbacks local; move them out when they leave the row

**Do:** use callbacks to derive the record's own fields and to enqueue work after commit. Never call outside services synchronously from a callback, never create or change other aggregates from one, and don't override `save`. Flows that touch several records go through an explicit operation (A8).

**Evidence: Moderate to Strong.** Twelve talks with production stories: callbacks that called a payment processor (DNSimple), a transaction callback that touched debt records and credit bureaus (MX), bloated transactions with external calls (GitHub). A `before_create` that built associated records duplicated them when tests or imports brought their own. Overriding `save` caused some of the worst bugs one consultancy saw. No measurements.

**Applies when:** a callback sends mail, calls a service or creates other records, or imports and console work must skip its side effects (the sign the logic belongs elsewhere).
**Not when:** a simple callback sets the model's own fields.

**Contested:** enqueueing a record's own mail or notifications from an after-commit callback. Rails core and [37signals]/[dhh] do it; Copeland, Wittwer and [thoughtbot] make it explicit because imports and seeds don't want it. The reported failures were synchronous or cross-record work inside the transaction, so after-commit enqueues are defensible until a bulk path needs to skip them.

**Talks:**
- [The Circle Of Lifecycle Events](https://www.rubyevents.org/talks/nelson-wittwer-railsconf-2020), Nelson Wittwer, RailsConf 2020
- [The Very Hungry Transaction](https://www.rubyevents.org/talks/daniel-colson-railsconf-2024), Daniel Colson, RailsConf 2024
- [Your Service Layer Needn't be Fancy, It Just Needs to Exist](https://www.rubyevents.org/talks/david-copeland-railsconf-2022), David Copeland, RailsConf 2022
- [Your test suite is making too many database calls!](https://www.rubyevents.org/talks/joel-quenneville-railsconf-2022), Joël Quenneville, RailsConf 2022
- [Let's Standardize Rails, Once and For All!](https://www.rubyevents.org/talks/justin-searls-meagan-waller-railsconf-2023), Justin Searls and Meagan Waller, RailsConf 2023
- [10 Years In](https://www.rubyevents.org/talks/anthony-eden-railsconf-2021), Anthony Eden, RailsConf 2021
- Counterpoint: [Active Search](https://www.rubyevents.org/talks/donal-mcbreen-rails-world-2026), Donal McBreen, Rails World 2026

**Open skills:** [igmarin] allows no external I/O in callbacks; [thoughtbot] replaces any callback that mails or charges with an explicit method and treats flags that skip side effects as the symptom.

**Version notes:** Rails 7.2 added `enqueue_after_transaction_commit` and after-commit hooks on the transaction object; since 7.1 after-commit callbacks run in definition order.

---

## A6. Put each swappable provider behind an interface you own

**Do:** for any provider that may change (storage, job backend, data sources, vendors), define one internal interface (an abstract base with adapters, or an Active Model-shaped wrapper), keep the vendor library behind it, and have clients call a URL you control.

**Evidence: Moderate to Strong.** Doximity could mirror traffic to a replacement vendor because clients already called its own URL. DNSimple rewrote every direct Resque call when it switched queues. Rails itself is built this way (database adapters, storage services).

**Applies when:** more than one provider is realistic, or a vendor's price or reliability is a business risk.
**Not when:** one provider with no plan to switch. Don't make everything an interface. For narrow use of a big API write a small client of your own; for complex auth, signing or payments use the official SDK or gem.

**Talks:**
- [Startup Speed, Enterprise Scale](https://www.rubyevents.org/talks/austin-story-rails-world-2025), Austin Story, Rails World 2025
- [10 Years In](https://www.rubyevents.org/talks/anthony-eden-railsconf-2021), Anthony Eden, RailsConf 2021
- ["Build vs Buy" on Rails](https://www.rubyevents.org/talks/colin-loretz-railsconf-2022), Colin Loretz, RailsConf 2022
- [Closing Keynote: The Magic of Rails](https://www.rubyevents.org/talks/eileen-m-uchitelle-keynote-rails-world-2023), Eileen M. Uchitelle, Rails World 2023
- [Beyond the Basics: Advanced Rails Techniques](https://www.rubyevents.org/talks/chris-oliver-rails-world-2025), Chris Oliver, Rails World 2025
- [Prepare to Tack](https://www.rubyevents.org/talks/robby-russell-rails-world-2024), Robby Russell, Rails World 2024

**Open skills:** [igmarin] puts integrations behind a dedicated collaborator and rates a model calling HTTP directly as high severity. [37signals]/[dhh] ask whether Rails or a small amount of your own code would do before adding a gem; [thoughtbot] checks a gem's tests, activity and maturity.

---

## A7. When you do extract, cut along a narrow boundary that already exists

**Do:** extract a second app only for one workload with a narrow interface (one call in, webhooks back) or a real isolation need; give it its own data and an API, never a shared database. Before building a sync pipeline, ask the domain experts whether the data already exists on your side.

**Evidence: Moderate.** One data-collection app ran for five years behind one API call plus webhooks. Cloudinary isolates risky image libraries in a tier that can't reach the database or the internet. Intercom folded its help center back in. A planned two-week streaming read model became a two-day query after a billing expert asked the right question. Letting a new service read two databases for long caused sync trouble.

**Not when:** no clear boundary, or a team too small to run two deployments.

**Talks:**
- [Taylor's Guide to Big Rewrites](https://www.rubyevents.org/talks/andy-croll-railsconf-2023), Andy Croll, RailsConf 2023
- [Long-running Rails applications (ActBlue)](https://www.rubyevents.org/talks/braulio-carreno-railsconf-2019), Braulio Carreno, RailsConf 2019
- [The Trail to Scale Without Fail, Rails](https://www.rubyevents.org/talks/ariel-caplan-railsconf-2021), Ariel Caplan, RailsConf 2021
- [Why You Should Avoid Identity Sync Like Wildfire?](https://www.rubyevents.org/talks/seyed-nasehi-railsconf-2020), Seyed Nasehi, RailsConf 2020
- [API Optimization Tale: Monitor, Fix and Deploy (on Friday)](https://www.rubyevents.org/talks/maciek-rzasa-railsconf-2021), Maciek Rzasa, RailsConf 2021

---

## A8. Give every multi-step business operation one explicit, named entry point

**Do:** when a flow writes several records, calls outside systems or moves money, give it one named method or object that the controller, job, API and console all call (never a callback). Keep controllers thin. Pick one home for operations (model namespace or a services folder) and apply it everywhere (A3). Grow them without a framework: one class and one method first, a shared base only after the pattern repeats, and descriptive verbs rather than a universal `call`.

**Evidence: Moderate.** Seventeen talks, nearly all opinion; production stories from DNSimple (commands returning results), Meraki, a client that moved half of a 20-responsibility class out, and a team whose writes lived in action objects so a switch from REST to GraphQL only changed the caller. No talk compares the alternatives with numbers.

**Applies when:** an action triggers rules beyond saving a row, or tests for unrelated models keep stubbing callback logic.
**Not when:** plain CRUD. A service per trivial action, or one wrapping a single line, is a smell.

**Contested (the main split in this theme):** most talks move business logic out of Active Record; [37signals]/[dhh] keep rich models with domain verbs and no service classes; [thoughtbot] sits between (extract classes, name them as domain nouns, keep them under models, no `call`); [igmarin] uses service objects with `call` and a success/response result. No side measured anything. Trust what all agree on: one explicit named operation, a thin controller, no business callbacks, one convention in the codebase.

**Talks:**
- [Your Service Layer Needn't be Fancy, It Just Needs to Exist](https://www.rubyevents.org/talks/david-copeland-railsconf-2022), David Copeland, RailsConf 2022
- [Missing Guide to Service Objects in Rails](https://www.rubyevents.org/talks/riaz-virani-railsconf-2021), Riaz Virani, RailsConf 2021
- [10 Years In](https://www.rubyevents.org/talks/anthony-eden-railsconf-2021), Anthony Eden, RailsConf 2021
- [Silent killers: lessons from the brink](https://www.rubyevents.org/talks/joe-leo-railsconf-2025), Joe Leo, RailsConf 2025
- [New HotN+1ness: Hard lessons migrating from REST to GraphQL](https://www.rubyevents.org/talks/eric-allen-railsconf-2019), Eric Allen, RailsConf 2019
- [Plain, Old, but Mighty: Leveraging POROs](https://www.rubyevents.org/talks/sweta-sanghavi-railsconf-2024), Sweta Sanghavi, RailsConf 2024
- Rich-model side: [Keynote: The Keynote of Keynotes](https://www.rubyevents.org/talks/aji-slater-keynote-railsconf-2025), Aji Slater, RailsConf 2025; [Rails at GitHub scale](https://www.rubyevents.org/talks/john-crepezzi-railsconf-2022), John Crepezzi, RailsConf 2022

---

## A9. Delay abstractions until a second real use, or until a change resists

**Do:** extract a library, engine or shared abstraction only after a second real consumer exists; refactor when a requirement meets resistance, not before. Every layer of indirection costs.

**Evidence: Moderate.** The framework's own extraction history (storage, rich text, jobs, mailbox, encryption all came out of working apps); a shared login gem with HTML that its author regrets; a team that built about a hundred features and discarded almost all while staying light; a codebase with nine layers of delegation before the real work.

**Applies when:** young codebases and uncertain features (start with a plain object, defer the table).
**Not when:** code already duplicated across several real consumers.

**Contested:** [thoughtbot]'s size thresholds (200-line classes, 10-line methods, extract duplication) against the rule of three of [37signals]. The rule of three has the extraction history; the thresholds are consulting heuristics. With agents doing most edits, DHH argues duplication gets cheaper; an agent benchmark shows agents hand-roll what they should reuse. A few clear conventions (A3) answer both.

**Talks:**
- [Fireside chat](https://www.rubyevents.org/talks/david-heinemeier-hansson-elise-shaffer-fireside-chat-railsconf-2025), DHH and Elise Shaffer, RailsConf 2025
- [Rails Core AMA](https://www.rubyevents.org/talks/q-and-a-rails-core-ama-rails-world-2023), Rails core team, Rails World 2023
- [Turning DevOps Inside Out](https://www.rubyevents.org/talks/darren-broemmer-railsconf-2021), Darren Broemmer, RailsConf 2021
- [The $1B Rails Startup](https://www.rubyevents.org/talks/jack-sharkey-rails-world-2025), Jack Sharkey, Rails World 2025
- [Refactoring Live: Primitive Obsession](https://www.rubyevents.org/talks/james-dabbs-railsconf-2019), James Dabbs, RailsConf 2019
- [Keynote](https://www.rubyevents.org/talks/david-heinemeier-hansson-keynote-rails-world-2026), DHH, Rails World 2026

---

## A10. Extend Rails through its public seams instead of patching it

**Do:** use the public extension points (Attributes API with custom types, `normalizes`, `ActiveSupport.on_load` hooks, Railtie initializers, documented callbacks, abstract adapters). Don't monkey-patch internals, override `save`, swap the ORM, or order your initializers against private framework ones. Upstream a fix, or keep a minimal patch with a note saying when to remove it.

**Evidence: Moderate.** The Attributes API was started after a gem that patched undocumented internals broke across versions. Multiple-database support was upstreamed from GitHub's monolith, letting it delete its own code. GitHub's experiments hiding Active Record behind proxies broke internals.

**Talks:**
- [The ActiveRecord Tapes](https://www.rubyevents.org/talks/tess-griffin-railsconf-2025), Tess Griffin, RailsConf 2025
- [Keynote: The Success of Ruby on Rails](https://www.rubyevents.org/talks/eileen-m-uchitelle-keynote-railsconf-2022), Eileen M. Uchitelle, RailsConf 2022
- [Let's Standardize Rails, Once and For All!](https://www.rubyevents.org/talks/justin-searls-meagan-waller-railsconf-2023), Justin Searls and Meagan Waller, RailsConf 2023
- [The Rails Boot Process](https://www.rubyevents.org/talks/xavier-noria-rails-world-2024), Xavier Noria, Rails World 2024
- [Powerful Rails Features You Might Not Know](https://www.rubyevents.org/talks/chris-oliver-rails-world-2023), Chris Oliver, Rails World 2023

**Open skills:** [37signals] says think hard before extending core classes and prefer framework features to custom code.

---

## A11. Give non-table objects the Active Model contract

**Do:** when something isn't a table row (an external API resource, an event payload, a JSON column, a third-party check), use Active Model (validations, attributes, naming, the lint tests) so forms, errors and controllers work unchanged. Keep the data contract on the server instead of copying a schema into every client.

**Evidence: Moderate.** Doximity replaced a large schema embedded in six clients with one server-side Active Model validation and went from six client deploys to one. Other support is demos.

**Not when:** a normal model or form object is simpler, or the API has no CRUD semantics.

**Talks:**
- [Startup Speed, Enterprise Scale](https://www.rubyevents.org/talks/austin-story-rails-world-2025), Austin Story, Rails World 2025
- [Off the Rails: Validating non-model classes with ActiveModel?](https://www.rubyevents.org/talks/andy-andrea-railsconf-2025), Andy Andrea, RailsConf 2025
- [Backing a model with an API instead of a database](https://www.rubyevents.org/talks/shannon-skipper-railsconf-2019), Shannon Skipper, RailsConf 2019

**Open skills:** [thoughtbot]/[dhh] include Active Model in plain objects that need forms. Form objects for multi-model forms are contested between repos ([37signals] avoids them); the talks don't settle it.

---

## A12. Give each query one home: business-named scopes, finders or query objects

**Do:** name scopes after the business and use them instead of raw `where` in controllers and views; centralize list queries per model so every list filters and orders the same way; for endpoints with many optional filters, compose small filter objects that each decide whether they apply.

**Evidence: Moderate.** Ad hoc queries drifted across a ten-year app until finders replaced them. G2 replaced a 230-line SQL concatenation file with composed query nodes. At GitHub, when two ways existed to do one thing, teams took the convention path and bypassed rules, sometimes causing security incidents.

**Not when:** a handful of filters, where chained scopes are enough.

**Talks:**
- [10 Years In](https://www.rubyevents.org/talks/anthony-eden-railsconf-2021), Anthony Eden, RailsConf 2021
- [A custom design pattern for building dynamic Active Record queries](https://www.rubyevents.org/talks/justin-daniel-railsconf-2023), Justin Daniel, RailsConf 2023
- [Rails at GitHub scale](https://www.rubyevents.org/talks/john-crepezzi-railsconf-2022), John Crepezzi, RailsConf 2022

**Open skills:** all four repos agree (business-named scopes; [thoughtbot] query objects and finders through the association).

---

## A13. Resolve the tenant in one place and enforce tenant scoping mechanically

**Do:** set the current tenant once (a resolver, one controller concern, and a job wrapper that restores the tenant from the job's arguments and raises without one). Add a static check for finders that skip tenant scope, and a runtime guard (see D14 in `data-postgres.md`).

**Evidence: Moderate.** Fizzy moved from subdomain to path tenancy by changing one resolver. A custom lint rule stopped an agent from repeating an unscoped-finder bug (anecdotal). Database-per-tenant is new (`activerecord-tenanted`) with little production history outside its authors.

**Talks:**
- [Multi-Tenant Rails: Everybody Gets a Database!](https://www.rubyevents.org/talks/mike-dalessio-rails-world-2025), Mike Dalessio, Rails World 2025
- [Sharding Is Hard: Let's Make It Easier!](https://www.rubyevents.org/talks/tess-griffin-rails-world-2026), Tess Griffin, Rails World 2026
- [Harness Engineering on Rails](https://www.rubyevents.org/talks/joel-quenneville-rails-world-2026), Joël Quenneville, Rails World 2026
- [Distributing Rails applications with ONCE](https://www.rubyevents.org/talks/kevin-mcconnell-rails-world-2026), Kevin McConnell, Rails World 2026

**Open skills:** [37signals]/[dhh] keep request context in `Current` and restore the tenant in jobs; [37signals], [dhh] and [thoughtbot] never find a record by bare id without a scope. [dhh] suggests a tenant `default_scope`, which the [37signals] skills avoid by always going through the association; no talk addresses it.

---

## A14. Decouple modules with a few domain events, in-process first

**Do:** when a core part must notify optional parts, publish a few domain events from business logic (not from Active Record callbacks, so consumers never learn your columns). Keep emitting apart from delivering. Start in-process (`ActiveSupport::Notifications`, or `Rails.event` on 8.1+); move to a persisted store or a durable log only when several apps need replay.

**Evidence: Moderate.** The big numbers come from scale the speakers say most apps lack (millions of Kafka messages per second). At small scale, an event-sourcing setup with a 150-line framework ran with about half a million events a year. Doximity ran temp tables for years before needing Kafka.

**Not when:** you need guaranteed delivery (in-process notifications are synchronous and lossy), or with only a few services.

**Talks:**
- [Between monoliths and microservices](https://www.rubyevents.org/talks/vladimir-dementyev-railsconf-2020), Vladimir Dementyev, RailsConf 2020
- [High Availability Through Offloading Work](https://www.rubyevents.org/talks/kerstin-puschke-railsconf-2021), Kerstin Puschke, RailsConf 2021
- [From Chaos to Clarity: Structured Event Reporting in Rails](https://www.rubyevents.org/talks/adrianna-chang-rails-world-2025), Adrianna Chang, Rails World 2025
- [Event Streaming on Rails](https://www.rubyevents.org/talks/brad-urani-railsconf-2022), Brad Urani, RailsConf 2022
- [Event Sourcing made Simple](https://www.rubyevents.org/talks/philippe-creux-railsconf-2019), Philippe Creux, RailsConf 2019

---

## A15. Find dead code by measuring production, then delete it

**Do:** instrument production (tombstones or a usage tracker for methods and actions), delete what hasn't run after a reasonable window, and let version control keep the history. Mark throwaway code with an expiry. `rails routes --unused` (7.1+) finds dead routes.

**Evidence: Moderate.** Clio deleted about 300 controller actions and 1,000 methods after a month of tracking; one audit found about 20 unused gems out of 130.

**Not when:** code that runs rarely by design (annual jobs, recovery tasks need a longer window).

**Talks:**
- [Death by a thousand commits](https://www.rubyevents.org/talks/kyle-d-oliveira-railsconf-2019), Kyle d'Oliveira, RailsConf 2019
- [Terraforming legacy Rails applications](https://www.rubyevents.org/talks/vladimir-dementyev-railsconf-2019), Vladimir Dementyev, RailsConf 2019
- [Rescue Mission Accomplished](https://www.rubyevents.org/talks/mercedes-bernard-railsconf-2021), Mercedes Bernard, RailsConf 2021

---

## A16. Schedule technical debt and architecture decisions like product work

**Do:** put debt on the same priority list as features and pay it down when a feature already touches that code; schedule cleanup right after a delivery; treat names that drifted from the business as debt; set an owner for cross-cutting decisions before each team invents its own.

**Evidence: Weak to Moderate.** ActBlue left rarely touched payment code alone for years while paying debt down at each change. Clio won weekly fix time by showing the business its history of slow-query incidents. A team couldn't agree how many state machines it had.

**Talks:**
- [Long-running Rails applications (ActBlue)](https://www.rubyevents.org/talks/braulio-carreno-railsconf-2019), Braulio Carreno, RailsConf 2019
- [Death by a thousand commits](https://www.rubyevents.org/talks/kyle-d-oliveira-railsconf-2019), Kyle d'Oliveira, RailsConf 2019
- [Bringing Your Rails Monolith Along As The Business Grows](https://www.rubyevents.org/talks/carrick-rogers-railsconf-2022), Carrick Rogers, RailsConf 2022
- [What's in a Name](https://www.rubyevents.org/talks/karynn-ikeda-railsconf-2024), Karynn Ikeda, RailsConf 2024

---

## A17. Keep behaviour declared where people and agents can find it

**Do:** prefer explicit methods, plain `case` statements and data over `define_method`, `method_missing`, class variables and implicit hooks. Replace a role or type conditional with classes once it repeats across several methods, not before.

**Evidence: Weak to Moderate.** A cited study found that hiding facts from a codebase lowered agent issue resolution and multiplied file reads. Observers were removed from Rails for being hard to trace. Class variables can silently change sibling classes.

**Talks:**
- [Agent-Proof Your Rails App](https://www.rubyevents.org/talks/kinsey-durham-grace-rails-world-2026), Kinsey Durham Grace, Rails World 2026
- [Demystifying Some of The Magic Behind Rails](https://www.rubyevents.org/talks/ridhwana-khan-rails-world-2024), Ridhwana Khan, Rails World 2024
- [Keynote](https://www.rubyevents.org/talks/aaron-patterson-keynote-railsconf-2021), Aaron Patterson, RailsConf 2021
- [Refactoring Live: Primitive Obsession](https://www.rubyevents.org/talks/james-dabbs-railsconf-2019), James Dabbs, RailsConf 2019

**Open skills:** [37signals]/[dhh] prefer explicit code and a `case` for two or three branches; [thoughtbot] replaces type conditionals with polymorphism. The demo's threshold (classes when the conditional repeats across methods) is a usable middle.

---

## A18. Model domain primitives as types

**Do:** wrap primitives that carry rules (money, grades, roles, statuses) in value objects or Attributes API types; normalize input on the way in (`normalizes`); store enum values as strings when anyone else reads the database.

**Evidence: Weak to Moderate.** A data team kept asking what integer enum values meant, so one company removed about 20 integer enums. A demo showed string grades sorting wrongly until a value object fixed them.

**Not when:** plain values with no behaviour.

**Talks:**
- [Bringing Your Rails Monolith Along As The Business Grows](https://www.rubyevents.org/talks/carrick-rogers-railsconf-2022), Carrick Rogers, RailsConf 2022
- [Refactoring Live: Primitive Obsession](https://www.rubyevents.org/talks/james-dabbs-railsconf-2019), James Dabbs, RailsConf 2019
- [The ActiveRecord Tapes](https://www.rubyevents.org/talks/tess-griffin-railsconf-2025), Tess Griffin, RailsConf 2025

**Open skills:** [thoughtbot] and [37signals] keep money as integer minor units. String versus integer enums is contested ([37signals] strings, [igmarin] integers); the production story favours strings.

---

## A19. Concerns: cohesive capabilities, never a way to split a file

**Do:** a concern is one capability that owns its associations, scopes and methods. Don't create one only to shrink a file. When several modules override the same method, or the behaviour needs its own state, use an object instead.

**Evidence: Weak and contested.** The only failure report: typecasting spread over several modules overriding the same methods inside Rails, fixed by moving it into type objects. Others warn that concerns hide complexity in bloated classes and mislead agents.

**Talks:**
- [The ActiveRecord Tapes](https://www.rubyevents.org/talks/tess-griffin-railsconf-2025), Tess Griffin, RailsConf 2025
- [Beyond the Basics](https://www.rubyevents.org/talks/chris-oliver-rails-world-2025), Chris Oliver, Rails World 2025
- [Silent killers](https://www.rubyevents.org/talks/joe-leo-railsconf-2025), Joe Leo, RailsConf 2025
- [Agent-Proof Your Rails App](https://www.rubyevents.org/talks/kinsey-durham-grace-rails-world-2026), Kinsey Durham Grace, Rails World 2026

**Open skills:** [37signals]/[dhh] name concerns as capabilities and nest single-model ones under the model; [igmarin] inlines a concern used by one class; [thoughtbot] turns abused mixins into composition. Unresolved, nobody measured.

---

## A20. Pick one error contract for operations, and keep library errors inside it

**Do:** an operation shouldn't leak `ActiveRecord::RecordInvalid` or a gem's errors; wrap them in its own error (keeping the original as `cause`) or in its result. Choose exceptions or result objects and stop result types spreading to every caller. Never rescue `Exception`.

**Evidence: Weak.** Three opinion talks. Exceptions vs results is unresolved; the performance argument against raising only matters in hot paths. Everyone agrees on not leaking library errors and not rescuing broadly.

**Talks:**
- [Ruby on Fails: effective error handling with Rails conventions](https://www.rubyevents.org/talks/talysson-oliveira-cassiano-railsconf-2024), Talysson Oliveira Cassiano, RailsConf 2024
- [Missing Guide to Service Objects in Rails](https://www.rubyevents.org/talks/riaz-virani-railsconf-2021), Riaz Virani, RailsConf 2021

**Open skills:** [37signals] maps one error class per business rule to an HTTP status; [igmarin] returns results; [thoughtbot] wants bang methods in jobs and tasks and no bare `rescue`.

---

## A21. Avoid polymorphic associations on tables you may need to restructure

**Do:** don't make audit, tagging or provenance tables polymorphic while the models they point at still evolve; consider `delegated_type` (6.1+) for mixed collections.

**Evidence: Weak.** One production story: a polymorphic table forced five table clusters to convert together during a core data migration.

**Talks:** [Changing the core data relationship of a production system](https://www.rubyevents.org/talks/glenn-vanderburg-railsconf-2019), Glenn Vanderburg, RailsConf 2019

---

## A22. Share code across apps as an engine with an installer, or copy the file

**Do:** share stable infrastructure (auth plumbing, schema publishing) as an internal engine with an install generator, a dummy app with tests and config validated at boot. Don't share UI or HTML as a gem; copying the file is easier to maintain.

**Evidence: Weak to Moderate.** One engine adopted by nine services cut a feature from four changes to one. A shared login gem with HTML is a regret its author still cites.

**Talks:**
- [Using Rails Engines to Supercharge Your Team](https://www.rubyevents.org/talks/austin-story-railsconf-2023), Austin Story, RailsConf 2023
- [Fireside chat](https://www.rubyevents.org/talks/david-heinemeier-hansson-elise-shaffer-fireside-chat-railsconf-2025), DHH and Elise Shaffer, RailsConf 2025

---

## A23. Patterns that pay off only at a scale most apps never reach

Real, but most speakers warn they aren't for typical apps: a cheap non-Rails shield in front of Rails for billions of requests ([Caplan](https://www.rubyevents.org/talks/ariel-caplan-railsconf-2021)); replicated per-tenant stacks with edge routing ([Coomans](https://www.rubyevents.org/talks/alex-coomans-railsconf-2025)); ordered, replayable event logs with schema registries ([Urani](https://www.rubyevents.org/talks/brad-urani-railsconf-2022)); a database per domain, losing joins and transactions ([Enslein](https://www.rubyevents.org/talks/gabe-enslein-railsconf-2019)); circuit breakers for many external dependencies ([Lauer Vose](https://www.rubyevents.org/talks/chuck-lauer-vose-railsconf-2022)); explicit product limits with payload growth treated as a performance bug ([Planas](https://www.rubyevents.org/talks/cristian-planas-railsconf-2022)).

One applies at any scale: **process untrusted uploads with native libraries in an isolated tier** with no database or internet access (Caplan, above).

---

## A24. Smaller lessons, mostly from single demos

Weak evidence, but no counter-evidence:

- Domain-first folders for large multi-domain apps; layer-first stays right for small ones ([Evanczuk](https://www.rubyevents.org/talks/alex-evanczuk-railsconf-2022)).
- Read `ENV` only in config and expose named settings instead of environment checks in code ([Dementyev 2019](https://www.rubyevents.org/talks/vladimir-dementyev-railsconf-2019)); [igmarin] agrees.
- One constant per file, path matching namespace; run `zeitwerk:check` ([Noria](https://www.rubyevents.org/talks/xavier-noria-keynote-railsconf-2022)).
- Never write in a GET request; it is a precondition for read replicas ([DHH 2025](https://www.rubyevents.org/talks/david-heinemeier-hansson-keynote-rails-world-2025)).
- One class per A/B experiment, so it can be found and deleted ([Gordon](https://www.rubyevents.org/talks/danielle-gordon-railsconf-2021)).
- Custom admin screens for workflow states such as failed payments ([Walls](https://www.rubyevents.org/talks/nathan-l-walls-railsconf-2019)).
- Build versus buy: weigh team size, stage, vendor outages against your commitments, and permanent maintenance ([Loretz](https://www.rubyevents.org/talks/colin-loretz-railsconf-2022)).

---

## Style rules only the skill repos state

No talk supports or contradicts these; treat them as one family's style: state stored as records instead of booleans, with idempotent domain verbs ([37signals]/[dhh]); no `app/services` folder ([37signals], [thoughtbot], [dhh]; several talks use one without problems); compute totals on write so lists paginate ([37signals]); authorization as model predicates ([37signals]/[dhh]) or policy objects ([igmarin]); presenters ([thoughtbot]) versus helpers and partials ([37signals]); numeric size thresholds ([thoughtbot]); a fixed declaration order inside models ([igmarin]).
