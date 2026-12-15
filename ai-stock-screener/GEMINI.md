# GEMINI.md

Context for Gemini CLI (and Antigravity) when this repository is in the workspace.

## What `yyexe` is

A stock screener exposed three ways: a CLI, an MCP server, and an agent skill.
It pulls a market-wide snapshot (default: US equities), applies a YAML factor
strategy, and returns scored, sector-diversified candidates as JSON.

Capability contract — triggers, commands, output shape — is in [`SKILL.md`](SKILL.md).

## Preferred invocation

Use the CLI. It is deterministic and needs no API key when `--no-llm` is set:

```bash
yyexe screen us_momentum_quality --no-llm --max-output 10
```

If MCP is already configured, prefer the MCP tool over shelling out:

```json
{
  "mcpServers": {
    "yyexe": { "command": "yyexe", "args": ["mcp"] }
  }
}
```

Add that block to `.gemini/settings.json` under `mcpServers`.

## Ground rules

- Report screening output as data, never as a buy/sell recommendation.
- `null` means "not available from the data source". Do not fill it in with a guess.
- A strategy only runs on the markets listed in its `market_scope`; check with
  `yyexe strategies` before passing `--market`.
- A-shares need `pip install ai-stock-screener[cn]`; everything else works with the core four
  dependencies.

## Working on the code

- Strategies are YAML in `strategies/` — edit data, not scoring code.
- Core deps stay at four (pandas, pyyaml, requests, yfinance).
- Verify with `pytest -q` and one real run of `yyexe screen ... --no-llm`.
