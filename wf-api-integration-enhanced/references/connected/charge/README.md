# Charge

Approved partners use Charge to deduct funds from an authorized merchant's WorldFirst balance, for example to collect a platform fee.

## Official documentation

- [Charge overview](https://docs.worldfirst.com/wfdocs/api-sdk/charge_overview.md)

## Endpoints

| Operation | HTTP endpoint | Purpose |
| --- | --- | --- |
| [Create a Charge](create-a-charge/GUIDE.md) | `POST /api/open/v1/charges/create` | Submit a charge for asynchronous processing |
| [Query a Charge](query-a-charge/GUIDE.md) | `POST /api/open/v1/charges/query` | Retrieve a single charge and its outcome |
| [List Charges](list-charges/GUIDE.md) | `POST /api/open/v1/charges/list` | Page through charges within a creation-time range |

## Integration

- Use an idempotency key for each new charge. Store the returned charge ID and query it to distinguish `PROCESSING` from `SUCCESS` or `FAILED`.
- The supported categories are `PLATFORM_FEE`, `ADJUSTMENT`, `PARTNER_COLLECTION`, `SUBSCRIPTION_FEE`, `OTHER`. A creation-time search spans at most 31 days.
