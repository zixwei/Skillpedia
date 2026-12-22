# Cancel an Agreement

Cancel an existing merchant authorization for one or more business scenarios for the calling partner. This operation is available to approved platform partners.

## Official documentation

- [Cancel an Agreement](https://docs.worldfirst.com/wfdocs/api-sdk/cancel_an_agreement.md)

## Endpoint

`POST /api/open/v1/agreements/cancel`

## Authentication

Follow the [Enhanced authentication guide](../../../common/README.md#http-requests-and-authentication) for API key or RSA authentication. The caller's API key or RSA `Client-Id` identifies the platform partner. The merchant to which the operation applies is selected by `accountId` in the body.

## Request and response

The [JSON Schema](payloads.schema.json) defines the request and the response at `#/$defs/response`.

- Set the merchant's 16-character `accountId` and at least one `authBusinessScenarios` entry. Supported scenarios are `AUTH_CHARGE`, `AUTH_WITHDRAWAL`, `AUTH_PAYOUT`, `AUTH_TRANSFER`.
- Supply only the scenarios to revoke. This endpoint selects agreements by merchant account and scenario, with no agreement ID in the request.
- On `S`, check that `agreements` contains exactly one entry per requested scenario. Match by `authBusinessScenario`, verify `status: CANCELLED`, and check for missing, unexpected, or duplicate entries before updating local records. Stop making calls that relied on the cancelled grants.

## Request example

```json
{
  "accountId": "2088000000000001",
  "authBusinessScenarios": [
    "AUTH_CHARGE"
  ]
}
```

## Result handling

Handle [API results](../../../common/README.md#api-results) separately from HTTP and authentication failures.

| Result code | Status | Handling |
| --- | --- | --- |
| `PARAM_ILLEGAL` | F | Check the account ID and the scenario list. |
| `AUTHORIZATION_NOT_EXIST` | F | Confirm that an active agreement exists for the account and selected scenarios. |
| `PROCESS_FAIL` | F | Review the merchant state and contact support if the failure persists. |
