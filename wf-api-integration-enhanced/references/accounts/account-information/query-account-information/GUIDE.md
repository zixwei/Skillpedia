# Query Account Information

Retrieve registration details, legal entity information, review status, and the receiving account for the authenticated or delegated account.

## Official documentation

- [Query Account Information](https://docs.worldfirst.com/wfdocs/api-sdk/query_account_information.md)

## Endpoint

`POST /api/open/v1/accounts/query`

## Authentication

Follow the [Enhanced authentication guide](../../../common/README.md#http-requests-and-authentication) for API key or RSA authentication. For an authorized delegated account, send either `account-id` or `access-token`. The request body is `{}`.

## Request and response

The [JSON Schema](payloads.schema.json) defines the request and the response at `#/$defs/response`.

- This path is also used by [Query a Connected Account](../../../connected/connected-accounts/query-connected-account/GUIDE.md). Select the Account Information contract for a lookup by authenticated or delegated account context. A connected-account lookup uses a merchant `id` in the body.
- Use `legalEntityInfo.legalEntityType` to choose between company and individual details. Legal entity details may be unavailable during onboarding.
- When account `status` is `REJECTED`, use `reasonCode` to identify the next action. Check the receiving account's `currencyList` before offering payment instructions.
- Keep contact details, identity document numbers, and receiving account numbers out of diagnostic logs.

## Request example

```json
{}
```

## Result handling

Handle [API results](../../../common/README.md#api-results) separately from HTTP and authentication failures.

| Result code | Status | Handling |
| --- | --- | --- |
| `PARAM_ILLEGAL` | F | Send an empty JSON object and check authentication and delegation headers. |
| `ACCOUNT_NOT_EXIST` | F | Verify the account selected through credentials or delegation. |
| `ACCESS_DENIED` | F | Check the calling account and the authorization for the target account. |
