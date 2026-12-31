---
name: game-audio-sfx-direction
description: Direct game audio hierarchies, dynamic mixing/ducking, SFX pitch/variant pools, critical gameplay audio cues, and seamless loop QA. 게임 오디오·효과음(SFX) 설계, 동적 믹싱/덕킹, 피치/변형 풀, 타격·경고 사운드 큐, 무끊김 루프 검수 시 사용합니다.
---

# Game Audio & SFX Direction / 게임 오디오·효과음 연출

Use this skill when building sound banks, fixing harsh/repetitive SFX, balancing music vs combat cues, or auditing loudness and loops.

## When to Use / 언제 쓰나요
- Making footsteps, gunfire, hits, and UI clicks feel varied instead of robotic.
- Ducking ambient beds and music so enemy parry/danger tells cut through cleanly.
- Catching clipping, pop seams, or missing mute/volume bus controls.

## Workflow / 작업 절차

### 1. Lock the Bus & Priority Hierarchy / 오디오 버스·우선순위
Route all audio through separate volume buses (exposed in Settings):
- **Master** → **Music** · **SFX (Combat/Core)** · **Ambience** · **UI** · **Voice/Barks**
- **Priority rule**: Critical gameplay tells (dodge cue, low HP, objective alert) always outrank ambience and footsteps.

### 2. Build Variation Pools / 반복감 제거 변형 풀
- For frequent sounds (steps, swings, hits, coins): provide **`3–5` sample variants** plus slight randomization in **pitch (`±3–8%`)** and **gain (`±1–2 dB`)**.
- Add **per-sound cooldown / voice caps** (e.g., max 4 simultaneous hit sounds) so multi-enemy explosions never distort or clip.

### 3. Dynamic Ducking & Transitions / 동적 덕킹·전환
- Temporarily duck Music/Ambience (`-3 to -6 dB`) during dialogue, parry tells, or boss reveals.
- Use short crossfades (`100–400 ms`) when switching ambient zones or music intensity layers to eliminate hard clicks.

### 4. Seamless Loop & Loudness QA / 루프·음량 검증
- Trim silence at start/end of SFX so impact lands on the **exact contact frame**.
- Check ambient/music loops across the wrap-around seam with zero click or audible drop.
- Verify true peak stays below `-1 dBFS` with zero clipping during worst-case combat bursts.

## QA Checklist / 완료 체크리스트
- [ ] Separate Music / SFX / Ambience / UI / Voice buses wired to Settings sliders.
- [ ] High-frequency SFX use 3–5 variants + subtle pitch/volume jitter.
- [ ] Voice limits/cooldowns prevent clipping during simultaneous hits.
- [ ] SFX attack transients trimmed cleanly to sync with visual contact frames.
- [ ] Music and ambience loops verified seamless with zero end-to-start pops.

## Copy-Paste Prompts / 그대로 복사해 쓰는 프롬프트
- **EN**: `Use game-audio-sfx-direction to design our audio bus hierarchy, SFX variation pools, and worst-case clipping checks.`
- **KO**: `game-audio-sfx-direction으로 오디오 버스 구조, 효과음 변형 풀, 동시 타격 클리핑 방지 규칙을 정리해줘.`
