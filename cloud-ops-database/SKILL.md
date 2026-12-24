---
name: cloud-ops-database
description: Manage managed databases (DBaaS) on a cloud provider through MCP - clusters, nodes and replicas, resize, backups and restore, databases and users, IP allow lists, metrics and slow-query logs. Follows the cloud-ops rules; provider details in providers/.
---

> 边界:只限自有云账号, 真实云资源变更须用户当次同意, 凭证只走密钥库。
# Cloud ops: managed databases

Follow the `cloud-ops` skill. Then read `providers/<provider>.md` here.

- Take engine, version, zone and plan from the provider's catalog; never invent them.
- Health first: cluster status, metrics, slow-query logs. Diagnose before resizing: slow queries and missing indexes are usually cheaper to fix than a bigger plan.
- Before resize, node removal, database or cluster delete: create a backup and confirm it is listed as complete.
- IP allow lists are usually replaced as a whole: fetch the current list, show old → new, and never drop the application's or the user's own access silently.
- Generated passwords: show them only when asked; store them in a secret store, never in files.
- Restores: state whether the provider restores into a new cluster or overwrites an existing one, where the data will land, and what happens to current data.
