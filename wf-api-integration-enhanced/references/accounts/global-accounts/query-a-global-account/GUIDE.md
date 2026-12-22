# Query a global account

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Get the details of one global account by its unique ID, including status, bank information, and receiving capabilities.

## Official documentation

- [query_a_global_account official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_global_account)

## Endpoint

`POST /api/open/v1/globalAccounts/query`

## Request headers

Use the [headers for the application’s authentication mode](../../../common/README.md#http-requests-and-authentication).

## Request parameters

### Request example

```json
{
  "id": "2026032519121000470000009473"
}
```

## Response parameters

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "2026032519121000470000009473",
  "accountName": "Sandbox Business",
  "nickName": "USD in US for Subsidiary Company ABC",
  "accountType": "CHECKING",
  "status": "ACTIVE",
  "accountNumber": "8484346726",
  "iban": "IVAJPNIUM201000002",
  "swiftCode": "CMFGUS33",
  "institution": {
    "bankAddress": "",
    "branchCode": "",
    "bankName": "Example Bank Ltd",
    "bankRegion": "US"
  },
  "requiredFeatures": [
    { "currency": "USD", "paymentType": "LOCAL" }
  ],
  "supportedFeatures": [
    {
      "type": "RECEIVING",
      "currency": "USD",
      "paymentNetwork": "ACH",
      "routingCodes": [{ "type": "ACH", "value": "026073150" }],
      "paymentType": "LOCAL"
    }
  ],
  "createdAt": "2026-03-30T12:08:56+08:00"
}
```

> Object structure (Institution, SupportedFeature, RoutingCode) is the same as the new_a_global_account, for details in [create_a_global_account GUIDE](../create-a-global-account/GUIDE.md).

## Error codes

| Result code | Result status | Description | Troubleshooting |
| --- | --- | --- | --- |
| `SUCCESS` | S | Success | — |
| `PARAM_ILLEGAL` | F | Invalid parameters | Check if `id` is a valid account identifier |
| `PERMISSION_DENIED` | F | No Permissions | Verify whether there is authority to execute this operation |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
