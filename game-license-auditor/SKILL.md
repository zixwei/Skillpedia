---
name: game-license-auditor
description: Audit open-source code, 3D assets, fonts, shaders, audio, and AI model/dataset licenses before shipping a commercial game, producing a traffic-light table and THIRD_PARTY_NOTICES draft. 상업 게임 출시 전 오픈소스·3D 에셋·폰트·셰이더·AI 모델 라이선스 감사 및 NOTICE 문서 작성 시 사용합니다.
---

# Game License Auditor / 상업 게임 라이선스 감사기

Use this skill before integrating third-party repositories, 3D models, fonts, audio packs, or AI models into any game — especially commercial/paid releases.

## When to Use / 언제 쓰나요
- Checking if a GitHub repo, asset pack, or AI model can legally ship inside a paid game.
- Screening for copyleft (`GPL-3.0`), missing licenses, Commons Clause, or restricted training datasets.
- Drafting `THIRD_PARTY_NOTICES.md` for release builds.

## Workflow / 작업 절차

### 1. Inventory Every External Item / 외부 항목 전수 목록화
List **everything** entering the project (code packages, shaders, FBX/glTF/BVH files, textures, fonts, sound effects, AI model weights, preprocessing tools).

### 2. Classify Using the Traffic-Light Rubric / 신호등 기준 분류
- 🟢 **Safe (사용 가능)**: `MIT`, `Apache-2.0`, `BSD-2/3`, `CC0`, `ISC` — allowed in commercial games; preserve copyright notice and license text.
- 🟡 **Conditional (조건 확인)**: `MIT + Commons Clause`, `CC-BY`, `LGPL`, or AI models with third-party training/preprocessing dependencies — record exact condition (e.g., attribution required, cannot resell component standalone, exclude specific helper model).
- 🔴 **Blocked (넣지 말 것)**: `GPL-3.0` / `AGPL`, **no license file**, "All Rights Reserved / no reuse", or unverified license text — remove or replace before shipping.

### 3. Check Hidden Pipeline Risks / 숨겨진 파이프라인 위험 검사
Even when a main repo says `MIT`, check its **dependencies and datasets**:
- Background-removal or upscaling helpers (e.g., `RMBG-1.4` under separate BRIA terms).
- Bundled motion/character sample datasets (e.g., Truebones terms).
- Font embedding limits (free for personal vs commercial/app embedding).

### 4. Produce the Audit Table & Notice Draft / 감사표·고지문 작성

| Item | Type | License | Signal | Action / Condition |
|---|---|---|---|---|
| `example-lib` | Code | MIT | 🟢 | Include copyright + MIT text in `THIRD_PARTY_NOTICES.md` |
| `example-ui` | Shader | MIT + Commons Clause | 🟡 | Allowed in finished game; do not resell UI pack standalone |
| `example-plugin` | Tool | GPL-3.0 | 🔴 | Remove from commercial game build; concept reference only |

Always end by generating a clean `THIRD_PARTY_NOTICES.md` block for every 🟢 and approved 🟡 item.

## QA Checklist / 완료 체크리스트
- [ ] Every third-party repo, asset, font, audio file, and AI model is listed.
- [ ] No 🔴 item (GPL-3.0, no license, no reuse, unverified) enters the shipped build.
- [ ] Sub-dependencies and model/dataset caveats are checked separately from the repo badge.
- [ ] `THIRD_PARTY_NOTICES.md` contains verbatim copyright lines and license names.
- [ ] Flag anything ambiguous for human legal review (never fabricate legal clearance).

## Copy-Paste Prompts / 그대로 복사해 쓰는 프롬프트
- **EN**: `Use game-license-auditor to classify every dependency, 3D asset, and AI model in this project using the traffic-light table and draft THIRD_PARTY_NOTICES.md.`
- **KO**: `game-license-auditor로 이 프로젝트의 코드·3D 에셋·AI 모델을 신호등 표로 분류하고 THIRD_PARTY_NOTICES.md 초안을 작성해줘.`
