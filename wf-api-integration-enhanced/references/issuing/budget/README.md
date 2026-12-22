# Budget

Budget account (Budget Account) is used to transfer and control the credit consumption funds. This module covers the creation of budget account, details and multicurrency balance queries, account lists, cash charges (filled), cash withdrawals (discharges) and daily balance and fund flow queries.

> Single commercial account **Up to 3 budget accounts held**. Once a budget account is created **Do not close**. Only `ACTIVE` status budget accounts are available in cash/disbursements. The only `requestId` must be carried when the cash in cash is a change in money.

## Official documentation

- [create_a_budget](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_budget) | [query_a_budget](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_budget) | [list_budgets](https://docs.worldfirst.com/wfdocs/api-sdk/list_budgets)
- [deposit_to_a_budget](https://docs.worldfirst.com/wfdocs/api-sdk/deposit_to_a_budget) | [withdraw_from_a_budget](https://docs.worldfirst.com/wfdocs/api-sdk/withdraw_from_a_budget) | [list_daily_balances](https://docs.worldfirst.com/wfdocs/api-sdk/list_daily_balances)

## Endpoints

| Operation | Directory | Description | HTTP endpoint |
| --- | --- | --- | --- |
| Create Budget Account | `create-a-budget/GUIDE.md` | Create a budget account to transfer and hold revenue revenue consumption funds | `POST /api/open/v1/issuing/budgets/create` |
| Query budget accounts | `query-a-budget/GUIDE.md` | By ID to query budget account details and multi-currency balances | `POST /api/open/v1/issuing/budgets/query` |
| Query budget account list | `list-budgets/GUIDE.md` | List all budget accounts under the current account (no parameters, no pages) | `POST /api/open/v1/issuing/budgets/list` |
| Transfers to budget accounts | `deposit-to-a-budget/GUIDE.md` | Transfer of funds from source balance accounts to budget accounts | `POST /api/open/v1/issuing/budgets/deposit` |
| Contributions to budget accounts | `withdraw-from-a-budget/GUIDE.md` | Return balance account with budget account | `POST /api/open/v1/issuing/budgets/withdraw` |
| Query daily balance | `list-daily-balances/GUIDE.md` | Query day-end balances by date and funds in/out of that date (cursor transfer) | `POST /api/open/v1/issuing/budgets/listDailyBalance` |

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

## Implementation notes

### create_a_budget

- `requestId` is required and serves as the idempotency key, up to 64 characters. Use a unique value for each create request. Reuse it after network failures to avoid duplicate creation.
- A maximum of 3 budget accounts for individual merchant accounts, exceeding return `BUDGET_ACCOUNT_NUMBER_OVER_LIMIT`. Suggested pre-create `list_budgets` reconciliation
- `name` Optional (max. 50 characters), distributed automatically by the system when not transmitting
- No interface closed/ deleted once budget account is created **Do not close**
- After creation, `status` is `ACTIVE`. A cardholder must wait for KYC review.

### query_a_budget

- `id` required, the budget account identification returned for `create_a_budget`
- `balanceAmounts` Go back to the empty list when `status` is `FAILED` up to one in each currency
- Amount `value` is **minor currency units** integer, converted in currency decimals before display

### list_budgets

- **No requested parameter**, request is `{}`. `ListBudgetsRequest` No business field, reserved only for uniform call patterns and subsequent extensions
- **No Page**: Response only `result` and `items`, none `nextCursor`/ `prevCursor`/ `totalCount`
- `items` Each field corresponds to `query_a_budget` but **Excluding balance** needs to be adjusted `query_a_budget`

### deposit_to_a_budget

- `requestId`, `id`, `balanceType`, `amount` are required. `amount.value` shall be greater than 0
- `balanceType` is an entry **Source** balance account type: `NORMAL_BALANCE` (General balance, i.e., the power vendor balance, default), `SAME_NAME_TOP_UP_BALANCE` (Same name for the balance)
- Only `ACTIVE` budget accounts are available, otherwise return `BUDGET_ACCOUNT_STATUS_INACTIVE`. Source accounts are under-funded to return `BALANCE_NOT_ENOUGH`
- For deposits and withdrawals, `U` means the outcome is unknown. If retrying the same movement, reuse the original `requestId` and identical payload, for at most three retries after the first request. If the outcome is still unknown, contact WorldFirst support with the original ID and timestamp.
- For `REPEAT_REQ_INCONSISTENT`, reconcile the original movement first. A new `requestId` is reserved for a separately intended movement after reconciliation. For `PROCESS_FAIL`, do not retry. See the [official result rules](https://docs.worldfirst.com/wfdocs/api-sdk/result).
- Integrating recommendations: `query_a_budget` can support reconciliation of balances, but changes in balances do not alone prove a successful operation, and do not make checking of balances an official pre-test step.

### withdraw_from_a_budget

- `requestId`, `id`, `amount` are required. `amount.value` must be greater than 0 and the currency must be consistent with the paid-out budget account
- Only `ACTIVE` budget accounts may be financed. Insufficient balance available in budget accounts returns `BALANCE_NOT_ENOUGH`
- Refund balance account for all cash funds if the response is not recognizable `balanceType` (only in gold)
- For financial writes, follow `deposit_to_a_budget` for idempotency and handling unknown results.

### list_daily_balances

- `startDate`, `endDate` required, format `yyyy-MM-dd` (client local time zone), **Intersection not exceeding 31 days**, exceeding return `PARAM_ILLEGAL`
- `budgetId` Optional (not returning all budget accounts). `currencies` Optional (ISO 4217 letters, maximum 10)
- `limit` Value range 1-100, default when omitted 20
- Response list field name **`dailyBalances`** (not `items`). pagination end with **`nextCursor` Missing**
- Each recorded `endOfDayBalance` / `dailyFundInAmount` / `dailyFundOutAmount` is a `Amount` object

## Enumerations

### BudgetStatus (budget account status)

| Value | Description |
| --- | --- |
| `ACTIVE` | Account activated and functional. Non-final status |
| `FAILED` | Account creation failed. final status |

### BalanceType (case account type)

Type of account for `deposit_to_a_budget` specified source balance (requests and responses are recognizable).

| Value | Description |
| --- | --- |
| `NORMAL_BALANCE` | Normal Balance Account (Mercor Balance), Default Type |
| `SAME_NAME_TOP_UP_BALANCE` | Recharge balance account with the same name, transferred from bank account to fund |

## Module-specific error codes

The following result codes are specific to budget operations. This module also uses common codes such as `USER_NOT_EXIST`, `AUTHORIZATION_NOT_EXIST`, `CONTRACT_CHECK_FAIL`, `REPEAT_REQ_INCONSISTENT`, `PARAM_ILLEGAL`, `PROCESS_FAIL`, `UNKNOWN_EXCEPTION`, `BALANCE_NOT_ENOUGH`, `USER_NO_PERMISSION`, and `SYSTEM_ERROR`.

| Result code | Result status | Operations | Description |
| --- | --- | --- | --- |
| `BUDGET_ACCOUNT_NUMBER_OVER_LIMIT` | F | create | The budget account limit is three. Use an existing budget |
| `BUDGET_NOT_FOUND` | F | query / deposit / withdraw | Budget account not found. Check `id` |
| `BUDGET_ACCOUNT_STATUS_INACTIVE` | F | deposit / withdraw | The budget account must be `ACTIVE` |
