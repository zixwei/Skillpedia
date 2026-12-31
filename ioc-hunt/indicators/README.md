# Indicators of machine-speed (AI-orchestrated) intrusions

Version 1.2.0, updated 2026-12-30. TLP:CLEAR. Source: Network Intelligence incident investigations.

This page and every file listed below are written by `tools/build_feed.py` from `indicators.json`. Edit that file only.

| Type | Primary | Context |
|---|---|---|
| IPv4 addresses | 19 | 37 |
| Domain names | 2 | 5 |
| File hashes (SHA-256) | 17 | 0 |
| File names | 9 | 1 |
| Database object names | 4 | 0 |
| User names | 3 | 0 |
| E-mail addresses | 2 | 1 |
| Strings | 1 | 4 |
| Markers | 4 | 0 |
| Log patterns | 3 | 4 |
| **All** | **64** | **52** |

**Primary** indicators are attacker-controlled or specific to the campaign. **Context** indicators are shared services, generic attack techniques and patterns prone to false positives: alert on them and read before acting.

## Provenance and confidence

Every indicator says where it comes from and how much weight a match deserves. In the CSV these are the columns `provenance`, `confidence`, `attack_tactics` and `attack_techniques`; in STIX the label `provenance:<value>`, the `confidence` property (85, 50 or 15 on the STIX scale), `kill_chain_phases` and MITRE ATT&CK external references.

| Provenance | Count | Meaning |
|---|---|---|
| `observed` | 24 | Seen by Network Intelligence in an investigation, and found again in that case's evidence with this repository's scanner when this release was checked. |
| `ni-reported` | 92 | Seen by Network Intelligence in an investigation and taken from that investigation's findings (its report or TLP:CLEAR advisory). Not checked again with this repository's scanner against that case's evidence for this release. |
| `public` | 0 | Taken from public reporting only. |

| Confidence | Count | Meaning |
|---|---|---|
| high | 32 | Specific to the tooling or the operator. A match is very unlikely to be chance or an honest user. |
| medium | 33 | Attacker infrastructure that ages (addresses), public offensive tools, or short patterns that can match by chance. |
| low | 51 | Shared services and generic techniques. Useful context; never a verdict on its own. |

Confidence is a judgment of how specific an indicator is to this operator, not a calibrated probability: the STIX values 85, 50 and 15 are the scale's High, Medium and Low. It says nothing about freshness. `ni-reported` means not found again in the one evidence set checked for this release; it does not mean doubtful. An address that was hostile at the review date may have been reassigned since.

The ATT&CK mapping is the maintainers' reading of what each indicator shows. ATT&CK references carry a URL and no hash, because the pages change; the OASIS validator reports this as best-practice warning 302, which we accept. Corrections are welcome.

## Read this before you block anything

- Indicators age. Cloud addresses are reassigned: check who holds an address now before you block it, and treat a match in old logs as a lead to investigate, not as proof of compromise.
- These strings are cheap for an operator to change. A clean result does not clear an environment.
- Expect false positives from the short digit-prefix markers and from the probe token.
- Context-tier domains are shared services with honest users. Alert on them from server networks; do not blanket-block them.
- Do not block the addresses of a content delivery network that fronts an attacker domain. Block the name, in DNS or by SNI.

## The files

| File | What it is | Use it for |
|---|---|---|
| `indicators.json` | The master: every indicator with its role, action, where to look, pattern and test strings | Reading by a person or an AI assistant; the scanner reads it |
| `indicators.csv` | One row per indicator. A pattern that ignores case starts with `(?i)` | Spreadsheets, SIEM lookup tables, MISP or OpenCTI CSV import |
| `stix/outpace.stix21.json` | STIX 2.1 bundle | Threat intelligence platforms that import STIX |
| `blocklists/ipv4.txt` | Attacker addresses, one per line | Firewall, proxy and WAF block lists; retro-hunt in flow logs |
| `blocklists/domains.txt` | Attacker domains, one per line. Block each name and everything under it | DNS sinkhole or response policy zone, proxy, SNI filter |
| `blocklists/sha256.txt` | Hashes of attacker tooling | EDR and antivirus block and hunt lists |
| `watchlists/shared-services.txt` | Shared services the intrusions use | Alerts from server networks. Not a block list |
| `regex/*.txt` | Each published pattern alone on one line | `rg -f`, `grep -P -f`, SIEM searches |
| `sigma/*.yml` | Sigma rules, status experimental | Conversion to your SIEM query language |

The lists carry a few comment lines that start with `#`. Addresses carry a review date 180 days after they were added, which is this feed's own convention: cloud addresses change hands.

## Related public reporting

As cited by the source. Look each one up at its publisher.

- FBI FLASH-20261113-001, Threat Overview of ARTEX, 13 November 2026
- Microsoft Threat Intelligence, What defenders need to know about ARTEX, 25 November 2026
- FBI I-120526-PSA, 5 December 2026
- Google Threat Intelligence Group and Mandiant, ARTEX and Friends

## License

The indicator data in this folder is licensed under CC BY 4.0: https://creativecommons.org/licenses/by/4.0/
