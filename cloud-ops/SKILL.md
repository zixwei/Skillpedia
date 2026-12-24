---
name: cloud-ops
description: Safe operating rules for managing a cloud provider account through an MCP server or API - approval before writes, no invented identifiers, verification after changes, cost checks. Load first for any cloud infrastructure task (CDN, DNS, servers, storage, databases, logs, billing); the cloud-ops-* skills build on it.
---

> 边界:只限自有云账号, 真实云资源变更须用户当次同意, 凭证只走密钥库。
# Cloud ops: shared rules

## Identify the provider
- Look at the MCP tools available (tool name prefixes, server name) or ask. Then read `providers/<provider>.md` in this skill and in the capability skill you use (`cloud-ops-cdn`, `-compute`, `-storage`, `-database`, `-logging`).
- Supported providers are listed in `providers/`. For a provider without a file, apply these rules with that provider's own documentation, and say that no provider guide exists.

## Treat the account as production
- Reads are free. Every create, update, delete, power action, purge, import or permission change needs explicit approval **for that action**, after showing: the exact tool and arguments, what it affects (blast radius), expected cost change, and how to roll back. Approval does not carry over to the next step.
- "Destructive" is wider than delete: replacing a list (IP allow lists, CORS rules, tags), importing records, reprioritising firewall rules, resizing, rotating credentials, changing nameservers or DNSSEC, enabling irreversible features (object lock). Use the tool's annotations (`destructiveHint`, `readOnlyHint`) as a minimum, not the full picture.
- Prefer a reversible path: create disabled then enable, snapshot or back up first, export before import.

## Never invent
- Resolve every identifier (region, zone, plan/flavor, image, engine version, resource id) with list/get/catalog tools. If still ambiguous, ask.
- Paginate list calls to the end before concluding something does not exist.

## After every change
- Verify with the matching get/list call and report the observed state, not the API's success code.
- Async operations (202/accepted): poll until the resource reaches its ready state, and report if it does not.
- Report API errors verbatim. On 401/403, say the key is invalid or lacks permission and stop; do not retry with other guesses.

## Secrets
- API keys belong in the MCP client configuration or a secret store. Never ask for them in chat, print them, write them to files or pass them as tool arguments.
- Credentials returned by tools (access keys, database passwords) are shown only when the user asks, and never written to repository files.

## Cost
- Before creating or resizing paid resources, look up the price with the provider's billing/tariff tools when available and state it with its currency.
- Cost questions: current balance, current billing period usage by product or instance, invoices, unit prices. See the provider file for the tools.
