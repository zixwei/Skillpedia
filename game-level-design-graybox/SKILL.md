---
name: game-level-design-graybox
description: Plan level layouts, player sightlines, pacing beats, grayboxing, affordances, and navigation readability before art production. 레벨 디자인, 동선 가독성, 시선 유도(sightlines), 페이싱, 그레이박싱, 어포던스 설계 및 점검 시 사용합니다.
---

# Game Level Design & Graybox / 레벨 디자인·그레이박스

Use this skill when blocking out a new stage, fixing players getting lost, or tuning tension-and-release pacing before committing to final 3D/2D art.

## When to Use / 언제 쓰나요
- Designing a playable blockout/graybox layout with clear goals and landmarks.
- Diagnosing dead ends, confusing doors, or flat combat pacing.
- Checking player scale, jump gaps, cover heights, and sightlines.

## Workflow / 작업 절차

### 1. Define Goal, Landmark & Golden Path / 목표·랜드마크·황금 동선
- Establish **1 unmistakable visual landmark** visible from spawn (tower, light shaft, archway, glowing exit).
- Trace the primary golden path plus optional risk-reward side branches.
- Enforce **affordance consistency**: climbable ledges, breakable crates, and hazards share uniform colors/materials across the entire level.

### 2. Map Pacing Beats / 긴장-이완 페이싱 곡선
Alternate intensity rather than stacking nonstop fights:
- **Teach (안전 학습)**: Introduce 1 mechanic or hazard with low failure cost.
- **Test (응용)**: Combine with movement or light pressure.
- **Twist (변주)**: Raise stakes or invert expectations.
- **Breather (휴식·보상)**: Quiet space for loot, sightline reset, and narrative beat.

### 3. Lock Metric Constants / 스케일 기준표 고정
Keep one metrics doc for player height, max jump horizontal/vertical reach, doorway width, cover height, and camera clearance. Build graybox blocks strictly from multiples of those metrics.

### 4. Playtest for Wayfinding Without Arrows / 안내문 없는 길찾기 검증
- Watch where first-time testers pause > 5 seconds or backtrack unintentionally.
- Fix orientation using **lighting, framing, leading lines, and elevation** before resorting to giant UI waypoints.

## QA Checklist / 완료 체크리스트
- [ ] Spawn frame shows the next objective or guiding landmark immediately.
- [ ] Primary path vs optional reward branches have distinct silhouette/lighting cues.
- [ ] All gaps, ledges, doors, and cover match locked player movement metrics.
- [ ] Pacing alternates tension and breather spaces cleanly.
- [ ] Zero invisible walls where paths look visually traversable.

## Copy-Paste Prompts / 그대로 복사해 쓰는 프롬프트
- **EN**: `Use game-level-design-graybox to lay out a 4-beat graybox arena with spawn sightlines, metrics table, and risk-reward flank routes.`
- **KO**: `game-level-design-graybox로 스폰 시선 유도, 스케일 기준표, 4비트 페이싱이 들어간 그레이박스 레벨 구조를 짜줘.`
