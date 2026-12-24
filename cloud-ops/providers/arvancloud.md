# ArvanCloud: connection and billing

Unofficial guide. Not affiliated with ArvanCloud. Checked against the hosted MCP server on 2026-12-03 (205 tools).

## Connection
- Hosted MCP server: `https://mcp.arvancloud.ir`, header `Arvancloud-Api-Key: apikey <machine-user-key>`. Optional header `X-Mcp-Toolsets` selects tool groups.
- Key: an IAM Machine User key. 401/403 means the key is revoked or its policy does not allow the action.
- Tool prefixes: `billing_`, `cdn_`, `dbaas_`, `iaas_`, `logs_`, `storage_`. The server's own instructions also require confirming deletes and verifying after writes.
- The server publishes guidance as MCP resources; read the relevant one before non-trivial writes: `cdn://docs/domain-operations`, `iaas://docs/provision`, `dbaas://docs/provision`, `logs://docs/arql`, `storage://docs/{bucket,bucket-config,bucket-policy,replication,acceleration,access-point,antivirus,bucket-download,reports,uploads}`.
- REST API reference for anything the tools do not cover: https://www.arvancloud.ir/fa/dev/api

## Billing (`billing_*`)
- Read-only except `billing_burn_threshold_set` (minimum 500000 IRR, 2 EUR or 200 RUB): needs approval.
- Balance: `billing_wallet_get`. Usage: `billing_cycle_list` then `billing_cycle_usage_item_list` (filter `productId`, `instanceId`). Invoices: `billing_invoice_list`/`_get`. Unit prices: `billing_tariff_list` (`metricKey`, `currency`, `region`).
