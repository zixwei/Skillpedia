---
name: game-design-loop
description: Design and tune core game loops, controls feel (coyote time, input buffer, hitstop), difficulty curves, and hypothesis-driven playtest plans. 게임 핵심 루프, 조작감(코요테 타임·입력 버퍼·히트스톱), 난이도 곡선, 플레이테스트 실험 설계 시 사용합니다.
---

# Game Design Loop / 게임 설계·조작감·플레이테스트 루프

Use this skill when designing a new gameplay loop, fixing sluggish or unfair controls, balancing difficulty, or planning a focused playtest.

## When to Use / 언제 쓰나요
- Defining a 30-second core loop and 5-minute progression loop.
- Fixing floaty jumps, missed inputs, or unresponsive movement/actions.
- Replacing guesswork with structured playtest hypotheses.

## Workflow / 작업 절차

### 1. Define the Core Loop / 핵심 루프 3단계 정리
Write one sentence for each layer before tuning numbers:
- **Action (행동)**: What the player presses every 1–3 seconds.
- **Feedback (피드백)**: Immediate visual, audio, and timing response (< 100 ms).
- **Goal & Risk (목표·위험)**: What reward is earned and what mistake costs progress.

### 2. Separate Facts from Proposals / 사실과 가설 분리
- List what was **observed** in play (e.g., "Players fall off ledges while pressing jump late").
- List the **single variable** you propose to change (e.g., coyote time `80 ms → 130 ms`).
- Keep other physics constants fixed so the test actually measures the change.

### 3. Game Feel Starter Knobs / 조작감 기본 점검 변수
- **Coyote time (코요테 타임)**: Grace period after leaving a ledge (typical start: `80–140 ms`).
- **Input buffer (입력 버퍼)**: Queued button press before landing/recovery ends (typical start: `80–150 ms`).
- **Variable jump height (가변 점프)**: Release cuts upward velocity for tight platform control.
- **Hitstop / recovery cancel (히트스톱·캔슬)**: Brief pause or dodge cancel window for crisp agency.

### 4. Difficulty & Onboarding Check / 난이도·온보딩 점검
- Introduce **one new verb or hazard** in a safe space before combining it with pressure.
- Check both extremes: first-time player completion time vs. repeat player flow state.
- Ensure every failure teaches what went wrong visually without requiring a wall of text.

### 5. Build a Playtest Sheet / 플레이테스트 시트 작성
Include a compact table before testing:

| Hypothesis (가설) | Variable Changed (변경 변수) | Fixed Conditions (고정 조건) | Metric to Watch (관찰 지표) | Pass Criteria (통과 기준) |
|---|---|---|---|---|
| Late ledge jumps feel fair | Coyote time: `80ms → 130ms` | Gravity, speed, level geometry | Missed jump rate & accidental jumps | Misses drop ≥30% without unintended hops |

## QA Checklist / 완료 체크리스트
- [ ] Core loop explained in ≤ 3 clear sentences.
- [ ] Controls feel constants are exposed in a single config object/table.
- [ ] Only one major feel variable changes per playtest round.
- [ ] Unintended side effects (double-trigger, accidental skips) are explicitly monitored.
- [ ] Never report predicted test outcomes as observed player data.

## Copy-Paste Prompts / 그대로 복사해 쓰는 프롬프트
- **EN**: `Use game-design-loop to define our 30-second core loop and design a playtest sheet comparing coyote time at 80ms vs 130ms.`
- **KO**: `game-design-loop로 우리 게임의 30초 핵심 루프를 정리하고, 코요테 타임 80ms vs 130ms 비교 플레이테스트 시트를 짜줘.`
