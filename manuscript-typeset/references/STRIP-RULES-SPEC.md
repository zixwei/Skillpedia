# Strip-Rules Spec — internal-trace removal for manuscript-typeset

> The real-battle typeset pass surfaced a **new problem class**: manuscript inputs carry
> internal process traces that must not reach a submission — gate section codes
> (`SP7 §3c`), internal corpus IDs (`papersearchpro-1628`, which even caused an overfull
> hbox), and process annotations (`L11 integrated final draft` top-note). The real battle
> removed these by hand + a faithfulness sentence. `strip_traces.py` makes the removal
> **explicit, configurable, and — above all — SAFE**: a strip may never take a statistical
> number or a citation with it.

CLI (interface lock, spec §7):

```
python3 strip_traces.py --inputs <f1.md[,f2.md,...]> [--rules <strip_rules.yaml>] \
        --outdir <dir> --report <STRIP_REPORT.md>
```

Each input produces `<outdir>/<same basename>` (the stripped file). Omitting `--rules` does
an **identity copy** and a report that declares "no strip rules configured". Exit codes:
`0` success · `1` input/contract error · `2` strip-safety violation (nothing written).
stdout last line is machine-readable: `{"stripped": {file: count}, "kept_flagged": N}`.

---

## 1. `strip_rules.yaml` schema

```yaml
version: 1

rules:                       # ordered; overlapping matches resolve first-match-wins
  - id:          drop-gate-section-code      # short, stable; shown in the report
    description: "one line; shown in the report as the reason"
    kind:        inline | block              # documentation label only (see §3)
    pattern:     '<Python regex of the text to remove>'
    flags:       [multiline, dotall, ignorecase]     # optional
    replace:     "..."                        # optional; default = delete

keep:                        # allow-list of disclosures NEVER stripped (see §4)
  - id:          keep-method-gate-disclosure
    description: "why this must be preserved"
    pattern:     'SP1\s*[–—-]\s*SP7'
    flags:       [...]                         # optional
```

- `pattern` is a standard Python `re` pattern. `flags` accepts `multiline`/`m`,
  `dotall`/`s`, `ignorecase`/`i`, `verbose`/`x`.
- `.json` rules files are also accepted (parsed with stdlib `json`); `.yaml`/`.yml` require
  PyYAML. This mirrors the sibling scripts' "PyYAML-preferred, stdlib-capable" stance.
- `replace` defaults to `""` (a plain delete). A non-empty `replace` is allowed but is
  bound by the same safety invariant (§2): the protected-token multiset of the replacement
  must equal that of the removed span, so a `replace` can never inject or drop a statistic
  or a citation.

## 2. Safety — the load-bearing invariant

**A strip may only remove text matched by a configured pattern, and the removed span must
carry no load-bearing statistical number and no citation.** Formally, for every applied
edit, `protected_tokens(removed) == protected_tokens(replacement)` (empty for a delete);
and, as a document-level backstop, `protected_tokens(whole file)` must be unchanged by
stripping. Any violation ⇒ **exit 2, nothing written**, with the offending rule + tokens in
the report.

**"No number" means "no *data-shaped* number", not "no digit".** This is the spec author's
evident intent: all three sample traces contain digits — `SP7 §3c` (7, 3),
`papersearchpro-1628` (1628), and the top-note's `PRISMA 2020` / `Figure 1` / `APA 7` — yet
all must be stripped. So the protected set is the **load-bearing** subset:

| Protected (a strip may never remove) | Not protected (safe to remove inside a trace) |
|---|---|
| decimals `0.30`, `.002`; percentages `58%` | bare integers `28`, `7`, `24` |
| p-values `p < .001`; signed effects `+0.30`, `−0.19` | 4-digit years `2020`, `2019` (standalone) |
| CI bounds `[0.13, 0.48]` | figure/table/section reference numbers (`Figure 1`, `APA 7`) |
| labelled counts `k = 7`, `N = 487`, `I² = 47` | digits inside identifiers (`papersearchpro-1628`, gate codes `SP7 §3c`) |
| citations: author-year `(Barrett, 2017)`, DOIs | acronym-year references (`PRISMA 2020`, `GRADE`) |

The residual gap — a greedy rule could remove a bare integer like "28 studies" without
tripping safety — is accepted and honest: the protected set guards the statistics and
citations whose silent alteration is catastrophic; bare reference numbers are not, and
protecting them would block every legitimate trace removal (which all contain digits).

## 3. Matching semantics

- **First-match-wins** on overlapping strip rules within a file.
- `kind` is a **documentation/reporting label** (`inline` for a surgical substring,
  `block` for a whole annotated block). It does not change matching — matching is driven
  entirely by `pattern` + `flags`. Use `flags: [multiline, dotall]` for multi-line blocks.
- A stripped span leaves the rest of its line/row intact (the corpus-ID cell empties; the
  row's data survives). It does **not** delete whole rows.

## 4. Keep-guards — the keep-vs-strip judgment, mechanised

Some `SP…`-shaped text is **not** a trace and must survive:

- **Keep** `SP1–SP7` sign-off gates inside the Method — this is the supervised-workflow
  **methodological disclosure**. Real-battle build note: *"'SP1–SP7' mentions inside the
  Method are intentional methodological disclosure and were kept."*
- **Keep** `verified at SP7` / `multi-source verified` — **verification fact statements**
  about the reference list, not process residue.
- **Strip** `SP7 §3c`, `SP7 open item`, `flagged at SP7 …` — internal **gate codes**.

The `keep:` allow-list mechanises this boundary. A strip match that **overlaps** a keep-guard
span is **skipped** (err toward keeping — accidentally keeping a trace is a cosmetic issue
caught by human review; accidentally stripping a disclosure or a statistic is not), and
every keep hit is written to the report as **judgment provenance**. Because keep-guard-wins,
**scope keep-guard patterns to the exact disclosure phrase**, not a broad substring — e.g.
`verified at SP7` (matches the reference-list fact) rather than `SP7` (which would also match
the top-note's `SP7 multi-source citation verification` process residue and wrongly protect
it). Strip patterns should likewise be keyed on the distinguishing form: the gate-code rules
key on the section sign `SP7 §<n>`, which never matches `verified at SP7` or `SP1–SP7`.

## 5. Report format (`STRIP_REPORT.md`)

The report is the **judgment provenance** and is always written (including on a safety
abort). Sections:

1. **Stripped** — per file, per edit: line · rule id · the exact removed text · the reason.
2. **Flagged but KEPT** — every keep-guard hit (and any strip skipped for overlapping one),
   with the guard's reason (e.g. "`SP1–SP7` kept — methodological disclosure").
3. **Judgment boundary** — the keep-vs-strip rationale, quoting the real-battle build note.
4. **Safety violations** (only if any) — the rule, the removed span, and the protected
   tokens it refused to delete, with "narrow the pattern" guidance.

## 6. Authoring guidance

- Prefer **narrow, distinctive** patterns (key gate codes on `§`, corpus IDs on their
  source prefix). Broad patterns risk over-matching and, if they reach a statistic, an
  exit-2 abort (safe, but it blocks the build until you narrow them).
- Provide a `keep:` entry for every disclosure that a pattern might brush against; the
  report will confirm it was preserved.
- Run the strip, then **read the report** — it is designed to be reviewed, not just to gate.
