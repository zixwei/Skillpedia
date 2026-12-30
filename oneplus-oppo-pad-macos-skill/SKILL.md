---
name: oneplus-oppo-pad-macos
description: >-
  End-to-end guided Bootloader unlock, full cold backup, slot-B-to-slot-A recovery,
  and native macOS dual-boot/single-boot installation workflow for OnePlus Pad 2 Pro
  (OPD2413) and OPPO Pad 4 Pro (OPD2409) using yzddmr6/onepluspad-2pro-macos. Supports
  Windows, macOS, and Linux host tooling with fail-closed checks (developed on macOS;
  cross-platform logic is unit-tested, hardware paths still need per-device validation; Windows USB/Fastboot driver &
  firewall setup, plus pure-Python static unpacking so neither Windows nor Mac users
  need to execute unknown .exe files). Use whenever a user wants to prepare, unlock
  Bootloader, fix slot B, unpack SM8750 8E unlock tools (or reuse the extracted payloads
  bundled under assets/8e-extracted) on Windows/Mac/Linux, install
  or upgrade native macOS on OnePlus Pad 2 Pro or OPPO Pad 4 Pro, configure LAN proxy
  for fast 13 GB macOS download, rescue a stuck installer over USB serial, or
  troubleshoot post-install issues (Apple Music DRM, mic noise, bypass charging,
  Android OTA warning, restoring stock Android).
---

# 一加平板 2 Pro / OPPO Pad 4 Pro 刷入 macOS 全流程技能（支持 Windows / macOS / Linux 电脑）

本技能指导 AI Agent 带领零基础用户安全、完整地完成 **一加平板 2 Pro（`OPD2413`）** 或 **OPPO Pad 4 Pro（`OPD2409`）** 的 **Bootloader 解锁 + 原厂黄金冷备份 + 原生 macOS（[yzddmr6/onepluspad-2pro-macos](https://github.com/yzddmr6/onepluspad-2pro-macos)）安装、升级与常见排障**。

> **全平台电脑支持**：**Windows 10/11、macOS（Apple Silicon / Intel）、Linux** 均可使用本套纯 Python 脚本。当前版本在 Apple Silicon macOS 上实测开发；Windows / Linux 的逻辑有跨平台单测覆盖，但真机刷写与串口救援仍需按你的系统/线材/机型回归验证。Windows 上命令用 `python`（或 `py -3`），macOS / Linux 用 `python3`，无需运行任何未知 `.exe`。

---

## 铁律与安全红线（执行前必须牢记）

1. **绝不触碰 ColorOS 17**：如果检测到平板已经是 ColorOS 17（或用户询问能否在刷机前/双系统后升级 ColorOS 17），**立即阻止**。ColorOS 17 会封锁 Bootloader Fastboot，未解锁则永久无法解锁，双系统下接收 ColorOS OTA 会破坏 A/B 动态分区导致 Android 无法启动或丢失启动菜单。
2. **绝不直接 `fastboot --set-active=a` 强切槽位**：未装过 macOS 时若检测到 `current-slot: b`（`ro.boot.slot_suffix=_b`），必须通过原厂 Android「本地安装」刷一次**同版本完整全量包**自然切回 A 槽（详读 [`references/slot-b-to-slot-a.md`](./references/slot-b-to-slot-a.md)）。
3. **绝不混用 8E5（SM8850）解锁包**：一加平板 2 Pro 与 OPPO Pad 4 Pro 均为**骁龙 8 至尊版（SM8750 / 8E）**，刷入 8E5 的 `abl` 会直接变砖。必须用本技能脚本核对 ELF 头、精确 1 MiB 大小与 SM8750 特征。
4. **绝不跳过冷备份、绝不擦除 `boot_a` / `ocdt` / `persist`**：
   - 写入 `abl_a`/`abl_b` 前必须先完整只读备份设备上所有存在的关键分区：`abl_a/b`、`persist`、`ocdt`、`engineering_cdt*`、A/B 两套 `boot`/`init_boot`/`vendor_boot`/`dtbo`、全部 `vbmeta*`，生成 `BACKUP-SHA256SUMS.txt` 与 `backup-manifest.json`；每个文件必须与设备端哈希一致，**任一必需分区缺失或任一备份失败即中止，不允许继续刷写**。提醒用户**永久保留备份目录**。
   - **严禁运行 `fastboot erase boot_a`**（这台平板的 ABL 在 `boot_a` 缺少 AVB 尾部时会拒绝 `fastboot boot`，报 `Load Error`）。
   - **严禁在 `fastbootd`（`is-userspace: yes`）下执行 `fastboot boot installer.img`**。
5. **不给安卓刷永久 Root**：临时提权仅用于在当前会话刷写工程 `abl` 与导出冷备份，不要给原厂 Android 刷永久 KernelSU `init_boot` 修补镜像。
6. **每一步破坏性操作前必须暂停让用户明确确认**（写分区、执行 `fastboot flashing unlock` 清盘、全新安装清盘、恢复 Android 清盘）。
7. **对小白友好沟通**：一次只让用户做 1–2 个明确动作，用大白话解释原因，不丢一堆裸命令让用户自己猜。

---

## 阶段总览与按需读取指引

按照顺序推进，不要跳步；只有在进入对应阶段或遇到对应情况时，再按需读取对应的 `references/*.md` 文件：

| 阶段 | 目标 | 核心脚本 / 参考文档 |
| --- | --- | --- |
| **阶段 0** | 需求确认与电脑环境/代理体检 | `scripts/check_environment_and_device.py` |
| **阶段 1** | 连接平板只读体检（机型 / ColorOS 版本 / 槽位 / 解锁状态） | `scripts/check_environment_and_device.py` |
| **阶段 1.5** | （仅 B 槽时）切回 A 槽 + 全量包真校验 | `references/slot-b-to-slot-a.md` + `scripts/verify_ota_payload.py` |
| **阶段 2** | 一键拉取官方 `installer.img` & 开源 APK + 静态解包社区 8E 解锁包 | `references/unlock-and-backup.md` + `scripts/fetch_official_assets.py` + `scripts/extract_unlock_exe.py` |
| **阶段 3** | 获取临时 Root → 黄金冷备份 → 刷写工程 `abl_a/b`（回读校验）→ 解锁 BL | `references/unlock-and-backup.md` + `scripts/cold_backup_and_flash_abl.py` |
| **阶段 4** | 校验 Fastboot 三项硬指标 → `fastboot boot installer.img` → 局域网代理高速装机 | `references/install-and-upgrade.md` + `scripts/rescue_serial_reboot.py` |
| **阶段 5** | 装机后验机、关闭安卓自动更新、FAQ 与后续升级 | `references/post-install-faq.md` |

---

## 阶段 0：先问清楚 4 件事 + 体检电脑环境

动手前先向用户确认以下信息（若用户已在消息里说明，不要重复问）：
1. **平板型号与容量**：一加平板 2 Pro（`OPD2413`）还是 OPPO Pad 4 Pro（`OPD2409`）？256 GB 还是 512 GB？
2. **当前阶段**：平板还没到手（先准备文件）、刚到手未解锁、已解锁准备装机，还是已装好需要升级/排障？
3. **电脑系统与代理**：电脑是 macOS / Windows / Linux？是否装有可访问 GitHub 与 Apple CDN 的代理软件（以及是否支持局域网共享 `Allow LAN`）？
4. **目标布局**：推荐绝大多数用户选 **`Android + macOS` 双系统**（可自由拖动分配空间，保留原厂安卓应急）；仅想纯当 Mac 用则选单系统 `macos`。

先在工作目录运行跨平台只读体检脚本，自动检查 `adb`、`fastboot`、Python 版本、本机局域网 IP、代理端口可达性，以及当前连接的设备状态：

```bash
python3 scripts/check_environment_and_device.py
```

* 若缺少 `adb` / `fastboot`：
  - **Windows**：`winget install Google.PlatformTools`（或解压官方 Platform-Tools 加环境变量）；**务必提醒检查驱动**：如果开机能识别 `adb`，但进 Fastboot 后 `fastboot devices` 为空，打开「设备管理器 → 其他设备」查看带黄色感叹号的 `Android` 设备，通过「Windows 更新 → 高级选项 → 可选更新」安装 `Android Bootloader Interface` 或安装一加/OPPO 官方 USB 驱动。
  - **macOS**：`brew install --cask android-platform-tools`（或下载 Google Platform-Tools 解压加 PATH）。
  - **Linux**：`sudo apt install android-sdk-platform-tools`（并配置 udev 规则）。
* 若本机有代理但检测局域网不可达：
  - 提醒用户在代理软件设置里打开 **「允许局域网连接 / Allow LAN」**；
  - **Windows 用户额外检查**：在「设置 → 网络和 Internet → WLAN」将当前 Wi-Fi 设为 **「专用网络」**（避免 Windows 防火墙拦截入站代理端口），再复测 `LAN_IP:PORT`。

---

## 阶段 1：平板上手只读体检（严守红线）

引导用户在平板上完成前置操作（如果还没做）：
1. **第一时间关掉系统自动更新**（设置 → 关于本机 / 软件更新 → 右上角关闭自动下载与夜间更新），**绝对不要升级到 ColorOS 17**。
2. 连续点击「设置 → 关于本机 → 版本信息 → 版本号」7 次开启开发者模式。
3. 进入「设置 → 系统与更新 → 开发者选项」，同时打开 **「USB 调试」** 和 **「OEM 解锁」**。
4. 用支持数据传输的 USB-C 线连上电脑，在平板弹窗勾选「一律允许」并点确定。

再次运行只读体检脚本：

```bash
python3 scripts/check_environment_and_device.py
```

根据脚本输出分流：
* **机型核对**：必须是 `OPD2413` 或 `OPD2409`（若是其他机型，立即中止）。
* **系统核对**：若是 ColorOS 17（Android 17 / `17.x` / `F.xx`），立即停止并如实告知风险（社区反馈 ColorOS 17 封锁了 Bootloader Fastboot）。
* **状态分流**：
  - 若已经 `unlocked: yes`、`is-userspace: no`、`current-slot: a` → 直接跳到 **阶段 4**！
  - 若 `current-slot` / `ro.boot.slot_suffix` 为 **`_b`（B 槽）** 且尚未装过 macOS → 必须先读取 [`references/slot-b-to-slot-a.md`](./references/slot-b-to-slot-a.md) 并完成 **阶段 1.5（B 槽切回 A 槽）**，绝不能直接 `--set-active=a`！
  - 若在 `_a`（A 槽）且未解锁 → 进入 **阶段 2**。

---

## 阶段 1.5：仅当平板处于 B 槽时执行（切回 A 槽）

遇到 B 槽时，读取 [`references/slot-b-to-slot-a.md`](./references/slot-b-to-slot-a.md)，核心流程如下：
1. 获取与当前平板**精确版本号一致**的官方完整全量包 `.zip`（通过紫罗兰工具箱 / 社区固件库）。
2. **必须校验全量包完整性**（注意：OPPO/一加官方 OTA 文件名里的 32 位十六进制串是服务器 UUID，不是文件 MD5！必须用脚本核对内部 `payload.bin` 的真实 SHA-256）：
   ```bash
   python3 scripts/verify_ota_payload.py /path/to/full_ota.zip \
     --device OPD2409 \
     --expect-build "OPD2409_16.0.10.600(CN01)"
   ```
   - `--device` 必须是 `OPD2413` 或 `OPD2409`；`--expect-build` 填体检脚本打印的当前平板完整版本号。metadata 缺失、非 AB、机型/版本不匹配、声明增量或 ColorOS 17 一律 exit 1 硬拦截。
   - 退出码 **0** 才可继续；**3** 表示“仅包内自洽、来源未认证”：若从独立可信渠道拿到了官方 `payload.bin` 的 SHA-256，追加 `--expected-sha256 <64位十六进制>` 做来源认证；只有确认下载来源本身就是可信官方渠道、仅需防截断时才可显式追加 `--accept-unauthenticated-source`。不要把包内自洽说成“官方正品已认证”。
3. 推送到平板 `/sdcard/` → **若「本地安装」变灰**：先关闭平板 Wi-Fi，再清除「软件更新」应用数据即可恢复可点击。
4. 通过「本地安装」刷入并重启 → 再次运行 `check_environment_and_device.py` 确认活动槽已变为 **`_a`**。

---

## 阶段 2：准备解锁载荷与官方 `installer.img`

进入本阶段前，读取 [`references/unlock-and-backup.md`](./references/unlock-and-backup.md)。

1. **一键拉取并校验官方最新版 `installer.img` 与开源备选 APK**：
   直接运行内置脚本，从官方 Releases 拉取 `yzddmr6/onepluspad-2pro-macos` 的 `installer.img` 与 `PREBUILT-SHA256SUMS`，以及开源 `Shizuku.apk`、`KernelSU-Next.apk`、`Oplus-Multi-Root.apk`。脚本默认 **fail-closed**：只接受仓库钉住的已验证版本/资产大小/SHA-256（installer 当前为 `v1.0.1`），并校验 ZIP/CRC，结果写入 `work/download-manifest.json`：
   ```bash
   # Windows 用 python，macOS / Linux 用 python3
   python3 scripts/fetch_official_assets.py --out ./work
   ```
   *(若代理未被自动识别，显式追加 `--proxy http://127.0.0.1:<PORT>`；`v1.0.0+` 使用同一个 `installer.img` 自动识别 `OPD2413` / `OPD2409` / `OPD2415`。)*
   - 任一资产失败、缺少校验清单或哈希不匹配，脚本非零退出，不得把“准备完成”当作已成功。
   - 上游若发布了未钉住的新 release，脚本会拒绝而不是自动信任；只有人工确认新版本可信后才可显式加 `--allow-unpinned-assets`（冷备份脚本对未钉住的 APK 还会要求 `--allow-unverified-apks`）。
   - 成功后固定入口是 `./work/installer.img`（同级带 `PREBUILT-SHA256SUMS`），也保留 `./work/installer/<tag>/installer.img` 版本化副本。
2. **准备并校验社区 SM8750（8E）解锁载荷（仓库已内置，可直接用）**：
   - 本仓库 [`assets/8e-extracted/`](./assets/8e-extracted/) 已随附从社区解锁包静态提取、未经修改的 `abl_ubl.img`、`KernelSU.apk`、`base.apk`（Shark 2.6.26）。它们属于第三方二进制，不在仓库 MIT 许可内；来源说明、APK 包名与签名证书指纹见 [`assets/8e-extracted/PROVENANCE.md`](./assets/8e-extracted/PROVENANCE.md)，SHA-256 见 [`assets/8e-extracted/SHA256SUMS.txt`](./assets/8e-extracted/SHA256SUMS.txt)。
   - 使用内置载荷前先核对哈希（macOS / Linux 在仓库根目录执行；Windows 用 `certutil -hashfile <文件> SHA256` 对照清单）：
     ```bash
     (cd assets/8e-extracted && shasum -a 256 -c SHA256SUMS.txt)
     ```
     然后阶段 3 直接把 `--extracted` 指向该目录（见阶段 3 命令），不必再找社区解锁包；**推荐先读完 [`references/unlock-and-backup.md`](./references/unlock-and-backup.md)**。
   - 如果内置版本在你的系统版本上不适用，或你想改用更新版：仍可按参考文档自行获取社区 SM8750（8E）解锁工具包（**严禁使用 `8E5` / 骁龙 8 Elite Gen 5 解锁工具！**），并用下面的静态解包器校验；不要把内置文件与 8E5 包混用。
   - **Windows / macOS / Linux 全平台统一安全解包（仅在使用自备的新版 `.exe` / `.zip` 时需要；绝不运行未知 `.exe`）**：
     ```bash
     # Windows PowerShell 用 python，macOS / Linux 用 python3
     python3 scripts/extract_unlock_exe.py /path/to/unlock_pack.exe --out ./work/8e-extracted
     ```
   - 脚本会静态提取 `abl_ubl.img`、`KernelSU.apk`、`base.apk`（Shark），要求 ABL 为精确 1 MiB 的 ARM32 ELF、三件套齐全、APK ZIP/CRC 完整，并且 SHA-256 必须匹配已知 SM8750 基准；未知哈希默认**非零退出**，只有显式 `--allow-custom-abl-sha256` 才放行（刷写脚本仍需再次显式放行）。8E5 特征/损坏包/缺文件一律失败。

---

## 阶段 3：临时 Root → 黄金冷备份 → 刷写工程 `abl` → 解锁 BL

确认用户已备份平板上的个人重要照片/文件（解锁会清空全部用户数据），然后在 skill 根目录运行交互式冷备份与刷写脚本（`--extracted` 指向仓库内置载荷；若你自行解包了新版，改指 `./work/8e-extracted`）：

```bash
python3 scripts/cold_backup_and_flash_abl.py \
  --extracted assets/8e-extracted \
  --backup-dir ./work/tablet-backup \
  --extra-apk-dir ./work/backup-apk
```

脚本严格按安全顺序执行（所有门禁 fail-closed，每一步破坏性操作前都会要求确认）：
1. 核对主型号属性与所有其它型号属性（只允许 `OPD2413` / `OPD2409` 且不得冲突）、共享版本门禁（仅 Android/ColorOS 15、16；空值/未知/17+ 一律中止）、槽位必须精确 `_a`（空值/未知也中止）与 OEM 解锁开关。
2. 自动安装 `KernelSU` → `Shizuku`（并通过 USB ADB 尝试一键免配对激活 Shizuku）→ `Shark (base.apk)`。
3. 引导用户在平板 Shark 点「一键越狱」获取临时 Root（**实测关键坑**：第一次常报 `exit=13 / KernelSU module not loaded`，不要慌，按 Shark 说明再点一次即可加载成功）→ 打开 KernelSU「超级用户」给 `Shell (com.android.shell)` 授 Root。
4. **先做全只读黄金冷备份**：将上述所有实际存在的关键分区与设备属性导出至 `--backup-dir`（目录 700、文件 600）。每个分区 `dd → adb pull → 设备端 sha256sum == 本地 SHA-256` 才通过；任一必需分区缺失、读取/拉取失败、哈希缺失或不一致 → 立即中止，不进入刷写。
5. 写入前核对 `abl_a`、`abl_b` 真实分区容量必须都精确等于 1 MiB，并把已校验的 `abl_ubl.img` 推送到设备后再次核对设备端载荷 SHA-256。随后事务刷写双槽：每槽写入后立即 `sync` 并回读整分区 SHA-256。任一步失败、哈希缺失或不一致、异常/中断 → **自动恢复两个槽**，逐槽回读并核对整分区哈希等于原厂备份后才报告回滚成功；若还原也失败则保留设备端 `/data/local/tmp/abl_*.bak` 并打印人工恢复命令，不会谎称已还原。
6. 重启后只接受与 ADB **同一序列号**的 Fastboot 设备 → 精确解析 `is-userspace: no`、`current-slot: a`、`unlocked` → 执行 `fastboot flashing unlock` → 提示用户在平板屏幕按 **两下音量下键选中 Unlock，再按一下电源键确认**。只有命令退出码为 0 且回读到 `unlocked: yes`（Fastboot，或已重启进 Android 时 `ro.boot.flash.locked=0` 且 `slot_suffix=_a`）才报告解锁成功；等待超时/无法确认按未成功处理并让用户复检。

> **重要防踩坑提醒**：解完 BL 锁后，如果平板自动重启进了安卓开机向导，**不要慌**；若进向导或发现按按键 5 秒后又回到向导，参考 [`references/unlock-and-backup.md`](./references/unlock-and-backup.md) 跳过向导打开 USB 调试并用 `adb reboot bootloader` 稳稳进入 Bootloader Fastboot。

---

## 阶段 4：刷入原生 macOS（及卡死救援）

进入本阶段前，读取 [`references/install-and-upgrade.md`](./references/install-and-upgrade.md)。

1. 平板停在 Bootloader Fastboot 连着电脑，运行只读体检脚本核对 **3 项硬指标**：
   ```bash
   python3 scripts/check_environment_and_device.py --installer ./work/installer.img
   ```
   脚本退出码必须为 **0**（无阻断项）。它会先核对 `installer.img` 的 SHA-256 与同级 `PREBUILT-SHA256SUMS` / 仓库钉住值；未通过或缺少清单时不会给出可执行的 `fastboot boot` 命令。同时必须全部满足：
   - `is-userspace: no`（若为 `yes`，先 `fastboot -s <SERIAL> reboot bootloader` 再查；一闪退回安卓则立刻停止排查）
   - `current-slot: a`
   - `unlocked: yes`
   三项任一缺失/读取失败/不为精确期望值，或存在其它阻断项，都必须停止，不得把空输出当好结果。
2. 仅执行一条非写入启动命令，把安装环境加载到平板内存（仅当上一步 exit 0 且已核验 `./work/installer.img`）：
   ```bash
   fastboot -s <SERIAL> boot ./work/installer.img
   ```
3. 平板亮起触控安装界面后，引导用户：
   - **拔掉电脑数据线，插上原装大功率充电器**（确保全程供电不中途断电）；
   - 选择布局（推荐 `Android + macOS`）并可点「调整大小」自由拖动分区，选择地区「简体中文 · 中国大陆」与管理员账户；
   - **Wi-Fi 屏必填局域网 HTTP 代理**（填入阶段 0 测出的 `电脑IP:端口`，例如 `192.168.x.x:7890` 或 `12000`），否则从 GitHub 拉预构建包或从 Apple CDN 拉 13 GiB 系统盘极易龟速（几十 KB/s）甚至卡死；
   - 按住开始按钮 2 秒启动安装，静待下载与组装写盘完成自动重启进入 macOS 桌面。
4. **异常处理**：
   - 若中途意外断电或关机（例如已下载 12.4/12.9 GiB）：无需重下！重新进 Fastboot 执行 `fastboot boot installer.img`，选第一项继续即可复用已下载缓存从断点续装。
   - 若更新/下载界面因漏填代理卡死且长按电源键无法重启：用 USB-C 线连回电脑，运行串口救援脚本优雅重启回 Fastboot：
     ```bash
     python3 scripts/rescue_serial_reboot.py
     ```

---

## 阶段 5：装机后必做清单与常见问题速查

装好进入 macOS 桌面后，务必提醒用户完成以下 4 件事，遇到疑问时按需查阅 [`references/post-install-faq.md`](./references/post-install-faq.md)：
1. **立刻改掉默认密码**（若安装时用了默认账户，在「终端」执行 `passwd`）并用 `sw_vers` 与 `ioreg -p IODeviceTree -n chosen -r -l | grep system-firmware-version` 核对版本。
2. **再次确认安卓端绝不接收 ColorOS 系统更新**（进入安卓关闭自动下载与夜间更新）。
3. **永久保存电脑上的冷备份文件夹**（含原厂 `abl_a/b`、`persist` 校准、原厂启动三件套），不要删除。
4. **推荐顺手开启 `v1.0.0+` 旁路供电**：系统设置 → 电池 → 充电上限设为 **80%**，搭配原装 SUPERVOOC 充电器即可到上限后直供主板、保护电池。
5. **常见已知现象主动预期管理**：
   - OPPO Pad 4 Pro「关于本机」显示 `OnePlus Pad 2 Pro` 属正常（两机共用 `erhai` 固件元数据，底层已自动识别 `OPD2409` 分区表）；
   - 自带 Apple Music 循环跳歌属无苹果安全芯片的 FairPlay 硬件 DRM 限制，改用 **Chrome 打开 `music.apple.com`** 即可；
   - 内置麦克风自带录音有底噪/电流声可先拔充电线排查、调低输入音量、开启语音备忘录「优化录音」或安装本地 AI 降噪虚拟麦（如 Sotto）。
