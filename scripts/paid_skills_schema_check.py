#!/usr/bin/env python3
"""Read-only checks for docs/paid-skills-schema.sql (design only).

B2-R2 fix (wuse FAIL 6393029497 on c99be764): CREATE TABLE trailing
clauses after the closing paren (INHERITS/PARTITION BY/WITH/
TABLESPACE/USING/...) are rejected; only the semicolon may follow.
B2-R residual fix (wuse exact-head FAIL on b13bd1a): the checker no
longer anchors only RAISE message strings. Every guard function is
pinned by (a) its complete normalized guard-condition predicates and
(b) a SHA-256 of its normalized token stream (comments stripped,
whitespace/case folded, != folded to <>), so hollowing a condition
to IF FALSE, wrapping it in FALSE AND (...), negating/flipping a
comparison, inserting an early RETURN, or weakening a lookup all
fail. Tables are pinned by canonical per-column definitions (type
included, C46), constraint sets (UNIQUE column order-insensitive,
C50; FK column order strict), enum/index/trigger definitions.
Semantic equivalents that must pass: reversed fee equality (C36),
UNIQUE column order (C50), reversed simple comparisons, sorted IN
lists, comment/whitespace-only function edits. Design doc: invisible
characters rejected and PAID_SKILLS_ENABLED must occur exactly once
with value false (C54). `--selftest` asserts baseline PASS, planted
violations FAIL, equivalents PASS, and every probe variant differs
from baseline (a stale replace is a selftest failure, not a pass).
"""
import hashlib
import pathlib
import re
import sys
import unicodedata
import unicodedata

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
    ("orders", r"check\s*\(\s*(?:platform_fee_cents\s*=\s*0|0\s*=\s*platform_fee_cents)\s*\)"),
    ("orders", r"check\s*\(\s*(?:tax_cents\s*<=\s*amount_cents|amount_cents\s*>=\s*tax_cents)\s*\)"),
    ("payment_events", r"foreign\s+key\s*\(\s*order_id\s*,\s*provider\s*\)\s*references\s+orders\s*\(\s*id\s*,\s*provider\s*\)"),
    ("entitlements", r"foreign\s+key\s*\(\s*order_id\s*,\s*buyer_user_id\s*,\s*listing_id\s*\)\s*references\s+orders\s*\(\s*id\s*,\s*buyer_user_id\s*,\s*listing_id\s*\)"),
    ("refunds", r"foreign\s+key\s*\(\s*order_id\s*,\s*provider\s*\)\s*references\s+orders\s*\(\s*id\s*,\s*provider\s*\)"),
    ("disputes", r"foreign\s+key\s*\(\s*order_id\s*,\s*provider\s*\)\s*references\s+orders\s*\(\s*id\s*,\s*provider\s*\)"),
    ("download_audit", r"foreign\s+key\s*\(\s*entitlement_id\s*,\s*buyer_user_id\s*,\s*listing_id\s*\)\s*references\s+entitlements\s*\(\s*id\s*,\s*buyer_user_id\s*,\s*listing_id\s*\)"),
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
    "forbid_mutation": ["immutable ledger row"],
}


# Complete guard conditions (normalized before matching). Hash below
# is the catch-all; these give readable failures per guard.
FUNCTION_PREDICATES = {
    "orders_snapshot_guard": [
        "(NEW.buyer_user_id, NEW.listing_id, NEW.price_version_id, NEW.author_user_id, NEW.amount_cents, NEW.tax_cents, NEW.platform_fee_cents, NEW.currency, NEW.provider, NEW.license_terms_version, NEW.updates_policy_snapshot, NEW.idempotency_key, NEW.created_at) IS DISTINCT FROM (OLD.buyer_user_id, OLD.listing_id, OLD.price_version_id, OLD.author_user_id, OLD.amount_cents, OLD.tax_cents, OLD.platform_fee_cents, OLD.currency, OLD.provider, OLD.license_terms_version, OLD.updates_policy_snapshot, OLD.idempotency_key, OLD.created_at)",
        "OLD.paid_at IS NOT NULL AND NEW.paid_at IS DISTINCT FROM OLD.paid_at",
        "OLD.provider_payment_id IS NOT NULL AND NEW.provider_payment_id IS DISTINCT FROM OLD.provider_payment_id",
        "OLD.provider_checkout_id IS NOT NULL AND NEW.provider_checkout_id IS DISTINCT FROM OLD.provider_checkout_id",
        "OLD.gateway_fee_cents IS NOT NULL AND NEW.gateway_fee_cents IS DISTINCT FROM OLD.gateway_fee_cents",
        "NEW.status <> OLD.status AND NOT ((OLD.status = 'pending' AND NEW.status IN ('paid','expired','failed','canceled')) OR (OLD.status = 'paid' AND NEW.status IN ('partially_refunded','refunded','disputed')) OR (OLD.status = 'partially_refunded' AND NEW.status IN ('refunded','disputed')) OR (OLD.status = 'disputed' AND NEW.status IN ('paid','partially_refunded','refunded')))",
        "li.pricing_mode <> 'paid' OR NOT li.listed",
        "pv.amount_cents <> NEW.amount_cents OR pv.currency <> NEW.currency",
        "NEW.updates_policy_snapshot <> li.updates_policy",
        "pv.effective_from > now() OR EXISTS (SELECT 1 FROM skill_price_versions newer WHERE newer.listing_id = pv.listing_id AND newer.effective_from > pv.effective_from AND newer.effective_from <= now())",
        "pa.status <> 'active'",
    ],
    "price_version_guard": ["li.pricing_mode <> 'paid'"],
    "entitlements_guard": [
        "(NEW.buyer_user_id, NEW.listing_id, NEW.order_id, NEW.granted_at) IS DISTINCT FROM (OLD.buyer_user_id, OLD.listing_id, OLD.order_id, OLD.granted_at)",
        "OLD.status = 'revoked' AND NEW.status <> 'revoked'",
        "NEW.status <> OLD.status AND NOT ((OLD.status = 'active' AND NEW.status IN ('suspended','revoked')) OR (OLD.status = 'suspended' AND NEW.status IN ('active','revoked')))",
        "NEW.status = 'active' AND NOT (o.status IN ('paid','partially_refunded') AND o.paid_at IS NOT NULL)",
        "NEW.status = 'suspended' AND o.status <> 'disputed'",
        "NEW.status = 'revoked' AND o.status NOT IN ('refunded','disputed')",
        "TG_OP = 'INSERT' AND NEW.status = 'active' AND EXISTS (SELECT 1 FROM entitlements e WHERE e.order_id = NEW.order_id AND e.status = 'revoked')",
    ],
    "refunds_guard": [
        "o.status NOT IN ('paid','partially_refunded','disputed')",
        "NEW.requested_by = o.author_user_id",
        "OLD.status = 'executed'",
        "(NEW.order_id, NEW.provider, NEW.requested_by, NEW.amount_cents, NEW.idempotency_key) IS DISTINCT FROM (OLD.order_id, OLD.provider, OLD.requested_by, OLD.amount_cents, OLD.idempotency_key)",
        "NEW.status <> OLD.status AND NOT ((OLD.status = 'requested' AND NEW.status IN ('approved','rejected')) OR (OLD.status = 'approved' AND NEW.status IN ('executed','failed')))",
    ],
    "disputes_guard": [
        "o.status NOT IN ('paid','partially_refunded','disputed')",
        "NEW.amount_cents > o.amount_cents",
        "(NEW.order_id, NEW.provider, NEW.provider_dispute_id, NEW.amount_cents) IS DISTINCT FROM (OLD.order_id, OLD.provider, OLD.provider_dispute_id, OLD.amount_cents)",
        "NEW.status <> OLD.status AND NOT ((OLD.status = 'open' AND NEW.status IN ('evidence_submitted','won','lost','closed')) OR (OLD.status = 'evidence_submitted' AND NEW.status IN ('won','lost','closed')))",
    ],
    "download_audit_guard": ["e.status <> 'active' OR NEW.downloaded_at < e.granted_at"],
    "refunds_sum_guard": [
        "NEW.status IN ('approved','executed') AND total + NEW.amount_cents > cap",
        "SELECT COALESCE(SUM(amount_cents),0) INTO total FROM refunds WHERE order_id = NEW.order_id AND status IN ('approved','executed') AND id <> NEW.id",
    ],
    "forbid_mutation": ["RAISE EXCEPTION 'immutable ledger row'"],
}

TABLE_DEFS = {
 "author_profiles": {
  "columns": {
   "agreement_version": "agreement_version text not null",
   "created_at": "created_at timestamptz not null default now ( )",
   "homepage_url": "homepage_url text",
   "public_name": "public_name text not null",
   "tax_residence_hint": "tax_residence_hint text",
   "user_id": "user_id uuid primary key references users ( id )"
  },
  "constraints": []
 },
 "disputes": {
  "columns": {
   "amount_cents": "amount_cents integer not null check ( 0 < amount_cents )",
   "closed_at": "closed_at timestamptz",
   "created_at": "created_at timestamptz not null default now ( )",
   "evidence_due_at": "evidence_due_at timestamptz",
   "id": "id uuid primary key default gen_random_uuid ( )",
   "order_id": "order_id uuid not null",
   "provider": "provider payout_provider not null",
   "provider_dispute_id": "provider_dispute_id text not null",
   "reason": "reason text",
   "status": "status dispute_status not null default 'str:2348f9987442'"
  },
  "constraints": [
   "check ( status <> 'str:c3eefb58d7c4' or closed_at is not null )",
   "foreign key ( order_id , provider ) references orders ( id , provider )",
   "unique ( provider , provider_dispute_id )"
  ]
 },
 "download_audit": {
  "columns": {
   "buyer_user_id": "buyer_user_id uuid not null",
   "downloaded_at": "downloaded_at timestamptz not null default now ( )",
   "entitlement_id": "entitlement_id uuid not null",
   "id": "id uuid primary key default gen_random_uuid ( )",
   "ip_sha256": "ip_sha256 text not null",
   "listing_id": "listing_id uuid not null"
  },
  "constraints": [
   "foreign key ( entitlement_id , buyer_user_id , listing_id ) references entitlements ( id , buyer_user_id , listing_id )"
  ]
 },
 "entitlements": {
  "columns": {
   "buyer_user_id": "buyer_user_id uuid not null",
   "granted_at": "granted_at timestamptz not null default now ( )",
   "id": "id uuid primary key default gen_random_uuid ( )",
   "listing_id": "listing_id uuid not null",
   "order_id": "order_id uuid not null",
   "revoke_reason": "revoke_reason text",
   "revoked_at": "revoked_at timestamptz",
   "status": "status entitlement_status not null default 'str:96879611650f'"
  },
  "constraints": [
   "check ( status <> 'str:4bb47f186df2' or revoked_at is not null )",
   "check ( status = 'str:4bb47f186df2' or revoked_at is null )",
   "foreign key ( order_id , buyer_user_id , listing_id ) references orders ( id , buyer_user_id , listing_id )",
   "unique ( buyer_user_id , id , listing_id )"
  ]
 },
 "orders": {
  "columns": {
   "amount_cents": "amount_cents integer not null check ( 0 < amount_cents )",
   "author_user_id": "author_user_id uuid not null",
   "buyer_user_id": "buyer_user_id uuid not null references users ( id )",
   "created_at": "created_at timestamptz not null default now ( )",
   "currency": "currency char ( 3 ) not null default 'str:a26cdf3a6e70' check ( currency ~ 'str:43e30b328479' )",
   "gateway_fee_cents": "gateway_fee_cents integer check ( gateway_fee_cents is null or gateway_fee_cents >= 0 )",
   "id": "id uuid primary key default gen_random_uuid ( )",
   "idempotency_key": "idempotency_key text not null",
   "license_terms_version": "license_terms_version text not null",
   "listing_id": "listing_id uuid not null",
   "paid_at": "paid_at timestamptz",
   "platform_fee_cents": "platform_fee_cents integer not null default 0 check ( 0 = platform_fee_cents )",
   "price_version_id": "price_version_id uuid not null",
   "provider": "provider payout_provider not null",
   "provider_checkout_id": "provider_checkout_id text",
   "provider_payment_id": "provider_payment_id text",
   "status": "status order_status not null default 'str:62a2fed3d6e0'",
   "tax_cents": "tax_cents integer not null default 0 check ( 0 <= tax_cents )",
   "updated_at": "updated_at timestamptz not null default now ( )",
   "updates_policy_snapshot": "updates_policy_snapshot updates_policy not null"
  },
  "constraints": [
   "check ( amount_cents >= tax_cents )",
   "check ( author_user_id <> buyer_user_id )",
   "check ( gateway_fee_cents is null or gateway_fee_cents <= amount_cents - tax_cents )",
   "check ( status <> 'str:268ad70eb5bc' or paid_at is not null )",
   "check ( status not in ( 'str:268ad70eb5bc' , 'str:687e5ac3baa2' , 'str:ed87b96031b3' , 'str:fed1ce9f9259' ) or ( paid_at is not null and provider_payment_id is not null ) )",
   "check ( status not in ( 'str:5d28a90f4498' , 'str:62a2fed3d6e0' , 'str:f12fde684b2e' , 'str:fa64ea1e82e1' ) or ( paid_at is null and provider_payment_id is null ) )",
   "foreign key ( author_user_id , provider ) references payout_accounts ( author_user_id , provider )",
   "foreign key ( listing_id , author_user_id ) references skill_listings ( id , author_user_id )",
   "foreign key ( price_version_id , listing_id ) references skill_price_versions ( id , listing_id )",
   "unique ( buyer_user_id , id , listing_id )",
   "unique ( buyer_user_id , idempotency_key )",
   "unique ( id , provider )"
  ]
 },
 "payment_events": {
  "columns": {
   "event_type": "event_type text not null",
   "id": "id uuid primary key default gen_random_uuid ( )",
   "order_id": "order_id uuid",
   "payload_sha256": "payload_sha256 text not null",
   "processed_at": "processed_at timestamptz",
   "provider": "provider payout_provider not null",
   "provider_event_id": "provider_event_id text not null",
   "received_at": "received_at timestamptz not null default now ( )"
  },
  "constraints": [
   "foreign key ( order_id , provider ) references orders ( id , provider )",
   "unique ( provider , provider_event_id )"
  ]
 },
 "payout_accounts": {
  "columns": {
   "author_user_id": "author_user_id uuid not null references author_profiles ( user_id )",
   "created_at": "created_at timestamptz not null default now ( )",
   "id": "id uuid primary key default gen_random_uuid ( )",
   "kyc_completed_at": "kyc_completed_at timestamptz",
   "provider": "provider payout_provider not null",
   "provider_account_id": "provider_account_id text not null",
   "status": "status payout_status not null default 'str:62a2fed3d6e0'",
   "updated_at": "updated_at timestamptz not null default now ( )"
  },
  "constraints": [
   "check ( status <> 'str:96879611650f' or kyc_completed_at is not null )",
   "unique ( author_user_id , provider )",
   "unique ( provider , provider_account_id )"
  ]
 },
 "refunds": {
  "columns": {
   "amount_cents": "amount_cents integer not null check ( 0 < amount_cents )",
   "created_at": "created_at timestamptz not null default now ( )",
   "decided_at": "decided_at timestamptz",
   "executed_at": "executed_at timestamptz",
   "id": "id uuid primary key default gen_random_uuid ( )",
   "idempotency_key": "idempotency_key text not null",
   "order_id": "order_id uuid not null",
   "provider": "provider payout_provider not null",
   "provider_refund_id": "provider_refund_id text",
   "reason": "reason text not null",
   "requested_by": "requested_by uuid not null references users ( id )",
   "status": "status refund_status not null default 'str:c6a91ee7f93b'"
  },
  "constraints": [
   "check ( status <> 'str:73f80633a127' or ( executed_at is not null and provider_refund_id is not null ) )",
   "check ( status <> 'str:c6a91ee7f93b' or ( decided_at is null and executed_at is null ) )",
   "check ( status not in ( 'str:20cd938a2ea6' , 'str:2687f86ed678' , 'str:73f80633a127' ) or decided_at is not null )",
   "foreign key ( order_id , provider ) references orders ( id , provider )",
   "unique ( idempotency_key , order_id )"
  ]
 },
 "skill_listings": {
  "columns": {
   "author_user_id": "author_user_id uuid references author_profiles ( user_id )",
   "created_at": "created_at timestamptz not null default now ( )",
   "hub_content_ref": "hub_content_ref text",
   "id": "id uuid primary key default gen_random_uuid ( )",
   "listed": "listed boolean not null default true",
   "preview_confirmed": "preview_confirmed boolean not null default false",
   "pricing_mode": "pricing_mode pricing_mode not null default 'str:ad95d5fa651b'",
   "risk_grade": "risk_grade text not null default 'str:02281c48822f'",
   "slug": "slug text not null unique",
   "updated_at": "updated_at timestamptz not null default now ( )",
   "updates_months": "updates_months integer check ( updates_months is null or updates_months > 0 )",
   "updates_policy": "updates_policy updates_policy not null default 'str:6c9320e61812'"
  },
  "constraints": [
   "check ( pricing_mode = 'str:ad95d5fa651b' or author_user_id is not null )",
   "check ( pricing_mode = 'str:ad95d5fa651b' or hub_content_ref is not null )",
   "check ( pricing_mode = 'str:ad95d5fa651b' or preview_confirmed or not listed )",
   "check ( updates_policy <> 'str:992e73c7d0b6' or updates_months is not null )",
   "check ( updates_policy = 'str:992e73c7d0b6' or updates_months is null )",
   "unique ( author_user_id , id )",
   "unique ( id , pricing_mode )"
  ]
 },
 "skill_price_versions": {
  "columns": {
   "amount_cents": "amount_cents integer not null check ( 0 < amount_cents )",
   "created_by": "created_by uuid not null",
   "currency": "currency char ( 3 ) not null default 'str:a26cdf3a6e70' check ( currency ~ 'str:43e30b328479' )",
   "effective_from": "effective_from timestamptz not null default now ( )",
   "id": "id uuid primary key default gen_random_uuid ( )",
   "listing_id": "listing_id uuid not null"
  },
  "constraints": [
   "foreign key ( listing_id , created_by ) references skill_listings ( id , author_user_id )",
   "unique ( effective_from , listing_id )",
   "unique ( id , listing_id )"
  ]
 },
 "users": {
  "columns": {
   "created_at": "created_at timestamptz not null default now ( )",
   "deleted_at": "deleted_at timestamptz",
   "display_name": "display_name text not null default 'str:e3b0c44298fc'",
   "email": "email text not null",
   "google_sub": "google_sub text not null unique",
   "id": "id uuid primary key default gen_random_uuid ( )"
  },
  "constraints": []
 }
}

COLUMN_TYPES = {
 "author_profiles": {
  "agreement_version": "text",
  "created_at": "timestamptz",
  "homepage_url": "text",
  "public_name": "text",
  "tax_residence_hint": "text",
  "user_id": "uuid"
 },
 "disputes": {
  "amount_cents": "integer",
  "closed_at": "timestamptz",
  "created_at": "timestamptz",
  "evidence_due_at": "timestamptz",
  "id": "uuid",
  "order_id": "uuid",
  "provider": "payout_provider",
  "provider_dispute_id": "text",
  "reason": "text",
  "status": "dispute_status"
 },
 "download_audit": {
  "buyer_user_id": "uuid",
  "downloaded_at": "timestamptz",
  "entitlement_id": "uuid",
  "id": "uuid",
  "ip_sha256": "text",
  "listing_id": "uuid"
 },
 "entitlements": {
  "buyer_user_id": "uuid",
  "granted_at": "timestamptz",
  "id": "uuid",
  "listing_id": "uuid",
  "order_id": "uuid",
  "revoke_reason": "text",
  "revoked_at": "timestamptz",
  "status": "entitlement_status"
 },
 "orders": {
  "amount_cents": "integer",
  "author_user_id": "uuid",
  "buyer_user_id": "uuid",
  "created_at": "timestamptz",
  "currency": "char(3)",
  "gateway_fee_cents": "integer",
  "id": "uuid",
  "idempotency_key": "text",
  "license_terms_version": "text",
  "listing_id": "uuid",
  "paid_at": "timestamptz",
  "platform_fee_cents": "integer",
  "price_version_id": "uuid",
  "provider": "payout_provider",
  "provider_checkout_id": "text",
  "provider_payment_id": "text",
  "status": "order_status",
  "tax_cents": "integer",
  "updated_at": "timestamptz",
  "updates_policy_snapshot": "updates_policy"
 },
 "payment_events": {
  "event_type": "text",
  "id": "uuid",
  "order_id": "uuid",
  "payload_sha256": "text",
  "processed_at": "timestamptz",
  "provider": "payout_provider",
  "provider_event_id": "text",
  "received_at": "timestamptz"
 },
 "payout_accounts": {
  "author_user_id": "uuid",
  "created_at": "timestamptz",
  "id": "uuid",
  "kyc_completed_at": "timestamptz",
  "provider": "payout_provider",
  "provider_account_id": "text",
  "status": "payout_status",
  "updated_at": "timestamptz"
 },
 "refunds": {
  "amount_cents": "integer",
  "created_at": "timestamptz",
  "decided_at": "timestamptz",
  "executed_at": "timestamptz",
  "id": "uuid",
  "idempotency_key": "text",
  "order_id": "uuid",
  "provider": "payout_provider",
  "provider_refund_id": "text",
  "reason": "text",
  "requested_by": "uuid",
  "status": "refund_status"
 },
 "skill_listings": {
  "author_user_id": "uuid",
  "created_at": "timestamptz",
  "hub_content_ref": "text",
  "id": "uuid",
  "listed": "boolean",
  "preview_confirmed": "boolean",
  "pricing_mode": "pricing_mode",
  "risk_grade": "text",
  "slug": "text",
  "updated_at": "timestamptz",
  "updates_months": "integer",
  "updates_policy": "updates_policy"
 },
 "skill_price_versions": {
  "amount_cents": "integer",
  "created_by": "uuid",
  "currency": "char(3)",
  "effective_from": "timestamptz",
  "id": "uuid",
  "listing_id": "uuid"
 },
 "users": {
  "created_at": "timestamptz",
  "deleted_at": "timestamptz",
  "display_name": "text",
  "email": "text",
  "google_sub": "text",
  "id": "uuid"
 }
}

TYPE_DEFS = {
 "dispute_status": "create type dispute_status as enum ( 'str:2348f9987442' , 'str:30041187e5df' , 'str:72ac68ec9bcd' , 'str:76f75e6129fe' , 'str:c3eefb58d7c4' )",
 "entitlement_status": "create type entitlement_status as enum ( 'str:96879611650f' , 'str:de2d423ac039' , 'str:4bb47f186df2' )",
 "order_status": "create type order_status as enum ( 'str:62a2fed3d6e0' , 'str:268ad70eb5bc' , 'str:687e5ac3baa2' , 'str:fed1ce9f9259' , 'str:ed87b96031b3' , 'str:fa64ea1e82e1' , 'str:5d28a90f4498' , 'str:f12fde684b2e' )",
 "payout_provider": "create type payout_provider as enum ( 'str:2bed2032ed3d' , 'str:afe4d16f403a' )",
 "payout_status": "create type payout_status as enum ( 'str:62a2fed3d6e0' , 'str:96879611650f' , 'str:7a0d91593df9' , 'str:17eb3c0168d0' )",
 "pricing_mode": "create type pricing_mode as enum ( 'str:ad95d5fa651b' , 'str:268ad70eb5bc' )",
 "refund_status": "create type refund_status as enum ( 'str:c6a91ee7f93b' , 'str:2687f86ed678' , 'str:20cd938a2ea6' , 'str:73f80633a127' , 'str:5d28a90f4498' )",
 "updates_policy": "create type updates_policy as enum ( 'str:0d1effd77496' , 'str:6c9320e61812' , 'str:992e73c7d0b6' )"
}

INDEX_DEFS = {
 "download_audit_entitlement_idx": "create index download_audit_entitlement_idx on download_audit ( entitlement_id , downloaded_at )",
 "entitlements_buyer_idx": "create index entitlements_buyer_idx on entitlements ( buyer_user_id , status )",
 "entitlements_one_live_idx": "create unique index entitlements_one_live_idx on entitlements ( buyer_user_id , listing_id ) where status <> 'str:4bb47f186df2'",
 "orders_author_idx": "create index orders_author_idx on orders ( author_user_id , created_at desc )",
 "orders_buyer_idx": "create index orders_buyer_idx on orders ( buyer_user_id , created_at desc )",
 "orders_provider_payment_idx": "create unique index orders_provider_payment_idx on orders ( provider , provider_payment_id ) where provider_payment_id is not null",
 "refunds_provider_refund_idx": "create unique index refunds_provider_refund_idx on refunds ( provider , provider_refund_id ) where provider_refund_id is not null"
}

TRIGGER_DEFS = {
 "disputes_guard_t": "create trigger disputes_guard_t before insert or update on disputes for each row execute function disputes_guard ( )",
 "download_audit_guard_t": "create trigger download_audit_guard_t before insert on download_audit for each row execute function download_audit_guard ( )",
 "entitlements_guard_t": "create trigger entitlements_guard_t before insert or update on entitlements for each row execute function entitlements_guard ( )",
 "orders_no_delete_t": "create trigger orders_no_delete_t before delete on orders for each row execute function forbid_mutation ( )",
 "orders_snapshot_guard_t": "create trigger orders_snapshot_guard_t before insert or update on orders for each row execute function orders_snapshot_guard ( )",
 "payment_events_no_delete_t": "create trigger payment_events_no_delete_t before delete on payment_events for each row execute function forbid_mutation ( )",
 "price_version_guard_t": "create trigger price_version_guard_t before insert on skill_price_versions for each row execute function price_version_guard ( )",
 "price_versions_immutable_t": "create trigger price_versions_immutable_t before update or delete on skill_price_versions for each row execute function forbid_mutation ( )",
 "refunds_guard_t": "create trigger refunds_guard_t before insert or update on refunds for each row execute function refunds_guard ( )",
 "refunds_no_delete_t": "create trigger refunds_no_delete_t before delete on refunds for each row execute function forbid_mutation ( )",
 "refunds_sum_guard_t": "create trigger refunds_sum_guard_t before insert or update on refunds for each row execute function refunds_sum_guard ( )"
}

FUNCTION_SHA256 = {
 "disputes_guard": "2e0939ca5898b8f3113355b1e762396bd100383cc8e7ea6cc42fc87f38d8ee99",
 "download_audit_guard": "07aa7853c4e61166224c0dff59f607b97b880116e449be376f6d8cc407c40f1b",
 "entitlements_guard": "34794e975f2de530df52983f3e4940769a107921ad44177c350cd59f8e937408",
 "forbid_mutation": "4004cbfdaa5641cb5f253a46ed5c54a05524d220134b4f19819b2ad6fc753e12",
 "orders_snapshot_guard": "ab1b5ec06a48634e23f56d1f7f667d91a35abd1973e72b95094a285ec8ad4d7f",
 "price_version_guard": "0b0940c5073f9610ef596fa1c1cde0ca031da77525f8a541b81123af6d5c3c7b",
 "refunds_guard": "0352ed9ba8f25df93ebeeda1571a0676e544276084b7bb0b39f4f1a9fd91f74c",
 "refunds_sum_guard": "3384bfd652eb514b7d9aca51351c3f8d789ad7625ac955cd0a9084b126fbd9c0"
}

def _hash(text):
    return hashlib.sha256(text.encode()).hexdigest()[:12]


def lex(sql):
    """Blank comments; replace string literals with hashed placeholders
    (distinct values stay distinct, anchor text cannot be planted in a
    string); keep dollar-quoted bodies only for CREATE FUNCTION ...
    RETURNS trigger AS $$...$$, other dollar strings are placeholders."""
    out, i, n = [], 0, len(sql)
    while i < n:
        if sql.startswith("--", i):
            j = sql.find("\n", i)
            i = n if j < 0 else j
        elif sql.startswith("/*", i):
            depth, i = 1, i + 2
            while i < n and depth:
                if sql.startswith("/*", i):
                    depth, i = depth + 1, i + 2
                elif sql.startswith("*/", i):
                    depth, i = depth - 1, i + 2
                else:
                    i += 1
            out.append(" ")
        elif sql[i] in "eE" and i + 1 < n and sql[i + 1] == "'" and (
                i == 0 or not (sql[i - 1].isalnum() or sql[i - 1] == "_")):
            j, buf = i + 2, []
            while j < n:
                if sql[j] == "\\" and j + 1 < n:
                    buf.append(sql[j:j + 2]); j += 2; continue
                if sql[j] == "'":
                    if j + 1 < n and sql[j + 1] == "'":
                        buf.append("'"); j += 2; continue
                    j += 1; break
                buf.append(sql[j]); j += 1
            out.append(f"'str:{_hash(''.join(buf))}'"); i = j
        elif sql[i] == "'":
            i += 1; buf = []
            while i < n:
                if sql[i] == "'":
                    if i + 1 < n and sql[i + 1] == "'":
                        buf.append("'"); i += 2; continue
                    i += 1; break
                buf.append(sql[i]); i += 1
            out.append(f"'str:{_hash(''.join(buf))}'")
        elif sql[i] == '"':
            return None  # quoted identifiers not allowed in this schema
        elif sql[i] == "$":
            m = re.match(r"\$[A-Za-z_][A-Za-z0-9_]*\$|\$\$", sql[i:])
            if m:
                tag = m.group(0); j = sql.find(tag, i + len(tag))
                if j < 0:
                    return None
                before = "".join(out)[-300:].lower()
                if re.search(r"create\s+function\s+[a-z_][a-z0-9_]*\s*"
                             r"\([^)]*\)\s*returns\s+trigger\s+as\s*$", before):
                    out.append(sql[i:j + len(tag)])
                else:
                    out.append(f"'str:{_hash(sql[i + len(tag):j])}'")
                i = j + len(tag)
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
    if tail:
        parts.append(tail)
    return [p.strip() for p in parts if p.strip()]


def table_block(stmt):
    i = stmt.index("("); depth = 0
    for j in range(i, len(stmt)):
        if stmt[j] == "(":
            depth += 1
        elif stmt[j] == ")":
            depth -= 1
            if depth == 0:
                return stmt[i + 1:j]
    return ""


def top_split(block):
    parts, buf, depth = [], [], 0
    for ch in block:
        if ch == "(":
            depth += 1
        elif ch == ")":
            depth -= 1
        if ch == "," and depth == 0:
            parts.append("".join(buf)); buf = []
        else:
            buf.append(ch)
    if "".join(buf).strip():
        parts.append("".join(buf))
    return parts


TOKEN_RE = re.compile(
    r"'[^']*'|[A-Za-z_][A-Za-z0-9_]*|[0-9]+(?:\.[0-9]+)?|<>|!=|>=|<=|::|\S")
ALIASES = {"int": "integer", "bool": "boolean", "character": "char"}


def strip_comments(text):
    out, i, n = [], 0, len(text)
    while i < n:
        if text.startswith("--", i):
            j = text.find("\n", i); i = n if j < 0 else j
        elif text.startswith("/*", i):
            depth, i = 1, i + 2
            while i < n and depth:
                if text.startswith("/*", i):
                    depth, i = depth + 1, i + 2
                elif text.startswith("*/", i):
                    depth, i = depth - 1, i + 2
                else:
                    i += 1
            out.append(" ")
        elif text[i] == "'":
            j = i + 1
            while j < n:
                if text[j] == "'":
                    if j + 1 < n and text[j + 1] == "'":
                        j += 2; continue
                    j += 1; break
                j += 1
            out.append(text[i:j]); i = j
        else:
            out.append(text[i]); i += 1
    return "".join(out)


def norm(text):
    toks = []
    for m in TOKEN_RE.finditer(strip_comments(text)):
        t = m.group(0)
        if t.startswith("'"):
            toks.append(t)
        else:
            t = ALIASES.get(t.lower(), t.lower())
            toks.append("<>" if t == "!=" else t)
    joined = " ".join(toks)

    def sort_in(m):
        items = [x.strip() for x in m.group(2).split(",")]
        return m.group(1) + " ( " + " , ".join(sorted(items)) + " )"

    return re.sub(r"\b(not in|in) \( ([^()]*) \)", sort_in, joined)


FLIP = {"=": "=", "<>": "<>", "<": ">", ">": "<", "<=": ">=", ">=": "<="}


def canonical_expr(expr_norm):
    expr_norm = expr_norm.strip()

    def sort_in(m):
        items = [x.strip() for x in m.group(2).split(",")]
        return m.group(1) + " ( " + " , ".join(sorted(items)) + " )"

    expr_norm = re.sub(r"\b(not in|in) \( ([^()]*) \)", sort_in, expr_norm)
    toks = expr_norm.split(" ")
    operand = r"[a-z_][a-z0-9_.]*|[0-9]+|'[^']*'"
    if len(toks) == 3 and toks[1] in FLIP and re.fullmatch(operand, toks[0]) \
            and re.fullmatch(operand, toks[2]):
        a, op, b = toks
        if a > b:
            a, op, b = b, FLIP[op], a
        return f"{a} {op} {b}"
    return expr_norm


def canonical_checks(normed):
    out, i = [], 0
    pat = re.compile(r"\bcheck \( ")
    while True:
        m = pat.search(normed, i)
        if not m:
            out.append(normed[i:]); break
        out.append(normed[i:m.end()])
        depth, j = 1, m.end()
        while j < len(normed) and depth:
            if normed[j] == "(":
                depth += 1
            elif normed[j] == ")":
                depth -= 1
                if depth == 0:
                    break
            j += 1
        out.append(canonical_expr(normed[m.end():j]) + " ")
        i = j
    return "".join(out)


def canonical_item(item):
    n = canonical_checks(norm(item))
    m = re.match(r"unique \( ([^()]*) \)", n)
    if m:  # C50: UNIQUE column order is not semantic; FK order is.
        cols = sorted(c.strip() for c in m.group(1).split(","))
        return "unique ( " + " , ".join(cols) + " )"
    return n


def column_type(item_norm):
    toks = item_norm.split(" ")
    if len(toks) > 4 and toks[2] == "(":
        return " ".join(toks[1:5]).replace(" ( ", "(").replace(" )", ")")
    return toks[1] if len(toks) > 1 else ""


def invisible_chars(text):
    bad = []
    for ch in text:
        o = ord(ch)
        if ch in "\t\n\r":
            continue
        if unicodedata.category(ch) in ("Cf", "Cc", "Zl", "Zp") \
                or o in (0x00AD, 0x180E, 0xFFFD) \
                or 0xFE00 <= o <= 0xFE0F or 0xE0100 <= o <= 0xE01EF \
                or o == 0xE0001 or 0xE0020 <= o <= 0xE007F:
            bad.append(f"U+{o:04X}")
    return sorted(set(bad))


def check(sql_raw, design_raw):
    if not isinstance(sql_raw, str) or not isinstance(design_raw, str):
        return ["check inputs must be str"]
    failures = []
    for label, raw in (("schema", sql_raw), ("design doc", design_raw)):
        bad = invisible_chars(raw)
        if bad:
            failures.append(f"invisible characters in {label}: {bad}")
    sql = lex(sql_raw)
    if sql is None:
        return failures + ["lexical failure: quoted identifier or "
                           "unterminated dollar quote"]
    seen = {"table": [], "type": [], "function": [], "trigger": [], "index": []}
    blocks, funcs = {}, {}
    type_defs, index_defs, trigger_defs = {}, {}, {}
    for stmt in statements(sql):
        low = re.sub(r"\s+", " ", stmt.lower()).strip()
        m = re.match(r"create table ([a-z_][a-z0-9_]*)\s*\(", low)
        if low in ("begin", "commit"):
            continue
        elif m:
            seen["table"].append(m.group(1)); blocks[m.group(1)] = stmt
            depth = 0; close = None
            for j in range(stmt.index("("), len(stmt)):
                if stmt[j] == "(":
                    depth += 1
                elif stmt[j] == ")":
                    depth -= 1
                    if depth == 0:
                        close = j; break
            trailing = "" if close is None else stmt[close + 1:].strip()
            if close is None or trailing:
                failures.append(
                    f"create table {m.group(1)} trailing clause "
                    f"not allowed: {trailing[:60]!r}")
        elif (m := re.match(r"create type ([a-z_][a-z0-9_]*) as enum", low)):
            seen["type"].append(m.group(1)); type_defs[m.group(1)] = norm(stmt)
        elif (m := re.match(r"create (unique )?index ([a-z_][a-z0-9_]*) "
                            r"on ([a-z_][a-z0-9_]*)", low)):
            seen["index"].append(m.group(2))
            n = norm(stmt)
            if m.group(1):
                mm = re.search(r"\bon " + m.group(3) + r" \( ([^()]*) \)", n)
                if mm:
                    cols = sorted(c.strip() for c in mm.group(1).split(","))
                    n = (n[:mm.start()] + "on " + m.group(3) + " ( "
                         + " , ".join(cols) + " )" + n[mm.end():])
            index_defs[m.group(2)] = canonical_checks(n)
        elif (m := re.match(r"create function ([a-z_][a-z0-9_]*)\s*\(", low)):
            seen["function"].append(m.group(1)); funcs[m.group(1)] = stmt
        elif (m := re.match(r"create trigger ([a-z_][a-z0-9_]*)", low)):
            seen["trigger"].append(m.group(1))
            trigger_defs[m.group(1)] = norm(stmt)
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
            failures.append(f"{kind} set mismatch: "
                            f"extra={sorted(set(got) - want)} "
                            f"missing={sorted(want - set(got))}")
    for label, got, want in (("type", type_defs, TYPE_DEFS),
                             ("index", index_defs, INDEX_DEFS),
                             ("trigger", trigger_defs, TRIGGER_DEFS)):
        for name in sorted(set(got) & set(want)):
            if got[name] != want[name]:
                failures.append(f"{label} definition mismatch: {name}")
    for table, want_cols in TABLE_COLUMNS.items():
        if table not in blocks:
            continue
        cols, constraints, col_types = {}, [], {}
        for item in top_split(table_block(blocks[table])):
            item = item.strip()
            first = re.match(r"([a-z_][a-z0-9_]*)", item.lower())
            if not first:
                failures.append(f"unparsable item in {table}: {item[:40]}")
                continue
            name = first.group(1)
            if name in ("primary", "unique", "foreign", "check", "constraint"):
                constraints.append(canonical_item(item))
            else:
                definition = canonical_item(item)
                cols[name] = definition
                col_types[name] = column_type(definition)
        if set(cols) != want_cols:
            failures.append(f"column set mismatch {table}: "
                            f"extra={sorted(set(cols) - want_cols)} "
                            f"missing={sorted(want_cols - set(cols))}")
        want_def = TABLE_DEFS[table]
        for col in sorted(set(cols) & set(want_def["columns"])):
            if col_types[col] != COLUMN_TYPES[table][col]:
                failures.append(f"column type mismatch {table}.{col}: "
                                f"{col_types[col]} != "
                                f"{COLUMN_TYPES[table][col]} (C46)")
            elif cols[col] != want_def["columns"][col]:
                failures.append(f"column definition mismatch {table}.{col}")
        if sorted(constraints) != want_def["constraints"]:
            failures.append(
                f"constraint set mismatch {table}: "
                f"extra={sorted(set(constraints) - set(want_def['constraints']))} "
                f"missing={sorted(set(want_def['constraints']) - set(constraints))}")
        for t, pat in ANCHORS:
            if t == table and not re.search(pat, blocks[table], re.I):
                failures.append(f"anchor missing in {table}: {pat[:50]}")
    for fn, needles in FUNCTION_NEEDLES.items():
        body = funcs.get(fn, "")
        for nd in needles:
            if nd not in body:
                failures.append(f"function {fn} missing guard: {nd}")
    for fn, predicates in FUNCTION_PREDICATES.items():
        body_norm = " " + norm(funcs.get(fn, "")) + " "
        for pred in predicates:
            if " " + norm(pred) + " " not in body_norm:
                failures.append(f"function {fn} guard condition missing "
                                f"or altered: {pred[:80]}")
    for fn, want_hash in FUNCTION_SHA256.items():
        if fn in funcs:
            got_hash = hashlib.sha256(norm(funcs[fn]).encode()).hexdigest()
            if got_hash != want_hash:
                failures.append(f"function {fn} normalized body mismatch "
                                f"(guard hollowing/negation/early-return "
                                f"or unreviewed edit)")
    for pattern in FORBIDDEN:
        if re.search(pattern, sql, re.I):
            failures.append(f"forbidden pattern in schema: {pattern}")
    # C54: gate switch exactly once in the raw doc (comments included),
    # value false; invisible characters already rejected above.
    folded = unicodedata.normalize("NFKC", design_raw)
    for src, dst in (("\u0410", "A"), ("\u0430", "a"), ("\u0415", "E"),
                     ("\u0435", "e"), ("\u041e", "O"), ("\u043e", "o"),
                     ("\u0420", "P"), ("\u0440", "p"), ("\u0421", "C"),
                     ("\u0441", "c"), ("\u0425", "X"), ("\u0445", "x"),
                     ("\u0406", "I"), ("\u0456", "i"), ("\u0405", "S"),
                     ("\u0455", "s")):
        folded = folded.replace(src, dst)
    occurrences = len(re.findall(r"PAID_SKILLS_ENABLED", folded, re.I))
    # ENABLED alone must also occur once: a homoglyph-mangled second
    # gate line (e.g. Cyrillic A in PAID) still contains ENABLED.
    enabled_occurrences = len(re.findall(r"ENABLED", folded, re.I))
    values = re.findall(r"PAID_SKILLS_ENABLED\s*=\s*([A-Za-z]+)", folded)
    if occurrences != 1 or enabled_occurrences != 1 or values != ["false"]:
        failures.append(f"design gate must occur exactly once as "
                        f"PAID_SKILLS_ENABLED=false: occurrences="
                        f"{occurrences} enabled={enabled_occurrences} "
                        f"values={values} (C54)")
    for needle in ["Amplify", "UNKNOWN"]:
        if needle not in design_raw:
            failures.append(f"design doc missing: {needle}")
    return failures


def selftest(sql, design):
    base = check(sql, design)
    if base:
        print("SELFTEST FAIL: baseline does not pass:", base)
        return 1
    probes = {

        # B2-R2: CREATE TABLE trailing clauses, one probe per clause.
        "trailing INHERITS": sql.replace(
            "    REFERENCES payout_accounts(author_user_id, provider)\n);",
            "    REFERENCES payout_accounts(author_user_id, provider)\n) INHERITS (users);", 1),
        "trailing PARTITION BY": sql.replace(
            "    REFERENCES payout_accounts(author_user_id, provider)\n);",
            "    REFERENCES payout_accounts(author_user_id, provider)\n) PARTITION BY RANGE (created_at);", 1),
        "trailing WITH": sql.replace(
            "    REFERENCES payout_accounts(author_user_id, provider)\n);",
            "    REFERENCES payout_accounts(author_user_id, provider)\n) WITH (fillfactor = 70);", 1),
        "trailing TABLESPACE": sql.replace(
            "    REFERENCES payout_accounts(author_user_id, provider)\n);",
            "    REFERENCES payout_accounts(author_user_id, provider)\n) TABLESPACE pg_default;", 1),
        "trailing USING": sql.replace(
            "    REFERENCES payout_accounts(author_user_id, provider)\n);",
            "    REFERENCES payout_accounts(author_user_id, provider)\n) USING heap;", 1),
        "trailing ON COMMIT": sql.replace(
            "    REFERENCES payout_accounts(author_user_id, provider)\n);",
            "    REFERENCES payout_accounts(author_user_id, provider)\n) ON COMMIT DROP;", 1),
        "trailing comment INHERITS": sql.replace(
            "    REFERENCES payout_accounts(author_user_id, provider)\n);",
            "    REFERENCES payout_accounts(author_user_id, provider)\n) /*x*/ INHERITS (users);", 1),
        "fee weakened": sql.replace("CHECK (platform_fee_cents = 0)",
                                    "CHECK (platform_fee_cents >= 0)"),
        "alter add card": sql + "\nALTER TABLE orders ADD COLUMN card_pan TEXT;",
        "drop trigger": sql + "\nDROP TRIGGER orders_snapshot_guard_t ON orders;",
        "extra table": sql + "\nCREATE TABLE payment_cards (id UUID);",
        "dup table": sql + "\nCREATE TABLE orders (id UUID);",
        "varchar card col": sql.replace("  ip_sha256      TEXT NOT NULL,",
                                        "  ip_sha256      TEXT NOT NULL,\n  card_pan VARCHAR(20),"),
        "same-line col": sql.replace("  ip_sha256      TEXT NOT NULL,",
                                     "  ip_sha256 TEXT NOT NULL, card_pan TEXT,"),
        "quoted ident": sql.replace("ip_sha256", '"ip_sha256"'),
        "nested comment anchor": sql.replace(
            "FOREIGN KEY (price_version_id, listing_id)",
            "FOREIGN KEY (price_version_id)") + "\n/* /* */ FOREIGN KEY (price_version_id, listing_id) REFERENCES skill_price_versions(id, listing_id) */",
        "string anchor": sql.replace("CHECK (platform_fee_cents = 0)",
                                     "CHECK (platform_fee_cents >= 0)") + "\nCREATE TABLE x2 (note TEXT DEFAULT 'CHECK (platform_fee_cents = 0)');",
        "unique dropped": sql.replace("UNIQUE (id, listing_id),", ""),
        "fk nullable": sql.replace("  order_id      UUID NOT NULL,\n  status",
                                   "  order_id      UUID,\n  status"),
        "provider col dropped": sql.replace(
            "  provider            payout_provider NOT NULL,\n  provider_dispute_id",
            "  provider_dispute_id"),
        "amount col dropped": sql.replace(
            "  amount_cents          INTEGER NOT NULL CHECK (amount_cents > 0),\n  tax_cents",
            "  tax_cents"),
        "trigger gutted": sql.replace("order snapshot immutable", "ok"),
        "bank col": sql.replace("  ip_sha256      TEXT NOT NULL,",
                                "  ip_sha256      TEXT NOT NULL,\n  bank_acct_no TEXT,"),
        # B2-R residual: guard-condition hollowing / negation / flip.
        "cond snapshot amount IF FALSE": sql.replace(
            "IF pv.amount_cents <> NEW.amount_cents OR pv.currency <> NEW.currency THEN",
            "IF FALSE THEN"),
        "cond paid-listing IF FALSE": sql.replace(
            "IF li.pricing_mode <> 'paid' OR NOT li.listed THEN",
            "IF FALSE THEN"),
        "cond payout IF FALSE": sql.replace(
            "IF pa.status <> 'active' THEN", "IF FALSE THEN"),
        "cond refunds-sum IF FALSE": sql.replace(
            "IF NEW.status IN ('approved','executed') AND total + NEW.amount_cents > cap THEN",
            "IF FALSE THEN"),
        "cond refunds-sum gt flipped": sql.replace(
            "total + NEW.amount_cents > cap", "total + NEW.amount_cents < cap"),
        "cond entitlement paid IF FALSE": sql.replace(
            "IF NEW.status = 'active' AND NOT (o.status IN ('paid','partially_refunded') AND o.paid_at IS NOT NULL) THEN",
            "IF FALSE THEN"),
        "cond revoked terminal IF FALSE": sql.replace(
            "IF OLD.status = 'revoked' AND NEW.status <> 'revoked' THEN",
            "IF FALSE THEN"),
        "cond regrant IF FALSE": sql.replace(
            "IF TG_OP = 'INSERT' AND NEW.status = 'active' AND EXISTS (\n"
            "       SELECT 1 FROM entitlements e\n"
            "        WHERE e.order_id = NEW.order_id AND e.status = 'revoked') THEN",
            "IF FALSE THEN"),
        "cond snapshot eq-and": sql.replace(
            "pv.amount_cents <> NEW.amount_cents OR pv.currency <> NEW.currency",
            "pv.amount_cents = NEW.amount_cents AND pv.currency = NEW.currency"),
        "cond FALSE AND wrap": sql.replace(
            "IF pv.amount_cents <> NEW.amount_cents OR pv.currency <> NEW.currency THEN",
            "IF FALSE AND (pv.amount_cents <> NEW.amount_cents OR pv.currency <> NEW.currency) THEN"),
        "cond comment-faked predicate": sql.replace(
            "IF pa.status <> 'active' THEN",
            "IF FALSE THEN -- pa.status <> 'active'"),
        "early return before guard": sql.replace(
            "  SELECT * INTO pv FROM skill_price_versions",
            "  RETURN NEW;\n  SELECT * INTO pv FROM skill_price_versions", 1),
        "lookup provider dropped": sql.replace(
            "WHERE author_user_id = NEW.author_user_id AND provider = NEW.provider;",
            "WHERE author_user_id = NEW.author_user_id;"),
        "cond dispute cap flipped": sql.replace(
            "IF NEW.amount_cents > o.amount_cents THEN",
            "IF NEW.amount_cents < o.amount_cents THEN"),
        "cond download or-and": sql.replace(
            "IF e.status <> 'active' OR NEW.downloaded_at < e.granted_at THEN",
            "IF e.status <> 'active' AND NEW.downloaded_at < e.granted_at THEN"),
        "cond price-version IF FALSE": sql.replace(
            "IF li.pricing_mode <> 'paid' THEN\n    RAISE EXCEPTION 'price versions only for paid listings';",
            "IF FALSE THEN\n    RAISE EXCEPTION 'price versions only for paid listings';"),
        "cond author-refund IF FALSE": sql.replace(
            "IF NEW.requested_by = o.author_user_id THEN", "IF FALSE THEN"),
        "forbid_mutation gutted": sql.replace(
            "BEGIN RAISE EXCEPTION 'immutable ledger row'; END",
            "BEGIN RETURN NEW; END"),
        "trigger before-after": sql.replace(
            "  BEFORE INSERT OR UPDATE ON orders",
            "  AFTER INSERT OR UPDATE ON orders"),
        "enum value changed": sql.replace(
            "'disputed', 'expired', 'failed', 'canceled'",
            "'disputed', 'lapsed', 'failed', 'canceled'"),
        "order default paid": sql.replace(
            "  status                order_status NOT NULL DEFAULT 'pending',",
            "  status                order_status NOT NULL DEFAULT 'paid',"),
        "not null dropped": sql.replace(
            "  email         TEXT NOT NULL,", "  email         TEXT,"),
        # C46: column types.
        "type orders amount BIGINT": sql.replace(
            "  amount_cents          INTEGER NOT NULL CHECK (amount_cents > 0),\n  tax_cents",
            "  amount_cents          BIGINT NOT NULL CHECK (amount_cents > 0),\n  tax_cents"),
        "type orders currency TEXT": sql.replace(
            "  currency              CHAR(3) NOT NULL",
            "  currency              TEXT NOT NULL"),
        "type users created TIMESTAMP": sql.replace(
            "  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),",
            "  created_at    TIMESTAMP NOT NULL DEFAULT now(),", 1),
        "unique payout dropped": sql.replace(
            "  UNIQUE (provider, provider_account_id),\n", ""),
        "check tax dropped": sql.replace(
            "  CHECK (tax_cents <= amount_cents),\n", ""),
        "fk column swap": sql.replace(
            "FOREIGN KEY (listing_id, author_user_id)\n    REFERENCES skill_listings(id, author_user_id)",
            "FOREIGN KEY (author_user_id, listing_id)\n    REFERENCES skill_listings(id, author_user_id)"),
        "invisible in schema": sql + "\n-- \u200b\n",
    }
    design_probes = {
        "gate true": design.replace("PAID_SKILLS_ENABLED=false",
                                    "PAID_SKILLS_ENABLED=true"),
        "gate zero-width second true": design + "\nPAID_SKILLS_ENABLED\u200b=true\n",
        "gate hidden-name second true": design + "\nPAID_SKILLS\u200b_ENABLED=true\n",
        "gate duplicate false": design + "\nPAID_SKILLS_ENABLED=false\n",
        "gate commented true": design + "\n<!-- PAID_SKILLS_ENABLED=true -->\n",
        "invisible in design": design + "\n\u200b\n",
        "gate homoglyph second true": design + "\nP\u0410ID_SKILLS_ENABLED=true\n",
    }
    equivalents = {
        # C36/C50 and other semantic equivalents must still PASS.
        "fee equality reversed": sql.replace(
            "CHECK (platform_fee_cents = 0)", "CHECK (0 = platform_fee_cents)"),
        "unique column order swapped": sql.replace(
            "UNIQUE (id, listing_id),", "UNIQUE (listing_id, id),"),
        "tax check reversed": sql.replace(
            "CHECK (tax_cents <= amount_cents)",
            "CHECK (amount_cents >= tax_cents)"),
        "function comment and spacing": sql.replace(
            "IF pa.status <> 'active' THEN",
            "IF  pa.status<>'active'  THEN -- payout must be active"),
        "function not-equal alias": sql.replace(
            "IF pa.status <> 'active' THEN", "IF pa.status != 'active' THEN"),
        "in list reordered": sql.replace(
            "o.status IN ('paid','partially_refunded')",
            "o.status IN ('partially_refunded','paid')"),
    }
    bad = 0
    for name, variant in probes.items():
        if variant == sql:
            print(f"probe {name}: STALE (variant == baseline)"); bad += 1
        elif check(variant, design):
            print(f"probe {name}: FAIL as required")
        else:
            print(f"probe {name}: MISSED"); bad += 1
    for name, variant in design_probes.items():
        if variant == design:
            print(f"probe {name}: STALE (variant == baseline)"); bad += 1
        elif check(sql, variant):
            print(f"probe {name}: FAIL as required")
        else:
            print(f"probe {name}: MISSED"); bad += 1
    for name, variant in equivalents.items():
        if variant == sql:
            print(f"equivalent {name}: STALE (variant == baseline)"); bad += 1
        elif not check(variant, design):
            print(f"equivalent {name}: PASS as required")
        else:
            print(f"equivalent {name}: FALSE FAIL {check(variant, design)}")
            bad += 1
    total = len(probes) + len(design_probes) + len(equivalents)
    print(f"SELFTEST {'PASS' if bad == 0 else 'FAIL'}: {total} probes, "
          f"{bad} bad")
    return 1 if bad else 0


def main():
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
        for f in failures:
            print("-", f)
        return 1
    print(f"PASS: {len(TABLE_COLUMNS)} tables, statement whitelist, "
          f"closed columns/types/constraints, guard conditions pinned")
    return 0


if __name__ == "__main__":
    sys.exit(main())
