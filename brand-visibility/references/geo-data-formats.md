# Data formats

The data the GEO analysis reads. Match column names case-insensitively and accept the common aliases below,
so an export from a tracking tool usually works after little or no renaming. When a user
pastes answers into the conversation instead of uploading a file, build one of these files from the
paste before analysing, and show the user the first few rows so they can catch a parsing mistake.

## Answers file (CSV, JSON lines or JSON)

One row per answer: one prompt, asked once, of one engine.

| Column | Aliases accepted | Required | Notes |
|---|---|---|---|
| `prompt` | query, question, prompt_text | yes | The exact wording asked |
| `engine` | model, platform, llm, ai_model | yes | e.g. chatgpt, perplexity, gemini, ai_overviews. Missing becomes `unknown` |
| `answer` | response, answer_text, text, output, content | yes | The full answer text, not a summary |
| `citations` | urls, sources, cited_urls, links | no | URLs separated by spaces, commas, semicolons, pipes or new lines, or a JSON list |
| `date` | executed_at, created_at, timestamp, ran_at | no | ISO date or datetime. Needed to compare periods |
| `run` | run_index, iteration, attempt | no | Which repeat this was |
| `prompt_id` | id, query_id | no | Stable id; generated from the prompt text when missing |
| `cluster` | paraphrase_group, question_group | no | Groups paraphrases of one underlying question |
| `intent` | query_type | no | informational, commercial, transactional, navigational |
| `brand_type` | prompt_type | no | brand, competitor, non_brand. Guessed from the text when missing |

## Brands file (JSON or CSV)

Who to look for. The first brand with `role` = `own` is the user's brand.

```json
[
  {"name": "ExampleCo", "role": "own", "aliases": ["Example Co", "ExampleCo AI"], "domains": ["exampleco.com"]},
  {"name": "RivalOne", "role": "competitor", "aliases": ["Rival One"], "domains": ["rivalone.com"]}
]
```

As CSV: columns `name, role, aliases, domains`, with multiple aliases or domains separated by `|`.

Aliases matter. An engine may write "Example Co", "ExampleCo's", or the product name instead of the
company name. List the variants people actually use; matching is whole-word and case-insensitive.
Avoid aliases that are ordinary words (a brand called "Notion" is fine, one called "Simple" is not)
unless the user accepts the false positives.

## Citations file (CSV)

Use when only citations are available, without answer text. One row per cited URL.

| Column | Aliases | Required |
|---|---|---|
| `url` | citation, source, link, cited_url | yes |
| `prompt` | query, question | yes |
| `engine` | model, platform | no |
| `date` | created_at, timestamp | no |
| `mentions_brand` | brand_mentioned | no. `yes` or `no` after someone has checked the page; blank means **not checked**, which is different from no |

## Prompt panel

| Column | Required | Notes |
|---|---|---|
| `prompt` | yes | |
| `cluster` | recommended | Same id for paraphrases of one question |
| `intent` | recommended | informational, commercial, transactional, navigational |
| `brand_type` | recommended | brand, competitor, non_brand |
| `topic`, `persona`, `priority` | no | For breakdowns and ordering |

## Access logs

Detect the format per line:

- **Combined log format** (nginx, Apache): `ip - - [date] "GET /path HTTP/1.1" status bytes "referer" "user-agent"`
- **JSON lines**, with common key names: `userAgent`/`user_agent`/`ua`, `referer`/`referrer`,
  `path`/`url`/`uri`/`request_uri`, `status`/`statusCode`/`status_code`, `ip`/`clientIp`/`remote_addr`,
  `timestamp`/`time`/`date`. Vercel log-drain records (the `proxy` object) and Cloudflare Logpush fields
  (`ClientRequestUserAgent`, `ClientRequestPath`, `EdgeResponseStatus`, `ClientIP`,
  `ClientRequestReferer`, `EdgeStartTimestamp`) carry the same fields.
- **CSV with a header row** using the same names.

Logs contain IP addresses, which are personal data in many jurisdictions. Analyse them where they are,
do not paste them into shared documents, and report aggregates.
