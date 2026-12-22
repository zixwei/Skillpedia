# Create a Referral

Create an invitation link to connect another WorldFirst account. This operation is available to approved platform partners.

## Official documentation

- [Create a Referral](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_referral.md)

## Endpoint

`POST /api/open/v1/referrals/create`

## Authentication

Follow the [Enhanced authentication guide](../../../common/README.md#http-requests-and-authentication) for API key or RSA authentication. `account-id` is unsupported for this module. `access-token` is optional.

## Request and response

The [JSON Schema](payloads.schema.json) defines the request and the response at `#/$defs/response`.

- `CONNECTED_ONLY` supports multiple association-only registrations. Set `maxRegistrations` to cap them, or omit it for no cap.
- `AUTHORIZED` is a single directed invitation and requires `authorizationScope`. The documented scope values are `PAYOUTS_OPERATE`, `BALANCES_QUERY`.
- Set `validityDays` from 1 to 365 if overriding the default. Store the returned referral `id` and share the `inviteUrl` only with the intended recipient.
- Use a unique `requestId` per new invitation. For the same invitation, preserve the original ID and request fields.

## Request example

```json
{
  "requestId": "referral-example-01",
  "referralType": "AUTHORIZED",
  "authorizationScope": [
    "BALANCES_QUERY"
  ],
  "validityDays": 30
}
```

## Result handling

Handle [API results](../../../common/README.md#api-results) separately from HTTP and authentication failures.

| Result code | Status | Handling |
| --- | --- | --- |
| `PARAM_ILLEGAL` | F | Check the mode, scopes and documented limits. |
| `REPEAT_REQUEST` | F | The original request may still be processing. Query the referral by ID if known, or wait and retry with the original `requestId` and identical payload. |
| `INVALID_ARGUMENT` | F | Check the field values and contract for the selected referral mode. |
| `PERMISSION_DENIED` | F | Confirm that the partner is authorized to use referrals. |
| `ACCOUNT_STATUS_INVALID` | F | Check that the calling partner account is active. |
| `SERVICE_NOT_ALLOWED` | F | Confirm that WorldFirst has enabled the service. |
| `PROCESS_FAIL` | F | Do not retry with unchanged parameters. Review the failure and contact support if the issue persists. |
