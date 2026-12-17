#!/usr/bin/env python3
"""Read-only checks for docs/paid-skills-schema.sql (design only).

Verifies the draft schema covers authors, pricing, orders, and
entitlements, keeps the platform fee at zero, and contains no card or
bank fields. Does not connect to any database or payment provider.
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
FORBIDDEN = [
    r"card_number", r"\bcvv\b", r"\bcvc\b", r"bank_account",
    r"routing_number", r"\biban\b", r"sk_live", r"sk_test",
]


def main() -> int:
    sql = SCHEMA.read_text(encoding="utf-8")
    design = DESIGN.read_text(encoding="utf-8")
    failures = []

    for table in REQUIRED_TABLES:
        if not re.search(rf"CREATE TABLE {table}\b", sql):
            failures.append(f"missing table: {table}")
    if "CHECK (platform_fee_cents = 0)" not in sql:
        failures.append("platform fee zero check missing")
    if "UNIQUE (buyer_user_id, listing_id)" not in sql:
        failures.append("entitlement uniqueness missing")
    if "idempotency_key" not in sql:
        failures.append("idempotency key missing")
    for pattern in FORBIDDEN:
        if re.search(pattern, sql, re.IGNORECASE):
            failures.append(f"forbidden pattern in schema: {pattern}")
    for needle in ["Amplify", "PAID_SKILLS_ENABLED=false", "UNKNOWN"]:
        if needle not in design:
            failures.append(f"design doc missing: {needle}")

    if failures:
        print("FAIL")
        for failure in failures:
            print("-", failure)
        return 1
    print(f"PASS: {len(REQUIRED_TABLES)} tables, zero platform fee, "
          "no card/bank fields, design gates present")
    return 0


if __name__ == "__main__":
    sys.exit(main())
