# AI system threat model

**Status: DRAFT – requires review by `<security role>`**

System: `<name>`  Version: `<x>`  Date: `<YYYY-MM-DD>`  Author: `<human>`  Drafted with: `<assistant, model>`

## 1. System description

Purpose and users:

| AI component | Model (own / fine-tuned / third-party) | Provider | Runs where | Our role (provider / deployer) |
|---|---|---|---|---|

## 2. Assets

| Asset | Location | Owner | Sensitivity |
|---|---|---|---|

## 3. Data flows and trust boundaries

| # | From | To | Content | Crosses trust boundary? | Untrusted content? |
|---|---|---|---|---|---|

## 4. Capabilities

Link to permission matrix:

## 5. Threats

Impact: C = confidentiality, I = integrity, A = availability, P = people.
Where P applies, link the impact screening record from [impact-on-people](../impact-on-people/SKILL.md).

| Threat family | Public anchor | Applies? | Attack path | Impact (C/I/A/P) | Controls in place (where implemented) | Planned controls | Decision (mitigated / accepted by / open) |
|---|---|---|---|---|---|---|---|
| Goal manipulation / instruction injection (direct and indirect) | ASI01; LLM01 | | | | | | |
| Tool misuse / unsafe execution | ASI02, ASI05; LLM03, LLM10 | | | | | | |
| Identity and privilege abuse | ASI03; LLM03 | | | | | | |
| Supply chain (components, models, data, tools, skills) | ASI04; LLM04 | | | | | | |
| Poisoning of data, models or memory | AI Act 15(5); ASI06; LLM05; NIST | | | | | | |
| Adversarial inputs / evasion | AI Act 15(5); NIST | | | | | | |
| Confidentiality attacks / sensitive information exposure | AI Act 15(5); LLM02, LLM08; NIST | | | | | | |
| Retrieval, embedding and context manipulation | ASI06; LLM09 | | | | | | |
| Insecure inter-agent communication | ASI07 | | | | | | |
| Cascading failures / resource exhaustion | ASI08; LLM06 | | | | | | |
| Human over-trust / oversight manipulation | ASI09; LLM07 | | | | | | |
| Unauthorised autonomy / rogue agent | ASI10; LLM03 | | | | | | |
| Model flaws / unreliable behaviour | AI Act 15(5); LLM07 | | | | | | |

Anchors: AI Act = Regulation (EU) 2024/1689; ASI = OWASP Top 10 for Agentic Applications 2026; LLM = OWASP Top 10 for LLM Applications 2026; NIST = NIST AI 100-2 E2025.

## 5a. SBOM and build pipeline threats

Fill in when the system produces or consumes SBOMs or release artifacts. Adapted from ENISA, *Technical Advisory for Software Bill of Materials* (October 2026), Table 5 (STRIDE threat model), CC BY 4.0: rows grouped and shortened. See [the SBOM and CRA checklist](../sbom-and-provenance/sbom-cra-checklist.md).

| STRIDE | Threat | Example | Typical controls | Applies? | Controls in place | Decision |
|---|---|---|---|---|---|---|
| Spoofing | Forged SBOM author, producer, pipeline or generation tool | SBOM appears to come from a trusted CI pipeline | digital signatures, build attestations, authenticated CI, trusted tools | | | |
| Spoofing | Stolen signing certificate or compromised SBOM mirror | malicious SBOM signed with a stolen key | key management, certificate revocation, signature and hash verification | | | |
| Tampering | Altered components, versions, hashes, licences or provenance | dependency removed from the SBOM after generation | integrity and signature verification, signed attestations | | | |
| Tampering | Altered external references (purl, CPE) | vulnerability matching points to the wrong package | signatures, verification of external references | | | |
| Repudiation | Author or producer denies generating or distributing an SBOM | no record of which SBOM was shipped | signatures, timestamps, audit and repository logs, signed releases | | | |
| Information disclosure | Technology stack, versions, suppliers or dependency graph exposed | public SBOM used for reconnaissance | controlled sharing, access control | | | |
| Information disclosure | Keys or internal release details leaked through metadata | certificate identifiers reveal trust relationships | key management, access control, audit logging | | | |
| Denial of service | SBOM repository unavailable; oversized or deeply nested SBOM exhausts parsers or storage | SBOM unavailable during incident response | redundancy, size limits, parser hardening, retention policy | | | |
| Elevation of privilege | Compromised CI, SBOM repository or signing infrastructure | attacker-controlled pipeline produces trusted-looking SBOMs | least privilege, CI hardening, protected branches, key management | | | |

## 6. Mitigation interactions

| Mitigation | Side effect or interaction | How it is re-validated over time |
|---|---|---|

## 7. Monitoring and response

Logged:

Alerts:

Responder:

Rollback / disable procedure:

## 8. Lifecycle

Model update process:

Does operational data feed retraining? If yes, controls:

Provider change process:

## 9. Residual risk

| Item | Owner | Due |
|---|---|---|

## 10. Review

| Reviewer role | Name | Decision | Date |
|---|---|---|---|
