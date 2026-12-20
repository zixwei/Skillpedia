---
name: document-software-release
description: Write or audit software documentation from repository evidence. Use for READMEs, installation and deployment guides, changelogs, release notes, upgrade paths, or repository descriptions and topics. يدعم توثيق المشاريع وسجلات الإصدارات وأدلة الترقية بالعربية والإنجليزية.
license: MIT
---

# Document software and releases

Start with the reader's task: getting a first successful result, operating a service, or upgrading from a specific release. A request for one of these is not a request for a full documentation suite.

## Set the scope and evidence

- **Audit:** report findings without editing. Give the path or section, conflicting evidence, reader impact and smallest useful correction.
- **Write or maintain:** edit only the requested documents and necessary cross-links. Respect existing layout, generated-file sources, local changes and release history. If you have read-only access, return proposed text or a patch. If there is no repository, ask for the relevant files and label any draft based on the brief.
- Identify the component, audience, language and release boundary first. Match repository language unless the user specifies another. For a new international project serving Arabic readers, offer a linked Arabic README alongside the English one. Keep identifiers, commands and version ranges identical across translations.
- Check authoritative inputs: manifests for declared constraints, lockfiles for resolved versions, CI for tested configurations, configuration loaders for actual keys, deployment definitions for startup, and release records for what shipped. Cite paths where claims matter. A passing build is not a support policy; a commit date is not a release date. State uncertainty instead of filling gaps with guesses.

## Choose the relevant work

| Reader need | What to produce |
| --- | --- |
| “How do I run or maintain this?” | Follow [the project documentation guide](references/project-documentation.md). Start the README with the shortest working path and an observable result. Add separate guides only when they have their own audience. |
| “What changed, and how do I upgrade?” | Follow [the release and upgrade guide](references/releases-and-upgrades.md). Distinguish shipped changes from unreleased ones; connect each migration step to its verification and recovery conditions. |
| “What license or maintainer information belongs here?” | Use the attribution and licensing section of [the project documentation guide](references/project-documentation.md). Preserve existing rights and notices; request decisions rather than guessing them. |
| “How should the project appear in a repository listing?” | Draft a one-sentence description, a short set of relevant topics and an evidenced homepage, if any. For GitHub, return Description, Topics and Website separately. Before an explicitly requested remote update, verify the target and platform limits; merge rather than overwrite unrelated topics, then read the fields back. A README edit does not change About. |

## Verify and hand off

Check affected relative links and filename case, configuration keys, version ranges and translated navigation. Run the documented quick start or relevant tests in a disposable environment when available; distinguish executed checks from a review of the instructions. Do not run live migrations, publish, tag or deploy as part of documenting a release.

Respond in the user's language. List changed paths (or prioritized audit findings), what was verified, and decisions still needed. Mark drafts, proposed metadata and untested steps as such. A second pass on unchanged evidence should not add duplicate entries or change dates.
