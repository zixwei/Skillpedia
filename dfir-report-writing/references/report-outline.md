# The incident report, section by section

Every example below is from one made-up case, "Example Bank": an attacker came in through a mortgage-calculator API
on 3 March, reached a Linux application server, and from there a Windows payments server. Times are UTC+4.

## Contents

- 1 Cover line
- 2 Status banner
- 3 Summary
- 4 Figure 1: the path
- 5 Do first
- 6 Can be said, cannot be said yet, what would close it
- 7 Timeline
- 8 Findings
- 9 Detailed account, stage by stage
- 10 What left, by route
- 11 Where containment stands
- 12 Evidence and its limits
- 13 Indicators
- 14 Points for you to confirm
- 15 Questions and answers
- 16 Differences from earlier reports
- The final report

## 1 Cover line

Customer, title, interim or final, version, the position time, what evidence it rests on, the zones.

> **Example Bank: interim investigation report.** Interim report, version 2.1. Prepared for Example Bank by <firm>.
> Position as of 23:40 UTC+4 on 6 March (19:40 UTC), from evidence received up to that time. Times are UTC+4; the
> timeline also gives UTC. This is an interim report: the investigation is not complete, and the section on evidence
> says what has not yet been examined.

Never rebuild under a version number that may have been shared. Bump it first.

## 2 Status banner

The position word, then the fact that matters most, then what is still live. Two sentences at most, set apart.

> **Not contained.** An attacker reached the payments server on 3 March, copied the bank's file-transfer keys, and left
> scheduled root jobs that were still running on the loan application server at 21:05 on 6 March, the latest record
> held.

Not: "The incident is under investigation." The reader already knows that.

## 3 Summary

Five to seven bullets. Each is a fact with a number and a time. One says how it got in, one says how far it went, one
says what left, one says what is still open. Put a limit next to the fact it limits.

> - The way in was a public mortgage-calculator call that needs no log-in, and an upload function that writes where
>   the caller says.
> - From the loan application server the attacker used a service account's password, read from a configuration file,
>   to log on to the payments server (212 log-ons, 3 March only).
> - On the payments server the attacker ran commands as the system and copied the file-transfer keys and about 6 MB
>   of payment folders. No logged command changes a payment file. That is not the same as saying no payment was
>   changed.
> - Up to 140 to 155 MB of replies went back to the attacker over three routes. For the largest, 96 MB from the
>   calculator API, the contents are not known.
> - Still open tonight: the root jobs, one stolen account still logging on every minute, the file-transfer keys not
>   replaced.

## 4 Figure 1: the path

See `figures.md`. Number the steps in order. Put the deepest system reached on the right. Show what held as well as
what failed.

## 5 Do first

Numbered, most urgent first. Each action: what and where; the order, with what to preserve before it; the trap; and
**Check:** something the customer can observe that proves it is done. End with who must approve changes to production.

> 1. **Remove the root jobs on the loan application server.** In this order: copy `/etc/cron.d` and the scheduler log;
>    capture memory (the server has not been restarted since February); then isolate the server; then remove the
>    jobs. Do not reset root's password first: on the second server the expired password is what is stopping the jobs.
>    **Check:** no new line from the attacker's folders in the scheduler log for ten minutes.
> 2. **Disable the service account and remove its administrator rights on the payments server.** Warn the core
>    banking team first: their interface job uses this account, so give it a new one before the old one is disabled.
>    **Check:** no successful log-on by the account on any domain controller after the change.
>
> Steps 1 and 2 change production systems. They need your incident commander's go-ahead and the system
> administrators' review before they are run.

Write the trap. It is what an experienced responder knows and a runbook does not.

## 6 Can be said, cannot be said yet, what would close it

Three columns, on page one. This is the closure wording: it stops "contained" being read as "closed".

| Can be said now | Cannot be said yet | What would close it |
|---|---|---|
| The payments server and the loan application server were compromised. | That it is contained. | Root jobs removed and checked; accounts reset. |
| File-transfer keys and payment files were sent out. | That no payment was changed. | Payment reconciliation with the banks for 1 to 6 March. |
| Passwords for two service accounts are known to the attacker. | How many customers' data left, or which. | The application owner's answer on what the calculator replies contain. |

## 7 Timeline

The first 24 hours as a swim-lane figure (`figures.md`), then a table with local time and UTC side by side. One event
per row, the time to the second where the record gives it.

| UTC+4 | UTC | Event |
|---|---|---|
| 3 Mar 01:12:40 | 2 Mar 21:12:40 | First request from the attacker's address. Port scans and path guessing follow. |
| 3 Mar 03:58:02 | 2 Mar 23:58:02 | The calculator API starts returning replies of several megabytes. |

## 8 Findings

Above the first finding, define the outcome and confidence words (see SKILL.md). Then each finding:

> **6. The attacker ran commands as root on the loan application server, first through planted scheduled jobs, then
> through a web shell**
> Succeeded · confirmed
>
> Root scheduled jobs that run scripts from the shared upload folder appear from 05:31 on 3 March. The web shell
> answered from 07:02:15 and took 1,410 requests up to 18:40:09. The application runs as root, so anything it writes is
> written as root. How the first job file was written is probable (the upload function), not shown.
> **Evidence.** Load-balancer rows with the commands in the address; application server logs; the recovered web-shell
> archive, read as text. **Limit.** 41 commands were sent in request bodies and are not logged.

The title is the finding, in a sentence. "Web shell" is a topic; "The web shell is still deployed; whether it has been
used since 3 March is not recorded" is a finding. Number findings and keep the numbers stable across versions.

A finding that the records do not support yet still gets a number, with **Not recorded · possible**, so the reader
sees it was looked at:

> **16. Two more web servers need a look on the host**
> Not recorded · possible
> One answered an exploit request with status 200 on 6 March and the web firewall only alerted. We do not count it as
> compromised.

## 9 Detailed account, stage by stage

One stage per step of the path, lettered A, B, C, with the system and the time span in the heading. Same sub-heads in
every stage, so the reader learns where to look:

- **What happened**: time-stamped bullets.
- **How much**: the counts and sizes, each with its counting rule.
- **How it worked**: the weakness, in one paragraph.
- **How we know**: the sources.
- **What blocked** or **What failed**: the controls that held. Say this every time; it is what the defenders need.
- **Not known**: each gap, with what would settle it.

## 10 What left, by route

| Route | Size | Counting rule | What it was | Exposure |
|---|---|---|---|---|
| Calculator API replies | 96 MB | Sum of reply bytes on 6,120 rows | Not recorded | Cannot be determined |
| Web shell replies | 21 MB on the wire | Sum of reply bytes on 1,410 rows | About 6 MB of payment folders, once decoded | Confirmed |

Say under the table that these are sizes the network devices logged as sent, upper bounds per route, not a count of
records, and that routes the logs do not cover are not in it.

## 11 Where containment stands

Four columns: **Still happening**, **Open, not yet closed**, **Not known**, **Done, per records**. Under it: "Done
means a record shows the action; it does not mean the risk is closed." Customer statements with no record go under
"Not known" as "reported, not verified".

## 12 Evidence and its limits

The coverage figure (`figures.md`), then one bullet per gap that changes a conclusion: "No log shows all clients of the
onboarding site, so nothing can be said about other addresses on that site." Then **Still needed, most useful first**,
each item with the system, the period and the question it would settle.

## 13 Indicators

| Indicator | What it is | Use |
|---|---|---|
| 198.51.100.23 | Attacker address, 3 March | Block |
| `/upload/k3x9.jsp` | Address the web shell answers on | Block at the web firewall; search all web logs |
| User agent `curl/8.x` | A tool the address used | Watch only: common tool, do not block |

Say whether outside look-ups were made. Look-ups on an attacker's address can alert them; they need the incident
commander's approval.

## 14 Points for you to confirm

Numbered questions only the customer can answer, each specific enough to answer in a line: "Was any security testing
authorised on 3 March, and from which addresses?" "Who requested the change to firewall rule 412?"

## 15 Questions and answers

Answer in the first sentence. Then what the records show, what they cannot show, and what would settle it.

| Question | The shape of a good answer |
|---|---|
| Who is the attacker? | "Not known." What the logs do show (one address, these tools), that no outside look-ups were made, and why. |
| Were we targeted, or was this opportunistic? | What the first hour looks like, what changes after it, and that which it was at the start is not shown. |
| How did they get in? | The weakness, the time, the confidence, and what is probable versus shown. |
| How did they get from A to B? | The conditions that lined up ("three things lined up ... removing any one would have stopped this step"). |
| Was money moved, or any record changed? | What the logged commands show, what is not logged, and the reconciliation that would answer it. |
| Was customer data taken? How many customers? | The routes, what is known of each, why a count cannot come from logs, and what would give one. |
| Is the directory (or core system) compromised? | What was used, what was only requested, what has not been reset, and the instruction: "treat it as exposed until ..." |
| Is the attacker still inside? | The last sight of the attacker, and separately whether their access remains. |
| Why did it stop at T? | "Not known" if no record shows a block. Never invent a reason. |
| Are two incidents the same people? | What links them, what does not, and that it is not ruled out. |
| Was there anything before? | What period and which addresses the records cover. |
| Why did the security tools not stop it? | What each tool logged, what mode it was in, what alerts were raised and what happened to them. Facts, no blame. |
| Did the last penetration test cover this? | Which weaknesses were in its scope and findings, compared line by line. |
| Must we notify? | The candidate awareness times and the deadline under each; counsel confirms. |

## 16 Differences from earlier reports

When a report, note or message has already gone to the customer: what was said, where, what is correct, why it
changed. Never change a number silently.

## The final report

Same order. The banner's position becomes the closure assessment. Add, after the stage-by-stage account: **why it
worked, and what held** (the conditions, not the people), **impact** (per data set and per business record), and the
**remediation plan** by horizon (now, 72 hours, 30 days, 90 days), each action with owner, steps, order and proof. The
questions and answers stay: by now the board will be asking them.
