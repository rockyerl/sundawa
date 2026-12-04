-- SUNDAWA Digital Growth Standard v1.0 (SDG-04, SDG-09, SDG-10)
-- Non-destructive migration for B2B lead qualification, idempotency, and multi-touch attribution.
-- Run in Supabase SQL Editor. Backward-compatible with /api/inquiries fallback logic.

ALTER TABLE public.inquiries
    ADD COLUMN IF NOT EXISTS lead_category text DEFAULT 'consultation',
    ADD COLUMN IF NOT EXISTS role text,
    ADD COLUMN IF NOT EXISTS industry text,
    ADD COLUMN IF NOT EXISTS timeline text,
    ADD COLUMN IF NOT EXISTS budget_range text,
    ADD COLUMN IF NOT EXISTS marketing_consent boolean DEFAULT false,
    ADD COLUMN IF NOT EXISTS idempotency_key text,
    ADD COLUMN IF NOT EXISTS utm_source text,
    ADD COLUMN IF NOT EXISTS utm_medium text,
    ADD COLUMN IF NOT EXISTS utm_campaign text,
    ADD COLUMN IF NOT EXISTS utm_content text,
    ADD COLUMN IF NOT EXISTS utm_term text,
    ADD COLUMN IF NOT EXISTS referrer text,
    ADD COLUMN IF NOT EXISTS landing_page text,
    ADD COLUMN IF NOT EXISTS first_touch_json jsonb,
    ADD COLUMN IF NOT EXISTS last_touch_json jsonb;

CREATE UNIQUE INDEX IF NOT EXISTS inquiries_idempotency_key_idx
    ON public.inquiries (idempotency_key)
    WHERE idempotency_key IS NOT NULL;

CREATE INDEX IF NOT EXISTS inquiries_lead_category_status_idx
    ON public.inquiries (lead_category, status, created_at DESC);
