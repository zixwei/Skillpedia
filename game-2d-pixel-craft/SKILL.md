---
name: game-2d-pixel-craft
description: Build crisp 2D and pixel-art games with locked virtual resolution, integer scaling, disciplined color palettes, layered parallax, 2D physics tuning, and seamless animation loops. 2D·도트 게임의 가상 해상도, 정수 배율, 컬러 팔레트, 패럴랙스 레이어, 2D 물리, 스프라이트 루프 품질 관리 시 사용합니다.
---

# Game 2D & Pixel Craft / 2D·도트 게임 제작 규칙

Use this skill when building retro/16-bit pixel-art games, side-scrollers, top-down adventures, animated pixel title cards, or 2D physics playgrounds.

## When to Use / 언제 쓰나요
- Locking crisp pixel rendering without blurry scaling or mixed pixel sizes ("mixels").
- Structuring foreground/midground/background parallax depth and 2D lighting.
- Tuning 2D physics engines (e.g., Matter.js) and seamless sprite/GIF loops.

## Workflow / 작업 절차

### 1. Lock Resolution & Scaling / 가상 해상도·정수 배율 고정
- Pick one low logical canvas resolution matching your target aspect ratio (e.g., `320×180`, `480×270`, or `640×360` for `16:9`).
- Disable texture smoothing (`image-rendering: pixelated` / nearest-neighbor filtering).
- Snap camera and rendered sprite positions to integer pixel coordinates to avoid shimmering.
- **Zero mixels**: Never mix rotated high-res vector text or non-integer scaled sprites onto a low-res pixel grid.

### 2. Palette & Readability Discipline / 팔레트·시인성 규율
- Start with a restrained palette (`8–32` curated colors) with clear luminance ramps.
- Use hue-shifting in shadows/highlights instead of pure black/white mixes.
- Separate background layers by **lower contrast & cooler/desaturated values** so the player and pickups pop instantly.

### 3. Depth Layers & Lighting / 패럴랙스·2D 조명
Order layers explicitly from back to front:
1. Sky / distant backdrop (`0.0–0.1×` scroll)
2. Far silhouettes (`0.2–0.4×` scroll)
3. Midground architecture / foliage (`0.5–0.8×` scroll)
4. Playable foreground & entities (`1.0×` scroll)
5. Weather / particles / lighting overlay (`1.0–1.2×` scroll)
6. Crisp HUD (locked to integer virtual grid)

### 4. Animation Loop & 2D Physics Tuning / 루프·물리 점검
- Use fixed-timestep physics updates (`dt` clamped, e.g., max `50 ms`) so slow tabs never tunnel objects through walls.
- Verify idle/walk/weather loops return cleanly to frame 0 with no stutter or double frame.
- Use clear hit volumes that match the character's footprint (especially in top-down perspective).

## QA Checklist / 완료 체크리스트
- [ ] Single virtual resolution with nearest-neighbor / integer scaling enforced.
- [ ] Zero mixels (no stray blurred or mismatched-scale sprites/text).
- [ ] Background vs playable foreground luminance contrast clearly separated.
- [ ] Fixed timestep with `dt` clamp prevents collision tunneling.
- [ ] Sprite and ambient weather loops play seamlessly end-to-start.

## Copy-Paste Prompts / 그대로 복사해 쓰는 프롬프트
- **EN**: `Use game-2d-pixel-craft to set up a 480x270 integer-scaled canvas, 16-color night palette, and 4-layer parallax depth plan.`
- **KO**: `game-2d-pixel-craft로 480×270 정수 배율 캔버스, 16색 야간 팔레트, 4단 패럴랙스 레이어 구성을 잡아줘.`
