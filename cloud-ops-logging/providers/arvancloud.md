# ArvanCloud Logs (`logs_*`)

Unofficial guide; checked 2026-12-03. Connection: see `cloud-ops/providers/arvancloud.md`. Query reference: resource `logs://docs/arql`.

- Spaces (storage): `logs_space_list/get/create/update/delete` (`name`, `region`, `retentionDays`).
- Forwarders (external): `logs_forwarder_list/get/create/update/delete` (`destinationType`, `destinationConfig`).
- Sinks (routing): `logs_sink_list/get/create/update/delete` (`destinationType` `logSpace` or `logForwarder`; `destinationId` is the destination's **name**; `inclusionRule`/`exclusionRule` in ARQL, e.g. `severity == "ERROR" AND resource.type == "cdn"`; `disabled`).
- Create sinks with `disabled: true`, check, then enable.
