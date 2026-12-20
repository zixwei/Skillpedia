# Releases and upgrades

## Reconstruct the boundary

Identify the released component and its canonical version source. Compare release records, tags, package metadata, previous changelog entries and changes between boundaries. Keep prereleases and Unreleased separate. For plugin ecosystems, distinguish the user-facing version from an internal build number and host compatibility (for example, Moodle's release, version and requires fields and db/upgrade.php). An absent tag is a history gap, not proof of a release.

Suppose a manifest says 2.1.0, the latest published release is 2.0.0, and the changelog labels the new work Unreleased. Report those three observations. Do not date or announce 2.1.0 without evidence that it shipped.

## Choose the deliverable

- **Changelog:** follow the project's existing scheme. Write newest first and use verified dates. Group meaningful changes, such as Added, Changed, Deprecated, Removed, Fixed and Security, without creating empty headings. Describe reader impact rather than listing commit subjects. Add verified comparison links and note partial history coverage.
- **Release notes:** state the version or mark it as a draft. Summarize important outcomes, affected audiences, breaking changes, required action and known issues; link the detailed changelog. If asked to suggest a version, explain it under the project's version policy. Do not turn a proposal into release metadata.
- **Upgrade guide:** specify supported source and target versions, intermediate hops and unsupported paths. Identify preflight checks, compatible runtime and data formats, backups, configuration changes, ordered migration steps and post-upgrade verification.

## Describe recovery precisely

Reverting application binaries may not revert a database migration. Document the last reversible point and what requires restoring a compatible backup. Distinguish a proposed restore test from one actually performed. Verify against disposable data only and identify any steps the operator still needs to rehearse.
