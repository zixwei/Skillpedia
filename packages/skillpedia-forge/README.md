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

The surfaces use separate actions on purpose: the Rovo variants
(`*-rovo`) may honour three human confirmations given in chat; the
MCP tools have no `confirmations` input at all, because a calling
agent could forge that integer. MCP never releases a
strong-warning package.

Actions:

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
| `strong-warning` | spends money / trades | Rovo only, after **three explicit human confirmations**; never on MCP |
| `block` | deletes data / handles raw credentials / insider or illegal, **or human-reviewed `risk: high`** | **never** |

Money skills are not banned — AI spending is a trend — but they are
never silently routed: they sit in `pending_confirmation` until a
human answers all three questions in Rovo chat. The human review in
the index (`risk: high/medium/low/unreviewed`) wins over the regex
scan: high is blocked, medium floors the verdict at `warn`, and
low/unreviewed are returned as `human_risk` with a note (unreviewed
means nobody reviewed it, not that it is safe). The body scan uses
action phrases (`permanently delete`, `paste your api key`,
`pay now`), a negation filter (`never delete …` does not count),
and a destructive-scope requirement for delete-data (deleting
scratch files is housekeeping, not a block). If a body fetch fails,
the candidate keeps its index verdict, `risk_scan` says so, and it
is never the recommendation and never gets a package.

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
npm ci
npm test          # pure-logic tests, no Forge runtime needed
npm run validate  # offline manifest structure + safety invariants
npm run smoke     # src/index.js loads with real @forge/api; guard paths
```

Real `forge deploy` / install / Rovo conversation / MCP endpoint
smoke needs an Atlassian site and is **UNKNOWN** until done; the
offline checks above do not imply it.

Layout: `src/core.mjs` is all logic (search, risk gate, packaging)
with zero Forge imports; `src/index.js` is the thin `@forge/api`
wrapper (compact-index fetch, body fetch, Jira read). Egress is
allowlisted to `https://zixwei.github.io` only, and SKILL.md/page
URLs are rebuilt from the validated slug whatever the index entry
claims. The only Atlassian scope is `read:jira-work`.

Index size: the full `api/index.json` is ~13 MB, over the 5 MB
Rovo action data limit, so the app fetches
`api/index-compact.json` (tuple rows, descriptions capped at 160
chars; ~3.8 MB at 18,435 skills, measured 2026-12-16 ET) and
asserts the byte length is under 5 MB before parsing, on every
cold fetch. The site build fails if the compact index ever reaches
5 MB. Search is keyword scoring, not embeddings; the risk gate is
pattern-based evidence plus the human review, not a safety
certification — `declaredRisk` is reported alongside, never
trusted as the verdict. License: UNLICENSED, matching the root
proprietary LICENSE.
