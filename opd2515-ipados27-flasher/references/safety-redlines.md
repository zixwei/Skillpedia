# Safety Redlines — OPPO Pad Mini (OPD2515) iPadOS 27 Dual-Boot

Violating any rule below can break boot recovery, corrupt Android userdata, or violate copyright/device-identity boundaries. All scripts in `../scripts/` enforce these rules mechanically.

---

## 1. `p17 unixnu_esp` MUST Be `0700`, NEVER `EF00`

- **Allowed**: GPT Type Code **`0700`** — Microsoft Basic Data (`EBD0A0A2-B9E5-4433-87C0-68B6B72699C7`) formatted as FAT32 with 4096 B sectors.
- **Forbidden**: GPT Type Code **`EF00`** — EFI System Partition (`C12A7328-F81F-11D2-BA4B-00A0C93EC93B`).
- **Why**: SuperFb / GBL scans UFS LUNs in ascending order (**LUN0 → LUN4**) and binds the **first `EF00` partition** as its `efisp` configuration volume. Placing an `EF00` partition on LUN0 (`/dev/block/sda17`) hijacks the factory LUN4 `efisp` (`/dev/block/sde88`), breaking the SuperFb boot menu and `sfb-oneshot`. UEFI `SimpleFileSystemProtocol` natively mounts `0700` FAT32 partitions while SuperFb ignores `0700`, achieving 100% physical isolation.

## 2. Never Flash Protected Partitions

Zero bytes of the following partitions may ever be modified by dual-boot installation, upgrades, or rollback:

- `boot_a` / `boot_b`
- `abl_a` / `abl_b`
- `xbl_a` / `xbl_b` / `xbl_config_a` / `xbl_config_b`
- `sde88` (raw `efisp` block device — only the mounted `/mnt/vendor/persist/efisp/` directory is edited to add `UniXNU.efi` and a menu line in `BOOTENTRIES`)
- `persist` (raw block device)
- `userdata` (`p15`) and `SHNGDATA` (middle of `p16`)

Always preserve `/mnt/vendor/persist/efisp/ABL_normal.efi` and keep `Normal Boot:ABL_normal.efi` intact in `BOOTENTRIES`.

## 3. Never Run `adb reboot bootloader`

- `adb reboot bootloader` (and **Power + Vol-Down**) enters **stock Android ABL Fastboot**, which cannot boot UniXNU AArch64 EFI payloads and shows an Android icon/wrong product string.
- Always enter **GBL / SuperFb Fastboot** (`fastboot getvar product` → `canoe`) via **Vol-Up + Power** → release at `Entering Boot Menu` → wait 3 s → `Enter Fastboot`.
- For RAM testing, use `fastboot boot` only — **never** `fastboot flash`.

## 4. Mandatory Verified Backup Before Any Disk Mutation

- Run `backup_device.py` before modifying LUN0 GPT or `/mnt/vendor/persist/efisp/BOOTENTRIES`.
- `setup_dualboot_p17.py` and `rollback_factory.py` both refuse to touch the device unless `backup_dir/SHA256SUMS.txt` exists and passes a **4/4 exact SHA-256 verification** (`sda-gpt-primary.bin`, `sda-gpt-backup.bin`, `efisp-sde88.bin`, `BOOTENTRIES.orig`).
- `backup_device.py` refuses to overwrite an existing verified backup unless `--force` is explicitly provided.

## 5. Unique Per-Device `DRID v2` `IDENTITY.BIN`

- `DarwinBoot.efi` reads `\EFI\UniXNU\IDENTITY.BIN` (64-byte `DRID v2` record containing ECID, unicast MAC, Serial, and MLB).
- **Never** hardcode an ECID or copy another device's `IDENTITY.BIN`. `setup_dualboot_p17.py` generates a fresh record using `secrets.token_bytes(32)` and `atomic_upgrade_p17.py` asserts `IDENTITY.BIN` SHA-256 is byte-for-byte unchanged across kernel upgrades.

## 6. No macOS Boot Guard Keys & No `fb-10bit=1` on iPadOS 27

- **Omit Boot Guard keys** (`fallback`, `max_failures`, `boot_guard_platform`) from `unixnu.toml`: `Opd2515BootGuard` disarms only when macOS `WindowServer` signals readiness; iPadOS 27 boots `SpringBoard`, so enabling Boot Guard triggers spurious watchdog resets / slot fallbacks.
- **Omit `fb-10bit=1`** by default (pass `--allow-10bit` only for deliberate display debugging): the reference iPadOS 27 template uses 8-bit `fb-bgra=1` and `tu-cb=0` with `[ui] scale = 4`.
- **Keep `args` < 1020 bytes**: `DarwinBoot` allocates `CommandLine[1024]` and aborts with `EFI_BAD_BUFFER_SIZE` at `>= 1023` bytes.

## 7. Copyright & BYO-IPSW / Local Firmware Boundary

- Do **not** distribute Apple IPSW/OS/Cryptex/TrustCache/Data-seed files, precompiled `boot.img`/`kernel.macho`, or OPPO/Qualcomm firmware blobs (`gen80900_*`, `bdwlan.elf`, `regdb.bin`, `vpu40_1v.mbn`, `sensors_registry.bin`).
- Users build `SHNGROOT v2` locally from official Apple IPSW assets and extract hardware firmware strictly from their own rooted OPD2515.
