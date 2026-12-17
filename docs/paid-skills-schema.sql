-- Skillpedia paid skills schema (DESIGN ONLY, not executed)
-- Date: 2026-12-17 ET. Companion: docs/paid-skills-design.md
-- Target: PostgreSQL in the Octopus Hub backend. Do not run until the
-- gates in the design doc section 0 are met (Amplify, rename decision,
-- Stripe/PayPal onboarding, legal/tax review).
-- Hard rules baked in: platform fee is always 0, no card or bank fields,
-- paid content lives in Hub private storage, never in the public repo.

BEGIN;

CREATE TYPE pricing_mode AS ENUM ('free', 'paid');
CREATE TYPE payout_provider AS ENUM ('stripe', 'paypal');
CREATE TYPE payout_status AS ENUM ('pending', 'active', 'restricted', 'disabled');
CREATE TYPE order_status AS ENUM (
  'pending', 'paid', 'partially_refunded', 'refunded',
  'disputed', 'expired', 'failed', 'canceled'
);
CREATE TYPE entitlement_status AS ENUM ('active', 'suspended', 'revoked');
CREATE TYPE refund_status AS ENUM ('requested', 'approved', 'rejected', 'executed', 'failed');
CREATE TYPE dispute_status AS ENUM ('open', 'evidence_submitted', 'won', 'lost', 'closed');
CREATE TYPE updates_policy AS ENUM ('all_updates', 'current_version_only', 'months_limited');

-- Users: Google login shared with Octopus, google_sub is the stable key.
CREATE TABLE users (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  google_sub    TEXT NOT NULL UNIQUE,
  email         TEXT NOT NULL,
  display_name  TEXT NOT NULL DEFAULT '',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at    TIMESTAMPTZ
);

-- Authors: a user who may list paid skills.
CREATE TABLE author_profiles (
  user_id            UUID PRIMARY KEY REFERENCES users(id),
  public_name        TEXT NOT NULL,
  homepage_url       TEXT,
  tax_residence_hint TEXT,  -- self-reported hint only, not a tax determination
  agreement_version  TEXT NOT NULL,  -- author agreement accepted, incl. refund duties
  created_at         TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Payout accounts: gateway ids and status only. No bank, card, or ID documents.
CREATE TABLE payout_accounts (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_user_id   UUID NOT NULL REFERENCES author_profiles(user_id),
  provider         payout_provider NOT NULL,
  provider_account_id TEXT NOT NULL,  -- Stripe Connected Account id / PayPal merchant id
  status           payout_status NOT NULL DEFAULT 'pending',
  kyc_completed_at TIMESTAMPTZ,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (provider, provider_account_id),
  UNIQUE (author_user_id, provider)
);

-- Skill listings: public metadata only. Paid payload stays in Hub storage.
CREATE TABLE skill_listings (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug               TEXT NOT NULL UNIQUE,  -- matches public repo / site slug
  author_user_id     UUID REFERENCES author_profiles(user_id),
  pricing_mode       pricing_mode NOT NULL DEFAULT 'free',
  updates_policy     updates_policy NOT NULL DEFAULT 'current_version_only',
  updates_months     INTEGER CHECK (updates_months IS NULL OR updates_months > 0),
  risk_grade         TEXT NOT NULL DEFAULT 'ungraded',
  hub_content_ref    TEXT,  -- private storage key for paid payload, NULL for free
  preview_confirmed  BOOLEAN NOT NULL DEFAULT FALSE,  -- author approved public preview
  listed             BOOLEAN NOT NULL DEFAULT TRUE,
  created_at         TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at         TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (pricing_mode = 'free' OR author_user_id IS NOT NULL),
  CHECK (pricing_mode = 'free' OR hub_content_ref IS NOT NULL),
  CHECK (updates_policy <> 'months_limited' OR updates_months IS NOT NULL),
  CHECK (updates_policy = 'months_limited' OR updates_months IS NULL),
  CHECK (pricing_mode = 'free' OR preview_confirmed OR NOT listed),
  UNIQUE (id, author_user_id),
  UNIQUE (id, pricing_mode)
);

-- Price versions are immutable: a price change inserts a new row.
CREATE TABLE skill_price_versions (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id       UUID NOT NULL,
  amount_cents     INTEGER NOT NULL CHECK (amount_cents > 0),
  currency         CHAR(3) NOT NULL DEFAULT 'USD' CHECK (currency ~ '^[A-Z]{3}$'),
  effective_from   TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_by       UUID NOT NULL,
  UNIQUE (listing_id, effective_from),
  UNIQUE (id, listing_id),
  FOREIGN KEY (listing_id, created_by)
    REFERENCES skill_listings(id, author_user_id)
);

-- Orders: one listing per order in v1. Amounts snapshot the price version.
CREATE TABLE orders (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  buyer_user_id         UUID NOT NULL REFERENCES users(id),
  listing_id            UUID NOT NULL,
  price_version_id      UUID NOT NULL,
  author_user_id        UUID NOT NULL,
  status                order_status NOT NULL DEFAULT 'pending',
  amount_cents          INTEGER NOT NULL CHECK (amount_cents > 0),
  tax_cents             INTEGER NOT NULL DEFAULT 0 CHECK (tax_cents >= 0),
  platform_fee_cents    INTEGER NOT NULL DEFAULT 0 CHECK (platform_fee_cents = 0),
  gateway_fee_cents     INTEGER CHECK (gateway_fee_cents IS NULL OR gateway_fee_cents >= 0),
  currency              CHAR(3) NOT NULL DEFAULT 'USD' CHECK (currency ~ '^[A-Z]{3}$'),
  provider              payout_provider NOT NULL,
  provider_checkout_id  TEXT,
  provider_payment_id   TEXT,
  license_terms_version TEXT NOT NULL,
  updates_policy_snapshot updates_policy NOT NULL,
  idempotency_key       TEXT NOT NULL,
  paid_at               TIMESTAMPTZ,
  created_at            TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at            TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (status <> 'paid' OR paid_at IS NOT NULL),
  CHECK (status NOT IN ('paid','partially_refunded','refunded','disputed')
         OR (paid_at IS NOT NULL AND provider_payment_id IS NOT NULL)),
  CHECK (buyer_user_id <> author_user_id),
  UNIQUE (buyer_user_id, idempotency_key),
  UNIQUE (id, buyer_user_id, listing_id),
  UNIQUE (id, provider),
  FOREIGN KEY (listing_id, author_user_id)
    REFERENCES skill_listings(id, author_user_id),
  FOREIGN KEY (price_version_id, listing_id)
    REFERENCES skill_price_versions(id, listing_id),
  FOREIGN KEY (author_user_id, provider)
    REFERENCES payout_accounts(author_user_id, provider)
);
CREATE INDEX orders_buyer_idx ON orders (buyer_user_id, created_at DESC);
CREATE INDEX orders_author_idx ON orders (author_user_id, created_at DESC);
CREATE UNIQUE INDEX orders_provider_payment_idx
  ON orders (provider, provider_payment_id)
  WHERE provider_payment_id IS NOT NULL;

-- Payment events: raw webhook ledger, deduplicated by provider event id.
CREATE TABLE payment_events (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  provider          payout_provider NOT NULL,
  provider_event_id TEXT NOT NULL,
  event_type        TEXT NOT NULL,
  order_id          UUID REFERENCES orders(id),
  payload_sha256    TEXT NOT NULL,  -- hash only, payload archived in Hub vault storage
  received_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  processed_at      TIMESTAMPTZ,
  UNIQUE (provider, provider_event_id)
);

-- Entitlements: what a buyer may download. Granted only on paid webhook.
CREATE TABLE entitlements (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  buyer_user_id UUID NOT NULL,
  listing_id    UUID NOT NULL,
  order_id      UUID NOT NULL,
  status        entitlement_status NOT NULL DEFAULT 'active',
  granted_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  revoked_at    TIMESTAMPTZ,
  revoke_reason TEXT,
  CHECK (status <> 'revoked' OR revoked_at IS NOT NULL),
  UNIQUE (id, buyer_user_id, listing_id),
  FOREIGN KEY (order_id, buyer_user_id, listing_id)
    REFERENCES orders(id, buyer_user_id, listing_id)
);
-- B3: revoked entitlement does not block repurchase; audit row is kept.
CREATE UNIQUE INDEX entitlements_one_live_idx
  ON entitlements (buyer_user_id, listing_id)
  WHERE status <> 'revoked';
CREATE INDEX entitlements_buyer_idx ON entitlements (buyer_user_id, status);

-- Refunds: executed from the author gateway account, never platform funds.
CREATE TABLE refunds (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id           UUID NOT NULL REFERENCES orders(id),
  requested_by       UUID NOT NULL REFERENCES users(id),
  reason             TEXT NOT NULL,
  amount_cents       INTEGER NOT NULL CHECK (amount_cents > 0),
  status             refund_status NOT NULL DEFAULT 'requested',
  provider_refund_id TEXT,
  idempotency_key    TEXT NOT NULL,
  decided_at         TIMESTAMPTZ,
  executed_at        TIMESTAMPTZ,
  created_at         TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (order_id, idempotency_key),
  CHECK (status NOT IN ('approved','rejected','executed') OR decided_at IS NOT NULL),
  CHECK (status <> 'executed' OR executed_at IS NOT NULL)
);

-- Disputes (chargebacks): entitlement suspends on open, revokes on lost.
CREATE TABLE disputes (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id            UUID NOT NULL,
  provider            payout_provider NOT NULL,
  provider_dispute_id TEXT NOT NULL,
  reason              TEXT,
  amount_cents        INTEGER NOT NULL CHECK (amount_cents > 0),
  status              dispute_status NOT NULL DEFAULT 'open',
  evidence_due_at     TIMESTAMPTZ,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
  closed_at           TIMESTAMPTZ,
  UNIQUE (provider, provider_dispute_id),
  CHECK (status <> 'closed' OR closed_at IS NOT NULL),
  FOREIGN KEY (order_id, provider) REFERENCES orders(id, provider)
);

-- Download audit: chargeback evidence. IP stored as hash only.
CREATE TABLE download_audit (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entitlement_id UUID NOT NULL,
  buyer_user_id  UUID NOT NULL,
  listing_id     UUID NOT NULL,
  ip_sha256      TEXT NOT NULL,
  downloaded_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  FOREIGN KEY (entitlement_id, buyer_user_id, listing_id)
    REFERENCES entitlements(id, buyer_user_id, listing_id)
);
CREATE INDEX download_audit_entitlement_idx ON download_audit (entitlement_id, downloaded_at);

-- B1/M2: order snapshot must equal its price version, listing must be
-- paid, and the author payout account for the provider must be active.
-- amount_cents is the listing price incl. tax_cents shown to the buyer;
-- gateway charge = amount_cents; author net = amount_cents - tax_cents
-- - gateway_fee_cents (m11).
CREATE FUNCTION orders_snapshot_guard() RETURNS trigger AS $$
DECLARE pv RECORD; li RECORD; pa RECORD;
BEGIN
  SELECT * INTO pv FROM skill_price_versions WHERE id = NEW.price_version_id;
  SELECT * INTO li FROM skill_listings WHERE id = NEW.listing_id;
  SELECT * INTO pa FROM payout_accounts
   WHERE author_user_id = NEW.author_user_id AND provider = NEW.provider;
  IF li.pricing_mode <> 'paid' THEN
    RAISE EXCEPTION 'orders only for paid listings';
  END IF;
  IF pv.amount_cents <> NEW.amount_cents OR pv.currency <> NEW.currency THEN
    RAISE EXCEPTION 'order snapshot differs from price version';
  END IF;
  IF pa.status <> 'active' THEN
    RAISE EXCEPTION 'author payout account not active';
  END IF;
  RETURN NEW;
END $$ LANGUAGE plpgsql;
CREATE TRIGGER orders_snapshot_guard_t
  BEFORE INSERT ON orders
  FOR EACH ROW EXECUTE FUNCTION orders_snapshot_guard();

-- M4: executed+approved refunds for an order may not exceed its amount.
-- Serialized per order row to close the concurrent-sum race.
CREATE FUNCTION refunds_sum_guard() RETURNS trigger AS $$
DECLARE total INTEGER; cap INTEGER;
BEGIN
  PERFORM 1 FROM orders WHERE id = NEW.order_id FOR UPDATE;
  SELECT amount_cents INTO cap FROM orders WHERE id = NEW.order_id;
  SELECT COALESCE(SUM(amount_cents),0) INTO total FROM refunds
   WHERE order_id = NEW.order_id AND status IN ('approved','executed')
     AND id <> NEW.id;
  IF NEW.status IN ('approved','executed') AND total + NEW.amount_cents > cap THEN
    RAISE EXCEPTION 'refunds exceed order amount';
  END IF;
  RETURN NEW;
END $$ LANGUAGE plpgsql;
CREATE TRIGGER refunds_sum_guard_t
  BEFORE INSERT OR UPDATE ON refunds
  FOR EACH ROW EXECUTE FUNCTION refunds_sum_guard();

-- m12: ledger immutability. Price versions never update/delete; orders,
-- refunds, payment_events never delete. App role also gets no DELETE
-- grant on these tables at deploy time (see design doc).
CREATE FUNCTION forbid_mutation() RETURNS trigger AS $$
BEGIN RAISE EXCEPTION 'immutable ledger row'; END $$ LANGUAGE plpgsql;
CREATE TRIGGER price_versions_immutable_t
  BEFORE UPDATE OR DELETE ON skill_price_versions
  FOR EACH ROW EXECUTE FUNCTION forbid_mutation();
CREATE TRIGGER orders_no_delete_t
  BEFORE DELETE ON orders
  FOR EACH ROW EXECUTE FUNCTION forbid_mutation();
CREATE TRIGGER refunds_no_delete_t
  BEFORE DELETE ON refunds
  FOR EACH ROW EXECUTE FUNCTION forbid_mutation();
CREATE TRIGGER payment_events_no_delete_t
  BEFORE DELETE ON payment_events
  FOR EACH ROW EXECUTE FUNCTION forbid_mutation();

COMMIT;
