# Create a Charge

Initiate an asynchronous debit against a merchant's WorldFirst balance. This operation is available to approved platform partners.

## Official documentation

- [Create a Charge](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_charge.md)

## Endpoint

`POST /api/open/v1/charges/create`

## Authentication

Follow the [Enhanced authentication guide](../../../common/README.md#http-requests-and-authentication) for API key or RSA authentication. `account-id` is unsupported for this module. `access-token` is optional. Verify that the partner has authorization to charge the `sourceAccountId`.

## Request and response

The [JSON Schema](payloads.schema.json) defines the request and the response at `#/$defs/response`.

- Send a stable, unique `requestId` for each new charge. Reuse the same request ID and identical payload when the documented retry policy permits a retry.
- Provide the `chargeAmount` currency and integer value in minor units, and select the applicable `chargeCategory`.
- An accepted charge begins in `PROCESSING`. Store the charge `id` and use [Query a Charge](../query-a-charge/GUIDE.md) to confirm `SUCCESS` or `FAILED`.
- If a request reports inconsistent parameters for an existing ID, reconcile the original debit before any further submission.

## Request example

```json
{
  "requestId": "charge-example-01",
  "sourceAccountId": "2088000000000001",
  "chargeAmount": {
    "currency": "USD",
    "value": 1250
  },
  "chargeCategory": "PLATFORM_FEE"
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
  "id": "charge_example_01",
  "status": "PROCESSING"
}
```

## Result handling

Handle [API results](../../../common/README.md#api-results) separately from HTTP and authentication failures.

| Result code | Status | Handling |
| --- | --- | --- |
| `PARAM_ILLEGAL` | F | Check the amount, currency and category. |
| `USER_NO_PERMISSION` | F | Verify authorization to debit the merchant account. |
| `ACCOUNT_NOT_EXIST` | F | Verify the source account. |
| `USER_STATUS_ABNORMAL` | F | Check the source account lifecycle state. |
| `UN_SUPPORT_BUSINESS` | F | Confirm the currency and charge category are enabled. |
| `INCONSISTENT_REPEATED_REQUEST` | F | Reconcile the existing charge. Use a new ID only for a separate intended charge. |
| `PROCESS_FAIL` | F | Contact support if the failure persists. |
