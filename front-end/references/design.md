# Visual system

Start by comparing the [light library](screens/library-light.png) and [dark library](screens/library-dark.png). Look at the patch of wallpaper behind each object, the line where every name starts, the corners of the glass and the visual weight of the artwork. A strong result reads at thumbnail size and still looks considered when enlarged.

## Match the finish in a different product

Before choosing a layout, identify a real object that does the work of Orbit's hardware image. Compare actual silhouettes with labels hidden, then reveal the labels and check the next action. If everything differs only by hue and title, fix the artwork or choose a better organising unit. Prefer a simple, carefully spaced list when the product has no meaningful visual objects. A grid is a choice, never a requirement of the style.

| Destination | What to recognise | What moves | What remains calm |
| --- | --- | --- | --- |
| Journal or collection | Different bindings, paper edges, bookmarks, personally chosen covers or a real page preview. Let the latest entry help distinguish similar covers. | The selected cover opens into the matching reading position and returns to its shelf. | The text surface and caret stay clear of wallpaper and controls. |
| Media or creative work | The actual edit, its crop and its progress. Preserve accurate colours and the composition's aspect ratio. | The selected frame expands into the viewer. The inspection controls can gather at an edge. | The image remains undistorted. Zoom and pan belong to the canvas. |
| Utility or instrument | Identifiable equipment or the most important measurement with a meaningful unit and timestamp. | An active selector can move between stable choices. A related action can unfold in place. | Numerical baselines and status labels remain steady as the data changes. |
| Productivity or text | A document excerpt, recognisable file type or a task with a clear owner and state. | The selection becomes the inspector or a separate detail pane, depending on space. | Search, list position, keyboard focus and edits survive presentation changes. |

Decide the *one* transition that should feel especially good. Choose a second only when it explains a different state change. On the widest screen ask what the user can now compare, inspect or do concurrently. Four phone-sized tiles stranded across the top of a tablet may indicate a missing decision about that space. Do not manufacture filler panels to occupy it.

## Give each surface a job

| Role | Treatment | What to inspect |
| --- | --- | --- |
| Backdrop | Static, full bleed, with a quiet upper region and a single broad sweep of light. Keep personal imagery behind the unlock boundary. | An alternate warm or high-frequency wallpaper exposes muddy tints and poor contrast quickly. |
| Object tile | Clear, continuous corners, a delicate directional edge, an optically centred object and a compact caption. | The wallpaper should visibly influence neighbouring cards differently. White hardware stays neutral. |
| Floating controls | Native glass on the interactive shape. Group related controls and separate unrelated actions. | A single press should move one target. A hit on the ellipsis must never open the tile underneath. |
| Sheet or work panel | Quiet, diffuse surface over a restrained backdrop. Align row dividers after the icon column. | A selected row needs a checkmark and a readable label, even with colour removed. |
| Work canvas | Stable pixels behind source, artwork, charts or terminal text. Float or dock controls only where the task needs them. | Does the image fit? Does a cursor remain visible? Can text be selected and the keyboard dismissed? |

Use the host platform's toolbar, sheets, pickers and tab placement where they fit. On an SDK that supports native glass, apply it after the label has its final frame and padding. Enable interactivity only on actionable surfaces. Use a shared glass container for a cluster when the group benefits from native merging. Applying a second blur or a permanent navy fill under each tile can erase the backdrop and flatten the entire collection.

For an image-backed dashboard, use `OrbitArtworkBackdrop { Image(assetName).resizable() }` once behind the host. The included modifier uses Orbit’s 60% upper wash fading to clear by mid-height, with artwork at 88% strength in a library and 23% in a quiet inspector. Check the result against the asset. Already-balanced artwork may need less wash. In a custom tile use `.orbitSurface(.object, in: shape, interactive: true)` on the final label. A static surface should leave interactivity off. When regular weight loses too much detail over controlled art, test `weight: .clear` on an object tile. The sample puts a light or dark gradient beneath the native clear effect, strongest at the caption. Inspect both appearances and revert to regular weight if contrast fails. A high-transmission surface works only where the subject stays legible.

For an older deployment target, gate both SDK symbols and runtime availability. A thin system material with a restrained stroke is a useful fallback. When Increase Contrast or Reduce Transparency is on, use opaque adaptive fills, high-contrast labels and borders, and quiet or remove the wallpaper. Test this intentionally opaque mode separately from an accidental tint regression.

## Make Liquid Glass visible

1. **Compose the substrate at final size.** Temporarily hide the foreground. Where do light, colour and shadow cross the *populated* area? A uniform navy field underneath the entire first row gives native glass very little to transmit. A detailed ridge, reflected daylight or broad tonal change can cross behind the objects while the typography sits over a quiet region. Avoid putting every highlight below the fold.
2. **Separate the material planes.** Keep the shared background continuous. Put unmuted, correctly scaled art and crisp type on the object surface. Place a small group of navigation or editing controls on a higher interactive plane. Use a steadier panel for reading. When native toolbars already supply glass, use their built-in grouping and placement.
3. **Choose the optical weight.** Begin with untinted native regular glass, as Orbit does on its hardware tiles. Reserve clear glass for imagery with controlled contrast and a real need for maximum transmission. Check both extremes of that imagery. Use tint for a meaningful selection or primary action. Keep opaque fallback modes intentional.
4. **Apply the effect at the final bounds.** Establish padding, frame, shape and interaction. Apply the native effect to that final shape. Use one restrained directional rim only if it clarifies the silhouette. Give the object a small contact shadow so it appears to sit above the material. Keep large diffuse shadows for genuine elevation changes. Keep the subject out of any blur, opacity or flattening applied to the backdrop.
5. **Test the same component twice.** Hold data, scale and layout fixed. Move the object over different colours or scroll it relative to a stationary background. Then switch from a quiet cool image to a warm, banded one. Expect the interior to follow local colour, fine detail to soften, lettering to stay sharp, and no rectangle beyond the continuous edge. Compare against the [dark library](screens/library-dark.png).

### Diagnose a flat result

| Symptom | Inspect first | Corrective experiment |
| --- | --- | --- |
| Every tile is the same grey-blue | A hidden opaque background, list row fill, stacked materials, offscreen rendering, accessibility mode or a uniform part of the wallpaper. | Leave a single material above a clearly varied surface and restore layers one at a time. Keep accessibility overrides in place. |
| The tile looks like a transparent sticker | An alpha fill alone, fixed highlights painted over everything or no visible local contrast. | Restore the native material and test with moving content behind it. Drop decorative rims first if edges look doubled. |
| Readable controls vanish over a bright area | Clear glass used indiscriminately or fixed foreground colours. | Switch the affected group to regular weight, adjust local contrast or place the text on a quiet plane. |
| The scene feels like a demo | Repeated silhouettes, duplicate gradients, generic symbols standing in for the subject, decorative numbers or identical card treatments at every depth. | Spend effort on one real object and its destination. Pull repeated secondary actions into native menus. |
| The screen moves but still feels static | Only the pressed control animates. The destination, selection or dismissal loses its connection to that control. | Trace the middle of the transition with the [motion guide](motion.md). Repair identity and interruption behaviour. |
| The glass flashes or content shifts during scrolling | Competing scroll backgrounds, changing view IDs, nested glass or a changing navigation bar. | Hold the title and backdrop stationary. Scroll only the collection. Test a short drag and a fast fling. |

The native examples follow [Apple's guide to Liquid Glass in custom views](https://developer.apple.com/documentation/swiftui/applying-liquid-glass-to-custom-views). Use SDK and deployment gates. A native control can already provide the appropriate effect. Use the custom code only where the actual control or composition calls for it.

## Calibrate with real measurements

Treat these measurements from Orbit as starting values in points. Use semantic text styles and local platform defaults. Adjust to the real space, font metrics and artwork.

| Element | Orbit baseline |
| --- | --- |
| Heading | Bold title 2, 18 horizontal inset, about 6 above and 5 below. Compact title outside the scroll view. Regular title in the navigation bar. |
| Grid | 18 horizontal inset, 12 top, 10–16 gap, 36 bottom. Normal minimum around 156. User density range 96–246. Two columns are useful on a standard phone. |
| Tile | Continuous radius 19 compact, 23 regular, 30 large. Art box width divided by height is 1.62 or 2.08 in the wide style. List rows use a radius around 20. |
| Object art | Approximately 12 horizontal inset on a normal tile. Shadow black at 12% light or 24% dark, blur 4 and vertical offset 4. Include an asset's existing baked shadow in the judgement. |
| Caption | Callout semibold, subheadline semibold when compact, title 3 in the wide style. Caption-sized secondary row 3 points below. Reserve up to 39 trailing points for the separate menu or move it above the art. |
| Status | 10-point dot, 1.4-point pale edge and 10–13 points of inset. Pair status with a spoken value and text in details. |
| Touch | Aim for 44-point targets on iPhone and iPad. Primary capsule 52 tall, compact 46. Keep a small glyph inside a generous hit region. |
| Colour | Semantic primary and secondary text, grouped system backgrounds. Orbit's action blue is near `#0059D6` in light and `#5CC2FF` in dark. Keep white-on-blue primary actions on a deeper base near `#0359E0`. |
| Quiet panel | Secondary grouped fill around 74% in light or 84% in dark, with a 0.8-point edge at 46% or 8% white respectively. Use this for dense content. Leave interactive hardware glass clear. |

At accessibility sizes, switch to full-width rows with a bounded thumbnail and multiline text. Do not let a tile’s image ratio enlarge art to fill a tablet-wide row. Give the art a stable visual box. Position different silhouettes by their visible bounds and optical centre. A short, wide desktop and a tall notebook need different scale factors even if both files are square. Keep the user's manual model choice above inference. Provide a generic, accessible fallback. Treat authentic product images and OS-derived icons as separate redistribution decisions. Use original or appropriately licensed art for distribution.

## Compose the workflow

- **Library.** Lead with the user's real objects. Keep a name, one secondary fact and a status cue. Place secondary operations in a separate menu. Use identical outer metrics for folders and individual cards. Make placeholders reserve exactly the final artwork space.
- **Folder.** Use a small mosaic that changes with membership and show overflow as a count. Start from the selected tile and keep the same backdrop visible. Fit short folders to content, then scroll long ones within the safe pane. Provide close, interactive dismissal and VoiceOver escape. See the [folder reference](screens/folder.png).
- **Inspector.** A centred object and name anchor the sheet. The [device inspector](screens/inspector.png) groups live facts and then actions. Orbit uses roughly 165 × 110 for the featured object, 38 for action icons, 58 minimum row height and 20 side margins. Keep the primary action reachable with long names and large text. Move explanation into the disclosure it explains.
- **Files.** Use the actual directory title, item count, local search, selectable list or grid and stable back/path/add actions. See [Files](screens/files.png). Use shape and differentiation to identify folders, documents and links. Let long filenames retain the extension.
- **Tools.** In the [terminal](screens/terminal.png) the work is almost all of the surface. Graphite uses `#14171E` under `#DCE1E9` text with `#67BBFC` focus. A small context line, restrained accent and fine outline give structure. Reserve monospaced text for code, paths and values where alignment helps.
- **App identity.** Aim for one readable silhouette with a small number of overlapping forms. Inspect at Home Screen, Settings and notification sizes, in bright, dark and tinted appearances. Keep optical padding consistent across variants and let the system mask the final icon.

## Give motion a spatial purpose

Use the [recorded examples and interaction review](motion.md) whenever motion contributes to the design.

Orbit's custom card press reaches about 0.966 scale with a 0.27-second spring and 0.22 bounce. Primary actions compress less. Prefer a small immediate local response, with a different transition owned by the resulting navigation or selection. Disable nonessential travel under Reduce Motion.

## Apply the starter selectively

[OrbitSurfaces.swift](../assets/OrbitSurfaces.swift) is a small iOS/iPadOS sample of surface roles, press feedback and adaptive layout. [OrbitMotion.swift](../assets/OrbitMotion.swift) provides a native glass action cluster, selection strip and guarded zoom destination. [CollectionExample.swift](../assets/CollectionExample.swift) uses synthetic data for a layout check only. Its repeated cover treatment and simple background are deliberately excluded from visual sign-off. Type-check together and try a preview before extracting the smallest useful piece. Rename components to fit the destination. Preserve the destination's visual identity and avoid a second competing design system.

Before accepting the change, compare identical content on light and dark backdrops and at the top and middle of a scroll. Check the silhouette, the caption baseline, the hit region and how the surface ends. A frosted box appearing behind the title, nested grey cards, a permanently blurred terminal or a decorative status dot implying an unconfirmed result each call for a different fix.
