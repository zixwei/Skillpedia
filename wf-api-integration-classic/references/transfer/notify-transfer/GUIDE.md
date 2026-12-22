# Transfer status webhook

See [payloads.schema.json](payloads.schema.json) for the notification payload (root) and acknowledgment (`#/$defs/response`).

## Overview

WorldFirst calls this endpoint when a transfer completes and notifies the integrator of the result.

Set `transferToDetail.transferNotifyUrl` when calling `createTransfer` to specify where WorldFirst sends the notification.

This is an **inbound webhook** from WorldFirst to the integrator. The integrator must follow these steps.
1. Receive the WorldFirst HTTP request and **verify its signature**.
2. Durably accept the verified event.
3. Sign and return the success acknowledgment. Process downstream work from the durable record.

Acknowledge each notification. If WorldFirst does not receive the acknowledgment, it resends the notification up to **seven times**.

## Official documentation

- [notifyTransfer official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_transfer)

## Inbound request (WorldFirst → integrator)

### Request headers

| Header | Description |
| --- | --- |
| `Client-Id` | WorldFirst client identifier |
| `Signature` | `algorithm=RSA256, keyVersion=2, signature=*****` The integrator must verify the signature |
| `Content-Type` | `application/json; charset=UTF-8` |
| `Request-Time` | ISO 8601, e.g. `2019-04-04T12:08:56+08:00` |

### Request parameters

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `transferFinishTime` | String | No | Transfer completion date, ISO 8601 format |
| `transferFromDetail` | TransferFromDetail | No | Details of the transfer by the payer |
| `transferToDetail` | TransferToDetail | No | Transfer details for beneficiary |

### TransferFromDetail

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `transferFromAmount` | Amount | No | Amount paid to |

### TransferToDetail

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `purposeCode` | String | No | Transfer destination code (GDS/TXS/ACM/GST/COM) |
| `transferToAmount` | Amount | No | amount |
| `feeAmount` | Amount | No | Fee |
| `transferToMethod` | PaymentMethod | No | beneficiary |
| `transferQuote` | Quote | No | Transfer |

### TransferOrderAddition

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `referenceOrderId` | String | No | Link to the definition of integrator order ID |

### Amount

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `currency` | String | **Yes** | ISO-4217 Currency code |
| `value` | Long | **Yes** | It's a little bit of a crisis, but it's a little bit of an integer thing. |

### Result

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `resultCode` | String | **Yes** | Outcome code |
| `resultStatus` | String | **Yes** | `S`/`F`/`U` |
| `resultMessage` | String | No | Description of results |

## Outbound response (integrator → WorldFirst)

Back Before **Must signature**.

## Processing workflow

Follow the [common webhook integration procedure](../../common/README.md#webhook-integration) to verify, durably accept, and sign the acknowledgment. Use `transferRequestId` to correlate and deduplicate transfer notifications. Read `transferResult` when processing the accepted event. `S` with `SUCCESS` indicates a successful transfer, and `F` indicates failure.

## WorldFirst retry policy

WorldFirst Try again seven times, when no response has been received: 2 min ~ 10 min ~ 10 m ~ 1h ~ 2h ~ 6h ~ 15h.

## Error codes

### Result.resultCode (respond to result code)

| Code | Result status | Description |
| --- | --- | --- |
| `SUCCESS` | S | Processed successfully |
| `PROCESS_FAIL` | F | Business failed, WorldFirst not retrying |
| `UNKNOWN_EXCEPTION` | U | Unknown error, WorldFirst will retry |

### transferResult.resultCode (transfer operations result code)

| Code | Result status | Description | Proposals for action |
| --- | --- | --- | --- |
| `SUCCESS` | S | Transfer succeeded | — |
| `PROCESS_FAIL` | F | Business operation failed | Contact WorldFirst technical support |
| `UNKNOWN_EXCEPTION` | U | Unknown error | Try again |
| `USER_NOT_EXIST` | F | User does not exist | Try again using the correct user information |
| `USER_ACCOUNT_ABNORMAL` | F | Account status anomaly | Try again using other user information |
| `AMOUNT_EXCEED_LIMIT` | F | Amount exceeds the limit | Retry after confirming the correct amount |
| `RISK_REJECT` | F | Rejected by risk controls | Ask the user to resolve the risk control issue. |
| `ORDER_IS_CLOSED` | F | Order closed | Try one more time. |
| `ORDER_IS_REVERSED` | F | The order was reversed | Retry with a different order |
| `BALANCE_NOT_ENOUGH` | F | Insufficient balance | Retry after confirming sufficient balance |

## Examples

### Request body example (WorldFirst → integrator)

```json
{
  "transferResult": {
    "resultCode": "SUCCESS",
    "resultMessage": "success.",
    "resultStatus": "S"
  },
  "transferRequestId": "*****",
  "transferId": "*****",
  "transferFinishTime": "2022-05-11T06:27:25Z",
  "transferFromDetail": {
    "transferFromAmount": {
      "currency": "USD",
      "value": 1000
    }
  },
  "transferToDetail": {
    "purposeCode": "GDS",
    "transferToAmount": {
      "currency": "EUR",
      "value": 938
    },
    "feeAmount": {
      "currency": "USD",
      "value": 10
    },
    "transferToMethod": {
      "customerId": "*****",
      "paymentMethodType": "BALANCE"
    },
    "transferQuote": {
      "quoteId": "*****"
    }
  },
  "transferOrderAddition": {
    "referenceOrderId": "*****"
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
