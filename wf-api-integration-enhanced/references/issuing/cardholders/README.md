# Cardholders

Register cardholders, submit documents for know-your-customer (KYC) review, check review status, list cardholders, and delete them.

Card issuance requires a cardholder in `ACTIVE` status. Deletion is permanent and is available only for cardholders with no associated cards.

## Official documentation

- [WorldFirst cardholders overview](https://docs.worldfirst.com/wfdocs/api-sdk/cardholders_overview)
- [create_a_cardholder](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_cardholder) | [query_a_cardholder](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_cardholder) | [list_cardholders](https://docs.worldfirst.com/wfdocs/api-sdk/list_cardholders) | [delete_a_cardholder](https://docs.worldfirst.com/wfdocs/api-sdk/delete_a_cardholder)

## Endpoints

| Operation | Directory | Description | HTTP endpoint |
| --- | --- | --- | --- |
| Create cardholder | `create-a-cardholder/GUIDE.md` | Register a cardholder and submit identity documents for KYC review | `POST /api/open/v1/issuing/cardholders/create` |
| Query cardholder | `query-a-cardholder/GUIDE.md` | Retrieve cardholder details and review status by ID | `POST /api/open/v1/issuing/cardholders/query` |
| List cardholders | `list-cardholders/GUIDE.md` | List cardholders for the current account with an optional status filter | `POST /api/open/v1/issuing/cardholders/list` |
| Remove cardholder | `delete-a-cardholder/GUIDE.md` | Permanently delete a cardholder with no associated cards | `POST /api/open/v1/issuing/cardholders/delete` |

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

## Implementation notes

### create_a_cardholder

- `requestId` is required and serves as the idempotency key, up to 64 characters. Use a unique value for each create request. Reuse it after network failures to avoid duplicate creation.
- `type`, `personInfo`, `nationality`, `identification` are required
- `type` Determines how the identity file is resolved: `INDIVIDUAL` (non-resident staff), `EMPLOYEE` (employees), `SHAREHOLDER` (shareholder/beneficiaries)
- `EMPLOYEE` The list of material with `SHAREHOLDER` must contain identification documents, which are optional but recommended
- `fileKey` in `fileList` must first call file upload interface (`upload_a_file`) get, WorldFirst identifies files in list order with the rules of operation
- `personInfo.dateOfBirth` formatted as `yyyy-MM-dd`. `nationality` As ISO 3166-1 alpha-3 letter code
- Set status to `PENDING` after creating successful, need poll `query_a_cardholder` to be informed of the audit results
- `RISK_REJECT` Non-retry, carry `requestId` contact WorldFirst support. `UNKNOWN_EXCEPTION` Use the same `requestId` retry

### query_a_cardholder

- `id` returned, the cardholder identifier returned for `create_a_cardholder`
- Mainly for poll `status`: `PENDING` (auditing, not final status), `ACTIVE` (auditing, pass, can card issuing), `FAILED` (audit failure or refusal, final status)
- `CARDHOLDER_NOT_EXIST` means ID error or cardholder has been deleted and can be verified by a list interface

### list_cardholders

- `limit` required, range of values 1-50, default timeless 20 (note different from other modules 1-100)
- `status` Selectable, return all status. `cursor` Initial request for omission
- Pagination termination is subject to response **`nextCursor` Missing**, do not control pagination with `totalCount`
- `items` Each field corresponds to the `query_a_cardholder` response and returns empty list when no match is made

### delete_a_cardholder

- `id` deleted. Delete as **Permanent Operation**, no soft deletions and rollbacks
- Remove only if there is no connection in the cardholder name, otherwise return `CARDHOLDER_HAS_ASSOCIATED_CARD` and cancel or untie all card first
- When the result is uncertain (e.g. `UNKNOWN_EXCEPTION`), `query_a_cardholder` first review whether the deletion is effective and then decide whether to try again

## Enumerations

See the [WorldFirst cardholders overview](https://docs.worldfirst.com/wfdocs/api-sdk/cardholders_overview).

### CardholderType (cardholder type)

| Value | Description |
| --- | --- |
| `INDIVIDUAL` | Individual non-employees, cardholder |
| `EMPLOYEE` | Staff of the unit |
| `SHAREHOLDER` | Shareholder or beneficial owner of the unit |

### CardholderStatus (cardholder status)

| Value | Description |
| --- | --- |
| `PENDING` | Awaiting KYC review. Non-terminal |
| `ACTIVE` | Approved and eligible for card issuance |
| `FAILED` | KYC review failed or the cardholder was rejected. Terminal |

## Module-specific error codes

These result codes apply to the cardholder operations listed below. Use the common result codes for other API errors.

| Result code | Result status | Operations | Description |
| --- | --- | --- | --- |
| `DUPLICATE_CARDHOLDER` | F | create | A cardholder with the same identity already exists. Use the list or query endpoint. |
| `RISK_REJECT` | F | create | Rejected by risk controls. Do not retry. |
| `CARDHOLDER_NOT_EXIST` | F | query / delete | cardholder does not exist or has been deleted |
| `CARDHOLDER_HAS_ASSOCIATED_CARD` | F | delete | Still has a card association, cannot be deleted |
