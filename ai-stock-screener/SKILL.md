---
name: yyexe
description: "AI stock screener for US equities. Use when: the user asks to screen, rank or shortlist stocks, run a factor strategy (momentum / value / quality / reversal / breakout), list available strategies, get a structured JSON list of candidates with scores and fundamentals, or evaluate a saved screening run after T+N days. Default market is US; HK/JP/KR/TW/IN available through the same CLI; A-shares require the optional cn extra."
---

> 边界:只做研究,真钱下单须用户当次同意。

# yyexe — AI stock screener

选股引擎：按 YAML 因子策略做全市场快照筛选 → 打分 → 板块分散 → 输出结构化候选。
默认市场是**美股**，输出格式固定为 JSON，便于后续 agent 继续分析。

## Use When

- 用户要「选股 / 筛股 / 找个股 / 跑个策略」，或明确说美股、US stocks、stock screener
- 用户要列出可用策略
- 用户要一份带分数和基本面字段的候选列表（JSON）
- 用户要保存一次选股并在 N 天后做后验评估
- 用户要把选股接进 agent 工作流（CLI 或 MCP）

## Preconditions

- 安装：`pip install ai-stock-screener`（核心只需 pandas / pyyaml / requests / yfinance）
- A 股需要额外装：`pip install ai-stock-screener[cn]`（akshare / baostock / tushare / efinance）
- LLM 排序可选，不配则纯规则打分。支持 `OPENAI_API_KEY` / `DEEPSEEK_API_KEY` / `GEMINI_API_KEY` / `LLM_MODEL`
- 首次拉美股快照需要联网，约 2500 只标的，耗时 20–60 秒

## Operations

### 1. 列出策略

```bash
yyexe strategies
```

输出每行：策略名、中文名、版本、分类、标签。带 `us` 标签的策略才适合美股。

### 2. 跑一次美股选股

```bash
yyexe screen us_momentum_quality --no-llm --max-output 10
```

- `--market` 不写就是 `us`
- `--no-llm` 跳过 LLM 排序，快且确定
- `--max-output` 控制返回条数
- `--output result.json` 落盘
- `--save-run` 保存本次运行，供之后 `evaluate`

### 3. 看支持的市场

```bash
yyexe markets
```

### 4. 后验评估

```bash
yyexe evaluate --market us
yyexe performance
```

### 5. MCP 模式

```bash
yyexe mcp
```

以 STDIO 暴露为 MCP server，供 Claude Code / Codex / Gemini CLI 直接调用工具。

## Output Shape

```json
{
  "strategy": "us_momentum_quality",
  "market": "us",
  "snapshot_count": 2502,
  "after_filter_count": 1727,
  "picks": [
    {
      "rank": 1, "code": "DAL", "name": "Delta Air Lines, Inc.",
      "final_score": 78.36, "price": 85.58, "change_pct": 6.76,
      "pe_ratio": 16.74, "pb_ratio": 2.49, "industry": "Industrials"
    }
  ]
}
```

## Rules

- 输出只描述筛选结果，**不构成投资建议**；不要在回复里给出「买/卖」结论
- 数据来自 Yahoo 筛选器 + yfinance，可能有延迟或缺失；缺失字段为 `null`，不要补造
- 策略未声明 `market_scope` 包含 `us` 时不要强行用 `--market us`，先用 `yyexe strategies` 过滤 `us` 标签
