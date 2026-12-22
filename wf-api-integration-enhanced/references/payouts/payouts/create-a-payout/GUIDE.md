# Create a payout

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Create a payout to the beneficiary's bank account or e-wallet. Supports same-currency and cross-currency payouts.

## Official documentation

- [create_a_payout official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_payout)

## Endpoint

`POST /api/open/v1/payouts/create`

## Request headers

Use the [headers for the application’s authentication mode](../../../common/README.md#http-requests-and-authentication).

## Request parameters

Include both `sourceAmount` and `payoutAmount` with their respective `currency` fields. Set `sourceAmount.value` to fix the amount debited, or `payoutAmount.value` to fix the amount received. Omit the other `value`.

To pay an existing beneficiary, supply `beneficiary.beneficiaryId` or the configured `beneficiary.referenceBeneficiaryId`. For inline beneficiary details, supply `accountType`, `entityType`, and `relationType`, then use the details for that account type.

- For `BANK_ACCOUNT`, supply `beneficiary.region` and `beneficiary.bankDetails`.
- For a digital wallet other than WorldFirst, supply `beneficiary.region` and `beneficiary.walletDetails` with `walletBrandName` and `accountHolderName`.
- For a WorldFirst balance or receiving account, use `DIGITAL_WALLET` with `walletBrandName: WORLDFIRST`, `walletAccountType`, and `accountNumber`. Compare `sourceAmount.currency` with `payoutAmount.currency` before sending the request. They must match for this route.
- For `businessSceneCode: MULTI_ACCOUNT_TRANSFER`, explicitly set `additionalInfo.needMigrateMaterial` to `true` or `false` according to whether CNY settlement materials should be migrated.

For a same-currency payout, omit `transferQuote`. For a cross-currency payout, omit it to use the live rate or pass the unexpired `transferQuote.quoteId` from [Consult a Payout](../consult-a-payout/GUIDE.md) to lock the rate.

### Cross-currency request with a locked rate

```json
{
  "requestId": "CTS123456",
  "businessSceneCode": "THIRD_PARTY_PAYOUT",
  "beneficiary": {
    "accountType": "BANK_ACCOUNT",
    "entityType": "COMPANY",
    "region": "HK",
    "relationType": "THIRD_PARTY",
    "bankDetails": {
      "bankBIC": "HSBCHKHHHKH",
      "accountNumber": "0000000000",
      "accountHolderName": { "fullName": "Example Trading Ltd" }
    }
  },
  "sourceAmount": { "currency": "HKD" },
  "payoutAmount": { "currency": "USD", "value": 10000 },
  "transferQuote": { "quoteId": "12345678910xxx" },
  "purposeCode": "GDS",
  "reference": "pay to xxx"
}
```

## Response parameters

With `result.resultStatus = S` and `result.resultCode = SUCCESS`, the API accepted the request. Use the top-level `status` to track the payout. For `PROCESSING`, retain the returned payout `id` for [Query a Payout](../query-a-payout/GUIDE.md) and correlate it with verified webhook events.

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "20260401xxxxx",
  "status": "PROCESSING",
  "businessSceneCode": "THIRD_PARTY_PAYOUT",
  "payoutAmount": { "currency": "USD", "value": 10000 },
  "feeAmount": { "currency": "USD", "value": 100 },
  "purposeCode": "GDS",
  "reference": "pay to xxx"
}
```

## Error codes

| Result code | Result status | Description | Troubleshooting |
| --- | --- | --- | --- |
| `SUCCESS` | S | Success | — |
| `PARAM_ILLEGAL` | F | Invalid parameters | Correct the parameters before retrying. |
| `PROCESS_FAIL` | F | Business operation failed | Contact WorldFirst support with your `requestId`. |
| `UNKNOWN_EXCEPTION` | U | Outcome unknown | Query using the WorldFirst payout ID when available. If the ID is unavailable, use the reconciliation guidance below. If retrying creation, use the same `requestId` and identical payload. |
| `REPEAT_REQ_INCONSISTENT` | F | Repeated request has different parameters | Reconcile the original request. Use a new `requestId` for a separate payout. |
| `BALANCE_NOT_ENOUGH` | F | Insufficient balance | Ensure the account has sufficient funds |
| `AMOUNT_EXCEED_LIMIT` | F | Amount exceeds the limit | Reduce the payout amount |
| `CURRENCY_NOT_SUPPORTED` | F | Unsupported currency | Check the source and payout currencies. |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.

For an unresolved outcome without a payout ID, [List Payouts](../list-payouts/GUIDE.md) can narrow candidates by creation time and transaction type. The endpoint has no `requestId` filter. Verify the original payout before treating a listed record as a match or making another payment.
