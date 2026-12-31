---
name: game-animation-rigging-pipeline
description: Plan and validate 3D character rigging, hand poses, procedural gait cycles, video-to-BVH mocap retargeting, and strand hair pipelines with commercial license checks. 3D 캐릭터 리깅, 손 포즈, 보행/달리기 모션, 영상→BVH 모캡 리타겟팅, 헤어 파이프라인 및 상업 라이선스 점검 시 사용합니다.
---

# Game Animation & Rigging Pipeline / 3D 애니메이션·리깅 파이프라인

Use this skill when connecting character rigs, choosing animation sources, retargeting BVH/glTF clips, or adding hair/variation assets to a 3D game.

## When to Use / 언제 쓰나요
- Combining hand poses, procedural locomotion, and video-extracted motion onto one skeleton.
- Auditing whether bones, root motion, and FPS match across Blender, Unreal, Unity, or Three.js.
- Checking commercial restrictions on mocap models or background-removal tools.

## Workflow / 작업 절차

### 1. Lock the Canonical Skeleton Spec / 기준 뼈대 규격 고정
Document before importing any clips:
- **Skeleton name & bone count** (e.g., UE Mannequin, Mixamo, custom humanoid).
- **Units & up-axis** (e.g., centimeters / Z-up vs meters / Y-up).
- **Root motion policy** (in-place for state machines vs root-driven for cinematic actions).
- **Target framerate** (usually `30 fps` or `60 fps`, consistent across all exports).

### 2. Route Each Motion Need to the Right Source / 동작별 적합 소스 선택

| Need (필요 동작) | Recommended Open-Source Approach | License Gate |
|---|---|---|
| Gripping tools, doors, crates, ropes | Static/layered hand pose libraries (e.g., `Handcraft` glTF/Blender/UE) | 🟢 MIT (keep notice) |
| Walk / jog / limp blend curves | Procedural gait math (e.g., `Gait Motion` foot roll & pelvis height) | 🟢 MIT (keep notice) |
| One-off vaults, falls, bites, interactions | Video-to-BVH extraction (e.g., `MoCapAnything V2`) + manual cleanup | 🟡 Check dataset caveats |
| Close-up character hair | Mesh-to-strand converters (e.g., `Mesh2Hair`) | 🟢 MIT (keep notice) |
| Crowd/NPC face & outfit variety | Parametric editors (e.g., `Humanoit`, `charbaby`) | 🟢 MIT / CC0 base (QA required) |

### 3. Enforced Commercial License Gates / 상업 사용 차단 검문
- **Never** ship `RMBG-1.4` (separate BRIA terms) inside your product pipeline.
- **Never** ship Truebones animal motion data unless you hold explicit commercial rights.
- Verify joint deformations (shoulders, wrists, knees, jaw) visually before locking a clip — never trust automated retargeting blindly.

### 4. Retargeting & Blending Verification / 리타겟팅·블렌딩 검수
- Check **foot sliding** during stance phase (lock planted feet or tune stride speed).
- Verify **first/last frame loop seam** for idle, walk, and run cycles (zero pop).
- Layer upper-body hand poses cleanly over locomotion using bone masks (clavicle/wrist weights).
- Test extreme poses (`180°` turn, crouch, slope, hit reaction) for twisting or mesh clipping.

## QA Checklist / 완료 체크리스트
- [ ] Single canonical skeleton spec (axes, scale, root motion, FPS) documented.
- [ ] Every imported clip has verified loop seam and no foot sliding.
- [ ] Joint twists/clipping inspected at shoulders, elbows, knees, and hands.
- [ ] Restricted models/datasets (`RMBG-1.4`, Truebones) excluded from commercial assets.
- [ ] All third-party MIT/CC0 notices logged for `THIRD_PARTY_NOTICES.md`.

## Copy-Paste Prompts / 그대로 복사해 쓰는 프롬프트
- **EN**: `Use game-animation-rigging-pipeline to map our humanoid skeleton spec, assign sources for grip/walk/vault clips, and flag license risks.`
- **KO**: `game-animation-rigging-pipeline으로 우리 캐릭터 뼈대 규격을 정리하고 손 쥐기·보행·넘기 동작 소스와 라이선스 주의점을 점검해줘.`
