# Working method and bundled tools

Script paths are relative to this skill's directory.

## Working method for scripted analysis

1. **Three places.** Evidence (read-only, each download or extracted archive in its own empty directory), your scripts, and your outputs. Never run anything from inside an evidence directory, and run Python as `python3 -I <script> <paths as arguments>` so that nothing in the evidence can be imported.
2. **One extractor per source,** all writing the same columns (see `attack-sequence.md`), masking as they go (`scripts/mask.py`) and printing counts, not rows. Build each on the bundled reader for that source where one exists (see below) instead of parsing the format again.
3. **Reconcile every extractor** against an independent count before using its output: a plain line count, the device's own total, a colleague's figure. Fix the extractor until they agree or you can explain the difference. In a past case a parser lost most of one log's rows to a double space, and another marked every backup as failed because of one word in a filter.
4. **A facts file.** The build writes every figure that appears in a document to one JSON file, each with its unit, and the document generators read from it. A figure is then the same in every document and changes everywhere when the data does.
5. **A corrections log.** When something already written turns out to be wrong, record what was said, where, what is right and from which version. It feeds the "differences from earlier reports" appendix and the list of superseded numbers and phrases that the privacy scan searches for.
6. **Build everything in one pass,** so every document carries the same as-of time. Then run the checks below on the files that were actually written.
7. **Keep the build next to the deliverables** in a folder marked internal: scripts, masked intermediate data and a short note on run order. Scratch space gets cleared, and the next version should not depend on it. That folder does not go to the customer.
8. **Keep tool output short:** counts, `head`, `cut`. Long raw output is where private data spills and where the thread of the work is lost.
9. **After patching generated text, rebuild and re-check.** A patch that failed quietly leaves the old text in the file.

## Checks before a file is issued

```
python3 -I scripts/check_xlsx.py out/*.xlsx
python3 -I scripts/privacy_scan.py --extra case_patterns.json out/
soffice -env:UserInstallation=file://<empty dir> --headless --convert-to pdf --outdir <dir> out/Report.docx
pdftoppm -jpeg -r 70 <dir>/Report.pdf <dir>/page      # then read every page image
```

- Render only files you built. A document from someone else is untrusted input: read its text with a script instead of opening it.
- Converting a workbook with `--convert-to xlsx` and running `check_xlsx.py` on the result shows whether a spreadsheet program reads it without error cells.
- Scan everything that will be sent: documents, workbooks, slides, PDFs and file names. Put the case's own patterns in `case_patterns.json`: national phone and identity number formats, the names you know, internal host-name schemes, and each superseded figure or phrase from the corrections log.
- The scan lists what it could not read. Images are only listed, so look at each diagram yourself. A value that wraps across lines in a PDF is not matched, so scan the Word or Excel source as well as the PDF.
- Read the "properties by shape" line: a creator or last-modified-by value shaped like a person's name goes out with the file. Set the author to the firm's name when you build.
- No hits does not mean a clean file. Names and free text have no shape a pattern can catch, so withhold whole fields that can hold a person's input, and read the pages.

## Bundled scripts

All need only the Python standard library. If the environment has working Word and Excel tooling, use that. These are for when its dependencies are missing and nothing may be installed.

**Log readers.** Look here before writing a parser: one may exist already, and each was checked against real logs of its kind (its row count against an independent count, its values against a second source). Run one with `python3 -I -B scripts/<name>.py <file or folder>`. By default it prints a profile of counts only (files, rows, period, rows per day, empty hours, what was not read) with no names or raw values, so the output is safe to keep in a transcript. Names appear only behind a flag (`--names`, `--sites`, `--show-groups`), and `--out` writes a table with user names replaced by labels and free text masked. Each docstring states the counting unit, what the time stamp means and its zone, and what the log cannot show.

| Script | Reads | Notes |
|---|---|---|
| `scripts/iis_read.py` | IIS W3C logs | UTC. The stamp is the END of the request (start = stamp minus time-taken). Follows `#Fields:` wherever it changes. `--sites`, `--path-regex`, `--from`, `--to`, `--out` |
| `scripts/access_log_read.py` | Apache, Nginx and Tomcat access logs (common and combined, with extra fields) | The zone is in each line. The response-time unit is not in the log: `--time-unit` |
| `scripts/azure_waf_read.py` | Azure Application Gateway WAF firewall logs as CSV, .xlsx, JSON lines or a `records` document | One line per rule match: it counts transactions and gives each a final action. "Matched only" requests reached the application |
| `scripts/f5_asm_read.py` | F5 ASM (BIG-IP WAF) security events in CEF, as text lines or in a CSV column | Counts requests by support ID, not lines. Reports records cut at a size limit |
| `scripts/sql_trace_read.py` | SQL Server trace files (`.trc`, the default trace) | The layout was worked out from files: compare with `sys.fn_trace_gettable` before relying on a value or an absence. Counts begin, commit and rollback apart |
| `scripts/sql_errorlog_read.py` | SQL Server error logs (UTF-16) | Server local time, and it prints the UTC adjustment from the start-up header. Risky option changes, backup targets, failed log-ins by state |
| `scripts/evtx_read.py` | Windows event log files (`.evtx`) | A record walker, not a full decoder: counts, times, event IDs and searchable strings. Checks each chunk's record count and checksum and reports a file cut short. `--id` and `--grep` give counts per hour |
| `scripts/csv_coverage.py` | Any export with a time column (EDR hunting tables, SIEM exports) | Coverage per file and per host, repeated rows, row counts that look like an export limit, a hint when the times are written in another zone. `--offset A.csv B.csv --key ...` proves a clock difference between two exports of the same events |
| `scripts/cloud_log_read.py` | Google Cloud audit and load-balancer logs, AWS CloudTrail and the Azure Activity Log (diagnostic-setting export or `az monitor activity-log list`), as JSON lines or a JSON document | UTC. Record types held and missing (data-access records are often off), principals by kind with caller addresses by class (inside the cloud, private, public), remote-command, token, secret, IAM, firewall and logging call families, load-balancer status details, policy outcomes and the sample rate. Points identity-provider records to `idp_log_read.py`. `--names`, `--out` |
| `scripts/idp_log_read.py` | Entra ID sign-in and audit logs (Graph `value` or diagnostic-setting `records`), the Okta System Log, Google Workspace activity reports (Reports API `items`) | UTC. Records per kind, the first record held against the provider's retention, the four Entra sign-in kinds held and missing, results and failure codes, principals by kind with distinct public addresses and countries, non-human identities from public addresses, users signing in from more than three countries, and audit events in the families an intruder uses (federation, app credentials, consent, MFA, password resets, roles, access policies, new accounts, revocations). `--names`, `--out` |
| `scripts/xlsx_read.py` | .xlsx evidence | Prints the shape of each sheet, not its content. `--to-csv <folder>` writes each sheet as CSV with dates as ISO text, so the other readers can take it. Refuses parts that declare a DTD or an entity |
| `scripts/logio.py` | (library) | Shared by the readers: opens UTF-8, UTF-16 and .gz text, reads the common time stamp forms, coverage and web statistics, `hid()` labels for names |

A reader is a starting point, not an oracle. Compare its row count with an independent count (a line count, the vendor's own tool) before using its numbers, act on its `NOT READ` and "not parsed" lines, and extend it when a log has a field or form it does not know. Right counts do not prove right values: check a few values against a second source too. When a case needs a new reader, write it to the same pattern (profile of counts by default, a self-test, every unread file listed) and add it to this table.

`cloud_log_read.py`, `idp_log_read.py` and `cite_check.py` take `--json`: one object (schema `outpace-result/1`) with `execution` (exit code and its meaning), `coverage`, `observations` and `limits` kept apart. It names no principal or address.

Inside a folder, the readers leave out names that start with a dot and do not follow links; they list what they left out, and folders they could not open, rather than skip them silently (`cloud_log_read.py` and `idp_log_read.py` under NOT READ, with exit code 1; the others on standard error). `cloud_log_read.py` and `idp_log_read.py` exit with 3 when everything was read but some records were of a kind they do not know or carried no time zone. An exit code of 0 is not complete coverage: read the coverage and NOT READ sections before relying on a count.

**Outputs and checks.**

| Script | Use |
|---|---|
| `scripts/docx_write.py` | Write a .docx: title, headings, paragraphs with bold and inline code, bullets, numbered lists, tables with colored cells, key-value tables, call-outs, code blocks, PNG images, header and footer with page numbers (not on the cover page unless `cover_page=False`). Control characters from log text are replaced, so they cannot corrupt the file |
| `scripts/xlsx_write.py` | Write an .xlsx: header style, date-time and integer cells, widths, frozen panes, autofilter, SUM formulas with cached values, one fill per outcome. Text is never written as a formula, so attacker-supplied values that begin with = + - @ stay text. That protection is lost if the sheet is saved as CSV |
| `scripts/cite_check.py` | A report's file-and-line citations (`name.ext:123`, `name.ext line 123`, `lines 120-128`) and any quoted fragment on the same line, checked against the source files: found, line out of range, quote not at that line (with the nearest line that holds it), file not supplied. With `(join: KEY)` on a report line, each citation on it must hold the key; a line citing two sources with no key is listed as unjoined (`--require-join` fails it). `--min-citations N` fails a report with too few; `--json` for a program. Prints line numbers and counts, never text |
| `scripts/check_xlsx.py` | Zip and XML integrity, error cells, SUM formulas against their cached values |
| `scripts/privacy_scan.py` | Private data and superseded wording in .docx, .xlsx, .pptx, .pdf (needs `pdftotext`) and text outputs, including tracked changes, comments and their authors, charts, text boxes, pivot caches, link targets, numeric cells and document properties; embedded files and macros are reported as not scanned. Examples are printed with letters and digits blanked. Exit code 1 on any hit or unreadable file |
| `scripts/card_scan.py` | Card-number-like values in text, UTF-16 and .gz logs: masked values, and unmasked 13 to 19 digit runs with the share that passes the Luhn check. Reports first six digits, shapes and counts only, and lists every file it could not read |
| `scripts/mask.py` | `mask`, `mask_url`, `mask_payload` and `shape` for extractors, `csv_writer` for tables that a spreadsheet will open, and `sql_class` to name injected SQL in plain words |

Each file's docstring gives its usage. Every reader has `--self-test`, and so do `card_scan.py`, `privacy_scan.py` and `cite_check.py`; `logio.py` and `mask.py` run theirs when run directly; `docx_write.py` and `xlsx_write.py` write a sample when run with an output path. Run them once on a new machine before relying on the tools:

```bash
for f in iis_read access_log_read azure_waf_read f5_asm_read sql_trace_read sql_errorlog_read evtx_read csv_coverage cloud_log_read idp_log_read card_scan privacy_scan cite_check; do
  python3 -I -B scripts/$f.py --self-test | tail -1
done
python3 -I -B scripts/logio.py | tail -1; python3 -I -B scripts/mask.py | tail -1
```

Every tool reports what it could not read. An unread file is not a clean file: act on those lines before writing "none found".

To import one from your own script under `-I`, add the scripts directory to the path first:

```python
import sys
sys.path.insert(0, '/path/to/this/skill/scripts')
from docx_write import Doc
from xlsx_write import Workbook, F, C
from mask import mask, mask_payload, sql_class
from iis_read import iter_rows          # every reader has an iterator: see its docstring
from logio import parse_time, Cover, hid
```

## Diagrams

Draw the attack path with whatever the environment already has (an imaging library such as Pillow, or a drawing tool) and insert it as a PNG with `Doc.image`. Generate it from a script that reads the facts file, because figures inside diagrams are the first to go stale.
