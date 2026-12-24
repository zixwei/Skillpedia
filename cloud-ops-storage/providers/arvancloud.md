# ArvanCloud Object Storage (`storage_*`)

Unofficial guide; checked 2026-12-03. Connection: see `cloud-ops/providers/arvancloud.md`. Resource guides: `storage://docs/*`.

- Inventory: `storage_bucket_list`, `storage_bucket_get`; usage `storage_stats_storage_get`, `_traffic_get`, `_operations_get`, `_usage_rate_get`, `storage_metrics_get`.
- Create: `storage_bucket_create` (`name`, `region`; optional `isPublic`, `versioningEnabled`, `multiZoneEnabled`, `lockEnabled`, `lockRetention`).
- Exposure: `storage_acl_update` (`public` = public-read, or `private`), `storage_bucket_policy_create/update/get/delete` (create returns 409 if one exists: get, then update), `storage_website_update`, `storage_bucket_download_*` (`isPublic`).
- Replace-style config: `storage_cors_update` (`rules`), `storage_tag_update` (`tags`).
- Lifecycle: `storage_lifecycle_list/get/create/update/delete`, `storage_lifecycle_status_update` (`active`).
- Protection: `storage_versioning_update` (`isActive`), `storage_lock_update` (`retention`).
- Replication: `storage_replication_create` (`syncNow`, `syncOnDelete`), `_sync`, `_detect_sync_status`.
- Keys: `storage_credentials_get` returns the access key only (secret is redacted; read it in the panel). `storage_credentials_refresh` invalidates the current keys.
- Acceleration (CDN in front of a bucket): `storage_acceleration_*`; `storage_acceleration_cache_purge` is irreversible.
- Irreversible: `storage_bucket_delete`, `storage_incomplete_upload_purge`, `storage_multi_zone_enable`.
