---
name: cloud-ops-cdn
description: Manage CDN and cloud DNS on a cloud provider through MCP - domains, DNS records, nameserver/CNAME setup, DNSSEC, WAF firewall rules, DDoS protection, cache purge. Follows the cloud-ops rules; provider details in providers/.
---

> 边界:只限自有云账号, 真实云资源变更须用户当次同意, 凭证只走密钥库。
# Cloud ops: CDN and DNS

Follow the `cloud-ops` skill. Then read `providers/<provider>.md` here for tool names and value formats.

## DNS records
- List the zone's records first; show the current record next to the proposed one.
- Record value formats differ by type and provider: copy the shape from an existing record of the same type, never guess.
- Before bulk edits or zone imports, export the zone and name the export as the rollback.
- Proxying a record through the CDN changes the visible origin and the TLS path; say so.
- After changes, check with `dig` against the provider's nameservers and a public resolver; mention TTL for propagation.

## Zone setup, nameservers, DNSSEC
- Nameserver changes and DNSSEC changes must be done in step with the registrar (NS records, DS record) or the zone goes offline. Show the registrar action needed before changing anything.

## WAF and firewall rules
- List rules first: order decides. Insert at a position with the provider's reprioritise call instead of renumbering everything.
- New deny/drop/challenge rules: create disabled, show, enable after approval. Never block the user's own IP, health checkers or webhook sources.
- Changing the default action affects all traffic on the domain.

## DDoS and challenge modes
- JavaScript or captcha challenges break API clients and webhooks: exclude those paths first.

## High impact, separate approval each
Deleting, renaming or cloning a domain (clone overwrites the target), cache purge on a busy site (origin load spike), nameserver reset.
