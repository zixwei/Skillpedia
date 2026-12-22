# Enhanced API routing

## Quick decision tree

Identify the business operation, then read the corresponding module README. Connected Accounts covers sub-merchant onboarding. If a user says “linked account” (关联账户), clarify the account type before selecting a module. Use Transaction for card transactions and Statement Report for account statements.

```
Integrate with the WorldFirst Enhanced API
        |
        +-- OAuth authorization or token management? --> OAuth2 (authorization/oauth2)
        |       |
        |       +-- Start browser-based OAuth authorization? --> authorize
        |       +-- Exchange an authorization code or refresh token for an access token? --> request_a_token
        |       +-- Revoke an access token? --> revoke_a_token
        |
        +-- Grant or revoke a merchant's permission for business operations? --> Agreements (authorization/agreements)
        |       +-- Grant authorization: create_an_agreement
        |       +-- Cancel authorization: cancel_an_agreement
        |
        +-- Look up the current account or linked marketplace stores? --> Account Information (accounts/account-information)
        |       +-- Get the authenticated or delegated account: query_account_information
        |       +-- Get a linked store by ID: query_a_store
        |       +-- List linked stores: list_stores
        |
        +-- Manage batch payouts? --> Batch Payouts (payouts/batch-payouts)
        |       |
        |       +-- create_a_batch_payout
        |       +-- add_items_to_a_batch_payout
        |       +-- remove_items_from_a_batch_payout
        |       +-- list_batch_payout_items
        |       +-- calculate_a_batch_payout
        |       +-- submit_a_batch_payout
        |       +-- query_a_batch_payout
        |       +-- delete_a_batch_payout
        |       +-- cancel_a_batch_payout
        |
        +-- Manage cards? --> Cards Management (issuing/cards-management)
        |       |
        |       +-- create_a_card
        |       +-- query_a_card
        |       +-- list_cards
        |       +-- query_card_sensitive_info
        |       +-- update_a_card
        |
        +-- List card transactions? --> Transaction (issuing/transactions)
        |       |
        |       +-- list_card_transactions
        |
        +-- Generate or download a report? --> Download Report (reporting/download-report)
        |       |
        |       +-- create_a_report
        |       +-- query_a_report
        |       +-- list_reports
        |
        +-- Handle a request for information (RFI)? --> Request for Information (supporting-service/request-for-information)
        |       |
        |       +-- retrieve_an_rfi
        |       +-- response_to_an_rfi
        |       +-- list_rfis
        |
        +-- Query balances or their history? --> Balance (accounts/balance)
        |       |
        |       +-- Query the current account balance? --> query_account_balance
        |       +-- List balance history? --> list_balance_history
        |
        +-- Manage global accounts? --> Global Accounts (accounts/global-accounts)
        |       |
        |       +-- Create a global account? --> create_a_global_account
        |       +-- Get details of a global account? --> query_a_global_account
        |       +-- List all global accounts? --> list_global_accounts
        |       +-- Update global account information? --> update_a_global_account
        |       +-- Close the global account? --> close_a_global_account
        |
        +-- Query deposits? --> Deposits (receiving/deposits)
        |       |
        |       +-- Get details of a deposit? --> query_deposit
        |       +-- List deposits with pagination? --> list_deposits
        |
        +-- Query account statements or ledger entries? --> Statement Report (reporting/statement-report)
        |       |
        |       +-- List statements with pagination? --> list_statements
        |       +-- Query for individual statement details? --> query_a_statement
        |
        +-- Onboard or manage sub-merchants? --> Connected Accounts (connected/connected-accounts)
        |       |
        |       +-- Create a connected account? --> create_a_connected_account
        |       +-- Get details of a connected account? --> query_a_connected_account
        |       +-- List connected accounts? --> list_connected_accounts
        |       +-- Close a connected account? --> close_a_connected_account
        |
        +-- Debit a merchant's WorldFirst balance? --> Charge (connected/charge)
        |       +-- Create a charge: create_a_charge
        |       +-- Query a charge: query_a_charge
        |       +-- List charges: list_charges
        |
        +-- Invite another account to connect to a platform? --> Referral (connected/referral)
        |       +-- Create an invitation link: create_a_referral
        |       +-- Query an invitation or attribution: query_a_referral
        |
        +-- Get exchange rates or create a quote? --> Quote (foreign-exchange/quote)
        |       |
        |       +-- Query real-time rates in bulk? --> query_rates
        |       +-- Get historical FX rates? --> query_rate_history
        |       +-- Create a binding quote? --> create_quote
        |
        +-- Manage FX deals? --> Deal (foreign-exchange/deal)
        |       |
        |       +-- Create a deal? --> create_deal
        |       +-- Get details of a deal? --> query_deal
        |       +-- Cancel the deal? --> cancel_deal
        |       +-- List deals with pagination? --> list_deals
        |       +-- List margin charge records? --> list_margin_charge_records
        |
        +-- Manage FX settlements? --> Settlement (foreign-exchange/settlement)
        |       |
        |       +-- Create a settlement? --> create_settlement
        |       +-- Get details of a settlement? --> query_settlement
        |       +-- List settlements with pagination? --> list_settlements
        |
        +-- Query for foreign exchange reference data (transaction calendar, etc.)? --> Reference (foreign-exchange/reference)
        |       |
        |       +-- Get a trading or settlement calendar? --> query_calendar
        |       +-- List supported currency pairs? --> query_supported_currencies
        |
        +-- Upload or download files (open account/ KYC materials etc.)? --> File Upload and Download (supporting-service/file-upload-download)
        |       |
        |       +-- Uploading files (base64 encoding)? --> upload_a_file
        |       +-- Get a temporary download link for the file? --> download_a_file
        |
        +-- Create or download a confirmation letter? --> Confirmation Letter (supporting-service/confirmation-letters)
        |       |
        |       +-- Create confirmation download task (transaction certificate/account validation letter)? --> create_a_confirmation_letter
        |       +-- Query confirmation task status and download links? --> query_a_confirmation_letter
        |
        +-- Submit or query trade order? --> Trade Order Management (supporting-service/trade-orders)
        |       |
        |       +-- Submit a trade order? --> submit_trade_orders
        |       +-- Query trade order batch processing status? --> query_trade_orders
        |       +-- Query available CNY conversion quota? --> query_quota
        |
        +-- Manage cardholders? --> Cardholders (issuing/cardholders)
        |       |
        |       +-- Register a cardholder and submit KYC documentation? --> create_a_cardholder
        |       +-- Get cardholder details and review status? --> query_a_cardholder
        |       +-- List cardholders with pagination? --> list_cardholders
        |       +-- Delete a cardholder? --> delete_a_cardholder
        |
        +-- Manage card budget accounts? --> Budget (issuing/budget)
        |       |
        |       +-- Create a budget account? --> create_a_budget
        |       +-- Query budget account details and multi-currency balances? --> query_a_budget
        |       +-- List all budget accounts? --> list_budgets
        |       +-- Move funds from the balance account to a budget? --> deposit_to_a_budget
        |       +-- Withdraw from a budget to the balance account? --> withdraw_from_a_budget
        |       +-- Get end-of-day balances and daily fund flows? --> list_daily_balances
        |
        +-- Configure 3DS OTP notifications? --> OTP Management (issuing/otp-management)
        |       |
        |       +-- Get the API notification preference for OTPs? --> query_otp_config
        |       +-- Update the API notification preference for OTPs? --> update_otp_config
        |
        +-- Manage beneficiaries or initiate a payout? --> Payouts Classification
                |
                +-- Manage beneficiaries? --> Beneficiaries (payouts/beneficiaries)
                |       |
                |       +-- Get a beneficiary field template? --> query_beneficiary_template
                |       +-- Create a beneficiary? --> create_a_beneficiary
                |       +-- Get beneficiary details? --> query_a_beneficiary
                |       +-- List beneficiaries? --> list_beneficiaries
                |       +-- Update a beneficiary? --> update_a_beneficiary
                |       +-- Delete a beneficiary? --> delete_a_beneficiary
                |       +-- Validate beneficiary data? --> validate_a_beneficiary
                |
                +-- Create or query a payout? --> Payouts (payouts/payouts)
                        |
                        +-- Preview payout fees and exchange rates? --> consult_a_payout
                        +-- Start payout? --> create_a_payout
                        +-- Query for payout status? --> query_a_payout
                        +-- List single or batch payouts by creation time? --> list_payouts
```

## Scenario keywords

Use these keywords to select a module, then read its README. Give priority to specific operations such as batch payouts, card transactions, report downloads, and requests for information. If several modules could match, clarify the business operation with the user.

| Keywords and operation names | Module |
| --- | --- |
| batchPayouts, bulk payments, payroll batches, batch approval, `create_a_batch_payout`, `add_items_to_a_batch_payout`, `remove_items_from_a_batch_payout`, `list_batch_payout_items`, `calculate_a_batch_payout`, `submit_a_batch_payout`, `query_a_batch_payout`, `delete_a_batch_payout`, `cancel_a_batch_payout` | Batch Payouts (payouts/batch-payouts) |
| open or issue a card, freeze or unfreeze, cancel a card, spending limits, sensitive card details, CVV, `create_a_card`, `query_a_card`, `list_cards`, `query_card_sensitive_info`, `update_a_card` | Cards Management (issuing/cards-management) |
| card payments, card refunds, card statements, 卡交易账单, transaction types, CARD_PAYMENT, CARD_REFUND, `list_card_transactions` | Transaction (issuing/transactions) |
| create or export a report, report task, CSV, PDF, XLSX, `create_a_report`, `query_a_report`, `list_reports` | Download Report (reporting/download-report) |
| RFI, supporting documents, compliance questions, KYC or CDD follow-up, `retrieve_an_rfi`, `response_to_an_rfi`, `list_rfis` | Request for Information (supporting-service/request-for-information) |
| authorization, 授权管理, 授权管理（OAuth2）, authCode, access token, refresh token, permissions, callback, token revocation, `authorize`, `request_a_token`, `revoke_a_token` | OAuth2 (authorization/oauth2) |
| merchant authorization for a business scenario, authorization agreement, 协议授权, 商户授权协议, `authBusinessScenarios`, `create_an_agreement`, `cancel_an_agreement` | Agreements (authorization/agreements) |
| available balance, currency balances, balance movements, balance history, `query_account_balance`, `query_balance`, `list_balance_history` | Balance (accounts/balance) |
| receiving account, global collection, opening or closing a global account, account nickname, `create_a_global_account`, `query_a_global_account`, `list_global_accounts`, `update_a_global_account`, `close_a_global_account` | Global Accounts (accounts/global-accounts) |
| own account details, authorized account profile, legal entity, receiving account, marketplace stores, 账户管理, 账户信息, 查询账户信息, 店铺查询, `query_account_information`, `query_a_store`, `list_stores` | Account Information (accounts/account-information) |
| incoming funds, credit records, source amount, deposit status or refund, 收款, `query_deposit`, `list_deposits` | Deposits (receiving/deposits) |
| beneficiary or payee, bank details, wallet details, beneficiary template, validation, `create_a_beneficiary`, `query_a_beneficiary`, `list_beneficiaries`, `update_a_beneficiary`, `delete_a_beneficiary`, `validate_a_beneficiary`, `query_beneficiary_template` | Beneficiaries (payouts/beneficiaries) |
| payout consultation, FX quote, cross-currency payout, payout status, list single or batch payouts, 单笔付款, 付款, 出款列表, `consult_a_payout`, `create_a_payout`, `query_a_payout`, `list_payouts` | Payouts (payouts/payouts) |
| sub-merchant, 二级商户, merchant onboarding, close sub-merchant, KYC, KYB, referenceAccountId, `create_a_connected_account`, `query_a_connected_account`, `list_connected_accounts`, `close_a_connected_account` | Connected Accounts (connected/connected-accounts) |
| debit merchant balance, merchant charges, collect platform fee, 余额代扣, 商户扣款, `chargeCategory`, `create_a_charge`, `query_a_charge`, `list_charges` | Charge (connected/charge) |
| onboarding invitation link, partner referral, attribution, 推荐, 邀请入驻, `referralType`, `create_a_referral`, `query_a_referral` | Referral (connected/referral) |
| statements, reconciliation, ledger entries, transaction records, `list_statements`, `query_a_statement` | Statement Report (reporting/statement-report) |
| currency pair, live or historical rates, binding quote, spot or forward deal quote, `query_rates`, `query_rate_history`, `create_quote` | Quote (foreign-exchange/quote) |
| create or cancel an FX deal, deal status, margin release or call, MarginScene, MarginChargeStatus, CLOSED_OUT, `create_deal`, `query_deal`, `cancel_deal`, `list_deals`, `list_margin_charge_records` | Deal (foreign-exchange/deal) |
| FX settlement status, settle an FX deal, 外汇交割, settlement reconciliation, SPOT, FORWARD, UNFUNDED_SPOT, `create_settlement`, `query_settlement`, `list_settlements` | Settlement (foreign-exchange/settlement) |
| available dates, trading day, settlement day, DEAL_CALENDAR, SETTLEMENT_CALENDAR, calendarType, supported currencies, `query_calendar`, `query_supported_currencies` | Reference (foreign-exchange/reference) |
| Base64 content, fileContent, fileName, fileId, downloadUrl, KYC document, account-opening attachment, `upload_a_file`, `download_a_file` | File Upload and Download (supporting-service/file-upload-download) |
| transaction confirmation, account verification, STATEMENT_DETAIL_LETTER, ACCOUNT_VERIFICATION_LETTER, statementId, globalAccountId, electronicallySigned, downloadUrl, failureCode, `create_a_confirmation_letter`, `query_a_confirmation_letter` | Confirmation Letter (supporting-service/confirmation-letters) |
| B2B or B2C trade, CNY conversion quota, 结汇额度, quotaAccumulation, sceneCode, tradeCategory, GOODS, SERVICE, referenceOrderNo, batchRequestId, `submit_trade_orders`, `query_trade_orders`, `query_quota` | Trade Order Management (supporting-service/trade-orders) |
| register or remove cardholder, identity documents, KYC review, CardholderType, CardholderStatus, INDIVIDUAL, EMPLOYEE, SHAREHOLDER, `create_a_cardholder`, `query_a_cardholder`, `list_cardholders`, `delete_a_cardholder` | Cardholders (issuing/cardholders) |
| budget account, fund transfer, multi-currency balances, balanceAmounts, balanceType, NORMAL_BALANCE, SAME_NAME_TOP_UP_BALANCE, endOfDayBalance, daily fund flow, `create_a_budget`, `query_a_budget`, `list_budgets`, `deposit_to_a_budget`, `withdraw_from_a_budget`, `list_daily_balances` | Budget (issuing/budget) |
| OTP, 3DS, one-time password, notification delivery, otpApiNotifyPreference, OtpApiNotifyPreference, ON, OFF, `query_otp_config`, `update_otp_config` | OTP Management (issuing/otp-management) |

## Module and endpoint index

Open the module README for the endpoint guides. The adjacent `payloads.schema.json` provides payload fields and descriptions. Guides cover API calls, examples, and error handling.

For `POST /api/open/v1/accounts/query`, select the contract by business intent. Account Information sends `{}` and identifies the account through authentication or delegation. Connected Accounts sends the target connected merchant's `id`.

| Module | Directory | Operations |
| --- | --- | --- |
| Batch Payouts | [payouts/batch-payouts](payouts/batch-payouts/README.md) | create_a_batch_payout, add_items_to_a_batch_payout, remove_items_from_a_batch_payout, list_batch_payout_items, calculate_a_batch_payout, submit_a_batch_payout, query_a_batch_payout, delete_a_batch_payout, cancel_a_batch_payout |
| Cards Management | [issuing/cards-management](issuing/cards-management/README.md) | create_a_card, query_a_card, list_cards, query_card_sensitive_info, update_a_card |
| Transaction | [issuing/transactions](issuing/transactions/README.md) | list_card_transactions |
| Download Report | [reporting/download-report](reporting/download-report/README.md) | create_a_report, query_a_report, list_reports |
| Request for Information | [supporting-service/request-for-information](supporting-service/request-for-information/README.md) | retrieve_an_rfi, response_to_an_rfi, list_rfis |
| OAuth2 | [authorization/oauth2](authorization/oauth2/README.md) | authorize, request_a_token, revoke_a_token |
| Agreements | [authorization/agreements](authorization/agreements/README.md) | create_an_agreement, cancel_an_agreement |
| Balance | [accounts/balance](accounts/balance/README.md) | query_account_balance, list_balance_history |
| Global Accounts | [accounts/global-accounts](accounts/global-accounts/README.md) | create_a_global_account, query_a_global_account, list_global_accounts, update_a_global_account, close_a_global_account |
| Account Information | [accounts/account-information](accounts/account-information/README.md) | query_account_information, query_a_store, list_stores |
| Connected Accounts | [connected/connected-accounts](connected/connected-accounts/README.md) | create_a_connected_account, query_a_connected_account, list_connected_accounts, close_a_connected_account |
| Charge | [connected/charge](connected/charge/README.md) | create_a_charge, query_a_charge, list_charges |
| Referral | [connected/referral](connected/referral/README.md) | create_a_referral, query_a_referral |
| Deposits | [receiving/deposits](receiving/deposits/README.md) | query_deposit, list_deposits |
| Beneficiaries | [payouts/beneficiaries](payouts/beneficiaries/README.md) | query_beneficiary_template, create_a_beneficiary, query_a_beneficiary, list_beneficiaries, update_a_beneficiary, delete_a_beneficiary, validate_a_beneficiary |
| Payouts | [payouts/payouts](payouts/payouts/README.md) | consult_a_payout, create_a_payout, query_a_payout, list_payouts |
| Statement Report | [reporting/statement-report](reporting/statement-report/README.md) | list_statements, query_a_statement |
| Quote | [foreign-exchange/quote](foreign-exchange/quote/README.md) | query_rates, query_rate_history, create_quote |
| Deal | [foreign-exchange/deal](foreign-exchange/deal/README.md) | create_deal, query_deal, cancel_deal, list_deals, list_margin_charge_records |
| Settlement | [foreign-exchange/settlement](foreign-exchange/settlement/README.md) | create_settlement, query_settlement, list_settlements |
| Reference | [foreign-exchange/reference](foreign-exchange/reference/README.md) | query_calendar, query_supported_currencies |
| File Upload and Download | [supporting-service/file-upload-download](supporting-service/file-upload-download/README.md) | upload_a_file, download_a_file |
| Confirmation Letter | [supporting-service/confirmation-letters](supporting-service/confirmation-letters/README.md) | create_a_confirmation_letter, query_a_confirmation_letter |
| Trade Order Management | [supporting-service/trade-orders](supporting-service/trade-orders/README.md) | submit_trade_orders, query_trade_orders, query_quota |
| Cardholders | [issuing/cardholders](issuing/cardholders/README.md) | create_a_cardholder, query_a_cardholder, list_cardholders, delete_a_cardholder |
| Budget | [issuing/budget](issuing/budget/README.md) | create_a_budget, query_a_budget, list_budgets, deposit_to_a_budget, withdraw_from_a_budget, list_daily_balances |
| OTP Management | [issuing/otp-management](issuing/otp-management/README.md) | query_otp_config, update_otp_config |

> Read the endpoint's `GUIDE.md` before generating integration code. Use the path listed in the module README. Directory names generally use kebab case, for example `list_deals` is documented in `list-deals/`.

Use these directory mappings where the operation name differs from the directory name.

| Operation | Guide directory |
| --- | --- |
| `query_account_balance` | `query-balance/` |
| `request_a_token` / `revoke_a_token` | `request-token/` / `revoke-token/` |
| `create_a_connected_account` / `query_a_connected_account` | `create-connected-account/` / `query-connected-account/` |
| `close_a_connected_account` | `close-connected-account/` |
| `upload_a_file` / `download_a_file` | `upload-file/` / `download-file/` |
| `create_a_confirmation_letter` / `query_a_confirmation_letter` | `create-confirmation-letter/` / `query-confirmation-letter/` |
