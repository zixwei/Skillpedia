---
name: game-combat-feel-qa
description: Audit and improve game combat readability, enemy telegraphs, hitbox/hurtbox alignment, hitstop/impact juice, sound cues, and combat QA scorecards. 전투 가독성, 적 공격 예고(텔레그래프), 히트박스/허트박스, 타격감(히트스톱·쉐이크·사운드), 전투 시험 점수표 및 QA 점검 시 사용합니다.
---

# Game Combat Feel & QA / 전투 가독성·타격감·점수표 QA

Use this skill when designing melee/ranged combat, tuning enemy attacks, or diagnosing why fights feel unfair, muddy, or weak.

## When to Use / 언제 쓰나요
- Making enemy attacks readable before impact without cluttering the screen.
- Tuning hitstop, camera shake, knockback, VFX flashes, and SFX layering.
- Running a structured combat QA scorecard before milestone sign-off.

## Workflow / 작업 절차

### 1. Break Every Attack into 4 Timed Phases / 공격 4단계 타이밍표
Define exact frames or milliseconds for every player and enemy move:
- **Anticipation / Telegraph (예고)**: Clear silhouette pose + optional audio cue so players can react.
- **Active (판정 활성)**: Exact window the hitbox exists; must match the visible weapon trail.
- **Hit / Contact (적중 피드백)**: Hitstop (`40–100 ms` typical), hit-flash, directional knockback, spark burst, layered SFX.
- **Recovery (후딜레이)**: Clear punish/cancel window distinguishing safe vs risky moves.

### 2. Visual & Audio Readability Rules / 가독성 원칙
- **Figure–ground separation**: Attacks and dangerous zones use distinct high-contrast hues not repeated in floor props.
- **Telegraph honesty**: Unblockable/heavy attacks have unmistakably longer windup + unique sound/color cue (avoid color-only cues for colorblind accessibility).
- **Audio hierarchy**: Mute or duck ambient beds during critical parry/dodge tells.

### 3. Hitbox & Fairness Audit / 히트박스 공정성 점검
- Player **hurtbox** should be slightly forgiving (never wider than the visible torso/silhouette).
- Attack **hitboxes** must start when the swing arc visually enters range and end before follow-through drops.
- Test edge cases: corner pinning, elevation differences, simultaneous trades, dodge i-frames vs lingering projectiles.

### 4. Combat QA Scorecard / 전투 시험 점수표 (각 1~5점)

| Criterion (항목) | Pass Threshold | What to Verify |
|---|---:|---|
| Telegraph Clarity (예고 가독성) | ≥ 4 | First-time player reads danger without pausing |
| Hitbox Honesty (판정 일치) | ≥ 4 | Zero phantom hits or clear whiffs through bodies |
| Impact Feel (타격감) | ≥ 4 | Hitstop + flash + knockback + SFX land on same frame |
| Input Responsiveness (조작 반응) | ≥ 4 | Buffer/cancel windows prevent eaten dodge/attack inputs |
| Fairness & Recovery (공정성) | ≥ 4 | No unavoidable stun-locks or camera-blind cheap shots |

## QA Checklist / 완료 체크리스트
- [ ] Every attack documents Anticipation / Active / Hit / Recovery timing.
- [ ] Active hitbox matches the visible arc/projectile frame by frame.
- [ ] Danger cues combine silhouette/motion + audio + shape/color (accessible).
- [ ] Hitstop, flash, knockback, and SFX fire together without audio clipping.
- [ ] Scorecard covers edge cases (corners, multi-enemy overlap, high/low ground).

## Copy-Paste Prompts / 그대로 복사해 쓰는 프롬프트
- **EN**: `Use game-combat-feel-qa to audit our melee enemy attack phases, hitbox honesty, and output a 5-item combat QA scorecard.`
- **KO**: `game-combat-feel-qa로 근접 적의 공격 4단계 타이밍과 히트박스 일치 여부를 점검하고 5항목 전투 QA 점수표를 만들어줘.`
