# Upload a file

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Upload a Base64-encoded file to WorldFirst for account opening, KYC or KYB, or other supporting documentation. A successful upload returns a unique file ID for subsequent downloads.

## Official documentation

- [Upload a File official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/upload_a_file)

## Endpoint

`POST /api/open/v1/files/upload`

## Request headers

Use the [headers for the application’s authentication mode](../../../common/README.md#http-requests-and-authentication).

## Request parameters

### Request example

```json
{
  "fileContent": "JVBERi0xLjQKMSAwIG9iago8PA...",
  "fileName": "business_license.pdf"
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
  "id": "20260430_a1b2c3d4****",
  "fileName": "business_license.pdf",
  "createdAt": "2026-04-30T10:30:00+08:00"
}
```

## Error codes

| Result code | Result status | Result message | Troubleshooting |
| --- | --- | --- | --- |
| `SUCCESS` | S | success | — |
| `PARAM_ILLEGAL` | F | fileContent is not valid Base64 encoding. | Check if `fileContent` is valid Base64 encoding |
| `PARAM_ILLEGAL` | F | fileName length exceeds 256 characters. | Shorten `fileName` Retry after |
| `PARAM_ILLEGAL` | F | Unsupported file extension. | Use one of the following extensions: pdf, jpg, jpeg, png |
| `PARAM_ILLEGAL` | F | fileName contains illegal characters. | Remove illegal characters from file names: `, / : * ? " < > \|` (c commas and vertical lines are half angles) |
| `FILE_SIZE_TOO_LARGE` | F | File size is too large. | Ensure original file size does not exceed 7 MB |
| `SYSTEM_ERROR` | F | System error. | Try again using the same arguments |
| `AUTHORIZATION_NOT_EXIST` | F | OAuth not exist. | Validate `account-id` belongs to the current platform vendor |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
