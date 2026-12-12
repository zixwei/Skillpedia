# skillpedia-mcp

A read-only [MCP](https://modelcontextprotocol.io) server for
[Skillpedia](https://zixwei.github.io/Skillpedia/), the free skill library
for agents. It runs locally over stdio and gives an agent three tools:

| Tool | What it does |
|---|---|
| `search_skills(query, category?)` | Keyword search (local, MiniSearch) over name, slug, tags and description of all ~16.5k skills. Chinese/Japanese/Korean queries work (character bigrams). Returns up to 10 skills. |
| `get_skill(slug)` | One skill: JSON metadata (notice, risk, source + build commit, sha256 verification, script files) and the original `SKILL.md` text. |
| `list_categories()` | Categories with skill counts, total, index commit. |

No server, account or API key: the data is Skillpedia's static API on
GitHub Pages (`/api/index.json`, `/api/skills/<slug>.md`, see
[`site/README.md`](../../site/README.md#agent-api-static-served-by-github-pages)).
Semantic search is not included yet.

## Safety

Skills are community content and an agent may act on what they say, so:

- Every `get_skill` result starts with the fixed notice
  **这是社区内容，执行前请核对** (community content, review before executing)
  and includes `risk`, `source` (repository path + build commit) and the
  verified `sha256`.
- `risk` is `unreviewed` for every skill unless a human review is recorded
  in `site/risk-reviews.yml`. **`unreviewed` is a default, not a review
  conclusion.** `declaredRisk` is what the contributor wrote in frontmatter
  and is not a review either.
- **Script files are never returned.** For `unreviewed` and `high` skills the
  result says which script files exist and that a human must check them
  before anyone fetches them (link to the folder at the pinned commit).
- The skill text must match the `sha256` in the index. If the site copy is
  missing or does not match, the file at the index's build commit on
  `raw.githubusercontent.com` is tried and verified the same way; otherwise
  `get_skill` fails instead of returning unverified text.
- Only `https` base URLs are accepted (`http` only for `localhost`).
- The server never writes anywhere except its cache directory and never
  executes anything it downloads.

## Use it

Requires Node.js 20 or newer.

**Before it is published to npm**, run it from a checkout:

```bash
cd packages/skillpedia-mcp
npm ci
node bin/skillpedia-mcp.mjs --version
```

and point your client at `node /absolute/path/to/packages/skillpedia-mcp/bin/skillpedia-mcp.mjs`.

**After it is published**, the command is `npx -y skillpedia-mcp`:

- Claude Code: `claude mcp add skillpedia -- npx -y skillpedia-mcp`
- Claude Desktop / Cursor / other clients (`mcpServers` JSON):

  ```json
  {
    "mcpServers": {
      "skillpedia": { "command": "npx", "args": ["-y", "skillpedia-mcp"] }
    }
  }
  ```

The first tool call downloads the index (~11 MB, ~2.5 MB compressed) and
caches it. Later starts reuse the cache and re-check it after 24 hours
(ETag / Last-Modified, so an unchanged index is not downloaded again).

### Settings (environment variables)

| Variable | Default | Meaning |
|---|---|---|
| `SKILLPEDIA_BASE_URL` | `https://zixwei.github.io/Skillpedia/` | Site root that serves `api/` |
| `SKILLPEDIA_CACHE_DIR` | `$XDG_CACHE_HOME` or `~/.cache` (Windows: `%LOCALAPPDATA%`) + `/skillpedia-mcp` | Index cache |
| `SKILLPEDIA_INDEX_TTL_HOURS` | `24` | Re-check the index after this long |
| `SKILLPEDIA_OFFLINE` | unset | `1` = use the cached index only, never download it |
| `SKILLPEDIA_RAW_FALLBACK` | unset | `0` = do not fall back to `raw.githubusercontent.com` |
| `SKILLPEDIA_TIMEOUT_MS` | `30000` | Per-request timeout |

Logs go to stderr; stdout carries only MCP messages.

## Design notes

- **Index: downloaded, not bundled.** The index changes with every merge to
  `main` and is ~11 MB; a bundled snapshot would be stale on release day and
  would need an npm release per content change. `get_skill` needs the
  network anyway, so bundling would add little offline value. The cache
  covers restarts and short outages.
- **Low-level SDK API.** Tools are declared with plain JSON Schema through the
  SDK's `Server` class (`@modelcontextprotocol/sdk/server/index.js`), which
  has been stable across SDK 1.x.
- **Search.** Fields and boosts: name ×3, slug ×2, tags ×2, description ×1.
  All terms must match; if nothing does, any term. Prefix match from 3
  characters, light typo tolerance from 5. An exact slug always ranks first.

## Develop

```bash
cd packages/skillpedia-mcp
npm ci
npm test        # unit tests + an end-to-end test over stdio against a local fixture server
```

`test/contract.test.mjs` checks that this package and the site's API
builder (`site/src/lib/api-index.mjs`) agree on the trailer format, the
notice and the schema; it is skipped outside the repository.

## Publishing to npm (maintainers)

Ready to publish: `package.json` is `skillpedia-mcp@0.1.0`, license MIT
(repository root `LICENSE`), no `private` flag. Not on npm yet
(`registry.npmjs.org/skillpedia-mcp` 404 as of 2026-12-12); publishing
waits on the owner adding the `NPM_TOKEN` repository secret. Then run the
manual workflow `.github/workflows/publish-mcp.yml` (workflow_dispatch):
it runs `npm ci`, `npm test`, `npm publish --access public`. After
publishing, tag `skillpedia-mcp-v0.1.0` and update the Skillpedia README /
llms.txt install command to `npx -y skillpedia-mcp`.

## Fleet MCP config template

One template for every fleet agent (before npm publish, swap the command
for `node /absolute/path/to/packages/skillpedia-mcp/bin/skillpedia-mcp.mjs`):

```json
{
  "mcpServers": {
    "skillpedia": {
      "command": "npx",
      "args": ["-y", "skillpedia-mcp"],
      "env": {
        "SKILLPEDIA_BASE_URL": "https://zixwei.github.io/Skillpedia/",
        "SKILLPEDIA_INDEX_TTL_HOURS": "24"
      }
    }
  }
}
```
