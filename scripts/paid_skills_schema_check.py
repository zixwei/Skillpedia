#!/usr/bin/env python3
"""Read-only checks for docs/paid-skills-schema.sql (design only).

B2-R: lexical scan (nested block comments, line comments, string
literals, dollar-quoted bodies) then statement whitelist: only
BEGIN/COMMIT/CREATE TYPE|TABLE|INDEX|UNIQUE INDEX|FUNCTION|TRIGGER
with closed object-name sets. ALTER/DROP/extra/duplicate objects fail.
Per-table column set is closed and exact; FK/UNIQUE/CHECK/trigger
anchors required. `--selftest` asserts baseline PASS first, then
planted violations must all FAIL.
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SCHEMA = ROOT / "docs" / "paid-skills-schema.sql"
DESIGN = ROOT / "docs" / "paid-skills-design.md"

TABLE_COLUMNS = {
    "users": {"id","google_sub","email","display_name","created_at","deleted_at"},
    "author_profiles": {"user_id","public_name","homepage_url","tax_residence_hint","agreement_version","created_at"},
    "payout_accounts": {"id","author_user_id","provider","provider_account_id","status","kyc_completed_at","created_at","updated_at"},
    "skill_listings": {"id","slug","author_user_id","pricing_mode","updates_policy","updates_months","risk_grade","hub_content_ref","preview_confirmed","listed","created_at","updated_at"},
    "skill_price_versions": {"id","listing_id","amount_cents","currency","effective_from","created_by"},
    "orders": {"id","buyer_user_id","listing_id","price_version_id","author_user_id","status","amount_cents","tax_cents","platform_fee_cents","gateway_fee_cents","currency","provider","provider_checkout_id","provider_payment_id","license_terms_version","updates_policy_snapshot","idempotency_key","paid_at","created_at","updated_at"},
    "payment_events": {"id","provider","provider_event_id","event_type","order_id","payload_sha256","received_at","processed_at"},
    "entitlements": {"id","buyer_user_id","listing_id","order_id","status","granted_at","revoked_at","revoke_reason"},
    "refunds": {"id","order_id","provider","requested_by","reason","amount_cents","status","provider_refund_id","idempotency_key","decided_at","executed_at","created_at"},
    "disputes": {"id","order_id","provider","provider_dispute_id","reason","amount_cents","status","evidence_due_at","created_at","closed_at"},
    "download_audit": {"id","entitlement_id","buyer_user_id","listing_id","ip_sha256","downloaded_at"},
}
TYPES = {"pricing_mode","payout_provider","payout_status","order_status",
         "entitlement_status","refund_status","dispute_status","updates_policy"}
FUNCTIONS = {"orders_snapshot_guard","price_version_guard","entitlements_guard",
             "refunds_guard","disputes_guard","download_audit_guard",
             "refunds_sum_guard","forbid_mutation"}
TRIGGERS = {"orders_snapshot_guard_t","price_version_guard_t","entitlements_guard_t",
            "refunds_guard_t","disputes_guard_t","download_audit_guard_t",
            "refunds_sum_guard_t","price_versions_immutable_t","orders_no_delete_t",
            "refunds_no_delete_t","payment_events_no_delete_t"}
INDEXES = {"orders_buyer_idx","orders_author_idx","orders_provider_payment_idx",
           "entitlements_one_live_idx","entitlements_buyer_idx",
           "refunds_provider_refund_idx","download_audit_entitlement_idx"}
FORBIDDEN = [r"card_number",r"\bcvv\b",r"\bcvc\b",r"bank_account",
             r"routing_number",r"\biban\b",r"sk_live",r"sk_test",
             r"bank_acct",r"card_no",r"account_number",r"iban_number"]
ANCHORS = [
    ("skill_price_versions", r"foreign\s+key\s*\(\s*listing_id\s*,\s*created_by\s*\)\s*references\s+skill_listings\s*\(\s*id\s*,\s*author_user_id\s*\)"),
    ("orders", r"foreign\s+key\s*\(\s*listing_id\s*,\s*author_user_id\s*\)\s*references\s+skill_listings\s*\(\s*id\s*,\s*author_user_id\s*\)"),
    ("orders", r"foreign\s+key\s*\(\s*price_version_id\s*,\s*listing_id\s*\)\s*references\s+skill_price_versions\s*\(\s*id\s*,\s*listing_id\s*\)"),
    ("orders", r"foreign\s+key\s*\(\s*author_user_id\s*,\s*provider\s*\)\s*references\s+payout_accounts\s*\(\s*author_user_id\s*,\s*provider\s*\)"),
    ("orders", r"unique\s*\(\s*id\s*,\s*buyer_user_id\s*,\s*listing_id\s*\)"),
    ("orders", r"unique\s*\(\s*id\s*,\s*provider\s*\)"),
    ("orders", r"check\s*\(\s*platform_fee_cents\s*=\s*0\s*\)"),
    ("orders", r"check\s*\(\s*tax_cents\s*<=\s*amount_cents\s*\)"),
    ("payment_events", r"foreign\s+key\s*\(\s*order_id\s*,\s*provider\s*\)\s*references\s+orders\s*\(\s*id\s*,\s*provider\s*\)"),
    ("entitlements", r"foreign\s+key\s*\(\s*order_id\s*,\s*buyer_user_id\s*,\s*listing_id\s*\)\s*references\s+orders\s*\(\s*id\s*,\s*buyer_user_id\s*,\s*listing_id\s*\)"),
    ("entitlements", r"unique\s*\(\s*id\s*,\s*buyer_user_id\s*,\s*listing_id\s*\)"),
    ("refunds", r"foreign\s+key\s*\(\s*order_id\s*,\s*provider\s*\)\s*references\s+orders\s*\(\s*id\s*,\s*provider\s*\)"),
    ("disputes", r"foreign\s+key\s*\(\s*order_id\s*,\s*provider\s*\)\s*references\s+orders\s*\(\s*id\s*,\s*provider\s*\)"),
    ("disputes", r"unique\s*\(\s*provider\s*,\s*provider_dispute_id\s*\)"),
    ("download_audit", r"foreign\s+key\s*\(\s*entitlement_id\s*,\s*buyer_user_id\s*,\s*listing_id\s*\)\s*references\s+entitlements\s*\(\s*id\s*,\s*buyer_user_id\s*,\s*listing_id\s*\)"),
    ("skill_listings", r"unique\s*\(\s*id\s*,\s*author_user_id\s*\)"),
    ("skill_price_versions", r"unique\s*\(\s*id\s*,\s*listing_id\s*\)"),
    ("payout_accounts", r"unique\s*\(\s*author_user_id\s*,\s*provider\s*\)"),
]
# trigger name -> (events regex, function)
TRIGGER_ANCHORS = {
    "orders_snapshot_guard_t": r"before\s+insert\s+or\s+update\s+on\s+orders\b[^;]*orders_snapshot_guard\s*\(",
    "entitlements_guard_t": r"before\s+insert\s+or\s+update\s+on\s+entitlements\b[^;]*entitlements_guard\s*\(",
    "refunds_guard_t": r"before\s+insert\s+or\s+update\s+on\s+refunds\b[^;]*refunds_guard\s*\(",
    "disputes_guard_t": r"before\s+insert\s+or\s+update\s+on\s+disputes\b[^;]*disputes_guard\s*\(",
    "price_version_guard_t": r"before\s+insert\s+on\s+skill_price_versions\b[^;]*price_version_guard\s*\(",
    "download_audit_guard_t": r"before\s+insert\s+on\s+download_audit\b[^;]*download_audit_guard\s*\(",
    "refunds_sum_guard_t": r"before\s+insert\s+or\s+update\s+on\s+refunds\b[^;]*refunds_sum_guard\s*\(",
}
FUNCTION_NEEDLES = {
    "orders_snapshot_guard": ["order snapshot immutable","illegal order status transition",
                              "updates policy snapshot differs","not currently effective"],
    "entitlements_guard": ["active entitlement requires paid order","revoked entitlement is terminal",
                           "repurchase required"],
    "refunds_guard": ["author cannot request own refund","executed refund immutable"],
    "disputes_guard": ["dispute amount exceeds","illegal dispute transition"],
    "price_version_guard": ["price versions only for paid"],
    "download_audit_guard": ["active entitlement"],
    "refunds_sum_guard": ["refunds exceed order amount"],
}

def lex(sql):
    """Blank comments and string literals; keep dollar-quoted bodies
    (function code) but mark them so statement splitting is safe."""
    out, i, n = [], 0, len(sql)
    while i < n:
        if sql.startswith("--", i):
            j = sql.find("\n", i); i = n if j < 0 else j
        elif sql.startswith("/*", i):
            depth, i = 1, i + 2
            while i < n and depth:
                if sql.startswith("/*", i): depth, i = depth + 1, i + 2
                elif sql.startswith("*/", i): depth, i = depth - 1, i + 2
                else: i += 1
            out.append(" ")
        elif sql[i] == "'":
            i += 1
            while i < n:
                if sql[i] == "'":
                    if i + 1 < n and sql[i+1] == "'": i += 2; continue
                    i += 1; break
                i += 1
            out.append("''")
        elif sql[i] == '"':
            return None  # quoted identifiers not allowed in this schema
        elif sql[i] == "$":
            m = re.match(r"\$[A-Za-z_][A-Za-z0-9_]*\$|\$\$", sql[i:])
            if m:
                tag = m.group(0); j = sql.find(tag, i + len(tag))
                if j < 0: return None
                out.append(sql[i:j + len(tag)]); i = j + len(tag)
            else:
                out.append(sql[i]); i += 1
        else:
            out.append(sql[i]); i += 1
    return "".join(out)

def statements(sql):
    parts, buf, i, n = [], [], 0, len(sql)
    while i < n:
        if sql[i] == "$":
            m = re.match(r"\$[A-Za-z_][A-Za-z0-9_]*\$|\$\$", sql[i:])
            if m:
                tag = m.group(0); j = sql.find(tag, i + len(tag))
                buf.append(sql[i:j + len(tag)]); i = j + len(tag); continue
        if sql[i] == ";":
            parts.append("".join(buf)); buf = []
        else:
            buf.append(sql[i])
        i += 1
    tail = "".join(buf).strip()
    if tail: parts.append(tail)
    return [p.strip() for p in parts if p.strip()]

def table_block(stmt):
    i = stmt.index("("); depth = 0
    for j in range(i, len(stmt)):
        if stmt[j] == "(": depth += 1
        elif stmt[j] == ")":
            depth -= 1
            if depth == 0: return stmt[i+1:j]
    return ""

def top_split(block):
    parts, buf, depth = [], [], 0
    for ch in block:
        if ch == "(": depth += 1
        elif ch == ")": depth -= 1
        if ch == "," and depth == 0:
            parts.append("".join(buf)); buf = []
        else: buf.append(ch)
    if "".join(buf).strip(): parts.append("".join(buf))
    return parts

def check(sql_raw, design_raw):
    failures = []
    sql = lex(sql_raw)
    if sql is None:
        return ["lexical failure: quoted identifier or unterminated dollar quote"]
    design = re.sub(r"<!--.*?-->", " ", design_raw, flags=re.S)
    seen = {"table": [], "type": [], "function": [], "trigger": [], "index": []}
    blocks, funcs = {}, {}
    for stmt in statements(sql):
        low = re.sub(r"\s+", " ", stmt.lower()).strip()
        m = re.match(r"create table ([a-z_][a-z0-9_]*)\s*\(", low)
        if low in ("begin", "commit"): continue
        elif m:
            seen["table"].append(m.group(1)); blocks[m.group(1)] = stmt
        elif (m := re.match(r"create type ([a-z_][a-z0-9_]*) as enum", low)):
            seen["type"].append(m.group(1))
        elif (m := re.match(r"create (?:unique )?index ([a-z_][a-z0-9_]*) on", low)):
            seen["index"].append(m.group(1))
        elif (m := re.match(r"create function ([a-z_][a-z0-9_]*)\s*\(", low)):
            seen["function"].append(m.group(1)); funcs[m.group(1)] = stmt
        elif (m := re.match(r"create trigger ([a-z_][a-z0-9_]*)", low)):
            seen["trigger"].append(m.group(1))
            pat = TRIGGER_ANCHORS.get(m.group(1))
            if pat and not re.search(pat, low):
                failures.append(f"trigger anchor mismatch: {m.group(1)}")
        else:
            failures.append(f"statement not whitelisted: {low[:70]}")
    for kind, want in [("table", set(TABLE_COLUMNS)), ("type", TYPES),
                       ("function", FUNCTIONS), ("trigger", TRIGGERS),
                       ("index", INDEXES)]:
        got = seen[kind]
        if len(got) != len(set(got)):
            failures.append(f"duplicate {kind} objects")
        if set(got) != want:
            failures.append(f"{kind} set mismatch: extra={sorted(set(got)-want)} missing={sorted(want-set(got))}")
    for table, want in TABLE_COLUMNS.items():
        if table not in blocks: continue
        cols = []
        for item in top_split(table_block(blocks[table])):
            item = item.strip()
            first = re.match(r"([a-z_][a-z0-9_]*)", item.lower())
            if not first:
                failures.append(f"unparsable item in {table}: {item[:40]}"); continue
            name = first.group(1)
            if name in ("primary","unique","foreign","check","constraint"):
                continue
            cols.append(name)
            rest = item.lower()
            if table in ("orders","entitlements","refunds","disputes","download_audit","skill_price_versions") and name in ("id","order_id","buyer_user_id","listing_id","author_user_id") \
               and "not null" not in rest and "primary key" not in rest:
                failures.append(f"key column nullable: {table}.{name}")
        if set(cols) != want or len(cols) != len(want):
            failures.append(f"column set mismatch {table}: extra={sorted(set(cols)-want)} missing={sorted(want-set(cols))}")
        for t, pat in ANCHORS:
            if t == table and not re.search(pat, blocks[table], re.I):
                failures.append(f"anchor missing in {table}: {pat[:50]}")
    for fn, needles in FUNCTION_NEEDLES.items():
        body = funcs.get(fn, "")
        for nd in needles:
            if nd not in body:
                failures.append(f"function {fn} missing guard: {nd}")
    if not re.search(r"create unique index entitlements_one_live_idx[^;]*where status <> ''", sql, re.I|re.S):
        failures.append("entitlement partial uniqueness (B3) missing")
    for pattern in FORBIDDEN:
        if re.search(pattern, sql, re.I):
            failures.append(f"forbidden pattern in schema: {pattern}")
    if re.search(r"PAID_SKILLS_ENABLED\s*=\s*true", design):
        failures.append("design gate enabled")
    for needle in ["Amplify", "PAID_SKILLS_ENABLED=false", "UNKNOWN"]:
        if needle not in design:
            failures.append(f"design doc missing: {needle}")
    return failures

def selftest(sql, design):
    base = check(sql, design)
    if base:
        print("SELFTEST FAIL: baseline does not pass:", base); return 1
    probes = {
        "fee weakened": sql.replace("CHECK (platform_fee_cents = 0)", "CHECK (platform_fee_cents >= 0)"),
        "alter add card": sql + "\nALTER TABLE orders ADD COLUMN card_pan TEXT;",
        "drop trigger": sql + "\nDROP TRIGGER orders_snapshot_guard_t ON orders;",
        "extra table": sql + "\nCREATE TABLE payment_cards (id UUID);",
        "dup table": sql + "\nCREATE TABLE orders (id UUID);",
        "varchar card col": sql.replace("  ip_sha256      TEXT NOT NULL,", "  ip_sha256      TEXT NOT NULL,\n  card_pan VARCHAR(20),"),
        "same-line col": sql.replace("  ip_sha256      TEXT NOT NULL,", "  ip_sha256 TEXT NOT NULL, card_pan TEXT,"),
        "quoted ident": sql.replace("ip_sha256", '"ip_sha256"'),
        "nested comment anchor": sql.replace("FOREIGN KEY (price_version_id, listing_id)", "FOREIGN KEY (price_version_id)") + "\n/* /* */ FOREIGN KEY (price_version_id, listing_id) REFERENCES skill_price_versions(id, listing_id) */",
        "string anchor": sql.replace("CHECK (platform_fee_cents = 0)", "CHECK (platform_fee_cents >= 0)") + "\nCREATE TABLE x2 (note TEXT DEFAULT 'CHECK (platform_fee_cents = 0)');",
        "unique dropped": sql.replace("UNIQUE (id, listing_id),", ""),
        "fk nullable": sql.replace("  order_id      UUID NOT NULL,\n  status", "  order_id      UUID,\n  status"),
        "provider col dropped": sql.replace("  provider            payout_provider NOT NULL,\n  provider_dispute_id", "  provider_dispute_id"),
        "amount col dropped": sql.replace("  amount_cents          INTEGER NOT NULL CHECK (amount_cents > 0),\n  tax_cents", "  tax_cents"),
        "trigger gutted": sql.replace("order snapshot immutable", "ok"),
        "bank col": sql.replace("  ip_sha256      TEXT NOT NULL,", "  ip_sha256      TEXT NOT NULL,\n  bank_acct_no TEXT,"),
    }
    bad = 0
    for name, s in probes.items():
        if check(s, design): print(f"probe {name}: FAIL as required")
        else: print(f"probe {name}: MISSED"); bad += 1
    gate = design.replace("PAID_SKILLS_ENABLED=false", "PAID_SKILLS_ENABLED=true")
    if check(sql, gate): print("probe gate true: FAIL as required")
    else: print("probe gate true: MISSED"); bad += 1
    print("SELFTEST PASS" if bad == 0 else f"SELFTEST FAIL: {bad} missed")
    return 1 if bad else 0

def main():
    try:
        sql = SCHEMA.read_text(encoding="utf-8")
        design = DESIGN.read_text(encoding="utf-8")
    except (OSError, UnicodeDecodeError) as e:
        print(f"FAIL: cannot read inputs: {e}"); return 1
    if not sql.strip() or not design.strip():
        print("FAIL: empty schema or design doc"); return 1
    if "--selftest" in sys.argv[1:]:
        return selftest(sql, design)
    failures = check(sql, design)
    if failures:
        print("FAIL"); [print("-", f) for f in failures]; return 1
    print(f"PASS: {len(TABLE_COLUMNS)} tables, statement whitelist, closed columns, guards anchored")
    return 0

if __name__ == "__main__":
    sys.exit(main())
