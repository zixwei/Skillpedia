# Boxless Overprint Dual-Bar HTML Pattern

Use this pattern when embedding a cliff-bar table inside a standalone Overprint HTML report (`vincentkoc/overprint`). Keep the view boxless (hairline dividers only, zero card borders) and default to dark `overprint-night` with light `overprint-pop` toggle support.

## CSS (built strictly on Overprint tokens)

```css
.gap-table-wrap { overflow-x: auto; }
.gap-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}
.gap-table th {
  text-align: left;
  font-family: var(--op-mono);
  font-size: 10.5px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--op-muted);
  padding: 6px 12px 8px 0;
  border-bottom: 1px solid var(--op-rule);
  white-space: nowrap;
}
.gap-table td {
  padding: 7px 12px 7px 0;
  border-bottom: 1px solid color-mix(in srgb, var(--op-rule) 38%, transparent);
  vertical-align: middle;
}
.gap-table tbody tr:hover {
  background: color-mix(in srgb, var(--op-ink) 3.5%, transparent);
}
.gap-stage { font-weight: 600; color: var(--op-ink); white-space: nowrap; }
.gap-num { font-family: var(--op-mono); font-size: 11px; color: var(--op-muted); margin-right: 7px; }
.bar-cell { white-space: nowrap; font-family: var(--op-mono); font-size: 12px; color: var(--op-ink); }
.mbar {
  display: inline-block;
  width: 84px;
  height: 7px;
  background: color-mix(in srgb, var(--op-ink) 12%, transparent);
  vertical-align: middle;
  margin-right: 7px;
  border-radius: 2px;
  overflow: hidden;
}
.mbar > i { display: block; height: 100%; border-radius: 2px; }
.mbar-a > i { background: var(--op-blue); }
.mbar-b > i { background: var(--op-action); }
.st-dot {
  display: inline-block;
  width: 7px;
  height: 7px;
  border-radius: 999px;
  margin-right: 6px;
  vertical-align: middle;
}
.st-green { background: var(--op-good); }
.st-yellow { background: var(--op-yellow); }
.st-orange { background: var(--op-orange); }
.st-red { background: var(--op-danger); }
.gap-divider td { padding-top: 11px; border-top: 1px solid var(--op-rule); }
```

## Minimal Row Markup

```html
<tr>
  <td class="gap-stage"><span class="gap-num">10</span>Detailed Routing</td>
  <td class="bar-cell"><span class="mbar mbar-a"><i style="width:50%"></i></span>50%</td>
  <td class="bar-cell"><span class="mbar mbar-b"><i style="width:15%"></i></span>15%</td>
  <td style="color:var(--op-muted)">Build-A-Chip (67 vs 11)</td>
  <td><span class="st-dot st-red" aria-hidden="true"></span>Biggest open/closed chasm; hardest solver to scale</td>
</tr>
```
