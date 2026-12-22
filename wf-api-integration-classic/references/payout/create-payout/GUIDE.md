# Create a payout

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Create a payout to a third-party bank card or an Alipay e-wallet. Supported modes include card details, card token, Alipay account details, wallet account, and linked Alipay wallet.

## Official documentation

- [createPayout official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/create_payout)

## Endpoint

`POST /amsin/api/v1/business/fund/createPayout`

## Request headers

| Header | Required | Description |
| --- | --- | --- |
| `Client-Id` | Yes | WorldFirst client identifier |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<base64>` |
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Request-Time` | Yes | ISO 8601, e.g. `2019-04-04T12:08:56+08:00` |
| `Connected-AccountId` | Conditional | Required while the platform's client operates a business account |

## Request rules

- Set the currency on both `transferFromDetail.transferFromAmount` and `transferToDetail.transferToAmount`. Set an integer minor-unit `value` on exactly one of them. Omit the value on the side that WorldFirst calculates.
- Set `businessSceneCode` when the receiving currency is `CNY`.
- Use the beneficiary template and the official endpoint reference for country- and route-specific fields, including the purpose code and bank or wallet details.

## Receiving modes

Select one `transferToDetail.transferToMethod.paymentMethodType`.

| Mode | `paymentMethodId` | `paymentMethodMetaData` |
| --- | --- | --- |
| `BANK_ACCOUNT_DETAIL` | — | JSON-encoded bank account or card details. Include `bankAccountNo` and the fields required by the destination. |
| `BENEFICIARY_TOKEN` | Beneficiary token from `bindBeneficiary` | — |
| `ALIPAY_CN_DETAIL` | — | JSON-encoded Alipay metadata. Use the string `"{}"` when no additional metadata is required. |
| `REFERENCE_ALIPAY_CN` | Linked wallet's `referenceCustomerId` | — |
| `WALLET_ACCOUNT_DETAIL` | Wallet account ID when required by the route | JSON-encoded wallet details using the fields required by the wallet provider. |

Send `paymentMethodMetaData` as a JSON **string**, for example `"{}"` or `JSON.stringify(details)`. See [payout field reference](../field-reference.md#transfertomethod-object) for the field definitions. The schema's `contentSchema` describes the decoded metadata. Parse and validate it separately if the JSON Schema validator does not inspect string content.

## Cross-currency payout workflow

Call [consultPayout](../consult-payout/GUIDE.md), read `transferToDetail.transferQuote.quoteId` from the response, and pass it at the same path in the create request. Use an unexpired quote.

## Result handling

| Result | Handling |
| --- | --- |
| `S` with `PROCESSING` | The payout was created and is processing. Use [inquiryPayout](../inquiry-payout/GUIDE.md) or the result webhook for the final outcome. |
| `F` | Handle the failure code. For `REPEAT_REQ_INCONSISTENT`, reconcile the original payout by `transferRequestId`. A new ID creates a separate payout. |
| `U` | The outcome is unknown. Query by the original `transferRequestId`. If the endpoint permits a retry, reuse the same ID and identical payload. |

Common `F` codes include `PARAM_ILLEGAL`, `PROCESS_FAIL`, `INVALID_SIGNATURE`, `CARD_INFO_NOT_MATCH`, `BALANCE_NOT_ENOUGH`, `AMOUNT_EXCEED_LIMIT`, `AVAILABLE_QUOTA_NOT_ENOUGH`, `QUOTE_EXPIRED`, and `REPEAT_REQ_INCONSISTENT`. Common `U` codes include `UNKNOWN_EXCEPTION`, `REQUEST_TRAFFIC_EXCEED_LIMIT`, and `FEE_EXCEPTION`. Follow the official endpoint's troubleshooting instructions for the returned code.

## Integration

Follow the [common integration guide](../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
