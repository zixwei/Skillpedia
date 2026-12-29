# OPD2515 Dual-Boot Storage Architecture & `DRID v2` Spec

Technical reference for OPPO Pad Mini (`OPD2515` / `OP6548L1`, SM8845P, UFS 4.0 with **4096-byte** logical & physical sectors).

---

## 1. UFS LUN0 & LUN4 Partition Layout

| LUN / Path | Partition | GPT Type | Purpose | Dual-Boot Policy |
|---|---|---|---|---|
| LUN0 `/dev/block/sda` | `p1..p14` | Vendor stock | Factory Android system partitions | **0 bytes touched** |
| LUN0 `/dev/block/sda15` | `p15 userdata` | Vendor F2FS (`A03A`) | Android user data | **0 bytes touched** during `p17` setup/upgrade/rollback |
| LUN0 `/dev/block/sda16` | `p16 unixnu` | Preserved (original GUID) | `SHNGROOT v2` at offset `0` + `SHNGDATA` at offset `20 GiB` | Tail shrunk by **512 MiB** (`131,072` 4K sectors) once |
| LUN0 `/dev/block/sda17` | `p17 unixnu_esp` | **`0700`** (`EBD0A0A2-B9E5-4433-87C0-68B6B72699C7`) | **512.00 MiB** 4096 B FAT32 ESP for UniXNU + Dual Slots | Created once; updated atomically on upgrades |
| LUN4 `/dev/block/sde88` | `efisp` (raw) | `EF00` (factory) | Holds `BDS.efi` (first 71 × 4K blocks) | **Read-only backup only; NEVER written** |
| `/mnt/vendor/persist/efisp/` | ext4 directory | Mounted by Android | Holds `ABL_normal.efi`, `BOOTENTRIES`, `tools/`, `UniXNU.efi` | Only `UniXNU.efi` + 1 menu line appended |

---

## 2. 512 GB vs 256 GB Capacity & Headroom Formula

`Opd2515` kernels size the `SHNGDATA` window dynamically from `p16 unixnu`. The strict minimum size of `p16` **after** shrinking 512 MiB for `p17` is:

```text
pages         = (data_gib * 1024^3) / 4096
bitmap_blocks = ceil(pages / 32768)
p16_min_bytes = 20 GiB                              (front SHNGROOT v2 guard)
              + (1 + bitmap_blocks + pages) * 4096  (SHNGDATA header + bitmap + data)
              + 1 GiB                               (tail safety guard)
```

| Storage SKU | LUN0 `/dev/block/sda` | Recommended Data Seed | Strict `p16` Floor | `p16` Before Shrink | `p16` After `-512 MiB` | `p17 unixnu_esp` |
|---|---:|---:|---:|---:|---:|---:|
| **12+512 GB** | `~474.3 GiB` (`509,272,391,680 B`) | `306 GiB` | `327.01 GiB` | `328.00 GiB` | `327.50 GiB` | `512.00 MiB` |
| **12+256 GB (iPadOS-first)** | `~235.9 GiB` | `128 GiB` | `149.004 GiB` | `150.00 GiB` | `149.50 GiB` | `512.00 MiB` |
| **12+256 GB (Balanced)** | `~235.9 GiB` | `96 GiB` | `117.003 GiB` | `118.00 GiB` | `117.50 GiB` | `512.00 MiB` |
| **12+256 GB (Light)** | `~235.9 GiB` | `64 GiB` | `85.002 GiB` | `86.00 GiB` | `85.50 GiB` | `512.00 MiB` |

- **4096 B Sector Alignment**: Every partition boundary is **1 MiB aligned** (`256 × 4096 B` sectors). `512 MiB = 131,072` sectors of 4096 B.
- **FAT32 Formatting**: `mkfs.vfat -F 32 -S 4096 -n UNIXNU_ESP /dev/block/sda17` (matching UFS 4.0 native 4096 B logical sectors so UEFI `SimpleFileSystemProtocol` mounts cleanly).
- **Space Budget on `p17` (512 MiB)**: Each iPadOS 27 kernel slot (`kernel.macho` ~95 MiB + `.gpuaddon` ~25 MiB + `.trustcache` ~90 KiB + `.adt` ~25 KiB) is ~120 MiB; two slots (`stable` + `next`) + `scratch-data.img` (~19 MiB) + EFI binaries (~200 KiB) use ~260 MiB out of 512 MiB, leaving >240 MiB free for atomic `.tmp` copies.

---

## 3. Mandatory 4-File Backup Geometry

| Backup File | Source | Exact Size / Offset |
|---|---|---|
| `sda-gpt-primary.bin` | `/dev/block/sda` | `6 × 4096 B = 24,576 B` starting at LBA `0` (`EFI PART` header at byte `4096`) |
| `sda-gpt-backup.bin` | `/dev/block/sda` | `5 × 4096 B = 20,480 B` starting at `LAST_LBA - 5` (`EFI PART` header at byte `16,384`) |
| `efisp-sde88.bin` | `/dev/block/sde88` | Full LUN4 `efisp` raw image (read-only archive; never re-flashed during dual-boot rollback) |
| `BOOTENTRIES.orig` | `/mnt/vendor/persist/efisp/BOOTENTRIES` | Original SuperFb menu file before adding `iPadOS 27:UniXNU.efi` |

`LAST_LBA = blockdev --getsize64 /dev/block/sda // 4096`.

---

## 4. `p17 unixnu_esp` FAT32 Directory Tree

```text
/EFI/
├── BOOT/
│   └── BOOTAA64.EFI                   (copy of UniXNU.efi)
└── UniXNU/
    ├── UniXNU.efi                     (UniXNU AArch64 menu bootloader)
    ├── unixnu.toml                    (iPadOS 27 config; see resources/unixnu.toml.template)
    ├── IDENTITY.BIN                   (unique 64-byte DRID v2 per-device identity)
    ├── Drivers/
    │   └── DarwinBoot.efi             (XNU UEFI loader)
    └── Payloads/
        ├── kernel-stable.macho        (+ .adt, .gpuaddon, .trustcache[, .vroot])
        ├── kernel-next.macho          (+ .adt, .gpuaddon, .trustcache[, .vroot])
        └── scratch-data.img           (PersistOverlay seed; never omit)
```

SuperFb `/mnt/vendor/persist/efisp/BOOTENTRIES` after setup:

```text
Normal Boot:ABL_normal.efi
%Android Tools:tools\ENTRIES
iPadOS 27:UniXNU.efi
```

---

## 5. `DRID v2` 64-Byte `IDENTITY.BIN` Binary Format

Exact byte-for-byte mirror of `DarwinIdentity.h` (`DarwinIdentityPack()` / `DarwinIdentityParse()` / `DarwinIdentityFromSeed()`):

| Offset | Size | Type | Field | Validation Constraint |
|---:|---:|---|---|---|
| `0x00` | `4 B` | ASCII | `magic` | Must equal `b"DRID"` |
| `0x04` | `2 B` | `<H` | `version` | Must equal `2` |
| `0x06` | `2 B` | bytes | `reserved0` | Must be `0x00 0x00` |
| `0x08` | `8 B` | bytes | `ecid` | Must be non-zero |
| `0x10` | `6 B` | bytes | `mac` | Non-zero unicast (`(mac[0] & 1) == 0`); seed derivation forces locally-administered unicast `(mac[0] & 0xFE) | 0x02` |
| `0x16` | `6 B` | bytes | `reserved1` | Must be all `0x00` |
| `0x1C` | `10 B` | ASCII | `serial` | 10 uppercase ASCII alphanumeric chars (`0-9A-Z`) |
| `0x26` | `17 B` | ASCII | `mlb` | 17 uppercase ASCII alphanumeric chars (`0-9A-Z`) |
| `0x37` | `5 B` | bytes | `reserved2` | Must be all `0x00` |
| `0x3C` | `4 B` | `<I` | `crc32` | `zlib.crc32(record[0:60]) & 0xFFFFFFFF` |

### CSPRNG Seed Derivation (`derive_drid_v2_from_seed`)

Given a 32-byte random seed from `secrets.token_bytes(32)` and alphabet `ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ"` (32 chars):

1. `h0 = SHA256(b"unixnu-darwin-identity-v2:" + seed)`
2. `h1 = SHA256(b"unixnu-darwin-identity-v2-ext:" + seed)`
3. `ecid = h0[0:8]` (if all zero, set `ecid[0] = 1`)
4. `mac = h0[8:14]`, with `mac[0] = (mac[0] & 0xFE) | 0x02`
5. `serial = "".join(ALPHABET[h0[14 + i] & 31] for i in range(10))`
6. `mlb = "".join(ALPHABET[h1[i] & 31] for i in range(17))`
7. Pack into 64 bytes and compute little-endian IEEE CRC-32 over bytes `[0:60]`.
