# List Stores

List marketplace stores linked to the authenticated or authorized account.

## Official documentation

- [List Stores](https://docs.worldfirst.com/wfdocs/api-sdk/list_stores.md)

## Endpoint

`POST /api/open/v1/stores/list`

## Authentication

Follow the [Enhanced authentication guide](../../../common/README.md#http-requests-and-authentication) for API key or RSA authentication. To query a store on behalf of another account, select an authorized target with one supported delegation header.

## Request and response

The [JSON Schema](payloads.schema.json) defines the request and the response at `#/$defs/response`.

- Set `limit` from 1 to 50. Omit `cursor` for the first page.
- A successful response includes `items`. When no stores match, `items` is `[]`.
- Use the returned `nextCursor` or `prevCursor` unchanged. Stop in that direction when its cursor is absent.
- Pass a returned store `id` to [Query a Store](../query-a-store/GUIDE.md) for the account details.

## Request example

```json
{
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
      "id": "store_example_01",
      "storeName": "Demo Store",
      "authorizedStatus": "AUTHORIZED"
    }
  ]
}
```

## Result handling

Handle [API results](../../../common/README.md#api-results) separately from HTTP and authentication failures.

| Result code | Status | Handling |
| --- | --- | --- |
| `PARAM_ILLEGAL` | F | Check the page size and use a cursor returned by this endpoint. |
| `CONTRACT_CHECK_FAIL` | F | Confirm that the partner contract covers store access. |
| `USER_NOT_EXIST` | F | Verify the authenticated or delegated account. |
| `USER_STATUS_ABNORMAL` | F | Contact WorldFirst to resolve the account status. |
| `ACCESS_DENIED` | F | Verify the caller's permission to list stores for the target account. |
| `PROCESS_FAIL` | F | Review the request context and contact support if the failure persists. |
