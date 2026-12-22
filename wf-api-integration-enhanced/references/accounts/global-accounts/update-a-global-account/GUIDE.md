# Update a global account

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Update a global account's nickname. The account must be `ACTIVE`, and only `nickName` can be changed.

## Official documentation

- [update_a_global_account official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/update_a_global_account)

## Endpoint

`POST /api/open/v1/globalAccounts/update`

## Request headers

Use the [headers for the application’s authentication mode](../../../common/README.md#http-requests-and-authentication).

## Request parameters

### Request example

```json
{
  "id": "2026032519121000470000009473",
  "nickName": "My Updated Global Account"
}
```

## Response parameters

Returns the updated full account information, the field corresponds to the response of query_a_global_account.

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
  "nickName": "My Updated Global Account",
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
| `PARAM_ILLEGAL` | F | Invalid parameters | Check if `id` is valid and `nickName` is empty |
| `ACCOUNT_NOT_EXIST` | F | Account does not exist | Validate the existence of an account to which `id` is directed |
| `ACCOUNT_STATUS_INVALID` | F | Account status not supported | Ensure Account is `ACTIVE` status |
| `ACCOUNT_AUTHORIZATION_REQUIRED` | F | Account not authorized | Contact support team to get authorization |
| `SYSTEM_ERROR` | F | System Error | Retry request, continuing failure please contact support |
| `PERMISSION_DENIED` | F | No Permissions | Verify whether there is authority to execute this operation |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
