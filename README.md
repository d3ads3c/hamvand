# Hamvand

Persian RTL website and member PWA built with Next.js.

## Database setup

The app uses PostgreSQL from server-side code. Copy `.env.example` to `.env.local`, set `DATABASE_URL` and a random `AUTH_SECRET` of at least 32 characters, then apply the migrations in order to the database containing the supplied dump:

```sh
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f db/migrations/20261207_customer_auth.sql
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f db/migrations/20261216_donation_activity_id.sql
```

The migration extends `customers`, adds hashed OTP/session storage, persisted contact and non-cash submissions, and adds CMS tables for published articles, products, programs, homepage slides, and impact statistics. It also creates `donations`, `orders`, immutable `order_items`, scheduled banner deliveries, and `payment_transactions` tables. Donation requests, order lines, delivery schedules, and their payment-attempt records are written atomically with idempotency keys. A stored donation/order is not a successful payment: until a provider is configured, payment attempts remain `not_started`, donations remain pending, orders remain awaiting payment, and banner deliveries remain `awaiting_payment`; no amount is charged or banner sent.

Public campaign, poyesh, and gallery pages read published records from the existing `campaigns`, `poyesh`, and `gallary` tables. Public content status values currently accepted from those legacy tables are `active`, `published`, `در حال اجرا`, and `فعال`. Homepage statistics and slides and the program list are database-backed and show no entries until published/configured. Campaign and poyesh totals are derived only from confirmed database donations less recorded refunds. The legacy `campaigns.donated` counter is deliberately not treated as verified donations.

## Phone sign-in

OTP delivery requires `MELI_SMS_URL`, `MELI_SMS_USERNAME`, `MELI_SMS_PASSWORD`, `MELI_SMS_BODY_ID`, and `AUTH_SECRET`. Set these in the server's environment; do not put credentials in client code or commit them. The service sends a URL-encoded `POST` body with these fields:

```text
username=<provider username>
password=<provider password>
bodyId=<approved provider template ID>
to=<customer phone>
text=<one-time code>
```

The provider endpoint must return a successful HTTP status and a JSON response only after accepting the message. OTPs and session tokens are stored as hashes; sessions use an HttpOnly, SameSite=Lax cookie. Configure HTTPS for the provider and website in production.

## PWA and data availability

The app manifest is served at `/manifest.webmanifest`. The service worker provides an offline fallback and does not cache API responses or member pages. Dashboard routes require an authenticated session. Published lists and profile/contact changes require the database migration and environment configuration above.

Payment checkout is not enabled until a payment provider is configured. Donation and store-order endpoints store pending financial records and explicitly report that payment is unavailable; they never claim a payment succeeded. Configure the provider's initiation and verified callback/webhook before allowing payment to be collected or deliveries to be scheduled. The existing external dashboard remains responsible for managing content; this app does not add an admin dashboard.

Set `NEXT_PUBLIC_SHOP_ENABLED=true` to enable storefront pages and product APIs, and `NEXT_PUBLIC_PAYMENTS_ENABLED=true` to allow donation and store-order submissions. Both default to disabled. These public environment values are embedded at build time, so rebuild the app after changing them.

## Development

```sh
npm ci
npm run dev
```

Check changes with `npm run lint` and `npm run build`.
