# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this project is

`yyexe` is a stock screener. It pulls a market-wide snapshot (default: US equities
via the Yahoo screener), applies a YAML factor strategy, scores and diversifies the
candidates, and returns structured JSON.

## Entry points

```bash
yyexe strategies                          # list strategies
yyexe screen us_momentum_quality --no-llm # one screening run (market defaults to us)
yyexe markets                             # supported markets
yyexe evaluate --market us                # evaluate a saved run after T+N
yyexe mcp                                 # expose as an MCP server over STDIO
```

## Layout

```
yyexe/                 python package (cli, pipeline, snapshot, scoring, mcp, llm_client)
strategies/*.yaml      factor strategies; `market_scope` decides which market each one runs on
docs/                  usage and configuration reference
tests/                 pytest suite
SKILL.md               agent skill description (shared by all supported agents)
```

## Conventions

- Python 3.10+, standard library preferred where practical.
- Core dependencies are intentionally four: `pandas`, `pyyaml`, `requests`, `yfinance`.
  Do not add a dependency to the core path — put market-specific data sources behind
  an optional extra (`cn`).
- Strategy behaviour is data, not code: prefer editing `strategies/*.yaml` over
  changing scoring code.
- Every CLI command must keep working without network access up to the point where
  it actually fetches a snapshot, and must fail with a readable message when it can't.

## When adding a strategy

1. Copy an existing file in `strategies/`.
2. Set `market_scope` — a strategy only runs on markets it declares.
3. Keep factor weights summing sensibly; `scoring_profile` handles normalisation.
4. Add the name to the list in `strategies/README.md`.
5. Verify: `yyexe strategies` lists it, and `yyexe screen <name> --no-llm --max-output 3`
   returns picks on the declared market.

## Things not to do

- Do not hardcode API keys or URLs; use the env vars documented in `.env.example`.
- Do not add Chinese-market data sources (akshare/baostock/tushare/efinance) to core
  dependencies — they belong in the `cn` extra.
- Do not change the JSON output shape of `screen` without updating `SKILL.md`.
