---
name: opd2515-ipados27-flasher
description: >-
  Guides reproducing the Build #51.7 (and archived Build #51.3 / Build #50) pure-source patchset locally
  (apply_build50_patches.py), local zero-binary asset extraction (own-device Android firmware,
  user-supplied iPadOS 27 IPSW / SHNGROOT v2, DBRDISK1 Data seeds, Boot v0 ESP kits), safe lossless
  Android and iPadOS 27 untethered dual-boot installation, 5-second atomic p17 kernel
  upgrades, 1-minute factory rollback, and boot troubleshooting on OPPO Pad Mini
  (OPD2515 / OP6548L1). Use when the user asks to apply Build #51.7 / Build #51.3 / Build #50 patches or build
  from source, extract firmware or IPSW assets, preflight, back up, create p17
  unixnu_esp, flash or upgrade iPadOS 27 kernels, roll back dual-boot, or diagnose
  GBL/SuperFb/UniXNU boot issues on OPD2515.
---

# OPPO Pad Mini (OPD2515) iPadOS 27 Dual-Boot Flasher

Zero-dependency Python 3 workflow for managing untethered **Android ↔ iPadOS 27** dual-boot on **OPPO Pad Mini (`OPD2515` / `OP6548L1`)** via Root ADB.

Read [safety-redlines.md](./references/safety-redlines.md) before running any mutating command. Always run `--dry-run` first and inspect JSON or text output before executing live writes.

## Non-Negotiable Safety Gates

- **Device lock**: Only `OPD2515` / `OP6548L1` with unlocked Bootloader (`ro.boot.flash.locked=0`, `ro.boot.verifiedbootstate=orange`) and Root ADB (`uid=0`).
- **Partition type lock**: `p17 unixnu_esp` **MUST** be GPT type `0700` (`EBD0A0A2-B9E5-4433-87C0-68B6B72699C7`). **NEVER** use `EF00` (hijacks LUN4 `sde88` `efisp`).
- **Forbidden targets**: Never flash `boot_a`, `boot_b`, `abl_*`, `xbl_*`, `sde88`, `persist`, or `userdata`. Never run `adb reboot bootloader`.
- **iPadOS 27 `unixnu.toml` rules**: Omit macOS Boot Guard keys (`fallback`, `max_failures`, `boot_guard_platform`), keep `[ui] scale = 4`, keep `fb-bgra=1` and `tu-cb=0`, omit `fb-10bit=1` unless explicitly requested with `--allow-10bit`, and keep `args` under 1020 bytes. See [unixnu.toml.template](./resources/unixnu.toml.template).
- **Per-device identity**: Generate a fresh CSPRNG 64-byte `DRID v2` `IDENTITY.BIN` per device; never reuse another device's `IDENTITY.BIN` or ECID.

All scripts accept `--dry-run`, `--json`, and (for ADB scripts) `--serial <adb-serial>`. Exit codes: `0` pass, `1` runtime/ADB failure, `2` invalid arguments/local input, `3` safety-gate refusal, `4` integrity/readback verification failure.

---

## Workflow 0 (Optional — Build #51.7 From Source)

Reproduce **Build #51.7 (`b51_7-39367ec1`)** locally on an Apple Silicon Mac from the 6 pure-text upstream patches under `patches/build51_7/` (`0` Apple/OPPO binaries in repo; legacy Build #51.3 & Build #50 remain archived at `patches/build51_3/` & `patches/build50/`; see [references/BUILD_FROM_SOURCE.md](./references/BUILD_FROM_SOURCE.md) for the full 6-step local build, 4K signing, and `gpuprobe=215` / `usbcon` checklist):

1. **Verify patch integrity & zero-binary hygiene offline** ([apply_build50_patches.py](./scripts/apply_build50_patches.py)):
   ```bash
   python3 ./scripts/apply_build50_patches.py --verify-only --json
   ```
2. **Dry-run check against an existing pinned checkout** (checks all 6 base commits + `git apply --check` without modifying files):
   ```bash
   python3 ./scripts/apply_build50_patches.py --workspace <dir> --dry-run --json
   ```
3. **Clone pinned upstreams + UniXNU submodules and atomically apply all 6 patches** into a new/empty `<dir>`:
   ```bash
   python3 ./scripts/apply_build50_patches.py --workspace <dir> --clone --apply --json
   ```
   Then follow [references/BUILD_FROM_SOURCE.md](./references/BUILD_FROM_SOURCE.md) to extract own-device firmware, build `Turnip` / `NativeAdrenoMetal.bundle` / `kernel.macho` / `opd2515-ipados27.img`, and unpack `local-ipados27-kit` or `esp-update` in Workflow 1 below.

---

## Workflow 1: Local Asset Extraction & Kit Staging (0→1)

Zero Apple, OPPO, or Qualcomm binaries are stored in this skill. Use these four host/read-only-ADB scripts to extract assets from **your own device** and **your own official Apple IPSW** (full details in [references/asset-extraction.md](./references/asset-extraction.md)):

1. **Extract own-device Android 16 firmware & `OPDSNSR1` sensor registry** (100% read-only ADB) ([extract_vendor_fw.py](./scripts/extract_vendor_fw.py)):
   ```bash
   python3 ./scripts/extract_vendor_fw.py --mode build --out ./vendor-fw-build --dry-run
   python3 ./scripts/extract_vendor_fw.py --mode build --out ./vendor-fw-build
   ```
2. **Inspect user-supplied iPadOS 27 (`24A446`) IPSW & assemble `SHNGROOT v2`** ([extract_ipsw_ipados27.py](./scripts/extract_ipsw_ipados27.py)):
   ```bash
   python3 ./scripts/extract_ipsw_ipados27.py --mode inspect-ipsw --ipsw ./iPadOS_27.0.1_24A446.ipsw --json
   python3 ./scripts/extract_ipsw_ipados27.py --mode build-shngroot \
     --decrypted-dir ./ipsw-decrypted --vroot-dir ./verified-root-24A446 \
     --out ./shngroot-opd2515-24A446.img
   ```
3. **Inspect or resize blank `DBRDISK1` `SHNGDATA` sparse seed** (`64/96/128 GiB` for 256 GB, `306 GiB` for 512 GB) ([grow_data_seed.py](./scripts/grow_data_seed.py)):
   ```bash
   python3 ./scripts/grow_data_seed.py --mode inspect --base ./data-ram2g.dbr --json
   python3 ./scripts/grow_data_seed.py --mode grow --base ./data-ram2g.dbr --out ./data-128g.dbr --gib 128 --dry-run
   ```
4. **Unpack locally built Android Boot v0 image into `full-kit` or 5-file `upgrade-5`** (pure Python FAT32, no `mtools`/`hdiutil`) ([extract_esp_kit.py](./scripts/extract_esp_kit.py)):
   ```bash
   python3 ./scripts/extract_esp_kit.py --boot-img ./out/opd2515-ipados27.img --mode full-kit --out ./local-ipados27-kit
   python3 ./scripts/extract_esp_kit.py --boot-img ./out/opd2515-ipados27.img --mode upgrade-5 --out ./esp-update
   ```

---

## Workflow 2: First-Time Lossless Dual-Boot Install

Use when `p16 unixnu` already contains `SHNGROOT v2` (and sufficient free tail space) and you want to create `p17 unixnu_esp` (512 MiB FAT32, 4096 B sectors) plus the SuperFb `iPadOS 27` menu entry.

1. **Read-only preflight** ([preflight_check.py](./scripts/preflight_check.py)):
   ```bash
   python3 ./scripts/preflight_check.py --json
   ```
   Confirm `model == OPD2515`, `device == OP6548L1`, unlocked BL, `uid=0`, detected storage SKU (`256GB` or `512GB`), `/mnt/vendor/persist/efisp/BOOTENTRIES` present, and sufficient `p16` headroom.
2. **Mandatory read-only backup** ([backup_device.py](./scripts/backup_device.py)):
   ```bash
   python3 ./scripts/backup_device.py --out ./opd2515-backup
   ```
   Dumps and cold-verifies `sda-gpt-primary.bin` (6×4K), `sda-gpt-backup.bin` (5×4K), `efisp-sde88.bin`, `BOOTENTRIES.orig`, and `SHA256SUMS.txt`. Refuses overwriting an existing verified backup without `--force`.
3. **Preview then apply `p17` setup** ([setup_dualboot_p17.py](./scripts/setup_dualboot_p17.py)):
   ```bash
   python3 ./scripts/setup_dualboot_p17.py \
     --backup-dir ./opd2515-backup \
     --payload-dir ./local-ipados27-kit \
     --dry-run

   python3 ./scripts/setup_dualboot_p17.py \
     --backup-dir ./opd2515-backup \
     --payload-dir ./local-ipados27-kit
   ```
   Verifies backup `SHA256SUMS.txt` (4/4) first, shrinks `p16` tail by 512 MiB, creates `p17` as `0700` (`sgdisk --verify`), formats 4096 B FAT32, generates a unique `DRID v2` `IDENTITY.BIN`, stages `UniXNU.efi`, `DarwinBoot.efi`, `unixnu.toml`, `kernel-stable.*`, `kernel-next.*`, and `scratch-data.img` with cold readback verification, and appends `iPadOS 27:UniXNU.efi` to `/mnt/vendor/persist/efisp/BOOTENTRIES`.
   - **Two-phase Android reboot resume (normal when `/data` is mounted)**: Because `/dev/block/sda15` (`/data`) is mounted on booted Android, the kernel may not expose `/dev/block/sda17` until reboot (`BLKRRPART EBUSY`). In that case, `setup_dualboot_p17.py` exits cleanly with `reboot_required: true` right after `sgdisk --verify`. Run `adb reboot`, wait for Android, then finish Phase 2:
     ```bash
     python3 ./scripts/setup_dualboot_p17.py \
       --backup-dir ./opd2515-backup \
       --payload-dir ./local-ipados27-kit \
       --skip-partition --format-p17
     ```
4. **Boot validation**: Reboot, hold **Vol-Up** on power-on until `Entering Boot Menu`, wait 3 s, choose `iPadOS 27` → `OPPO Pad Mini (OPD2515) - iPadOS 27.0.1 (Stable)`.
   - **First boot on a brand-new blank `p16`**: `NativeRamBlock` keeps an uninitialized `SHNGDATA` region in `Kept` mode unless `data-reset=1` is passed once (otherwise `disk2` returns `device is not ready` / `errno 16` and display stays black with `flips=0`). Add a temporary one-shot `[[entry]]` with `data-reset=1` appended to `args` (keeping `args < 1020 B`), boot it once to initialize `SHNGDATA`, then remove that entry so later boots keep all persisted data.

---

## Workflow 3: 5-Second Atomic `p17` Kernel Upgrade

Use when `p17 unixnu_esp` is already installed and you have a local 5-file (or 6-file with optional `.vroot` for cross-anchor self-built kernels) upgrade directory (`kernel-stable.macho`, `.adt`, `.gpuaddon`, `.trustcache`, optional `.vroot`, `unixnu.toml`, plus `SHA256SUMS.txt`).

1. **Preview with `--rotate-to-next`** (copies current on-device `kernel-stable.*` including `.vroot` into `kernel-next.*` before replacing `stable`) ([atomic_upgrade_p17.py](./scripts/atomic_upgrade_p17.py)):
   ```bash
   python3 ./scripts/atomic_upgrade_p17.py \
     --upgrade-dir ./esp-update \
     --rotate-to-next \
     --dry-run
   ```
2. **Apply atomic upgrade with cold-read verification**:
   ```bash
   python3 ./scripts/atomic_upgrade_p17.py \
     --upgrade-dir ./esp-update \
     --rotate-to-next
   ```
   Validates local `SHA256SUMS.txt` (5/5 or 6/6 with `.vroot`) and `unixnu.toml` safety rules, records `IDENTITY.BIN` SHA-256, writes each file via `.tmp → sync → mv`, unmounts, drops kernel page caches (`echo 3 > /proc/sys/vm/drop_caches`), remounts read-only, verifies cold-read SHA-256 of every staged file, and confirms `IDENTITY.BIN` is unchanged.

---

## Workflow 4: 1-Minute Factory Rollback

Use to completely undo `p17` and remove `iPadOS 27` from SuperFb without touching `sde88`, Android `userdata`, or `SHNGDATA`.

1. **Preview rollback** ([rollback_factory.py](./scripts/rollback_factory.py)):
   ```bash
   python3 ./scripts/rollback_factory.py --backup-dir ./opd2515-backup --dry-run
   ```
2. **Execute rollback**:
   ```bash
   python3 ./scripts/rollback_factory.py --backup-dir ./opd2515-backup
   ```
   Verifies `backup_dir/SHA256SUMS.txt` (4/4 exact match) BEFORE touching ADB, restores LUN0 backup+primary GPT with readback checks, restores `BOOTENTRIES.orig`, and removes `/mnt/vendor/persist/efisp/UniXNU.efi`. Then run `adb reboot`.

---

## Workflow 5: Troubleshooting & Deep References

Load only the reference file needed for the current question:

- **Build #50 (`b50-e062734a`) pure-source build, 6 pinned patches, 4K signing & boot-arg/usbcon guide**: [references/BUILD_FROM_SOURCE.md](./references/BUILD_FROM_SOURCE.md)
- **0→1 local asset extraction & zero-binary compliance guide**: [references/asset-extraction.md](./references/asset-extraction.md)
- **Hard safety boundaries & copyright rules**: [references/safety-redlines.md](./references/safety-redlines.md)
- **LUN0/LUN4 layout, 256G vs 512G math, 4K alignment, `DRID v2` binary spec**: [references/dualboot-architecture.md](./references/dualboot-architecture.md)
- **Old ABL vs GBL (`product=canoe`), Vol-Up menu, stock `BDS.efi` `0x3e`, Next-slot recovery, macOS USB traps**: [references/troubleshooting.md](./references/troubleshooting.md)
- **Clean iPadOS 27 `unixnu.toml` template**: [resources/unixnu.toml.template](./resources/unixnu.toml.template)
