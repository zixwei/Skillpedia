# Query balance

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Query current merchant balances by currency. Filter by currency and balance type, including `NORMAL_BALANCE`, `SAME_NAME_TOP_UP_BALANCE`, and `BUDGET_BALANCE`.

## Official documentation

- [Query Account Balance](https://docs.worldfirst.com/wfdocs/api-sdk/query_account_balance.md)

## Endpoint

`POST /api/open/v1/balances/query`

## Request headers

Use the [headers for the application’s authentication mode](../../../common/README.md#http-requests-and-authentication).

## Request parameters

### Description of balance type

| Value | Description |
| --- | --- |
| `NORMAL_BALANCE` | Normal Balance (Default) |
| `SAME_NAME_TOP_UP_BALANCE` | Fill balance of the same name |
| `BUDGET_BALANCE` | Budget balance (to be supplemented budgetAccountId) |

### Request example

```json
{
  "currencies": ["USD", "CNY"],
  "balanceTypes": ["NORMAL_BALANCE", "BUDGET_BALANCE"],
  "budgetAccountId": "budget_account_001"
}
```

## Response parameters

### BalanceItem object

| Field | Type | Description |
| --- | --- | --- |
| `currency` | string | ISO 4217 currency code |
| `balanceType` | string | Balance type (`NORMAL_BALANCE` / `SAME_NAME_TOP_UP_BALANCE` / `BUDGET_BALANCE`) |
| `availableAmount` | Amount | Available balance |
| `frozenAmount` | Amount | Freezing of balance |

### Amount object

| Field | Type | Description |
| --- | --- | --- |
| `currency` | string | Currency code |
| `value` | integer | Amount value, MINOR CURRENcy unit (e.g. USD 100.00  value = 10000) |

### Response example

```json
{
  "result": {
    "resultStatus": "S",
    "resultCode": "SUCCESS",
    "resultMessage": "success"
  },
  "balances": [
    {
      "currency": "USD",
      "balanceType": "NORMAL_BALANCE",
      "availableAmount": {
        "currency": "USD",
        "value": 1000000
      },
      "frozenAmount": {
        "currency": "USD",
        "value": 50000
      }
    },
    {
      "currency": "CNY",
      "balanceType": "NORMAL_BALANCE",
      "availableAmount": {
        "currency": "CNY",
        "value": 5000000
      },
      "frozenAmount": {
        "currency": "CNY",
        "value": 0
      }
    }
  ]
}
```

## Error codes

| Result code | Result status | Description |
| --- | --- | --- |
| `SUCCESS` | S | Call successfully |
| `PARAM_ILLEGAL` | F | Parameter is illegal, cannot be retryed |
| `ACCOUNT_NOT_EXIST` | F | An account does not exist, cannot be retryed |
| `CONTRACT_CHECK_FAIL` | F | Contract check failed, not retry |
| `AUTHORIZATION_NOT_EXIST` | F | Authorization does not exist. You cannot try again. |
| `USER_NOT_EXIST` | F | The user does not exist, cannot be retryed |
| `UNKNOWN_EXCEPTION` | U | Unknown error, retry |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
