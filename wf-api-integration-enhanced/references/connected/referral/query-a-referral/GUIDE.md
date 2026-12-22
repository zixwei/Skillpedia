# Query a Referral

Read a referral link's status and any attribution details available to the calling partner. This operation is available to approved platform partners.

## Official documentation

- [Query a Referral](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_referral.md)

## Endpoint

`POST /api/open/v1/referrals/query`

## Authentication

Follow the [Enhanced authentication guide](../../../common/README.md#http-requests-and-authentication) for API key or RSA authentication. `account-id` is unsupported for this module. `access-token` is optional.

## Request and response

The [JSON Schema](payloads.schema.json) defines the request and the response at `#/$defs/response`.

- Use the WorldFirst referral `id` returned by [Create a Referral](../create-a-referral/GUIDE.md).
- Check `status` for `ACTIVE`, `EXPIRED`, `EXHAUSTED`. Expiry can be reflected when the link is queried.
- For an `AUTHORIZED` link with an attribution, inspect `invitedAccount`. An empty account ID can precede asynchronous confirmation. `authorizationConfirmed: null` means the authorization step has not been reached.

## Request example

```json
{
  "id": "referral_example_01"
}
```

## Result handling

Handle [API results](../../../common/README.md#api-results) separately from HTTP and authentication failures.

| Result code | Status | Handling |
| --- | --- | --- |
| `PARAM_ILLEGAL` | F | Verify the referral ID and its association with the calling partner. |
| `INVALID_ARGUMENT` | F | Check the field values and contract for the selected referral mode. |
| `PERMISSION_DENIED` | F | Confirm that the partner is authorized to use referrals. |
| `ACCOUNT_STATUS_INVALID` | F | Check that the calling partner account is active. |
| `SERVICE_NOT_ALLOWED` | F | Confirm that WorldFirst has enabled the service. |
| `PROCESS_FAIL` | F | Do not retry with unchanged parameters. Review the failure and contact support if the issue persists. |
