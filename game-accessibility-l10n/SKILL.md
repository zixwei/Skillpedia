---
name: game-accessibility-l10n
description: Build inclusive games with colorblind-safe cues, remappable inputs, scalable text/subtitles, reduced-motion modes, and localization-ready UI layouts. 게임 접근성·다국어(색약 안전 큐, 키 리매핑, 자막/폰트 크기 조절, 모션 감소, 한·영·일·독 문자열 확장 대응) 시 사용합니다.
---

# Game Accessibility & Localization / 접근성·다국어 대응

Use this skill to make menus, HUDs, audio/visual cues, and text layouts usable for more players and painless to translate into multiple languages.

## When to Use / 언제 쓰나요
- Ensuring gameplay cues do not rely on red-vs-green color alone.
- Adding subtitle sizing, contrast backgrounds, key remapping, and reduced-motion options.
- Fixing clipped buttons or overflow when translating Korean ↔ English ↔ German/Japanese.

## Workflow / 작업 절차

### 1. Multi-Channel Gameplay Cues / 색상 단독 의존 제거
- Never distinguish ally/enemy, rarity, or unblockable attacks by **color alone**.
- Pair color with **shape, icon, animation tempo, or distinct audio cue**.
- Verify key HUD text and icons meet readable contrast (`≥ 4.5:1` for body text, `≥ 3:1` for large labels).

### 2. Input & Comfort Options / 입력·편의 설정
- Support **key/button remapping** and optional **hold vs toggle** for sprint, crouch, or aim.
- Include **screen shake (`0–100%`)**, **reduced motion**, and **flash reduction** toggles.
- Expose independent **subtitles toggle + font scale + semi-opaque backing plate** for dialogue and critical sound cues.

### 3. Localization-Ready String Architecture / 다국어 구조 분리
- Store **zero hardcoded UI text** inside gameplay code — load from structured locale keys (`menu.start`, `hud.ammo`).
- Never concatenate translated fragments awkwardly (`"You found " + n + " " + item`); use parameterized templates with plural rules.
- Reserve **`+30–40%` horizontal breathing room** in buttons and labels so longer translations (e.g., German, French, English vs Korean) never clip.

### 4. Font & Pseudo-Localization Check / 폰트·넘침 테스트
- Verify glyphs for Korean Hangul, Latin accents, CJK, and fallback fonts before release.
- Test with **1.5× expanded pseudo-strings** and **125% UI scale** to catch truncation early.

## QA Checklist / 완료 체크리스트
- [ ] Critical threats/items communicate via shape/icon/audio, not color alone.
- [ ] Remapping, hold/toggle, subtitle scaling, and reduced-motion options covered.
- [ ] Zero hardcoded user-facing strings; parameterized templates support plurals.
- [ ] UI containers withstand `+35%` text expansion without clipping or overlap.
- [ ] Font fallback verified across all target languages (KR/EN/JP/etc.).

## Copy-Paste Prompts / 그대로 복사해 쓰는 프롬프트
- **EN**: `Use game-accessibility-l10n to audit our HUD for color-only cues, add subtitle/comfort settings, and check buttons for +35% text expansion.`
- **KO**: `game-accessibility-l10n으로 색상 단독 의존 UI, 자막·편의 설정, 한·영·독 다국어 +35% 텍스트 넘침을 점검해줘.`
