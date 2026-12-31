---
name: game-visual-critic-loop
description: Improve 3D, 2D, and web-game visuals iteratively using a target-reference rubric, live screenshot capture, independent critique, and scored refinement passes. 목표 시안 비교와 스크린샷 기반 비평 루프로 게임·3D·웹 그래픽 완성도를 반복 개선할 때 사용합니다.
---

# Game Visual Critic Loop / 목표 시안 기반 그래픽 비평 루프

Use this skill when a scene, level, or web-game frame looks flat, cluttered, or inconsistent and needs disciplined visual iteration rather than random tweaking.

## When to Use / 언제 쓰나요
- Matching a target art direction, mood board, or concept screenshot.
- Running repeated "build → capture → critique → fix" cycles on Three.js, WebGL, Unity, Unreal, or 2D builds.
- Preventing blind code edits without visually inspecting rendered output.

## Workflow / 작업 절차

### 1. Lock the Target Reference / 목표 기준 잠금
Before editing rendering code, establish **1 target image** (concept art, reference screenshot, or generated target stored in `.visual-loop/target.png`) and write a 5-point rubric:
1. **Silhouette & Composition (실루엣·구도)**: Hero read, framing, depth separation.
2. **Lighting & Contrast (조명·명암)**: Key/fill/rim hierarchy, focal light pool, shadow grounding.
3. **Color Palette & Mood (배색·분위기)**: Dominant/secondary/accent balance (60-30-10 rule).
4. **Material & Texture Detail (재질·질감)**: Roughness contrast, crisp scale, no plastic sheen.
5. **UI / Gameplay Readability (플레이 가독성)**: Player, threats, and interactive props stand out cleanly.

### 2. Capture Deterministically / 동일 조건 캡처
- Always capture the **same camera angle, resolution, and time-of-day/state** into `.visual-loop/pass-XX.png`.
- Wait for textures, shaders, and fonts to finish loading before taking the screenshot.
- Keep a side-by-side comparison mentally or via a simple contact sheet (`target` vs `current`).

### 3. Run an Independent Critic Pass / 냉정한 비평 통과
Switch perspective (or invoke a separate reviewer subagent) and score each rubric item `1–10`.
- Report **maximum 3 highest-impact visual defects** per pass — never list 20 micro-tweaks at once.
- Format every defect as: **What is wrong → Where in frame → Concrete fix**.

### 4. Apply Focused Edits & Re-Capture / 수정 후 재캡처
- Fix only the top 3 defects in the current pass.
- Re-capture immediately and verify each defect improved without causing regressions (e.g., blown highlights or frame-time spikes).
- Stop when average score ≥ `8.5/10`, no item < `7/10`, or max pass budget (typically `3–5` rounds) is reached.

## Pass Log Template / 회차별 기록 표

| Pass | Composition | Lighting | Palette | Material | Readability | Avg | Top 3 Fixes Applied |
|---|---:|---:|---:|---:|---:|---:|---|
| 01 | 6 | 4 | 6 | 5 | 7 | 5.6 | Added rim light, grounded contact shadows, lowered fog washout |

## QA Checklist / 완료 체크리스트
- [ ] Target reference and fixed camera angle are documented.
- [ ] Every pass saves a fresh screenshot (no unverified blind edits).
- [ ] At most 3 prioritized visual fixes per iteration.
- [ ] Final frame passes both visual mood and gameplay readability checks.
- [ ] No regressions in framerate or memory after lighting/shader changes.

## Copy-Paste Prompts / 그대로 복사해 쓰는 프롬프트
- **EN**: `Use game-visual-critic-loop to score our current scene against the target reference and run 3 focused screenshot-and-fix passes.`
- **KO**: `game-visual-critic-loop로 목표 레퍼런스 대비 현재 씬을 점수 매기고, 스크린샷 비평과 수정을 3회 반복해줘.`
