# List Charges

List the charges accessible to the calling partner within a creation-time range. This operation is available to approved platform partners.

## Official documentation

- [List Charges](https://docs.worldfirst.com/wfdocs/api-sdk/list_charges.md)

## Endpoint

`POST /api/open/v1/charges/list`

## Authentication

Follow the [Enhanced authentication guide](../../../common/README.md#http-requests-and-authentication) for API key or RSA authentication. `account-id` is unsupported for this module. `access-token` is optional.

## Request and response

The [JSON Schema](payloads.schema.json) defines the request and the response at `#/$defs/response`.

- Set `fromCreatedAt` inclusive and `toCreatedAt` exclusive. Validate that the start precedes the end and that the range is no longer than 31 days.
- Filter by `sourceAccountId` or charge `status` if needed. An omitted `limit` uses the platform default.
- Carry `nextCursor` or `prevCursor` forward unchanged. Read each item's charge status and fee details from its own record.

## Request example

```json
{
  "fromCreatedAt": "2026-08-03T00:00:00Z",
  "toCreatedAt": "2026-08-09T00:00:00Z",
  "status": "SUCCESS"
}
```

## Result handling

Handle [API results](../../../common/README.md#api-results) separately from HTTP and authentication failures.

| Result code | Status | Handling |
| --- | --- | --- |
| `PARAM_ILLEGAL` | F | Check both timestamps, their order, and the maximum 31-day range. |
