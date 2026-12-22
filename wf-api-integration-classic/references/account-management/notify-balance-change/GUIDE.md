# Balance change webhook

See [payloads.schema.json](payloads.schema.json) for the notification payload (root) and acknowledgment (`#/$defs/response`).

## Overview

WorldFirst calls this endpoint to notify the integrator of all ledger changes when a transaction affects the integrator's WorldFirst balance account.

**This is an inbound webhook from WorldFirst.** Implement an HTTP endpoint to receive and acknowledge it.

## Official documentation

- [notifyBalanceChange official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_balance_change)

## Endpoint

`POST {callback URL from integrator}`

## Request headers

| Header | Required | Description |
| --- | --- | --- |
| `Client-Id` | Yes | WorldFirst client identifier |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Request-Time` | Yes | ISO 8601 |

## Inbound request parameters

### BalanceChangeLog object

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `balanceChangeTime` | String | Yes | Time of change in account balance, ISO 8601 format |
| `accountNo` | String | Yes | Only account defined by WorldFirst ID, max 32 characters |
| `balanceType` | String | No | Balance type, take value as explained below, default `NORMAL_BALANCE` |
| `accountingBizNo` | String | Yes | WorldFirst Status |
| `transactionAmount` | Amount | Yes | (positive and negative are accounted for) |
| `accountBalance` | Amount | Yes | Real-time account balances after transfer |
| `transactionType` | String | Yes | Transaction type, take value as explained below |
| `transactionId` | String | Conditional | WorldFirst defined transactions only ID with a maximum 64 characters. Required when transactionType is TRANSFER/TRANSFER_REFUND/WITHDRAWAL/WITHDRAWAL_REFUND |
| `extTransactionId` | String | No | The only transaction ID defined by integrator, with a maximum 256 characters |
| `beneficiaryName` | String | No | beneficiary name (masked), max. 128 |
| `beneficiaryAccountNo` | String | No | beneficiary WorldFirst account (masked), max. 64 characters |
| `remarks` | String | No | Transfer attachment, max. 512 characters |

### balanceType values

| Value | Description |
| --- | --- |
| `NORMAL_BALANCE` | Normal Balance Type (i.e. Electric Balance Type), Default value |
| `SAME_NAME_TOP_UP_BALANCE` | Type of punctuated balance |
| `BUDGET_BALANCE` | Type of budget account balance |

### transactionType values

| Value | Description |
| --- | --- |
| `TRANSFER` | Transfers |
| `TRANSFER_REFUND` | Transfer |
| `WITHDRAWAL` | Withdrawal |
| `WITHDRAWAL_REFUND` | Refund |
| `COLLECTION` | Collections |
| `COLLECTION_REFUND` | Collections |
| `CONVERSION` | Exchange |
| `CONVERSION_DEAL` | Exchange |
| `CHARGE` | Deduction of fees |
| `CHARGE_REFUND` | Refund of a fee or charge |
| `DEDUCTION` | Deductions |
| `FUND_COLLECTION` | Collection of funds |

### Amount object

| Field | Type | Description |
| --- | --- | --- |
| `currency` | String | ISO-4217 Currency code |
| `value` | Long | Integer atmount |

## Response parameter (integator returns to WorldFirst)

### Result object

| Field | Type | Description |
| --- | --- | --- |
| `resultCode` | String | Outcome code |
| `resultStatus` | String | S/F/U |
| `resultMessage` | String | Description of results |

## Result.resultCode (response)

| Outcome code | Value | Result code information | Proposals for action |
| --- | --- | --- | --- |
| SUCCESS | S | Success | Confirmation of receipt of notification |
| UNKNOWN_EXCEPTION | U | API failed due to unknown reasons | WorldFirst will try again |
| SYSTEM_ERROR | F | System error | Do not try again. Contact WorldFirst technical support. |

## Retry policy

If integrat does not send a response message to WorldFirst, WorldFirst will retransmit the request notification:

- Total number of retries: 7
- The interval between two repeated requests: 2 minutes, 10 minutes, 10 minutes, 1 hour, 2 hours, 6 hours, 15 hours

## Processing workflow

Follow the [common webhook integration procedure](../../common/README.md#webhook-integration) to verify, durably accept, and sign the acknowledgment. Deduplicate by `notifySequence`. Process each entry in `balanceChangeLogs` from the accepted event.

## Integration

Receive webhook requests at the registered callback path with the target language's HTTP server. Follow [common integration guide](../../common/README.md) to verify the raw request and sign the acknowledgment. Apply this guide's idempotency rule and use the adjacent [JSON Schema](payloads.schema.json) for payloads.
