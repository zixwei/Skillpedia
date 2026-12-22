# Payout status webhook

See [payloads.schema.json](payloads.schema.json) for the notification payload (root) and acknowledgment (`#/$defs/response`).

## Overview

WorldFirst uses this endpoint to notify the integrator of the transfer result.

Set `transferToDetail.transferNotifyUrl` when calling `createPayout` to specify where WorldFirst sends notifications.

This inbound webhook reports a payout outcome. Verify the request and durably accept the event before returning a signed receipt acknowledgment.

Acknowledge each notification. If WorldFirst does not receive the acknowledgment, it resends the notification up to **seven times**.

## Official documentation

- [notifyPayout official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_payout)

## Inbound request (WorldFirst → integrator)

### Request headers

| Header | Description |
| --- | --- |
| `Client-Id` | WorldFirst client identifier |
| `Signature` | `algorithm=RSA256, keyVersion=2, signature=*****`. The integrator must verify it. |
| `Content-Type` | `application/json; charset=UTF-8` |
| `Request-Time` | ISO 8601, e.g. `2019-04-04T12:08:56+08:00` |

### TransferResult

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `resultStatus` | String | **Yes** | `S` – Success. `F` – Failed |
| `resultCode` | String | **Yes** | Result code, e.g. `SUCCESS`, `PROCESS_FAIL` et al. |
| `resultMessage` | String | No | Description of results |

### transferResult.resultCode values

| Outcome code | Result status | Description |
| --- | --- | --- |
| `SUCCESS` | S | Transfer succeeded |
| `PROCESS_FAIL` | F | Business failure. Do not retry. |
| `USER_ACCOUNT_ABNORMAL` | F | User Account status anomaly |
| `AMOUNT_EXCEED_LIMIT` | F | Amount exceeds the limit |
| `RISK_REJECT` | F | Rejected by risk controls |
| `ORDER_NOT_FOUND` | F | Order not found |
| `ORDER_IS_CLOSED` | F | Order closed |
| `ORDER_IS_REVERSED` | F | The order was reversed. |
| `CARD_INFO_NOT_MATCH` | F | Card information does not match |
| `BALANCE_NOT_ENOUGH` | F | Insufficient balance |

### TransferFromDetail

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `transferFromAmount` | Amount | **Yes** | Amount paid to |
| `transferFromMethod` | TransferFromMethod | No | Payment-party transfers |

### TransferToDetail

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `transferToAmount` | Amount | **Yes** | amount |
| `transferToMethod` | TransferToMethod | **Yes** | beneficiary Transfer Method |
| `transferQuote` | TransferQuote | No | Information for FX quote |
| `purposeCode` | String | No | Transfer User Code |
| `transferNotifyUrl` | String | No | Asynchronous notification callback URL |
| `feeAmount` | Amount | No | Fee Amount |

## Outbound response (integrator → WorldFirst)

Sign the response before returning it. The acknowledgment confirms receipt independently of the payout result in `transferResult`.

## Processing workflow

Follow the [common webhook integration procedure](../../common/README.md#webhook-integration) to verify, durably accept, and sign the acknowledgment. Use `transferRequestId` to correlate the payout. If notifications describe different outcomes for the same payout, distinguish those updates from redeliveries when recording them. Preserve finalized outcomes when processing delayed notifications.

## WorldFirst retry policy

If WorldFirst receives no valid response, it retries seven times at intervals of 2 minutes, 10 minutes, 10 minutes, 1 hour, 2 hours, 6 hours, and 15 hours.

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
  "transferResult": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "transferRequestId": "20103419388723400*****",
  "transferId": "20240101000000000001",
  "transferFinishTime": "2024-01-01T12:00:00+08:00",
  "chargeMode": "INNER_DEDUCT",
  "transferFromDetail": {
    "transferFromAmount": {
      "currency": "USD",
      "value": 10000
    }
  },
  "transferToDetail": {
    "transferToAmount": {
      "currency": "USD",
      "value": 9900
    },
    "transferToMethod": {
      "paymentMethodType": "BANK_ACCOUNT_DETAIL"
    },
    "feeAmount": {
      "currency": "USD",
      "value": 100
    }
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
