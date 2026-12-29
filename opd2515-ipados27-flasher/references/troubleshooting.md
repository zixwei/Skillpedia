# OPD2515 Dual-Boot & Flashing Troubleshooting Guide

Fast diagnosis for the most common boot, menu, fastboot, and USB issues on OPPO Pad Mini (`OPD2515`).

---

## 1. Stock Android ABL Fastboot (Icon) vs GBL Fastboot (`product=canoe`)

| Mode | Visual Cue | `fastboot getvar product` | How You Got There | Can Boot UniXNU? |
|---|---|---|---|---|
| **Stock ABL Fastboot** | Android robot / stock bootloader graphic | Not `canoe` | `adb reboot bootloader`, Power + Vol-Down, or holding Vol-Up too long | **NO** — run `fastboot reboot` and do not flash anything |
| **GBL / SuperFb Fastboot** | Plain white-on-black text `FASTBOOT MODE` | **`canoe`** | Power off → hold **Vol-Up** + press **Power** → release at `Entering Boot Menu` → wait 3 s → `Enter Fastboot` | **YES** (`fastboot boot` only) |

**Fix if stuck in stock ABL Fastboot**:
1. Run `fastboot reboot` (never `fastboot flash` or change active slot).
2. Power off completely (or hold Power 10 s for hard power-off).
3. Re-enter GBL Fastboot using the exact Vol-Up timing below.

---

## 2. Vol-Up SuperFb Boot Menu & `[ui] scale = 4`

### Exact Button Timing
1. Start from power-off (or right as the screen goes black during reboot).
2. Hold **Vol-Up** first, then press **Power**.
3. The instant white-on-black **`Entering Boot Menu`** appears, **release all buttons immediately** and wait ~3 seconds (SuperFb enforces an accidental-press guard delay).
4. Use **Vol-Up / Vol-Down** to highlight **`iPadOS 27`** (or **`Normal Boot`** for Android, or **`Enter Fastboot`** for GBL Fastboot), then press **Power**.

### Truncated UniXNU Menu Items
- OPD2515 has a `1680×2520` portrait panel; UniXNU's default `[ui] scale = 7` clips menu titles and shows only 2 items per screen.
- Ensure `[ui]` contains `scale = 4` in `\EFI\UniXNU\unixnu.toml` (see [../resources/unixnu.toml.template](../resources/unixnu.toml.template)). No `UniXNU.efi` rebuild is required.

---

## 3. Why Stock `BDS.efi` Ignores `0x3e` One-Shot Android Reboot

- XNU reboot helpers write SPMI v8 `PMK8550 sdam@7148` (`PPID 0x071`):
  - `0x7a` (`reason = 0x3d`): one-shot GBL Fastboot (`FASTBOOT MODE`).
  - `0x7c` (`reason = 0x3e`): one-shot boot to `Normal Boot` (`ABL_normal.efi`) **without** changing the saved SuperFb default entry.
- **Stock `BDS.efi` (upstream base build)** only checks standard reboot reasons and **ignores `0x3e`**, causing the tablet to reboot straight back into the saved default (`iPadOS 27`).
- **How to check**: In GBL Fastboot, run:
  ```bash
  fastboot getvar sfb-oneshot
  ```
  - Custom `opd2515` `BDS.efi` returns `0x3d,0x3e-...`.
  - If empty/unknown, you are running stock `BDS.efi`: use **Vol-Up** during boot to pick **`Normal Boot`** manually (or upgrade `BDS.efi` via the dedicated GBL procedure — never via `p17` flasher scripts).

---

## 4. `ipados-next` Fallback Recovery

Because `Opd2515BootGuard` is omitted on iPadOS 27 (it only disarms on macOS `WindowServer`), always pass `--rotate-to-next` to `atomic_upgrade_p17.py`:

1. **Before replacing `kernel-stable.*`**, `--rotate-to-next` copies your currently working `kernel-stable.*` into `kernel-next.*`.
2. **If a newly flashed `Stable` kernel fails to boot**:
   - Force power-off (hold **Power** 10 s).
   - Hold **Vol-Up** + **Power** → release at `Entering Boot Menu` → choose **`iPadOS 27`**.
   - In the UniXNU menu, select **`OPPO Pad Mini (OPD2515) - iPadOS 27.0.1 (Next)`** to immediately boot the previous known-good kernel.
3. **To restore `Stable` permanently**:
   - Boot **`Normal Boot`** (Android) → connect USB → re-run `atomic_upgrade_p17.py` with a known-good 5-file bundle, or run `rollback_factory.py --backup-dir <dir>` to revert dual-boot completely.

---

## 5. macOS USB Accessory Auth, Data-Cable & ADB Traps

- **macOS "Allow accessory to connect?" prompt**: On Apple Silicon Macs running macOS 13+, newly connected USB-C devices (Android ADB, GBL Fastboot, or UniXNU CDC-ACM/ECM) are blocked until you click **Allow** (or set **System Settings → Privacy & Security → Allow accessories to connect → Always / Ask for New Accessories**). If `adb devices` or `fastboot devices` is empty, unlock the Mac and replug the cable.
- **Charge-only / flakey USB-C cables & passive hubs**: Many high-wattage PD charging cables omit SuperSpeed/USB 2.0 data pairs cleanly or drop during large `adb push` transfers. Use a known-good **data-rated USB-C cable** plugged **directly into a host port**.
- **ColorOS Assistant port `5037` conflict**: ColorOS Assistant bundles an outdated `adb` (`29.0.6`) that fights modern Android Platform-Tools on TCP `5037`. Quit ColorOS Assistant completely and run `adb kill-server && adb start-server`.
- **`adb devices` shows `unauthorized`**: Unlock the tablet's Android screen and accept the RSA debugging fingerprint prompt.
- **KernelSU `su` denied for shell**: Open **KernelSU Manager → Superuser → menu (⋮) → Show system apps → enable `Shell (com.android.shell)`**.
- **Cold-read SHA-256 mismatch (exit code `4`)**: Usually indicates a loose cable, low battery, or dirty FAT32 state. Do **not** reboot into iPadOS; re-run `atomic_upgrade_p17.py` cleanly until cold-read verification returns exit `0`.
