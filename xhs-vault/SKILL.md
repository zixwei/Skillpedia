---
name: xhs-vault
description: >-
  Standalone all-in-one personal knowledge vault tool for Xiaohongshu (小红书):
  manage & organize collection albums (收藏夹 / 专辑), curate liked notes (赞过),
  offline-archive full notes (Markdown, metadata, all high-res images, Live
  Photos, HD MP4 videos, optional comments), and strictly READ-ONLY read,
  search, summarize, and export group chats (群聊) & private messages (私信)
  via native signed Web APIs — with browser/stdin login, incremental
  watermarks, checkpointed batch apply, and safe LIFO rollback. Use whenever
  the user wants to organize Xiaohongshu favorites/albums, mine liked posts,
  download/backup Xiaohongshu notes/images/videos locally, summarize or search
  Xiaohongshu group chats or DMs, or undo a batch move.
---

# xhs-vault — Xiaohongshu Personal Knowledge Vault (小红书收藏夹 · 赞过 · 离线归档 · 群聊总结)

**Executable:** `xhs-vault` (also aliased as `xhs-boards` for backwards compatibility — standalone pure Python CLI, zero browser automation required)
**Credentials:** `~/.xhs-vault/cookies.json` (auto-falls back to `~/.xhs-boards/cookies.json`, `~/.xhs-chat/cookies.json`, and `~/.xiaohongshu-cli/cookies.json`).
**Watermarks:** `~/.xhs-vault/watermark.json` (tracks favorites, likes, and per-chat `store_id` for fast `--incremental` updates).

All operations use Xiaohongshu's native signed Web APIs on `edith.xiaohongshu.com`:
- **Albums & likes edits** sync directly to the Xiaohongshu mobile App.
- **`chat` subcommands are 100% STRICTLY READ-ONLY**: they only call `GET /api/im/web/*`, never send messages, and never call `/messages/read` (unread badges remain untouched).

---

## Setup & Authentication

```bash
# Check auth first
xhs-vault status --yaml

# Option A: Extract cookies from local Chrome / Arc / Edge / Firefox / Brave
xhs-vault login --cookie-source chrome   # or: xhs-vault login (auto-detect)

# Option B (Safari / Windows Chrome lock / remote Linux): Paste Cookie header or Cookie-Editor JSON via stdin
pbpaste | xhs-vault login --from-stdin
# Or import from a local file:
xhs-vault login --cookie-file /path/to/cookies_export.json
```

> Never echo raw cookie values in chat logs. Prefer local browser extraction or `--from-stdin` / `--cookie-file`.

---

## Workflow A: Organizing Favorites & Albums (收藏夹 / 专辑整理)

1. **Snapshot (full or weekly `--incremental`)**:
   ```bash
   xhs-vault inventory --out /tmp/xhs_inventory.json --json
   xhs-vault inventory --incremental --out /tmp/xhs_inc.json --json
   ```
   If `summary.favorites_has_more` is `true` during a full run, continue older pages via `--start-cursor <summary.favorites_cursor>`. Always check `summary.duplicate_board_names` and use exact 24-char `board_id`s whenever duplicate names exist.
2. **Classify locally & confirm**: Respect existing album taxonomy first; album names max **12 chars**; default new albums to **private (`privacy: 1`)**; separate clutter/expired posts into an explicit confirmation list — **never delete/unfavorite unseen notes automatically**.
3. **Dry-run, execute, verify (and rollback if needed)**:
   ```bash
   xhs-vault apply /tmp/xhs_plan.json --dry-run --json
   xhs-vault apply /tmp/xhs_plan.json --delay 2.5 --verify --json
   # Resume after captcha/network pause:
   xhs-vault apply /tmp/xhs_plan.json --resume --delay 3.0 --verify --json
   # Undo safely in reverse order:
   xhs-vault rollback /tmp/xhs_plan.json.state.json --dry-run --json
   xhs-vault rollback /tmp/xhs_plan.json.state.json --delay 2.0 --json
   ```

---

## Workflow B: Curating Liked Notes (赞过整理 / 淘金转入专辑)

Xiaohongshu App has no "like folders". Mining likes finds high-value `liked_only` notes and promotes them via `collect -> move` into albums.

1. **Fetch & cross-check**:
   ```bash
   xhs-vault likes --max-pages 20 --out /tmp/xhs_likes.json --json
   xhs-vault likes --incremental --out /tmp/xhs_likes_inc.json --json
   ```
2. **3-Layer High-Value Judging Rubric**:
   - **Layer 1 (Personal Value Axis)**: Prioritize notes aligning with the user's existing practical/knowledge albums; pure entertainment/gossip/memes default to Skip.
   - **Layer 2 (Reusability & `inspect`)**: Recommend tutorials, frameworks, curated lists, guides, and deep write-ups. For ambiguous/clickbait/empty titles, DO NOT guess — call `xhs-vault inspect <note_id> --xsec-token <token> --json` serially to read full `desc` and `tags`.
   - **Layer 3 (3-Tier Confirmation)**: Present candidates in **Tier 1 (强烈推荐转入)**, **Tier 2 (待挑拣)**, and **Tier 3 (默认跳过，不动原赞)** before writing a `promote_likes` plan.
3. **Execute confirmed plan**: `xhs-vault apply /tmp/xhs_likes_plan.json --dry-run` then `--delay 2.5 --verify`.

---

## Workflow C: Full Offline Archival (全量离线归档：正文 + 多图 + 实况 + 视频 + 评论)

Use `xhs-vault export` when the user wants a permanent local backup (Obsidian / Notion / local AI knowledge base / anti-deletion archive).

1. **Always `--dry-run` first** to confirm scope and count.
2. **Run with safe pacing (`--delay >= 2.0`)**:
   ```bash
   xhs-vault export --board "美食清单" --out ./xhs_archive --dry-run --json
   xhs-vault export --board "美食清单" --out ./xhs_archive --with-comments --delay 2.0 --json
   xhs-vault export --all-boards --include-uncategorized --out ./xhs_archive --delay 2.0 --json
   xhs-vault export --from-snapshot /tmp/xhs_inventory.json --out ./xhs_archive --delay 2.0 --json
   ```
3. **Incremental resume**: Each note updates `<out>/.export_index.json` and rebuilds `<out>/INDEX.md` + `<out>/<album>/INDEX.md`. Re-running the same command skips already-archived notes automatically (pass `--force` to overwrite).

---

## Workflow D: Group Chat & DM Read-Only Digests (群聊 / 私信只读总结与干货打捞)

Use `xhs-vault chat` when the user wants to catch up on noisy group chats without scrolling, summarize recent discussions, search past chats, extract shared Xiaohongshu note cards, or archive chat transcripts locally.

1. **Locate target group or DM**:
   ```bash
   xhs-vault chat groups --json
   xhs-vault chat groups --search "关键词" --json
   xhs-vault chat dms --search "好友昵称" --json
   ```
2. **Read & distill** (supports `--incremental`, `--since`, `--search`, `--notes-only`, `--dm`):
   ```bash
   xhs-vault chat history <group_id_or_name> --limit 100 --json
   xhs-vault chat history <group_id_or_name> --since 2026-12-20 --limit 300 --json
   xhs-vault chat history <group_id_or_name> --incremental --json
   xhs-vault chat history <group_id_or_name> --limit 300 --notes-only --json
   xhs-vault chat history <dm_user_id_or_nickname> --dm --limit 100 --json
   ```
3. **Export Markdown transcript + `shared_notes.md`**:
   ```bash
   xhs-vault chat export <group_id_or_name> --out ./xhs_chat_archive --limit 300 --json
   xhs-vault chat export <group_id_or_name> --incremental --download-images --out ./xhs_chat_archive --json
   ```
4. **Cross-workflow synergy**: Shared Xiaohongshu notes extracted via `chat history --notes-only` can be inspected with `xhs-vault inspect`, saved into an album via `xhs-vault move <album> <note_id> --collect-first`, or archived locally via `xhs-vault export --note <note_id>` upon user confirmation!

---

## Command Reference

| Command | Description | Example |
|---|---|---|
| `xhs-vault login` | Auth via browser, `--from-stdin`, or `--cookie-file` | `pbpaste \| xhs-vault login --from-stdin` |
| `xhs-vault status` / `logout` | Check session / clear `~/.xhs-vault/cookies.json` | `xhs-vault status --json` |
| `xhs-vault list` / `info` / `notes` | Browse albums and notes inside an album | `xhs-vault list --json` |
| `xhs-vault inventory` / `likes` | Snapshot favorites or likes (`--incremental`) | `xhs-vault likes --incremental --json` |
| `xhs-vault inspect <note_id>` | Read note full `desc`, `tags`, and like/collect status | `xhs-vault inspect <nid> --xsec-token <tok> --json` |
| `xhs-vault create` / `update` / `delete` | Manage albums (max 12 chars, private by default) | `xhs-vault create "AI工具" --private` |
| `xhs-vault move` / `apply` / `rollback` | Move notes, run checkpointed plans, or undo in LIFO order | `xhs-vault rollback plan.state.json --dry-run` |
| `xhs-vault export` | Offline backup: Markdown, images, Live Photos, HD MP4, comments | `xhs-vault export --board 美食清单 --out ./archive` |
| `xhs-vault chat groups` / `dms` | List group chats or 1-to-1 DM conversations (read-only) | `xhs-vault chat groups --search "AI" --json` |
| `xhs-vault chat history <ref>` | Read/search/mine notes in group or `--dm` (`--incremental`) | `xhs-vault chat history <gid> --incremental --json` |
| `xhs-vault chat export <ref>` | Export `transcript.md`, `messages.json`, `shared_notes.md` | `xhs-vault chat export <gid> --out ./chat_archive` |

---

## Plan JSON Schema (`apply`)

```json
{
  "create_boards": [
    {"name": "AI工具", "desc": "Agent与效率工具", "privacy": 1}
  ],
  "moves": [
    {
      "note_id": "000000000000000000000001",
      "title": "未归类收藏示例",
      "target_board": "AI工具"
    },
    {
      "note_id": "000000000000000000000002",
      "title": "跨专辑原子移动示例",
      "source_board": "111111111111111111111111",
      "target_board": "222222222222222222222222"
    }
  ],
  "promote_likes": [
    {
      "note_id": "000000000000000000000004",
      "title": "高价值赞过转收藏并入专辑示例",
      "target_board": "AI工具"
    }
  ],
  "unfavorites": [
    {"note_id": "000000000000000000000003", "title": "已过期活动贴"}
  ],
  "unlikes": [
    {"note_id": "000000000000000000000005", "title": "确认取消点赞示例"}
  ]
}
```

## Safety Guardrails

- **Never parallelize API requests.** Keep `--delay >= 2.0` for batch writes/exports and default `>= 1.0s` pacing for reads.
- **Atomic cross-album move**: Always include `source_board_id` when moving an already-categorized note. Send one `note_id` per request.
- **Strictly read-only IM**: Never add or call send/delete/read-receipt IM endpoints.
- **On `verification_required` (`461`/`471`) or `ip_blocked`**: Stop immediately (progress is persisted), let the user verify in browser, then resume.
- **Privacy**: Never echo raw cookies in chat or commit `cookies.json`, `watermark.json`, inventory snapshots, or chat transcripts to version control.
