# Trade order webhook

See [payloads.schema.json](payloads.schema.json) for the notification payload (root) and acknowledgment (`#/$defs/response`).

## Overview

WorldFirst sends a POST to the integrator's `notifyUrl` when processing completes. **Only applies to `PAY_INTO_CHINA`.**

This is an **inbound webhook** from WorldFirst to the integrator. The integrator must follow these steps.
1. Receive the WorldFirst HTTP request and **verify its signature**.
2. Durably accept the verified event.
3. Sign and return the success acknowledgment. Process downstream work from the durable record.

## Official documentation

- [notifyTradeOrder official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_trade_order)

## Inbound request (WorldFirst → integrator)

### Request headers

| Header | Description |
| --- | --- |
| `Client-Id` | WorldFirst client identifier |
| `Signature` | WorldFirst signature, integrator needs value the signature |
| `Content-Type` | `application/json; charset=UTF-8` |
| `Request-Time` | ISO 8601 |

### TradeOrderResult

| Field | Type | Description |
| --- | --- | --- |
| `referenceOrderNo` | String | Transaction order number |
| `orderStatus` | String | `REJECT`/`AVAILABLE`/`ACCEPT`/`PARTIAL_DECLARED` |
| `orderType` | String | `LOAN`/`REFUND` |
| `statusMessage` | String | Details |
| `transAmount` | Amount | Transaction amount |
| `tradeAmount` | Amount | Amount of trade |
| `remainAmount` | Amount | Amount available for FX conversion |

## Outbound response (integrator → WorldFirst)

Back Before **Must signature**.

## Processing workflow

Follow the [common webhook integration procedure](../../common/README.md#webhook-integration) to verify, durably accept, and sign the acknowledgment. Deduplicate by `requestId`. Process `tradeOrderResults` from the accepted event.

## WorldFirst retry policy

WorldFirst Try again seven times, when no response has been received: 2 min ~ 10 min ~ 10 m ~ 1h ~ 2h ~ 6h ~ 15h.

## Integration

Receive webhook requests at the registered callback path with the target language's HTTP server. Follow [common integration guide](../../common/README.md) to verify the raw request and sign the acknowledgment. Apply this guide's idempotency rule and use the adjacent [JSON Schema](payloads.schema.json) for payloads.
