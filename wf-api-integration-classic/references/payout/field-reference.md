# Payout field reference

## Amount object

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `currency` | String | **Yes** | ISO-4217 currency code, e.g. `USD`, `CNY` |
| `value` | **Long** | Conditional | Amount in smallest currency unit (INTEGER). See [WorldFirst Amount Usage Specification](https://developers.worldfirst.com.cn/docs/alipay-worldfirst/worldfirst_enterprise_solution_zh/amount_usage).<br>• 2-decimal currencies (USD/CNY/EUR/GBP/HKD/SGD/AUD/CAD/etc): `value = face_amount × 100`<br>• 0-decimal currencies (JPY/KRW/VND/CLP): `value = face_amount × 1` |

---

## TransferFromDetail object

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `transferFromAmount` | Amount | **Yes** | Payer amount. **Must specify `currency`** to determine deduction currency. |
| `transferFromMethod` | TransferFromMethod | No | Payer transfer method (returned in response) |

### TransferFromMethod object

| Field | Type | Description |
| --- | --- | --- |
| `customerId` | String | Customer ID |
| `paymentMethodType` | String | Payment method type, e.g. `BALANCE` |

---

## TransferToDetail object

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `transferToAmount` | Amount | **Yes** | Payee amount |
| `transferToMethod` | TransferToMethod | **Yes** | Transfer method |
| `transferQuote` | TransferQuote | No | Quote info (pass `quoteId` for cross-currency) |
| `purposeCode` | String | **Yes** | Transaction purpose code, default `GDS` |
| `transferNotifyUrl` | String | No | Async notification callback URL |
| `feeAmount` | Amount | No | Fee amount (returned in response) |

---

## TransferToMethod object

Use the [receiving modes table](create-payout/GUIDE.md#receiving-modes) to choose `paymentMethodType`, `paymentMethodId`, and `paymentMethodMetaData`. The metadata is a JSON-encoded string. Validate the decoded object using the appropriate bank or wallet fields.

---

## PaymentMethodMetaData object (card detail mode)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bankAccountName` | String | Conditional | Account name (English) |
| `bankAccountNo` | String | **Yes** | Bank account number or card number |
| `bankName` | String | Conditional | Bank name (English) |
| `bankBIC` | String | Conditional | Bank BIC/SWIFT code (cross-border required) |
| `bankAccountIBAN` | String | Conditional | IBAN (required for some European countries) |
| `routingNumber` | String | Conditional | Routing number (required for US, etc.) |
| `beneficiaryAddress` | String | Conditional | Beneficiary address |
| `bankCountryCode` | String | Conditional | Beneficiary country code (ISO-3166, 2-letter) |
| `beneficiaryPhone` | String | Conditional | Beneficiary phone |
| `bankBranchCode` | String | Conditional | Bank branch code |
| `bankLocalName` | String | Conditional | Bank name (local language) |
| `bankAccountLocalName` | String | Conditional | Account name (local language) |
| `beneficiaryType` | String | No | `THIRD_PARTY_PERSONAL_BANK_ACCOUNT` / `THIRD_PARTY_COMPANY_BANK_ACCOUNT` / `SAME_NAME_BANK_ACCOUNT` |

---

## Wallet account metadata

For `WALLET_ACCOUNT_DETAIL`, the wallet route determines the required fields. The decoded JSON can include `walletAccountNo`, `walletBrandName`, `walletCountryCode`, `walletFullName` or `walletFirstName` and `walletLastName`, and `beneficiaryType`. Check the selected wallet provider and the [Classic release notes](https://developers.worldfirst.com.cn/docs/alipay-worldfirst/worldfirst_enterprise_solution_zh/release_notes) for supported fields.

---

## TransferQuote object

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `quoteId` | String | Conditional | Quote ID (pass in request for cross-currency) |
| `quoteCurrencyPair` | String | No | Currency pair, e.g. `USD/CNY` (returned in response) |
| `quotePrice` | String | No | Exchange rate (returned in response) |
| `quoteStartTime` | String | No | Quote start time, ISO 8601 (returned in response) |
| `quoteExpiryTime` | String | No | Quote expiry time, ISO 8601 (returned in response) |

---

## TransferResult object (inquiryPayout response)

| Field | Type | Description |
| --- | --- | --- |
| `resultStatus` | String | `S` — success or processing; `F` — failed; `U` — retryable |
| `resultCode` | String | `SUCCESS` / `PROCESSING` / error code |
| `resultMessage` | String | Result description |

> **Two-level result distinction**:
> - `result.resultStatus=S` → API call succeeded, check `transferResult`
> - `transferResult.resultCode=SUCCESS` → Transfer completed
> - `transferResult.resultCode=PROCESSING` → Still processing, continue polling
> - `transferResult.resultStatus=F` → Transfer failed

---

## Key constraints

1. **transferFromDetail is required**: Must specify `transferFromAmount.currency` to tell WorldFirst which currency to deduct
2. **value mutual exclusion**: `transferFromAmount.value` and `transferToAmount.value` cannot both be specified — pick one
3. **When specifying payee amount**: `transferFromAmount` passes `currency` and omits `value`; WorldFirst calculates payer deduction
4. **When specifying payer amount**: `transferToAmount` passes `currency` and omits `value`; WorldFirst calculates payee receipt
5. **CNY requires businessSceneCode**: When `transferToAmount.currency=CNY`, must pass `businessSceneCode`
6. **Cross-currency payout requires consultPayout**: Call `consultPayout` first to get `quoteId`, then pass it in `createPayout` via `transferToDetail.transferQuote.quoteId`. Quote has expiry time (`quoteExpiryTime`)
