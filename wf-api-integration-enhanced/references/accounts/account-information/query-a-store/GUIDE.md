# Query a Store

Retrieve a linked marketplace store and its receiving and global accounts.

## Official documentation

- [Query a Store](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_store.md)

## Endpoint

`POST /api/open/v1/stores/query`

## Authentication

Follow the [Enhanced authentication guide](../../../common/README.md#http-requests-and-authentication) for API key or RSA authentication. To query a store on behalf of another account, select an authorized target with one supported delegation header.

## Request and response

The [JSON Schema](payloads.schema.json) defines the request and the response at `#/$defs/response`.

- Use the store `id` returned by [List Stores](../list-stores/GUIDE.md).
- Use an `AUTHORIZED` store and check the individual account's `status` before presenting collection details.
- Use `businessType` to distinguish a receiving account from a global account. For global accounts, choose a `supportedFeatures` entry that matches the currency, payment type, and payment network. Read the routing codes from that feature.

## Request example

```json
{
  "id": "store_example_01"
}
```

## Result handling

Handle [API results](../../../common/README.md#api-results) separately from HTTP and authentication failures.

| Result code | Status | Handling |
| --- | --- | --- |
| `PARAM_ILLEGAL` | F | Provide a non-empty store ID. |
| `STORE_NOT_EXIST` | F | Check the store ID and its relationship to the target account. |
| `CONTRACT_CHECK_FAIL` | F | Confirm that the partner contract covers store queries. |
| `USER_NOT_EXIST` | F | Verify the authenticated or delegated account. |
| `ACCESS_DENIED` | F | Verify the caller's permission to read the target store. |
| `PROCESS_FAIL` | F | Review the request context and contact support if the failure persists. |
