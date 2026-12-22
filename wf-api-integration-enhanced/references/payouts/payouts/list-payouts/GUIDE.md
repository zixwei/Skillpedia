# List Payouts

List single or batch payout transactions within a creation-time range, with cursor-based pagination.

## Official documentation

- [List Payouts](https://docs.worldfirst.com/wfdocs/api-sdk/list_payouts.md)

## Endpoint

`POST /api/open/v1/payouts/list`

## Authentication

Follow the [Enhanced authentication guide](../../../common/README.md#http-requests-and-authentication) for API key or RSA authentication.

## Request and response

The [JSON Schema](payloads.schema.json) defines the request and the response at `#/$defs/response`.

- Set `type` to `SINGLE` or `BATCH`. Use only statuses defined for that type. Omit the status filter to list all statuses.
- Set both `fromCreatedAt` and `toCreatedAt` with a range of at most 100 days. `limit` supports 1–100 and defaults to 20.
- For reconciliation, use a narrow creation-time range to find candidates. The request has no `requestId` lookup. Confirm the original payout before acting on a candidate.
- Use the returned `nextCursor` or `prevCursor` unchanged for the adjacent page.
- Read the record shape from each item's `type`. A `SINGLE` record contains [single payout details](../query-a-payout/GUIDE.md). A `BATCH` record contains [batch details](../../batch-payouts/query-a-batch-payout/GUIDE.md) and `requiresApproval`. A completed batch can contain unsuccessful items.

## Request example

```json
{
  "type": "BATCH",
  "status": "COMPLETED",
  "fromCreatedAt": "2026-08-03T00:00:00Z",
  "toCreatedAt": "2026-08-09T00:00:00Z",
  "limit": 20
}
```

## Response example

```json
{
  "result": {
    "resultStatus": "S",
    "resultCode": "SUCCESS",
    "resultMessage": "success"
  },
  "items": [
    {
      "type": "BATCH",
      "id": "batch_example_01",
      "status": "COMPLETED",
      "requiresApproval": true
    }
  ]
}
```

## Result handling

Handle [API results](../../../common/README.md#api-results) separately from HTTP and authentication failures.

| Result code | Status | Handling |
| --- | --- | --- |
| `PARAM_ILLEGAL` | F | Check the type, its status filter, date range, and page limit. |
