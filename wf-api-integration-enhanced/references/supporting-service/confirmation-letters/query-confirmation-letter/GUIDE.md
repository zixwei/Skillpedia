# Query a confirmation letter

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Query the status and result of a confirmation letter download task. When it reaches `SUCCESS`, the response includes a pre-signed download URL and its expiration time.

## Official documentation

- [Query a Confirmation Letter official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_confirmation_letter)

## Endpoint

`POST /api/open/v1/confirmationLetters/query`

## Request headers

Use the [headers for the application’s authentication mode](../../../common/README.md#http-requests-and-authentication).

## Request parameters

### Request example

```json
{
  "id": "f18d0117-095a-4782-a9f1-eeb16c3b****"
}
```

## Response parameters

### Example of response (SUCCESS)

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "f18d0117-095a-4782-a9f1-eeb16c3b****",
  "status": "SUCCESS",
  "downloadUrl": "https://example.com/files/****1234.pdf",
  "downloadUrlExpiresAt": "2026-04-28T12:08:56+08:00",
  "createdAt": "2026-04-27T12:08:56+08:00"
}
```

### Example of response (PROCESSING)

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "f18d0117-095a-4782-a9f1-eeb16c3b****",
  "status": "PROCESSING",
  "createdAt": "2026-04-27T12:08:56+08:00"
}
```

### Example of response (FAIL)

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "f18d0117-095a-4782-a9f1-eeb16c3b****",
  "status": "FAIL",
  "failureCode": "STATEMENT_NOT_FOUND",
  "failureMessage": "The specified statement does not exist.",
  "createdAt": "2026-04-27T12:08:56+08:00"
}
```

## Error codes

| Result code | Result status | Result message | Troubleshooting |
| --- | --- | --- | --- |
| `SUCCESS` | S | success | — |
| `PROCESS_FAIL` | F | A general business failure occurred. Do not retry. | The query cannot be completed, please verify whether the valid task identifier returned by `id` is based on the Create a Consultation Letter |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
