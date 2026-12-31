# What each log can and cannot show

Before using a source, write down five things about it. Copy them into the report's scope section and into the coverage sheet of any workbook.

1. What it records: every request, or only what a rule matched?
2. What it does not record.
3. Its clock: the zone, and whether the stamp is start, end, ingestion or export time.
4. The counting unit: line, request, transaction, session, process.
5. The period you hold and how complete it is.

The tables list traps met in real cases. Products, versions and configurations differ, so treat every entry as something to check on the customer's system, not as a fact about it.

## Contents

- Edge WAF or cloud application gateway
- Second-line WAF, load balancer or ADC
- Web server logs
- Application and service logs
- Back-end effect records
- Database: SQL Server
- EDR exports and consoles
- Windows event logs, DNS, proxy and firewall
- Cloud audit logs
- Cloud load balancer, edge policy and flow logs
- Forwarded host syslog (command lines)
- Identity provider logs (Entra ID, Google Workspace, Okta)
- SaaS, security and AI service audit logs
- The customer's cloud security tools
- SIEM incidents, tickets and chats

**Bundled readers.** `scripts/` holds a tested reader for several of these sources: IIS (`iis_read.py`), Apache, Nginx and Tomcat access logs (`access_log_read.py`), Azure Application Gateway WAF (`azure_waf_read.py`), F5 ASM (`f5_asm_read.py`), SQL Server trace files and error logs (`sql_trace_read.py`, `sql_errorlog_read.py`), Windows event log files (`evtx_read.py`), Google Cloud audit and load-balancer logs, AWS CloudTrail and the Azure Activity Log
as JSON (`cloud_log_read.py`), Entra ID, Okta and Google Workspace logs (`idp_log_read.py`) and any export with a time column (`csv_coverage.py`). Each prints coverage and counts first, which is what registering a source needs. `tooling.md` lists them with their options.

## Edge WAF or cloud application gateway

| Check | Why it matters |
|---|---|
| Firewall or detection log versus access log | The firewall log usually holds a request only when a managed or custom rule matched. A request that passed with no match leaves no line. Ask for the access log as well: it is the only edge record of every request with status, size and client address. Without it you cannot say what the gateway let through. |
| The action field | "Matched" and "detected" are not "blocked". In detection mode nothing is blocked. Anomaly-scoring rule sets write several matched lines and one final decision per request, so count by transaction ID, not by line. |
| Custom rules | A custom allow rule (address, country, host name) can end evaluation, so the request skips the managed rules: no inspection, and no payload in the log. Read the policy and compare the attacker's sources with every allow rule. One broad allow rule can pass an entire attack uninspected, and the firewall log then shows nothing for it. |
| What matched, and where | The match detail is a fragment, not the request. Check its location (argument, cookie, header). A site's own cookies and tokens can match injection rules, which inflates attack counts. |
| Host and site coverage | Which host names have a policy, which mode each is in, and which log nothing. Blocked rows can have a blank host field with the name in another column. |
| Clock | Often UTC. Under load the stamp can lag the web server's record by seconds to a minute. |

## Second-line WAF, load balancer or ADC

| Check | Why it matters |
|---|---|
| Logging profile | It decides what is written: violations only, every request, or violations plus a sample. Find out before counting. An export of violations plus sampled legal requests is not an access log, so say "the log holds N". |
| Counting unit | Some devices write one entry per violation, so one request appears several times. Count by the device's request ID. |
| Request text | Entries can hold the full request: user names, passwords, cookies and tokens in clear. Never print bodies; mask when extracting. Requests are cut at a size limit, so the end of a payload can be missing. |
| Enforcement | Signatures in staging or alarm-only mode log without blocking. Read the blocked flag per request. A reply code of 0 or blank means the device recorded no reply. |
| Coverage | Which virtual servers have a policy at all, and production versus DR devices. An application with no policy has no perimeter record. |
| Clock | Often device local time. |

## Web server logs (IIS, Apache, Nginx, Tomcat)

| Check | Why it matters |
|---|---|
| Client address | Behind a gateway or proxy the client column holds the proxy's address unless forwarding of the original address was configured. Rows known only from such a log have "source not recorded". |
| Bodies | Not logged. Parameters sent by POST are invisible, so statements injected that way never appear. Only the query string does. |
| Time | IIS writes UTC by default and stamps a request when it completes: start is the stamp minus time-taken. Tomcat and Apache usually write server local time, often with the offset in the stamp. Join on intervals, not on equal stamps. |
| Counting | URLs can differ only by case, so normalize before counting. There is one file per site per day; check every site on the server. |
| Status semantics | They are per application. A 404, a 500 or a 200 with no content can each be the application's answer to an injection that reached the database. Establish the reply pattern (status, size, time) of a working and a failing request from baseline days. |
| Baseline | Ordinary browsers and scanners hit the same paths before and after the attack. Measure the days before. |

## Application and service logs

| Check | Why it matters |
|---|---|
| Double entries | One request can be logged by two layers (middleware and data layer). De-duplicate by request. |
| Caller | Many service logs record neither the caller's address nor an identity. Say "caller not logged" and do not attribute; genuine use is mixed in. |
| Rollover | Size-based rollover loses the busiest hours first. Compare totals with a back-end record before quoting a count. |
| Secrets and personal data | Logs can hold service-account passwords, tokens and customers' details. That is a finding in itself. Mask on extraction. |
| Free text | Spacing and wording vary and break strict patterns. Reconcile the parser's total with a plain line count. |
| Stack traces | They name the failing code path (file and line). Give it to the vendor for the fix. |
| Error text | An object named in an "invalid object" or "not found" error did not exist for that statement. |

## Back-end effect records (message, ticket, OTP, queue and mail logs)

| Check | Why it matters |
|---|---|
| What they prove | That the back end acted: a message was requested, a record was created. Not delivery or receipt. |
| Why they matter | They turn "answered" into "succeeded", and are often the only complete count when front-end logs rolled over or were sampled. |
| Privacy | They hold recipients and message bodies. Report kinds, counts and classes of recipient only. |
| Baseline | If the record starts inside the attack window it gives no normal level; say so. |

## Database: SQL Server

| Check | Why it matters |
|---|---|
| Default trace | It records schema, security and configuration events by object and action. It does not record reads or ordinary data changes, and holds no statement text for most events. It keeps a few small rollover files, so under attack load it covers little time. Creations and alterations are logged as a begin and a commit: count commits. |
| Error log | Configuration changes (often without the login that made them), log-in failures, backups with device paths, integrity checks, stack dumps. Files are UTF-16. A backup line shows who ran it and where the file went. |
| Agent jobs | Definitions and history sit in each node's own system database. Job IDs differ between nodes and history is short. Find jobs by name or command text. |
| Statement text | Query Store and the plan cache can hold it, and an attacker with rights can alter or purge them. Preserve early. |
| Database versus server | Objects, triggers, procedures and added files are inside the database and follow it on failover or restore. Logins, server roles, options and jobs belong to each node. Check both levels on every node. |
| Identity | A database user is not a login and not the owner. Read which one the record gives before writing "as the database owner". |
| Options | A statement that sets an option to the value it already had is not a change. |
| Getting the data | Prefer an export made by the customer's DBA with native functions. If you must parse binary trace files yourself (`scripts/sql_trace_read.py`), reconcile record counts with a native count before relying on any absence, and check values as well as counts: a trace file writes a session's login, host and application once and afterwards only marks them as repeated, so a reader that fills them from the wrong record gives right counts and wrong names. |

Other database engines differ in detail but the questions are the same: what is audited, where statement text lives, what moves with the data and what stays on the server.

## EDR exports and consoles

| Check | Why it matters |
|---|---|
| Retention and caps | Raw hunting data is often kept about 30 days, and exports are capped per query. Split by host and day. A round row count suggests truncation (`scripts/csv_coverage.py` flags it and shows coverage per host). |
| Clock | An export can carry the time zone of the analyst who made it, and the same table exported twice can differ. Verify each export against a known event, or prove the offset from rows that are the same event in two exports (`scripts/csv_coverage.py --offset`). |
| Sampling and gaps | File and network events can be sampled or aggregated, and a sensor can stop reporting for hours. Chart records per hour per host before asserting absence. |
| Rows are not processes | Count unique process IDs. A child can be recorded when its parent's record is missing. Aggregate counts are not chains: retrieve the storyline. |
| Useful fields | Logon records can show whether an account is a local administrator, which sets the reach of anything run as a service account. |
| Routine activity | Sensor tasks, management agents and interpreter self-tests can look like response or attacker activity. Baseline before labelling. |
| Coverage | Hosts without agents and platforms the agent does not support are invisible. Name them. |
| Console queries | Validate fields against the console, wait for results to finish loading, record the query, range, zone and result count, and re-test surprising zero results with a simpler query. |

## Windows event logs, DNS, proxy and firewall

| Check | Why it matters |
|---|---|
| Security log | Audit policy decides what exists, and busy servers overwrite within days. Record the oldest event in each log. |
| Copied log files | A log file cut short by a failed copy or download still opens and still looks complete. Compare the chunk count in its header with the file (`scripts/evtx_read.py` does) and record the newest event as well as the oldest. |
| DNS | Resolver logs show external names looked up by servers that have no direct route out. A look-up can carry data and can be an attacker's call-back test. It is usually the first missing piece when the question is exfiltration. |
| Firewall and proxy | Allowed versus denied, address translation, and whether DR sites follow the same rules as production. |

## Cloud audit logs

The same questions on each cloud. Defaults and names change: check each on the customer's tenant.

| | Google Cloud | AWS | Azure |
|---|---|---|---|
| Control plane, on by default | Admin activity audit logs | CloudTrail management events; event history keeps 90 days | Activity Log, kept 90 days |
| Data plane, off by default | Data-access audit logs (on for BigQuery only) | Object-level data events (S3 reads, Lambda invocations), which need a trail or event data store; Insights is off too. Secrets Manager calls, `GetSecretValue` included, are recorded: read `eventCategory` | Resource logs (Key Vault, storage), held only where a diagnostic setting sends them |
| Longer retention | A log sink or a longer bucket retention | A trail to S3, or an event data store | A diagnostic setting to a workspace, storage or an event hub |
| Workload identity | Service account | IAM role (instance profile, task role) | Managed identity; its sign-ins are in Entra's managed identity sign-in log |
| Secret store | Secret Manager | Secrets Manager, Parameter Store | Key Vault |
| Impersonation | Token creator, act-as, granted in IAM policy bindings: read each `SetIamPolicy` request | AssumeRole trust policies; `iam:PassRole` is a permission with no event of its own: read the call that attached the role | Role assignments, app credentials in Entra |

| Check | Why it matters |
|---|---|
| Which record types are on | Admin-activity (management) records are on by default. Data-access records, which hold secret reads, token minting and object reads, are usually off by default and must be switched on per service; on Google Cloud, token minting by the IAM credentials API is logged only when data-access logging is on for the IAM API. With them off, a secret a compromised identity could read "must be treated as exposed": never write "was read" or "was not read". `scripts/cloud_log_read.py` lists the types held and missing. |
| The metadata server | A token fetched from an instance's metadata server leaves no record in the cloud's audit log. The first sign is the token's use. |
| Caller address and delegation | Read the caller address and the delegation chain on every record. The same service account calling from its VM and from another address are two different facts. A VM with an external address, or behind NAT, can call from a public address of its own: match each address to the workload's own addresses, and treat what is left as an unexplained use to investigate, with its alternative explanations. A public address alone does not show a stolen token. |
| Who can read them | Viewing data-access records can need a stronger role than the ordinary log viewer. "No records" from an account that cannot see them means nothing. |
| Third-party tools | Cloud security tools that ingest the audit log often see management events only: no read-only events, no object-level events, no model invocations, and a limited look-back. Ask the cloud for the native log. |
| Temporary and long-lived keys | On AWS, long-lived access keys start AKIA and temporary ones ASIA. A session-token or assume-role call is the pivot between them: follow the chain to the long-lived identity behind a temporary key. |
| Projects you cannot read | A project the team has no access to is "unknown", never "isolated" or "uncompromised". List them. |

## Cloud load balancer, edge policy and flow logs

| Check | Why it matters |
|---|---|
| Logging and sampling | Load-balancer logging is set per backend, and can be off on some and sampled on others. Record the sample rate of each backend before counting; a sampled log holds a share of the requests, so say "the log holds N". |
| Status details | A detail such as a client disconnect or a backend timeout describes the edge's wait, not the server's work: the request can run to completion after the edge gives up. Join to host records by time interval, not by status. |
| Policy outcome | Records separate the enforced outcome from the preview (logged, not enforced) outcome, and name the rule and its priority. A deny rule added mid-incident splits the log into before and after: count each side apart. |
| Sibling routes | A rule written for one path leaves the service's other paths open. List every route the service exposes and check each in the log after the rule went in. |
| Flow logs | Sampled and aggregated: connections, not content, and not every connection. A rule inherited from the organisation or a folder can allow traffic the project's own rules do not show. |
| Clock | UTC. The stamp is when the edge logged the request, which can differ from the backend's own record by the request's duration. |

## Forwarded host syslog (command lines)

| Check | Why it matters |
|---|---|
| Duplicates | A collector can store each line twice (in one case every execution appeared as two rows). Count by a de-duplication key (host, process ID, time, command) and reconcile with the edge's request count. |
| Unmatched requests | Requests at the edge with no matching host row are unrecovered, not absent. Say how many. |
| What is logged | Only what the logger sees: commands run another way leave no row. Check the logging configuration before reading silence. |
| Privacy | Command lines can hold keys, tokens and passwords. Mask on extraction. |

## Identity provider logs (Entra ID, Google Workspace, Okta)

| Check | Why it matters |
|---|---|
| Retention, first | Entra keeps sign-in and audit logs 7 days on the free tier and 30 days with P1 or P2, and upgrading does not bring back older data. Okta keeps the System Log 90 days. Google Workspace keeps most activity reports about 6 months. Export in the first hour, and record the first date held: before it, the answer is "not available", never "nothing happened". |
| Licence and export | Exporting Entra sign-in logs (Graph or a diagnostic setting) needs P1 or higher. Microsoft Graph activity logs exist only on P1 and P2 and are kept only where they were sent. Ask what was exported, where, since when. |
| Four sign-in logs on Entra | Interactive user, non-interactive user, service principal and managed identity sign-ins are separate logs, and managed identity sign-ins appear only in their own. Most token refreshes are non-interactive. A kind not exported is a gap, not a clean result. `scripts/idp_log_read.py` lists the kinds held and missing. |
| A sign-in is not every use | The log shows a token being issued. A stolen refresh token or session cookie used later shows in the logs of the service it is used against, if anywhere. |
| Changes that outlive a password reset | Credentials added to apps and service principals, consent and permission grants, MFA method registrations and resets, federation, domain and SSO trust changes, access-policy changes. Look across the whole retention window, not only the suspected period. On Entra an app credential change shows as two entries, application and service principal. |
| Risk detections | Identity Protection risk events are kept 7, 30 or 90 days by tier. Treat them as leads to check in the sign-in log, not as findings. |
| Who signed in from where | Count distinct public addresses and countries per identity. A non-human identity (service principal, app) signing in from a public address that is not its workload's own is unexplained until matched; investigate it, with its alternative explanations. Managed identity sign-ins carry no IP address: Microsoft leaves it out because the request starts inside Azure, so read the target resource's logs and the Activity Log for where it acted from. |

## SaaS, security and AI service audit logs

| Check | Why it matters |
|---|---|
| Retention | Some API and source-control event logs are kept for days, not months, and a security or AI service's own audit log may be shorter still. Export them in the first pass, before anything else. |
| What they record | The service's view of each API call made with a key: action, caller address, time. Often not the content, and not model inputs or outputs. |

## The customer's cloud security tools

Wiz, Prisma Cloud, Defender for Cloud, GuardDuty and Security Hub, Google Security Command Center, CloudWatch and
Sentinel are often already in place. Use them for what they answer fast, and do not let them stand in for the record.

| Check | Why it matters |
|---|---|
| What they answer fast | The inventory (what exists, where), what can reach what (the attack-path or identity-graph view: which identities can impersonate which, which secrets a workload can read), exposure to the internet, and their own alert timeline. Ask for these early: they set the scope of the cloud hunt. |
| They show now, not then | Posture tools show the configuration as it is today. A permission removed or a rule added since the incident is invisible. Ask whether the tool keeps configuration history, and for how long; otherwise rebuild the state at the time from the audit log. |
| Agentless scans are snapshots | Agentless scanners read cloud APIs and copies of disks on a schedule. What came and went between two scans is not there. A clean scan dates the disk it read, not the intrusion. |
| They see only the logs that are on | Detections built on the cloud's logs (GuardDuty, Security Command Center's Event Threat Detection, Defender for Cloud) cannot fire on data-access or data-plane logs that were off. Some detections depend on them: ask which data sources each detector reads. An absent alert is not an absent event. |
| Their look-back | Alert and finding retention varies by product and tier, and exporting findings can need a higher tier. Ask for the alert export for the whole period, with times in UTC, before it ages out. |
| Alerts are leads | Read each alert back to the native records it was raised on (CloudTrail, the Activity Log, the cloud audit log, the sign-in log) before you cite it. Cite the native record. |
| Read-only, and leave them alone | Ask for a read-only role or exports. Do not change their policies, suppression rules or integrations during the investigation: changes alter what the customer keeps and can erase the trail of what was configured. |
| CloudWatch, Sentinel, other stores | They hold what was sent to them, for as long as their retention says. Ask for the ingestion configuration (which logs, since when, what filter) before reading silence. Ingestion time is not event time. |

## SIEM incidents, tickets and chats

| Check | Why it matters |
|---|---|
| Incident lists | Alert time, classification, assignee and closure give the detection and response timeline. Ingestion time is not event time. |
| Chats, e-mail and tickets | They are the source for what the customer says it did. Record each as "reported by role, at time" and keep it apart from what the evidence verifies. Never reproduce names or message text. |
