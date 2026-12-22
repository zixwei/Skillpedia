# Create an Agreement

Grant the calling partner authorization for selected business scenarios on a merchant account. This operation is available to approved platform partners.

## Official documentation

- [Create an Agreement](https://docs.worldfirst.com/wfdocs/api-sdk/create_an_agreement.md)

## Endpoint

`POST /api/open/v1/agreements/create`

## Authentication

Follow the [Enhanced authentication guide](../../../common/README.md#http-requests-and-authentication) for API key or RSA authentication. The caller's API key or RSA `Client-Id` identifies the platform partner. The merchant to which the operation applies is selected by `accountId` in the body.

## Request and response

The [JSON Schema](payloads.schema.json) defines the request and the response at `#/$defs/response`.

- Set the merchant's 16-character `accountId` and at least one `authBusinessScenarios` entry. Supported scenarios are `AUTH_CHARGE`, `AUTH_WITHDRAWAL`, `AUTH_PAYOUT`, `AUTH_TRANSFER`.
- Use the same account and scenarios if retrying the same grant. This combination is the idempotency key and a separate `requestId` is unnecessary.
- On `S`, check that `agreements` has exactly one entry per requested scenario. Compare each `authBusinessScenario` with the corresponding `authBusinessScenarios` entry in request order. Record the active grants only after the counts and scenarios match.

## Request example

```json
{
  "accountId": "2088000000000001",
  "authBusinessScenarios": [
    "AUTH_CHARGE",
    "AUTH_PAYOUT"
  ]
}
```

## Result handling

Handle [API results](../../../common/README.md#api-results) separately from HTTP and authentication failures.

| Result code | Status | Handling |
| --- | --- | --- |
| `PARAM_ILLEGAL` | F | Check the account ID length and provide supported scenarios. |
| `AUTH_AGREEMENT_PRODUCT_NOT_SUPPORT` | F | Confirm the merchant is eligible for the selected scenario. |
| `PROCESS_FAIL` | F | Confirm merchant eligibility and contact support if the failure persists. |
