# Query a beneficiary template

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Get the beneficiary field template for the specified region, currency, and account type. Use it to determine which fields are required and how to validate them when creating a beneficiary.

## Official documentation

- [query_beneficiary_template official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/query_beneficiary_template)

## Endpoint

`POST /api/open/v1/beneficiaries/queryTemplate`

## Request parameters

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `region` | string | Yes | ISO 3166-1 alpha-2 country or region code |
| `currency` | string | Yes | ISO 4217 currency code |
| `accountType` | string | Yes | `BANK_ACCOUNT` or `DIGITAL_WALLET` |
| `entityType` | string | Yes | `COMPANY` or `PERSONAL` |
| `relationType` | string | Yes | `SAME_NAME`, `THIRD_PARTY`, or `RELATED_MERCHANT` |
| `paymentType` | string | No | `LOCAL` or `CROSS`. Omit to retrieve the merged template. |
| `walletBrandName` | string | Conditional | Required when querying a specific digital wallet brand. |

### Request example

```json
{
  "region": "US",
  "currency": "USD",
  "accountType": "BANK_ACCOUNT",
  "entityType": "COMPANY",
  "relationType": "THIRD_PARTY",
  "paymentType": "LOCAL"
}
```

## Response parameters

### BeneficiaryTemplate fields

| Field | Type | Description |
| --- | --- | --- |
| `fields` | array[TemplateField] | Field list, up to 20 fields per template |
| `walletBrandName` | string | Wallet brand name, `accountType` returns when `DIGITAL_WALLET`, see [WalletBrandName](https://docs.worldfirst.com/wfdocs/api-sdk/beneficiaries_overview) |

### TemplateField fields

| Field | Type | Description |
| --- | --- | --- |
| `fieldName` | string | Field Name |
| `fieldDescription` | string | Field description |
| `required` | string | Whether to required: `Y` = required, `N` = selected |
| `restrictionType` | string | Limit type: `PATTERN_RESTRICTION` (Regular), `OPTIONS_RESTRICTION` (Import) |
| `restrictionMsg` | string | Restrict Hint Information |
| `restrictionRegex` | string | Regular Expression (returned when `restrictionType` is `PATTERN_RESTRICTION`) |
| `restrictionOptions` | array[TemplateOption] | Option Seting List (returned when `restrictionType` is `OPTIONS_RESTRICTION`) |

### TemplateOption fields

| Field | Type | Description |
| --- | --- | --- |
| `optionName` | string | Option Name |
| `optionValue` | string | Options value |

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "templates": [
    {
      "fields": [
        {
          "fieldName": "bankAccountName",
          "fieldDescription": "Beneficiary account name",
          "required": "Y",
          "restrictionType": "PATTERN_RESTRICTION",
          "restrictionMsg": "Only English letters, numbers, and special characters are supported. Max 70 characters.",
          "restrictionRegex": "^[A-Za-z0-9/() .,-?:'+&@]{0,70}$"
        },
        {
          "fieldName": "accountType",
          "fieldDescription": "Account Type",
          "required": "Y",
          "restrictionType": "OPTIONS_RESTRICTION",
          "restrictionMsg": "Please fill out this required field",
          "restrictionOptions": [
            { "optionName": "BANK_ACCOUNT", "optionValue": "BANK_ACCOUNT" },
            { "optionName": "DIGITAL_WALLET", "optionValue": "DIGITAL_WALLET" }
          ]
        }
      ]
    }
  ]
}
```

## Error codes

| Result code | Result status | Description | Troubleshooting |
| --- | --- | --- | --- |
| `SUCCESS` | S | Success | — |
| `PARAM_ILLEGAL` | F | Invalid parameters | Check `region`, `currency`, `accountType`, `entityType`, and `relationType`. Provide `walletBrandName` when looking up a specific digital wallet. |
| `UN_SUPPORT_BUSINESS` | F | Not supported | Retry after confirming parameter values in support range |
| `USER_NOT_EXIST` | F | User does not exist | Retry using a valid user voucher |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
