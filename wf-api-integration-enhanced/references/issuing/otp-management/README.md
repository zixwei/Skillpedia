# OTP Management

This module reads and updates whether the account receives 3DS one-time password (OTP) notifications through API. The OTP notification setting applies at **Account dimensions** and affects all cards in the account.

When API delivery is disabled, WorldFirst uses the existing OTP delivery channel. Before enabling `ON`, verify that the registered receiver can authenticate, durably accept, and process a test OTP notification within the 3DS time window. Query the effective setting after the update.

## Official documentation

- [query_otp_config](https://docs.worldfirst.com/wfdocs/api-sdk/query_otp_config) | [update_otp_config](https://docs.worldfirst.com/wfdocs/api-sdk/update_otp_config)

## Endpoints

| Operation | Directory | Description | HTTP endpoint |
| --- | --- | --- | --- |
| Query Configuration OTP | `query-otp-config/GUIDE.md` | Query whether the 3DS OTP notification is delivered through API (no parameters requested) | `POST /api/open/v1/issuing/cards/queryOtpConfig` |
| Update Configuration OTP | `update-otp-config/GUIDE.md` | Open or close through API Receive 3DS OTP notifications | `POST /api/open/v1/issuing/cards/updateOtpConfig` |

> This module interface directory is `issuing/otp-management`, but URL prefix to `/api/open/v1/issuing/cards/` for two interfaces, and this table Endpoint is used to spell the path.

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

## Implementation notes

### query_otp_config

- **No requested parameter**, request is `{}`. `QueryOtpConfigRequest` No business field, reserved only for uniform call patterns and subsequent extensions
- Response only `result` and `otpApiNotifyPreference` fields, no pagination, no list
- It is recommended that a query be made on its own after application of start-up or configuration changes, and whether to enable OTP notification of receiving endpoints according to return value

### update_otp_config

- `otpApiNotifyPreference` required, accept only `ON` / `OFF`, other values return `PARAM_ILLEGAL`
- Response **Include only `result`**, non-reflection configuration value. `resultStatus=S` indicates success in updating, with the effective value being `query_otp_config`
- This interface updates the configuration overlay, repeats the same value without side effects, **No need `requestId`**
- Configure is valid for account dimensions globally, changes affect all 3DS authentication links under the account, and it is recommended that this be done and recorded in the change window
- `PROCESS_FAIL` Not retry, need to contact WorldFirst support. `UNKNOWN_EXCEPTION` (`resultStatus=U`) may retry at a later stage, and must check confirmation after retry

## Enumerations

### OtpApiNotifyPreference OTP API notification switch)

| Value | Description |
| --- | --- |
| `ON` | Receive 3DS OTP notifications through API |
| `OFF` | No pass API Receive 3DS OTP notifications |

## Module-specific error codes

OTP operations use these shared or existing module result codes: `SUCCESS`, `USER_NOT_EXIST`, `CONTRACT_CHECK_FAIL`, `PARAM_ILLEGAL`, `AUTHORIZATION_NOT_EXIST`, `PROCESS_FAIL`, `UNKNOWN_EXCEPTION`, and `BUDGET_NOT_FOUND`.
