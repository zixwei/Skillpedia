# Check the saved design

Run from the isolated project root. Set `design` to the matching root file stem and `out` to a **new** directory outside the project for each pass. This Bash example uses KiCad 9 syntax. Check the installed help before substituting other versions. Use the project's approved job settings for production-specific outputs, not CLI defaults.

```bash
(
  set -eu
  : "${design:?set the project stem}" "${out:?set a fresh output path}"
  sch="$design.kicad_sch"
  pcb="$design.kicad_pcb"
  test -f "$sch" && test -f "$pcb" || exit 1
  mkdir "$out"
  kicad-cli sch erc --format json --severity-all -o "$out/erc.json" "$sch"
  kicad-cli pcb drc --format json --severity-all --schematic-parity -o "$out/drc.json" "$pcb"
  kicad-cli pcb render --side top -o "$out/top.png" "$pcb"
  kicad-cli pcb render --side bottom -o "$out/bottom.png" "$pcb"
)
```

Read diagnostics and JSON even on exit zero. Check ERC per sheet, DRC violations, unconnected items and schematic parity separately. Record severity and exclusions. Distinguish inherited findings from new ones. Missing parity data, a missing sheet or unresolved library is not a pass. If parity is unsupported, compare schematic and board connectivity with the matching editor or mark parity unverified.

Open the images. Check population, orientation and model loading against the variant. A valid PNG of bare copper can hide missing models. Inspect silkscreen, outline and connector clearances in the layout too; neither view proves fit on an assembled unit.

## Export inspection

For the requested deliverables only, after the checks above and in the same shell with `design` and `out` set:

```bash
(
  set -eu
  : "${design:?}" "${out:?}"
  mkdir "$out/fab"
  kicad-cli pcb export gerbers -o "$out/fab/" "$design.kicad_pcb"
  kicad-cli pcb export drill -o "$out/fab/" "$design.kicad_pcb"
  kicad-cli sch export bom -o "$out/bom.csv" "$design.kicad_sch"
)
```

Check for fresh, nonempty files. Load Gerbers and drills together in a viewer; verify outline, layer count/order against the stackup, units, origins, plated and non-plated holes and registration. Compare BOM references and quantities to fitted and do-not-populate parts. Report omitted or uninspected outputs explicitly. Keep failing artifacts separate from any release package.
