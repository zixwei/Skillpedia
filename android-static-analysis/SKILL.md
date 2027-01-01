---
name: android-static-analysis
description: >-
  Statically analyze an Android app (APK/AAB/XAPK): acquisition, MobSF scan,
  jadx/apktool decompilation, manifest review (exported components, debuggable,
  backup, cleartext), hardcoded secrets and endpoints, Firebase misconfig, pinning
  config, crypto misuse and storage indicators. Use when a mobile app or package id
  is in scope or recon mentions an Android app. Runtime testing is in `android-
  dynamic-analysis`; components, deep links and WebView are in `android-components-
  network`.
---

# Android Static Analysis

Everything you can learn from the binary before running it. This is day-one work on
any mobile target — hardcoded secrets and endpoint maps here often unlock the whole
backend. Run `methodology` first (ownership: confirm the package belongs to the
target — publisher account, reverse-DNS = an owned domain).

> Decompiled APKs are untrusted input. Analyze in a throwaway dir; never execute
> extracted code. Only install/run on a test device/emulator (that's
> `android-dynamic-analysis`).

---

## 1. Acquire the APK

```bash
# apkeep (handles Play, APKPure, split APKs)
apkeep -a com.target.app ./out/
# APKPure direct (no auth)
curl -skL "https://d.apkpure.com/b/APK/com.target.app?version=latest" -o app.apk
# split/XAPK = a zip of base.apk + config.* splits — unzip outer, then each inner
7z x app.xapk -oextracted/     # 7z is more lenient than unzip on truncated CDN downloads
```
Inventory every org-owned app (Play developer page, APK URLs on web hosts, package
ids in stealer logs). Grab **old versions** too (APKMirror history) — secrets
removed in new builds are often still live server-side.

## 2. MobSF automated static scan (do this first — it maps the surface fast)

```bash
docker run -it --rm -p 8000:8000 opensecurity/mobile-security-framework-mobsf:latest
# open http://localhost:8000, upload the APK, or drive the REST API:
curl -F 'file=@app.apk' http://localhost:8000/api/v1/upload -H "Authorization:$APIKEY"
curl -X POST http://localhost:8000/api/v1/scan -d "hash=$HASH" -H "Authorization:$APIKEY"
```
MobSF gives manifest analysis, secret/URL scan, cert info, permission mapping, and a
CVSS-ish summary. Treat it as a lead generator — **verify every finding by hand**;
it over-reports (e.g. flags exported components that are safe).

## 3. Decompile

```bash
jadx -d out_jadx/ app.apk          # DEX → readable Java (sources/ + resources/)
apktool d app.apk -o out_apktool/  # smali + DECODED AndroidManifest.xml + res/
# strings-only fast pass:
find extracted -name 'classes*.dex' -exec strings -n8 {} \; > strings.txt
```
jadx for reading logic; apktool when you need the decoded binary manifest or to
rebuild/patch (e.g. for `android-dynamic-analysis`). Flutter → `libapp.so` (harder,
use blutter).

### React Native: the logic is in the JS bundle, not in the DEX

`libhermes.so` in `lib/` or `assets/index.android.bundle` = React Native. Newer builds
ship Hermes bytecode, so decompile it first, then grep. Never read it top to bottom.

```bash
pipx install hermes-dec
file assets/index.android.bundle                        # Hermes bytecode, or plain JS?
hbc-decompiler assets/index.android.bundle bundle.js
grep -nE 'getInitialURL|addEventListener.{0,40}url|onMessage|postMessage' bundle.js
grep -nE 'originWhitelist|onShouldStartLoadWithRequest|injectedJavaScript' bundle.js
grep -nE 'DocumentDirectoryPath|writeFile|readFile|openURL|AsyncStorage' bundle.js
```
From each hit, follow the calls both ways: where does the value come from (deep link,
page message), and where does it end (file, token, request)? A link → WebView → message
handler path goes to `android-components-network` §5.

## 4. Manifest review (`AndroidManifest.xml`)

```
android:debuggable="true"            → attach a debugger / run as the app (High)
android:allowBackup="true"           → adb backup extracts app data on many devices
android:usesCleartextTraffic="true"  → HTTP allowed (MitM) ; or no networkSecurityConfig
android:exported="true"  on activity/service/receiver/provider, or an intent-filter
   with no explicit exported=false   → reachable by other apps (→ components-network)
minSdkVersion low                    → old-OS attack surface, weaker platform defenses
dangerous permissions                → note for privilege/exfil chains
android:networkSecurityConfig        → read res/xml/*.xml (pinning, cleartext, user CAs)
```

## 5. Hardcoded secrets & endpoints (high-signal grep)

```bash
grep -rEo 'AKIA[0-9A-Z]{16}' out_jadx/                 # AWS key id
grep -rEo 'AIza[0-9A-Za-z_-]{35}' out_jadx/            # Google API key
grep -rEo 'eyJ[A-Za-z0-9_-]+\.eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]*' strings.txt  # JWT
grep -rEo 'gh[pous]_[A-Za-z0-9]{36}' out_jadx/         # GitHub token
grep -rEo 'https?://[a-z0-9.-]+(target1|target2)\.(com|io|net)[^"]*' strings.txt # owned URLs
grep -rEo 'https?://(10\.|172\.(1[6-9]|2[0-9]|3[01])\.|192\.168\.|127\.)[0-9.]+' strings.txt # internal
grep -rniE '(client_secret|api[_-]?key|password|secret)\s*[:=]' out_jadx/sources/ | head
```
Decode any JWT (even expired ones leak the endpoint map, signing alg, claim names →
`web-auth-access-control` for forging; an active one → test against the API). An
extracted HS256 secret enables token forging.

## 6. Firebase / backend config

```bash
# google-services.json or res/values/strings.xml → project_id, storage_bucket, api_key
# Test public read (auth-rule misconfig is extremely common):
curl -s "https://<project_id>-default-rtdb.firebaseio.com/.json"               # RTDB
curl -s "https://firestore.googleapis.com/v1/projects/<pid>/databases/(default)/documents/users"
curl -s "https://firebasestorage.googleapis.com/v0/b/<bucket>/o"               # Storage list
```

## 7. Certificate-pinning configuration

```bash
grep -r 'pin-set\|<pin ' out_apktool/res/xml/                       # networkSecurityConfig pins
find extracted -iname '*.cer' -o -iname '*.pem' -o -iname '*.crt'   # pinned certs in assets/
# each cert's SAN may reveal a NEW internal API host not seen in passive recon:
for c in $(find extracted -iname '*.cer'); do openssl x509 -in "$c" -noout -text | grep -E 'Subject:|DNS:'; done
```
Config review tells you *what's pinned*; actually bypassing pinning at runtime is
`android-dynamic-analysis`.

## 8. Crypto misuse & insecure-storage indicators (in code)

```
Hardcoded key/IV:   SecretKeySpec("hardcoded".getBytes()), fixed IvParameterSpec
Weak mode:          "AES/ECB/..." , DES/3DES , MD5/SHA1 for auth
Weak randomness:    java.util.Random for tokens/keys (use SecureRandom)
Insecure storage:   SharedPreferences for tokens/PII, MODE_WORLD_READABLE/WRITEABLE,
                    getExternalStorage* (world-readable pre-scoped-storage),
                    unencrypted SQLite, keys in SharedPreferences instead of Keystore
```
These are *indicators*; prove the data actually persists in the clear at runtime in
`android-dynamic-analysis` (dedup by evidence stage).

---

## Validation gates

| Finding | Proof |
|---|---|
| hardcoded secret | the credential authenticates today (test it) or the JWT/endpoint map is real |
| Firebase misconfig | anonymous read returns real data from the project |
| debuggable/allowBackup | demonstrated data/process access (confirm in dynamic) |
| cleartext/no pinning | confirmed intercept (confirm in dynamic) |
A grep hit alone is a lead; the finding is demonstrated impact.

## Remediation (concise)

Strip secrets from the binary (use a backend proxy / remote config, not embedded
keys); `debuggable=false`, `allowBackup=false`, explicit `exported=false`; enforce
a networkSecurityConfig with pinning and no cleartext; store secrets in Android
Keystore / EncryptedSharedPreferences; use authenticated AES-GCM with SecureRandom;
lock down Firebase security rules.

## Handoffs

- Run the app, bypass pinning, dump runtime storage/secrets → `android-dynamic-analysis`.
- Exported components, deep links, WebView, content providers → `android-components-network`.
- Testing the discovered backend API → `api-discovery-testing` / `api-auth-authorization`.
- JWT forging from an extracted secret → `web-auth-access-control`. Write-up → `reporting`.
