# ArvanCloud IaaS (`iaas_*`)

Unofficial guide; checked 2026-12-03. Connection: see `cloud-ops/providers/arvancloud.md`. Resource guide: `iaas://docs/provision`.

- Every call except `iaas_region_list` and `iaas_server_list` needs `region`: use the `code` from `iaas_region_list` (e.g. `ir-thr-c2`).
- Create: `iaas_server_options` → `iaas_flavor_list` → `iaas_image_list` → `iaas_ssh_key_list` → `iaas_firewall_list` → `iaas_server_create` (`region`, `name`, `flavorId`, `imageId`, `diskSize`, `securityGroupNames`; plus `enableIpv4: true` or `networkIds`; optional `keyName`, `initScript`, `count`). Poll `iaas_server_get` until ACTIVE; `iaas_server_inquiry` lists the server's actions.
- Power and size: `iaas_server_reboot`, `iaas_server_power_off`/`_on`, `iaas_server_resize` (`flavorId`, optional `diskSize`), `iaas_server_rename`.
- Security groups: `iaas_firewall_create`, `iaas_firewall_get`, `iaas_firewall_rule_add` (`direction` ingress/egress, `protocol`, `ips`, `portFrom`, `portTo`). Rules are add-only here: there is no rule update or delete tool.
- Networks: `iaas_network_create` (`cidr`), `iaas_network_attach`/`_detach`. Volumes: `iaas_volume_create` (`size` in GB), `iaas_volume_attach`/`_detach`.
- There is no server delete tool: deletion happens in the panel. Say so instead of improvising.
