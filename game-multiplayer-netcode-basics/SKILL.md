---
name: game-multiplayer-netcode-basics
description: Architect multiplayer networking basics including server authority, client-side prediction, snapshot interpolation, bandwidth budgets, and reconnect recovery. 멀티플레이 넷코드 설계(권한 서버, 클라이언트 예측, 스냅샷 보간, 대역폭 예산, 재접속·동기화 복구) 시 사용합니다.
---

# Game Multiplayer & Netcode Basics / 멀티플레이·넷코드 기초

Use this skill when adding real-time rooms, co-op sync, competitive matchmaking, or fixing rubber-banding and desync bugs.

## When to Use / 언제 쓰나요
- Deciding between peer-to-peer relay, authoritative room server, or lockstep.
- Fixing jittery remote players, late-hit complaints, or stale room state after reconnect.
- Cutting wasted bandwidth from overly frequent full-state broadcasts.

## Workflow / 작업 절차

### 1. Lock the Authority Model / 권한 모델 확정
- **Server-authoritative** (recommended for competitive & economy state): clients send *inputs/intents*, server validates and broadcasts *results*.
- **Client-authoritative / host relay** (acceptable for casual co-op): keep clear host migration or room-close UX.
- Never trust client-reported damage, currency deltas, or inventory grants.

### 2. Separate Prediction, Reconciliation & Interpolation / 예측·보정·보간
- **Local player**: apply movement input immediately (client-side prediction), reconcile gently if server correction exceeds a small threshold.
- **Remote players**: buffer recent snapshots and interpolate smoothly (`~80–120 ms` behind real time) so packet jitter stays invisible.
- **Hit validation**: cap lag-compensation rewind window to avoid shooting players far behind cover.

### 3. Trim Bandwidth & Message Frequency / 대역폭·전송 빈도 절약
- Send **deltas / quantized values** instead of verbose full JSON every frame.
- Match tick rates to need: input/position `15–30 Hz` (or `60 Hz` shooters), lobby/inventory events on-change only.
- Batch small events and validate every incoming payload schema and rate limit.

### 4. Reconnect & Failure Recovery / 재접속·실패 복구
- Test **300 ms latency + 5% packet loss + 3-second drop** before shipping.
- On reconnect: resend full authoritative snapshot, clear stale predictions, and surface a clear status badge.

## QA Checklist / 완료 체크리스트
- [ ] Critical state (health, score, currency, win/loss) validated server-side.
- [ ] Local input feels immediate while remote actors interpolate smoothly.
- [ ] Tick rates and delta payloads fit bandwidth budget for target player count.
- [ ] Tested under artificial latency, jitter, packet loss, and brief disconnect.
- [ ] Room cleanup disposes timers, listeners, and stale player sessions.

## Copy-Paste Prompts / 그대로 복사해 쓰는 프롬프트
- **EN**: `Use game-multiplayer-netcode-basics to design our authoritative room sync, interpolation buffer, and 5%-packet-loss test checklist.`
- **KO**: `game-multiplayer-netcode-basics로 권한 서버 기반 방 동기화, 보간 버퍼, 패킷 손실 5% 테스트 체크리스트를 잡아줘.`
