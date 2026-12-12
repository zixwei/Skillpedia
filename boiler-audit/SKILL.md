---
name: boiler-audit
description: Audits a natural-gas-fired steam boiler from an exported historian dataset (CSV or Parquet), and reviews its P&IDs for missing energy-saving equipment. Calculates HHV steam-to-fuel efficiency, compares gas use against healthy operation at the same load, traces any excess to its likely cause (excess combustion air, economizer fouling or bypass, lost condensate return, excess blowdown, or gas meter error), and converts it to gas volume, energy, marginal cost and direct CO₂, with a labelled annual scenario. If P&IDs are provided, checks them for O₂ trim, economizer, condensate return, blowdown heat recovery and other upgrades, and lists the missing ones as capital improvements to consider. Output is a self-contained HTML report plus a findings CSV, interval data and a run record. Also runs a simulated 90-day boiler demo. Use when the user wants to find out why a boiler used more fuel than expected, estimate boiler efficiency or wasted gas, or run the boiler audit demo. Read-only analysis; never for live controls or combustion settings.
---

# Boiler energy efficiency audit

Work is split between deterministic scripts and you:

- **Scripts** import and align the historian data, calculate efficiency, fit the healthy-fuel model, test each loss signature, convert the gap to gas, energy, cost and CO₂, and write the report. Never estimate these numbers yourself.
- **You** understand the plant: map the site's tags to the audit's tags, confirm the boundaries and the basis of each measurement, choose the healthy period with the user, review the P&IDs for energy-saving equipment, then weigh the evidence and explain the result in plain terms.

All scripts are in `scripts/` next to this file. Call them by their full path (the commands below abbreviate it as `scripts/`), and keep outputs in the user's current folder, e.g. `output/<boiler>`.

**Setup.** Many users are engineers, not programmers, so handle setup yourself. The scripts need Python 3.11+. Before the first run, install the dependencies with `pip install -r <skill dir>/scripts/requirements.txt` (use a virtual environment if the user's Python is shared with other work). If Python is missing, tell the user to install it from python.org and stop there.

## Ground rules

- **Read-only.** Work from exported files. Do not send plant data to outside services. Never change, or tell the user to change, operating limits, burner or combustion settings, water chemistry or isolation arrangements. Every recommendation is a check for qualified site staff to confirm.
- **One boiler, one configuration, one report.** Never combine boilers in one run; the healthy-fuel model would mix unrelated equipment.
- **Map only what you can confirm.** Do not build a heat balance from tag names alone. If you are unsure what a tag measures or where it sits, ask.
- **Leave unknown inputs unset.** If the HHV, gas price, CO₂ factor or annual hours are unknown, leave them out. The scripts then withhold the claims that depend on them. Never fill in a typical value to make the report look complete.
- **Blind demo.** In the simulated demo, never open `truth/` until the audit is finished and its outputs are frozen.

## Workflow

Copy this checklist into your notes and tick it off:

```
- [ ] 1. Inspect:  read the export header, tag dictionary and PFD
- [ ] 2. Confirm:  boundaries, units and basis with the user (only what is missing)
- [ ] 3. P&IDs:    check the drawings against the capital checklist (references/pid_review.md)
- [ ] 4. Config:   write <out>/config.json (references/configuration.md)
- [ ] 5. Audit:    python scripts/run_audit.py <export> --config <out>/config.json --out <out>
- [ ] 6. Review:   read the report and findings; weigh each lead against its alternatives
- [ ] 7. Report:   summarize the result for the user
```

**Simulated demo.** If the user asks for the demo or has no data, skip steps 1–4. The demo configuration already holds a P&ID review of the simulated `PFD.svg`:

```bash
python scripts/simulate.py --out output/demo --seed 7
python scripts/run_audit.py output/demo/historian.csv --config <skill dir>/references/demo-config.json --out output/audit
```

Then go to step 6. The demo is described in [references/simulation.md](references/simulation.md).

### 1. Inspect
Look at the export's columns and a few rows, plus any tag dictionary or PFD the user has. Work out which column is gas flow, steam flow, pressure, feedwater, O₂, stack temperature and so on. The audit needs only gas flow, steam flow and timestamps; every extra tag adds evidence. The full list is in [references/configuration.md](references/configuration.md).

### 2. Confirm
Ask the user only for facts that change the result, such as:

- where the boiler/economizer boundary and the net steam (plant delivery) boundary are
- whether steam pressure is gauge or absolute, and whether steam is saturated or superheated
- that the gas meter reads standard volume, and the HHV on the same standard basis
- the timezone of offset-free timestamps
- where the O₂ analyzer samples, and whether it reads dry or wet
- a period when the boiler ran normally (the healthy baseline). This should be a documented period, not the best-looking days.
- the marginal gas price, the CO₂ factor, and the comparable operating hours per year, if they want cost, CO₂ and an annual figure

### 3. Review the P&IDs
Ask the user for the boiler's P&IDs if they haven't given them; PFDs help too. Check them against the checklist in [references/pid_review.md](references/pid_review.md): O₂ trim, combustion controls, economizer, condensing economizer, condensate return, blowdown heat recovery, automatic blowdown, deaerator vent condenser, and VFDs on the combustion air fan and feedwater pump. Record each as `present`, `not_shown` or `unclear`, with a short note of what you saw.

- Mark an item `not_shown` only when the drawing covers that area in enough detail to show it. If the drawing leaves out controls or motors, the item is `unclear`, not missing.
- If the user has no P&IDs, skip this step. The report then says no drawings were reviewed.

### 4. Write the configuration
Write a JSON file following [references/configuration.md](references/configuration.md); [references/site-tag-map.example.json](references/site-tag-map.example.json) is a starting point. Key points:

- Map every renamed or non-standard-unit column explicitly, with a `scale` (and `offset` if needed): `"steam_klb_h": {"source": "FT-101", "source_unit": "lb/h", "scale": 0.001}`.
- Set `input_timezone` for timestamps without an offset.
- Set the healthy period with `baseline_utc` (or `baseline_windows`), using the period the user confirmed.
- For compressed historian data, prefer a regular-grid export made by the historian. The long-format import uses the last value in each grid bucket and does not fill gaps; it needs `grid_minutes`, `tag_map`, and an explicit `good_quality` list if there is a quality column.

Add the P&ID review under `pid_review`. Show the user the mapping and the review before running.

### 5. Audit
`run_audit.py` writes four files to the output folder:

- `boiler_audit.html`, the report
- `findings.csv`, one row per finding
- `interval_results.parquet`, every interval with its calculations and why it was included or excluded
- `run_record.json`, the configuration, input file hash, assumptions and headline figures

It stops with a clear message if a required tag is missing, a unit conversion is incomplete, or timestamps are ambiguous. Fix the configuration and re-run. The headline figures are printed at the end.

### 6. Review
Each finding has a `status`:

- `quantified`: a corroborated loss with a fuel value
- `lead`: a pattern worth checking, but no defensible fuel value
- `normal`: a load change with fuel use still in the healthy band
- `excluded`: meter disagreement or conditions outside the healthy range; no value is claimed

Before you explain a finding, check it against the evidence in the report:

- **Excess air:** O₂ and stack temperature up at the same load. Rule out analyzer drift and air leaks downstream of the burner; look at CO and firing rate.
- **Economizer:** less heat picked up on the water side while the stack runs hotter. Rule out a bypass, low water flow and a biased temperature sensor.
- **Condensate:** less return or more makeup, with more deaerator steam. Rule out a deliberate diversion or a makeup meter error.
- **Blowdown:** blowdown fraction above normal for the load. Rule out a planned chemistry change or a faulty meter.
- **Combined:** more than one signature at once. Report the single combined figure; never add the parts.
- **Meter and unexplained gaps:** a fuel gap with no supporting evidence is a reason to check the meters and operating logs, not a saving.

A good finding is backed by several independent measurements and ends in a specific field check. A plausible cause is not a confirmed one.

**Ground every statement in the data.** Each finding in `findings.csv` has a `root_cause` and an `action` that quote the readings that define it, against their normal value at the same load, using the site's tag names (e.g. "O₂ averaged 5.2% against a normal 3.0% for this load. Check AT-211 against a portable analyzer."). `readings` holds the numbers. When you explain a finding or recommend anything, cite those readings. Quote only the one or two that matter, and never give generic advice the data doesn't support.

How each number is calculated is in [references/calculations.md](references/calculations.md).

### 7. Report
Tell the user, in this order:

- the excess fuel cost per year (the annual scenario, labelled as a scenario, with the hours it assumes), then the cost, gas, energy and CO₂ in the audit period, and measured efficiency
- the strongest finding: what happened, when, its annual cost, the readings behind it (actual against normal), and the next field check on the named instrument
- other findings and leads, and any meter or data problems
- the capital improvements to consider, in the report's priority order, leading with any backed by a loss the audit measured, and which items could not be determined from the drawings
- which figures were withheld, and what the user would need to supply to get them

Link `boiler_audit.html` and the other output files. Do not add overlapping findings together, and do not add the gross and net comparisons. Distinguish "not enough evidence" from "no loss". If the gap is within the uncertainty allowance, say it is not an established saving.

State plainly that the results are screening estimates and need review by qualified site staff before any change is made. Never present the simulated demo as proof of plant performance; its accuracy is in [references/validation.md](references/validation.md).

## Scoring the demo

After the demo audit is finished, its accuracy can be checked against the answer key:

```bash
python scripts/score_demo.py output/demo/truth/events.csv output/audit
```

For an honest test, generate a fresh seed in a separate folder, run the audit without the `truth/` folder, then score it. The steps are in [references/validation.md](references/validation.md).
