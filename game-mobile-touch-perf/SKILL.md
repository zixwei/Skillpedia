---
name: game-mobile-touch-perf
description: Optimize mobile and web-mobile games for thumb-zone touch controls, notch safe areas, input latency, thermal/battery budgets, and low-memory asset tiers. 모바일 게임 최적화(엄지 터치 영역, 노치 안전 영역, 터치 지연, 발열·배터리 예산, 저메모리 에셋 티어) 시 사용합니다.
---

# Game Mobile Touch & Performance / 모바일 터치·발열·성능 최적화

Use this skill when targeting iOS, Android, or mobile browsers so controls feel effortless one-handed and phones stay cool after 15 minutes of play.

## When to Use / 언제 쓰나요
- Adapting desktop HUD/controls for thumbs, notches, and dynamic aspect ratios.
- Fixing accidental scroll/zoom/selection gestures in mobile web games.
- Preventing thermal throttling, sudden frame drops, or OOM crashes on mid-tier phones.

## Workflow / 작업 절차

### 1. Design Around Thumb Zones & Safe Areas / 엄지 영역·안전 영역
- Place primary actions in the **bottom-left / bottom-right comfortable thumb arc**; keep pause/settings out of accidental tap paths.
- Minimum interactive target size: **`44×44 pt` / `48×48 dp`** with breathing room between buttons.
- Apply safe-area insets for notches, rounded corners, and home indicators in both portrait and landscape.
- For mobile web: set `touch-action: none` on the game canvas and disable accidental text selection/callouts.

### 2. Cut Touch Latency & Boost Forgiveness / 터치 반응·보정
- Trigger actions on **`pointerdown` / `touchstart`** (never wait for `click` 300ms delay) for arcade/action games.
- Support floating virtual joysticks (re-center where thumb lands) rather than forcing blind fixed pads.
- Provide subtle haptic ticks where supported, with an explicit mute toggle.

### 3. Build Asset & Quality Tiers / 품질 티어·메모리 예산
- Offer **`Low / Medium / High`** presets controlling resolution scale (`DPR` capped ≤ `2`), shadows, post-processing, and particle count.
- Use compressed textures (ETC2/ASTC/KTX2) and lazy-load audio/stages to avoid OOM spikes on `3–4 GB` devices.

### 4. Thermal & Battery Sanity Test / 15분 발열·배터리 점검
Play continuously for **15 minutes** on a real mid-tier phone (not only desktop simulator):
- Check if framerate drops after minute 5–10 (thermal throttling).
- Pause/throttle loop immediately when app/tab enters background (`visibilitychange` / lifecycle pause).

## QA Checklist / 완료 체크리스트
- [ ] All controls respect safe-area insets and `≥ 44–48 px` tap targets.
- [ ] Action triggers bind to `pointerdown` with zero accidental scroll/zoom.
- [ ] Quality presets cap `devicePixelRatio` and toggle heavy shaders/particles.
- [ ] App/tab backgrounding pauses audio and simulation loop cleanly.
- [ ] Tested 15-minute continuous session on a real mid-tier mobile device.

## Copy-Paste Prompts / 그대로 복사해 쓰는 프롬프트
- **EN**: `Use game-mobile-touch-perf to audit our mobile canvas HUD, thumb zones, pointerdown latency, and 3-tier quality presets.`
- **KO**: `game-mobile-touch-perf로 모바일 캔버스 HUD, 엄지 터치 영역, 터치 지연, 3단계 품질 프리셋을 점검해줘.`
