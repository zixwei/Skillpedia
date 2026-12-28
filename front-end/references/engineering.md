# Engineering decisions behind the finish

Apply the sections the product needs. The same mechanisms work for local document editors, instruments, creative tools and connected dashboards.

## Ownership before effects

| Concern | Owner | Invariant |
| --- | --- | --- |
| Durable entities and groups | Repository or observable library with stable IDs | Names can change. Store group membership as references to the original records. Removing a group preserves members and their data. |
| Route, authentication and recovery | Per-operation state machine | The most recent attempt owns the result. Late callbacks from abandoned attempts cannot overwrite it. |
| Screen, input and viewport | One session plus a measured transform | Swapping views preserves the running session. The same transform maps pixels and input. |
| Sheets, focus and search | Presenting scene or pane | Closing a child releases its own resources and restores the correct parent. |
| Durable job | Host process or persistent work record | Create once. Reconnect by identity and check existence before reattaching. |
| Shared readings | Timestamped snapshot service | Views, widgets and Watch read a single representation. Refreshing reachability does not refresh CPU. |

Keep view-facing mutations isolated to the UI actor. Move bounded file, decoding and IO work to the appropriate actor or event loop. Track tasks by owner and operation ID. Check cancellation after suspensions and before applying side effects. On teardown, sever callbacks, cancel timers, resolve outstanding operations once, clear transient state and release resources in reverse ownership order.

Make loading, unavailable, empty, invalid, stale, offline, partial, recovering and finished distinguishable where applicable. Map errors to the failed operation, a useful check and a reversible action. Separate visibility from ownership. Minimize, disconnect, detach and terminate have different user consequences.

## Profiles, trust and privacy

- For a saved computer, keep the machine identity separate from its routes. Record the selected route, ordered fallback policy and progress per attempt. Fall back only for an eligible transport failure. A user-pinned route stays pinned. Authentication refusal or a changed host identity stops automatic fallback.
- Use the platform Keychain and established libraries. Separate trust records, saved passwords and signing keys. Ask before saving a new login or changing trust. A successful credential replacement should be durable before removing the last good one. Never send credentials in Handoff, widget timelines, app links, diagnostics or logs.
- Design sign-in for first use, rejected login, denied device authentication, key enrollment and account edits. Verify a newly enrolled key with a distinct login before making it the default. Never show private key material.
- Conceal private content immediately on scene deactivation, including sheets, previews, accessibility and hit testing. Reauthenticate when the product requires it. Keep personal wallpaper out of locked surfaces. Prevent cached or out-of-order responses from restoring removed content.
- Treat profile exports as sensitive even when they omit secrets. Keep identity, login permissions and user consent local. Import into fresh identities after review. Bind external requests only to saved, eligible records.

## Shared workspaces and files

When the product supports multiplexing, reuse an already verified parent for explicitly selected child tools. A borrowed channel can close its own shell, browser or stream. It cannot close the parent transport. A parent failure, lock or disconnect propagates to children. Never silently downgrade a protected session to get split view working.

Persist a job identifier before creation. If the network fails mid-create, reconcile the ID with the host inventory. Treat “unknown outcome” as a separate state. Never replay a potentially mutating request as an automatic reconnect strategy. Do not mistake a plain shell for a persistent workspace. For cross-device continuation, transmit a short-lived, validated reference, match one locally trusted account, confirm the destination and open a fresh authenticated connection.

File operations need explicit ownership of local staging, conflict handling, progress, cancellation and cleanup. Preserve byte identity where names can normalise differently. Bound recursion and byte counts. Use exclusive creation, a private partial file, verification and a non-overwriting final rename. Surface incomplete results. Keep user-provided text out of command strings. Prefer structured arguments, supported APIs and fixed commands with typed validated inputs.

For agent-assisted work, pin the exact image and editable note to a review screen, show where they will go and what can persist, and require an explicit send. See [review before transfer](screens/review.png). Let cancellation discard the draft. Make state events carry only an ID, time and outcome. A completed agent turn is different from a passing test. A request for approval remains a decision for the user.

## Bounded live data

- Start with events the app already observes. For a small set of visible items, deduplicate and limit checks, space out starts and stop offscreen or on deactivation. Avoid one timer and connection per saved item in a large library.
- At scale, have consenting hosts report meaningful changes and periodic heartbeats to a user-controlled collector. Use one shared feed, cursor-based deltas, backoff with jitter, payload bounds and a full refresh after a generation change. Orbit spaces status probes by roughly 300 ms and caps concurrency at four. Treat these as measured starting points.
- Keep check time, measurement time and receipt time separate. Orbit expires readings after three minutes. A missing heartbeat confirmed by a fresh collector can indicate offline. An unreachable collector alone gives stale or unknown. Exclude expired values from aggregates. Show unavailable power when the device supplies no sensor.
- Project a minimal display model for system surfaces. Use a dedicated protected share group, isolate any explicitly configured read-only credential and preserve the original app's primary Keychain group. Use stable App Entity IDs for widget configuration. Provide expiration entries even if networking never returns. Respect system scheduling.
- A paired Watch should receive a bounded, ordered, versioned snapshot, request refresh through the phone and clear cached data on opt-out. Test malformed or older payloads, 32-bit watch architectures, large inventories and interrupted transfers. Reuse display types without linking the full app transport.
- Local notifications need permission and an opportunity for the app to observe the event. Background Apple delivery requires a push-enabled signed target, matching server configuration, a valid registration and a delivery test. Keep optional capabilities independently switchable. Rate-limit, deduplicate and expire events. A simulator banner proves presentation only.

## Keep release behavior predictable

Separate code by responsibilities and lifetime. Use small view components, focused models and pure layout calculations. Extract long compiler-heavy presentations at natural boundaries. In Orbit a release-only stack guard fault in Swift metadata resolution was traced to the dashboard’s deep generic view graph. Symbolicate before assuming the cause. Split view chains or add a narrow type-erased boundary when warranted, then recheck navigation identity, transitions, accessibility and optimized cold launch.

Orbit's own review convention flags sources longer than 350 lines and consecutive or block comments. Follow that convention in Orbit. In other projects respect local standards. Explain the non-obvious invariant next to the code and keep architecture or operations notes in an appropriate reference. A line count alone cannot establish good separation.
