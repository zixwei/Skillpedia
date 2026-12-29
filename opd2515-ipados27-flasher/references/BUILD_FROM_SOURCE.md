# Build #51.7 (`b51_7-39367ec1`) From Source — OPPO Pad Mini (OPD2515) iPadOS 27.0.1 (`24A446`)

Reproduce our exact live-verified **Build #51.7 (`b51_7-39367ec1`)** kernel, drivers, `NativeAdrenoMetal.bundle`, and `p17` upgrade kit locally from pure-text source patches — with **zero Apple, OPPO, or Qualcomm binaries stored in this repository**. (Superseded `Build #51.3` `b51_3-a6f551bb` and `Build #50` `b50-e062734a` patchsets remain archived under `patches/build51_3/` and `patches/build50/`.)

> **Compliance & Separation of Inputs**:
> 1. **Pure-Text Patchset (`patches/build51_7/`)**: 6 UTF-8 unified patches (`0` binary hunks), retaining each upstream repository's SPDX license (`BSD-2-Clause-Patent` / `MIT`; see [`patches/build51_7/LICENSE.md`](../../../patches/build51_7/LICENSE.md)).
> 2. **Official Apple IPSW (BYO-IPSW)**: Download iPadOS 27.0.1 (`24A446`, `iPad17,3` / `J820AP`) directly from Apple on your own build host.
> 3. **Own-Device Hardware Firmware**: Extract GPU, Wi-Fi BDF, Iris 4 video decode, and factory-calibrated ADSP sensor registry blobs strictly read-only from your own rooted OPPO Pad Mini (`OPD2515` / `OP6548L1`) via [`extract_vendor_fw.py`](../scripts/extract_vendor_fw.py).
> 4. **Local Personal Build Only**: Because linked kernel images incorporate `GPL-2.0-only` Qualcomm Iris driver code and Apple `24A446` prelink inputs, keep locally built `boot.img` / `kernel.macho` / `.gpuaddon` / `.trustcache` strictly for personal use on your own device and **never redistribute** them.

---

## 1. Pinned Upstream Base Commits & Patchset (`patches/build51_7/`)

All 6 patches in [`patches/build51_7/manifest.json`](../../../patches/build51_7/manifest.json) are pinned to exact 40-character upstream base commits:

| # | Patch File | Upstream Repository | Pinned Base Commit | Target Path in Workspace | Upstream License |
|---|---|---|---|---|---|
| 1 | `opd2515-release.patch` | `https://github.com/GuangYiDing/OPPO-Pad-Mini-macOS-Release.git` | `a37fbc5ac46bce28b51e70884ec14977ab74fd40` (`a37fbc5`) | `.` | `BSD-2-Clause-Patent` |
| 2 | `unixnu.patch` | `https://github.com/GuangYiDing/UniXNU.git` | `d04083801401a720873e8facd3d19a2195b94182` (`d040838`) | `work/UniXNU` | `BSD-2-Clause-Patent` (`patches/mesa/*`: `MIT`) |
| 3 | `adreno-metal.patch` | `https://github.com/GuangYiDing/AdrenoMetal.git` | `3259f3a09f7381f622c9a093380e07234a4061d7` | `work/UniXNU/drivers/AdrenoMetal` | `MIT` |
| 4 | `gop-framebuffer.patch` | `https://github.com/UniXNU/GopFramebuffer.git` | `2bb3503f0d6206a14011abe5104448e82700f19d` | `work/UniXNU/drivers/GopFramebuffer` | `BSD-2-Clause-Patent` |
| 5 | `software-aes.patch` | `https://github.com/UniXNU/SoftwareAES.git` | `e060206f9128b40569edf12b46991828fa4633d3` | `work/UniXNU/drivers/SoftwareAES` | `BSD-2-Clause-Patent` |
| 6 | `xnu-prelink.patch` | `https://github.com/GuangYiDing/XnuPrelink.git` | `13de59f8d644a3748385f6f0757e0cb9cf4ba52f` | `work/UniXNU/kits/XnuPrelink` | `BSD-2-Clause-Patent` |

What each patch carries for Build #51.7:
- **`opd2515-release.patch`**: `board/opd2515/board.toml` (`ipados-27.0.1-24A446` overrides, `text_fixups`, `kernel_args`), `opd2515_ipados27_defconfig`, `patches/xnu-ipados27/*`, `patches/xnu/{0009,0041,0042,0053,0054,0070..0086}` (upstream UFS parallel/coherent/AH8 + dev-assertion strip), OPD2515 kernel drivers: Display/DPU/OLED sleep-wake + 2.0 ms ALS wake, GPU DCVS OPP 13 `975 MHz` boot floor + 3.4× 195 MHz cold-wake/fast-ramp fix + 200 ms idle floor + 40/240 ms split IFPC + `SurfaceGenTable`, unthrottled charging thermal balance (`43°C`), 4.0 s momentum scroll & 28–120 Hz `fastSwap`, GT9966 19 MHz / 17.1 MHz SPI + ~170 ms anti-touch baseline self-healing + HBP rank-1 OLED beat CMR + `smoothLevel=1`, `IrisSession`/`VtHost` YouTube AV1 seamless playback fix (no mid-video auto-skip), single-pass 4-strip SWAR-CCM 30 fps kernel ISP + Virtual UVC 30 fps pacing fix + DW9800W 11-step directional CDAF & oneshot-to-CAF auto-resume + Rear SC1320CS fine-gain `0x3e07` register fix (`0x3e06=0x00`) + damped 50 Hz anti-banding AE (`10 ms` quantization + 15% band hysteresis), Wi-Fi/AWDL/BT/Audio/Buttons/Sensors, `Opd2515BootPolicy.c`, `opd-debugd`, `OPDControl.ipa` source, and 64/64 ASan/UBSan host unit tests (`camera_host_test` 20/20, `touch_host_test` 23/23, `touch_eval_bench` 24/24, `power_host_test`).
- **`unixnu.patch`**: iPadOS 27 `scripts/appsync/{BacklightMode.m,appinst.m,build.py}`, `scripts/unixnu/devicetree.py`, `patches/xnu-12377/native-4k-shared-region-slide.patch`, `tests/macos/test_software_aes_selectors.py`, and 6 Mesa Turnip patches (A8xx disjoint tile cull, autotune GMEM small MSAA transient, Darwin BO cache VA & unlocked evict, lazy pipeline cache, surface lock waits, and Fix A no disk-cache echo on load, registered in `scripts/data/adreno-compiler-inputs.json`).
- **`adreno-metal.patch`**: Render-server (`backboardd`) dedicated dual-core async Vulkan encode thread (inline encode kept for non-render-server apps), iPadOS desktop wallpaper fix (`METAL2VULKAN_HONEST_SAMPLES=0` on `!TARGET_OS_OSX`, preserving `supportsTextureSampleCount:4`), default `CI_ENABLE_MPS=0` on iPadOS (69.3× faster `CIBoxBlur`), `0101-runtime-surface-lock-waits-and-write-access.patch`, `nmb-cache-publish` exponential backoff, single-ring `waitUntilScheduled` fast path, `WeatherXr10Format.h`, and `OpdCameraBuiltInShim.h` (blocking no-ANE Espresso/Vision/ANODv5 neural burn in `cameracaptured`: `88.4°C -> 37.6°C`).
- **`gop-framebuffer.patch`**: `NativeLatchSchedule.h` & `NativeLegacyDisplay.cpp` (`120 Hz` latch scheduling, swap/display-watch pacing, OLED wake-flash defer-to-CoreBrightness).
- **`software-aes.patch`**: `NativeAES.cpp` (`24A446` FairPlay UID1 selector coverage & ARMv8 crypto updates).
- **`xnu-prelink.patch`**: `fileset_layout.py` & `24A446` OPD2515 fileset symbol fixtures.

---

## 2. Host Prerequisites (Apple Silicon macOS)

- **Host OS & SDKs**: Apple Silicon Mac (macOS 15+) with full **Xcode** installed (`xcode-select -s /Applications/Xcode.app`, providing both `iphoneos` and `macosx` SDKs) and **≥ 55 GB** free disk space for first-time IPSW decryption + XNU/Mesa/Rust builds.
- **Core CLI & Cross-Build Toolchain**:
  ```bash
  brew install python@3.12 llvm lld zstd mtools dtc cmake unifdef android-platform-tools blacktop/tap/ipsw
  ```
  > **Python version note**: The flasher/patcher scripts in this repository run on Python 3.9+ (stdlib only), whereas `work/UniXNU/unixnu` requires **Python ≥ 3.11** (for stdlib `tomllib`). Put Homebrew Python and LLVM ahead on `PATH` when building:
  > ```bash
  > export PATH="/opt/homebrew/opt/python@3.12/bin:/opt/homebrew/opt/llvm/bin:$PATH"
  > ```
- **Mesa Turnip + Rust `AdrenoMetal` Bridge Dependencies** (required for first-time build of `NativeAdrenoMetal.bundle` / `libvulkan_freedreno.dylib`):
  ```bash
  brew install bison glslang shaderc spirv-tools meson ninja
  rustup toolchain install 1.98.0 --profile minimal --component rust-src
  ```
  (`scripts/build-adreno-metal-bridge.py` invokes `cargo +1.98.0 -Z build-std=std,panic_unwind` for `arm64e-apple-ios` with `RUSTC_BOOTSTRAP=1`.)

---

## 3. Step-by-Step Local Build Flow

### Step 1 — Verify, Clone Pinned Upstreams & Apply All 6 Patches

Run from the root of this `opd2515-ipados27-flasher` repository using [`apply_build50_patches.py`](../scripts/apply_build50_patches.py) (stdlib-only, Python 3.9+):

```bash
# 1a. Offline integrity + zero-binary verification of all 6 patches in patches/build51_7/ (default)
python3 skills/opd2515-ipados27-flasher/scripts/apply_build50_patches.py --verify-only --json

# 1b. If you ALREADY have a clean pinned checkout at <dir>, dry-run check without modifying files:
python3 skills/opd2515-ipados27-flasher/scripts/apply_build50_patches.py \
  --workspace <dir> --dry-run --json

# 1c. Recommended (fresh build): clone all 6 pinned upstreams + UniXNU submodules into a new/empty <dir>,
#     atomically run the full SHA-256 + commit + `git apply --check` gate, then apply all 6 patches:
python3 skills/opd2515-ipados27-flasher/scripts/apply_build50_patches.py \
  --workspace <dir> --clone --apply --json
```

> **Note**: `--clone` requires a new or empty `<dir>`. If you ran `--clone --dry-run` first, omit `--clone` on the subsequent `--apply` call (`--workspace <dir> --apply --json`). Exit codes: `0` OK, `1` runtime/git error, `2` usage/missing manifest, `3` safety/integrity refusal.

### Step 2 — Extract Own-Device OPD2515 Firmware (Read-Only ADB)

Boot your own rooted **OPPO Pad Mini (`OPD2515`)** into stock Android 16 with USB debugging enabled and run:

```bash
python3 skills/opd2515-ipados27-flasher/scripts/extract_vendor_fw.py \
  --mode build --out <dir>/vendor-fw-build --dry-run

python3 skills/opd2515-ipados27-flasher/scripts/extract_vendor_fw.py \
  --mode build --out <dir>/vendor-fw-build
```

Stage the extracted own-device blobs into `<dir>/inputs/` (gitignored; verified by `board/opd2515/scripts/build-opd2515-drivers.py` against `board/opd2515/configs/*.pins`):

```bash
mkdir -p <dir>/inputs/gpu-firmware <dir>/inputs/wifi-bdf \
         <dir>/inputs/video-firmware <dir>/inputs/sensors-registry <dir>/vendor-fw-out
cp <dir>/vendor-fw-build/gpu-firmware/gen80900_{gmu.bin,sqe.fw,zap.mbn} <dir>/inputs/gpu-firmware/
cp <dir>/vendor-fw-build/wifi-bdf/{bdwlan.elf,regdb.bin}               <dir>/inputs/wifi-bdf/
cp <dir>/vendor-fw-build/vpu40_1v.mbn                                  <dir>/inputs/video-firmware/
cp <dir>/vendor-fw-build/vpu40_1v.mbn                                  <dir>/vendor-fw-out/
cp <dir>/vendor-fw-build/sensors_registry.bin                          <dir>/inputs/sensors-registry/
cp <dir>/vendor-fw-build/sensors_registry.bin                          <dir>/vendor-fw-out/
```

> **ColorOS minor-version `gen80900_zap.mbn` pin note**: Different ColorOS 16 CN minor releases ship slightly different signed `gen80900_zap.mbn` blobs (same `12,088 B` size, e.g. `2d221950…` on `16.0.8.310(CN01)` vs `faf5692a…` on newer builds). If `build-opd2515-drivers.py` reports a SHA-256 pin mismatch on `gen80900_zap.mbn`, update `board/opd2515/configs/gpu-firmware.pins` to match your own tablet's extracted `gen80900_zap.mbn` SHA-256.

### Step 3 — Configure `unixnu.local.toml`, Select iPadOS 27 Defconfig & Fetch Sources / Official `24A446` IPSW

Create `<dir>/work/UniXNU/unixnu.local.toml` (gitignored):

```toml
[build]
device = "../../board/opd2515"
clang_bin = "/opt/homebrew/opt/llvm/bin"
# Use a unique 16-hex value for your own build host; runtime per-device identity is
# overridden by your unique CSPRNG 64-byte DRID v2 IDENTITY.BIN on p17.
unique_chip_id = "0000060525150001"
```

Select the iPadOS 27 defconfig, fetch pinned Apple open-source references (`xnu-12377.121.6`, `corecrypto`, `libpthread`, `IOStorageFamily`, `IOHIDFamily`, etc.), and fetch/decrypt your official Apple **iPadOS 27.0.1 (`24A446`)** IPSW components:

```bash
cd <dir>/work/UniXNU
export PATH="/opt/homebrew/opt/python@3.12/bin:/opt/homebrew/opt/llvm/bin:$PATH"
unset SDKROOT

./unixnu defconfig opd2515_ipados27_defconfig
./unixnu fetch

# Fetch KernelCache, DeviceTree, and Apple TrustCaches from your local IPSW (or Apple CDN):
./unixnu ipsw fetch --ipsw /path/to/iPad17,1,iPad17,2,iPad17,3,iPad17,4_27.0.1_24A446_Restore.ipsw
```

Decrypt the `24A446` rootfs (`OS`) and `Cryptex1,SystemOS` `.dmg.aea` images locally (using `/usr/bin/aea` on macOS or `ipsw fw aea`) into `<dir>/work/UniXNU/out/ipsw/24A446/` (see [asset-extraction.md](./asset-extraction.md) for `extract_ipsw_ipados27.py --mode inspect-ipsw`).

### Step 4 — Build iPadOS 27 GPU Plugin (`Turnip` + `NativeAdrenoMetal.bundle`), Runtime Addon & Owner TrustCache

Build the `arm64e` iPadOS 27 Vulkan/Metal graphics stack (`ios27` target — automatically applies all 38 pinned Mesa patches in `scripts/data/adreno-compiler-inputs.json`, including `turnip-no-disk-cache-echo-on-load.patch`, and 4K-signs every Mach-O with `--pagesize 4096`):

```bash
cd <dir>/work/UniXNU
export PATH="/opt/homebrew/opt/python@3.12/bin:/opt/homebrew/opt/llvm/bin:$PATH"
unset SDKROOT

# 4a. First-time runtime build: generates
#     out/opd2515/ipados-27.0.1-24A446/opd2515_ipados27/runtime/{appsync-addon.bin,owner-trust.bundle,data.dbr}
#     (compiles Mesa Turnip ios27, Rust AdrenoMetal bridge, 4K-signed NativeAdrenoMetal.bundle,
#      wallpapers, AppSync/unixnu-appinst/BacklightMode, and merges Apple 24A446 TrustCaches + owner CDHashes).
#     Note: board.toml ships with [os_overrides."ipados-27.0.1-24A446".payload.runtime] enabled = false
#     and omits "AdrenoMetal" from components.include so incremental kernel builds stay fast and do not
#     require Adreno740 kernel archives. For the very first `./unixnu runtime --init-data`:
#       1. Temporarily set enabled = true under [os_overrides."ipados-27.0.1-24A446".payload.runtime]
#          AND temporarily add "AdrenoMetal" to components.include (and ensure tree/patches/mesa/* links
#          to work/UniXNU/patches/mesa/).
#       2. Run `./unixnu runtime --init-data`.
#       3. Set enabled = false AND remove "AdrenoMetal" from components.include before `./unixnu kernel`
#          (leaving "AdrenoMetal" in components.include causes `./unixnu kernel` to ask for Adreno740).
./unixnu runtime --init-data
```

Once `runtime/` is generated:
1. *(256 GB / 512 GB Data seed sizing)* If you want a larger blank `DBRDISK1` Data seed (`64`/`96`/`128 GiB` for 256 GB models, `306 GiB` for 512 GB models), grow the base seed upward with [`grow_data_seed.py`](../scripts/grow_data_seed.py) (see [asset-extraction.md](./asset-extraction.md)).
2. *(Optional developer-only `opd-debugd`)* `opd-debugd` is a developer TCP diagnostic daemon and is **NOT required** to boot, flash, or use GPU/camera/Wi-Fi/audio. Its staging helper (`board/opd2515/tools/opd-debugd/build_and_stage.py`) expects an `appsync-addon.bin` that already contains `xpc/launchd.plist` (which a bare iPadOS 27 `runtime` build does not generate unless `xpc/launchd.plist` is merged from rootfs `/System/Library/xpc/launchd.plist` first). Normal users can skip this step completely:
   ```bash
   cd <dir>
   python3 board/opd2515/tools/opd-debugd/build_and_stage.py --compile-only   # optional compile check only
   ```
3. *(Optional companion control app)* Build `OPDControl.ipa` locally:
   ```bash
   python3 tools/ios/OPDControl/build_ipa.py
   ```
4. Pin the generated runtime files in `<dir>/work/UniXNU/unixnu.local.toml` (and keep `enabled = false` under `[os_overrides."ipados-27.0.1-24A446".payload.runtime]` in `board.toml` so future kernel rebuilds preserve your Data UUID and skip recompiling Mesa/Rust):
   ```toml
   owner_trust_cache = "out/opd2515/ipados-27.0.1-24A446/opd2515_ipados27/runtime/owner-trust.bundle"
   gpu_addon         = "out/opd2515/ipados-27.0.1-24A446/opd2515_ipados27/runtime/appsync-addon.bin"
   data_ramdisk      = "out/opd2515/ipados-27.0.1-24A446/opd2515_ipados27/runtime/data-128g.dbr"
   ```

> **Rebuilding only `NativeAdrenoMetal.bundle` after editing `drivers/AdrenoMetal/*`**:
> ```bash
> cd <dir>/work/UniXNU
> python3 scripts/build-adreno-metal-plugin.py --target ios27 --no-replay --reuse-bridge
> ```
> Then verify `codesign --verify --strict --deep build/adreno-metal-plugin27/NativeAdrenoMetal.bundle` (`Page size=4096`), repack `appsync-addon.bin` with `scripts/make-gpu-addon.py` + `scripts/addon-add-dir.py`, and regenerate `owner-trust.bundle` with `scripts/trust-append-module.py` so **every** 4K-signed Mach-O's CDHash matches `owner-trust.bundle` with zero stale hashes.

### Step 5 — Compile Kernel, Verify Drivers & Build Payload

```bash
cd <dir>/work/UniXNU
export PATH="/opt/homebrew/opt/python@3.12/bin:/opt/homebrew/opt/llvm/bin:$PATH"
unset SDKROOT

./unixnu kernel
./unixnu payload
```

What `./unixnu kernel` validates automatically:
- Runs `board/opd2515/scripts/build-opd2515-drivers.py`: compiles all OPD2515 `arm64e` kernel drivers with `-Wall -Wextra -Werror -mgeneral-regs-only`, checks firmware `.pins` SHA-256s, runs `driver_obj_audit.py` (`0` errors, stack bounds, `0` FP/SIMD instructions), and verifies Virtual UVC PAC vtables via `build_uvc_24a446.py`.
- Builds the `fileset-reference` LTO reference and runs `kits/XnuPrelink/emit_prelink.py` against your `24A446` `kernelcache.decompressed` (expected baseline: `missing=2`, `0` new missing symbols).
- Generates `out/opd2515/ipados-27.0.1-24A446/opd2515_ipados27/{kernel/kernel.macho, payload/payload.img}`.

*(Optional — First-time `p16` install only)* Assemble and verify the `14.67 GiB` `SHNGROOT v2` image against the `VROOT01` headers emitted during `./unixnu kernel`:

```bash
cd <dir>
python3 scripts/build_shngroot_ipados27.py
```

*(Optional)* Run host ASan/UBSan unit tests (e.g., `work/UniXNU/tests/macos/test_software_aes_selectors.py`, `tests/power_host_test.cpp`, `tests/agx_surface_gen_host_test.cpp`, `tests/camera_host_test.cpp`, `tests/camera_shim_host_test.mm`).

### Step 6 — Pack Android Boot v0 Image & Stage `full-kit` / 5-File `esp-update`

Pack `out/opd2515-ipados27.img` using `scripts/pack_bootimg.py` (use either locally built EDK2 `UniXNU.efi` / `DarwinBoot.efi` or the open-source EFI binaries under `releases/efi/` from the pinned base repo):

```bash
cd <dir>
python3 scripts/pack_bootimg.py \
  --unixnu-efi releases/efi/UniXNU.efi \
  --payload work/UniXNU/out/opd2515/ipados-27.0.1-24A446/opd2515_ipados27/payload/payload.img \
  --darwinboot-efi releases/efi/DarwinBoot.efi \
  --no-identity-bin \
  --output out/opd2515-ipados27.img
```

> **Per-Device Identity**: Keep `--no-identity-bin` when packing a generic image; `setup_dualboot_p17.py` generates a unique CSPRNG 64-byte `DRID v2` `IDENTITY.BIN` directly on your tablet's `p17`, and `atomic_upgrade_p17.py` preserves it untouched across upgrades. (For `fastboot boot` RAM testing, generate your own gitignored `out/.opd2515-identity.bin` via `pack_bootimg.py --write-identity-bin out/.opd2515-identity.bin --seed <your-private-seed>` — never share or commit it.)

Unpack `out/opd2515-ipados27.img` with this repo's pure-Python [`extract_esp_kit.py`](../scripts/extract_esp_kit.py) (zero `mtools`/`hdiutil` needed):

```bash
# For first-time dual-boot install (`setup_dualboot_p17.py --payload-dir ./local-ipados27-kit`):
python3 <flasher-repo>/skills/opd2515-ipados27-flasher/scripts/extract_esp_kit.py \
  --boot-img <dir>/out/opd2515-ipados27.img \
  --mode full-kit \
  --out ./local-ipados27-kit

# For 5-second atomic p17 upgrade (`atomic_upgrade_p17.py --upgrade-dir ./esp-update --rotate-to-next`):
# Add `--include-vroot` when upgrading across a freshly generated local RSA-3072 root anchor so
# `kernel-stable.macho.vroot` is also rotated (including `stable -> next`) and cold-verified 6/6.
python3 <flasher-repo>/skills/opd2515-ipados27-flasher/scripts/extract_esp_kit.py \
  --boot-img <dir>/out/opd2515-ipados27.img \
  --mode upgrade-5 \
  --include-vroot \
  --out ./esp-update
```

Then proceed directly to **Workflow 2** (`setup_dualboot_p17.py`) or **Workflow 3** (`atomic_upgrade_p17.py --rotate-to-next`) in [SKILL.md](../SKILL.md).

---

## 4. Critical Boot-Arg & Build Pitfalls (Read Before Flashing!)

Builders mixing configs from older community forks often hit avoidable stutter, high thermals, or slow CoreImage blurs. Double-check every item below:

| Pitfall / Setting | Correct Build #50 Requirement | Why It Matters |
|---|---|---|
| **`gpuprobe=215`** | Keep **`gpuprobe=215`** (`0x07 \| 0x10 ACD \| 0x40 GPU+HTW LLCC \| 0x80 CPUSS LLCC`; keep `0x20` ACTLR **OFF**). | Bit `0x10` enables GMU `HFI_FEATURE_ACD` + AOP QMP voltage-droop protection and **requires cold GMU boot** (cannot be hot-toggled after boot). Dropping bit `0x10` (e.g., `gpuprobe=199` or `7`) degrades sustained frequency/thermal stability. |
| **`opd-disable-ca-async=1`** | **Do NOT set `opd-disable-ca-async=1`.** | That flag comes from unrelated older community forks and is not part of Build #50. Build #50 uses `dpu-scanout=2 vsync=120 vsync-fixed=1 ca-triple-buffer=1` together with `gop-framebuffer.patch` + `adreno-metal.patch` (`CA_FORCE_TRIPLE_BUFFERED_LATENCY` + single-ring FIFO `waitUntilScheduled` fast path). |
| **`ci-mps=0` without `adreno-metal.patch`** | **Apply `adreno-metal.patch`** and rebuild `NativeAdrenoMetal.bundle` for `ios27`. | Upstream `AdrenoMetal` did not default `CI_ENABLE_MPS=0` on iPadOS. Build #50's `adreno-metal.patch` sets `CI_ENABLE_MPS=0` by default on `!TARGET_OS_OSX` (`overwrite=0`, override via `ci-mps=1`), accelerating `CIBoxBlur r=25` from `578.41 ms → 8.34 ms` (**69.3×**) and stopping CoreImage/MPS UI lag. |
| **Core iPadOS 27 `unixnu.toml` args** | Keep `fb-bgra=1 fb-half=2 tu-cb=0 dpu-scanout=2 vsync=120 vsync-fixed=1 ca-triple-buffer=1 awdl=1 lite=1` (plus `opd-stage7=2 opd-fastchg=61 touchprobe=2 touchmode=1 buttons=1`). | Matches [unixnu.toml.template](../resources/unixnu.toml.template). Omit `fb-10bit=1` (unless debugging with `--allow-10bit`), omit macOS Boot Guard keys (`fallback`, `max_failures`, `boot_guard_platform`), keep `[ui] scale = 4`, and keep `args < 1020` bytes. |
| **4K page signing & TrustCache** | Sign every custom Mach-O with `codesign --pagesize 4096` and match CDHashes 1:1 in `owner-trust.bundle`. | iPadOS 27 on OPD2515 runs a 4 KiB page kernel (`CONFIG_XNU_ARM64_16K_PAGES=n`). Missing or 16K-signed CDHashes cause silent AMFI `SIGKILL` of `NativeAdrenoMetal`, `libvulkan_freedreno.dylib`, or helper daemons. |
| **iPadOS 27 camera opt-outs** | Default Build #50 suppresses ANE-less `BWBackgroundBlurNode`/`PTEffect`/`RingLight`/`LensSmudge` Espresso pipelines and `Camera.app` CPU Quagga churn. | Optional debug overrides if needed: `opd-camera-qr=1` (re-enable `Camera.app` QR), `opd-camera-video-effects=1`, or `opd-camera-gpu-metadata=1`. External USB-C webcams are never altered. |
| **Migrating from `ShengUfs` (`Max1ne-Caulfield` Wave 4+5) to Build #50 (`disk1: errno 16`)** | **Do NOT run `data-reset=1` before backing up Wave 4+5 data!** Check `p16` size (`>= 20 GiB + DataSeed + 1 GiB`, i.e., `>= 149.004 GiB` for a `128 GiB` seed) and `usbcon` (`OPD2515-DATA` / `NativeRamBlock`). | `ShengUfs` (`native-ufs-root=1`) anchors `SHNGDATA` from the **tail** of `p16` (`p16.last + 1 - 1 GiB - windowBlocks`), whereas Build #50 `Opd2515RootWindows` (`ufsprobe=1 data-persist=2`) anchors `SHNGDATA` from the **head** (`p16.first + 20 GiB`, with `1 GiB` tail guard). When the offset or `scratch-data.img` `seedHash` differs (or `p16 < 149.004 GiB` for 128 GiB), `NativeRamBlock` refuses to overwrite foreign data (`state=7 Kept` or `state=4 window too small`); because `> 2 GiB` (`isBig`) seeds have no volatile RAM fallback, `disk1s1` mounts read-only from the seed and every write returns `kIOReturnNotReady` (`errno 16 / EBUSY`). Running `data-reset=1` initializes Build #50's `[+20 GiB .. -1 GiB]` window and **will overwrite** overlapping Wave 4+5 `SHNGDATA` blocks. |

---

## 5. Live Post-Boot Telemetry Verification (`usbcon`)

With `usbcon=1` active, connect a data USB-C cable to your Mac and open the CDC-ACM serial console (`/dev/cu.usbmodem*`) to verify every Build #50 subsystem directly from the running kernel:

| `usbcon` Command | What to Verify on a Healthy Build #50 Boot |
|---|---|
| `status` | Overall boot state, display scanout active, power & subsystem health. |
| `fb5c` | `dpu-scanout=2` direct flips incrementing (`cpu=0`), clean 120 Hz latch PLL, minimal `dSlow8` waits (`backboardd` slow frames `~0.45%`). |
| `gpu ifpc` | Split `hybrid-40/240ms` IFPC active; static lit-screen idle still collapses to `~50–90%` IFPC while active UI / 30–120 Hz video & Camera stay out of 195 MHz cold-starts. |
| `gpu agx` | `SurfaceGenTable` active with zero global alias wipes (`aliasZ` clean) and healthy AGX submit/wait counts. |
| `thermal gov` | `profile=bal`, NTC `ntc=1`, `<= 39.9°C` stays uncapped (`eff=d0:23/3322MHz d1:20/3437MHz`, `pressure=0`), `>= 44°C` throttles cleanly. |
| `touch perf` | GT9966 `17.1 MHz` (`19 MHz` cap) SPI active (`spi_us ~ 1.7 ms`), `tear=0`, anti-touch boot-grip dead zones self-heal in ~170 ms and unlock `fast > 0`. |
| `uvc` / `cam status` | Single-pass 4-strip SWAR-CCM kernel ISP (`isp=...us/4t`), steady 30 fps preview cadence, 50 Hz quantized exposure (`960/1920/2880` Rear / `750/1500/2250` Front) with smooth `0x3e07` fine gain and Rear CDAF lock (`dac=290..820`). |
