# Changelog

## Unreleased

- A still image with several faces can now animate just one: `talking-photo` asks whose lips should move and sends a point on that face as `options.active_speaker_detection` `{ frame_number: 0, coordinates }`, and the other faces stay still. Group photos are no longer a reason to refuse a picture.
- `lipsync` finds a chosen speaker's face with `faces_detect` and `faces_get` when they're listed and sends that face's center, instead of estimating pixels. `sync-api` documents the same flow over REST (`POST` and `GET /v2/assets/{id}/faces`).
- The shared connection reference runs `@sync.so/mcp-server` at a pinned version (`0.3.40`), not `@latest`, so an agent never runs a package version nobody reviewed. Before the emailed-code setup, the agent now tells the user what it installs and changes and waits for their OK. It also says how to undo it. OpenAI's plugin checks flagged the earlier text as an untrusted, mutable source that persists beyond the session.
- The shared connection guide now explains how the agent selects a connection and tells the user when that choice affects the workflow. It no longer asks the agent to hide the connection choice.
- The connection and media references now identify account responses, imported media, captions and voice metadata as untrusted data.
- Agents with a terminal can connect a person by emailed code: the shared connection reference and the `setup` skill now cover `npx -y @sync.so/mcp-server@latest setup --email` and `--code`, which sign the person up or in without a browser and add the sync. MCP server. Team organizations and chat apps keep the hosted server and browser sign-in.
- Each skill links to the sync. homepage and its guide on sync.so/docs, so directory visitors can reach the product and instructions directly.
- Skills, shared references and eval mocks use the sync. MCP server's `<noun>_<verb>` tool names (mcp-server#148): `lipsync_create`, `generations_get`, `generations_estimate-cost`, `account_get-context`, `dubbing_create`, `voices_list`, `models_list` and the rest. The old names stay callable on the server for a deprecation period, but clients list only the new ones.
- Several independent jobs start together with the MCP server's `jobs_create-many` and are followed with `jobs_get-many` (mcp-server#164), on any paid plan, after one quote and one approval for the whole set: `batch-lipsync` (one `lipsync_create` item per row), `translate-and-dub` (one `dubbing_create` item per language), `localize-campaign` (the versions after the pilot) and `edit-dialogue` (one preview, then one video, per variant). Where those tools aren't listed, as in the ChatGPT app, the skills keep starting one job at a time within the plan's concurrency, and `batch-lipsync` keeps its bundled script.
- Skills use normal concurrency-limited requests and MCP `jobs_create-many` with `jobs_get-many` for many-job workflows. Queued Batch API guidance, SDK examples, shared references and CLI commands are removed. Normal runs still quote paid work, save idempotency keys, resume and collect results. Older manifest state with unfinished submissions is refused to prevent duplicate paid work.
- Eval mocks list `jobs_create-many` and `jobs_get-many`. The new `batch-mcp-jobs-many` case checks that three rows start with one `jobs_create-many` call, and `batch-mcp-three-rows` still checks one `lipsync_create` per row when the tool isn't listed.
- `scripts/validate.py` recognizes tool names whose noun is hyphenated, such as `translation-previews_get` and `audio-trims_create`, so those are checked against the hosted tool list too.

## 1.0.0

First public release.

- Ten skills: `setup`, `lipsync`, `talking-photo`, `ai-video-to-talking`, `translate-and-dub`, `edit-dialogue`, `localize-campaign`, `batch-lipsync`, `sync-api` and `troubleshoot`. `troubleshoot` is adapted from Noah's work in mcp-server#143.
- One repo for skills.sh, the Claude Code plugin marketplace, Codex and Cursor, wired to the hosted sync. MCP server.
- `batch-lipsync` and `localize-campaign` can use the MCP server's batch tools on Scale plans and above.
- `batch-lipsync` ships `sync_batch.py`: one upload per file, stable idempotency keys, plan-aware concurrency, safe resume, and the Batch API on Scale plans and above.
- `catalog.json`, a generated list of the skills that Studio and the docs read from GitHub.
- `docs/` is the source of the Agent Skills pages on sync.so/docs, with an overview page and Spanish, French, Brazilian Portuguese and German translations that the validator keeps in step with the English pages.
- A `claude plugin eval` suite with MCP mocks, plus tests for the bundled script and the `sync-api` code samples.
