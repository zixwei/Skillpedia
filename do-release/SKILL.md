---
name: do-release
description: Execute software releases with preflight SHA, signing, and changelog checks, explicit hold preservation, and separate verification of artifacts, feeds/manifests, and real upgrade/install behavior.
disable-model-invocation: true
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# do-release

Run software releases with strict target-SHA preflight checks, hold preservation, and separate verification for artifact publication, feed or manifest updates, and real install or upgrade behavior.

## Purpose

Prevent broken, mis-tagged, or half-published releases. Green CI on a commit proves build checks passed; it never proves an artifact was published, a feed or manifest points to it, or an existing user can upgrade cleanly. Verify each stage independently before calling a release done.

## When to use

- Cutting a versioned software release (binaries, packages, containers, desktop/mobile apps, or published indexes).
- Promoting a release candidate after all required checks and explicit sign-offs pass.
- Auditing whether a release tag finished publishing and upgrading properly after an interrupted run.

Do not use this workflow to bypass an active release hold, force-move a published tag, or push changes that have not passed repository gates.

## Inputs

- Target version identifier and exact target commit SHA.
- Release channel or distribution targets (registry, release page, container registry, package feed, appcast, or installer index).
- Explicit release holds, freeze windows, or owner approval gates.
- Target capability tier (`deep` for release readiness and rollback decisions, `fast` for scripted preflight and smoke verification, `light` for status summaries, `panel` when high-risk migrations or security-critical artifacts ship).

## Workflow

### 1. Preflight before mutating anything

Stop immediately if any preflight item fails or is unknown. Do not create tags, draft releases, upload binaries, or edit manifests until all checks pass:

1. Check for explicit release holds (open blocker issues, freeze labels, branch protections, pending security advisories, or owner pause notices). Preserve every active hold; do not override or clear it autonomously.
2. Verify exact target SHA identity:
   - Fetch remote refs and resolve the intended release commit SHA explicitly (`git rev-parse --verify <ref>^{commit}`).
   - Confirm the working tree and index are completely clean and match that exact SHA.
   - Refuse to tag or publish if `HEAD` differs from the approved target SHA or changed during checks.
   - Confirm no conflicting tag for the target version already exists on the remote.
3. Verify signing and credential readiness without printing secret values:
   - Confirm required signing keys, notarization/attestation tooling, and registry auth are present and authorized for the target owner account.
   - Check expiration windows or quota blockers up front so publication does not stall mid-way with half-uploaded artifacts.
4. Verify version, changelog, and release-note state:
   - Confirm version fields match the target version across package manifests, lockfiles, and generated metadata.
   - Confirm changelog entries and migration or breaking-change notes accurately reflect commits since the previous release.
   - Confirm required build and test checks passed on the exact target SHA (not an older commit).

### 2. Tag and publish pinned to the target SHA

1. Confirm the release target SHA one last time immediately before creating the annotated/signed tag or triggering the release workflow.
2. Create the tag only on the verified target SHA (never on a moving branch tip if commits landed after preflight).
3. Push only the intended tag or trigger the single release pipeline bound to that SHA. Never force-push tags or rewrite previously published release assets.
4. If a publish step fails mid-flight, stop and inspect what is already live before retrying. Record the exact partial state and decide whether to resume cleanly, yank/deprecate, or cut a patch version forward.

### 3. Verify three surfaces separately

Green CI alone is never proof of a completed release. Capture separate evidence for every surface that applies:

1. Artifact publication:
   - Confirm every expected asset (tarball, binary, package, image digest, checksum file, signature, SBOM, or provenance attestation) exists at the exact version and is downloadable.
   - Verify checksums or cryptographic signatures on fetched artifacts, not only local build outputs.
2. Feed and manifest updates:
   - Confirm downstream indexes, registries, package manifests, tap formulas, appcasts, release pages, and generated indexes resolve to the new version and matching digest or URL.
   - Bypass caches where supported when verifying live metadata (for example fresh API queries or no-cache reads).
   - Confirm the latest pointer matches the intended channel (stable vs prerelease vs canary).
3. Actual upgrade and install behavior:
   - Perform a real clean install of the published artifact on the target runtime or environment and check reported version output and smoke behavior.
   - Perform a real upgrade from the previous published release and confirm configuration, stored state, migrations, and CLI/service behavior stay intact.
   - Record any platform or environment not directly exercised as an explicit unverified gap.

### 4. Close out and report

1. Confirm no unintended draft releases, stale prerelease flags, or broken feed pointers remain.
2. Report each verification surface separately with exact version, exact target SHA, artifact digests/URLs, observed install/upgrade commands and outcomes, any active holds preserved, and any unverified gaps.
3. Never announce a release as complete while publication, feed/manifest propagation, or required install/upgrade verification is still pending or failed.

## Outputs

- Preflight record covering exact target SHA, hold status, signing/credential readiness, and version/changelog checks.
- Exact tag and publication references bound to the target SHA.
- Separate verification receipts for artifact publication, feed/manifest updates, and clean install plus upgrade checks.
- Explicit list of partial failures, preserved holds, or unverified surfaces (never collapsed into "CI green").

## Flow

```mermaid
stateDiagram-v2
    [*] --> Preflight
    Preflight --> HeldOrBlocked: Active hold, wrong SHA, or missing signing
    HeldOrBlocked --> [*]: Preserve hold and report exact blocker
    Preflight --> TagAndPublish: Exact SHA, clean tree, creds, changelog ok
    TagAndPublish --> PartialFailure: Mid-flight publish error
    PartialFailure --> [*]: Inspect live state before any retry
    TagAndPublish --> VerifyArtifacts: Artifacts live
    VerifyArtifacts --> VerifyFeeds: Checksums and signatures confirmed
    VerifyFeeds --> VerifyUpgrade: Indexes and manifests match version
    VerifyUpgrade --> PartialFailure: Install or upgrade check fails
    VerifyUpgrade --> Complete: All three surfaces verified separately
    Complete --> [*]
```
