# Skillpedia Scout (Forge)

Ask for a skill, get one you can actually install — with the risk
labelled before anything runs.

Skillpedia Scout is an Atlassian Forge app built for Codegeist. It
searches [Skillpedia](https://zixwei.github.io/Skillpedia/) (18k+
agent skills) from inside Jira / Confluence / Rovo, runs every
candidate through a risk gate, and returns an **installable package**
(manifest + `SKILL.md` body + sha256) only when the gate allows it.

## Two surfaces, one set of actions

| Surface | Module | Who uses it |
|---|---|---|
| **Skillpedia Scout** agent | `rovo:agent` | People chatting in Rovo / Jira / Confluence |
| **Skillpedia MCP** tools | `rovo:mcp` | Customer-built agents in Rovo Studio, via the Atlassian MCP server (`https://mcp.atlassian.com/forge/<appId>`) |

Actions (shared by both):

- `search-skills` — task in, ranked candidates out. Each candidate
  carries a risk verdict from a **full-text scan of its SKILL.md**
  (descriptions understate risk), evidence snippets, and — when
  allowed — a package manifest (`slug`, source URL, `sha256`,
  `bytes`, `install_path`).
- `get-skill-package` — one skill by slug as an installable package
  (manifest + body, capped for the action payload limit; sha256
  covers the full body).
- `search-skills-for-issue` — reads a Jira issue as the invoking
  user (`read:jira-work`, read-only) and searches for skills that
  fit that work.

## The risk gate

| Verdict | Meaning | Package? |
|---|---|---|
| `ok` | no risk signals | yes |
| `warn` | executes code / publishes externally | yes, labelled |
| `strong-warning` | spends money / trades | only after **three explicit confirmations** (allow money skills? spending cap? confirm this exact execution?) |
| `block` | deletes data / handles raw credentials / insider or illegal | **never** |

Money skills are not banned — AI spending is a trend — but they are
never silently routed: they sit in `pending_confirmation` until a
human answers all three questions. The body scan uses action phrases
(`permanently delete`, `paste your api key`, `pay now`), a negation
filter (`never delete …` does not count), and a destructive-scope
requirement for delete-data (deleting scratch files is housekeeping,
not a block). If a body fetch fails, the candidate keeps its index
verdict and `risk_scan` says so — never a silent pass.

The gate and package format are the same ones proven in
[octopus-skill-router](https://github.com/zixwei/octopus-skill-router)
and `packages/skillpedia-mcp`; this app is the Forge-native surface
for them. Skillpedia and the router are pre-existing projects by the
same team; the Forge app is new Codegeist work.

## Try it (judges / reviewers)

Prerequisites: an Atlassian Cloud site with Rovo enabled, and the
[Forge CLI](https://developer.atlassian.com/platform/forge/getting-started/)
logged in (`forge login`).

```bash
cd packages/skillpedia-forge
npm install
forge register        # fills app.id in manifest.yml for your site
forge deploy
forge install         # pick your Jira/Confluence site
```

Then, in Rovo chat, pick the **Skillpedia Scout** agent and ask:

1. “Find me a skill to build a landing page” — ranked candidates,
   risk verdicts, a recommended package with sha256.
2. “Which skill should I use for PROJ-123?” — the agent reads the
   issue and searches for matching skills.
3. Ask for a checkout/payment skill — it comes back
   `strong-warning` with the three confirmation questions, and no
   package until you answer all three.

To share an installation link for judging: Developer Console →
your app → **Start sharing** → copy the installation link.

MCP: after install, the same tools are exposed at
`https://mcp.atlassian.com/forge/<appId>` (the UUID part of
`app.id`) and can be added to customer-built agents in Rovo Studio.

## Develop

```bash
npm test   # pure-logic tests, no Forge runtime needed
```

Layout: `src/core.mjs` is all logic (search, risk gate, packaging)
with zero Forge imports; `src/index.js` is the thin `@forge/api`
wrapper (index fetch cached per warm container, body fetch,
Jira read). Egress is allowlisted to `https://zixwei.github.io`
only, and SKILL.md URLs are rebuilt on that host whatever the index
entry claims. The only Atlassian scope is `read:jira-work`.

Known limits, honestly: the public index is ~13 MB, so a cold
container pays one fetch+parse before the first answer (warm calls
reuse the cache); search is keyword scoring, not embeddings; the
risk gate is pattern-based evidence, not a safety certification —
`declaredRisk` from the index is reported alongside, never trusted
as the verdict.
