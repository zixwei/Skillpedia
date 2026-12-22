# Incoming funds webhook

See [payloads.schema.json](payloads.schema.json) for the notification payload (root) and acknowledgment (`#/$defs/response`).

## Overview

WorldFirst sends this notification when funds are added to the integrator's WorldFirst account.

**This is an inbound webhook from WorldFirst.** Implement an HTTP endpoint to receive and acknowledge it.

## Official documentation

- [notifyVostro official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_vostro)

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

### PayerBankAccount object

| Field | Type | Description |
| --- | --- | --- |
| `payerBankAccountNo` | String | Payer bank account number |
| `payerBankName` | String | Payer Bank Name |

### BeneficiaryBankAccount object

| Field | Type | Description |
| --- | --- | --- |
| `beneficiaryBankAccountNo` | String | Account VA |

### Amount object

| Field | Type | Description |
| --- | --- | --- |
| `currency` | String | ISO-4217 Currency code |
| `value` | Long | Integer atmount |

### Result object (balanceResult)

| Field | Type | Description |
| --- | --- | --- |
| `resultCode` | String | Outcome code |
| `resultStatus` | String | S/F/U |
| `resultMessage` | String | Description of results |

## balanceResult.resultCode

| Outcome code | Value | Result code information | Proposals for action |
| --- | --- | --- | --- |
| SUCCESS | S | Success | It's a good advance. |
| REFUND | S | Refund Success | Refund Success |

## Result.resultCode (response)

| Outcome code | Value | Result code information | Proposals for action |
| --- | --- | --- | --- |
| SUCCESS | S | Success | Confirmation of receipt of notification |
| UNKNOWN_EXCEPTION | U | API failed due to an unknown reason | WorldFirst will try again |

## Retry policy

If integrat does not send a response message to WorldFirst, WorldFirst will retransmit the request notification:

- Total number of retries: 7
- The interval between two repeated requests: 2 minutes, 10 minutes, 10 minutes, 1 hour, 2 hours, 6 hours, 15 hours

## Processing workflow

Follow the [common webhook integration procedure](../../common/README.md#webhook-integration) to verify, durably accept, and sign the acknowledgment. Use `fundingId` to correlate notifications. Process the advance or refund outcome in `balanceResult` and distinguish distinct updates when deduplicating redeliveries.

## Integration

Receive webhook requests at the registered callback path with the target language's HTTP server. Follow [common integration guide](../../common/README.md) to verify the raw request and sign the acknowledgment. Apply this guide's idempotency rule and use the adjacent [JSON Schema](payloads.schema.json) for payloads.
