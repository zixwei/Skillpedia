#!/usr/bin/env python3
"""Read-only checks for docs/paid-skills-schema.sql (design only).

Hard rules, checked on comment-stripped, table-anchored text so comment
injection cannot fake them (wuse review B2):
1. orders.platform_fee_cents CHECK is exactly = 0.
2. No card/bank columns: every column name must be on the allowlist.
3. Design gate PAID_SKILLS_ENABLED=false outside HTML comments.
Plus composite-FK binding (B1), disputes provider (B4), partial
entitlement uniqueness (B3). `--selftest` runs planted-violation probes;
every probe must FAIL. No database or payment provider is contacted.
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SCHEMA = ROOT / "docs" / "paid-skills-schema.sql"
DESIGN = ROOT / "docs" / "paid-skills-design.md"

REQUIRED_TABLES = [
    "users", "author_profiles", "payout_accounts", "skill_listings",
    "skill_price_versions", "orders", "payment_events", "entitlements",
    "refunds", "disputes", "download_audit",
]
# Column allowlist audit: any column not listed fails (B2). Adding a
# column to the schema requires adding it here in the same PR.
ALLOWED_COLUMNS = {
    "id", "google_sub", "email", "display_name", "created_at",
    "deleted_at", "user_id", "public_name", "homepage_url",
    "tax_residence_hint", "agreement_version", "author_user_id",
    "provider", "provider_account_id", "status", "kyc_completed_at",
    "updated_at", "slug", "pricing_mode", "updates_policy",
    "updates_months", "risk_grade", "hub_content_ref",
    "preview_confirmed", "listed", "listing_id", "amount_cents",
    "currency", "effective_from", "created_by", "buyer_user_id",
    "price_version_id", "tax_cents", "platform_fee_cents",
    "gateway_fee_cents", "provider_checkout_id", "provider_payment_id",
    "license_terms_version", "updates_policy_snapshot",
    "idempotency_key", "paid_at", "provider_event_id", "event_type",
    "order_id", "payload_sha256", "received_at", "processed_at",
    "granted_at", "revoked_at", "revoke_reason", "requested_by",
    "reason", "provider_refund_id", "decided_at", "executed_at",
    "provider_dispute_id", "evidence_due_at", "closed_at",
    "entitlement_id", "ip_sha256", "downloaded_at",
}
FORBIDDEN = [
    r"card_number", r"\bcvv\b", r"\bcvc\b", r"bank_account",
    r"routing_number", r"\biban\b", r"sk_live", r"sk_test",
    r"bank_acct", r"card_no", r"account_number", r"iban_number",
]


def strip_sql_comments(sql: str) -> str:
    sql = re.sub(r"/\*.*?\*/", " ", sql, flags=re.S)
    sql = re.sub(r"--[^\n]*", " ", sql)
    return sql


def strip_html_comments(text: str) -> str:
    return re.sub(r"<!--.*?-->", " ", text, flags=re.S)


def table_block(sql: str, table: str) -> str:
    m = re.search(rf"create\s+table\s+{table}\s*\(", sql, re.I)
    if not m:
        return ""
    depth, i = 0, m.end() - 1
    while i < len(sql):
        if sql[i] == "(":
            depth += 1
        elif sql[i] == ")":
            depth -= 1
            if depth == 0:
                return sql[m.end():i]
        i += 1
    return ""


def columns_of(block: str) -> list:
    cols = []
    for line in block.splitlines():
        line = line.strip().rstrip(",")
        m = re.match(r"([a-z_][a-z0-9_]*)\s+(uuid|text|char|integer|boolean|timestamptz|pricing_mode|payout_provider|payout_status|order_status|entitlement_status|refund_status|dispute_status|updates_policy)\b", line, re.I)
        if m:
            cols.append(m.group(1).lower())
    return cols


def check(sql_raw: str, design_raw: str) -> list:
    failures = []
    sql = strip_sql_comments(sql_raw)
    design = strip_html_comments(design_raw)
    blocks = {}
    for table in REQUIRED_TABLES:
        blocks[table] = table_block(sql, table)
        if not blocks[table]:
            failures.append(f"missing table: {table}")
    orders = blocks.get("orders", "")
    if not re.search(r"platform_fee_cents[^,]*check\s*\(\s*platform_fee_cents\s*=\s*0\s*\)", orders, re.I):
        failures.append("orders platform fee zero check missing or weakened")
    for table, block in blocks.items():
        for col in columns_of(block):
            if col not in ALLOWED_COLUMNS:
                failures.append(f"column not on allowlist: {table}.{col}")
    for pattern in FORBIDDEN:
        if re.search(pattern, sql, re.I):
            failures.append(f"forbidden pattern in schema: {pattern}")
    # B1 composite bindings, anchored in the owning table block.
    anchors = [
        ("skill_price_versions", r"foreign\s+key\s*\(\s*listing_id\s*,\s*created_by\s*\)\s*references\s+skill_listings\s*\(\s*id\s*,\s*author_user_id\s*\)"),
        ("orders", r"foreign\s+key\s*\(\s*listing_id\s*,\s*author_user_id\s*\)\s*references\s+skill_listings\s*\(\s*id\s*,\s*author_user_id\s*\)"),
        ("orders", r"foreign\s+key\s*\(\s*price_version_id\s*,\s*listing_id\s*\)\s*references\s+skill_price_versions\s*\(\s*id\s*,\s*listing_id\s*\)"),
        ("orders", r"foreign\s+key\s*\(\s*author_user_id\s*,\s*provider\s*\)\s*references\s+payout_accounts\s*\(\s*author_user_id\s*,\s*provider\s*\)"),
        ("entitlements", r"foreign\s+key\s*\(\s*order_id\s*,\s*buyer_user_id\s*,\s*listing_id\s*\)\s*references\s+orders\s*\(\s*id\s*,\s*buyer_user_id\s*,\s*listing_id\s*\)"),
        ("download_audit", r"foreign\s+key\s*\(\s*entitlement_id\s*,\s*buyer_user_id\s*,\s*listing_id\s*\)\s*references\s+entitlements\s*\(\s*id\s*,\s*buyer_user_id\s*,\s*listing_id\s*\)"),
        ("disputes", r"foreign\s+key\s*\(\s*order_id\s*,\s*provider\s*\)\s*references\s+orders\s*\(\s*id\s*,\s*provider\s*\)"),
        ("disputes", r"unique\s*\(\s*provider\s*,\s*provider_dispute_id\s*\)"),
    ]
    for table, pat in anchors:
        if not re.search(pat, blocks.get(table, ""), re.I):
            failures.append(f"composite binding missing in {table}: {pat[:60]}")
    if not re.search(r"create\s+unique\s+index\s+entitlements_one_live_idx[^;]*where\s+status\s*<>\s*'revoked'", sql, re.I | re.S):
        failures.append("entitlement partial uniqueness (B3) missing")
    if re.search(r"PAID_SKILLS_ENABLED\s*=\s*true", design):
        failures.append("design gate enabled: PAID_SKILLS_ENABLED=true")
    for needle in ["Amplify", "PAID_SKILLS_ENABLED=false", "UNKNOWN"]:
        if needle not in design:
            failures.append(f"design doc missing: {needle}")
    return failures


def selftest(sql: str, design: str) -> int:
    probes = {
        "P5 fee weakened + comment needle": (
            sql.replace("CHECK (platform_fee_cents = 0)",
                        "CHECK (platform_fee_cents >= 0)")
               + "\n-- CHECK (platform_fee_cents = 0)\n", design),
        "P15 block-comment needle": (
            sql.replace("CHECK (platform_fee_cents = 0)",
                        "CHECK (platform_fee_cents >= 0)")
               + "\n/* CHECK (platform_fee_cents = 0) */\n", design),
        "P6 table renamed + comment": (
            sql.replace("CREATE TABLE refunds", "CREATE TABLE refunds_x")
               + "\n-- CREATE TABLE refunds\n", design),
        "P7 variant bank column": (
            sql.replace("  ip_sha256      TEXT NOT NULL,",
                        "  ip_sha256      TEXT NOT NULL,\n  bank_acct_no   TEXT,"), design),
        "P17 variant card column": (
            sql.replace("  ip_sha256      TEXT NOT NULL,",
                        "  ip_sha256      TEXT NOT NULL,\n  card_no        TEXT,"), design),
        "P19 gate true + html comment": (
            sql, design.replace("PAID_SKILLS_ENABLED=false",
                                "PAID_SKILLS_ENABLED=true")
                       + "\n<!-- PAID_SKILLS_ENABLED=false -->\n"),
        "B1 composite FK dropped": (
            sql.replace("FOREIGN KEY (price_version_id, listing_id)",
                        "FOREIGN KEY (price_version_id)"), design),
        "B4 disputes provider dropped": (
            sql.replace("UNIQUE (provider, provider_dispute_id)",
                        "UNIQUE (provider_dispute_id)"), design),
    }
    bad = 0
    for name, (s, d) in probes.items():
        if check(s, d):
            print(f"probe {name}: FAIL as required")
        else:
            print(f"probe {name}: MISSED (checker passed a violation)")
            bad += 1
    print("SELFTEST PASS" if bad == 0 else f"SELFTEST FAIL: {bad} missed")
    return 1 if bad else 0


def main() -> int:
    try:
        sql = SCHEMA.read_text(encoding="utf-8")
        design = DESIGN.read_text(encoding="utf-8")
    except (OSError, UnicodeDecodeError) as e:
        print(f"FAIL: cannot read inputs: {e}")
        return 1
    if not sql.strip() or not design.strip():
        print("FAIL: empty schema or design doc")
        return 1
    if "--selftest" in sys.argv[1:]:
        return selftest(sql, design)
    failures = check(sql, design)
    if failures:
        print("FAIL")
        for failure in failures:
            print("-", failure)
        return 1
    print(f"PASS: {len(REQUIRED_TABLES)} tables, zero platform fee, "
          "allowlisted columns, composite bindings, design gates present")
    return 0


if __name__ == "__main__":
    sys.exit(main())
