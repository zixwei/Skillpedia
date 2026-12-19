# Security & Transparency

This repo is a **skill package (scripts + docs + assets)** for making Roblox-style shorts. It is **not malware**.

## What is inside
- `README.md`, `SKILL.md`, docs: instructions.
- `template/` scripts (`.mjs/.js/.ps1`): rendering/voice helpers you run locally with Node/ffmpeg.
- `assets/` + `docs/img/`: images/GIFs for the README.
- `RobloxShortsSkill-Updated-v1.1.zip`: the packaged skill (same contents).

## What is NOT inside
- No `.exe`, `.dll`, `.msi`, `.scr` binaries.
- No obfuscated payload, no crypto-miner, no credential stealer.

## Network / install behavior (transparent)
- On first run, `template/setup.mjs` may download Node packages (three.js/puppeteer) and a browser/ffmpeg needed for rendering.
- `template/install/node.ps1` (Windows, optional) downloads **official Node.js LTS from nodejs.org** only if Node is missing, and verifies it against the official `SHASUMS256.txt` checksum before use.
- Kokoro TTS (optional, free/local) is downloaded only if you choose it, from the official release URL documented in `SKILL.md`.

## Verify it yourself
- Read the scripts in `template/` (they are plain text).
- ZIP SHA256: `C2F56AA915DE6D770B52E0AC841A200D70A60F723C1D9EBFF3B6A0DC53D26F73` (`RobloxShortsSkill-Updated-v1.1.zip`)

If anything here looks wrong, open an issue. Do not run code you do not trust - inspect it first.
