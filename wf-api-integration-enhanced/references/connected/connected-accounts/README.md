# Connected Accounts

Use these endpoints to onboard and manage sub-merchants on a platform. The API uses the term “connected account” for the sub-merchant record.

## Official documentation

- [WorldFirst Connected Accounts overview](https://docs.worldfirst.com/wfdocs/api-sdk/connected_accounts_overview)
- [create_a_connected_account](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_connected_account) | [query_a_connected_account](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_connected_account) | [list_connected_accounts](https://docs.worldfirst.com/wfdocs/api-sdk/list_connected_accounts) | [close_a_connected_account](https://docs.worldfirst.com/wfdocs/api-sdk/close_a_connected_account)

## Endpoints

| Operation | Directory | Description | HTTP endpoint |
| --- | --- | --- | --- |
| Create a connected account | `create-connected-account/GUIDE.md` | Register a sub-merchant with WorldFirst | `POST /api/open/v1/accounts/create` |
| Query a connected account | `query-connected-account/GUIDE.md` | Retrieve a sub-merchant's details by ID | `POST /api/open/v1/accounts/query` |
| List connected accounts | `list-connected-accounts/GUIDE.md` | List sub-merchants with status and creation-date filters | `POST /api/open/v1/accounts/list` |
| Close a connected account | [close-connected-account/GUIDE.md](close-connected-account/GUIDE.md) | Close an eligible sub-merchant account | `POST /api/open/v1/accounts/close` |

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

Use a merchant `id` in the body for [Query a Connected Account](query-connected-account/GUIDE.md). The [Query Account Information](../../accounts/account-information/query-account-information/GUIDE.md) operation shares the path and uses an empty body with caller or delegation context.

## Implementation notes

### create_a_connected_account

- Use `referenceAccountId` as the idempotency key. Repeating the same identifier returns the existing account information without creating another account.
- `contact` medium `contactEmail` and `contactPhone` provide at least one
- When `legalEntityInfo.legalEntityType` is COMPANY, `company` is required. When it is INDIVIDUAL, `individual` is required.
- `agreements.agreedToTermsAndConditions` and `agreements.agreedToDataUsage` must be true
- TH (Thailand) area registered, `agreements.agreedTo2C2PAnd2C2BPlusTermsAndConditions` required
- Create a successful account status is usually `REGISTERED`, pending completion of KYC/KYB audit

### query_a_connected_account

- `id` Required, using a Created Account response or WorldFirst account captured in the webhook notification ID
- `legalEntityInfo` may be `null` in an account registered in SDK but not yet submitted in KYC
- `reasonCode` and `auditDetails` returned only when `status` is `REJECT`
- `auditDetails` returns up to 50

### list_connected_accounts

- Use cursor-based pagination
- `limit` Value range 1-20, required
- First request not to transmit `cursor`, follow-up request to last returned `nextCursor`
- When `nextCursor` is empty, it means it's reached the last page.
- `fromCreatedAt` / `toCreatedAt` must be used in pairs, type `String`, in ISO 8601 format
- The account records in the `items` list are arranged in descending order of `createdAt`
- `items` returns basic account information, full details to call query interface

## Enumerations

### AccountStatus (account registration status)

- `REGISTERED`: Submitted but not yet cleared
- `PROCESSING`: KYC/KYB Auditing
- `SUCCESS`: Audited and fully available account
- `FAILED`: Audit failed (final status) and cannot be resubmitted
- `REJECT`: The review was rejected and resubmitted after additional information was required

### LegalEntityType (type of legal entity)

- `INDIVIDUAL`: Personal
- `COMPANY`: Enterprise/corporate

### CompanyType (type of company)

- `SOLE_PROPRIETORSHIP_ENTERPRISE`: Self-employed
- `PUBLIC_LIMITED`: Limited liability companies
- `PUBLIC_LIMITED_SHARES`: Consumption Limited
- `PARTNERSHIP`: Limited partnerships
- `PUBLIC_LIMITED_FOREIGN`: Foreign companies
- `PUBLIC_LIMITED_STATE`: State-owned companies
- `GOVERNMENT`: Collective enterprises
- `PRIVATE_LIMITED`: Private Limited
- `PUBLIC_LIMITED_PUBLIC`: Public companies
- `PUBLIC_LIMITED_LISTED`: Listed companies
- `PUBLIC_LIMITED_CONTROL`: Holdings
- `PUBLIC_LIMITED_GROUP`: Group

### Relationship (relationship)

- `SHAREHOLDER`: Shareholders
- `BOARD_MEMBER`: Board members
- `BENEFICIAL_OWNER`: End beneficiaries UBO
- `LEGAL_REPRESENTATIVE`: Legal representative
- `AUTHORIZED_SIGNATORY`: Authorisation of signatories
- `DIRECTOR`: Directors
- `COMMON`: Ordinary members
- `AFFILIATION_COMPANY`: Associated companies
- `ENTITY_SHAREHOLDER`: Shareholders of legal persons

### CertificateType (certificate type)

- `ID_CARD`: Identity card
- `PASSPORT`: Passport
- `DRIVING_LICENSE`: Driver's license
- `ENTERPRISE_REGISTRATION`: Business registration documents/business licences
- `TAX_REGISTRATION_CERTIFICATE`: Tax registration certificate
- `BUSINESS_LICENSE`: Business licence
- `MAINLAND_TRAVEL_PERMIT_HK_MC`: Permits to Hong Kong and Australia residents to and from the Mainland
- `MAINLAND_TRAVEL_PERMIT_TAIWAN`: Permits for Taiwan residents to and from the mainland
- `HK_ID_CARD1`: Hong Kong identity card (old version)
- `HK_ID_CARD2`: Hong Kong identity card (new edition)

### RegistrationType (type of company registered)

- `ENTERPRISE_REGISTRATION_CN`: CN - Business licence (Unified social credit code)
- `CERTIFICATE_OF_INCORPORATION_HK`: HK - Certificate of incorporation
- `BUSINESS_REGISTRATION_HK`: HK - Business registration certificate
- `CERTIFICATE_OF_INCORPORATION_US`: US - Certificate of incorporation/constitution
- `CERTIFICATE_OF_INCORPORATION_UK`: UK - Certificate of incorporation
- `CERTIFICATE_OF_INCORPORATION_SG`: SG - company registration certificate + ACRA Profile
- `CERTIFICATE_OF_INCORPORATION_AU`: AU - Register certificate
- `CERTIFICATE_OF_INCORPORATION_NZ`: NZ - Certificate of incorporation
- `CERTIFICATE_OF_INCORPORATION_JP`: JP - Registration certificate
- `BUSINESS_REGISTRATION_KR`: KR - Commercial Register Certificate
- `ENTERPRISE_REGISTRATION_VN`: VN - Business registration certificate
- `TRADE_REGISTER_EXTRACT_NL`: NL (EEA) - KvK Extract
- `TRADE_REGISTER_EXTRACT_DE`: DE (EEA) - Handelsregisterauszug
- `KBIS_EXTRACT_FR`: FR (EEA) - Extrait Kbis

### AttachmentType (annex type)

- `ASSOCIATION_ARTICLE`: Charter of the Company
- `AGREEMENT`: Protocol
- `ADDRESS_PROOF`: Address certificate
- `FINANCIAL_REPORT`: Financial reports
- `OTHER_MATERIAL`: Other material
- `ID_CARD_FRONT_SIDE`: Identity card front
- `ID_CARD_BACK_SIDE`: Back of ID
- `BUSINESS_LICENSE`: Business licence
- `PASSPORT_PERSONAL_INFORMATION_PAGE`: Passport personal information page
- `OWNERSHIP_STRUCTURE_PIC`: Stock structure chart
- `INDUSTRY_LICENSE`: Trade licence
- `COMPANY_EVIDENCE_OF_AUTHENTICITY`: Certification of company authenticity
- `OFFICE_HEAD_PIC`: Office header
- `FACIAL_IMAGE`: Photo of the human face

### EffectivePeriodType (valuement period type)

- `TIME_RANGE`: valid for specified time period
- `LONG_TERM`: Long term validity

### AccessType (type of access rights)

- `FULL_ACCESS`: Full operating privileges for sub-businesses (default)
- `SCOPED`: Limited operating permissions to specify permissions through `accessScope`
