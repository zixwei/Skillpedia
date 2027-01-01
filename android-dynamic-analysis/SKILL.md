---
name: android-dynamic-analysis
description: >-
  Test an Android app at runtime on a rooted device or emulator: Frida/Objection
  setup, TLS interception through Burp, certificate-pinning and root-detection
  bypass, runtime hooking to dump tokens and keys, and proving insecure local
  storage. Use once static analysis says to run the app, to see and modify API
  traffic, or to prove a secret persists in cleartext. Decompilation is in `android-
  static-analysis`; components and deep links are in `android-components-network`.
---

# Android Dynamic Analysis

Run the app and observe/manipulate it live. Goal: defeat client-side controls
(pinning, root detection), see the real API traffic (→ hand to the `api-*` skills),
and prove at runtime what static analysis only hinted at (secrets persisting in the
clear). Run `methodology` first. **Test device/emulator only — never a personal or
production device; never run untrusted app code on your own daily phone.**

---

## 1. Lab setup

```bash
# Rooted AVD (Google APIs image, not Play) or Genymotion; or a Magisk-rooted device.
adb devices
# Frida server matching your frida version + device arch:
adb push frida-server /data/local/tmp/ && adb shell "chmod 755 /data/local/tmp/frida-server"
adb shell "su -c /data/local/tmp/frida-server &"
pip install frida-tools objection
frida-ps -Ua                      # list running apps → confirm Frida works
```
**Non-rooted device?** Patch the APK with `objection patchapk -s app.apk` (injects
the Frida gadget), or use a rooted emulator. For HTTPS interception on Android 7+
the CA must be a *system* cert (push to `/system/etc/security/cacerts/` on root) —
user CAs are ignored by apps that don't opt in.

## 2. Intercept TLS traffic

```bash
# Burp or mitmproxy on the host; point the device proxy at host:8080
adb shell settings put global http_proxy <host-ip>:8080
# install the proxy CA as a system cert (rooted):
openssl x509 -inform PEM -subject_hash_old -in burp.pem | head -1   # → <hash>.0 filename
adb push burp.pem /system/etc/security/cacerts/<hash>.0 && adb shell chmod 644 ...
```
> **Version matters.** User-added CAs (Settings → install cert) are trusted by apps
> only if the app opts in via `networkSecurityConfig` (`user` trust-anchor), which
> target apps rarely do — so interception needs a *system* CA, which needs root.
> On **Android ≤13** the system store is the writable `/system/etc/security/cacerts/`
> above (remount `/system` rw, or Magisk). On **Android 14+** that path is no longer
> authoritative: the system CA store moved to an updatable **APEX Conscrypt** module
> served from a tmpfs-backed `/apex/com.android.conscrypt/cacerts` at runtime, so a
> plain push to `/system/...` is ignored. Options there: a Magisk module that
> overlays the APEX cacerts (e.g. a maintained "system CA" / cert-fixing module), or
> just skip the CA entirely and use the Frida pinning/trust bypass in §3 to read the
> traffic. Emulator images ≤ API 33 (non-Play "Google APIs") remain the simplest lab.
If traffic still fails, the app pins — bypass it (§3). Once you see cleartext API
calls, that's the backend surface → `api-discovery-testing`/`api-auth-authorization`.

## 3. Certificate-pinning bypass

```bash
objection -g com.target.app explore -s "android sslpinning disable"   # fastest, try first
# or Frida with a universal script:
frida -U -f com.target.app -l frida-multiple-unpinning.js --no-pause
```
```javascript
// core hooks a universal script applies:
Java.perform(function () {
  try { var CP = Java.use('okhttp3.CertificatePinner');
    CP.check.overload('java.lang.String','java.util.List').implementation=function(){}; } catch(e){}
  try { var TM = Java.use('com.android.org.conscrypt.TrustManagerImpl');
    TM.verifyChain.implementation=function(c){return c;}; } catch(e){}
  // also: javax.net.ssl.X509TrustManager, Flutter (patch libflutter BoringSSL), network_security_config pins
});
```
Flutter apps pin in native code — use `reflutter` or patch `libflutter.so` BoringSSL
verify. A successful bypass = you now read/modify the app's HTTPS traffic in Burp;
**that itself is usually only a client-side weakness** — the reportable impact is
what the now-visible API lets you do (missing server-side auth, BOLA, etc.).

## 4. Root / emulator-detection bypass

```bash
objection -g com.target.app explore -s "android root disable"
# or hook the checks: File.exists(/system/bin/su), Runtime.exec("which su"),
#   RootBeer library methods, Build.TAGS "test-keys", getprop ro.debuggable, emulator props
```
Root/jailbreak detection is defense-in-depth, not a security boundary — demonstrate
it's bypassable, but it's Low on its own unless it's the only control protecting
something sensitive.

## 5. Runtime hooking — dump tokens, keys, arguments

```javascript
// watch a method's args + return (objection equivalent: android hooking watch class_method)
Java.perform(function(){
  var C = Java.use('com.target.app.net.ApiClient');
  C.addAuthHeader.implementation = function(req){
    console.log('[AUTH] ' + this.getToken());   // dump the bearer at runtime
    return this.addAuthHeader(req);
  };
});
```
```bash
objection -g com.target.app explore
# > android hooking watch class com.target.crypto.KeyManager --dump-args --dump-return
# > android hooking search classes crypt    # find crypto/token classes
```
Use this to recover keys computed at runtime, see decrypted values, and bypass
client-side logic gates.

## 6. Insecure local storage — prove it at runtime

```bash
# app sandbox (rooted): /data/data/com.target.app/
adb shell "su -c ls -R /data/data/com.target.app/"
adb shell "su -c cat /data/data/com.target.app/shared_prefs/*.xml"   # tokens/PII in cleartext?
adb shell "su -c ls /data/data/com.target.app/databases/"            # pull + open with sqlite3
# external storage (world-readable pre-scoped-storage):
adb shell "ls -R /sdcard/Android/data/com.target.app/"
adb logcat | grep -iE 'token|password|secret|authorization'          # logcat leakage
# objection shortcuts:
objection -g com.target.app explore -s "android keystore list"        # Keystore entries
# > env   (shows data dirs)   > sqlite connect <db>   > android clipboard monitor
```
**Proof** = the actual secret/PII sitting in SharedPreferences, an unencrypted DB,
external storage, logcat, the clipboard, or recoverable via `adb backup` (if
`allowBackup=true`). A sensitive token at rest in cleartext in the app sandbox is a
real finding (higher if reachable without root, e.g. external storage / backup).

## 7. MobSF dynamic analyzer

MobSF's dynamic analyzer (with a connected Android VM/emulator) automates runtime
API monitoring, SSL-pinning bypass attempts, file/activity/service exercising, and
captured traffic. Good for a fast pass; verify its claims manually.

---

## Validation gates

| Finding | Proof |
|---|---|
| pinning bypass | you read/modify the app's HTTPS traffic in Burp |
| root/emu detect | the check is bypassed and the app runs normally |
| insecure storage | the real secret/PII shown at rest in the sandbox/external/logcat |
| runtime key leak | the recovered key/token used successfully against the backend |
Pinning/root bypass alone = Low (client-side); the finding is the backend/data impact
it unlocks.

## Remediation (concise)

Don't rely on pinning/root detection as a security control; never store secrets/PII
in SharedPreferences, external storage, logs, or the clipboard — use Android Keystore
+ EncryptedSharedPreferences; set `allowBackup=false`; move trust decisions
server-side.

## Handoffs

- The backend API the decrypted traffic reveals → `api-discovery-testing` / `api-auth-authorization`.
- Acquisition, decompilation, code-level crypto/storage indicators → `android-static-analysis`.
- Exported components, deep links, WebView, providers → `android-components-network`.
- Verify-or-kill → `methodology`. Write-up → `reporting`.
