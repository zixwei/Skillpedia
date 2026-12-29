# Local Asset Extraction & Kit Staging Guide (0→1)

Zero Apple, OPPO, or Qualcomm proprietary binaries are distributed in this repository. Use the four zero-dependency Python 3 standard-library scripts below to extract required firmware strictly from **your own rooted OPD2515** and prepare local Apple IPSW / ESP staging directories on your own host machine.

> **Compliance Rule**: NEVER commit extracted firmware (`vendor-fw-out/`, `inputs/`), Apple IPSW/DMG/SHNGROOT images, or `local-ipados27-kit/` / `esp-update/` directories to Git or public releases.

---

## Step 1: Extract Own-Device Vendor Firmware & Sensor Registry (`extract_vendor_fw.py`)

Runs **100% read-only** over Root ADB on your own OPPO Pad Mini (`OPD2515` / `OP6548L1`) booted into stock Android 16:

```bash
# Runtime blobs only (Iris 4 video decode + ADSP SSC IMU/Auto-Rotate/ALS/Mag)
python3 ./scripts/extract_vendor_fw.py --mode runtime --out ./vendor-fw-out --dry-run
python3 ./scripts/extract_vendor_fw.py --mode runtime --out ./vendor-fw-out

# Full build-time + runtime extraction (adds GPU + Wi-Fi BDF + optional BT firmware)
python3 ./scripts/extract_vendor_fw.py --mode build --out ./vendor-fw-build
```

### Exact Device Source Paths (Read-Only)

| Output File | Android 16 Source Path(s) | Purpose |
|---|---|---|
| `vpu40_1v.mbn` | `/vendor/firmware/` or `/vendor/firmware_mnt/image/` | Iris 4 hardware video decode (PAS 9) |
| `sensors_registry.bin` | `/vendor/etc/sensors`, `/odm/etc/sensor`, `/mnt/vendor/persist/sensors/registry`, `/sys/devices/soc0/*` | Deterministic `OPDSNSR1` archive preserving your unit's factory calibration (falls back to SM8845P `soc_id=727` `SYNTHETIC_SOCINFO`) |
| `gpu-firmware/gen80900_{gmu.bin,sqe.fw,zap.mbn}` | `/vendor/firmware/`, `/vendor/firmware_mnt/image/`, `/odm/firmware/` | Adreno 829 GPU / GMU / SQE / ZAP (`--mode build`) |
| `wifi-bdf/{bdwlan.elf,regdb.bin}` | `/odm/etc/wifi/wcn7750/` | WCN7750 board data & regulatory DB (`--mode build`) |
| `bt-firmware/{ornbtfw10.tlv,ornbtfw10.mbn,ornnv10.bin}` *(optional)* | `/vendor/bt_firmware/image/` | WCN7750 Orne BT firmware (at boot XNU reads UFS LUN4 `bluetooth_a` directly) |

Writes `SHA256SUMS.txt` and `manifest.json` in `--out` and verifies every file on disk.

---

## Step 2: Inspect Official iPadOS 27 IPSW & Build `SHNGROOT v2` (`extract_ipsw_ipados27.py`)

Download your official Apple iPadOS 27 IPSW (`24A446`) locally from Apple, then inspect or extract components on the host:

```bash
# 1. Inspect BuildManifest.plist, verify build == 24A446, and detect .aea encryption
python3 ./scripts/extract_ipsw_ipados27.py \
  --mode inspect-ipsw \
  --ipsw ./iPadOS_27.0.1_24A446_Restore.ipsw \
  --json

# 2. Extract kernelcache, DeviceTree, TrustCache, and rootfs members locally
python3 ./scripts/extract_ipsw_ipados27.py \
  --mode inspect-ipsw \
  --ipsw ./iPadOS_27.0.1_24A446_Restore.ipsw \
  --extract --out ./ipsw-extracted
```

If rootfs/Cryptex images are Apple Encrypted Archives (`.dmg.aea`), decrypt them locally using Apple's `/usr/bin/aea` (macOS) or `blacktop/ipsw` (`ipsw fw aea <file>.dmg.aea` on macOS/Linux/Windows).

Once you have decrypted raw APFS images (`OS` + `SystemOS`) and local `VROOT01` manifest headers (`OS/manifest.header.bin` and `SystemOS/manifest.header.bin` from your local UniXNU build):

```bash
# 3. Preview then assemble deterministic SHNGROOT v2 image (host file only; /dev/* refused!)
python3 ./scripts/extract_ipsw_ipados27.py \
  --mode build-shngroot \
  --decrypted-dir ./ipsw-decrypted \
  --vroot-dir ./verified-root-24A446 \
  --out ./shngroot-opd2515-24A446.img \
  --dry-run

python3 ./scripts/extract_ipsw_ipados27.py \
  --mode build-shngroot \
  --decrypted-dir ./ipsw-decrypted \
  --vroot-dir ./verified-root-24A446 \
  --out ./shngroot-opd2515-24A446.img
```

Verifies every `VROOT01` image SHA-256 and 4 KiB block `.vroot` hash table SHA-256, writes the 4096-byte `SHNGROOT` v2 manifest + companion `.json` (`manifest_sha256`), and never writes to raw block devices directly. To stream the verified image to `p16 unixnu` once `p16` is prepared, run:

```bash
adb exec-in "su -c 'dd of=/dev/block/by-name/unixnu bs=4194304 conv=fsync'" < ./shngroot-opd2515-24A446.img
adb exec-out "su -c 'dd if=/dev/block/by-name/unixnu bs=4096 count=1 2>/dev/null'" | shasum -a 256
```

Confirm the readback SHA-256 matches `manifest_sha256` in `shngroot-opd2515-24A446.json`.

---

## Step 3: Inspect or Resize Blank `SHNGDATA` Sparse Seed (`grow_data_seed.py`)

Inspect any `DBRDISK1` seed on any OS (macOS/Linux/Windows), or resize a 2 GiB base seed (`data-ram2g.dbr`) upward to match your tablet's SKU (`64`/`96`/`128 GiB` for 256 GB models, `306 GiB` for 512 GB models) on macOS:

```bash
# Cross-platform read-only inspection (DBRDISK1 extents, APFS NXSB/APSB UUIDs, p16 floor)
python3 ./scripts/grow_data_seed.py --mode inspect --base ./data-ram2g.dbr --json

# Dry-run capacity plan, then grow 2 GiB base seed -> 128 GiB (256 GB model) or 306 GiB (512 GB model)
python3 ./scripts/grow_data_seed.py --mode grow --base ./data-ram2g.dbr --out ./data-128g.dbr --gib 128 --dry-run
python3 ./scripts/grow_data_seed.py --mode grow --base ./data-ram2g.dbr --out ./data-128g.dbr --gib 128
```

- Always grow **strictly upward** from a 2 GiB base seed (shrinking a `306 GiB` seed is hard-refused).
- Uses the exact `p16` floor formula from [dualboot-architecture.md](./dualboot-architecture.md).

---

## Step 4: Unpack Locally Built Boot Image into `full-kit` or `upgrade-5` (`extract_esp_kit.py`)

Pure Python 3 stdlib Android Boot v0 + FAT32 unpacker — **no `mtools` and no `hdiutil` required**:

```bash
# A. Full dual-boot kit for first-time `setup_dualboot_p17.py --payload-dir ./local-ipados27-kit`
python3 ./scripts/extract_esp_kit.py \
  --boot-img ./out/opd2515-ipados27.img \
  --mode full-kit \
  --out ./local-ipados27-kit

# B. 5-file upgrade bundle for `atomic_upgrade_p17.py --upgrade-dir ./esp-update`
#    (add `--include-vroot` for a 6-file bundle when upgrading across self-built kernels with a new RSA-3072 anchor)
python3 ./scripts/extract_esp_kit.py \
  --boot-img ./out/opd2515-ipados27.img \
  --mode upgrade-5 \
  --out ./esp-update
```

Automatically embeds the validated iPadOS 27 `unixnu.toml` from [../resources/unixnu.toml.template](../resources/unixnu.toml.template) (rejecting Boot Guard keys, `fb-10bit=1` unless `--allow-10bit`, and `args >= 1020 B`) and generates `SHA256SUMS.txt`. Pass `--preserve-boot-args` (mutually exclusive with `--unixnu-toml`) to keep the embedded kernel `args` from your locally built `boot.img` (e.g. newer Wave 4+5 builds) while keeping the dual-slot `stable`/`next` template and safety checks, and pass `--include-vroot` with `--mode upgrade-5` whenever `kernel-stable.macho.vroot` must rotate alongside the kernel.
