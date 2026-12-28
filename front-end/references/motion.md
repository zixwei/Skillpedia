# Motion you can see and test

This is the visual review baseline for interactive work. The two silent recordings are real earlier Orbit interactions with synthetic profiles. They show how a surface moves. Prefer the latest stills for title size, content and density. Side-by-side recordings compare different configurations, so their inputs are not simultaneous.

## Inspect the matching sequence first

| Reference | Look here | Transfer this behaviour |
| --- | --- | --- |
| [Inspector in light and dark](motion/inspect.mp4) | 0.62–1.38 s | Identify the selected tile, the changing bounds, the persistent subject and when the other controls recede. The object makes the destination recognisable before its text can be read. |
| [Selecting a route](motion/inspect.mp4) | 2.56–2.98 s, then 3.57–4.02 s | Keep the labels and group stationary. One highlight travels between choices. Confirm the new value with a state cue independent of colour. |
| [Returning to the library](motion/inspect.mp4) | 4.62–5.30 s | The destination disappears back into the correct card. The rest of the collection stays put. |
| [Folder across two widths](motion/folder.mp4) | 1.22–1.82 s | The compact and wide layouts resolve to different bounds. In both, a grouped object expands and the original surface stays recognisable behind it. |
| [Nested detail and return](motion/folder.mp4) | 3.57–4.27 s, 6.28–6.82 s, 8.48–9.12 s | Present from the visible parent. Return to the same group before returning to the library. Preserve the active item, filter and scroll position. |

Play the local recordings at normal speed. For an agent that can inspect images but cannot play a movie, use [inspect_motion.py](../scripts/inspect_motion.py) with Python 3 and ffmpeg. The tool samples an existing local recording into a new contact sheet. It never records the user's screen.

```sh
python3 "$SKILL/scripts/inspect_motion.py" "$SKILL/references/motion/inspect.mp4" \
  "$OUT/open.png" --start 0.62 --end 1.38
python3 "$SKILL/scripts/inspect_motion.py" "$SKILL/references/motion/folder.mp4" \
  "$OUT/folder.png" --start 1.22 --end 1.82
```

Open the generated images. For a target recording, choose times that bracket the actual action. Use `--frames 9` for a short reversal. Extraction can reveal jumps and duplicate surfaces. It cannot certify frame pacing or interaction latency.

## Choose the owner of each movement

Ask which object a person is following. Write the answer as an observable transition, for example “The selected cover expands into its reader while neighbouring covers remain anchored, and closing returns to that same cover.” Choose a single spatial owner.

| Change | Mechanism | Avoid |
| --- | --- | --- |
| Press and release | Native button feedback. A custom object button can use `OrbitFeedback` for a short local compression. | Scaling an entire grid, stacking two press styles, or delaying the action until a timer fires. |
| Change a choice | Native picker or a single moving highlight behind stationary labels. Keep a stable selection ID and selected trait. | Replacing an entire panel for one local choice. |
| Reveal nearby actions | In an available native glass container, use stable glass IDs and a matched glass transition. Keep the trigger anchored and leave distinct targets separate at rest. | Independent blur overlays, changing the ID on every redraw or making unrelated controls merge while idle. |
| Open a detailed object | Match a visible source to one navigation or sheet zoom. Maintain the subject's crop and optical weight through the transition. | Combining native zoom with a second manual scale, replacing the source during loading or zooming from an offscreen tile. |
| Reflow, reorder or group | Stable model IDs and a scoped transaction around the actual layout change. Preserve the selected model and scroll anchor. | Index-based identity, an entrance cascade every time data refreshes or a separate spring on every descendant. |
| Show progress or live output | Keep bounds and baselines steady. Use a numeric transition only when a value is readable between updates. | Animating streams, terminal frames, plots, input or repeated network updates as screens. |

Orbit’s starting envelope is a small press around 0.25 s, an expanding control group around 0.31 s, a local choice around 0.39 s, and a smooth layout change around 0.36 s. Use the platform’s timing for native navigation. Preserve velocity on a reversal. Tune the cause of a hitch before adding duration.

## Native building blocks

[OrbitMotion.swift](../assets/OrbitMotion.swift) depends on [OrbitSurfaces.swift](../assets/OrbitSurfaces.swift). These are small iOS and iPadOS patterns to adapt. Existing app components take priority. Keep the scope of each namespace local to one screen or group.

```swift
@Namespace private var source
@State private var selected: Record?
@State private var filter = "All"
@State private var expanded = false

// Use within the same presenting hierarchy.
OrbitChoiceStrip(title: "Filter", values: ["All", "Saved"], selection: $filter, name: { $0 })
OrbitActionCluster(expanded: $expanded, actions: [
    OrbitToolAction(id: "add", name: "Add", symbol: "plus", run: add),
    OrbitToolAction(id: "sort", name: "Sort", symbol: "arrow.up.arrow.down", run: sort)
])
```

Supply the host's own data and actions. Place the expanding group at a stable trailing edge. It reserves the expanded width and becomes a menu when the actions cannot fit. In a morphing group, start with the glass container spacing equal to the layout gap, so adjacent effects can reach each other. Check the middle as well as the resting separation. A gap larger than the container spacing can turn the expected morph into a disconnected reveal. Use a native menu for long or infrequent lists. See [Apple’s glass transition guidance](https://developer.apple.com/documentation/swiftui/applying-liquid-glass-to-custom-views). The strip requires unique choices and a selected value present in the choices.

```swift
ScrollView {
    LazyVStack {
        ForEach(records) { record in
            Button { selected = record } label: { RecordCover(record: record) }
                .buttonStyle(OrbitFeedback())
                .matchedTransitionSource(id: record.id, in: source)
        }
    }
}
.sheet(item: $selected) { item in
    RecordDetail(record: item)
        .orbitDestination(from: visibleIDs.contains(item.id) ? item.id : nil, in: source)
}
```

The two snippets show integration points. The calling screen owns the record type, visible IDs and dismissal. For a deep link or filtered-away source, pass nil. In a scrolling collection, a record being saved does not imply it is currently visible.

## Shipping review

Inspect the initial state, first feedback, middle, settled destination and reverse. Then interrupt the action halfway, change the item order and dismiss. If the control moves away from the finger, a ghost duplicates, the sheet flashes black, the selected row jumps or the old screen leaks input, fix identity, presentation or layout ownership before retuning the spring.

For Reduce Motion keep the result, focus order and interaction intact, remove nonessential spatial travel, and use immediate feedback or a brief opacity change. For Reduce Transparency and Increase Contrast restore clear figure–ground separation with opaque system surfaces. Test these independently. A privacy cover takes effect immediately in every mode.

For a motion-sensitive deliverable, provide a short recording from a safe fixture if practical. Record which gesture was exercised, the device and any unmet checks. Recordings of Orbit calibrate the goal. Only the target's own behaviour demonstrates its result.
