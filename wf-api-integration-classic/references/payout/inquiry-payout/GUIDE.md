# Query a payout

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Query the payout status. If `createPayout` returns `PROCESSING`, poll this endpoint for the final result.

## Official documentation

- [inquiryPayout official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_payout)

## Endpoint

`POST /amsin/api/v1/business/fund/inquiryPayout`

## Request parameters

Send either the original `transferRequestId` or the WorldFirst `transferId`. Use `transferRequestId` to reconcile an attempted payout when you have yet to receive a `transferId`.

## Response parameters

### Query result and payout status

- `result.resultStatus=S` means the query succeeded. Check `transferResult` for the payout status.
- `transferResult.resultCode=SUCCESS` means the payout succeeded.
- `transferResult.resultCode=PROCESSING` means the payout is still processing. Poll within the integration's configured timeout.
- `transferResult.resultCode=UNKNOWN` leaves the payout unconfirmed. Reconcile the original payout using the policy below.
- `transferResult.resultStatus=F` means the payout failed.

### TransferResult object

| Field | Type | Description |
| --- | --- | --- |
| `resultStatus` | String | `S` means success or processing, `F` means failure, and `U` means the payout outcome is unknown. |
| `resultCode` | String | `SUCCESS` / `PROCESSING` / Failed code |
| `resultMessage` | String | Description of results |

## Polling strategy

Set a timeout and stop polling when the payout is confirmed, the timeout is reached, or the retry budget is exhausted. When the inquiry result is unknown and the documentation calls for retrying the query, use at most seven queries with intervals of 5, 10, 20, 40, 80, 160, and 320 minutes. If no payout notification has arrived two hours after `createPayout` and the inquiry still returns `transferResult.resultCode=UNKNOWN`, contact WorldFirst Technical Support.

## Integration

Follow the [common integration guide](../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
