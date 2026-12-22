# Beneficiary binding webhook

See [payloads.schema.json](payloads.schema.json) for the notification payload (root) and acknowledgment (`#/$defs/response`).

## Overview

WorldFirst calls this endpoint to notify the integrator that a beneficiary was bound successfully.

This is an **inbound webhook** from WorldFirst to the integrator. The integrator must follow these steps.
1. Receive the WorldFirst HTTP request and **verify its signature**.
2. Durably accept the verified event.
3. Sign and return the success acknowledgment. Process downstream work from the durable record.

Acknowledge each notification. If WorldFirst does not receive the acknowledgment, it resends the notification up to **seven times**.

## Official documentation

- [notifyBindBeneficiary official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_bind_beneficiary)

## Inbound request (WorldFirst → integrator)

### Request headers

| Header | Description |
| --- | --- |
| `Client-Id` | WorldFirst client identifier |
| `Signature` | `algorithm=RSA256, keyVersion=2, signature=*****` The integrator must verify the signature |
| `Content-Type` | `application/json; charset=UTF-8` |
| `Request-Time` | ISO 8601, e.g. `2019-04-04T12:08:56+08:00` |

### Beneficiary

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `beneficiaryToken` | String | **Yes** | Base64 encrypted bank account information |
| `bindBeneficiaryRequestId` | String | **Yes** | Integrator-defined idempotent request ID. |
| `beneficiaryBankAccount` | Object | No | Information between different banks account |
| `countryCode` | String | No | Country/area of the receiving line, ISO-3166 2 letters |
| `currency` | String | No | Currency, ISO-4217 3-bit letter |
| `beneficiaryType` | String | No | Account type |
| `beneficiaryNick` | String | No | nickname for beneficiary |
| `status` | String | **Yes** | Benefisary Available: `SUCCESS` / `FAIL` |
| `referenceBeneficiaryId` | String | No | Only ID integrator defined for beneficiary, max. 64 characters |

## Outbound response (integrator → WorldFirst)

Back Before **Must signature**.

## Processing workflow

Follow the [common webhook integration procedure](../../common/README.md#webhook-integration) to verify, durably accept, and sign the acknowledgment. Use `bindBeneficiaryRequestId` to correlate binding notifications. If the same request produces distinct status updates, distinguish them when deduplicating redeliveries.

## WorldFirst retry policy

WorldFirst Try again seven times, when no response has been received: 2 min ~ 10 min ~ 10 m ~ 1h ~ 2h ~ 6h ~ 15h.

## Error codes

| Code | Result status | Description |
| --- | --- | --- |
| `SUCCESS` | S | Processed successfully |
| `PROCESS_FAIL` | F | Business failed, WorldFirst not retrying |
| `UNKNOWN_EXCEPTION` | U | Unknown error, WorldFirst will retry |

## Examples

### Request body example (WorldFirst → integrator)

```json
{
  "bindBeneficiaryRequestId": "20103419388723400*****",
  "beneficiary": {
    "beneficiaryToken": "ALIPAYLfIqcPI58IL7yqfV+pPEC8V/akm2jIxdo5DLB1/3URdErkz/N8G++iOGYZBU+JCTCAo/b1OjVTvtl1*****",
    "bindBeneficiaryRequestId": "Test_17403***92",
    "status": "PROCESSING"
  },
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  }
}
```

### Response body example (integrator → WorldFirst)

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success.",
    "resultStatus": "S"
  }
}
```

## Integration

Receive webhook requests at the registered callback path with the target language's HTTP server. Follow [common integration guide](../../common/README.md) to verify the raw request and sign the acknowledgment. Apply this guide's idempotency rule and use the adjacent [JSON Schema](payloads.schema.json) for payloads.
