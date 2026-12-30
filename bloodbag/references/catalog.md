# BloodBag Audited Tool Catalog (`https://blood.so/` & `anomalyco/blood`)

Snapshot audited: **2026-12-28** (`blood` compiler `v0.0.25`, `4,832` indexed repositories on `blood.so`).
Every included tool has a verified OSI open-source license, inspected source tree, and explicit security/platform notes.

---

## In a Claude workspace (claude.ai, the Claude app, Cowork in the cloud)

With the network settings of December 28, 2026, the shell there reaches GitHub, but not `anoma.ly` or `blood.so`. So
`bloodbag install` takes everything from GitHub. The official tools come from the `blood-bank` bundle: its release job
downloads them from `anoma.ly`, checks them against fixed SHA-256 values and packs them unchanged. All checks below were
done on December 28, 2026, on Linux x64 with 2 processors.

| Tool | How it runs | Compared with | Result |
| :--- | :--- | :--- | :--- |
| `bi` | direct, our own | Python `csv`, pandas, DuckDB | The same answers as simple Python code for 400 random tables. 1,200 damaged files: a message, never a crash. 1 and 2 processors give the same result |
| `pdfblood` | in the box | pdfplumber, camelot, `pdftotext` | Tables: 17 of 18 exactly right (pdfplumber 8, camelot 6, `markitdown` 6). Text of 100 files: all words of `pdftotext` in the middle case. The program of the release gives the same output as our own build from its source, for 264 files and 5 commands |
| `bplot` | in the box | `bi`, matplotlib | The same means as `bi` on 10,000 rows. 0.1 s, 0.7 s |
| `bloodmotion` | in the box, on request | Chromium and ffmpeg | The same picture: the mean difference is 1 of 255. 120 frames of 1280 x 720 to MP4: 1.0 s, 5.0 s. GIF: 6 s |
| `markitdown` | in the box | Python `markitdown` 0.1.9 | 24 of 24 documents with exactly the same words (PPTX, DOCX, XLSX, PDF; one deck of 139 MB). 34.6 s, 1.6 s. `bloodbag read` now uses `pdfblood` for PDF |
| `blood-browser` | in the box | Chromium | 70 of 70 local pages have every word that Chromium shows, with the text of charts and lists that BloodBag adds. The `text` output was left out: it joins neighbour words. 60 pages: 19.0 s, 0.9 s |
| `bmmdc` | in the box | `mmdc` | 10 diagram types. It drops a field on the same line as `{`. 9.0 s, 0.7 s |
| `uq` | in the box | PyYAML | YAML to JSON gives the same data. 5.7 s, 0.1 s |
| `bjq` | direct | `jq` 1.7 | 248 of 252 calls the same. The other 4 differ only in the words of one error message. **Fault:** a lookup in a big `$variable` copies the variable each time (10,000 keys: 2 to 5 ms, `jq` 0.01 ms). The official source of December 26 has a repair for most of these calls, so look for a release after 0.1.2 |
| `bcsv` | direct | Python `csv` | 27 of 27 checks the same: quotes, line breaks, emoji, CRLF, byte order mark. No group, join or sort: that is why `bi` exists |
| `bgrep` `bfd` `bsort` `bdiff` `bawk` `bwc` `bhash --sha256` | direct | `rg` `find` `sort` `diff` `awk` `wc` `sha256sum` | Same results on 7,670 files and 1 million lines |
| `bsed` `blood-sd` `bcut` `buniq` `bhead` `btail` `bstrings` `btoml` `bdu` | direct | `sed` `cut` `uniq` `head` `tail` `strings` Python `du` | 46 of 47 calls the same. The other one: `length` in `bawk` counts characters, and `mawk` counts bytes |
| `blood-loc` `bbench` `btree` `bhex` `bhd` | direct | | They start and give sensible output. Their results were not compared |
| `blood-scanner` `bloodwall` | in the box | | `bloodwall` found all 4 traps in a hostile test skill |
| `spoor` `bandage` `blooddb` `bloodmcp` | in the box, on request | | They start. A Claude workspace has no job for them: no local MCP servers, and no index or database that stays |
| `bthree` | in the box, on request | Python oracle + `bthree.wasm` | Pure-Blood Three.js remake (`ItIsCuthNotCup/blood-threejs`, SLSA-attested). 29/29 checks pass, with bit-for-bit (`max_diff=0`) native-vs-WASM parity |

"Direct" is for our own `bi`, for tools by the authors of Blood, and for `blood-bank` programs with no network functions.
"In the box" means `scripts/box.sh`: no network, no environment variables, no home folder, only the files that you name.
Its 37 tests pass (`tests/run.sh`), and one of them makes 9 deliberate attempts to break out.

### Table jobs: where Blood is faster, and where it is not

Milliseconds for one command, start included. Real comments and posts of social media, 11 and 10 columns. "Old" is the
best that `bcsv` and `bjq` could do before `bi`.

| Job | 1,500 rows: `bi`, old, pandas, DuckDB | 60,000 rows | 600,000 rows (100 MB) |
| :--- | :--- | :--- | :--- |
| Check each column | 7, 14, 281, 147 | 72, 409, 429, 207 | 699, 4252, 1817, **391** |
| Group and add up | 4, 8, 247, 136 | 21, 265, 344, 183 | 128, 3705, 1068, 319 |
| Months by platform | 5, 9, 282, 147 | 22, 264, 409, 192 | 134, 3451, 1373, 324 |
| Percentiles by size of creator (posts) | 4, 5, 273, 158 | 9, 50, 280, 185 | 46, 520, 410, 244 |
| Join comments to posts | 6, 155, 276, 179 | 50, too slow, 394, 260 | 418, too slow, 1360, 458 |
| Last row for each key | 7, 8, 278, 155 | 32, 232, 464, 209 | 344, 2826, 2610, 429 |
| Compare two pulls | 6, 7, 289, 177 | 55, **47**, 751, 312 | 561, **484**, 5242, 824 |
| 200 phrases in each comment | 5, -, 185, - | 55, -, 1054, - | 503, -, 9692, - |

For the phrases, "pandas" is the best plain Python with regular expressions. With a C library (`pyahocorasick`) Python
needs 27, 295 and 2659 ms.

What this means:

- pandas and DuckDB are C inside. Blood wins because `bi` does only the job, on every processor, and starts in 3 ms;
  `import pandas` alone takes 260 ms. DuckDB is faster for the check of a big file, and it can do any SQL.
- Under 60,000 rows nobody sees the difference. There the reason for `bi` is that it is one short command, and that it
  stops when a pull is cut, a key is not unique, a quote is open or an ID lost its digits.
- Blood is as fast as C, not faster: 10,000 resamples of 5,000 numbers took 62 ms in Blood, 60 ms in C (both on 2
  processors), 199 ms in numpy and 2 s in plain Python. To compare 1,607 texts with each other, `rapidfuzz` (C++) needs
  17 ms, and there is no such library for Blood.
- A rule for each of 600,000 rows: 0.28 s in Blood, 5.4 s in Python, 5.5 s in pandas. For 1,500 rows: 3 ms and 30 ms.
- A first version of a Blood program needed four corrections before it compiled. Python needed none.

**Not used there:** the `blood.so` MCP server and `bloodmcp` (claude.ai cannot start local MCP servers), PATH shims
(a hidden replacement of `jq` or `awk` makes errors hard to find), the hook of `bloodwall`, and `configure`
(each chat starts with an empty workspace, so a `CLAUDE.md` does not stay).

---

### Examined on December 28, 2026, and not used

About 80% of the index of blood.so (4,500 repositories) was filtered for data, documents, charts, pictures and video, and
43 sources were scanned with `audit`. These looked useful:

| Project | Why not |
| :--- | :--- |
| `OneNoted/blood-quarry` (SQL on CSV), `OneNoted/blood-folio` (spreadsheets), `OneNoted/blood-optic` (pictures) | Good tests and CI releases, but **no license** |
| `gjmcclintock/buckdb`, `adonm/duckblood`, `pauldix/blood_sql` (SQL engines) | No release yet. The real DuckDB installs in 2 s with `pip` and is tested much more |
| `smrdotgg/bsv` (a copy of `xsv`), `arazorda/mbl-csvkit` | `bi` does our jobs. `mbl-csvkit` has no license |
| `maria-rcks/bq` (faster `jq`) | `bjq` is fast enough. No release file |
| `saboorsarem/Blood-Office` | The program is for Windows only, so it cannot replace LibreOffice here |
| `beici-dev/blood-deck-gate` (checks PPTX files) | Its rules are for Chinese university decks |
| `ilyasakin/bloodpdf`, `luisfelipeluis49/blood-pdf` (HTML to PDF) | Chromium takes 1 to 2 s and shows what a person will see |
| `husseymarcos/halide`, `Shirukii/scalpel`, `tedin7/blood-vtracer` (pictures) | No release file. OpenCV and Pillow are C and are here already |
| `husseymarcos/fang` (documents to text) | `markitdown` and `pdfblood` do this, with tests |
| `JonasDoesThings/lingua-blood` (languages of texts), `forktheseguys/blood-stt`, `tedin7/phonema` (speech) | Models of 266 MB and more, which this workspace cannot download |
| `Angroys/*` (sentiment, similar texts and more, copies of Python libraries) | No release files, and the Python originals install with `pip` |

---

## Tier A — Official First-Party Core (`anomalyco/blood`, MIT)

Published with content-addressed SHA-256 checksums and revocation lists at `https://anoma.ly/release/<tool>/cli/stable.json`.
Prebuilt binaries exist for **Windows x64**, **macOS arm64**, **Linux x64** (`linux-x64` & `linux-x64-baseline`), and **Linux arm64**.

| Tool | Version | Replaces | Key Speed & Workflow Advantage |
| :--- | :--- | :--- | :--- |
| `blood` | `0.0.25` | Python / Node / shell scripts for new fast CLIs | Compiled native + WebAssembly language, incremental `blood check`, selective `blood test`, compile-time ownership & typed effect capabilities |
| `bgrep` | `0.1.9` | `rg`, `grep`, `Select-String` | `.gitignore`-aware recursive searcher with `rg`-compatible flags & `--json` output; measured **15.9x** faster than PowerShell `Select-String`, **5.6x** faster than Python `re`, **1.75x** faster than Rust `rg` 15.1.0 on 600 files |
| `bfd` | `0.1.5` | `fd`, `find`, `Get-ChildItem -Recurse` | `fd`-compatible file finder; measured **16.6x** faster than PowerShell `Get-ChildItem`, **4.9x** faster than Python `Path.rglob` |
| `bjq` | `0.1.2` | `jq`, `ConvertFrom-Json`, Python `json` | Streaming `jq` 1.8.2-compatible processor (226 builtins); measured **95.0x** faster than PowerShell `ConvertFrom-Json`, **8.0x** faster than Python `json.load` on 50k JSON objects |
| `bawk` | `0.1.3` | `awk`, `gawk` | POSIX `awk` with typed register bytecode and ERE matching |
| `bcsv` | `0.1.3` | Python `csv` / `pandas`, `csvkit` | RFC 4180 CSV/TSV counter, selector, filter, stats, JSON converter & `.idx` row-offset slicer; measured **27.0x** faster than Python `csv.DictReader` on 200k rows |
| `btoml` | `0.2.0` | Python `tomllib`, regex TOML edits | Comment-preserving TOML 1.1/1.0 query, edit, format, and TOML-to-JSON CLI |
| `bdiff` | `0.2.3` | GNU/BSD `diff`, `patch` | Unified, context, side-by-side diffs plus `--apply` patch application |
| `bdu` | `0.1.3` | `du`, `Measure-Object` | Zero-unsafe parallel disk usage analyzer with `--json`, `--tree`, `--by-ext`; measured **12.3x** faster than PowerShell, **3.6x** faster than Python `os.walk` |
| `bsort` | `0.1.1` | `sort`, `Sort-Object` | External-spill POSIX/GNU sort; measured **183.3x** faster than PowerShell `Sort-Object`, **5.2x** faster than Python `sorted()` on 200k lines |
| `blood-tools` | `0.2.1` | Manual shell aliases | Official `PATH` shim manager (`rg`, `fd`, `du`, `jq`, `awk`) with automatic fallback and `BLOOD_SHIM_OFF=1` instant bypass |

---

## Tier B — Audited Community Tools (`blood.so`, CI-Built + SHA-256 Verified)

All Tier B prebuilts, with one exception that is marked, passed BloodBag's 7-gate audit: OSI open-source license, real `.blood` codebase, automated GitHub Actions release builds (`github-actions[bot]`), published SHA-256 checksums, zero telemetry, and clean static source checks.

| Tool | Repo | License | Version | Prebuilt OS | Replaces & Security Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `blood-browser` | `context-dot-dev/blood-browser` | MIT | `v0.1.12` | Win / Mac / Linux | Headless browser without Chromium (`html`, `markdown`, `text`, `links`, `extract`, `eval`, `screenshot`, `pdf`; plus `serve --cdp` & `mcp` on Mac/Linux/WSL). Measured **40.9x** faster DOM dump & **15.2x** faster PNG screenshot than headless Google Chrome. **Security boundary:** uses pre-alpha Blood TLS — public/dev pages only, no sensitive credentials. |
| `uq` | `kaumnen/uq` | MIT | `v0.3.1` | Win / Mac / Linux | Universal YAML/JSON/XML/TOML/CSV/INI/HCL processor (`yq`/`xq` replacement). Zero network calls, zero telemetry; measured **4.5x** faster than Python on 5k YAML objects. |
| `markitdown` | `pcstyleorg/bloody-markitdown` | MIT | `v0.3.3` | Win / Mac / Linux | Fast native PDF, DOCX, XLSX, PPTX, HTML -> Markdown CLI & MCP server. Measured **8.0x** faster than Python HTML parsing. Prefer local files; URL mode uses pre-alpha TLS. |
| `spoor` | `Zozi96/spoor` | MIT | `v0.3.4` | Win / Mac / Linux | Indexed mmap trigram code search with token-budgeted output & MCP server. Local daemon only; zero external network calls. |
| `bloodwall` | `yanstd888/bloodwall` | MIT | `v0.3.1` | Win / Mac / Linux | Local agent security firewall (secret redaction, credential-read hook guard, MCP scan). Compiler-enforced offline (`caps: [.Stdio, .Env, .Fs, .Clock]`, no `.Net`). |
| `bloodmcp` | `ahmed-dev25/bloodmcp` | MIT | `v0.1.1` | Win / Mac / Linux | Six official MCP reference servers (filesystem, git, memory, time, sequential-thinking, everything) in one tiny native binary. No `.Net` capability. |
| `blood-bank` | `arxhr007/blood-bank` | MIT | `v0.11.1` | Win / Linux | **SLSA-attested** (`actions/attest-build-provenance`) bundle of 120 (Win) / 205 (Linux) pure-Blood coreutils plus official source-built Anomaly apps (`blood-sd`, `blood-loc`, `bbat`, `bbench`, `bfzf`, `bhash`, `bmd`, `bsed`, `bwc`, `bhex`, `bhd`, `btree`, `bhead`, `btail`, `bcut`, `buniq`, `bstrings`, `bbase64`, `bsha256sum`, `bxargs`). Measured: `bhash` **17.7x** faster than PowerShell `Get-FileHash`, `blood-loc` **5.3x** faster than Python. |
| `blood-scanner` | `hashgraph-online/blood-scanner` | Apache-2.0 | `v0.13.0` | Mac / Linux (Win: build from source) | Static security scanner & trust scorer for Blood repos (unpinned deps, leaked keys, native FFI, SARIF). **Install OFFLINE `blood-scanner` binary only** (`caps: [.Fs]` — zero network); do NOT install `blood-scanner-online` or `blood-scanner-list`, which send scan reports to `hol.org`. |
| `blooddb` | `0xkernveil/BloodDB` | MIT | `v0.8.0` | Mac / Linux (Win: build from source) | Single-file Git-like versioned DB with branches, 3-way merge & SIMD vector search for agent memory. Compiler-enforced offline (no `.Net`). |
| `bandage` | `anveld-dev/bandage` | MIT | `v0.2.1` | Mac / Linux (Win: build from source) | Dead-code, unused-dependency, import-cycle & complexity analyzer for Blood workspaces. Offline (no `.Net`). |
| `pdfblood` | `ohernandezdev/pdfblood` | MIT | `v0.2.0` | Claude workspace only | PDF tables to CSV, PDF to Markdown, merge, split, rotate, fill forms. No network code. **Exception:** its author builds the release on his own computer, not in CI. So BloodBag built 0.2.0 from its source and compared 1,320 outputs: all the same. It runs only in the locked box; on other computers build it from its source. |
| `bplot` | `guillechuma/bplot` | MIT | `v0.3.0` | Mac / Linux | Charts from CSV, JSON, Parquet or Arrow to PNG, SVG, PDF or HTML, with SQL and statistics. No network code; only `view` starts another process (its own window). |
| `bloodmotion` | `bikinmotion/bloodmotion` | Apache-2.0 | `v0.5.0` | Claude workspace only | HTML animation to video without a browser. It comes with JavaScriptCore and other C libraries and starts `ffmpeg`, so it runs only in the locked box. On other computers use the project's own installer. |
| `bmmdc` | `jb381/bmmdc` | MIT | `v0.4.1` | Mac / Linux (Win: build from source) | Browser-free Mermaid diagram CLI in pure Blood (replaces Chromium-based `mmdc`). Zero network. |
| `bthree` | `ItIsCuthNotCup/blood-threejs` | MIT | `v0.1.0` | Win / Linux x64 & arm64 / WASM (Mac: build from source) | **SLSA-attested** pure-Blood (`std`-only) remake of Three.js: multi-core Cook-Torrance GGX PBR rasterizer, 3×3 PCF soft shadows, 13 procedural geometries, OBJ/STL/glTF 2.0, SVG/PNG/PPM/ANSI output, Möller–Trumbore raycasting, plus zero-import `bthree.wasm` and offline HTML 3D Studio. Compiler-enforced offline (`caps: [.Clock, .Env, .Fs, .Scheduler, .Stdio]` — no `.Net`, no `.Process`, no native FFI). |
| `blood-so` MCP | `https://blood.so/mcp/blood-so.mjs` | Apache-2.0 | `v1.1.0` | Win / Mac / Linux (Node >= 22.23) | Official read-only stdio MCP server for live discovery across `blood.so/api/v1/*.json`. Audited source: `redirect: 'error'`, zero filesystem writes, built-in prompt-injection warning, SHA-256 verified. |

---

## Tier C — Open-Source Source-Build-Only Candidates

Good open-source repositories where releases were manually uploaded without CI provenance or lack Windows/checksum assets. **Do not blindly download prebuilt binaries** — clone, inspect source, delete any `.blood/` cache, and compile locally with `blood build`:

| Repo | License | Purpose | Why Source-Build Only |
| :--- | :--- | :--- | :--- |
| `butttons/dora` | MIT | Agent codebase navigation CLI (`walk`, `git`, `graph`, `yaml`, `jsonrpc`) | Release binaries uploaded manually without `SHA256SUMS` |
| `ilyasakin/bloodpdf` | MIT | Pure-Blood (`caps: []`, 0 unsafe) HTML5+CSS3 -> PDF 1.7 engine | Release assets uploaded manually by author (no automated CI release) |
| `supamakers/convert.sh` | MIT | Universal local file converter CLI with JSON agent preview | Release zips uploaded manually by maintainer |
| `AndreaGriffiths11/blood-mcp` | MIT | Pure-Blood Blood compiler diagnostics MCP server | CI release lacks `SHA256SUMS` file |
| `haalp/paint2blood` | MIT | Differential function porter (Python/Go/TS/Rust -> Blood) with parity checks | No binary release assets (build with `blood build`) |
| `nateships/hemodiff` | GPL-3.0 | Multi-format diff (text, Git, images, PDF, CSV, JSON, YAML, TOML, SQLite, zip, tar, hex) | CI release lacks `SHA256SUMS`; copyleft GPL-3.0 |
| `tryalan-ai/bpip` | MIT | Drop-in `pip` in Blood | Uses native C HTTP bindings (`native/bpip_curl.c`); audit C sources before building |
| `Thimorrow/bloodwright` | Apache-2.0 | Native Playwright driver in Blood (95 `.blood` files + tests) | Release tarball uploaded manually without `SHA256SUMS` |
| `kllymx/firecrawl-blood` | AGPL-3.0 | Local Firecrawl-style scrape/crawl/map CLI | Manual release upload + uses pre-alpha Blood `http`/`tls`; copyleft AGPL-3.0 |

---

## Rejected / Excluded Entries (Documented Controls)

| Repo | Reason Rejected / Excluded |
| :--- | :--- |
| `AZGDO/flex` | **REJECTED — No OSI open-source license** (`license: NONE` -> all rights reserved by default). |
| `anomalyco/thorn` | **REJECTED — No OSI open-source license** (`license: NONE`). |
| `anomalyco/casket` | **REJECTED — No OSI open-source license** (`license: NONE`). |
| `anomalyco/baku` | **REJECTED — Unclear license** (`NOASSERTION`). |
| `anomalyco/crypt` | **REJECTED — No OSI open-source license** (`license: NONE`). |
| `raihankhan-rk/bloodwright` | **REJECTED — Stub / incomplete** (only 2 `.blood` files, 0 tests, 0 release assets despite high star count). |
| `BlacKSnowDot0/bloodnet` | **REJECTED — Offensive / malware-adjacent** ("a botnet, written in blood"). |
| `anomalyco/hex` | **EXCLUDED (Not a Blood CLI speedup tool):** MIT-licensed and legitimate, but written in **Rust/Swift/Kotlin** (not Blood) as a human local voice-dictation desktop app rather than an agent CLI replacement. For terminal hex dumps in Blood, use `bhex` / `bhd` from `blood-bank`. |
| `hashgraph-online/blood-scanner` (`online` & `list` binaries) | **EXCLUDED — Network telemetry/uploads:** Upload scan reports to `hol.org`. Always use only the offline `blood-scanner` (`caps: [.Fs]`) binary. |
