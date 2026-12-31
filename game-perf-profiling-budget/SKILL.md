---
name: game-perf-profiling-budget
description: Profile and optimize game frame budgets (16.6ms/8.3ms), draw calls, GC allocation spikes, shader/overdraw costs, and memory leaks against a minimum-spec baseline. 게임 성능 프로파일링(프레임 예산 16.6ms/8.3ms, 드로우콜·GC 스파이크, 오버드로우, 메모리 누수, 최저사양 기준선 점검) 시 사용합니다.
---

# Game Performance Profiling & Budget / 성능 프로파일링·프레임 예산

Use this skill when diagnosing stutter, low FPS, periodic garbage-collection hitches, memory growth, or slow startup loads.

## When to Use / 언제 쓰나요
- Breaking down where every millisecond of a frame actually goes (CPU vs GPU).
- Eliminating micro-stutters from per-frame allocations or shader compilation.
- Setting repeatable before/after benchmarks on minimum target hardware.

## Workflow / 작업 절차

### 1. Measure Before Changing Code / 먼저 측정부터
Pick a repeatable **worst-case stress scene** (busiest combat + particles + UI) and record:
- **Frame time p50 / p95 / p99** (`≤ 16.6 ms` for 60fps; `≤ 8.3 ms` for 120fps).
- **CPU vs GPU bottleneck**, **draw calls / batches**, **triangle count**, **texture/VRAM & JS heap**.
- Never guess optimizations without baseline numbers saved first.

### 2. Hunt the 4 Usual Culprits / 흔한 병목 4대장 추적
1. **GC / Allocation spikes**: object/vector/array creation inside `update()` or `requestAnimationFrame()` → switch to object pools and pre-allocated scratch buffers.
2. **Draw-call bloat**: unbatched props/UI icons → atlas textures, instanced meshes, merge static chunks.
3. **Fill-rate / Overdraw**: stacked full-screen transparent fog/blur/particles → trim layers, lower offscreen resolution scale.
4. **First-use hitches**: lazy texture decoding or shader compilation → pre-warm shaders and load assets during transitions.

### 3. Check Memory Leaks Across Restarts / 재시작 누수 점검
- Play a stage, exit to title, and restart **5× in a row**.
- Compare heap/VRAM after round 1 vs round 5 — steady growth indicates unremoved event listeners, timers, textures, or geometries.

### 4. Re-Benchmark After Every Fix / 수정 후 전후 비교
Keep a compact before/after table and revert any "optimization" that adds complexity without measurable p95 gain.

## QA Checklist / 완료 체크리스트
- [ ] Baseline captured on minimum target hardware using worst-case stress scene.
- [ ] `p50 / p95 / p99` frame times checked (not average FPS alone).
- [ ] Zero per-frame heap allocations inside hot loops; object pooling used for bursts.
- [ ] 5× restart leak check confirms flat memory and clean resource disposal.
- [ ] Before/after metrics recorded for every optimization kept.

## Copy-Paste Prompts / 그대로 복사해 쓰는 프롬프트
- **EN**: `Use game-perf-profiling-budget to build our 60fps frame-budget table, hunt GC spikes, and set up a 5x-restart memory leak check.`
- **KO**: `game-perf-profiling-budget으로 60fps 프레임 예산표, GC 스파이크 점검, 5회 재시작 메모리 누수 테스트를 잡아줘.`
