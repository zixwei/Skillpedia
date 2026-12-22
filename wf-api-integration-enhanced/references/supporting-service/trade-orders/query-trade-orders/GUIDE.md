# Query trade orders

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Query processing results for a submitted trade-order batch. Pass the batch `id` from Submit Trade Orders to get each order's final status, remaining quota, and failure details.

## Official documentation

- [query_trade_orders official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/query_trade_orders)

## Endpoint

`POST /api/open/v1/tradeOrders/query`

## Request headers

Use the [headers for the application’s authentication mode](../../../common/README.md#http-requests-and-authentication).

## Request parameters

### Request example

```json
{
  "id": "20260429****"
}
```

## Response parameters

### TradeOrderResult object

| Field | Type | Description |
| --- | --- | --- |
| `referenceOrderNo` | string | Business assignment of the Order echo |
| `orderStatus` | string | Single order handles status (OrderStatus enumerates) |
| `statusMessage` | string | order status description |
| `failureCode` | string | Order level error code, orderStatus returns when REJECTED |
| `failureMessage` | string | Order level error description, orderStatus returns when REJECTED |
| `tradeAmount` | Amount | Restatement of settlement amounts declared |
| `transAmount` | Amount | Restatement of actual transaction amounts |
| `remainingAmount` | Amount | The order remaining amount to declare, only returns in query response |
| `orderDirection` | string | Redirection of funds: CREDIT or DEBIT |

### Amount object

| Field | Type | Description |
| --- | --- | --- |
| `currency` | string | Currency code (ISO-4217) |
| `value` | integer | Amount value, MINOR CURRENcy unit (e.g. USD 100.00  value = 10000) |

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "20260429****",
  "batchRequestId": "req_20260429001",
  "status": "COMPLETED",
  "tradeOrders": [
    {
      "referenceOrderNo": "ORD_20260429001",
      "orderStatus": "AVAILABLE",
      "statusMessage": "Quota accumulated successfully",
      "tradeAmount": { "currency": "USD", "value": 9500 },
      "transAmount": { "currency": "USD", "value": 10000 },
      "remainingAmount": { "currency": "USD", "value": 5000 },
      "orderDirection": "CREDIT"
    }
  ],
  "createdAt": "2026-04-29T10:00:00+08:00",
  "completedAt": "2026-04-29T11:00:00+08:00"
}
```

## Error codes

| Result code | Result status | Description |
| --- | --- | --- |
| `SUCCESS` | S | Query succeeded |
| `PARAM_ILLEGAL` | F | id invalid, do not try again |
| `ID_NOT_FOUND` | F | Batch ID does not exist, cannot be retryed |
| `ACCOUNT_NOT_EXIST` | F | An account does not exist, cannot be retryed |
| `CONTRACT_CHECK_FAIL` | F | Contract check failed, not retry |
| `UNKNOWN_EXCEPTION` | U | Unknown error, retry |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
