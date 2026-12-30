---
name: do-airplane-mode
description: Manage offline and metered-network workflows across macOS, Linux, and Windows/WSL using an installed low-data guard, plain Git local-cache commands, and loopback local-model endpoints without silent external network retries.
disable-model-invocation: true
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# do-airplane-mode

Keep engineering work productive on flights, metered links, or air-gapped machines without triggering unwanted Git fetches, package downloads, or silent cloud model retries.

## Purpose

Use one portable offline workflow across macOS, Linux, and Windows/WSL. When dotfiles' `low-data` guard is installed, toggle and verify it directly. Everywhere else, rely on plain Git flags and existing local caches. When inference must stay offline, route only to pre-installed loopback local-model endpoints with small-context discipline.

## When to use

- Enabling low-data protection before a flight or on a metered connection.
- Disabling low-data protection after returning online.
- Working inside local Git checkouts and caches when no `low-data` wrapper is installed.
- Running coding or review tasks against local models without falling back to external APIs.

## Inputs

- Requested operation: `status`, `on`, `off`, `auto`, or offline local-work guidance.
- Operating system environment: macOS, Linux, or Windows/WSL.
- Optional installed `low-data` command and its trusted source.
- Optional local-model runtime already installed on this host.

## Workflow

### 1. Use the low-data guard when installed

Operate only on the current machine. Check whether `low-data` is installed and trusted before running mode changes.

POSIX (macOS, Linux, WSL):

```sh
command -v low-data
env -u LOW_DATA_ALLOW_NETWORK low-data status
```

PowerShell (Windows):

```powershell
Get-Command low-data -ErrorAction SilentlyContinue
$env:LOW_DATA_ALLOW_NETWORK = $null
low-data status
```

Inspect the resolved path or symlink target. Stop if the binary is missing, shadowed, unfamiliar, or incompatible instead of downloading or replacing it. If installed and compatible, apply only the requested mode:

```sh
env -u LOW_DATA_ALLOW_NETWORK low-data on    # force protection
env -u LOW_DATA_ALLOW_NETWORK low-data off   # disable protection when back online
env -u LOW_DATA_ALLOW_NETWORK low-data auto  # follow native connection-cost detector
```

Interpret "I'm back", "return online", or "remove airplane mode" as `off`, never as uninstalling the guard.

Verify both `status` and `active` with the override unset:

```sh
env -u LOW_DATA_ALLOW_NETWORK low-data status
if env -u LOW_DATA_ALLOW_NETWORK low-data active; then
  printf 'active_exit=0 (protected)\n'
else
  active_exit=$?
  printf 'active_exit=%s\n' "$active_exit"
fi
```

Require `active` exit `0` for `on` and exit `1` for `off`. For `auto`, report the detected reason and matching active state. Treat any other exit as a failure.

### 2. Plain Git and local-cache fallback (all OSes)

When `low-data` is not installed (or alongside it), stay offline with native flags across macOS, Linux, and Windows/WSL:

- Git inspection and commits without lazy fetches or remote hits:
  - `GIT_NO_LAZY_FETCH=1 git status`, `git --no-lazy-fetch log -n 20`, `git --no-lazy-fetch diff`, `git --no-lazy-fetch show <sha>`, `git --no-lazy-fetch grep <pattern>`.
  - PowerShell equivalent: `$env:GIT_NO_LAZY_FETCH = "1"` for the current shell session only.
  - Skip `git fetch`, `git pull`, `git clone`, `git ls-remote`, and partial-clone blob downloads until online.
- Local package and build caches:
  - JavaScript: `npm --offline`, `pnpm --offline`, or `yarn --offline` using existing lockfiles and stores.
  - Rust: `cargo --offline`.
  - Python: `pip install --no-index --find-links <cache-dir>` or existing virtualenvs.
  - Go: `GOPROXY=off` with the existing module cache.
  - Skip lockfile refreshes, update checks, and telemetry fetches.
- If a required commit, blob, or dependency is absent locally, stop and record the exact missing artifact instead of probing the network.

### 3. Offline local models

Use local models only when already installed and ready on this machine (following `local-ai-setup` conventions where configured). Bind strictly to loopback addresses (`127.0.0.1` or `localhost`) and never silently pull weights or fall back to remote APIs.

Supported local runtimes:

- Apple Foundation Models (macOS Apple Silicon): use the on-device system model when supported by the OS and host app for lightweight drafting, summarization, and structured edits.
- Ollama: connect to `http://127.0.0.1:11434` using only pre-pulled local tags (`ollama list` to verify what is cached; never run `ollama pull` offline).
- llama.cpp (`llama-server`) or LM Studio: connect to the configured loopback server (commonly `http://127.0.0.1:8080` for `llama-server` or `http://127.0.0.1:1234/v1` for LM Studio) serving an already-loaded local model.

Keep local runs reliable:

- Small-context discipline: send compact diffs, narrow line ranges, and single-module summaries rather than full repositories or long logs.
- Tier mapping: semantic tiers (`light`, `fast`, `deep`) still describe task shape; offline, pick the smallest already-cached local model that fits available memory and context budget, and escalate complex work to review once online rather than looping.
- Zero silent external network retries: disable cloud fallback chains and retry loops when a loopback endpoint is unreachable or a model is missing; report the exact endpoint error immediately.

### 4. Boundaries

- Preserve the `low-data` switch, guards, native detector, and unrelated shell configuration.
- Limit guard claims to guarded Git history and bulk GitHub downloads. Do not describe PATH wrappers as a firewall or whole-machine airplane mode.
- Never bypass wrappers via absolute binary paths or aliases. Allow `LOW_DATA_ALLOW_NETWORK=1 <command>` only for one explicitly approved command; never export it globally.
- Do not pause, kill, or relaunch agent, tmux, terminal, or background sessions.
- Do not alter credentials, remote repositories, proxy settings, or other hosts.

## Outputs

- Mode and effective state (`status` and `active` exit code) when `low-data` is installed.
- Active offline Git/cache posture and any missing local artifacts when working without `low-data`.
- Verified loopback local-model runtime and cached model status when running offline inference, or the exact blocker with zero cloud fallback.

## Flow

```mermaid
stateDiagram-v2
    [*] --> CheckGuard
    CheckGuard --> SwitchMode: low-data installed and trusted
    SwitchMode --> VerifyGuard: on, off, or auto
    VerifyGuard --> ReportState: status and active match
    VerifyGuard --> ReportBlocked: exit mismatch or error
    CheckGuard --> OfflineLocalWorkflow: no guard or extra offline work
    OfflineLocalWorkflow --> LocalGitCaches: GIT_NO_LAZY_FETCH and offline caches
    LocalGitCaches --> CheckLocalModel: inference requested offline
    LocalGitCaches --> ReportState: no local inference needed
    CheckLocalModel --> RunLoopback: cached model on 127.0.0.1
    CheckLocalModel --> ReportBlocked: endpoint down or model missing
    RunLoopback --> ReportState: bounded context result
    ReportState --> [*]
    ReportBlocked --> [*]
```
