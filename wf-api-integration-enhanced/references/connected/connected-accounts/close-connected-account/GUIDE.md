# Close a Connected Account

Close a connected merchant account. A successful close takes effect synchronously.

## Official documentation

- [Close a Connected Account](https://docs.worldfirst.com/wfdocs/api-sdk/close_a_connected_account.md)

## Endpoint

`POST /api/open/v1/accounts/close`

## Authentication

Follow the [Enhanced authentication guide](../../../common/README.md#http-requests-and-authentication) for API key or RSA authentication. `account-id` is unsupported for this module. `access-token` is optional. Supply the target merchant ID in the body.

## Request and response

The [JSON Schema](payloads.schema.json) defines the request and the response at `#/$defs/response`.

- Use the WorldFirst connected-account `id` returned by the connected-account APIs.
- Check that the balance is zero and outstanding obligations have been settled. Accounts in `REJECTED` or `FAILED` cannot be closed through this endpoint.
- After a successful call, verify that the returned account status is `CLOSED`. If the outcome is unknown, use [Query a Connected Account](../query-connected-account/GUIDE.md) to check the account before deciding whether to call close again.

## Request example

```json
{
  "id": "2088000000000001"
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
  "id": "2088000000000001",
  "status": "CLOSED"
}
```

## Result handling

Handle [API results](../../../common/README.md#api-results) separately from HTTP and authentication failures.

| Result code | Status | Handling |
| --- | --- | --- |
| `PARAM_ILLEGAL` | F | Check the authentication headers and connected-account ID. |
| `ACCOUNT_CANNOT_CLOSE` | F | Settle outstanding obligations and ensure the balance is zero. |
| `ACCOUNT_NOT_EXIST` | F | Verify the connected-account ID. |
| `ACCOUNT_STATUS_INVALID` | F | Check that the account is in a closable state. |
| `UNKNOWN_EXCEPTION` | U | Query the account to resolve the close outcome and contact support if needed. |
