# Query a payout

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Get the current status and full details of a payout by ID. Poll this endpoint to check completion or confirm the final result.

## Official documentation

- [query_a_payout official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_payout)

## Endpoint

`POST /api/open/v1/payouts/query`

## Request headers

Use the [headers for the application’s authentication mode](../../../common/README.md#http-requests-and-authentication).

## Request parameters

Use the WorldFirst payout `id` returned by Create a Payout.

### Request example

```json
{
  "id": "20260401xxxxx"
}
```

## Response parameters

When the query succeeds, use the top-level `status` for the payout outcome. `FAILED` can include `failureCode` and `failureMessage`. `RETURNED` can include `returnedAmount` and `returnedAt`.

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "20260401xxxxx",
  "status": "SUCCESS",
  "businessSceneCode": "THIRD_PARTY_PAYOUT",
  "paymentType": "LOCAL",
  "paymentNetwork": "ACH",
  "sourceAmount": { "currency": "HKD", "value": 78900 },
  "payoutAmount": { "currency": "USD", "value": 10000 },
  "feeAmount": { "currency": "USD", "value": 100 },
  "purposeCode": "GDS"
}
```

## Error codes

| Result code | Result status | Description |
| --- | --- | --- |
| `SUCCESS` | S | Success |
| `PARAM_ILLEGAL` | F | Parameter is illegal, check id |
| `FUND_ORDER_NOT_EXIST` | F | Payout order does not exist |
| `CONTRACT_CHECK_FAIL` | F | Agreement validation failed |
| `FEATURE_NOT_AVAILABLE` | F | Function Not Available |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
