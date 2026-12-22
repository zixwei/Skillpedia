# Testing, CI, agents and team practice

Suite speed, CI shape, factories and fixtures, flakiness, external APIs, mechanical checks, review, coding agents, and team habits. Evidence labels and repo tags are defined in `SKILL.md`. None of the four skill repos cites measurements; their agreement is consensus, not evidence.

---

## T1. Run the whole suite on one fast machine while it fits in minutes

**Do:** for small and mid-size apps, run the full suite on one fast machine with warm caches before buying sharded cloud runners; aim for low single-digit minutes. Rails 8.1's local CI DSL (`bin/ci`) and a signed-off status support this flow. Pin Ruby and database versions so local runs match production.

**Evidence: Strong.** 37signals reports a suite of about 30,000 assertions taking over 15 minutes in cloud CI and a minute or two on a fast local box; setup costs paid on every runner explain why one box wins (T2).

**Not when:** the suite is enormous, or compliance requires audited third-party CI. Pushing to CI and moving on is equivalent once CI itself is fast and trusted.

**Talks:**
- [Opening Keynote](https://www.rubyevents.org/talks/david-heinemeier-hansson-keynote-rails-world-2025), DHH, Rails World 2025
- [Fireside chat](https://www.rubyevents.org/talks/david-heinemeier-hansson-elise-shaffer-fireside-chat-railsconf-2025), DHH and Elise Shaffer, RailsConf 2025

**Open skills:** [igmarin] names `bin/ci` as the full check.

---

## T2. Large suites: select tests by what changed, shard by recorded duration, keep a full-run fallback

**Do:** when the suite no longer fits on one box, run only tests the change can reach (by recorded coverage or by component boundaries), split shards by each test's recorded time, and always keep a catch-all job and a full-run path. Measure CI setup (container start, checkout, bundle install, cache restore) before adding machines; it is the floor of every shard.

**Evidence: Strong.** Three companies with numbers. Intercom's selection from a per-test touch map uses a small fraction of the compute of a full run and roughly halved typical run time while reducing flakes, with a required core set and full runs for risky directories. A component split halved a multi-hour build. A catch-all job built to duplicate rather than skip tests protected against mistakes.

**Not when:** the suite runs in minutes, or heavy metaprogramming makes the touch map unreliable.

**Talks:**
- [Shipping is your heartbeat: Rails in the agentic era](https://www.rubyevents.org/talks/ryan-sherlock-rails-world-2026), Ryan Sherlock, Rails World 2026
- [Speed up your test suite by throwing computers at it](https://www.rubyevents.org/talks/daniel-magliola-railsconf-2021), Daniel Magliola, RailsConf 2021
- [Keeping the Rails Magic Alive After 18 Years](https://www.rubyevents.org/talks/wade-winningham-railsconf-2025), Wade Winningham, RailsConf 2025

---

## T3. Profile the suite before speeding it up; most wins are configuration and setup

**Do:** sample the suite with a profiler (TestProf, StackProf, Vernier), group time by test type, and attack the shared setup of the dominant group. Typical fixes: transactional tests instead of cleaners; jobs not inlined by default; coverage computed in one CI job instead of every run; debuggers not loaded in test processes; cheap password hashing in test; heavy side-effect gems (file processing, audit trails) off by default and on for tagged tests.

**Evidence: Strong.** One client suite got about four times faster from such fixes; a workshop on a real open-source app measured always-on coverage costing about 15%, a debugger thread contending in every process, and file processing taking a large share of model-test time.

**Talks:**
- [Workshop: From slow to go: Rails test profiling hands-on](https://www.rubyevents.org/talks/vladimir-dementyev-workshop-railsconf-2024), Vladimir Dementyev, RailsConf 2024
- [Terraforming legacy Rails applications](https://www.rubyevents.org/talks/vladimir-dementyev-railsconf-2019), Vladimir Dementyev, RailsConf 2019
- [Your test suite is making too many database calls!](https://www.rubyevents.org/talks/joel-quenneville-railsconf-2022), Joël Quenneville, RailsConf 2022

**Open skills:** [thoughtbot] gives a slowness threshold without a method.

---

## T4. Keep factories minimal and create shared records once

**Do:** a base factory sets only what validations and constraints need; children go in traits; records every example in a file uses are created once (TestProf's `before_all`/`let_it_be`); prefer inline setup to large shared blocks; an update in setup signals shared data of the wrong shape.

**Evidence: Strong.** One factory call silently inserted four rows; pointing related factories at one shared parent made a suite about 15% faster; factories were about a third of one app's suite time; creating shared records once cut individual specs by more than half.

**Not when:** fixture-based suites (the problem doesn't exist), or tests depending on global state that shared setup would leak.

**Talks:**
- [Your test suite is making too many database calls!](https://www.rubyevents.org/talks/joel-quenneville-railsconf-2022), Joël Quenneville, RailsConf 2022
- [Workshop: From slow to go](https://www.rubyevents.org/talks/vladimir-dementyev-workshop-railsconf-2024), Vladimir Dementyev, RailsConf 2024
- [Testing legacy code](https://www.rubyevents.org/talks/maeve-revels-railsconf-2022), Maeve Revels, RailsConf 2022

**Open skills:** [thoughtbot] and [igmarin] want minimal factories, traits and build-before-create.

---

## T5. Few system tests, on the critical paths; a human looks at visual changes

**Do:** keep a handful of browser tests as a smoke path for flows that cost money when broken; test the rest at model and request level; cover visual regressions with a person looking at the screen, not more system tests.

**Evidence: Strong.** Hey cut its system tests to about ten without finding production bugs they'd have caught, and Rails 8.1 stopped generating system tests for new controllers. One team dropped Cucumber as too costly to maintain. A large front-end change passed CI and review and still shipped defects only a person could see.

**Not when:** a JavaScript-only critical flow has no other coverage.

**Talks:**
- [Opening Keynote](https://www.rubyevents.org/talks/david-heinemeier-hansson-keynote-rails-world-2025), DHH, Rails World 2025
- [10 Years In](https://www.rubyevents.org/talks/anthony-eden-railsconf-2021), Anthony Eden, RailsConf 2021
- [Layered Design, Layered Trust](https://www.rubyevents.org/talks/alicia-rojas-arely-rivera-rails-world-2026), Alicia Rojas and Arely Rivera, Rails World 2026

**Open skills:** all four agree on the pyramid; [37signals] avoids testing the same thing at several layers.

---

## T6. Remove the causes of flakiness instead of rerunning

**Do:** after each browser action wait for a specific change that can't already be true; never sleep; freeze time and use zone-aware dates; give every queried collection an explicit order; no random data in test factories; random test order with each test leaving the database as found; give each table's ids a distinct high starting value in test so wrong-model ids and too-small foreign keys fail in CI.

**Evidence: Strong.** Intercom offsets each table's ids high in test and removed a category of flakes and caught undersized keys. Switching to a faster browser driver exposed tests that were already flaky. Concrete failures: a wait that passed immediately turned two clicks into a double-click; a date test failed every evening when time zones disagreed.

**Talks:**
- [Making The Best of a Bad Situation](https://www.rubyevents.org/talks/miles-mcguire-rails-world-2024), Miles McGuire, Rails World 2024
- [The Empowered Programmer](https://www.rubyevents.org/talks/justin-searls-rails-world-2024), Justin Searls, Rails World 2024
- [Fixing flaky tests like a detective](https://www.rubyevents.org/talks/sonja-peterson-railsconf-2019), Sonja Peterson, RailsConf 2019

**Open skills:** all four agree on time helpers and no sleeps; [thoughtbot] and [igmarin] avoid fixed CSS selectors; silent on id offsets.

---

## T7. Third-party APIs: no live calls in CI, stub at the HTTP edge, strict recordings

**Do:** block real HTTP in tests; stub at the HTTP level or behind a thin client of your own, not by mocking the vendor gem; record rich vendor payloads (VCR) with no new recordings allowed in CI, matching on method, host, path and body; use an in-memory fake for multi-step flows such as OAuth; check the client against the real service by response shape, not values.

**Evidence: Strong.** Harvest found hand stubs missed fields of a payload with dozens of attributes; a vendor gem upgrade only needed re-recording; allowing HTTP in one tool silently overrode the recorder; recordings matched on path but not body let a request-body bug reach production.

**Not when:** a few deliberate smoke tests hit a sandbox.

**Talks:**
- [Testing Integrations: The Good, the Bad, and the Ugly](https://www.rubyevents.org/talks/julia-lopez-rails-world-2024), Julia López, Rails World 2024
- [Fake It While You Make It](https://www.rubyevents.org/talks/kevin-murphy-railsconf-2020), Kevin Murphy, RailsConf 2020
- [So writing tests feels painful. What now?](https://www.rubyevents.org/talks/stephanie-minn-railsconf-2024), Stephanie Minn, RailsConf 2024

**Open skills:** all agree on no network and mocks only at the edges; [37signals]/[dhh] use recordings with secrets filtered; [igmarin] contradicts itself on how to stub. The production bug from loose matching outweighs unsourced rules.

---

## T8. Turn each repeated review comment into a mechanical check, not a prompt line

**Do:** when the same correction recurs, from people or on agent changes, encode it as a custom lint rule with a message that explains why, a CI step, a generator or an agent stop hook, rather than another line in the agent instructions file. Freeze patterns you can't remove yet with an allow-list of current offenders that fails on any new one. Deliver feedback in layers (editor, pre-commit on changed files, CI).

**Evidence: Strong.** Clio writes a new lint rule each time a problem recurs. A design-token harness cut raw color values by about four fifths, with some still escaping. One team's agent kept writing the wrong test framework despite several written rules. A cited study found more prompt detail didn't reduce architectural damage. A stop hook that refuses to finish while lint fails worked every time, where a written instruction worked most of the time.

**Not when:** one-off preferences, or rules no tool can check. Keep hook checks fast.

**Talks:**
- [Communicating with Cops](https://www.rubyevents.org/talks/kyle-d-oliveira-railsconf-2020), Kyle d'Oliveira, RailsConf 2020
- [Death by a thousand commits](https://www.rubyevents.org/talks/kyle-d-oliveira-railsconf-2019), Kyle d'Oliveira, RailsConf 2019
- [Agent-Proof Your Rails App: Your Codebase Is the Prompt](https://www.rubyevents.org/talks/kinsey-durham-grace-rails-world-2026), Kinsey Durham Grace, Rails World 2026
- [Harness Engineering on Rails](https://www.rubyevents.org/talks/joel-quenneville-rails-world-2026), Joël Quenneville, Rails World 2026
- [Layered Design, Layered Trust](https://www.rubyevents.org/talks/alicia-rojas-arely-rivera-rails-world-2026), Alicia Rojas and Arely Rivera, Rails World 2026

**Open skills:** [igmarin] lets the project linter decide style; [thoughtbot] and [igmarin] run security scanners and confirm findings.

---

## T9. Small changes; structure and behaviour in separate changes

**Do:** keep changes small; ship refactors separately from behaviour changes; do the preparatory refactor first so the risky change is a small diff.

**Evidence: Strong.** Intercom deploys about 200 times a day with a median change of under 70 lines. A large framework contribution was rejected until split into small refactors. The HTML5 sanitizer switch landed as one small commit after several preparatory ones. Structure changes are reversible and need less scrutiny; behaviour changes aren't.

**Talks:**
- [Shipping is your heartbeat](https://www.rubyevents.org/talks/ryan-sherlock-rails-world-2026), Ryan Sherlock, Rails World 2026
- [Tidy First?](https://www.rubyevents.org/talks/kent-beck-railsconf-2020), Kent Beck, RailsConf 2020
- [Rails::HTML5](https://www.rubyevents.org/talks/mike-dalessio-rails-world-2023), Mike Dalessio, Rails World 2023
- [Keynote: The Most Valuable Engineer Isn't Shipping Features](https://www.rubyevents.org/talks/robby-russell-keynote-rails-world-2026), Robby Russell, Rails World 2026

**Open skills:** [igmarin] never mixes behaviour and structure in one refactor step.

---

## T10. Treat flakes as owned work with a tracked pass rate

**Do:** send every failure on main to a tracker grouped by test; retry once at most and open a ticket automatically for any test that failed then passed; give each flake an owner; track main's pass rate; debug by theory and reproduction (same seed, order, frozen time), not by rerunning. Don't deploy on red. Delete a flaky test only when another covers the same behaviour.

**Evidence: Moderate.** One team's retry-plus-ticket pair cut flakes substantially (no figure); retry without the ticket hides them. A consulting case had CI red for months.

**Talks:**
- [Speed up your test suite by throwing computers at it](https://www.rubyevents.org/talks/daniel-magliola-railsconf-2021), Daniel Magliola, RailsConf 2021
- [Fixing flaky tests like a detective](https://www.rubyevents.org/talks/sonja-peterson-railsconf-2019), Sonja Peterson, RailsConf 2019
- [Silent killers](https://www.rubyevents.org/talks/joe-leo-railsconf-2025), Joe Leo, RailsConf 2025

---

## T11. Fixtures or factories (contested)

No talk compares them head to head. The measured costs are factory costs (cascades, a third of suite time), and the fast suites in T1 use fixtures. Factories win for sharded or multi-database tests, where each test places records on specific shards; shared fixtures must stay additive or changes break many tests. **Workable rule:** fixtures for reference and baseline data, additive only; explicit per-test creation of the records a test asserts on, without random values.

**Open skills:** [37signals]/[dhh] use fixtures referenced by label; [thoughtbot] calls fixtures a hidden-data antipattern; [thoughtbot] and [igmarin] assume factories.

**Talks:** [Your test suite is making too many database calls!](https://www.rubyevents.org/talks/joel-quenneville-railsconf-2022), Joël Quenneville, RailsConf 2022; [Scaling Rails API to Write](https://www.rubyevents.org/talks/takumasa-ochi-railsconf-2021), Takumasa Ochi, RailsConf 2021; [Testing legacy code](https://www.rubyevents.org/talks/maeve-revels-railsconf-2022), Maeve Revels, RailsConf 2022.

---

## T12. Spend tests by the cost of being wrong; coverage maps gaps, it isn't a target (contested)

**Do:** test where failure is expensive (money, permissions, data migrations, regulated behaviour); before an upgrade or flipping a framework default, check the paths it touches are covered; add tests where code is both complex and often changed; never delete the only test of a money or permission path. Use coverage to find gaps, computed in one CI job.

**Evidence: Moderate.** No talk shows a coverage target preventing incidents; high-coverage reports are descriptions and one floor recommendation is a correlation from a troubled app. The risk-based side has more support.

**Talks:**
- [I Know I Can, But Should I?](https://www.rubyevents.org/talks/kevin-murphy-railsconf-2019), Kevin Murphy, RailsConf 2019
- [Ruby & Rails Versioning at Scale](https://www.rubyevents.org/talks/george-ma-railsconf-2024), George Ma, RailsConf 2024
- [Testing legacy code](https://www.rubyevents.org/talks/maeve-revels-railsconf-2022), Maeve Revels, RailsConf 2022
- [Silent killers](https://www.rubyevents.org/talks/joe-leo-railsconf-2025), Joe Leo, RailsConf 2025

**Open skills:** [thoughtbot] sets coverage thresholds per file type; [37signals]/[dhh] set none and skip trivial jobs and framework behaviour.

---

## T13. Moderate lessons, briefly

- **Assert query counts, not timings, on hot paths** (including zero queries on a memoized second call). [Level Up Performance With Simple Coding Changes](https://www.rubyevents.org/talks/david-henner-rails-world-2024), David Henner, Rails World 2024. [igmarin] wants a failing query-count test before optimizing.
- **Read hard-to-test code as a design signal; characterize before changing.** When a test needs many stubs, move that behaviour behind one method; write characterization tests (including current bugs, marked) before changing unknown code; wrap a large untested class and test-drive the new behaviour in the wrapper. [So writing tests feels painful. What now?](https://www.rubyevents.org/talks/stephanie-minn-railsconf-2024), Stephanie Minn, RailsConf 2024; [Plain, Old, but Mighty](https://www.rubyevents.org/talks/sweta-sanghavi-railsconf-2024), Sweta Sanghavi, RailsConf 2024. All four repos: test behaviour, never mock Active Record or the object under test.
- **AI review agent, backtested and capped.** If an agent reviews or approves changes, grade in separate stages, validate it against past changes that caused incidents, re-run that backtest after every prompt or model change, cap auto-approval by diff size, and keep a person accountable. Intercom's agent auto-approves a large share of small changes and reports cycle time falling from hours to about half an hour (reverts compared, not like for like). [Shipping is your heartbeat](https://www.rubyevents.org/talks/ryan-sherlock-rails-world-2026), Ryan Sherlock, Rails World 2026. [thoughtbot] and [igmarin]: confirm each finding in the code and cite a real file and line.
- **Agents prove done with evidence; agent bug fixes start from a failing test.** Give agents a verification routine with observable outputs; gate multi-step work with deterministic checks; tests written after the code by the same agent inherit its misunderstanding; check risky hot-path changes against production-shaped data. [Agent-Proof Your Rails App](https://www.rubyevents.org/talks/kinsey-durham-grace-rails-world-2026), Kinsey Durham Grace, Rails World 2026; [API Optimization Tale](https://www.rubyevents.org/talks/maciek-rzasa-railsconf-2021), Maciek Rzasa, RailsConf 2021. [igmarin] requires test-first and forbids claiming done without the last run's real output; [37signals]/[dhh] commit tests with the feature without strict TDD.
- **Deterministic setup and cheap feedback loops for agents:** one scripted setup command to a running app with realistic seeds; pinned versions; short test output; a warm process to fork when boot is slow. A cited benchmark found even the best model set up a dev environment only about three times in five. [I Didn't Get MCP, So I Built My Way Through It](https://www.rubyevents.org/talks/enrique-mogollan-rails-world-2026), Enrique Mogollán, Rails World 2026; [Reset Yourself Free](https://www.rubyevents.org/talks/chris-waters-railsconf-2019), Chris Waters, RailsConf 2019. [igmarin] says agents shouldn't run setup or read filled env files; reconcile by letting the agent run the one scripted command while secrets stay out of reach.
- **Uniform safety baseline or risk tiers (contested).** Intercom treats every change with one baseline (review, tests, staged rollout, automatic rollback) at very high deploy rates; others add checks for risky changes. Without automatic rollback, extra checks on irreversible changes (money, permissions, data migrations) are the cheaper safety. [Shipping is your heartbeat](https://www.rubyevents.org/talks/ryan-sherlock-rails-world-2026); [Agent-Proof Your Rails App](https://www.rubyevents.org/talks/kinsey-durham-grace-rails-world-2026). [igmarin] pauses for a person on production data, security, deploys and irreversible changes.
- **Evaluate LLM features against a calibrated judge** (agreement measured against human labels on real conversations); replay production conversations to test changes one at a time; inspect high-scoring outputs before trusting a jump, since a model can learn to please the judge. [LLM Evaluations & Reinforcement Learning for Shopify Sidekick](https://www.rubyevents.org/talks/andrew-mcnamara-charlie-lee-rails-world-2025), Andrew McNamara and Charlie Lee, Rails World 2025.
- **Test replicas and multiple databases with real connections and write guards;** turn on write prevention for reading connections so a write to a replica raises in tests. [Using Multiple Databases with Active Record](https://www.rubyevents.org/talks/julia-lopez-rails-world-2023), Julia López, Rails World 2023; [Scaling Rails API to Write](https://www.rubyevents.org/talks/takumasa-ochi-railsconf-2021), Takumasa Ochi, RailsConf 2021.
- **Seeds and demo environments as the shared, tested world:** deterministic seeds with named example accounts, required for each new model and tested; a demo environment deployed continuously with alerts and a test that clicks through it. [RAILS_ENV=demo](https://www.rubyevents.org/talks/nathan-griffith-railsconf-2022), Nathan Griffith, RailsConf 2022. [igmarin] wants idempotent seeds without production data.
- **A/B tests:** compute sample size first, assign at the exposure point, don't stop at the first significant reading, never assign by id parity, fix the primary metric in advance. [How to A/B test with confidence](https://www.rubyevents.org/talks/frederick-cheung-railsconf-2021), Frederick Cheung, RailsConf 2021.

## T14. Weak lessons, briefly

- **Measure how often agents follow your harness** by running many agents on the same prompt; one sentence fixed in one small experiment took compliance from under a fifth to all. [Layered Design, Layered Trust](https://www.rubyevents.org/talks/alicia-rojas-arely-rivera-rails-world-2026).
- **Authorization tests:** the full role matrix at the policy layer, plus one request test per controller proving the policy is enforced and a cross-tenant request is refused. [Authorization in the GraphQL era](https://www.rubyevents.org/talks/nikolay-sverchkov-railsconf-2020), Nikolay Sverchkov, RailsConf 2020. [igmarin], [37signals] and [thoughtbot] want tests per role and a refused cross-tenant request.
- **How much to trust agent output (contested):** extend trust as the record warrants and fix the harness when agents fail, versus keep reading agent code with a person accountable. 37signals itself reported architecture eroding when many people merged agent changes in parallel. The measured middle is capped, backtested auto-approval (T13). [Keynote](https://www.rubyevents.org/talks/david-heinemeier-hansson-keynote-rails-world-2026), DHH, Rails World 2026; [Closing Keynote](https://www.rubyevents.org/talks/aaron-patterson-keynote-rails-world-2026), Aaron Patterson, Rails World 2026.
- **Improve the agent harness from lived pain:** after each correction ask how to make it the last; keep the agent instructions file a thin routing layer; plan files for larger work; give agents direct access to logs; coordinate parallel agents (uncoordinated ones conflict and duplicate work). [Harness Engineering on Rails](https://www.rubyevents.org/talks/joel-quenneville-rails-world-2026), Joël Quenneville, Rails World 2026.
- **Specialized techniques, one talk each:** reproduce races in one process by changing the database between load and save ([Off to the Races](https://www.rubyevents.org/talks/kyle-d-oliveira-railsconf-2023)); flag zero-assertion tests and don't loop over possibly empty collections; test generators in a fresh temp dir; bisect framework mysteries down to a standalone script before asking maintainers ([The Curious Case of the Bad Clone](https://www.rubyevents.org/talks/ufuk-kayserilioglu-railsconf-2021)).
- **Team practice:** commit messages and PR descriptions written for a reader years later ([Long-running Rails applications (ActBlue)](https://www.rubyevents.org/talks/braulio-carreno-railsconf-2019)); onboarding from what the product does, then layer by layer on the real app ([Teaching Rails with the Real Thing](https://www.rubyevents.org/talks/katarina-rossi-rails-world-2025), Katarina Rossi, Rails World 2025); blameless postmortems with action items ([The Sounds of Silence](https://www.rubyevents.org/talks/paul-zaich-railsconf-2020)); a short design doc with goals and non-goals for work spanning several changes ([Writing design docs for wide audiences](https://www.rubyevents.org/talks/michele-titolo-railsconf-2021), Michele Titolo, RailsConf 2021); reward maintenance as much as features ([Prepare to Tack](https://www.rubyevents.org/talks/robby-russell-rails-world-2024), Robby Russell, Rails World 2024).

## Outdated by later versions

| Older advice | Now |
|---|---|
| DatabaseCleaner truncation for system tests | Shared transactional connection since 5.1 |
| Timecop | Rails time helpers |
| Parallelism only across CI machines | In-process `parallelize` (6.0); local CI DSL (8.1) |
| System tests generated per controller | Not generated since 8.1 |
| Zero-assertion tests pass silently | Flagged by recent Minitest integration (7.1 or 7.2) |
| Test queue adapter differs by test type | Since 7.2 the configured adapter applies everywhere; an inline test config runs jobs inline in every test |
