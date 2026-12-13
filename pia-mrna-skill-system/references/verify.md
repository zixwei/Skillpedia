# Transcript: Verify & Lock Skill Integrity

## Lock schema (`<name>.lock.json`)
```json
{
  "skill": "<name>",
  "activeVersion": "1.0.0",
  "immutableCore": true,
  "versions": {
    "<version>": {
      "createdAt": "<ISO-8601 UTC>",
      "coreHash": "sha256:<64-hex>",
      "coreSha3_512": "sha3-512:<128-hex>",
      "transcripts": { "references/<file>.md": "sha256:<64-hex>" }
    }
  },
  "history": []
}
```

## Audit rules
- Hash the exact UTF-8 bytes of `SKILL.md` and every file under `transcripts`.
- Any hash mismatch against the active version **without** a version bump = integrity violation → restore the file or bump properly.
- Intent table must reach every existing transcript (no orphans); transcripts list must match `references/` content.
