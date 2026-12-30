# Give back through a project

Follow the change that mattered. A single debugging session may reveal a contributor to sponsor, a workaround to return and a correction useful to researchers. Investigate only relevant paths. Cite the file, dependency version, public release or upstream discussion behind each finding.

## Find a person or project to sponsor

1. Start with the selected diff, imports, manifests, build tools, CI actions or agent skills. Use lockfiles to trace exact transitive versions. Distinguish demonstrated use from mere installation. Keep the inventory local.
2. Follow a public dependency's release notes and merged changes to the people responsible for the feature or fix. Credit ongoing maintainers too. Repository ownership alone does not establish who did the work.
3. Verify the recipient and payment link against the project's funding file, creator profile, [GitHub Sponsors](https://github.com/sponsors/community) or official collective. Distinguish an individual from a project fund. If a person has no verified funding channel, do not invent one or silently substitute another recipient.
4. Among relevant candidates, favor new contributors, self-described junior developers and people newly accepting sponsorships or with few visible backers. Cite a first contribution or sponsorship announcement. Account age is not seniority; private support may exist. Say “no public sponsors visible,” never infer a first donation.
5. Suggest a verified one-time option unless recurring support was requested. Keep any split within budget, note currency and unverified fees, and leave checkout to the user. If supplied, check employer matching rules and deadlines separately.

## Return a fix upstream

Look for patch-package or pnpm patches, dependency overrides, vendored changes, fork pins or local compatibility shims. In an explicitly selected conversation, look for a repeatable failure followed by a correction. A trace is a lead, not proof or public material.

Map the change to the owning upstream and version. Check current releases, main, open and closed issues and PRs, contribution guidance and AI policy before recommending work:

- **Already released:** identify the first fixed version and propose testing an upgrade before retiring the local patch.
- **Pending upstream:** point to the existing change and any missing reproduction or test the maintainer wants. Avoid a duplicate PR.
- **Still missing:** outline the smallest public reproduction, expected and observed behavior, failing-before/passing-after test, attribution and patch. Label unrun checks explicitly. Respect a request for an issue before code.
- **Private or sensitive:** keep details local. Use the maintainer's designated private process where relevant; do not propose a public disclosure.

## Share a trace for research

Prefer a useful learning signal such as a failed attempt, human correction and verified fix. Note the public revision and test outcome if available. Assess only the selected session. A public repository does not make its conversation public.

Check ownership, third-party consent, provider terms and licence. Exclude confidential content, credentials, private paths, personal identifiers, unrelated messages and unchecked attachments. If rights or redaction are uncertain, stop. Never paste the trace into the recommendation.

Plan a single [Beam review and export](https://github.com/openclaw/beam/blob/main/docs/hugging-face.md) for the selected session. Beam can pack and review locally, then export Hugging Face Session Trace Simple Format (STS) JSONL. Describe it as a visible conversation, not a complete tool log. Record truncation or missing context. Choose the destination before any handoff:

- [CommonTraces](https://commontraces.org/): its [importer](https://github.com/MonliH/commontraces) accepts Hugging Face trace files. Propose the Beam export as input to local cleaning and final review. Explain CC0 public release and that downloaded copies cannot be recalled.
- [Hugging Face](https://github.com/openclaw/beam/blob/main/docs/sinks.md): verify the intended dataset, audience and licence. An offline Beam sink plan identifies files for review. A private dataset is staging, not a public research contribution.

Any later release requires review of the exact final payload and destination. Changed bytes, visibility or terms require fresh review. Never assume permission to cross-post.
