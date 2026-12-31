---
name: game-procedural-gen-rules
description: Design seeded procedural generation with constraint rules, guaranteed solvability checks, pacing variety, and anti-repetition controls. 시드 기반 절차적 생성(프로시저럴), 방/지형 제약조건, 클리어 가능성(solvability) 검증, 반복감 방지 설계 시 사용합니다.
---

# Game Procedural Generation Rules / 절차적 생성·시드·검증 규칙

Use this skill when generating dungeons, maps, waves, loot, or props procedurally so every seed stays fair, playable, and varied.

## When to Use / 언제 쓰나요
- Making procedural runs reproducible via explicit seeds for debugging/sharing.
- Guaranteeing every generated map is solvable without unreachable exits or soft-locks.
- Avoiding bland "random soup" layouts that all feel identical.

## Workflow / 작업 절차

### 1. Enforce Deterministic Seeded RNG / 결정론적 시드 고정
- Never scatter global `Math.random()` across gameplay logic.
- Pass an explicit **seeded PRNG** instance per subsystem (layout, props, enemies, loot) so adding a decorative prop never changes room topology.
- Log the active seed on screen in dev builds and inside crash/bug reports.

### 2. Separate Topology from Decoration / 구조와 장식 분리
1. **Macro Graph**: Start → key rooms → lock/key beats → boss/exit.
2. **Spatial Placement**: Non-overlapping rooms/chunks with valid connector sockets.
3. **Gameplay Entities**: Enemies, cover, pickups obeying minimum spacing rules.
4. **Dressing Pass**: Props, decals, foliage that never block walkways or sightlines.

### 3. Build Automated Solvability Checks / 자동 클리어 가능 검증
Run a fast headless validator on every generated seed:
- Flood-fill / BFS confirms **Start → Key → Exit** connectivity.
- Jump/climb reachability matches player movement metrics.
- Resource floor guarantees player receives minimum healing/ammo/currency.
- On failure: **retry with incremented salt** up to `N` attempts, then fall back to a vetted template.

### 4. Fight Repetition with Weight & Cooldowns / 반복감 방지 규칙
- Track recent room/biome/wave archetypes and down-weight repeats (deck/bag draw instead of pure uniform random).
- Anchor procedural chunks with **hand-crafted signature rooms** so runs stay memorable.

## QA Checklist / 완료 체크리스트
- [ ] Single explicit seeded PRNG produces 100% reproducible layouts.
- [ ] Macro layout separated from decorative prop placement.
- [ ] Automated validator checks connectivity, reachability, and resource floor across 100+ seeds.
- [ ] Retry cap + safe fallback layout exists if generation fails constraints.
- [ ] Bag/cooldown weighting prevents back-to-back duplicate rooms/events.

## Copy-Paste Prompts / 그대로 복사해 쓰는 프롬프트
- **EN**: `Use game-procedural-gen-rules to design a seeded dungeon generator with a BFS solvability validator and 100-seed smoke test.`
- **KO**: `game-procedural-gen-rules로 시드 기반 던전 생성 구조와 BFS 클리어 가능 검증기, 100시드 테스트 계획을 짜줘.`
