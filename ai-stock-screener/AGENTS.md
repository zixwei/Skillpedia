# AGENTS.md

Operating notes for coding agents (Codex and any agent that reads `AGENTS.md`).

## Project

`yyexe` — a stock screener. Pulls a market-wide snapshot, applies a YAML factor
strategy, returns scored and sector-diversified candidates as JSON. Default market
is US equities.

The full capability description — when to use it, commands, output shape — lives in
[`SKILL.md`](SKILL.md). Read that first; this file only covers how to work on the repo.

## Commands

```bash
pip install -e .                     # core deps only: pandas pyyaml requests yfinance
yyexe strategies                     # what strategies exist
yyexe screen us_momentum_quality --no-llm --max-output 5
pytest -q                            # test suite
ruff check .                         # lint
```

## Editing rules

- Strategy behaviour lives in `strategies/*.yaml`, not in Python. Change the YAML.
- `market_scope` in a strategy decides which markets it may run on. A strategy
  without `us` in `market_scope` will refuse `--market us`.
- Core dependencies are fixed at four. Market-specific data sources go behind the
  `cn` extra.
- The `screen` JSON shape is a public contract — `SKILL.md` documents it, and agents
  downstream parse it. Adding fields is fine; renaming or removing is not.

## Verification before you call it done

```bash
yyexe strategies | grep us_momentum_quality     # strategy is registered
yyexe screen us_momentum_quality --no-llm --max-output 3   # real run, non-empty picks
pytest -q                                        # no regressions
```

## Style

- Python 3.10+, type hints where they help, no clever one-liners in scoring code.
- Log through the existing logger; do not print from library code.
- Fail loudly with a readable message when a snapshot source is unavailable.
