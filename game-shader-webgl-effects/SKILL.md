---
name: game-shader-webgl-effects
description: Plan and optimize Three.js, WebGL, and WebGPU game shaders, lighting, particles, fog, dithering, glass, and screen-space effects while holding a 60fps performance budget. Three.js·WebGL·WebGPU 셰이더, 라이팅, 파티클, 안개·디더·유리 효과 및 60fps 성능 예산 관리 시 사용합니다.
---

# Game Shader & WebGL Effects / 셰이더·WebGL·비주얼 이펙트

Use this skill when adding atmospheric shaders, procedural backgrounds, particle bursts, post-processing, or WebGL/WebGPU effects to a game or web-game showcase.

## When to Use / 언제 쓰나요
- Adding stylized lighting, fog, dithering, emissive glow, ripples, or glass/metal borders.
- Combining 3D WebGL scenes with crisp DOM UI overlays.
- Diagnosing dropped frames, excessive draw calls, or mobile GPU overheating.

## Workflow / 작업 절차

### 1. Choose the Lightest Effect That Fits / 가장 가벼운 구현부터 선택
Prefer simpler tiers before adding full post-processing passes:
1. **CSS / SVG / Canvas 2D**: Flat masks, edge fades, subtle UI noise, crisp 2D particles.
2. **Custom Material Shader**: Fresnel rim, dissolve, hit flash, water scroll, Bayer dither.
3. **Instanced Mesh Particles**: Debris, rain, sparks, petals (1 draw call for hundreds of particles).
4. **Full Post-Processing (Bloom/AO/DOF)**: Only when budgeted and toggleable on low-spec GPUs.

### 2. Layer Order & Readability / 레이어 순서와 가독성
- Keep background FX **low contrast and slow** so gameplay silhouettes stay razor sharp.
- Pause or throttle ambient animations when the tab/window is hidden (`document.hidden`).
- Cap pixel ratio (e.g., `Math.min(window.devicePixelRatio, 2)`) so 3×/4× Retina screens do not tank framerate.

### 3. Resource Lifecycle & Fallbacks / 메모리 정리와 폴백
- Dispose geometries, materials, textures, and render targets when unloading scenes or unmounting components.
- Provide a graceful static/low-FX fallback when WebGL2/WebGPU context creation fails or when `prefers-reduced-motion` is enabled.
- Avoid allocating new vectors/arrays inside the per-frame `requestAnimationFrame` loop.

### 4. 60fps Performance Budget / 60fps 성능 예산 점검
Target **≤ 16.6 ms** total frame time (ideally `≤ 10 ms` headroom on mid-tier hardware):
- Monitor **draw calls**, **shader overdraw** (large stacked translucent quads), and **texture memory**.
- Measure before and after adding each effect on the weakest target device (integrated GPU or mobile).

## QA Checklist / 완료 체크리스트
- [ ] Effect supports gameplay readability instead of obscuring action.
- [ ] `devicePixelRatio` capped and hidden tabs pause/throttle rendering.
- [ ] No per-frame allocations; geometries/textures/materials cleanly disposed.
- [ ] Fallback exists for unsupported WebGPU/WebGL and reduced-motion users.
- [ ] Verified steady frame time after testing on lower-end viewport/GPU.

## Copy-Paste Prompts / 그대로 복사해 쓰는 프롬프트
- **EN**: `Use game-shader-webgl-effects to add an instanced spark burst and distance fog to our Three.js arena within a 60fps budget.`
- **KO**: `game-shader-webgl-effects로 Three.js 아레나에 60fps 예산 안에서 거리 안개와 인스턴스 불꽃 파티클을 추가해줘.`
