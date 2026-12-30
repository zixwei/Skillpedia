# Toolkit

Contents: commands, modeling helpers, checks, turning parts, drawings, kernel faults, limits.

## Commands (from the project folder, `py` = the project's own Python)

| Command | What it does |
|---|---|
| `py live/server.py` | live 3D screen; keep it running in the background, pictures need it |
| `py -m design.project` | publish title, section names and headline numbers to the live screen |
| `py -m design.parts.<name>` | build one section; `py -m design.tools.build_all` builds all, side by side |
| `py -m design.calc.selfcheck` | the bundled solvers against known answers |
| `py -m design.tools.zones <name>` | parts outside their zone, triangle counts |
| `py -m design.tools.clash <names>` | overlaps inside and between sections; `--against A B C` tests A with each neighbour; `--per-pair 0` tests every placement, `--workers 3` |
| `py -m design.tools.region x0 x1 y0 y1 z0 z1` | what is inside a box: use it before routing or adding anything |
| `py -m design.tools.extent` | size of each section, strays outside `SITE` |
| `py -m design.tools.steps <name> <PN>` | measure a turned part: diameters, lengths, hole patterns |
| `py -m design.tools.inertia` | weight and polar inertia of everything that turns, weighed from the mesh |
| `py -m design.tools.shot out.png` | picture through the live screen: `--only a,b --part PN --view iso --az --el --cut y@0 --nocovers --explode 0.5 --box ...` |
| `py -m design.tools.render out.png` | photo-like picture with Blender, if installed; same options, `--light studio` |
| `py -m design.tools.flicker <name>` | finds faces that lie in the same plane and shimmer |
| `py -m design.drawings.build_all` | all drawing sheets as PDF and PNG |
| `py -m design.tools.step --all` | STEP per section and for the whole; `py -m design.tools.bom` writes the parts list |
| `py -m design.tools.bundle` | pack the model for the report page; `tools.sheets` and `tools.pictures` make its images |

Cut syntax: `y@0` hides everything above Y = 0, `y@0-` hides everything below. The default camera stands on the -Y side, so `y@0-` opens the model toward it.

## Modeling helpers (`from ..kit import *`)

- **Section:** `s = Sub("frame", "FR")`, `s.say(text)`, `s.add(name, solid, placement or list, mat=, note=, cover=, explode=, pn=, kind=, mass=)`, `s.std(...)` for standard
  hardware, `s.close()`. `MAT` holds materials with density and yield; pass a `spec=` for anything unusual.
- **Placement:** `frame(origin, z, x)` points local Z somewhere. `circle(n, r, origin, axis, ref, facing="axis" or "radial")`, `grid(nx, ny, dx, dy, origin)`, `flip(loc, thickness)` for the
  far side of a joint, `along(p0, p1)` for a member between two points.
- **Turned parts go about X:** make shafts, pins and rollers with `rev` about X and place them with a `Location` or `frame`. The measuring helpers for drawings and `tools.steps` look along X.
- **Solids:** `box(x0, x1, y0, y1, z0, z1)`, `rod`, `tube` (along +Z), `rev(points, radii={corner: r})` turned parts from an (axial, radius) outline about X, or Z with `axis="z"`,
  `extrude_poly`, `sweep_tube`, `fuse`, `cut`, `holes(solid, placements, d, cbore=, csk=)`.
- **Hardware:** `bolts(s, d, placements, grip=)` adds head, washers and nut and picks the length. The placement is the head seat with +Z out of the joint. `nut=False, L=` for tapped
  holes, `cap=True` for socket heads. `studs(...)`. Call each once per size with all placements.
- **Pipe:** `pipe(points, nps)`, `flange`, `flanged_joint`, `flanged_joint_onto`, `add_valve`, `add_transmitter`, `thermowell`. ASME sizes, millimetres.
- **Steel and drives:** `ibeam("W8x31", L)`, `hss`, `angle`, `channel`, `add_motor(s, frame, placements)`.
- **Blades:** `design/airfoil.py` for fans, pumps, compressors, propellers.
- **Solvers:** `calc/rotor.py` bending and twisting vibration, `calc/bearings.py` oil film bearings, `calc/gears.py` ISO 6336 rating for double helical gears, `calc/gas.py` air and combustion gas.
  Use them only within what they were written for, and add your own next to them with a line in `selfcheck.py`.

`@memo` caches a slow builder by its source and arguments. A value read from outside the function does not trigger a rebuild, so pass everything in.

## Checks

`c = Checks("frame")`, `c.add(title, value, limit, unit, "max" or "min", basis, source)`, `c.note(text)`, `c.save()`. Write the title so a stranger understands it. The basis names the
method, the load and the allowable. Every check appears in the report with its limit.

## Turning parts

Put the axis and relative speed of each group in `project.SPIN` (shafts must be parallel to X), and write `build/<name>/spin.json` as `{"shaft": {"PN-101": "all", "PN-102": [0, 3]}}`, where a
list picks placements when the same screw is used on moving and fixed parts. The live screen and the page then get a Run button.

## Drawings

One module per sheet in `design/drawings/` with `draw()` returning a `Sheet`; list them in `project.SHEETS`. `drawings/example.py` is the pattern. Read every dimension from the solid
(`turned`, `dia_at`, `planes`, `pattern`, `bounding_box`) so a changed part cannot leave a wrong number behind.

- Views: `View` for one part, `Proj` for a few parts that hide each other, `MeshView` for whole assemblies. Directions `side far top bottom aft front iso`; `cut=0.0` makes a hatched section.
- On the sheet: `S.view`, `S.heading`, `S.dim(view, a, b, offset)`, `S.ordinate`, `S.dia`, `S.leader`, `S.balloon`, `S.fcf` (geometric tolerances), `S.datum`, `S.rough`, `S.table`, `S.notes`.
- `lim(80, "h6")` gives ISO fits with limits. `S.lint()` runs by itself and lists lettering that collides or leaves the frame. Then look at the picture: a clean lint is not a readable sheet.

## Kernel faults that look like your own mistakes

- **Placements must be exact.** A rotation rounded to a few digits makes the overlap test answer zero. The toolkit straightens them; do the same in any code of your own.
- **One big cut can silently skip a hole.** After a pattern of cuts, count the holes or test the plug against the case. If one is missing, cut them one at a time.
- **A true torus fused to a cylinder can come back broken.** Use a ring with a many-sided section.
- **Avoid seams and exact tangency.** A hole on the split line, or an arm landing on the seam of a ring, breaks easily. Turn the pattern a few degrees.
- **`shape.volume` can read thin airfoils and lofted shells well low.** Check with `tools.inertia`, which weighs the mesh.
- **Faces in the same plane flicker.** Leave a small real gap or let one part own the face.
- Overlaps under 20 mm3 are not reported. Nuts sitting on fillets hide there.

## Limits to respect

About two minutes per section build, 300,000 unique triangles per section, two or three workers per test. The report page loads the whole model, so 20 to 25 MB is a sensible ceiling.
