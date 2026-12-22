# Beneficiaries

## Official documentation

- [WorldFirst documentation - Beneficiaries](https://docs.worldfirst.com/wfdocs/api-sdk/beneficiaries_overview)

## Endpoints

| Operation | Directory | Description | HTTP endpoint |
| --- | --- | --- | --- |
| Query Field Templates | `query-beneficiary-template/GUIDE.md` | Queries the field template for the specified area/currency/account type | `POST /api/open/v1/beneficiaries/queryTemplate` |
| Create beneficiary | `create-a-beneficiary/GUIDE.md` | Register a new register (bank account or digital wallet) | `POST /api/open/v1/beneficiaries/create` |
| Query | `query-a-beneficiary/GUIDE.md` | Queries from ID beneficiary details | `POST /api/open/v1/beneficiaries/query` |
| List Query | `list-beneficiaries/GUIDE.md` | pagination Query List | `POST /api/open/v1/beneficiaries/list` |
| Update | `update-a-beneficiary/GUIDE.md` | Update activated beneficiary information | `POST /api/open/v1/beneficiaries/update` |
| Remove | `delete-a-beneficiary/GUIDE.md` | permanently delete | `POST /api/open/v1/beneficiaries/delete` |
| School Acceptance | `validate-a-beneficiary/GUIDE.md` | Pre-cacptance person information (not actually created) | `POST /api/open/v1/beneficiaries/validate` |

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

## Integration workflow

### Recommended access order

1. Query Field Template  Know the required fields
2. Create Payee  Fetch beneficiaryId
3. Query beneficiary — confirm beneficiary status (to be reached ACTIVE)
4. List Query  Manage created beneficiary
5. Update/delete/check as required

## Implementation notes

- A new beneficiary remains `PROCESSING` until it passes risk review and becomes `ACTIVE`.
- `accountType` decides whether to provide `bankDetails` (BANK_ACCOUNT) or `walletDetails` (DIGITAL_WALLET)
- Remove Operation Unreversible, Deleted ID cannot be reused in Payout Request
- Only `ACTIVE` status beneficiary can be updated
- It is recommended to call the `validate` interface to verify the information integrity and then call `create` to create it.

## Enumerations

### BeneficiaryStatus

| Value | Description |
| --- | --- |
| `PROCESSING` | Create, awaiting risk review |
| `ACTIVE` | Activated, available for payout |
| `REJECTED` | Audit denied, recreate after checking failureReason |
| `DELETED` | Deleted, ID cannot be reused |

### AccountType

| Value | Description |
| --- | --- |
| `BANK_ACCOUNT` | Bank account, to be provided bankDetails |
| `DIGITAL_WALLET` | Digital wallet, required walletDetails |

### EntityType

| Value | Description |
| --- | --- |
| `COMPANY` | Enterprise |
| `PERSONAL` | Personal |

### RelationType

| Value | Description |
| --- | --- |
| `SAME_NAME` | Account with the same name |
| `THIRD_PARTY` | Third parties |
| `RELATED_MERCHANT` | Associated businesses |
