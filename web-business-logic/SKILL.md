---
name: web-business-logic
description: >-
  Hunt business-logic and race-condition flaws: price and quantity abuse,
  workflow/state skipping, coupon, credit and referral abuse, and race conditions
  (TOCTOU, HTTP/2 single-packet) such as double-spend and OTP races, with safe ways
  to prove impact. Use when a target handles money, credits, carts, quotas, multi-
  step workflows or any single-use or limited operation. Access-control and auth
  bugs are in `web-auth-access-control`.
---

# Web Business Logic & Race Conditions

No payload finds these — you find them by understanding the *intended* flow and
asking "what if I do the unexpected?" Every finding needs an **observable state
change** (money moved, a limit exceeded, a single-use op repeated). Run
`methodology` first, and respect the data-minimization / no-destructive-ops rule:
demonstrate the flaw on your own test objects, not by draining real value.

---

## 1. Model the flow first

Walk the feature end-to-end in Burp and write down: the steps, which are
enforced server-side vs client-side, which values are captured when (price at
add-to-cart vs at charge), what's meant to be single-use, and what's immutable.
The bugs live in the gaps between intended and enforced.

## 2. Numeric & price abuse

```
Boundaries on amount/price/quantity/credits/days/size:
  {"amount":-1}  {"amount":0}  {"quantity":-5}  {"quantity":999999999}
  {"amount":1.7976931348623157e308}   decimal/fraction overflow  {"price":0.001}
Currency / unit confusion: pay in a weaker currency, swap unit (cents vs dollars)
Client-side amount trust: intercept the PayPal/Stripe redirect and change the
  amount the merchant confirms (server trusts the client-reported total)
Price captured at checkout vs charged later (archived-price swap / cart TOCTOU)
Per-unit price via mass assignment (→ web-auth-access-control / api-auth for the
  mass-assignment mechanism; the *impact* — buying at attacker-set price — is here)
```
Real paid patterns: negative-quantity price tampering, decimal overflow, coupon
stacking, archived-price swap.

## 3. Workflow & state confusion

- **Skip a required step:** go straight to "activate"/"confirm" without paying;
  jump to a post-checkout URL.
- **Replay a completed transition:** terminate then reuse; delete + recreate the
  same id; re-submit a finalized order.
- **Immutable-field tampering mid-flow:** change a field (price, recipient, tier)
  after it should have been locked.
- **Idempotency-key abuse:** same key + different amount; reuse a key across users.

## 4. Coupon / credit / referral / quota abuse

Single-use coupon applied multiple times (sequentially or via race §5);
self-referral loops; loyalty/points accrual without the paired debit; free-trial
re-roll; quota/limit reset abuse. Tie to a financial or fairness impact.

## 5. Race conditions (TOCTOU)

The classic: a check (balance ≥ price) and the action (debit) aren't atomic, so N
concurrent requests all pass the check before any debits land.

**Fire truly concurrently** — the modern technique is the **HTTP/2 single-packet
attack** (Kettle, DEF CON 2023): send 20–30 requests in one TCP packet to remove
network-jitter, or Turbo Intruder's `gate`/`race-single-packet`:
```python
# Turbo Intruder (race-single-packet engine)
engine = RequestEngine(endpoint=target, engine=Engine.BURP2)
for i in range(30):
    engine.queue(request, gate='race1')
engine.openGate('race1')   # releases all at once
```
```python
# quick-and-dirty (HTTP/1.1, test accounts only)
import threading
for _ in range(50): threading.Thread(target=redeem, args=(TOKEN,)).start()
```
**Targets:** coupon/gift-card double-spend, balance/withdraw/transfer double-spend,
faucet/credit double-mint, OTP/2FA-validate race (→ MFA bypass), signup/username
race, email-activation race, vote/upvote inflation, password-reset-token race,
rate-limit bypass via concurrency.

**Signal:** >1 success for a logically single-use operation (two redemptions, a
balance that went negative, two accounts with one id). **Never race real production
money ops without explicit go-ahead** — use test accounts and your own balance;
the proof is "it processed twice," not "I drained an account."

## Validation gates (what counts as proof)

| Class | Proof |
|---|---|
| price/amount | an order/charge completes at the manipulated value (show both) |
| workflow skip | a gated state reached without its prerequisite (show the two requests) |
| race | >1 success for a single-use op (show request count + the duplicated result) |
| coupon/credit | the balance/credit changed more than the rules allow |

FP discipline: a 200 on a second redeem isn't proof unless the *state* also doubled
(body-diff the balance/order). One success is the intended path.

## Severity

Business-logic bugs are scored by the impact, not the class: direct financial loss
with no cap = High/Critical; bounded or per-account abuse = Medium; fairness-only
with no money = Low/Medium. Quantify it ("attacker buys at $0", "redeems a $50
card N times") in the report.

## Remediation (concise)

Enforce every rule server-side; validate numeric ranges and reject negatives/
overflow; recompute price/total from server state at charge time, never trust the
client amount; make single-use operations atomic (DB unique constraint, row lock,
`SELECT ... FOR UPDATE`, idempotency keys bound to a value); re-check preconditions
inside the transaction, not before it.

## Handoffs

- OTP-validation race, auth-step skipping → `web-auth-access-control`.
- The mass-assignment *mechanism* (binding `{price:0}`/`{role:admin}`) →
  `web-auth-access-control` / `api-auth-authorization`; the business impact is here.
- API-only logic flaws (GraphQL mutation abuse) → `api-discovery-testing`.
- Verify-or-kill, data-minimization → `methodology`. Write-up → `reporting`.
