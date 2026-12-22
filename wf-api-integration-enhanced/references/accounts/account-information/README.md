# Account Information

Retrieve account identity, registration and receiving-account details, or browse marketplace stores and the accounts linked to them.

## Official documentation

- [Account Information overview](https://docs.worldfirst.com/wfdocs/api-sdk/account_information_overview.md)

## Endpoints

| Operation | HTTP endpoint | Purpose |
| --- | --- | --- |
| [Query Account Information](query-account-information/GUIDE.md) | `POST /api/open/v1/accounts/query` | Read the current or delegated account |
| [Query a Store](query-a-store/GUIDE.md) | `POST /api/open/v1/stores/query` | Read a store and its associated accounts by store ID |
| [List Stores](list-stores/GUIDE.md) | `POST /api/open/v1/stores/list` | Page through the target account's linked stores |

## Integration

- Query Account Information sends `{}` and takes its target from the caller or authorized delegation. The same HTTP path also serves [Query a Connected Account](../../connected/connected-accounts/query-connected-account/GUIDE.md), which sends a merchant `id` and uses the Connected Accounts authentication rules.
- Use List Stores to find a store ID, then query the store to obtain its collection capabilities and banking details.
