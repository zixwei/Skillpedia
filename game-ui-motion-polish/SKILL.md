---
name: game-ui-motion-polish
description: Polish game HUD, menus, inventory, pause overlays, gamepad/keyboard focus navigation, easing curves, and eliminate generic AI-looking UI patterns. 게임 HUD·메뉴·인벤토리·패드/키보드 포커스 이동·모션 이징·AI 티 제거 UI 다듬기 시 사용합니다.
---

# Game UI & Motion Polish / 게임 UI·모션·입력 포커스 다듬기

Use this skill when building or reviewing game menus, HUDs, inventory grids, settings screens, or web-game overlays.

## When to Use / 언제 쓰나요
- Making HUDs readable during fast gameplay without blocking the action center.
- Designing seamless mouse + keyboard + gamepad + touch navigation.
- Fixing stiff transitions, sluggish hovers, or cliché "AI slop" UI aesthetics.

## Workflow / 작업 절차

### 1. Keep Gameplay Clear / 화면 시야 보호
- Anchor persistent HUD elements to screen edges with safe-area margins (desktop overscan + mobile notches).
- Show **only actionable info** persistently; hide secondary tooltips, lore, and stat breakdowns behind hover/inspect/pause.
- Verify legibility over both the **brightest** and **darkest** gameplay backgrounds.

### 2. Focus & Input Completeness / 모든 입력 장치 완성도
- Every interactive menu supports **mouse, keyboard (`Tab`/arrows/`Enter`/`Esc`), and gamepad** (focus ring always visible and logically ordered).
- Back/Cancel (`Esc` / B button) always exits one layer cleanly and restores focus to the previous button.
- Include explicit **disabled, hovered, focused, pressed, and selected** visual states.

### 3. Motion Rules That Feel Crisp / 자연스러운 모션 규칙
- Animate only GPU-friendly properties (`transform`, `opacity`, subtle `clip-path`).
- **Timing defaults**: Button press `80–120 ms`; menu/panel enter `160–240 ms` (`ease-out`); exit faster (`120–160 ms`, `ease-in`).
- Never delay player control with slow decorative intro animations.
- Respect `prefers-reduced-motion` (swap sliding/scaling for quick opacity crossfades or instant state change).

### 4. Anti-Slop UI Check / AI 티 나는 뻔한 UI 제거
Watch for and replace these clichés:
- Generic default purple-to-blue gradients unrelated to the game's world.
- Cards nested inside cards inside cards with heavy blurry shadows.
- Uniform gray Inter text with weak hierarchy between title, numeric counters, and hints.
- Long paragraphs where a crisp 2-word label or icon + number works better.

## QA Checklist / 완료 체크리스트
- [ ] Safe-area margins verified on `16:9`, ultrawide, and narrow/mobile ratios.
- [ ] Keyboard/gamepad focus path has zero dead ends or invisible states.
- [ ] HUD counters remain readable over bright flashes and dark shadows.
- [ ] Motion uses `ease-out` enter, fast exit, `transform`/`opacity` only, and supports reduced motion.
- [ ] Visual palette, borders, and typography match the game's world (no generic template look).

## Copy-Paste Prompts / 그대로 복사해 쓰는 프롬프트
- **EN**: `Use game-ui-motion-polish to audit our pause and inventory menus for focus navigation, easing curves, and generic AI UI patterns.`
- **KO**: `game-ui-motion-polish로 일시정지·인벤토리 메뉴의 포커스 이동, 이징 곡선, AI 티 나는 UI 패턴을 점검하고 개선안을 표로 줘.`
