# Worked Examples — Lost in Logic

## Example 1: EdgeSync Mobile API v1 Contradiction (`demo`)

**Input requirements (summary):**
- `REQ-01` (Hard): `encryption_enabled == true`
- `REQ-02` (Hard): `encryption_enabled implies encryption_overhead >= 35` `[ms]`
- `REQ-03` (Hard): `offline_first == true`
- `REQ-04` (Hard): `offline_first implies sync_queue_overhead >= 25` `[ms]`
- `REQ-05` (Negotiable, p=3): `cache_ttl >= 3600` `[s]`
- `REQ-06` (Hard): `cache_ttl >= 1800 implies cache_lookup_penalty >= 30` `[ms]`
- `REQ-07` (Hard): `base_network_p99 == 45` `[ms]`
- `REQ-08` (Hard): `p99_latency == base_network_p99 + encryption_overhead + sync_queue_overhead + cache_lookup_penalty` `[ms]`
- `REQ-09` (Hard): `p99_latency <= 120` `[ms]`
- `REQ-10` (Negotiable, p=5): `max_retries <= 3` (non-conflicting bystander)

**Expected `check` verdict:** `UNSAT` (`45 + 35 + 25 + 30 = 135 ms > 120 ms`).

**Expected `core` (MUS):** 9 requirements (`REQ-01` through `REQ-09`); `REQ-10` is cleared.

**Expected `repair` (MCS):** Relax `REQ-05` (`cache_ttl >= 3600` -> `cache_ttl < 1800`, e.g. `cache_ttl == 900`), restoring `SAT` with `p99_latency == 105.0 ms <= 120.0 ms`.

## Example 2: Difference-Logic Negative Cycle

```text
REQ-01: stage_a - stage_b <= -5
REQ-02: stage_b - stage_c <= -5
REQ-03: stage_c - stage_a <= -5
```

Sum of cycle weights is `-15 < 0`, so Bellman-Ford detects a negative cycle and returns `UNSAT` at root level.
