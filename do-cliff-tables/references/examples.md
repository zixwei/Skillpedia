# Cliff-Bar Table Specimens

## Specimen 1: 12-Stage Chip Design & EDA Current State vs. Gaps (Golden Reference)

*Basis: composite synthesis of late-2026 live benchmarks (`CVDP`/`RTLLM`/`ChipBench` Lean-4 audit, `Chip First Exam` Analog 2608, `Build-A-Chip-Bench`, `AnalogPortBench`, `HWRE-Bench`, `ChiProgramBench`).*

```text
STAGE                  CLOSED MODELS    OPEN-WEIGHT      BENCHMARKS TODAY           STATUS / REAL GAP
────────────────────────────────────────────────────────────────────────────────────────────────────────
01 Workload Spec    │  ████████░░ 80% │  █████░░░░░ 50% │  Build-A-Chip-Bench      │ 🟡 Sizing mem/W/mm2 still weak
02 Architecture     │  ███████░░░ 70% │  ████░░░░░░ 40% │  Build-A-Chip / CHIA     │ 🟠 Rarely backtracks cleanly
03 Microarch (uArch)│  ███████░░░ 70% │  ████░░░░░░ 40% │  CHIA / ChiProgramBench  │ 🟠 PPA blind (only 11/102 beat)
04 RTL Coding       │  ██████████ 98% │  █████████░ 92% │  CVDP/RTLLM/ChipBench    │ 🟢 SATURATED & CONTAMINATED
05 Func/Formal Verif│  ███████░░░ 70% │  ██████░░░░ 55% │  CVDP-V / HardSecBench   │ 🟠 UVM closure & CWEs missing
06 Logic Synthesis  │  █████████░ 85% │  ███████░░░ 65% │  PostEDA / R2GSkills     │ 🟡 Works on Sky130/45nm
07 Floorplan & Macro│  ██████░░░░ 60% │  ███░░░░░░░ 30% │  Build-A-Chip / MAGE     │ 🟠 Congestion blind spots
08 Placement        │  ███████░░░ 70% │  ████░░░░░░ 40% │  Agentic-EDA / ISPD      │ 🟡 Strong on 2D RISC-V
09 Clock Tree (CTS) │  ██████░░░░ 60% │  ███░░░░░░░ 30% │  Build-A-Chip            │ 🟠 Multi-clock / hold fragile
10 Detailed Routing │  █████░░░░░ 50% │  ██░░░░░░░░ 15% │  Build-A-Chip (67 vs 11) │ 🔴 BIGGEST OPEN/CLOSED CHASM
11 Signoff (STA/PEX)│  ███░░░░░░░ 25% │  █░░░░░░░░░ 10% │  NONE public at <=7nm    │ 🔴 No MCMM / IR / EM / PEX
12 PV/Tapeout/HIL/RE│  ██░░░░░░░░ 20% │  █░░░░░░░░░ 10% │  HWRE / ChiProgramBench  │ 🔴 Atoms-in-loop & FW+Silicon
────────────────────────────────────────────────────────────────────────────────────────────────────────
ANALOG (Pre-layout) │  ██████████100% │  █████████░ 90% │  Chip First Exam (SKY130)│ 🟢 Pre-layout closed = 100%
ANALOG (Port/Layout)│  █████░░░░░ 54% │  █████░░░░░ 54% │  AnalogPortBench         │ 🔴 Post-layout/parasitics gap
```

**Why this layout works:**

- Pipeline order (`01` → `12`) makes the capability cliff visually unmistakable at a glance.
- Dual 10-step bars expose the open-vs-closed divergence (`04 RTL`: 98% vs 92%; `10 Routing`: 50% vs 15%) without requiring a chart image.
- A single divider line cleanly separates the secondary track (`ANALOG`) without creating a second wall of text.
- Every diagnosis ends with a concrete fact (`85%` broken specs, `11/102` PADP, `<=7nm`, `67 vs 11`) instead of vague qualifiers.

## Specimen 2: Service Migration & Test-Readiness Audit (Single-Series + Before/After)

```text
SUBSYSTEM              BEFORE           AFTER            GATE / SUITE               STATUS / REMAINING GAP
────────────────────────────────────────────────────────────────────────────────────────────────────────
01 Auth & Sessions  │  ██████████100% │  ██████████100% │  auth-integration (42)   │ 🟢 Parity proven; zero flake
02 Billing Webhooks │  ██████░░░░ 60% │  █████████░ 92% │  stripe-replay (118)     │ 🟡 2 idempotency retries left
03 Search Indexer   │  ████░░░░░░ 40% │  ████████░░ 80% │  reindex-bench           │ 🟡 P99 lag spikes on bulk load
04 Async Workers    │  ███░░░░░░░ 30% │  ██████░░░░ 60% │  queue-chaos             │ 🟠 DLQ replay lacks soak test
05 Disaster Restore │  █░░░░░░░░░ 10% │  ██░░░░░░░░ 20% │  NONE automated          │ 🔴 Manual runbook only; untested
```

## Bar Quantization Reference

Use half-up rounding `filled = floor((pct + 5) / 10)` and `empty = 10 - filled`:

- `0–4%`: `░░░░░░░░░░`
- `5–14%`: `█░░░░░░░░░`
- `15–24%`: `██░░░░░░░░`
- `25–34%`: `███░░░░░░░`
- `35–44%`: `████░░░░░░`
- `45–54%`: `█████░░░░░`
- `55–64%`: `██████░░░░`
- `65–74%`: `███████░░░`
- `75–84%`: `████████░░`
- `85–94%`: `█████████░`
- `95–100%`: `██████████`
