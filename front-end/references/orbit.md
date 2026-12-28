# Applying this skill inside Orbit

Use this map only in the actual Orbit project. Paths are relative to its development root. Verify that the current checkout still has the named symbols. A staged release folder or an old ZIP may be a different revision from the running app.

## Locate the owner

| Work | Start here | Preserve |
| --- | --- | --- |
| Navigation, scroll and density | `Orbit/Views/Design.swift`, `LibraryGallery.swift`, `HomeGallery.swift`, `HomeNavigation.swift`, `HomePresentation.swift` | A stable title, one selection model, independent item/menu hits and bounded presentation roots. |
| Devices, folders and sheets | `Orbit/Views/ConnectionTile.swift`, `DeviceIcon.swift`, `FolderTile.swift`, `OpenFolder.swift`, `ConnectionSheet.swift`, `Orbit/Model/Library.swift` | Manual artwork overrides, optical padding, membership by UUID, non-destructive ungrouping and no opaque fill under hardware glass. |
| Input and screen | `Orbit/Views/DesktopScreen.swift`, `DesktopToolbar.swift`, `ObserveScreen.swift`, `SessionPanes.swift`, `SessionKeyboard.swift`, `Orbit/Model/ScreenOptions.swift` | Fit by default, optional crop, one viewport for rendering and events, observation without input, and user-selected or automatic shortcut profiles. |
| Transport and authentication | `Orbit/Connections/Session*.swift`, `SSH*.swift`, `Orbit/Model/Vault.swift`, `ConnectionReport.swift` | Host identity, per-route diagnostics, explicit security choices, success-only credential commits and teardown. |
| Terminal and files | `Orbit/Views/Terminal*.swift`, `Console.swift`, `FilesView.swift`, `Orbit/Model/RemoteBrowser.swift`, `Orbit/Connections/SFTP*.swift` | Real PTY resize, untrusted path labels, native input, explicit conflict resolution and private staging. |
| Durable projects | `Orbit/Model/ProjectDesk.swift`, `Workspaces.swift`, `SessionBookmark.swift`, `Orbit/Views/ProjectPanel.swift`, `Packages/HarborBridge` | Stencil Tern on the host, persistent tmux sessions and plain SSH are distinct. A child channel never owns the screen tunnel. |
| Agent requests and outcomes | `Orbit/Views/ScreenRequest.swift`, `Orbit/Model/AgentInput.swift`, `JobInbox.swift`, `PushRegistration.swift`, `Monitoring/` | Explicit review, user-approved test commands, status-only events, locally verifiable consent and optional background delivery. |
| iPad, WidgetKit and Watch | `Orbit/Views/ActivityBoard.swift`, `Orbit/Model/StatusCenter.swift`, `WatchBridge.swift`, `Shared/`, `OrbitWidget/`, `OrbitWatch/` | Freshness, independent family layouts, minimal paired snapshots, and stable device selection while streaming. |

## Build and verify selectively

Read the project's current README and `project.yml` first. Preserve local changes and generated-project conventions. When sources or target membership change, regenerate with the project's XcodeGen workflow and inspect the result. Keep the Watch companion and widget targets in sync with the app. The optional push configuration needs appropriate Apple provisioning.

In a fresh approved checkout, `python3 Tools/setup.py` restores the pinned VNC package and missing device art. It can fetch public dependencies. `python3 Tools/prepare-vnc.py --check` verifies an existing package offline. For an intentional VNC change, keep the checked-in patch, revision and content fingerprint reproducible from a clean copy. Changes only in ignored restored sources will disappear from another checkout.

Example invocations follow. Inspect the actual tools and available destinations before running them. Set `SIMULATOR_ID` to a designated test simulator. The loopback runner generates disposable credentials. Avoid concurrent tests that share the same ports or build directory.

```sh
SIMULATOR_ID="$SIM" Tools/test.sh -only-testing:OrbitTests
SIMULATOR_ID="$SIM" ORBIT_FIXTURE_WIDE=1 Tools/test.sh \
  -only-testing:OrbitUITests/OrbitUITests/testWholeDesktopAfterRotation \
  -only-testing:OrbitUITests/OrbitUITests/testSplitWorkspace
swift test --package-path Packages/HarborBridge
python3 -m unittest discover -s Monitoring
bun Monitoring/test_events.mjs
```

Use the supported `ORBIT_DUO_POSE` values `closed` or `open` only with a compatible runtime. Use the iPad activity and rotation tests on iPad. Use the Watch scheme and `WatchPagingTests` on small and large Watch simulators. An isolated notification presentation test is distinct from a provider delivery test. Never put real signing material, collector keys, hostnames, account names or device identifiers in reusable fixtures or skill files.

For a requested publication review, inspect `Tools/preflight.py` and run the appropriate working-copy and staged checks. Treat the project's 350-line and comment conventions as scoped guardrails. Verify that any local publication checkout, archive and exact staged tree correspond before making a claim about that candidate. Avoid changing a prior release snapshot as part of ordinary development.
