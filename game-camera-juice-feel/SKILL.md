---
name: game-camera-juice-feel
description: Tune game camera smoothing, lookahead, deadzones, trauma-based screen shake, FOV punch, collision avoidance, and motion-sickness safety. 게임 카메라 추적 스무딩, 룩어헤드, 데드존, 트라우마 기반 쉐이크, FOV 펀치, 멀미 방지 안전 기준 설계 시 사용합니다.
---

# Game Camera Juice & Feel / 게임 카메라·연출·멀미 방지

Use this skill when building 2D/3D follow cameras, fixing jittery tracking, tuning impact shake, or preventing camera clipping and motion sickness.

## When to Use / 언제 쓰나요
- Making 2D platformer or top-down cameras show what lies ahead (lookahead).
- Fixing 3D cameras clipping behind walls or spinning violently in corners.
- Adding punchy impact shake and FOV shifts with safe user toggles.

## Workflow / 작업 절차

### 1. Frame What Matters / 시야 확보·데드존·룩어헤드
- Use a **frame-rate independent damp/lerp** (`1 - Math.exp(-speed * dt)`), never raw `lerp(a, b, 0.1)`.
- Add a small **deadzone** so micro-adjustments/idle sway do not jitter the whole screen.
- Apply gentle **lookahead** in movement or aim direction so hazards appear before collision.

### 2. Trauma-Based Screen Shake / 트라우마 기반 쉐이크
Replace random offset jitter with a decaying **trauma scalar** (`0.0 → 1.0`):
- `shake = trauma * trauma` (subtle on small hits, punchy on big hits).
- Decay trauma smoothly every frame; cap max displacement and rotation tightly.
- Combine **directional kick** (away from blast/impact) for crisp readability.

### 3. Collision & Occlusion Safety / 벽 끼임·시야 가림 방지
- Cast a short sphere/ray from pivot to camera to pull forward smoothly before entering walls.
- Fade or dither thin foreground pillars/roofs blocking the player silhouette.
- Prevent abrupt snaps by clamping max zoom-in distance near narrow doorways.

### 4. Motion-Sickness & Accessibility Guardrails / 멀미 방지
- Provide **Camera Shake intensity (`0–100%`)** and **FOV / Motion Blur toggle** in Settings.
- Keep head-bob subtle or opt-out by default in first-person games.
- Keep horizon level during normal traversal; avoid uncommanded roll tilts.

## QA Checklist / 완료 체크리스트
- [ ] Camera smoothing is frame-rate independent across `30/60/120 Hz`.
- [ ] Lookahead and deadzone reveal upcoming threats without micro-jitter.
- [ ] Trauma shake uses capped amplitude and has a Settings slider (`0–100%`).
- [ ] 3D camera pulls smoothly out of walls without obscuring player silhouette.
- [ ] Tested corner fights, rapid dashes, and tight corridors for disorientation.

## Copy-Paste Prompts / 그대로 복사해 쓰는 프롬프트
- **EN**: `Use game-camera-juice-feel to replace our naive lerp camera with frame-rate-independent damping, lookahead, and trauma-based shake.`
- **KO**: `game-camera-juice-feel로 프레임 독립 감쇠, 룩어헤드, 트라우마 기반 쉐이크(설정 조절 포함) 카메라를 설계해줘.`
