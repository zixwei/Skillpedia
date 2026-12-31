# Time-ordered reconstruction of attack attempts

Build this when the customer asks to see the attack "in sequence", "attempt by attempt" or "what worked and what did not", or when you need to settle what a control really stopped.

It is one list in time order across every layer, one row per request, statement, command or message, each with one outcome. A short summary says what worked, what was stopped or failed, and what the logs cannot show. Joining layers request by request also finds things a per-log analysis misses: requests one layer never saw, replies that were not effects, and "blocked all" claims that do not hold.

## 1. One schema for every source

Write one extractor per source. Each emits the same columns, already masked.

| Column | Content |
|---|---|
| time | In the customer's operating zone, converted with the proven offset for that source |
| front | The system or layer attacked, in the customer's words |
| source, source group | The client address as recorded, and its group (section 2) |
| target | Host, path or function. Token-like path parts are masked |
| technique | What was attempted, in plain words |
| sent | The attack text only, masked. Never request bodies, never values of ordinary form fields |
| control action | What the perimeter record says: blocked, matched, passed, the allow rule's name, or no record |
| reply | Status, size, time taken |
| result | One sentence that gives the basis for the outcome |
| outcome | Blocked, Failed, Answered, Succeeded, Not recorded; Context for response actions and other events that are not attempts |
| reference | Source name and a stable row ID |
| count | When one row stands for several identical records |

Give each row a stable ID with a prefix per source. Every sentence in the summary can then cite rows, and a reviewer can find them.

## 2. Source groups

Group addresses by behavior, not by reputation or country.

- Attacker pools: the same tool signature, targets and hours.
- Single addresses active in the same period with no proven tie: label them "link not established".
- The attacker's own servers (call-back targets).
- Responder and retest addresses, for the customer to confirm.
- The customer's offices and staff.
- Internal relays, such as a website server calling a back end on a visitor's behalf.
- "Source not recorded" where the log has no client address, and "caller not logged" for services that record none.

Withhold values sent by sources outside the attacker groups unless they carry attack syntax. They may be a genuine customer's input.

## 3. Outcome rules per front

Write the rule for each front in the Read me sheet and apply it in code, so the same reply always gets the same outcome. State the basis in each row's result text.

- "Blocked" comes from the control's action field for that request ID, not from the presence of a log line.
- Status alone is never success. Combine status, size and time, proven against baseline days or a back-end record.
- A relayed call answered with 200 is Answered until a back-end record shows the effect. In a past case a service answered 200 for hours while registering nothing.
- A command wrapper with no record of the program it started is Not recorded, not Failed.
- Where a back-end record exists, match it to the front-end request inside a stated time window and use each record once.
- When a result looks too good or too bad (every log-in succeeded, nothing was blocked), suspect the classification first.

## 4. Joining layers

- Convert every source to one zone, and prove each offset with an event seen in two sources.
- Match edge to web server in passes: exact (time, action, status, size), then interval (the edge stamp falls between the web request's start and end), then order of arrival inside dense bursts. Report how many matched in each pass and how many stayed unmatched.
- Consume all known-legitimate traffic first: staff, allow-listed testers, the site's own calls, monitoring. Otherwise it is left over and looks like attack traffic.
- Requests in the web server log with no edge record stay in the list, marked "source not recorded". Justify treating them as attack traffic from the baseline (for example, no such request to these actions in the days before) and say that a few genuine ones may be among them.
- Back-end records (database statements, messages, tickets) usually name no caller. Join by time and sequence, and say so.
- Drop background traffic that runs at the same rate before the attack, and count what was dropped on the coverage sheet.

## 5. The workbook and summary

Main workbook:

| Sheet | Content |
|---|---|
| Read me | What this is, outcome words, counting units, clocks, source groups, limits, points for the customer to confirm |
| Key events | The first and last of each technique, each first success, each change of method, each response action |
| Runs | Bursts (same group, front and technique with short gaps): first, last, count, outcome mix |
| By hour | Front by outcome per hour, with SUM formulas. Back-end records go in their own columns outside the totals so nothing is counted twice |
| Totals | Per front per outcome |
| Sources | Each address or group: first, last, fronts, counts |
| Coverage | Per log: period held, what it records and cannot, rows used, rows dropped and why |
| Before the window | Scans and bursts in the preceding weeks, with the question whether they were authorized |

Detail workbooks hold one row per request, one workbook per layer, so the main file stays small enough to open.

The summary is a Word document of under ten pages: what this is; what worked; what was stopped or failed; what the logs do not show; the key events as a table; one row per front with counts by outcome and a one-line reading; what the joined logs add to the incident report; limits; points to confirm. Say plainly that "Succeeded" means the action did what the caller asked, and does not by itself mean data left.

## 6. Checks before it goes out

- Every row falls in exactly one hour bucket and one front, and the detail rows add up to the totals.
- Each extractor's total reconciles with an independent count.
- No Succeeded without a stated basis. No "blocked all" without a search of what the control passed.
- Equal figures from different sources are not presented as the same thing.
- The privacy scan is clean on every file, the workbooks open with no error cells and the formulas recompute.
- Whatever the joined view changes in the incident report is listed for the engagement lead. Do not let the two disagree silently.
