---
name: game-release-store-kit
description: Prepare Steam, App Store, Google Play, or web-game releases with build/performance QA, binary checks, trailer beat sheets, screenshot checklists, and crisp anti-slop store copy. 스팀·앱스토어·웹게임 출시 준비(성능/빌드 QA, 캡처·트레일러 체크리스트, AI 티 없는 스토어 소개문) 시 사용합니다.
---

# Game Release & Store Kit / 게임 출시 QA·스토어 패키지

Use this skill when preparing a game build, demo, or store page for Steam, App Store, Google Play, itch.io, or the web.

## When to Use / 언제 쓰나요
- Running pre-launch stability, framerate, loading, and save-data QA.
- Planning trailer shots and store screenshots that prove gameplay in 2 seconds.
- Writing clear, honest store copy free of cliché AI hype phrasing.

## Workflow / 작업 절차

### 1. Build & Performance Gate / 빌드·성능 출시 검문
- Test a **clean release build** (not editor/dev mode) on the minimum target machine or phone.
- Verify cold launch time, stable frame pacing, memory stability across 15 minutes of play, and clean save/load after force-quit.
- Confirm crash logs, debug menus, test cheats, and unused placeholder assets are stripped.
- Double-check all third-party notices (`game-license-auditor`) are bundled in credits/settings.

### 2. Visual Store Assets Plan / 캡처·트레일러 구성
- **First 2 seconds of trailer**: Jump straight into real gameplay action — skip slow studio logos or text walls.
- **Screenshot set (minimum 5)**:
  1. Hero core action shot (clear genre read in 1 second).
  2. Combat/challenge tension shot.
  3. Environment/mood variety shot.
  4. Progression, upgrade, or customization shot.
  5. Crisp UI/HUD clarity shot in real play.
- Verify every capture uses real in-game footage at target aspect ratio (zero fake mockups or clipped text).

### 3. Anti-Slop Store Copywriting / AI 티 없는 스토어 소개문
Write short, concrete, playable statements:
- **Avoid**: *"Embark on an unforgettable journey"*, *"It's not just a game, it's an experience"*, vague buzzwords, stacked superlatives.
- **Prefer**: Specific verbs, loop length, controls, player choices, and honest scope (e.g., *"Deflect telegraph strikes, loot 18 tools, and hold the cabin until dawn."*).
- Structure: 1-line hook → 3 core gameplay pillars → honest feature bullets → clear controller/language/platform specs.

### 4. Platform Metadata Checklist / 플랫폼 필수 정보 점검
- Title, subtitle, short description length limits verified per store.
- Age rating, privacy policy, controller support, accessibility options, and supported languages accurately tagged.
- Live links, build version number, and patch notes checked once on the actual published page.

## QA Checklist / 완료 체크리스트
- [ ] Clean release build tested on minimum target hardware (launch, 15-min perf, save/load).
- [ ] Debug menus, cheats, and placeholder assets removed; notices bundled.
- [ ] Trailer opens with real gameplay at `00:00` (no slow text intro).
- [ ] Store copy uses concrete player verbs with zero cliché AI hype phrasing.
- [ ] Store metadata, ratings, and privacy links verified before clicking Publish.

## Copy-Paste Prompts / 그대로 복사해 쓰는 프롬프트
- **EN**: `Use game-release-store-kit to build our launch QA checklist, 5-shot screenshot plan, and rewrite our Steam description with zero AI clichés.`
- **KO**: `game-release-store-kit으로 출시 QA 체크리스트, 스크린샷 5장 구성, AI 티 없는 스팀 스토어 소개문 초안을 만들어줘.`
