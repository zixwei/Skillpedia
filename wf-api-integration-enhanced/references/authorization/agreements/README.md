# Agreements

Approved partners use these APIs to manage merchant authorizations for charge, withdrawal, payout, or transfer operations.

## Official documentation

- [Agreements overview](https://docs.worldfirst.com/wfdocs/api-sdk/agreements_overview.md)

## Endpoints

| Operation | HTTP endpoint | Purpose |
| --- | --- | --- |
| [Create an Agreement](create-an-agreement/GUIDE.md) | `POST /api/open/v1/agreements/create` | Grant authorization for business scenarios |
| [Cancel an Agreement](cancel-an-agreement/GUIDE.md) | `POST /api/open/v1/agreements/cancel` | Cancel authorization for business scenarios |

## Integration

- The calling credentials identify the partner. The request carries the granting merchant's `accountId` and the selected `authBusinessScenarios`.
- Each authorization covers one merchant and business scenario. The same combination identifies an existing grant on create and selects what to revoke on cancel.
