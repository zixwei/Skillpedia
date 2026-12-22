# Delete a cardholder

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Permanently delete a cardholder who has no linked cards. The deletion is irreversible. The response contains only the result, and `resultStatus=S` confirms success.

## Official documentation

- [delete_a_cardholder official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/delete_a_cardholder)

## Endpoint

`POST /api/open/v1/issuing/cardholders/delete`

## Request headers

Use the [headers for the application’s authentication mode](../../../common/README.md#http-requests-and-authentication).

## Request parameters

### Request example

```json
{
  "id": "ch_abc123xyz"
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
| `SUCCESS` | S | Deletion succeeded | The cardholder was deleted |
| `PARAM_ILLEGAL` | F | Invalid parameters | Confirmed `id` already loaded and formatted correctly |
| `CARDHOLDER_NOT_EXIST` | F | Cardholder not found | Check the ID or use the list endpoint to confirm whether the cardholder was deleted |
| `CARDHOLDER_HAS_ASSOCIATED_CARD` | F | cardholder still has a card connection, cannot be deleted | Cancel or untie all the card in the name of the cardholder, and try to delete it again. |
| `AUTHORIZATION_NOT_EXIST` | F | Authorization does not exist | Confirm `account-id` / `access-token` validity of authorization relationship before retry |
| `USER_NOT_EXIST` | F | User does not exist | Try again using the correct user information |
| `UNKNOWN_EXCEPTION` | F | Unknown error | **Query a cardholder to confirm whether deletion is effective or not before deciding whether to try again**. If the problem continues to be connected WorldFirst supports |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
