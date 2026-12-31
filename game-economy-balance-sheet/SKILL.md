---
name: game-economy-balance-sheet
description: Model game progression curves, currency sources and sinks, drop tables, upgrade costs, and inflation safeguards in a clean balance sheet. 게임 경제 밸런싱, 성장 곡선, 재화 획득·소모(소스/싱크), 드랍 확률표, 인플레이션 방지 검증 시 사용합니다.
---

# Game Economy & Balance Sheet / 경제·밸런스·성장 곡선

Use this skill when designing XP/upgrade curves, crafting costs, loot drop tables, or diagnosing why players run out of currency or max out too fast.

## When to Use / 언제 쓰나요
- Balancing early/mid/late progression pacing without sudden grind walls.
- Ensuring every earned resource has meaningful ongoing sinks.
- Auditing drop rates, pity timers, and upgrade ROI transparency.

## Workflow / 작업 절차

### 1. Map Sources & Sinks / 획득처(Source)·소모처(Sink) 표
List every currency/material and trace its flow:
- **Sources**: Combat drops, quest rewards, daily bonuses, salvage/sell.
- **Sinks**: Upgrades, consumables, repairs, crafting, cosmetics, rerolls.
- Flag any currency that has **no late-game sink** (causes runaway hoarding/inflation).

### 2. Build Progression Time Targets / 구간별 목표 시간 설정
Anchor formulas to real play time, not arbitrary big numbers:
- First meaningful upgrade: within `3–5 min` (hook).
- Core build milestone: `20–40 min`.
- Mid-game wall check: verify each tier increases cost smoothly vs income growth.

### 3. Audit Loot & Variance / 드랍 테이블·운 편차 점검
- Ensure drop probabilities in each pool sum cleanly to `100%` (or explicit weights).
- Add bad-luck protection (pity counter or deterministic token exchange) for critical progression items.
- Separate **cosmetic/bonus rarity** from mandatory power gates.

### 4. Sanity-Check Extremes / 극단값 시뮬레이션
Simulate 3 player profiles:
1. **Optimal/speedrunner**: Can they break the economy in 10 minutes via infinite loop/flip?
2. **Average player**: Does progression feel steady with small choices?
3. **Unlucky/casual player**: Is progress blocked by RNG or punitive repair costs?

## QA Checklist / 완료 체크리스트
- [ ] Every currency has both active sources and meaningful late-game sinks.
- [ ] Upgrade costs and income growth are anchored to real play-time targets.
- [ ] Drop tables sum cleanly and protect against extreme bad-luck streaks.
- [ ] Infinite buy-sell / salvage loops checked and blocked.
- [ ] All tuning constants live in one data table (JSON/CSV), not scattered in code.

## Copy-Paste Prompts / 그대로 복사해 쓰는 프롬프트
- **EN**: `Use game-economy-balance-sheet to design a 10-tier upgrade curve, source/sink table, and check for infinite currency exploits.`
- **KO**: `game-economy-balance-sheet로 10단계 강화 곡선, 재화 획득·소모표, 무한 재화 버그 위험을 점검해줘.`
