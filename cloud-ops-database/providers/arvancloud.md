# ArvanCloud DBaaS (`dbaas_*`)

Unofficial guide; checked 2026-12-03. Connection: see `cloud-ops/providers/arvancloud.md`. Resource guide: `dbaas://docs/provision`.

- Catalog first: `dbaas_catalog_get` gives engines, versions, availability zones (e.g. `ir-thr-ba1`) and `flavorRef` plans.
- Create: `dbaas_cluster_create` (`name`, `nodeType`, `engine`, `version`, `az`, `flavorRef`, `volumeSizeGigaBytes`; optional `backupRef` to restore, `multiZone`, `selectedStandbyCount`). No password argument. Returns 202: poll `dbaas_cluster_get` until ACTIVE.
- Health: `dbaas_cluster_get`, `dbaas_cluster_metrics`, `dbaas_cluster_logs` (`category`, e.g. `slow_query`).
- Backups: `dbaas_backup_create` (`name`), `dbaas_backup_list`.
- Changes: `dbaas_cluster_resize` (`flavorRef`, `volumeSizeGigaBytes`), `dbaas_cluster_node_add`/`_remove`, `dbaas_cluster_set_whitelist` (`ips`, replaces the list).
- Objects: `dbaas_database_create`/`_delete`, `dbaas_user_create`/`_delete`.
- Destructive: `dbaas_cluster_delete`, `dbaas_cluster_resize`, `dbaas_cluster_node_remove`, `dbaas_cluster_set_whitelist`, `dbaas_database_delete`, `dbaas_user_delete`.
