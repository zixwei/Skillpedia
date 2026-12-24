# ArvanCloud CDN and DNS (`cdn_*`)

Unofficial guide; checked 2026-12-03. Connection: see `cloud-ops/providers/arvancloud.md`.

- Start: `cdn_domain_get` (status, setup, plan); find a domain with `cdn_domain_list` (`search`).
- Records: `cdn_dns_record_list` (`type`, `search`), `_get`, `_create`/`_update` (`domain`, `type`, `name`, `value`, optional `ttl`, `cloud`, `upstreamHttps`, `ipFilterMode`), `_delete`. Name `@` is the apex. `value` is polymorphic per type (A/AAAA arrays, CNAME/TXT objects): copy it from `cdn_dns_record_get`.
- Proxy toggle: `cdn_dns_record_set_cloud` (compatible types only).
- Backup and bulk: `cdn_dns_record_export` (BIND) before `cdn_dns_record_import` (may create or replace records).
- Setup: `cdn_domain_create` (`domainType` full, or partial = CNAME setup, subdomains only), `cdn_dns_cname_setup_check`, `cdn_dns_ns_keys_check`. Risky: `cdn_dns_ns_keys_reset`/`_set`, `cdn_dns_dnssec_update`.
- WAF per domain: `cdn_firewall_rule_list/get/create/update/delete/reprioritize` (`afterRuleId`/`beforeRuleId`), `cdn_firewall_settings_get/update` (`defaultAction`). Account-wide rules: `cdn_account_firewall_rule_*`, `cdn_account_firewall_rule_domains_add/remove`.
- Filter expressions are Wireshark-style (`filterExpr`), e.g. `ip.src in {1.2.3.4 5.6.7.0/24}` (illustrative; confirm field names against an existing rule). Actions: allow, deny, drop, bypass, challenge.
- DDoS: `cdn_ddos_settings_get/update` (modes off, cookie, javascript, captcha), path rules `cdn_ddos_rule_*`.
- High impact: `cdn_domain_delete`, `cdn_domain_update` (renames), `cdn_domain_clone` (overwrites target), `cdn_domain_regenerate`.
