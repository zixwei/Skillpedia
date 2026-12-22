# Cancel a deal

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Cancel an unsettled deal. The deal must be `PROCESSING`. After cancellation, it becomes `CANCELLED` and may incur a fee depending on the deal type. The response includes the updated details, cancellation timestamp, and applicable fees.

## Official documentation

- [cancel_a_deal official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/cancel_a_deal)

## Endpoint

`POST /api/open/v1/fx/deals/cancel`

## Request headers

Use the [headers for the application’s authentication mode](../../../common/README.md#http-requests-and-authentication).

## Request parameters

### Request example

```json
{
  "id": "DEAL20260402001"
}
```

## Response parameters

| Field | Type | Description |
| --- | --- | --- |
| `settledAt` | datetime | Transaction Settlement Time (in ISO 8601 format), only returns after settlement |
| `failedAt` | datetime | Transaction failed time (in ISO 8601 format), return only `status` when FAILED |
| `failureCode` | string | Failed code, return only `status` as FAILED |
| `failureMessage` | string | Failed to describe information, return only `status` as FAILED |

### DealQuote object

| Field | Type | Description |
| --- | --- | --- |
| `quoteId` | string | Quote Unique Identifier |
| `currencyPair` | string | Currency pair, in BASE/QUOTE (e.g. GBP/EUR) |
| `clientRate` | decimal | Client exchange rate, up to eight decimal places |
| `effectiveAt` | datetime | Quote Entry into Force Time (in ISO 8601 format) |
| `expiresAt` | datetime | Quote interpretation time (in ISO 8601 format) |

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "DEAL20260402001",
  "dealType": "UNFUNDED_SPOT",
  "quote": {
    "quoteId": "QT202604021208001",
    "currencyPair": "GBP/EUR",
    "clientRate": "1.16200000",
    "effectiveAt": "2026-04-02T04:09:30Z",
    "expiresAt": "2026-04-02T04:10:30Z"
  },
  "sellAmount": {
    "currency": "GBP",
    "value": 5000
  },
  "buyAmount": {
    "currency": "EUR",
    "value": 5810
  },
  "settlementPeriod": {
    "endDate": "2026-04-04"
  },
  "unSettleSellAmount": {
    "currency": "GBP",
    "value": 5000
  },
  "unSettleBuyAmount": {
    "currency": "EUR",
    "value": 5810
  },
  "cancelFeeAmount": {
    "currency": "GBP",
    "value": 50
  },
  "status": "CANCELLED",
  "createdAt": "2026-04-02T04:09:35Z",
  "cancelledAt": "2026-04-02T04:20:00Z"
}
```

## Error codes

| Result code | Result status | Description | Troubleshooting |
| --- | --- | --- | --- |
| `SUCCESS` | S | Cancel succeeded. | — |
| `UNKNOWN_EXCEPTION` | U | Unknown error | Carrying transactions ID Contact technical support |
| `PARAM_ILLEGAL` | F | Invalid parameters | Check `id` fields for validity and correct formatting |
| `PROCESS_FAIL` | F | Process Failed | Retry request, confirm if the transaction is still PROCESSING status if the problem continues |
| `USER_NOT_EXIST` | F | User does not exist | Validate API certificates and business accounts |
| `AUTHORIZATION_NOT_EXIST` | F | Delegation does not exist | Ensure that API key has FX transactional privileges |
| `FUND_ORDER_NOT_EXIST` | F | The transaction does not exist. | Verify that transaction ID is correct and belongs to the current account |
| `FX_DEAL_CANCEL_FEE_NOT_ENOUGH` | F | Insufficient elimination of cost balances | Ensure that the account has sufficient funds to cover cancellation costs and retry |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
