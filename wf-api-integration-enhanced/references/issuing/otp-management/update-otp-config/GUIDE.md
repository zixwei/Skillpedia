# Update OTP config

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Enable or disable API delivery of 3DS one-time password (OTP) notifications. The setting applies to all cards under the **account**. The response returns only the result. Call `query_otp_config` to confirm the effective setting.

Before sending `ON`, verify that the registered receiver is operational and can authenticate, durably accept, and process test OTP notifications within the 3DS time window. Keep OTP values out of diagnostic logs. Use the [webhook integration guide](../../../common/README.md#webhook-verification-and-acknowledgment) for the application's authentication mode.

## Official documentation

- [update_otp_config official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/update_otp_config)
- Embrace value (`OtpApiNotifyPreference`) see this module [README](../README.md)

## Endpoint

`POST /api/open/v1/issuing/cards/updateOtpConfig`

## Request headers

Use the [headers for the application’s authentication mode](../../../common/README.md#http-requests-and-authentication).

## Request parameters

### Request example

```json
{
  "otpApiNotifyPreference": "ON"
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
  }
}
```

## Error codes

| Result code | Result status | Description | Troubleshooting |
| --- | --- | --- | --- |
| `SUCCESS` | S | Configuration update successful | Callable `query_otp_config` to confirm effective value |
| `USER_NOT_EXIST` | F | User does not exist | Try again using the correct user information |
| `CONTRACT_CHECK_FAIL` | F | Agreement validation failed | Contact WorldFirst to support contract confirmation status retry |
| `PARAM_ILLEGAL` | F | Invalid parameters | Check whether `otpApiNotifyPreference` is `ON`/ `OFF` |
| `AUTHORIZATION_NOT_EXIST` | F | Authorization does not exist | Confirm `account-id` / `access-token` valid post-testing of the delegation of authority |
| `PROCESS_FAIL` | F | Generic business failure | **Don't try again.**, Contact WorldFirst support |
| `UNKNOWN_EXCEPTION` | U | Unknown error | Try again later. If the problem continues to be connected WorldFirst supports |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
