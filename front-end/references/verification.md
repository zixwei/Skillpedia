# Verification by observable result

Choose checks for the changed risk. Record the configuration, starting state, action, expected invariant and observed result. A passing command is one piece of evidence.

## Visual sign-off for glass and motion

Use evidence from the actual target. Keep one comparison at the same viewport and density across two contrasting backgrounds, one view of the primary object at its destination, and a short real interaction or frame sequence covering the return. For sensitive screens, use synthetic records. Never record private content to satisfy a visual check.

1. Specify what the user should see through the surface and what must stay optically fixed. Exercise the same control at two backdrop positions. Use the [material diagnosis table](design.md) if it stays uniformly tinted.
2. Check the normal gesture, early reversal and two quick repetitions. Inspect first response, middle, endpoint and return with the [motion guide](motion.md). Check final selection, focus, hit targets and absence of duplicate work. A still cannot show acceleration, interruption or return.
3. Inspect phone and wide layouts when supported, including the busiest area and the visually emptiest area. At large text sizes, verify the artwork remains bounded and controls are reachable.
4. Compare the resulting screen and gesture against the selected Orbit evidence. Fix the largest remaining discrepancy that hurts this product. Re-run the failing state. If the target cannot be rendered, identify the gap and report a source-only review.

## Prove the interaction

| Risk | Exercise | Pass condition |
| --- | --- | --- |
| Glass lost or muddied | Compare the same grid over pale and warm dark artwork. Inspect while resting and midway through a scroll, then with Increase Contrast or Reduce Transparency. | The regular glass samples different parts of the backdrop. In opaque mode content remains legible. Text and artwork retain their own opacity. |
| Title jumps or gains a box | Measure a stable accessibility header frame before and after a short drag, long fling, overscroll and filter change. Compare screenshots. | Origin remains within one point when the mode has not changed. No extra title, seam, header plate or clipped first row. |
| Tile menu, sheet or group steals input | Tap the tile and ellipsis separately, enter via a folder, choose a secondary action, dismiss interactively and repeat with VoiceOver escape. | Exactly one destination per gesture. Selection and scroll location survive. No tap leaks through the presented surface. |
| Input breaks on transition | Type, move the caret, use a modifier once, rotate or fold, switch panes, return, dismiss and type again. Include a hardware keyboard where supported. | Only the focused destination receives input. Verify the resulting text or event at its destination. No stray keys, stuck modifiers or dead strips. |
| Fit and gestures disagree | Give each corner a distinct test colour. Test 16:9, 16:10, ultrawide and portrait content. Exercise pan, pinch, reset, rotation, a new session and a divider. | All four corners are visible at fit. The transform round trips known points. Fill crops deliberately. Keep the corner assertion and move the colour sample beside the cursor. |
| False success or wrong recovery | Interrupt before verification, during authentication, after submission and while a panel is hidden. Test delayed responses. | Diagnostics name the actual failed step. No duplicated mutation, unapproved trust change, disconnected sibling pane or false success. |
| Stale or misdirected status | Use a clock-controlled feed, missed heartbeat, partial snapshot, server restart, two account IDs and large folder. | Age and unknown states remain correct. No old percentage reappears after a simple reachability check. Removed entities stay gone. |
| Secondary targets drift | Render a real timeline entry at each supported size, open from a widget, page the watch in both directions and disable sync. | Correct target opens after unlock. Controls fit on small displays. Disabling sync clears the watch on the next successful exchange. |
| Privacy during transitions | Switch apps while a sheet, keyboard, capture or file preview is open. Refuse authentication, then retry. | No private frame in the switcher. Hidden controls cannot be hit or announced. The rejected operation remains uncommitted. |

Use an actual stateful, disposable service when realistic protocol behavior matters. Assert what arrived at the server or what was saved. Do not substitute a screenshot of a success message. Synthetic monitors and dummy agents are useful for deterministic tests. Label them. Make a missing optional service a reported skip.

## Run the isolated layout fixture

Resolve `SKILL` to this skill's installed folder. These commands require Python 3.9+, macOS, Xcode with Swift 6 and an iOS 18 or newer simulator SDK. Use an SDK with native glass support to check the native branch.

```sh
python3 "$SKILL/scripts/preview.py"
xcrun simctl list devicetypes
xcrun simctl list runtimes
```

The first command type-checks all three Swift files with no simulator actions. To render, set `TYPE` to an installed single-display iPhone or iPad device type identifier and `RUNTIME` to a compatible installed iOS runtime identifier. Pick an empty output folder.

```sh
python3 "$SKILL/scripts/preview.py" --render "$OUT" --device-type "$TYPE" --runtime "$RUNTIME"
```

This opts into creating, booting, changing settings on and deleting one newly created simulator. It builds an isolated sample with a unique temporary app identifier. It never selects a user's existing simulator. Inspect all four captures for light, dark, increased contrast and large text. If a first-boot system banner obscures the controls, use a fresh output directory and increase the settling time with `--settle 25`. These four frames check layout and appearance on a deliberately simple journal fixture. They cannot qualify glass, motion or the production design. The target app, VoiceOver, real interaction and Reduce Transparency need independent checks.

## Validate an actual product

Choose the project's real build scripts, SDK, schemes and destination IDs. Verify both debug interaction and the optimized configuration. On a Mac with the relevant project, inspect the available destinations and settings before choosing them. Keep test recordings and logs outside public source. Inspect named attachments from the actual result bundle.

```sh
xcrun xcresulttool get test-results summary --path "$RESULT"
xcrun xcresulttool export attachments --path "$RESULT" --output-path "$CAPTURES"
python3 "$SKILL/scripts/check_product.py" "$APP"
```

The last command reads a built iOS `.app` and its embedded products. Add only expected flags. For example, a signed universal app with a widget and companion can use the following.

```sh
python3 "$SKILL/scripts/check_product.py" "$APP" --build "$BUILD" --platform iPhoneOS \
  --universal --widget --watch --signed --forbid-marker=-example-test-launch
```

Use the real fixture marker. Add `--shared-keychain` only for an architecture with separate private primary groups and a distinct shared group across the app and all iOS widgets. Use `--push development` or `--push production` only if that entitlement is expected. This read-only tool verifies the requested properties. It cannot validate service credentials, replace functional tests, establish distribution rights or prove a successful launch.

## Close the release gap

1. Check the final product's version, target families, companion identity, entitlements and signing. Confirm it was built from the intended source. If packaging, compare the executable and resource bytes in the archive against that product.
2. When authorized to install, select the exact paired device, then inspect the installed app record. A transport error can occur after the installation commits. Check the installed version before deciding whether to retry.
3. Verify cold launch and a relevant action. A launch acknowledgement alone can precede a crash. Check that the process survives, that the expected UI appears and that there is no new app-specific crash report. If locked, report the installation and the pending physical check separately.
4. If a release build fails, preserve its matching symbols and inspect only relevant redacted diagnostics. For a stack-guard fault with type resolution high in the stack, symbolicate app frames first. Inspect long modifier chains, opaque returns and nested presentation types. Bound the responsible subtree, then test the same release scenario again.
5. Before a public transfer, follow the current publication instructions and inspect the actual outgoing files, history and identity. Include image contents, metadata and archives. Use fictional fixtures and reviewed simulator media. Keep diagnostic captures, private keys, profile exports, developer identifiers and device logs private. Respect the user's publication scope and distinguish local preparation from publishing.
