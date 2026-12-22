# Query a Charge

Read the current state of a charge initiated by the calling partner. This operation is available to approved platform partners.

## Official documentation

- [Query a Charge](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_charge.md)

## Endpoint

`POST /api/open/v1/charges/query`

## Authentication

Follow the [Enhanced authentication guide](../../../common/README.md#http-requests-and-authentication) for API key or RSA authentication. `account-id` is unsupported for this module. `access-token` is optional.

## Request and response

The [JSON Schema](payloads.schema.json) defines the request and the response at `#/$defs/response`.

- Send the WorldFirst charge `id` from [Create a Charge](../create-a-charge/GUIDE.md).
- Read the resource `status` separately from the API result. A charge can be `PROCESSING`, `SUCCESS`, `FAILED`.
- On `FAILED`, check `failureCode` and `failureMessage`. `feeRate` is a decimal rate. Official examples use a decimal string, so preserve precision for both JSON representations.

## Request example

```json
{
  "id": "charge_example_01"
}
```

## Result handling

Handle [API results](../../../common/README.md#api-results) separately from HTTP and authentication failures.

| Result code | Status | Handling |
| --- | --- | --- |
| `PARAM_ILLEGAL` | F | Supply a valid non-empty charge ID. |
| `ORDER_NOT_FOUND` | F | Verify the ID and that the charge belongs to the caller. |
