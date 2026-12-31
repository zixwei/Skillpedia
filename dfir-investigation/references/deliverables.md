# The deliverable pack

Five documents, a diagram and a hand-over note. For a small incident they become sections of one document in the same order. Each has one reader and one job; keeping them apart stops the executive view from squeezing out the forensic detail and stops the remediation steps from being buried in narrative.

## Contents

- Rules for every document
- 0. Closure assessment and service restoration plan
- 1. Incident report
- 2. Remediation plan
- 3. Data exposure and regulatory advice
- 4. Evidence status and outstanding requests
- Attack path diagram
- Hand-over note to the engagement lead

## Rules for every document

- **Cover:** customer, title, version, as-of time in the customer's zone, "evidence received up to", classification, and what it replaces.
- **First page answers the reader's question.** Decisions come before detail.
- **The customer's system names**, a glossary for technical terms, and one stated time zone.
- **Stable IDs:** findings F1, F2; actions A1, B1; evidence items E-1; questions Q1. Documents cite each other by ID, and an ID never changes meaning between versions. Add new items at the end instead of renumbering.
- **Confidence on every finding** (directly observed, corroborated, inferred, reported, unknown) with an evidence reference.
- **Mask** names, user names, customer and account numbers, e-mail addresses, phone numbers, card numbers (shape only), credentials, tokens and cloud tenant or subscription IDs. Staff appear by role.
- **Keep out** internal working notes, the names of your own scripts and drafting history.
- **End with numbered points for the customer to confirm.**

A finding and an action look like this:

| ID | Finding | Confidence | Evidence |
|---|---|---|---|
| F7 | The reporting API returned account statements to requests that carried no session, from 09:10 on 3 March to 16:45 on 5 March. 412 distinct account numbers were asked for and 388 replies carried data. | Corroborated | Web server log rows W-000101 to W-000512; application log |

| ID | Action | Why | Steps and order | Owner | Proof it is done |
|---|---|---|---|---|---|
| A4 | Require a session on every function of the reporting API, and check on the server that the caller owns the account asked for | F7 | Deploy the fix to the public interface and to the service behind it. Then re-run the three test requests in Appendix B; each must be refused. Do this before the API is re-opened. | Application team | Web server log shows the three test requests refused with status 401 |

## 0. Closure assessment and service restoration plan

Reader: the CISO, who has to assure management and decide what comes back when.

1. **Summary for management.** The position in one line (for example "contained in practice, not closed"). Then three lists: what can be said now, what cannot be said yet, what would close it.
2. **The incident end to end**, one page, with the diagram.
3. **Closure assessment.** The tests applied and the result of each; what the latest evidence settled; what is still open.
4. **Bringing services back, one at a time.** Rules for the whole exercise; where each service stands now; then one stage per service with preconditions, steps, tests (including a re-run of the attack path, which must now be refused), sign-off, watch items and rollback trigger. A sign-off sheet at the end.
5. **What to watch while services return:** specific signals and where to see them.
6. **Declaring the incident closed:** the conditions and who signs.

Appendices: response actions and their status (reported, verified, contradicted); evidence received and still missing.

## 1. Incident report

Reader: the security team, auditors and, later, the regulator.

1. Summary
2. Scope, evidence and limits: sources with what each cannot show; method; clocks; investigation cut-off; who operates the monitoring
3. What happened: by phase or by front, in separate waves where the evidence supports them, then detection and response
4. Timeline
5. Findings: the table above. Where hosts were compromised, add findings per host from the asset matrix: process ancestry, persistence, privilege and identity, network
6. Impact
7. Containment status
8. Why it worked, and what held
9. What we do not yet know, and the alternative explanations tested

Appendices: indicators, each marked block, watch or do not block; hunting queries that can be re-run (query, range, zone, result count); event and row references or the evidence workbook; terms used; revision history and differences from earlier reports (what was said, where, what is correct, why it changed).

## 2. Remediation plan

Reader: the people who will do the work.

1. How to use this plan: status, priorities, owners
2. Part A. Contain (now)
3. Part B. Remove and verify (within 72 hours)
4. Part C. Fix the causes (within 30 days)
5. Part D. Strengthen (within 90 days)
6. Later parts for actions added in later versions

Appendices: exact checks and commands per platform; a checklist for the first hours.

Every action names what and where, why (finding IDs), the steps in order, what breaks if the order is wrong, the owner and the check that proves it is done. Name the public interface as well as the service behind it, and extend the action to other applications on the same servers. Commands are syntax-checked and reviewed by the system's own administrator before they are handed over.

## 3. Data exposure and regulatory advice

Reader: the CISO, legal and compliance.

1. Summary
2. What data was exposed: per data set, what, how many, confidence, basis
3. Routes out: per route (replies to requests, outbound connections, DNS, files written, messages sent, accounts used) the evidence for, the evidence against, and what cannot be determined
4. Assessment
5. Should the customer notify: each regulator and contractual duty, with the clock under each candidate awareness event
6. What can be told to the regulator today: facts only
7. Customers: whether and what to tell them
8. Decisions for the customer
9. Sources and limits: which rules were read in the original and which from summaries. This is not legal advice; counsel confirms.

## 4. Evidence status and outstanding requests

Reader: whoever collects the logs.

1. Where the evidence stands: outstanding items in order of value to closure; status of each earlier request; new requests
2. Preserve first: what not to clean up, restart or overwrite
3. What is held now, with coverage
4. Evidence requested: ID, item, system, period, format, priority, and the question it would settle
5. Systems in scope: the asset map as understood, for the customer to correct
6. Questions for the customer
7. How to deliver

Check each request against everything the team already holds, including what colleagues received, before it goes out.

## Attack path diagram

One page, left to right: internet, edge controls, applications, back end, host. Each arrow carries what was attempted and its outcome, colored by outcome (worked, stopped, not known). Show the controls that held as well as those that failed. Use roles, not names or addresses that need masking. Add alt text. Add a second diagram for escalation steps if the first gets crowded. Figures inside diagrams go stale first, so check them against the text after every revision.

## Hand-over note to the engagement lead

1. **Time-critical:** anything that can cause harm before the report is read.
2. **The question that could change the picture.**
3. **Position:** what can be said, what cannot be said yet.
4. **Files:** name, pages, what each holds.
5. **What changed** since the last version, and corrections to anything already sent.
6. **Decisions that are yours:** wording, labels, positioning, deadlines.
7. **Check before sending:** assumptions made, claims taken from others and not verified, checks run and not run, sections read in full versus spot-fixed.
8. **Housekeeping:** what was copied where, any private data that appeared in tool output, and confirmation that nothing was sent or posted.
