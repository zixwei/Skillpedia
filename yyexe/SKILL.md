---
name: yyexe
description: "Screen and rank US stocks with YAML factor strategies. Use when the user wants a shortlist of stocks, a factor screen (momentum, value, quality, reversal, breakout), a list of available strategies, or a structured JSON candidate set to analyse further."
---

> 边界:只做研究,真钱下单须用户当次同意。

# yyexe

Run a factor screen and return structured candidates. Default market: US.

## Quick reference

```bash
yyexe strategies                              # available strategies
yyexe screen us_momentum_quality --no-llm     # one run, no LLM, fast
yyexe screen us_momentum_quality --no-llm --max-output 10 --output picks.json
yyexe markets                                 # market metadata
yyexe evaluate --market us                    # score a saved run after T+N days
yyexe mcp                                     # same engine over MCP (STDIO)
```

## When to reach for this

- "帮我选几只美股" / "screen US stocks" / "run a momentum screen"
- "有哪些策略" → `yyexe strategies`
- "这个选股结果后来涨了没" → `yyexe evaluate` after the run was saved with `--save-run`

## Output contract

`screen` prints JSON: `strategy`, `market`, `snapshot_count`, `after_filter_count`,
and `picks[]` with `rank`, `code`, `name`, `final_score`, `price`, `change_pct`,
`pe_ratio`, `pb_ratio`, `industry`. Fields the data source did not return are `null`.

## Reporting rules

- Present the list as data. No buy/sell call, no price target.
- Do not invent values for `null` fields.
- If the run returns zero picks, say so and suggest loosening the strategy rather
  than silently switching strategies.
