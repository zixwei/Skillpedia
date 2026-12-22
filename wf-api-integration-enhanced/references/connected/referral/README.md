# Referral

Approved partners use Referral to create and track invitations linking other WorldFirst accounts to their platform.

## Official documentation

- [Referral overview](https://docs.worldfirst.com/wfdocs/api-sdk/referral_overview.md)

## Endpoints

| Operation | HTTP endpoint | Purpose |
| --- | --- | --- |
| [Create a Referral](create-a-referral/GUIDE.md) | `POST /api/open/v1/referrals/create` | Create an invitation link |
| [Query a Referral](query-a-referral/GUIDE.md) | `POST /api/open/v1/referrals/query` | Read invitation status and available attribution details |

## Integration

- `CONNECTED_ONLY` links can attribute multiple registrations without granting permissions. `AUTHORIZED` links are single invitations with specified permissions.
- Retain the referral ID for queries and share the invitation URL only with the intended recipient. Attribution and authorization confirmation can arrive at different times.
