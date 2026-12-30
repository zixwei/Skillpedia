---
name: blooddesk
description: "Install, configure, operate, and diagnose **BloodDesk** (`https://github.com/Dafenxz0/blooddesk`) — an ultra-light (`1.24 MiB` CLI / `1.32 MiB` full desktop), zero-dependency remote desktop host written in Blood + C11 supporting **Windows, Linux (X11 & Wayland + native GUI), Android (`185 KB` APK), and macOS (Coming Soon)**, with built-in 1-click auto-updates."
---

# BloodDesk Agent Skill (`SKILL.md`)

Install, configure, operate, and diagnose **BloodDesk** (`https://github.com/Dafenxz0/blooddesk`) — an ultra-light (`1.24 MiB` CLI / `1.32 MiB` full desktop), zero-dependency remote desktop host written in Blood + C11 supporting **Windows, Linux (X11 & Wayland + native GUI), Android (`185 KB` APK), and macOS (Coming Soon)**, with built-in 1-click auto-updates.

## 1. Quick Install (1-Line CLI or Full Desktop)

### Windows (`x86_64`, PowerShell)
```powershell
# Ultra-light standalone CLI edition (1.24 MiB, custom crimson terminal UI, adds to PATH)
irm https://raw.githubusercontent.com/Dafenxz0/blooddesk/main/install.ps1 | iex
blooddesk status --json

# Or full Desktop GUI + <1 ms native GPU viewer (1.32 MiB)
$env:BLOODDESK_EDITION="full"; irm https://raw.githubusercontent.com/Dafenxz0/blooddesk/main/install.ps1 | iex
```

### Linux (`x86_64`)
```bash
# Ultra-light standalone CLI edition (1.15 MiB, installs into ~/.local/bin)
curl -fsSL https://raw.githubusercontent.com/Dafenxz0/blooddesk/main/install.sh | sh
blooddesk status --json

# Or full Desktop GUI + native X11 viewer (1.19 MiB)
curl -fsSL https://raw.githubusercontent.com/Dafenxz0/blooddesk/main/install.sh | sh -s -- --full

# Or install Debian/Ubuntu .deb (includes .desktop launcher + systemd --user service)
curl -fsSLO https://github.com/Dafenxz0/blooddesk/releases/latest/download/blooddesk-linux-amd64.deb
sudo dpkg -i blooddesk-linux-amd64.deb

# Or install Arch Linux package
curl -fsSLO https://github.com/Dafenxz0/blooddesk/releases/latest/download/blooddesk-linux-x86_64.pkg.tar.zst
sudo pacman -U --noconfirm blooddesk-linux-x86_64.pkg.tar.zst
```

### macOS *(Coming Soon)*
Experimental Apple Silicon host source lives in `native/platform_macos.c`; prebuilt `.dmg` releases are planned for an upcoming release.

## 2. Common Agent Workflows

| Task | Command |
| :--- | :--- |
| Check JSON status (ID, IPs, monitors, VDD, service) | `blooddesk status --json` |
| Launch native desktop GUI (Windows Win32 / Linux X11+XWayland) | `blooddesk ui` |
| Start headless 60/120 FPS host (H.265/H.264 + TWCC + 2D FlexFEC-03) | `blooddesk host --fps 60 --password "<SECRET>"` |
| Start with 10-bit HDR10 (`HEVC Main10 / PQ`) negotiation | `blooddesk host --fps 60 --hdr --password "<SECRET>"` |
| Install Windows `SYSTEM` service (Lock Screen, `Ctrl+Alt+Del`, UAC) | `blooddesk service install` *(elevated terminal)* |
| Wake a sleeping PC via Wake-on-LAN Magic Packet | `blooddesk wake AA:BB:CC:DD:EE:FF` |
| List / resize / create virtual displays (`MttVDD`, Hyprland, Sway, macOS) | `blooddesk display list` · `blooddesk display add --width 1920 --height 1080` |
| Start self-hosted Rendezvous + Relay server | `blooddesk server --port 21116` |
| Run built-in performance microbenchmarks | `blooddesk bench` |

## 3. Security Notes for Agents
- Never log or print user unattended passwords in plain text.
- Prefer Tailscale (`100.64.0.0/10`) or LAN over open port forwarding; BloodDesk binds port `21118` (HTTP + WebSocket + BloodHTTP) and an ephemeral UDP port for `BloodRTC` DTLS/SRTP.
- Blood is pre-alpha with unaudited cryptography; advise users to use trusted networks or strong unattended passwords.
