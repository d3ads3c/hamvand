BEGIN;

CREATE EXTENSION IF NOT EXISTS pgcrypto;

ALTER TABLE public.customers
    ADD COLUMN IF NOT EXISTS full_name text,
    ADD COLUMN IF NOT EXISTS email text,
    ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();

ALTER TABLE public.poyesh
    ADD COLUMN IF NOT EXISTS img text NOT NULL DEFAULT '/img/charity-donate.png';

CREATE INDEX IF NOT EXISTS campaigns_public_idx
    ON public.campaigns (lower(status), start_date DESC, id DESC);
CREATE INDEX IF NOT EXISTS campaigns_slug_idx
    ON public.campaigns (slug);
CREATE INDEX IF NOT EXISTS poyesh_public_idx
    ON public.poyesh (lower(status), id DESC);
CREATE INDEX IF NOT EXISTS poyesh_slug_idx
    ON public.poyesh (slug);
CREATE INDEX IF NOT EXISTS gallary_public_idx
    ON public.gallary (lower(status), id DESC);

CREATE TABLE IF NOT EXISTS public.articles (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    slug text NOT NULL UNIQUE,
    title text NOT NULL,
    category text NOT NULL,
    excerpt text NOT NULL,
    body jsonb NOT NULL DEFAULT '[]'::jsonb
        CHECK (jsonb_typeof(body) = 'array'),
    image_url text NOT NULL DEFAULT '/img/charity-donate.png',
    image_alt text NOT NULL DEFAULT '',
    status text NOT NULL DEFAULT 'draft'
        CHECK (status IN ('draft', 'scheduled', 'published', 'archived')),
    published_at timestamptz,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS articles_public_idx
    ON public.articles (published_at DESC, id DESC)
    WHERE status = 'published';

CREATE TABLE IF NOT EXISTS public.products (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    slug text NOT NULL UNIQUE,
    name text NOT NULL,
    category text NOT NULL,
    product_type text NOT NULL CHECK (product_type IN ('tree', 'banner')),
    summary text NOT NULL,
    description text NOT NULL,
    features jsonb NOT NULL DEFAULT '[]'::jsonb
        CHECK (jsonb_typeof(features) = 'array'),
    image_url text NOT NULL DEFAULT '/img/charity-donate.png',
    image_alt text NOT NULL DEFAULT '',
    price_toman bigint NOT NULL CHECK (price_toman >= 0),
    status text NOT NULL DEFAULT 'draft'
        CHECK (status IN ('draft', 'scheduled', 'published', 'archived')),
    options_schema jsonb NOT NULL DEFAULT '{}'::jsonb
        CHECK (jsonb_typeof(options_schema) = 'object'),
    sort_order integer NOT NULL DEFAULT 0,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS products_public_idx
    ON public.products (sort_order, created_at DESC)
    WHERE status = 'published';

CREATE TABLE IF NOT EXISTS public.programs (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    slug text NOT NULL UNIQUE,
    title text NOT NULL,
    category text NOT NULL,
    summary text NOT NULL,
    description text NOT NULL,
    image_url text NOT NULL DEFAULT '/img/charity-donate.png',
    image_alt text NOT NULL DEFAULT '',
    status text NOT NULL DEFAULT 'draft'
        CHECK (status IN ('draft', 'scheduled', 'published', 'archived')),
    sort_order integer NOT NULL DEFAULT 0,
    published_at timestamptz,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS programs_public_idx
    ON public.programs (sort_order, published_at DESC)
    WHERE status = 'published';

CREATE TABLE IF NOT EXISTS public.home_slides (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    title text NOT NULL,
    category text NOT NULL,
    description text NOT NULL,
    image_url text NOT NULL,
    image_alt text NOT NULL,
    link_url text NOT NULL,
    action_label text NOT NULL,
    sort_order integer NOT NULL DEFAULT 0,
    is_active boolean NOT NULL DEFAULT true,
    starts_at timestamptz,
    ends_at timestamptz,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(),
    CHECK (ends_at IS NULL OR starts_at IS NULL OR ends_at >= starts_at)
);

CREATE INDEX IF NOT EXISTS home_slides_active_order_idx
    ON public.home_slides (sort_order, id)
    WHERE is_active = true;

CREATE TABLE IF NOT EXISTS public.impact_stats (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    label text NOT NULL,
    value numeric(18, 2) NOT NULL CHECK (value >= 0),
    suffix text,
    sort_order integer NOT NULL DEFAULT 0,
    is_active boolean NOT NULL DEFAULT true,
    source_note text,
    updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS impact_stats_active_order_idx
    ON public.impact_stats (sort_order, id)
    WHERE is_active = true;

CREATE TABLE IF NOT EXISTS public.donations (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id integer REFERENCES public.customers(id) ON DELETE SET NULL,
    activity_kind text CHECK (activity_kind IN ('campaign', 'poyesh')),
    activity_id integer,
    activity_slug text,
    activity_title_snapshot text,
    amount_toman bigint NOT NULL CHECK (amount_toman >= 1000),
    refunded_amount_toman bigint NOT NULL DEFAULT 0
        CHECK (refunded_amount_toman >= 0 AND refunded_amount_toman <= amount_toman),
    status text NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'confirmed', 'failed', 'cancelled', 'refunded')),
    donor_name_snapshot text,
    donor_email_snapshot text,
    is_anonymous boolean NOT NULL DEFAULT false,
    confirmed_at timestamptz,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(),
    CHECK (
        (activity_kind IS NULL AND activity_id IS NULL AND activity_slug IS NULL)
        OR (activity_kind IS NOT NULL AND activity_id IS NOT NULL AND activity_slug IS NOT NULL)
    ),
    CHECK (NOT is_anonymous OR donor_name_snapshot IS NULL)
);

CREATE INDEX IF NOT EXISTS donations_activity_created_idx
    ON public.donations (activity_kind, activity_id, created_at DESC);
CREATE INDEX IF NOT EXISTS donations_customer_created_idx
    ON public.donations (customer_id, created_at DESC);
CREATE INDEX IF NOT EXISTS donations_status_created_idx
    ON public.donations (status, created_at DESC);

CREATE TABLE IF NOT EXISTS public.orders (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    order_number text NOT NULL UNIQUE,
    customer_id integer REFERENCES public.customers(id) ON DELETE SET NULL,
    customer_name text NOT NULL,
    customer_email text NOT NULL,
    customer_phone text,
    status text NOT NULL DEFAULT 'pending_payment'
        CHECK (status IN ('pending_payment', 'paid', 'processing', 'completed', 'cancelled', 'refunded')),
    subtotal_toman bigint NOT NULL CHECK (subtotal_toman >= 0),
    total_toman bigint NOT NULL CHECK (total_toman >= 0),
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(),
    CHECK (total_toman = subtotal_toman)
);

CREATE INDEX IF NOT EXISTS orders_customer_created_idx
    ON public.orders (customer_id, created_at DESC);
CREATE INDEX IF NOT EXISTS orders_status_created_idx
    ON public.orders (status, created_at DESC);

CREATE TABLE IF NOT EXISTS public.order_items (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE RESTRICT,
    product_id uuid REFERENCES public.products(id) ON DELETE SET NULL,
    product_name_snapshot text NOT NULL,
    product_slug_snapshot text NOT NULL,
    unit_price_toman bigint NOT NULL CHECK (unit_price_toman >= 0),
    quantity integer NOT NULL CHECK (quantity > 0),
    configuration jsonb NOT NULL DEFAULT '{}'::jsonb
        CHECK (jsonb_typeof(configuration) = 'object'),
    line_total_toman bigint NOT NULL CHECK (line_total_toman >= 0),
    created_at timestamptz NOT NULL DEFAULT now(),
    CHECK (line_total_toman = unit_price_toman * quantity)
);

CREATE INDEX IF NOT EXISTS order_items_order_idx
    ON public.order_items (order_id);

CREATE TABLE IF NOT EXISTS public.banner_deliveries (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    order_item_id uuid NOT NULL UNIQUE
        REFERENCES public.order_items(id) ON DELETE RESTRICT,
    recipient_phone text NOT NULL,
    message_template text NOT NULL,
    display_name text NOT NULL,
    scheduled_at timestamptz NOT NULL,
    timezone text NOT NULL,
    status text NOT NULL DEFAULT 'awaiting_payment'
        CHECK (status IN ('awaiting_payment', 'scheduled', 'sent', 'failed', 'cancelled')),
    sent_at timestamptz,
    provider_reference text,
    failure_reason text,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS banner_deliveries_schedule_idx
    ON public.banner_deliveries (status, scheduled_at);

CREATE TABLE IF NOT EXISTS public.payment_transactions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    donation_id uuid REFERENCES public.donations(id) ON DELETE RESTRICT,
    order_id uuid REFERENCES public.orders(id) ON DELETE RESTRICT,
    provider text,
    provider_reference text,
    status text NOT NULL DEFAULT 'not_started'
        CHECK (status IN ('not_started', 'created', 'pending', 'succeeded', 'failed', 'cancelled', 'refunded')),
    amount_toman bigint NOT NULL CHECK (amount_toman > 0),
    idempotency_key text NOT NULL UNIQUE
        CHECK (char_length(idempotency_key) BETWEEN 8 AND 128),
    request_hash text NOT NULL CHECK (request_hash ~ '^[0-9a-f]{64}$'),
    checkout_url text,
    failure_code text,
    failure_message text,
    paid_at timestamptz,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(),
    CHECK (num_nonnulls(donation_id, order_id) = 1),
    CHECK (status <> 'succeeded' OR paid_at IS NOT NULL)
);

CREATE UNIQUE INDEX IF NOT EXISTS payment_provider_reference_unique
    ON public.payment_transactions (provider, provider_reference)
    WHERE provider_reference IS NOT NULL;
CREATE INDEX IF NOT EXISTS payment_transactions_donation_idx
    ON public.payment_transactions (donation_id, created_at DESC)
    WHERE donation_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS payment_transactions_order_idx
    ON public.payment_transactions (order_id, created_at DESC)
    WHERE order_id IS NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS customers_email_unique_ci
    ON public.customers (lower(email))
    WHERE email IS NOT NULL;

CREATE TABLE IF NOT EXISTS public.auth_otps (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    phone text NOT NULL,
    code_hash text NOT NULL,
    expires_at timestamptz NOT NULL,
    consumed_at timestamptz,
    attempt_count integer NOT NULL DEFAULT 0 CHECK (attempt_count >= 0),
    created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS auth_otps_phone_created_idx
    ON public.auth_otps (phone, created_at DESC);

CREATE TABLE IF NOT EXISTS public.customer_sessions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id integer NOT NULL REFERENCES public.customers(id) ON DELETE CASCADE,
    token_hash text NOT NULL UNIQUE,
    expires_at timestamptz NOT NULL,
    revoked_at timestamptz,
    created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS customer_sessions_active_idx
    ON public.customer_sessions (customer_id, expires_at DESC)
    WHERE revoked_at IS NULL;

CREATE INDEX IF NOT EXISTS customer_sessions_token_active_idx
    ON public.customer_sessions (token_hash, expires_at)
    WHERE revoked_at IS NULL;

CREATE TABLE IF NOT EXISTS public.contact_messages (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 100),
    email text NOT NULL CHECK (char_length(email) <= 254),
    subject text,
    body text NOT NULL CHECK (char_length(body) BETWEEN 5 AND 5000),
    status text NOT NULL DEFAULT 'new'
        CHECK (status IN ('new', 'in_progress', 'resolved', 'spam')),
    created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS contact_messages_inbox_idx
    ON public.contact_messages (status, created_at DESC);

CREATE TABLE IF NOT EXISTS public.noncash_submissions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    kind text NOT NULL CHECK (kind IN ('goods', 'skill')),
    category text NOT NULL CHECK (char_length(category) BETWEEN 2 AND 100),
    name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 100),
    phone text NOT NULL CHECK (char_length(phone) BETWEEN 5 AND 30),
    location text CHECK (location IS NULL OR char_length(location) <= 100),
    details text NOT NULL CHECK (char_length(details) BETWEEN 5 AND 1000),
    availability text CHECK (availability IS NULL OR char_length(availability) <= 160),
    status text NOT NULL DEFAULT 'new'
        CHECK (status IN ('new', 'in_progress', 'resolved', 'spam')),
    created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS noncash_submissions_inbox_idx
    ON public.noncash_submissions (status, created_at DESC);

COMMIT;
