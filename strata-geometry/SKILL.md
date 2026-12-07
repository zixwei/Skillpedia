---
name: strata-geometry
description: "Synthesizes, curates, and locally refines Stage 1 artist-grade triangle and quad meshes in Blender via bmesh, pairwise sibling & corridor collision avoidance, frustum-aligned horizon tiers, foundation skirt sinkage, subdivision shrinkage compensation, manifold topology enforcement (NM%=0, ZF=0, SL/1k=0, AngOut% <= 5%), three-zone regional editing (Keep K / 15% Band R / Edit U\\R with IC%=100%), active window glazing, sloped-plane foliage clipping, fitted joint collars, and in-situ boolean cross-sections. Use when executing Stage 1 (Model) of strata, replacing blockout proxies, repairing collisions or local mesh regions, building multi-tier exterior horizons, or fixing silhouettes and topology in Blender."
---

# Strata Stage 1: Artist-grade topology, spatial anti-collision, and regional mesh surgery

Stage 1 replaces every `00_Blockout` proxy in `scene["scene_manifest"]` with clean, collision-free manifold geometry—or surgically revises a localized mesh region—while keeping global composition, circulation corridors, camera framing, and protected neighbor geometry untouched. Never assign colors, procedural noise, or final lights in this stage. Judging geometry under color hides roof-into-wall collisions, sky leaks beneath foundations, pinched normals, subdivision shrinkage, and weak silhouettes.

## Construction and revision decision tree

Pick the modeling or repair procedure from the physical structure and source state of the target object:

```text
What geometry operation does this manifest target require?
├── Localized edit or topology repair on an existing Stage 1+ mesh
│   └── 3-Zone Regional Surgery (`Keep K` at alpha=0, `15% Band R` at alpha=0.5, `Interior U\R` at alpha=1.0) + `IC% == 100%`
├── Imported or reconstructed dense triangle mesh (CAD, scan, upstream 3D generator)
│   └── Prune disconnected floaters -> 4-step manifold cleanup -> Triangulated-to-Quad recovery (`dihedral < 30 deg`, corners `[25, 155] deg`)
│       -> Verify surface adherence (`CD <= 0.010`, `HD95 <= 0.020`, `NC >= 92%`)
├── Multi-tier exterior background & horizon (`t = 90..600 m`)
│   └── Build 3-5 frustum-ray-aligned tiers (`cam_xy + fwd_xy * t + right_xy * lat`) + sink building skirts `1.5-3.0 m` below basin mesh
├── Midground / foreground building facade (`projected screen height >= 8%`)
│   └── Real fenestration (`bmesh` recessed door leaves, window mullions, sills, utility units) + proud glazing pane + interior curtain backing
├── Repeated modular structure (stairs, railings, roof tiles, louvers, curbstone rows)
│   └── Manifold quad base unit in `bmesh` -> non-destructive `ARRAY` + `SOLIDIFY` + `BEVEL` + `WEIGHTED_NORMAL`
├── Continuous linear conduit or strut (cables, tubes, rails, moldings, hoses, trusses)
│   └── `CURVE` (`bevel_depth`, `resolution_u >= 12`) OR cylinder `bmesh` + mandatory joint collars at every junction
├── Deforming or flexing part (elastomer seals, bellows, hinges, hanging cables, articulated joints)
│   └── Native quad cage (`AngOut% <= 5%`) with >= 3 concentric orthogonal edge loops perpendicular to every bend axis
├── Internal assembly cross-section (valves, engines, enclosures, layered wall/ground cutaways)
│   └── In-situ `BOOLEAN` (`DIFFERENCE`, `solver='EXACT'`) across all occluding shells + articulated internal `bmesh` parts
├── Invisible 3D force, airflow, or trajectory indicator (streams, currents, pressure vectors)
│   └── Segmented `bmesh` dashed arrow train (`6-8` shaft+cone segments along Catmull-Rom spline, `visible_shadow=False`)
└── Organic foliage, hedge, or smooth curved hull (`SUBSURF levels >= 2`)
    └── Layered 3D leaf cards clipped against sloped neighbor wall planes (never inner solid spheres) OR shrinkage-compensated `SUBSURF` cage
```

---

## Non-negotiable geometry and topology rules

### 1. Bidirectional AABB lock, pairwise sibling anti-collision, corridor clearance, and foundation skirts

Checking each object's own bounding box alone fails to catch roof eaves stabbing adjacent walls, buildings encroaching onto streets, `SUBSURF` shrinking silhouettes, or `2 cm` slope gaps leaking bright sky underneath houses:

- **Zero `corridor_zone` intrusion and zero pairwise sibling collision:** After placing or shifting any `structural_architecture` or `hero_prop` mesh, verify zero world AABB / `BVHTree.overlap()` intersection against `corridor_zone` proxies (streets, sidewalks, stairways, sightlines) and zero roof/eave/balcony penetration into neighboring `structural_architecture` meshes. Whenever widening a road or stair corridor, shift flanking structures outward along the corridor normal first and re-audit neighbor clearances.
- **Deep foundation skirts & road aprons on sloped terrain (`-1.5 to -3.0 m`):** Never terminate building walls, retaining cheeks, planters, or distant skyline blocks flush at `z == z_ground(x, y)` on sloped streets or hills—any sub-centimeter gap leaks bright world sky/clouds underneath the structure. Always extend structural foundation skirts **`1.5 - 3.0 m` below the lowest local terrain/basin mesh** (`z_base <= z_terrain_min - 1.5 m`) and extend street/sidewalk aprons laterally underneath flanking buildings.
- **Inward envelope thickness & panel shadow gaps:** Set `Solidify.offset = -1.0` whenever a proxy box defines an exterior envelope, and leave a `1.5-3.0 mm` shadow gap between separate manufactured panels instead of coplanar faces that Z-fight.
- **Compensate `SUBSURF` shrinkage before evaluating bounds:** Loop and Catmull-Clark subdivision pull vertices inward toward 1-ring neighbor centroids (on regular Loop valence $d = 6$, $\mathbf{v}_i^\infty = \frac{1}{2}\mathbf{v}_i + \frac{1}{2}\bar{\mathbf{n}}_i$ via $\beta_d = \frac{1}{d}\big[\frac{5}{8} - (\frac{3}{8} + \frac{1}{4}\cos\frac{2\pi}{d})^2\big]$ and $\chi_d = (\frac{3}{8\beta_d} + d)^{-1}$; on Catmull-Clark valence $d = 4$, $\mathbf{v}_i^\infty = \frac{1}{9}\mathbf{v}_i + \frac{4}{9}\bar{\mathbf{m}}_e + \frac{4}{9}\bar{\mathbf{c}}_f$), shrinking organic forms by `8-25%`. Treat authored vertices $\mathbf{V}^{\text{target}}$ as limit-surface targets and pre-inflate control points in `4` iterations:

```python
import math
import bmesh
from mathutils import Vector

def compensate_subsurf_shrinkage(obj, iterations=4):
    """Pre-inflate control vertices so Catmull-Clark/Loop limit surface hits authored targets."""
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bm.verts.ensure_lookup_table()
    targets = [v.co.copy() for v in bm.verts]
    is_quad_dominant = sum(1 for f in bm.faces if len(f.verts) == 4) >= 0.5 * max(1, len(bm.faces))

    for _ in range(iterations):
        limit_pts = []
        for v in bm.verts:
            if v.is_boundary or len(v.link_edges) < 3:
                limit_pts.append(v.co.copy())
                continue
            d = len(v.link_edges)
            if is_quad_dominant and len(v.link_faces) == d:
                edge_mid = sum(((e.other_vert(v).co + v.co) * 0.5 for e in v.link_edges), Vector()) / d
                face_cen = sum((f.calc_center_median() for f in v.link_faces), Vector()) / d
                w0 = (d - 3.0) / (d + 5.0)
                we = 4.0 / (d + 5.0)
                limit_pts.append(w0 * v.co + we * edge_mid + we * face_cen)
            else:
                nbr_sum = sum((e.other_vert(v).co for e in v.link_edges), Vector())
                beta = (0.625 - (0.375 + 0.25 * math.cos(2.0 * math.pi / d)) ** 2) / d
                chi = 1.0 / (0.375 / beta + d)
                limit_pts.append((1.0 - d * chi) * v.co + chi * nbr_sum)
        for idx, v in enumerate(bm.verts):
            if not v.is_boundary:
                v.co += (targets[idx] - limit_pts[idx])

    bm.normal_update()
    bm.to_mesh(obj.data)
    bm.free()
    obj.data.update()
```

- When modifiers exist on `obj`, read evaluated vertex bounds via `em = obj.evaluated_get(depsgraph).to_mesh()` (followed by `to_mesh_clear()`) rather than `eval_obj.bound_box`, because Blender 5.x headless CLI caches the unsubdivided control cage in `bound_box` and misses `-16%` OpenSubdiv contraction. Keep non-skirted axes inside `[0.95 * manifest_dim, 1.02 * manifest_dim]`.

### 2. Normalize object scale to `(1.0, 1.0, 1.0)` on every mesh

Never leave proxy scaling (`obj.scale != (1, 1, 1)`) on a Stage 1 mesh. Unapplied non-uniform scale skews `Bevel` chamfers into ellipses, breaks `EXACT` boolean solvers, and stretches Stage 3 `Object`-space textures:

```python
import bmesh
from mathutils import Matrix

def normalize_mesh_scale(obj):
    if obj.data.users > 1:
        obj.data = obj.data.copy()
    sx, sy, sz = obj.scale
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bmesh.ops.transform(bm, matrix=Matrix.Diagonal((sx, sy, sz, 1.0)), verts=bm.verts)
    bm.normal_update()
    bm.to_mesh(obj.data)
    bm.free()
    obj.data.update()
    obj.scale = (1.0, 1.0, 1.0)
```

### 3. Enforce manifold artist-mesh invariants (`NM% = 0`, `ZF = 0`, `SL/1k = 0`, `AngOut% <= 5%`)

Every Stage 1 mesh must clear six structural invariants before Stage 2:

1. **Zero non-manifold edges (`NM% == 0.0%`) and zero bow-tie vertices:** Counted directly on native polygons prior to triangulation, zero undirected edges may exceed two incident faces (`len(edge.link_faces) <= 2`), and every vertex's incident faces must form one edge-connected fan. Run the 4-step cleanup on raw/imported geometry: weld coincident vertices (`remove_doubles`, `dist = 1e-5`) -> `dissolve_degenerate` (`dist = 1e-5`) -> split bow-tie / `>2`-face fins -> `recalc_face_normals`.
2. **Continuous coordinate precision — never grid-quantize (`ZF% == 0.0%`):** Never round vertex coordinates (`round(x, 2)`) or snap bevel/wing/rim points to discrete voxel bins. Discrete snapping collapses adjacent vertices into zero-area sliver faces ($\text{Area} < 10^{-10}\text{ m}^2$, normalized $< 10^{-12}$) whose `NaN` normals render as black triangles and `OIDN` fireflies.
3. **Empty 3-edge cycle trap and half-edge orientation:** Three surface edges forming a closed 3-cycle around a hollow opening or port do **not** bound a solid face. Never run blind global `holes_fill` across intentional apertures; build faces from opposite-winding half-edge loops ($j \to i \to k$) and leave aperture rims as explicit `1`-face boundaries.
4. **Zero small boundary pinholes on continuous shells (`SL/1k == 0.0`):** On every connected face component $M_k$ with $|F(M_k)| \ge 16$ faces, the count of isolated `3-8` vertex boundary loops where every vertex has boundary degree `2` must equal zero ($\text{SL/1k} = 0$). Scoping to $|F(M_k)| \ge 16$ allows intentional open leaf cards, grass blades, and `03_Decals` planes (`1-8` faces per card) while catching `100%` of interior missing-face holes on continuous shells.
5. **Native quad corner regularity (`AngOut% <= 5.0%`, zero concave quads) and triangle aspect bounds:** Keep quadrilateral corner angles inside **`[30 deg, 150 deg]`** (`AngOut% <= 5.0%`, reflex corners `<= 1.0%`), and on triangulated organic/remeshed surfaces (`quad_fraction < 0.25`) enforce $\max_e\|e\|_2 / \operatorname{median}_e\|e\|_2 \le 60$ and `inset_region` on circular caps to isolate poles ($d \ge 6$) from beveled rims.
6. **Imported mesh hygiene, quad recovery, and surface adherence (`CD`, `HD95`, `NC`):** Delete disconnected upstream floater islands (`< max(8, int(0.005 * |F|))` faces) before remeshing. Recover native quads via `bmesh.ops.join_triangles` only across manifold edges with dihedral deviation **`< 30 deg`** (`0.5236 rad`) and convex corners in **`[25 deg, 155 deg]`** ($B_{\text{eq}} = 2Q + T$, $Q_d = \max(1, \lceil B_{\text{eq}}/2 \rceil)$), maintaining normalized $\mathrm{CD} \le 0.010$, $\mathrm{HD95} \le 0.020$, $\mathrm{F1}_{\tau=0.01} \ge 0.70$, and $\mathrm{NC} \ge 0.92$.

### 4. Three-zone regional editing and topology refinement (`IC% == 100%`)

Whenever revising a local part or repairing defects on an existing Stage 1+ mesh, **never** regenerate the whole object from scratch and **never** crop-and-weld across a hard cut (`< 10%` seam survival). Partition into three concentric zones `(K, R, U \ R)`:

1. **Protected Context ($K$, $\alpha_i = 0.0$):** Freeze all vertices, faces, and `material_index` slots outside $U$ bit-for-bit (`max_vertex_delta == 0.0`).
2. **Internal Transition Band ($R \subset U$, the $15\%$ of vertices in $U$ closest to $\partial K$, $\alpha_i = 0.5$):** Weight fairing/displacement updates by `0.5` while locking $\partial K$ (`0.0`) so edge flow and normals transition $C^1$-smoothly into $K$.
3. **Active Interior ($U \setminus R$, $\alpha_i = 1.0$):** Synthesize replacement features bridged (`bridge_loops`) onto $\partial K$ for **Local Shape Editing**, or re-wire broken faces projected onto shrinkage-compensated `BVHTree` proxy $H$ for **Local Topology Refinement**.
4. **Interface Completeness Gate (`IC% == 100.0%`):** Verify via `verify_interface_completeness()` that `100%` of expected seam edges $e \in E_{\partial K}$ remain incident to `1` preserved face in $K$ and `1` new face in $U$ (`len(edge.link_faces) == 2`).

### 5. Screen-height architectural detail, active glazing, foliage clipping, and physical bevels

- **Screen-height fenestration law (`Delta v >= 0.08`):** Project every building via `bpy_extras.object_utils.world_to_camera_view`. Any structure spanning **`>= 8%` of vertical frame height** requires real geometric fenestration (framed door leaves, window mullions, sills, balcony dividers, AC units)—never hollow extruded balcony boxes! Reserve simplified massing with varied rooflines/water-tanks strictly for distant skyline tiers (`\Delta v < 0.04`, `t > 130 m`).
- **Flush/proud glazing panes + interior curtain backing:** Window glass recessed deep inside overhanging frames sits in self-shadow and renders dead black. Position exterior `WindowGlass` faces flush with—or `+15 to +45 mm` proud of—shadow-casting outer frame lips so oblique sky reflections fire cleanly, and place an interior curtain/room plane `15-30 cm` behind every window.
- **Sloped-plane foliage clipping (never inner solid spheres):** Never stuff an opaque sphere inside translucent foliage to fake volume (clay/render passes expose a solid ball behind leaves), and never clip branches with a flat `Z` cutoff beside sloped stairs or walls. Build layered 3D leaf clusters (`SUBSURF` / smooth cards) and clip against the **3D plane normal equation** $(\mathbf{p} - \mathbf{p}_0)\cdot \mathbf{n}_{\text{wall}} \ge r_{\text{cluster}}$ of adjacent sloped copings, walls, and fences.
- **Physical bevels, LOD parity, & deformation loops:** Bevel stone/concrete `4-12 mm` and metal/wood `1.5-4 mm` (`segments = 2-3`, `limit_method = 'ANGLE'`, `angle_limit = 0.5236`, `use_clamp_overlap = True`) paired with `WeightedNormal`. Apply `SUBSURF (levels = 2)` + `use_smooth = True` on background organic forms so faceted polygons never sit behind beveled foregrounds, and place **`>= 3` concentric orthogonal quad loops** around every hinge/flex axis.

### 6. Junction collars, in-situ cross-sections, dashed trajectories, and `material_index` groups

- **Junction collars & sealed apertures:** Place a beveled collar/flange (`1.15x-1.28x` radius) at every cylindrical/strut junction (`zero raw T-penetrations`), model coaxial `State A / State B` twins on shared mounts, and seat flush covers inside ceiling/wall hatches so closed states never leak sky light.
- **In-situ boolean cross-sections & dashed trajectories:** Cut cross-sections directly on the real housing axis via flared `BOOLEAN` (`DIFFERENCE`, `solver='EXACT'`) with a `2-3 mm` high-contrast seal rim—never as detached floating boxes—and build invisible 3D flow paths as `6-8` segmented shaft+cone `bmesh` trains (`visible_shadow = False`).
- **Tag `material_index` groups (`0..3`)** (`normal.z < 0.25` interior overheads assigned to matte slots), set `obj["manifest_id"]` and `obj["semantic_role"]`, link to `01_Architecture` / `02_Props`, and hide `00_Blockout` without deleting it.

## Mandatory Stage 1 gate: monochromatic clay override + spatial/topological audit

Before setting `scene["synthesis_stage"] = 1`:

1. Assign temporary `_GATE_ClayOverride` (`Base Color = (0.18, 0.18, 0.18)` linear, `Roughness = 0.85`, `Specular IOR Level = 0.25`) to `view_layer.material_override`.
2. Run `stage_gate_audit.py` (`TARGET_STAGE = 1`) and confirm `result["passed"] == True` (`NM% = 0`, `ZF = 0`, `SL/1k = 0`, `AngOut% <= 5%`, zero `corridor_zone` or sibling collisions, `scale == (1, 1, 1)`, bidirectional AABB intact).
3. Render `stage_01_clay.png` and verify clear silhouettes, unobstructed streets/stairs, zero sky leaks beneath foundations or hedges, zero solid spheres inside foliage, and firm ground contact shadows, then clear `material_override = None`.
