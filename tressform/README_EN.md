![Tressform](docs/banner.webp)

# Tressform

[简体中文](README.md) | English | [日本語](README_JA.md)

Tressform is an Agent Skill for analyzing references and creating, continuing, locally refining, or read-only reviewing **stylized continuous thin-sheet hair** in **Blender**. It supports both single-view and multi-view references (single-view is currently recommended while multi-view consistency is being improved).

- **Approach**: Model hair with open, single-layer quad sheets of zero visual thickness, keeping the control cage editable and Subdivision Surface unapplied. Model wisps that affect the silhouette or negative space, and leave pure surface strands and shading to textures.
- **Core Capabilities**: Preserve visible reference traits, design unseen angles (such as side and back views), sculpt continuous wide surfaces with coplanar splits, verify strand paths and layer order across views, and deliver editable `.blend` files.
- **Not For**: Realistic particle hair or Hair Curves grooming.

---

## V0.2 Update Highlights

**V0.2** strengthens **pre-modeling reference analysis**, **coplanar fork control**, **interactive visual disambiguation**, and **cross-model robustness**:

- **Upgraded Pre-Modeling Reference Analysis & Visual Grouping ([visual-analysis.md](references/visual-analysis.md))**: Added a standalone **Reference Analysis & Grouping** entry mode. Inspect the illustration across three scales (**whole head → mid-level forms → fine detail**), trace both edges of a lock upward from tips and downward from supports, and use T-junction occlusion cues to separate painted strokes, wide-sheet ridges, coplanar forks, and independent layers. Established a **"preserve the look, revise the plan"** rule so initial strand groupings evolve freely against clay renders.
- **Decoupled Mesh Fork vs. Visible Opening ([Fork Comparison](references/examples.md#overlap))**: Separately control ridge divergence, the base-mesh fork row, and where the gap first opens in the reference view, backed by new matched clay and control-edge comparison figures (*early spread vs. post-fork overlap* on identical topology). Fine wisps that shape the silhouette or face-framing negative space can now be modeled explicitly.
- **Visual A/B Choice & Offline Comparison Tool ([choice.md](references/choice.md) · [compare_options.py](scripts/compare_options.py))**: When two readings lead to visibly different shapes, the agent can overlay dashed candidate paths on the reference or render matched clay views for you to choose (or you can delegate the decision). Includes a zero-dependency local HTML comparison generator with synchronized zoom and path-overlay toggles.
- **Cross-Model Robustness & Mid-Tier Model Optimization**: Clearer pre-modeling reading steps and staged clay verification significantly reduce reliance on frontier-only reasoning—delivering richer detail and stronger visual fidelity on flagship models (**GPT-6.3 Astra**), while dramatically improving structural quality on **Gemini-4 Neon** and lighter/mid-tier models like **Gemini Helium (Extra High)**.

---

## Showcase

All examples below were generated in Blender using this Skill, covering **New vs. Old Skill comparisons across models**, a **Tressform vs. 3D Diffusion comparison**, **cat-ear twin-bun long hair (with topology)**, **layered long wavy hair**, **layered short hair**, and a **high ponytail (single-view vs. multi-view)**:

### 1. V0.2 Comparison: V0.1 vs. V0.2 (Same Braided Low Side Bun Reference)
*Input: Same single front-view reference ｜ Pure clay 6-view renders — V0.1 on the left, V0.2 on the right*

#### ① GPT-6.3 Astra (High) · Richer Detail & Higher Visual Fidelity

| V0.1 (GPT-6.3 Astra) | V0.2 (GPT-6.3 Astra High) |
| :---: | :---: |
| ![V0.1 - GPT-6.3 Astra Clay](docs/showcase/braided-side-bun-astra-clay.jpg) | ![V0.2 - GPT-6.3 Astra High Clay](docs/showcase/braided-side-bun-astra-v2-clay.jpg) |

- **Highlights**: Compared with the V0.1 clay build, V0.2 produces noticeably richer layered bangs, delicate face-framing wisps, and crown stray strands; tighter, more dimensional braid-to-bun transitions; and fuller sweeping sheets across the back view—resulting in a cleaner silhouette and stronger visual fidelity to the reference.

#### ② Gemini-4 Neon · Major Jump in Layering & Flow Continuity

| V0.1 (Gemini-4 Neon) | V0.2 (Gemini-4 Neon) |
| :---: | :---: |
| ![V0.1 - Gemini-4 Neon Clay](docs/showcase/braided-side-bun-neon-v1-clay.jpg) | ![V0.2 - Gemini-4 Neon Clay](docs/showcase/braided-side-bun-neon-v2-clay.jpg) |

- **Highlights**: V0.1 produced stiff, blocky front sheets and coarse transitions across the side and back. With V0.2's visual grouping and clay-revision workflow, front and side locks become much lighter and better layered, the back wrap flows smoothly into the low side bun, and top/side volumes settle cleanly.

#### ③ Gemini Helium (Extra High) · Optimization for Lighter / Weaker Models

| V0.1 (Gemini Helium Extra High) | V0.2 (Gemini Helium Extra High) |
| :---: | :---: |
| ![V0.1 - Gemini Helium Extra High Clay](docs/showcase/braided-side-bun-helium-v1-clay.jpg) | ![V0.2 - Gemini Helium Extra High Clay](docs/showcase/braided-side-bun-helium-v2-clay.jpg) |

- **Highlights**: V0.1 tended to leave a bulging helmet-like shell on the back/side views with a loose crown. V0.2 eliminates the back dome shell in favor of layered sweeping sheets converging into the bun, while delivering finer bangs sub-locks and a cleaner side silhouette.

---

## V0.1 Showcase

### 2. Braided Low Side Bun: Tressform vs. 3D Diffusion Model (Same Reference)
*Input: Same single front-view reference ｜ Tressform Model: GPT-6.3 Astra (High / XHigh)*

| Tressform · Textured (GPT-6.3 Astra High / XHigh) | Tressform · Clay 6-View |
| :---: | :---: |
| ![Tressform Braided Low Side Bun - Textured](docs/showcase/braided-side-bun-astra.jpg) | ![Tressform Braided Low Side Bun - Clay](docs/showcase/braided-side-bun-astra-clay.jpg) |
| **3D Diffusion · Retextured by GPT-6.3 Astra** | **3D Diffusion · Clay 6-View** |
| ![Diffusion Braided Low Side Bun - Retextured by Astra](docs/showcase/braided-side-bun-diffusion-retextured.jpg) | ![Diffusion Braided Low Side Bun - Clay](docs/showcase/braided-side-bun-diffusion-clay.jpg) |

**Key Comparison Takeaways**:
- **Polycount & Topology Efficiency**: In this example, the Tressform hair mesh uses only **4,280 quads**, whereas the 3D diffusion model produces **nearly 5 million triangles**—a difference of orders of magnitude.
- **Structure & Layer Clarity**: Tressform's clay render keeps clean open thin-sheet layering with clear wrap-around flow across the back, distinct braids, side bun, and ribbons. In contrast, the diffusion clay mesh fuses the back and side strands into a solid mass with pinched, intersecting, and noisy strips around the bun and loose strands.
- **Shape Integrity Without Textures**: Even after GPT-6.3 Astra repaints the diffusion model's texture to improve the front look, inspecting the clay or side/back views reveals underlying fused blobs and uneven surfaces. Tressform's silhouette and flow hold up cleanly in pure clay without textures.
- **Editability & Downstream Pipeline**: Tressform delivers an editable continuous quad control cage with unapplied Subsurf—ready for silhouette tweaks, flow-aligned UVs, and rigging—whereas dense diffusion meshes are difficult to edit locally or rig cleanly by layer.

### 3. Cat-Ear Twin-Bun Long Hair (Textured / Clay / Topology)
*Input: Single front-view reference*

| Textured (4-View) | Clay (4-View) |
| :---: | :---: |
| ![Cat-Ear Twin-Bun Long Hair - Textured](docs/showcase/cat-ear-long-hair-textured.jpg) | ![Cat-Ear Twin-Bun Long Hair - Clay](docs/showcase/cat-ear-long-hair-clay.jpg) |

**Topology Showcase (Continuous Open Quad Sheets & Clean Coplanar Forks)**:

![Cat-Ear Twin-Bun Long Hair - Topology](docs/showcase/cat-ear-long-hair-topology.jpg)

### 4. Layered Long Wavy Hair
*Input: Single front view ｜ Model: GPT-6.3 Astra (High / XHigh)*

![Layered Long Wavy Hair](docs/showcase/long-wavy-hair-astra.jpg)

### 5. Layered Short Hair (Model Comparison)

| GPT-6.2 Sol (High) · Single Front View | GPT-6.3 Astra (High / XHigh) · Single Front View |
| :---: | :---: |
| ![Layered Short Hair - GPT-6.2 Sol](docs/showcase/short-hair-sol.jpg) | ![Layered Short Hair - GPT-6.3 Astra](docs/showcase/short-hair-astra.jpg) |

### 6. High Ponytail (Single-View vs. Multi-View)

> **Note**: Multi-view reference support in the current version is still being refined and will be improved in upcoming updates.

| Single Front View (GPT-6.3 Astra High / XHigh) | Multi-View Reference (Work in Progress) |
| :---: | :---: |
| ![High Ponytail - Single View](docs/showcase/ponytail-single-view-astra.jpg) | ![High Ponytail - Multi-View](docs/showcase/ponytail-multi-view.png) |

---

## Recommended Models & Reasoning Effort

- **Primary Recommendations**: **GPT-6.3 Astra** or **GPT-6.2 Sol** at **High** reasoning effort or above.
  - **Simpler hairstyles** (e.g., standard layered short hair): **GPT-6.2 Sol (High)** reliably completes the clay model; for higher-quality textures, repainting with **GPT-6.3 Astra** is recommended.
  - **Complex hairstyles** (e.g., braids, side buns, intricate layered long hair, high ponytails): **GPT-6.3 Astra (High / XHigh)** is recommended for the strongest visual fidelity, unseen-angle inference, and multi-pass refinement.
- **Gemini Series (Verified on the New Skill)**:
  - **Gemini-4 Neon**: Greatly improved on complex single-view side-braid references with clean layering and shared-sheet forks; for dense braids, still check alternating strand crossings and intersections.
  - **Gemini Helium (Extra High)**: Benefits noticeably from the upgraded reference analysis and dynamic grouping workflow, achieving much cleaner overall volume, layering, and back wrap-around (see comparisons above).
- **Claude Models**: Not tested yet (out of concern for account bans).

---

## Workflow Overview

Choose **Reference analysis** for an image-only study, **New build or approved redo**, **Continue**, **Local refinement**, or **Read-only review and comparison**. Full builds follow stages **A–G**: start with visual grouping on the reference, then revisit the plan on the clay model to decide where to share a wide sheet, fork a section, or separate layers.

When two readings would lead to visibly different shapes, the agent can [show you the alternatives](references/choice.md) using proposed paths or matched clay views, or you can delegate the choice. The [offline comparison tool](scripts/compare_options.py) supports synchronized zoom and optional path overlays using only the Python 3.9+ standard library or Blender's bundled Python.

| Stage | Focus | Reference |
| :---: | --- | --- |
| **A** | **Reading & Visual Grouping**: Trace both edges of a lock through turns and occlusions; separate visible features, inferred continuations, and free-design zones | [plan.md](references/plan.md) · [visual-analysis.md](references/visual-analysis.md) |
| **B** | **Volume & Primary Flow**: Plan missing-view paths first, block out volume and direction together, and lock reproducible reference cameras | [envelope.md](references/envelope.md) |
| **C** | **Primary Wide Sheets**: Build continuous control rows; trace full strand paths wherever hair wraps, hides/reappears, merges, or switches layers, and revisit grouping on clay | [surface.md](references/surface.md) · [structure.md](references/structure.md) |
| **D** | **Internal Shaping & Layering**: Adjust ridges and overlaps; separately verify where the mesh forks and where the gap first opens in the reference view | [deformation.md](references/deformation.md) · [layers.md](references/layers.md) · [Fork comparison](references/examples.md#overlap) |
| **E** | **Technical Verification**: Inspect clay renders, specular ribbons, topology, intersections, cross-sections, and unintended repetition/mirroring | [diagnosis.md](references/diagnosis.md) · [repetition.md](references/repetition.md) |
| **F** | **Artistic Review**: Put aside the initial plan and re-inspect the clean reference alongside clay renders; check visible accuracy, inferred regions, and cross-zone transitions | [artistic-review.md](references/artistic-review.md) |
| **G** | **Materials & Delivery**: Set up flow-aligned UVs, textures, neutral-gray solid viewport display, and reopen-file verification | [delivery.md](references/delivery.md) |

Read-only background inspection scripts (never saving over your `.blend` file) render orthographic clay/silhouette/gloss/part-ID views, control-edge overlays, per-strand intersection studies, and cross-section SVGs. See [evidence.md](references/evidence.md) and [trace.md](references/trace.md).

---

## Requirements & Installation

### Requirements
- Local **Blender** installation (invoked in background CLI mode).
- **Zero third-party Python dependencies**: All scripts use Blender's bundled Python (`bpy`, `bmesh`, `mathutils`, `numpy`) and the standard library.
- Cross-platform support for **Windows (PowerShell)**, **macOS (zsh)**, and **Linux (Bash)**. If `blender` is not on `PATH`, set `BLENDER_BIN` to the absolute path of the Blender executable.

### Installation

#### Option 1: Let Your Agent Install It (Recommended)

Paste the following prompt into **Claude Code, Codex, Antigravity (Agy), Cursor, DSH**, or any compatible Agent harness:

```text
Please install the Tressform skill for me:
1. Clone https://github.com/Lynays/tressform.git into the appropriate skills directory for this agent harness, keeping the folder name `tressform` (so `tressform/SKILL.md` exists along with `references/`, `assets/`, `scripts/`, and `agents/`).
2. Verify that Blender is installed locally (`blender --version`; if it is not on PATH, locate the Blender executable and tell me what to set for `BLENDER_BIN`).
3. Confirm that the skill is loaded and ready, then report the install path and detected Blender version.
```

#### Option 2: Manual Installation

Clone this repository into your agent's skills directory as `tressform`:

```bash
# Example: shared Agent Skills directory
git clone https://github.com/Lynays/tressform.git ~/.agents/skills/tressform
```

Common global skills paths by harness:
- **Shared / Cross-Agent**: `~/.agents/skills/tressform`
- **Claude Code**: `~/.claude/skills/tressform`
- **Codex**: `~/.codex/skills/tressform`
- **Antigravity (Agy)**: `~/.gemini/antigravity/skills/tressform`
- **Cursor**: `~/.cursor/skills/tressform`

### Usage Examples

**Full Build (Recommended)**:

```text
Use $tressform to build an editable hairstyle in Blender from the attached reference. Revise strand grouping as needed on the clay model, show visual comparisons when key shapes are ambiguous, verify the result, and deliver a .blend file.
```

**Pre-Modeling Reference Analysis Only**:

```text
Use $tressform to analyze the strand grouping, coplanar forks, and independent layers in this reference image first, and highlight any ambiguous areas for me to confirm before starting Blender.
```

---

## Repository Structure

```text
tressform/
├── SKILL.md              # Skill entry point and A–G workflow overview
├── agents/openai.yaml    # Display name and default trigger prompt
├── references/           # Stage guides, visual analysis, choice workflow, diagnostics & CLI docs
├── assets/               # Diagnostic & coplanar-fork comparison figures for local modeling issues
├── scripts/              # Blender modeling, rendering, geometry checks & offline image comparison (GPL-3.0-or-later)
├── docs/showcase/        # Showcase renders and Old vs. New Skill comparison figures for README
├── LICENSE               # License for Skill materials
└── scripts/COPYING       # Full GNU GPL v3 text
```

---

## Licensing

This repository uses a **dual-license structure**:

- **Skill Materials** (`SKILL.md`, `agents/`, `references/`, `assets/`, `docs/`, and other original materials without a separate notice): Governed by [LICENSE](LICENSE) (the Chinese terms govern). Individuals and studios may freely use the Skill to learn, create, and deliver commercial work and commissions without restriction on their output. Selling access to the Skill, bundling/integrating it into other projects, or offering it as a hosted service requires prior written permission (please contact the maintainer via GitHub Issues).
- **Python Scripts & GPL Code Examples** (`scripts/` and code blocks marked `SPDX-License-Identifier: GPL-3.0-or-later`): Separately licensed under **GPL-3.0-or-later**. See [scripts/COPYING](scripts/COPYING) for full terms.
