---
name: do-credentials
description: Inject vault-pinned credentials into commands and select explicit desktop or automation SSH routes with vincentkoc/keymaker. Use for registered SSH, Mosh, and scoped credential cache operations.
license: MIT
disable-model-invocation: true
metadata:
  author: vincentkoc
  version: "0.2.0"
  source: https://github.com/vincentkoc/vstack
  workflow-exemption: "Thin CLI invocation wrapper over keymaker; state transitions live in keymaker."
---

# do-credentials

## Purpose

Use [Keymaker](https://github.com/vincentkoc/keymaker) to inject named credentials into a single command or connect to a registered SSH target with its explicitly selected identity and host pins.

## When to use

- Running a command that needs one or more named secrets from a pinned profile (`1password`, `sops-age`, `bitwarden`, or `vault`).
- Connecting to a registered SSH target with the approved automation identity or an explicitly enrolled desktop agent. Use managed SSH or Mosh where the installed release supports it.
- Checking or clearing the OS-backed cache for an opted-in 1Password API credential.
- Unlocking a managed macOS signing keychain using its enrolled credential.
- Auditing local credential permissions, backend CLI readiness, or weak SSH keys/ciphers with `keymaker doctor` and `keymaker status`.
- Do **not** use for printing raw secrets into chat, writing secrets into repositories, or bypassing an unprovisioned profile with ambient auth.

## Inputs

- A Keymaker profile, or a registered SSH target and named auth route. Confirm the installed version before choosing the command.
- Requested `--key <NAME>` or pinned `--env <NAME>=<uri>` references, plus the command to execute.
- Optional `--runtime-token` when executing inside a managed runtime that injects an explicit per-profile SecretRef. The default name is `KEYMAKER_TOKEN_<PROFILE>`; preserve an existing binding by setting that profile's `runtime_env` explicitly. Never borrow another profile's token.

## Workflow

1. Check readiness without reading secret values:
   ```bash
   keymaker --version
   keymaker status
   keymaker doctor
   ```
   Surface any weak SSH key or cipher/KEX/MAC findings before continuing.
2. Discover item or field names using metadata-only lookup (values are always discarded):
   ```bash
   keymaker lookup <profile> --vault <vault-id> --query <term>
   ```
3. Run commands with process-local secret injection (bootstrap tokens and secret URI vars are scrubbed before exec):
   ```bash
   keymaker run <profile> --key <NAME> -- <command...>
   ```
4. With Keymaker 0.2.1 or later, check the status of an opted-in, registered API credential. Its profile config owns the refresh interval and hard expiry. A successful refresh restarts both. An explicitly recognized 1Password rate limit may reuse an unexpired entry. Qualify the actual Keychain or Linux systemd user credential store in the intended session before relying on it after logout. An unavailable store refuses the request. Windows caching is unsupported. SSH and runtime-token requests use separate paths.
   ```bash
   keymaker cache status example --key EXAMPLE_API_KEY
   ```
   Use `keymaker cache clear example --key EXAMPLE_API_KEY` after rotation or to force a fresh read.
5. With Keymaker 0.3.0 or later, verify the target's registered public identity and explicit known-hosts pin. Select an enrolled route before connecting. The names below are examples owned by the configuration.
   ```bash
   keymaker ssh-target example-builder
   keymaker ssh example-builder --auth automation -- printf '%s\n' ready
   keymaker ssh example-builder --auth desktop --tty
   keymaker ssh example-builder --auth automation --mosh
   ```
   The automation route uses the selected vault profile and a job-owned, short-lived agent. The desktop route borrows the explicitly configured local agent, reads no vault key, and preserves the agent's normal user consent. Give unattended consumers an enrolled automation route. Report a missing pin, locked or unavailable agent, or route refusal for that operation without trying a different identity.

   Managed SSH supports registered jump hosts and loopback forwarding. Managed Mosh requires a registered route and a qualified frontend and client with pinned digests. For legacy versions or transports that supply their own SSH settings, choose the approved existing launcher first. `keymaker ssh-agent` supplies a scoped identity for a caller such as `rsync`; the caller owns host-key checks and transport options. Native Windows SSH stays on its qualified existing route.
6. Preserve existing launchers, token stores, and recovery access during migration. Stage the binary and config together. Verify the host and identity through each selected auth route before pointing one Quickssh alias at the protected generation. Keep the previous route available for rollback. Native automation uses the enrolled profile. Use runtime-token injection only where the execution context explicitly supplies that profile and has been qualified. For file provisioning, use `keymaker provision <profile> --store file --stdin` with an authorized private pipe. The macOS `keychain_service` setting can select an existing item.
7. For offline workflows (`do-airplane-mode`), select a `sops-age` profile to avoid network calls.
8. Treat exit code `2` as a policy refusal and verify the selected profile, vault and key. An exit code of `3` signals an uncertain mutation. Inspect its result before retrying.

### Unlock a managed macOS signing keychain

Match the requested local file to the keychain path in its owning profile.
Use the keychain's enrolled passphrase. The Mac login and certificate import
credentials have separate roles. For a nonempty passphrase, use the native
secure prompt or the enrolled secret consumer. Keep the value out of command
arguments and logs. Only when the record explicitly confirms a passwordless
keychain, pass an empty argument to the native unlock command.

```sh
/usr/bin/security unlock-keychain -p '' "$keychain"
```

If the unlock fails, report the error and reconcile the enrollment before
retrying. Verify the unlock bit with `SecKeychainGetStatus` on the same file.
For signing, run `/usr/bin/security find-identity -v -p codesigning "$keychain"`
and check for the intended valid identity. Report unlock and identity status
separately.

### 1Password rate limits

1Password applies separate hourly read and write budgets to each service-account token. A daily read/write budget is shared by all service accounts in the same 1Password account. Some CLI commands use multiple requests. Check usage on demand from an authorized 1Password management session, such as when requests are throttled or before bulk vault work. [1Password rate limits](https://www.1password.dev/service-accounts/rate-limits)

```bash
op service-account ratelimit '<service-account>' --account '<account>'
```

For a read, check `Remaining` and `Reset` for both `token/read` and `account/read_write`. For a write, use `token/write` and the same account row. If either budget is exhausted, pause affected provider calls until the applicable reset. If both are exhausted, use the later reset. Let Keymaker handle eligible cached reads within their configured expiry. Keep the selected account and token fixed and status checks out of per-command retry loops.

Keep raw status output, account and service-account identifiers, and credentials private. Report only the affected limit and when work can resume, when those details are safe to share.

## Outputs

- Report the exact exit code and only output that is safe to share. Keep bootstrap tokens, injected values and private host details out of logs and chat.
- Use structured status from `status`, `doctor`, `lookup`, `cache status`, `ssh-target`, and `doc-backup`.
