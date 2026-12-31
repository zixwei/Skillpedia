---
name: game-physics-collision-tuning
description: Configure fixed-timestep simulation, collision layer matrices, swept casts to prevent tunneling, slopes/steps handling, and ragdoll/physics stability QA. 게임 물리·충돌 튜닝(고정 타임스텝, 터널링 방지, 충돌 레이어 매트릭스, 경사면/계단 처리, 물리 안정성 QA) 시 사용합니다.
---

# Game Physics & Collision Tuning / 물리·충돌·안정성 튜닝

Use this skill when fast projectiles pass through walls, characters snag on tile seams/stairs, or physics jitter breaks gameplay consistency.

## When to Use / 언제 쓰나요
- Making physics behave identically on `60 Hz`, `120 Hz`, and variable laptop monitors.
- Preventing high-speed bullets, dashes, or balls from tunneling through thin colliders.
- Untangling messy collision tags into a clean, explicit layer matrix.

## Workflow / 작업 절차

### 1. Fixed Timestep + Interpolation / 고정 타임스텝 분리
- Run simulation updates at a fixed step (e.g., `1/60 s` or `1/50 s`) with an accumulator.
- Clamp max frame delta (`dt <= 0.05 s`) to avoid "spiral of death" after tab switches or hitches.
- Interpolate visual transforms between previous and current physics ticks for silky rendering on high-refresh screens.

### 2. Build the Collision Layer Matrix / 충돌 레이어 매트릭스
Explicitly declare which layers interact (and disable everything else for speed & clarity):
- Example layers: `World`, `Player`, `Enemy`, `PlayerAttack`, `EnemyAttack`, `Trigger`, `Debris`.
- Keep **visual debris** completely isolated from player/projectile collision so scraps never block movement.

### 3. Stop Tunneling & Seam Snagging / 터널링·이음새 걸림 방지
- For fast objects (bullets, dashes, pinballs): enable **Continuous Collision Detection (CCD)** or perform a **swept ray/capsule cast** from `prevPos → nextPos`.
- Merge adjacent floor boxes into composite/edge shapes or use rounded capsule bottoms so characters glide smoothly over tile seams.
- Define explicit **max walkable slope angle** and **step-up height** (separate stairs from walls).

### 4. Determinism & Stability Tests / 극단 상황 안정성 테스트
Test edge cases intentionally:
- Falling at terminal velocity onto a 1-unit thin platform.
- Rapidly smashing into a concave corner while dashing.
- Stacking 20 rigid bodies and confirming they sleep cleanly without exploding.

## QA Checklist / 완료 체크리스트
- [ ] Fixed timestep accumulator with `dt` clamp and render interpolation verified.
- [ ] Collision layer matrix documented with unnecessary pairs disabled.
- [ ] Fast projectiles/dashes use CCD or swept casts (zero tunneling).
- [ ] Slopes, steps, and tile seams tested without snagging or unintended launch.
- [ ] Idle stacked bodies settle/sleep smoothly with zero jitter explosions.

## Copy-Paste Prompts / 그대로 복사해 쓰는 프롬프트
- **EN**: `Use game-physics-collision-tuning to build our collision layer matrix, fix bullet tunneling with swept casts, and verify slope handling.`
- **KO**: `game-physics-collision-tuning으로 충돌 레이어 매트릭스를 정리하고, 고속 투사체 터널링 방지와 경사면 처리 규칙을 잡아줘.`
