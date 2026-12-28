# UnMold · Record and Privacy Rules

Maintain Taste DNA records only when the user explicitly authorizes saving them.

## Where to store

1. Use the file or directory explicitly named by the user first.
2. Otherwise, when authorized to save inside a project, default to `<project>/UnMold-notes/<dna-name>.md`.
3. Never write Taste DNA notes into the shared skill package itself, and never commit personal reference folders into a public skill repo.
4. Cross-session reuse depends on the host loading the skill and reading the saved note file; this skill never modifies model weights or global instructions.

## Minimal Taste DNA Card format (Per-Piece Cumulative KILL)

Keep every saved card concise, auditable, and structured **per prior piece** so Series Piece 3+ never loses Piece 2's topology or spatial frame — and never conflates 1 axis from Piece 1 + 1 axis from Piece 2 into a single-piece `>= 2` collision:

```markdown
# Taste DNA · <Name>
- Status: active | paused | withdrawn
- Scope: <e.g., product landing pages, pitch decks, motion storyboards>
- Updated: YYYY-MM-DD

## KEEP · Observable Grammar (max 7)
1. ...

## KILL · Per-Piece Cumulative Mold Ledger (do not clone)

| Piece & Source | Topology | Spatial Frame | Signature Props | Copy & Micro-Pattern Cadence | User Exceptions | Inspection Scope |
|---|---|---|---|---|---|---|
| Piece 1 · `<file or URL>` | ... | ... | ... | ... | none | verified render (`1440×900`) |
| Piece 2 · `<file or URL>` | ... | ... | ... | ... | none | verified render (`1440×900`, `1366×768`) |
| Piece 3 · `<path>` | *(pending)* | *(pending)* | *(pending)* | *(pending)* | none | **Not Inspected** |

## Evidence Limits
- Not observed in inspected sources: <e.g., motion timing, mobile breakpoints>
```

## Updating, narrowing, and withdrawing

- **Scope tightening**: If a grammar rule only fits one medium (e.g., darkroom web pages, not quarterly reports), narrow `Scope` rather than deleting the card.
- **Withdrawing**: Mark `Status: withdrawn` with a one-line reason, or delete the card if the user asks. Do not apply paused or withdrawn cards.
- **Appending a new piece (Full 4-Axis Row)**: When the user ships a new piece under the same Taste DNA (and authorizes updating the card), append a **complete row** to the Per-Piece Cumulative KILL table recording its **Source, Topology, Spatial Frame, Signature Props, Copy Cadence, User Exceptions, and Inspection Scope** — never append only its signature props.
- **Per-piece collision accounting & honest inspection scope**: Evaluate the `>= 2 Collide` gate against **each individual row** separately (colliding on 1 non-prop axis with Piece 1 and 1 different non-prop axis with Piece 2 is not a 2-axis collision with one piece). Never claim a row marked `Not Inspected` passed collision checking.
