---
name: game-narrative-quest-structure
description: Design branching quest structures, environmental storytelling beats, punchy character dialogue/barks, and prevent walls of text. 분기 퀘스트 구조, 환경 스토리텔링, 짧은 대사·바크(bark) 작성, 지루한 설명문 제거 시 사용합니다.
---

# Game Narrative & Quest Structure / 내러티브·퀘스트·대사 설계

Use this skill when outlining quests, writing NPC dialogue/combat barks, or conveying lore through props and level beats instead of long exposition.

## When to Use / 언제 쓰나요
- Structuring main/side quests with clear states and failure/fallback paths.
- Cutting bloated dialogue walls down to crisp, playable lines.
- Designing environmental storytelling vignettes players understand in 2 seconds.

## Workflow / 작업 절차

### 1. Define Quest State Graph / 퀘스트 상태 전이표
List every quest node explicitly: `Locked → Available → Active → Completed / Failed`.
- Confirm players cannot **soft-lock** if they kill a target early, drop an item, or enter the room from the back.
- Record **player verb** per step (`Investigate`, `Escort`, `Choose`, `Recover`), never vague "talk twice".

### 2. Show First with Environment / 환경으로 먼저 말하기
For key story moments, place 3 visual clues before adding a text log:
- **Before**: What the space normally looked like.
- **Event**: What interrupted it (barricade, spilled gear, blast mark).
- **Trace**: Where the survivors/threat went (leading trail or audio cue).

### 3. Write Crisp, Spoken Dialogue & Barks / 짧은 대사·바크 작성
- Keep HUD/subtitle lines short (`≤ 2 lines`, readable within `3–4 s`).
- Give each speaker 1 distinct cadence rule (short imperative, hesitant question, clipped jargon).
- Write **in-action barks** (danger callouts, reload, low HP, discovery) separately from optional lore notes.

### 4. Choice & Consequence Honesty / 선택지 진정성 점검
- Ensure branching choices differ in **immediate reaction, risk, reward, or state flag** — avoid fake choices that funnel into identical text.

## QA Checklist / 완료 체크리스트
- [ ] Quest state table covers out-of-order completion and zero soft-locks.
- [ ] No mandatory dialogue screen exceeds readable 2–3 sentence beats.
- [ ] Environmental clues explain key lore without forcing players to read logs.
- [ ] Speaker voices are distinguishable without reading nameplates.
- [ ] Dialogue/bark keys are structured for clean localization (`key: text`).

## Copy-Paste Prompts / 그대로 복사해 쓰는 프롬프트
- **EN**: `Use game-narrative-quest-structure to map a 3-stage rescue quest with soft-lock guards and rewrite the NPC dialogue into punchy 1-2 line beats.`
- **KO**: `game-narrative-quest-structure로 소프트락 방지까지 포함한 3단계 구출 퀘스트 흐름과 짧은 1~2줄 대사를 작성해줘.`
