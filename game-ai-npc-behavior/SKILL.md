---
name: game-ai-npc-behavior
description: Build readable enemy and NPC AI using finite state machines or behavior trees, attack-token queues, sight/hearing perception, and debug overlays. 게임 AI·NPC 행동 설계(유한상태머신/행동트리, 공격 토큰 큐, 시야/청각 감지, 디버그 오버레이) 시 사용합니다.
---

# Game AI & NPC Behavior / 적·NPC AI 행동 설계

Use this skill when designing enemy encounters, companion behavior, stealth patrols, or debugging NPCs that clump, freeze, or act unfairly.

## When to Use / 언제 쓰나요
- Making enemies feel smart and readable rather than omniscient or robotic.
- Coordinating groups so 5 enemies do not attack simultaneously off-camera.
- Building quick visual debug overlays to see AI state, targets, and vision cones.

## Workflow / 작업 절차

### 1. Start with a Simple, Explicit State Graph / 단순 FSM/행동트리
Keep states few and readable before adding complexity:
- Common combat loop: `Idle / Patrol → Investigate → Chase → Telegraph/Attack → Recover / Reposition → Retreat`.
- Define clear **entry/exit conditions**, **minimum state dwell times** (prevent frantic flickering), and **recovery timeouts** so an NPC never stalls forever.

### 2. Coordinate Groups with Attack Tokens / 공격 토큰·간격 유지
- Give each encounter a **limited token pool** (e.g., `1–2` melee attackers allowed to swing simultaneously).
- Non-token enemies **strafe, flank, circle at distance, or taunt** so fights stay tense and fair.
- Add soft separation forces so enemies never stack inside the exact same pixel/voxel.

### 3. Fair Perception & Memory / 공정한 감지·기억
- Separate **vision cone + raycast line-of-sight** and **hearing radius** (footsteps, gunfire).
- Give enemies a brief **reaction delay** and **last-known-position memory** (`2–5 s`) so stealth escapes feel earned rather than psychic.

### 4. Mandatory Debug Overlay / AI 상태 디버그 표시
Toggle in dev builds:
- Current state label above each NPC (`CHASE`, `COOLDOWN`, `TOKEN_WAIT`).
- Vision cone, hearing circle, nav path line, and stuck-timer warning.

## QA Checklist / 완료 체크리스트
- [ ] Every AI state has clear enter/exit triggers and minimum dwell/timeout guards.
- [ ] Group encounters use attack tokens + spacing so enemies never overlap or cheap-shot.
- [ ] Perception honors line-of-sight + last-known-position memory (no psychic tracking).
- [ ] Stuck/unreachable path fallback prevents frozen NPCs against obstacles.
- [ ] Dev overlay renders state label, vision cone, and active navigation target.

## Copy-Paste Prompts / 그대로 복사해 쓰는 프롬프트
- **EN**: `Use game-ai-npc-behavior to design a 6-state melee enemy FSM with a 2-token group coordinator and dev debug overlay.`
- **KO**: `game-ai-npc-behavior로 6상태 근접 적 FSM, 동시 공격 2명 제한 토큰, 디버그 오버레이 구조를 설계해줘.`
