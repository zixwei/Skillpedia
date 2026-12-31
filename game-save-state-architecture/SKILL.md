---
name: game-save-state-architecture
description: Design versioned save schemas, atomic writes, corruption recovery, schema migrations, and cloud-sync conflict resolution for reliable game saves. 게임 세이브 구조 설계(버전 관리 스키마, 원자적 쓰기, 손상 복구, 마이그레이션 테스트, 클라우드 충돌 처리) 시 사용합니다.
---

# Game Save State Architecture / 세이브·저장 안정성 설계

Use this skill when designing local or cloud save systems so player progress never disappears after updates, crashes, or force-quits.

## When to Use / 언제 쓰나요
- Structuring clean JSON/binary save payloads that survive future patches.
- Preventing half-written corrupted saves when a player quits or loses power mid-save.
- Handling multi-device cloud-save conflicts predictably.

## Workflow / 작업 절차

### 1. Keep Save Data Minimal & Versioned / 최소 저장·버전 명시
- Include explicit `schemaVersion` (integer) and `savedAt` (UTC ISO/epoch) at the root.
- Store **canonical state IDs** (`item_id`, `quest_stage`, `unlocked_flags`), never transient physics caches, UI handles, or engine object pointers.
- Separate **user settings** (resolution, volume, bindings) from **slot progress** so resetting a run keeps preferences intact.

### 2. Atomic Write + Rolling Backup / 원자적 쓰기·백업
Never overwrite the primary save file directly:
1. Serialize and validate payload in memory (plus optional checksum).
2. Write to a temporary file (`save.tmp`).
3. Flush/sync to disk.
4. Rotate previous valid file to `save.bak` and atomically rename `save.tmp → save.json`.
- For web (`localStorage`/IndexedDB): wrap in `try/catch` for quota errors and verify read-back.

### 3. Write Explicit Migrations / 스키마 마이그레이션
Maintain deterministic upgrade functions (`v1 → v2 → v3`) run sequentially on load:
- New fields always receive safe defaults.
- Renamed/removed IDs map cleanly instead of crashing or deleting inventory.
- Keep **real sample fixtures** from older versions and test loading them on every release.

### 4. Recovery & Conflict UX / 손상 복구·클라우드 충돌
- If primary save fails parsing/checksum: automatically try `save.bak` and inform the player clearly (never silently wipe progress!).
- For cloud conflicts: compare play-time/progress/timestamp and offer a clear choice — avoid blind overwrites.

## QA Checklist / 완료 체크리스트
- [ ] Root payload includes `schemaVersion` and separates settings from progress.
- [ ] Atomic write (`tmp → bak → live`) protects against crash mid-save.
- [ ] Sequential migrations upgrade older fixture saves cleanly with defaults.
- [ ] Corrupt primary save falls back to backup without silently wiping data.
- [ ] Tested force-quit immediately during autosave and quota-full failure path.

## Copy-Paste Prompts / 그대로 복사해 쓰는 프롬프트
- **EN**: `Use game-save-state-architecture to design a versioned save schema, atomic backup writer, and v1->v2 migration tests.`
- **KO**: `game-save-state-architecture로 버전 관리 세이브 스키마, 원자적 백업 저장, v1→v2 마이그레이션 테스트를 설계해줘.`
