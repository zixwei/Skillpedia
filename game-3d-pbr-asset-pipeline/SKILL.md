---
name: game-3d-pbr-asset-pipeline
description: Standardize 3D asset budgets, topology, texel density, PBR roughness/metalness checks, LODs, collisions, and clean glTF/FBX export QA. 3D PBR 에셋 파이프라인, 폴리곤 예산, 텍셀 밀도, 러프니스/메탈니스 검수, LOD·콜리전·glTF/FBX 내보내기 QA 시 사용합니다.
---

# Game 3D PBR Asset Pipeline / 3D PBR 에셋 파이프라인

Use this skill when creating, importing, optimizing, or auditing 3D props, weapons, foliage, and environment meshes for Unity, Unreal, Godot, or Three.js.

## When to Use / 언제 쓰나요
- Setting polycount, texture resolution, and LOD budgets across hero vs background props.
- Fixing plastic-looking PBR materials, inverted normals, or broken scale/pivot imports.
- Shrinking `.glb`/`.fbx` payloads for fast web-game and mobile loading.

## Workflow / 작업 절차

### 1. Define Asset Tier Budgets / 등급별 폴리곤·텍스처 예산
Lock clear limits before modeling or generating:
- **Hero/Close-up**: higher silhouette detail, dedicated PBR set (`1K–2K`), crisp UV islands.
- **Midground/Interactive**: clean silhouette, shared trim/atlas (`512–1K`), simple box/convex collider.
- **Background/Distant**: ultra-low poly, instancing-ready, baked or shared palette textures.

### 2. Inspect Geometry & Transforms / 지오메트리·축·피벗 검수
- **Applied scale & rotation** (`1, 1, 1` scale), consistent unit scale (`1 unit = 1 meter` for glTF/Three.js/Godot/Unity).
- **Pivot placement**: Grounded props at bottom-center (`y = 0`); doors/levers at hinge axis.
- **Clean normals & no z-fighting**: Check backface culling, flipped faces, and hidden interior polygons.

### 3. Audit PBR Material Realism / PBR 재질 검수
- **Albedo**: No baked black shadows or pure `#000000`/`#FFFFFF` blown values (keep readable mid-ranges).
- **Metalness**: Mostly binary (`0` dielectric vs `1` bare metal) unless weathered paint transition.
- **Roughness**: Drive surface storytelling here (avoid flat uniform `0.5` "plastic" look).
- **Normal maps**: Confirm OpenGL vs DirectX green-channel handedness matches your engine.

### 4. LODs, Compression & Collisions / LOD·압축·충돌체
- Generate simplified **collision meshes** (never run runtime physics on dense high-poly visuals).
- Create `LOD0 → LOD1 → LOD2` distances for large environments.
- For web/mobile `.glb`: apply **Draco/Meshopt** geometry compression + **KTX2/WebP** textures where supported.

## QA Checklist / 완료 체크리스트
- [ ] Applied transforms, correct up-axis/units, and logical bottom/hinge pivot.
- [ ] Zero flipped normals, z-fighting, or invisible holes at target camera angles.
- [ ] PBR values obey physical ranges (albedo clean, metal/rough contrast clear).
- [ ] Simple collision shapes separated from render mesh.
- [ ] Compressed export size and draw calls verified within target platform budget.

## Copy-Paste Prompts / 그대로 복사해 쓰는 프롬프트
- **EN**: `Use game-3d-pbr-asset-pipeline to set our glTF prop budgets, PBR sanity checklist, and KTX2/Meshopt export workflow.`
- **KO**: `game-3d-pbr-asset-pipeline으로 glTF 소품 예산표, PBR 재질 검수 항목, 웹/모바일 압축 내보내기 절차를 잡아줘.`
