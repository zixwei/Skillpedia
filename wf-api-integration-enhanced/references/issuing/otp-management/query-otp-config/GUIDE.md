# Query OTP config

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Check whether 3DS one-time password (OTP) notifications for the account's cards are delivered through the API. `otpApiNotifyPreference` is `ON` to receive notifications or `OFF` to disable them. The setting applies to the **account**. The endpoint takes **no request parameters** and the request body is `{}`.

## Official documentation

- [query_otp_config official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/query_otp_config)
- Embrace value (`OtpApiNotifyPreference`) see this module [README](../README.md)

## Endpoint

`POST /api/open/v1/issuing/cards/queryOtpConfig`

## Request headers

Use the [headers for the application’s authentication mode](../../../common/README.md#http-requests-and-authentication).

## Request parameters

None. Request for `{}` .

### Request example

```json
{}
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
  "otpApiNotifyPreference": "OFF"
}
```

## Error codes

| Result code | Result status | Description | Troubleshooting |
| --- | --- | --- | --- |
| `SUCCESS` | S | Query succeeded | - |
| `USER_NOT_EXIST` | F | User does not exist | Try again using the correct user information |
| `BUDGET_NOT_FOUND` | F | Budget account does not exist | Check whether the `id` is correct |
| `CONTRACT_CHECK_FAIL` | F | Agreement validation failed | Contact WorldFirst to support contract confirmation status retry |
| `PARAM_ILLEGAL` | F | Invalid parameters | Check whether the request field meets this norm |
| `AUTHORIZATION_NOT_EXIST` | F | Authorization does not exist | Confirm `account-id` / `access-token` valid post-testing of the delegation of authority |
| `PROCESS_FAIL` | F | Generic business failure | **Don't try again.**, Contact WorldFirst support |
| `UNKNOWN_EXCEPTION` | U | Unknown error | Try again later. If the problem continues to be connected WorldFirst supports |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
