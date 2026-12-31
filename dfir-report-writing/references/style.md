# Sentences that survive review

Each rule has a sentence that gets reports sent back and the one that replaced it. The examples are made up.

## Fact, basis, limit

| Sent back | Accepted |
|---|---|
| "The attacker exfiltrated customer data via the API." | "The calculator API returned 96 MB to the attacker's address between 03:58 and 05:20. The contents are not logged, so what data it was, and for how many customers, is not known. The application owner can say what one call returns." |
| "The WAF successfully blocked the SQL injection attack." | "The web firewall blocked 410 requests in which it detected injection text. It logs only the requests it acts on, so requests it passed are not in its log. The application's error log holds 2,300 injection errors in the same hour." |

## Answered is not succeeded

| Sent back | Accepted |
|---|---|
| "The attacker uploaded a web shell (HTTP 200 'Upload OK')." | "The upload function answered 'Upload OK' to a file named `report.jsp` at 04:17:52. No later request for that file is in the load-balancer log. Whether it was written, and where, is not recorded." |
| "Tickets were created for the test addresses." | "The service answered 312 calls with status 200. Its own record shows 287 tickets created." |

## Scope every absolute

"All", "every", "none", "no", "never", "only", "ruled out" and "no evidence" each need a source, a set of systems and a
period, and what that source cannot record.

| Sent back | Accepted |
|---|---|
| "No data left the network." | "All 31 recorded outbound connection attempts from the database server failed. DNS and proxy logs are not held, so those routes are not excluded." |
| "There is no persistence on any server." | "On the 14 Windows servers with EDR records for 1 to 6 March, no new service, task, account or start-up entry is recorded. The Linux servers have no EDR and are not covered." |

## End of record

| Sent back | Accepted |
|---|---|
| "The activity stopped at 21:05." | "The jobs ran every minute to 21:05, the end of the record held." |
| "The attacker left on 3 March." | "The attacker's address is last seen at 18:40:09 on 3 March in the sources held." |

## Say what it does not mean

Put the limit next to the fact it limits, in the same paragraph, often in the next sentence.

- "No logged command changes a payment file. That is not the same as saying no payment was changed."
- "'Done' means a record shows the action; it does not mean the risk is closed."
- "These are sizes of replies the devices logged as sent. They are not a count of stolen records."

## The customer's own statements

| Sent back | Accepted |
|---|---|
| "The attacker was blocked at the firewall on 5 March." | "The IT team reports blocking the address at the firewall at 09:30 on 5 March (reported, not verified: no firewall log or change record has been received)." |
| "The SOC responded to the alert at 07:20." | "The EDR raised a high-severity alert at 07:20:44. It was closed at 08:02 as 'false positive'. No containment action is recorded." |

State what happened to an alert as fact, with times. Leave judgements about people out.

## Inference, labelled

| Sent back | Accepted |
|---|---|
| "The attacker obtained the password from the config file." | "The password is in plain text in a configuration file on the application server, which the attacker controlled from 05:31. Its first use is at 07:48. That it was read from there is probable; no record shows the read." |
| "This was a sophisticated, targeted APT attack." | "The first hour looks like broad scanning. From 02:30 the requests are aimed at lending and payments by name. Who the attacker is, is not known." |

Words that claim more than a record can show: sophisticated, advanced, nation-state, APT, obviously, clearly,
undoubtedly, must have, certainly. Leave them out.

## Numbers

- A unit every time: requests, log lines, sessions, distinct accounts, bytes. "1,870 requests", not "1,870 hits".
- A time and zone for every count over a period.
- A range when the counting rule changes the answer: "11.8 to 19.4 MB depending on how repeated rows are counted", and
  say which rule gives which end.
- "The log holds N" for a partial log.
- The same figure everywhere it appears. Search for every old figure after a revision.

## Plain words

- The customer's names for their systems. An address gets its role the first time: "the loan application server
  (192.0.2.17)".
- People by role. Accounts by name only where the customer must act on them.
- Never a password, key, token or session value, even partly. Say where it is and that it must be changed.
- No internal notes, file paths of your own working files, script names, "TBD", or drafting history.
- Short sentences. One fact per sentence where you can.
- Active voice with the record as subject when the actor is not known: "The log shows", "The account logged on".
