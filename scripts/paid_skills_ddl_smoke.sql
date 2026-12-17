-- DDL smoke for docs/paid-skills-schema.sql (design only).
-- Run by .github/workflows/paid-skills-check.yml against a throwaway
-- PostgreSQL service after applying the schema, so the CI gate does
-- not rely on the text checker alone (wuse B2-R suggestion).
-- Happy path plus three guard rejections; any acceptance raises.

INSERT INTO users (id, google_sub, email) VALUES
  ('11111111-1111-1111-1111-111111111111', 'author-sub', 'author@example.com'),
  ('22222222-2222-2222-2222-222222222222', 'buyer-sub', 'buyer@example.com');
INSERT INTO author_profiles (user_id, public_name, agreement_version)
VALUES ('11111111-1111-1111-1111-111111111111', 'Author', 'v1');
INSERT INTO payout_accounts
  (author_user_id, provider, provider_account_id, status, kyc_completed_at)
VALUES ('11111111-1111-1111-1111-111111111111', 'stripe', 'acct_smoke',
        'active', now());
INSERT INTO skill_listings
  (id, slug, author_user_id, pricing_mode, hub_content_ref,
   preview_confirmed, listed)
VALUES ('33333333-3333-3333-3333-333333333333', 'smoke-paid',
        '11111111-1111-1111-1111-111111111111', 'paid', 'hub/smoke',
        TRUE, TRUE);
INSERT INTO skill_price_versions
  (id, listing_id, amount_cents, currency, effective_from, created_by)
VALUES ('44444444-4444-4444-4444-444444444444',
        '33333333-3333-3333-3333-333333333333', 1000, 'USD',
        now() - interval '1 hour',
        '11111111-1111-1111-1111-111111111111');

-- Snapshot amount mismatch must be rejected.
DO $$
DECLARE msg text;
BEGIN
  BEGIN
    INSERT INTO orders
      (id, buyer_user_id, listing_id, price_version_id, author_user_id,
       amount_cents, currency, provider, license_terms_version,
       updates_policy_snapshot, idempotency_key)
    VALUES ('55555555-5555-5555-5555-555555555555',
            '22222222-2222-2222-2222-222222222222',
            '33333333-3333-3333-3333-333333333333',
            '44444444-4444-4444-4444-444444444444',
            '11111111-1111-1111-1111-111111111111',
            999, 'USD', 'stripe', 'v1', 'current_version_only', 'smoke-bad');
    RAISE EXCEPTION 'smoke accepted snapshot mismatch';
  EXCEPTION WHEN raise_exception THEN
    GET STACKED DIAGNOSTICS msg = MESSAGE_TEXT;
    IF msg NOT LIKE '%snapshot differs%' THEN RAISE; END IF;
  END;
END $$;

INSERT INTO orders
  (id, buyer_user_id, listing_id, price_version_id, author_user_id,
   amount_cents, currency, provider, license_terms_version,
   updates_policy_snapshot, idempotency_key)
VALUES ('55555555-5555-5555-5555-555555555555',
        '22222222-2222-2222-2222-222222222222',
        '33333333-3333-3333-3333-333333333333',
        '44444444-4444-4444-4444-444444444444',
        '11111111-1111-1111-1111-111111111111',
        1000, 'USD', 'stripe', 'v1', 'current_version_only', 'smoke-1');
UPDATE orders
   SET status = 'paid', paid_at = now(), provider_payment_id = 'pay_smoke'
 WHERE id = '55555555-5555-5555-5555-555555555555';
INSERT INTO entitlements (id, buyer_user_id, listing_id, order_id, status)
VALUES ('66666666-6666-6666-6666-666666666666',
        '22222222-2222-2222-2222-222222222222',
        '33333333-3333-3333-3333-333333333333',
        '55555555-5555-5555-5555-555555555555', 'active');

-- Approved refund above the order amount must be rejected.
DO $$
DECLARE msg text;
BEGIN
  BEGIN
    INSERT INTO refunds
      (id, order_id, provider, requested_by, reason, amount_cents,
       status, idempotency_key, decided_at)
    VALUES ('77777777-7777-7777-7777-777777777777',
            '55555555-5555-5555-5555-555555555555', 'stripe',
            '22222222-2222-2222-2222-222222222222', 'smoke', 1001,
            'approved', 'smoke-refund-1', now());
    RAISE EXCEPTION 'smoke accepted refund over cap';
  EXCEPTION WHEN raise_exception THEN
    GET STACKED DIAGNOSTICS msg = MESSAGE_TEXT;
    IF msg NOT LIKE '%refunds exceed%' THEN RAISE; END IF;
  END;
END $$;

-- Active entitlement on a pending order must be rejected.
INSERT INTO orders
  (id, buyer_user_id, listing_id, price_version_id, author_user_id,
   amount_cents, currency, provider, license_terms_version,
   updates_policy_snapshot, idempotency_key)
VALUES ('88888888-8888-8888-8888-888888888888',
        '22222222-2222-2222-2222-222222222222',
        '33333333-3333-3333-3333-333333333333',
        '44444444-4444-4444-4444-444444444444',
        '11111111-1111-1111-1111-111111111111',
        1000, 'USD', 'stripe', 'v1', 'current_version_only', 'smoke-2');
DO $$
DECLARE msg text;
BEGIN
  BEGIN
    INSERT INTO entitlements (buyer_user_id, listing_id, order_id, status)
    VALUES ('22222222-2222-2222-2222-222222222222',
            '33333333-3333-3333-3333-333333333333',
            '88888888-8888-8888-8888-888888888888', 'active');
    RAISE EXCEPTION 'smoke accepted entitlement on pending order';
  EXCEPTION WHEN raise_exception THEN
    GET STACKED DIAGNOSTICS msg = MESSAGE_TEXT;
    IF msg NOT LIKE '%requires paid order%' THEN RAISE; END IF;
  END;
END $$;

SELECT 'DDL SMOKE PASS' AS result;
