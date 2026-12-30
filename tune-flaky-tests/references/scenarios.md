# Design a fault the current check might accept

Start from a real failure. Name the action, what the user expects, what the
test actually observes and a way those could disagree. Keep the current
assertion true while making the outcome wrong. Then vary a harmless detail
while keeping the outcome right. These two probes test different weaknesses.

## Follow the failure beyond its message

| Symptom | Change one thing | Check independently |
|---|---|---|
| Retry missing after reconnect | Send both attempts to the same wrong conversation | Compare both destinations with the conversation selected before disconnect. Only the retry should carry the resume marker. |
| Picker opens after an error | Issue a second send that the Gateway rejects before provider dispatch | Count every outgoing send at the client boundary. Correlate the terminal error by run and session separately. |
| Backup reports success | Snapshot a different valid database | Reopen the artifact and read a distinguishing committed record. |
| UI appears stable | Shift one card inside a stationary container | Compare visible item identities and coordinates across the update. |
| Timeout during shutdown | Deliver a stale completion from a previous worker | Observe the active worker's identity and final state. Replay a valid late completion too. |

The [reconnect](https://github.com/openclaw/openclaw/pull/233614),
[duplicate send](https://github.com/openclaw/openclaw/pull/233664) and
[layout](https://github.com/openclaw/openclaw/pull/233673) changes illustrate
how a second plausible failure can hide behind a passing assertion.

## Challenge the measurement itself

In the [OpenClaw first-visit test](https://github.com/openclaw/openclaw/pull/233671),
startup traffic could exhaust the browser's timing buffer. A separate observer
counted completed requests. Under the same startup load the existing test
reported 54 requests whether the page loaded 56 or 57.

| Replay with a limit of 56 | Old check | Revised check |
|---|---|---|
| 56 requests | Passes with the wrong count | Passes at 56 |
| 57 requests | Passes with the wrong count | Fails at 57 and names the route and limit |

Forcing overflow after setup also had to produce an explicit incomplete
measurement. Preserve the original budget. This demonstrated a blind spot
without proving that overflow caused the scheduled failures.

## Distinguish a false failure

If a healthy flow fails under load, replay the same legal event order with
an explicit barrier at the existing boundary. Replace a guessed wait with
the completion signal. Hold completion back or complete the wrong operation
to prove the new wait cannot succeed early. Keep the original deadline.
For intermittent evidence, report all attempts, failures and conditions.
If the real product violates the contract, preserve the failing evidence
and separate the product fix from the test repair.
