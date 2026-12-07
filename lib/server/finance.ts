import "server-only";

import { createHash, randomBytes } from "node:crypto";
import type { PoolClient } from "pg";
import { bannerTemplates, treeOptions } from "@/lib/shop";
import { ApiError } from "@/lib/server/api";
import { getPool } from "@/lib/server/db";
import { normalizeIranianPhone } from "@/lib/server/customer-auth";

const publicStatuses = ["active", "published", "در حال اجرا", "فعال"];

type DonationInput = {
  activityKind: "campaign" | "poyesh" | null;
  activitySlug: string | null;
  amountToman: number;
  donorName: string | null;
  donorEmail: string | null;
  isAnonymous: boolean;
};

export type StoreOrderItemInput = {
  productSlug: string;
  quantity: number;
  displayName: string;
  treeType?: string;
  bannerTemplate?: string;
  recipientPhone?: string;
  deliveryDate?: string;
  deliveryTime?: string;
};

export type StoreOrderInput = {
  customerName: string;
  customerEmail: string;
  customerPhone: string | null;
  items: StoreOrderItemInput[];
};

type ExistingTransaction = {
  id: string;
  request_hash: string;
  status: string;
  failure_code: string | null;
  amount_toman: string;
  donation_id: string | null;
  donation_status: string | null;
  order_number: string | null;
  order_status: string | null;
};

function hashRequest(value: unknown) {
  return createHash("sha256").update(JSON.stringify(value)).digest("hex");
}

async function findTransaction(client: PoolClient, idempotencyKey: string) {
  const result = await client.query<ExistingTransaction>(
    `SELECT payment.id, payment.request_hash, payment.status,
            payment.failure_code, payment.amount_toman::text,
            donation.id AS donation_id, donation.status AS donation_status,
            customer_order.order_number, customer_order.status AS order_status
     FROM public.payment_transactions AS payment
     LEFT JOIN public.donations AS donation ON donation.id = payment.donation_id
     LEFT JOIN public.orders AS customer_order ON customer_order.id = payment.order_id
     WHERE payment.idempotency_key = $1`,
    [idempotencyKey],
  );
  return result.rows[0];
}

function replayTransaction(
  existing: ExistingTransaction,
  requestHash: string,
) {
  if (existing.request_hash !== requestHash) {
    throw new ApiError(409, "IDEMPOTENCY_KEY_REUSED", "این کلید برای درخواست دیگری استفاده شده است.");
  }
  if (existing.donation_id) {
    return {
      kind: "donation" as const,
      donationId: existing.donation_id,
      transactionId: existing.id,
      donationStatus: existing.donation_status,
      paymentStatus: existing.status,
      paymentAvailable: existing.status !== "not_started",
      replayed: true,
    };
  }
  if (existing.order_number) {
    return {
      kind: "order" as const,
      orderNumber: existing.order_number,
      transactionId: existing.id,
      orderStatus: existing.order_status,
      paymentStatus: existing.status,
      totalToman: existing.amount_toman,
      paymentAvailable: existing.status !== "not_started",
      replayed: true,
    };
  }
  throw new Error("Payment transaction has no associated donation or order.");
}

async function getActivity(
  client: PoolClient,
  kind: "campaign" | "poyesh",
  slug: string,
) {
  const query = kind === "campaign"
    ? `SELECT id, slug, name AS title FROM public.campaigns
       WHERE slug = $1 AND lower(status) = ANY($2::text[])
       ORDER BY id LIMIT 2`
    : `SELECT id, slug, title FROM public.poyesh
       WHERE slug = $1 AND lower(status) = ANY($2::text[])
       ORDER BY id LIMIT 2`;
  const result = await client.query<{ id: number; slug: string; title: string }>(
    query,
    [slug, publicStatuses],
  );
  if (result.rows.length > 1) {
    throw new ApiError(409, "ACTIVITY_SLUG_AMBIGUOUS", "این کمپین شناسه یکتایی ندارد؛ با پشتیبانی تماس بگیرید.");
  }
  const activity = result.rows[0];
  if (!activity) {
    throw new ApiError(404, "ACTIVITY_NOT_FOUND", "کمپین فعالی با این شناسه پیدا نشد.");
  }
  return activity;
}

export async function recordDonation(
  input: DonationInput,
  idempotencyKey: string,
  customerId: number | null,
) {
  const requestHash = hashRequest(input);
  const client = await getPool().connect();
  let transactionOpen = false;

  try {
    await client.query("BEGIN");
    transactionOpen = true;
    const existing = await findTransaction(client, idempotencyKey);
    if (existing) {
      await client.query("COMMIT");
      transactionOpen = false;
      return replayTransaction(existing, requestHash);
    }

    const activity = input.activityKind && input.activitySlug
      ? await getActivity(client, input.activityKind, input.activitySlug)
      : null;
    const donationResult = await client.query<{ id: string }>(
      `INSERT INTO public.donations (
         customer_id, activity_kind, activity_id, activity_slug,
         activity_title_snapshot, amount_toman, donor_name_snapshot,
         donor_email_snapshot, is_anonymous
       )
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING id`,
      [
        customerId,
        input.activityKind,
        activity?.id ?? null,
        activity?.slug ?? null,
        activity?.title ?? null,
        input.amountToman,
        input.isAnonymous ? null : input.donorName,
        input.donorEmail,
        input.isAnonymous,
      ],
    );
    const donationId = donationResult.rows[0].id;
    const paymentResult = await client.query<{ id: string }>(
      `INSERT INTO public.payment_transactions (
         donation_id, status, amount_toman, idempotency_key, request_hash,
         failure_code, failure_message
       )
       VALUES ($1, 'not_started', $2, $3, $4,
               'PAYMENT_PROVIDER_NOT_CONFIGURED',
               'No payment provider is configured; no charge was attempted.')
       ON CONFLICT (idempotency_key) DO NOTHING
       RETURNING id`,
      [donationId, input.amountToman, idempotencyKey, requestHash],
    );
    if (!paymentResult.rows[0]) {
      await client.query("ROLLBACK");
      transactionOpen = false;
      const replayClient = await getPool().connect();
      try {
        const concurrent = await findTransaction(replayClient, idempotencyKey);
        if (!concurrent) throw new Error("Conflicting payment transaction was not found.");
        return replayTransaction(concurrent, requestHash);
      } finally {
        replayClient.release();
      }
    }

    await client.query("COMMIT");
    transactionOpen = false;
    return {
      kind: "donation" as const,
      donationId,
      transactionId: paymentResult.rows[0].id,
      donationStatus: "pending",
      paymentStatus: "not_started",
      paymentAvailable: false,
      replayed: false,
    };
  } catch (error) {
    if (transactionOpen) await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

function validateConfiguration(
  productType: "tree" | "banner",
  item: StoreOrderItemInput,
): Record<string, string> {
  const displayName = item.displayName.trim();
  const maxNameLength = productType === "tree" ? 60 : 80;
  if (displayName.length < 2 || displayName.length > maxNameLength) {
    throw new ApiError(422, "VALIDATION_ERROR", "نام یا متن روی محصول معتبر نیست.");
  }

  if (productType === "tree") {
    const treeType = item.treeType;
    if (typeof treeType !== "string" || !treeOptions.some((option) => option.id === treeType)) {
      throw new ApiError(422, "VALIDATION_ERROR", "نوع نهال انتخاب‌شده معتبر نیست.");
    }
    return { displayName, treeType };
  }

  const bannerTemplate = item.bannerTemplate;
  if (typeof bannerTemplate !== "string" || !bannerTemplates.some((template) => template.id === bannerTemplate)) {
    throw new ApiError(422, "VALIDATION_ERROR", "قالب بنر انتخاب‌شده معتبر نیست.");
  }
  if (typeof item.recipientPhone !== "string") {
    throw new ApiError(422, "VALIDATION_ERROR", "شماره همراه گیرنده را وارد کنید.");
  }
  const recipientPhone = normalizeIranianPhone(item.recipientPhone);
  if (!item.deliveryDate || !/^\d{4}-\d{2}-\d{2}$/.test(item.deliveryDate)) {
    throw new ApiError(422, "VALIDATION_ERROR", "تاریخ نمایش بنر معتبر نیست.");
  }
  const date = new Date(`${item.deliveryDate}T00:00:00.000Z`);
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== item.deliveryDate) {
    throw new ApiError(422, "VALIDATION_ERROR", "تاریخ نمایش بنر معتبر نیست.");
  }
  if (!item.deliveryTime || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(item.deliveryTime)) {
    throw new ApiError(422, "VALIDATION_ERROR", "ساعت نمایش بنر معتبر نیست.");
  }

  const iranTime = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tehran",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const localPart = (type: string) => iranTime.find((part) => part.type === type)?.value ?? "";
  const todayInIran = `${localPart("year")}-${localPart("month")}-${localPart("day")}`;
  const currentTimeInIran = `${localPart("hour")}:${localPart("minute")}`;
  if (item.deliveryDate < todayInIran || (item.deliveryDate === todayInIran && item.deliveryTime <= currentTimeInIran)) {
    throw new ApiError(422, "VALIDATION_ERROR", "زمان نمایش بنر باید در آینده باشد.");
  }

  return {
    displayName,
    bannerTemplate,
    recipientPhone,
    deliveryDate: item.deliveryDate,
    deliveryTime: item.deliveryTime,
    timezone: "Asia/Tehran",
  };
}

export async function recordStoreOrder(
  input: StoreOrderInput,
  idempotencyKey: string,
  customerId: number | null,
) {
  const normalizedInput = {
    ...input,
    customerName: input.customerName.trim(),
    customerEmail: input.customerEmail.trim().toLowerCase(),
    customerPhone: input.customerPhone,
  };
  const requestHash = hashRequest(normalizedInput);
  const client = await getPool().connect();
  let transactionOpen = false;

  try {
    await client.query("BEGIN");
    transactionOpen = true;
    const existing = await findTransaction(client, idempotencyKey);
    if (existing) {
      await client.query("COMMIT");
      transactionOpen = false;
      return replayTransaction(existing, requestHash);
    }

    const slugs = [...new Set(input.items.map((item) => item.productSlug))];
    const productsResult = await client.query<{
      id: string;
      slug: string;
      name: string;
      product_type: "tree" | "banner";
      price_toman: string;
    }>(
      `SELECT id, slug, name, product_type, price_toman::text
       FROM public.products
       WHERE slug = ANY($1::text[]) AND status = 'published'
       FOR SHARE`,
      [slugs],
    );
    const products = new Map(productsResult.rows.map((product) => [product.slug, product]));
    if (products.size !== slugs.length) {
      throw new ApiError(422, "PRODUCT_UNAVAILABLE", "یکی از محصولات سبد خرید دیگر در دسترس نیست.");
    }

    const lines = input.items.map((item) => {
      const product = products.get(item.productSlug);
      if (!product) throw new ApiError(422, "PRODUCT_UNAVAILABLE", "محصول انتخاب‌شده در دسترس نیست.");
      const unitPrice = BigInt(product.price_toman);
      if (unitPrice <= BigInt(0)) {
        throw new ApiError(422, "PRODUCT_UNAVAILABLE", "قیمت محصول برای ثبت سفارش معتبر نیست.");
      }
      return {
        product,
        item,
        configuration: validateConfiguration(product.product_type, item),
        unitPrice,
        lineTotal: unitPrice * BigInt(item.quantity),
      };
    });
    const total = lines.reduce((sum, line) => sum + line.lineTotal, BigInt(0));
    if (total > BigInt("9223372036854775807")) {
      throw new ApiError(422, "VALIDATION_ERROR", "مبلغ سفارش از حد مجاز بیشتر است.");
    }

    const orderNumber = `HM-${randomBytes(8).toString("hex").toUpperCase()}`;
    const orderResult = await client.query<{ id: string }>(
      `INSERT INTO public.orders (
         order_number, customer_id, customer_name, customer_email,
         customer_phone, subtotal_toman, total_toman
       )
       VALUES ($1, $2, $3, $4, $5, $6, $6)
       RETURNING id`,
      [
        orderNumber,
        customerId,
        normalizedInput.customerName,
        normalizedInput.customerEmail,
        normalizedInput.customerPhone,
        total.toString(),
      ],
    );
    const orderId = orderResult.rows[0].id;
    for (const line of lines) {
      const itemResult = await client.query<{ id: string }>(
        `INSERT INTO public.order_items (
           order_id, product_id, product_name_snapshot, product_slug_snapshot,
           unit_price_toman, quantity, configuration, line_total_toman
         )
         VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb, $8)
         RETURNING id`,
        [
          orderId,
          line.product.id,
          line.product.name,
          line.product.slug,
          line.unitPrice.toString(),
          line.item.quantity,
          JSON.stringify(line.configuration),
          line.lineTotal.toString(),
        ],
      );
      if (line.product.product_type === "banner") {
        await client.query(
          `INSERT INTO public.banner_deliveries (
             order_item_id, recipient_phone, message_template, display_name,
              scheduled_at, timezone, status
           )
           VALUES (
             $1, $2, $3, $4,
             (($5::date + $6::time) AT TIME ZONE $7),
             $7, 'awaiting_payment'
           )`,
          [
            itemResult.rows[0].id,
            line.configuration.recipientPhone,
            line.configuration.bannerTemplate,
            line.configuration.displayName,
            line.configuration.deliveryDate,
            line.configuration.deliveryTime,
            line.configuration.timezone,
          ],
        );
      }
    }
    const paymentResult = await client.query<{ id: string }>(
      `INSERT INTO public.payment_transactions (
         order_id, status, amount_toman, idempotency_key, request_hash,
         failure_code, failure_message
       )
       VALUES ($1, 'not_started', $2, $3, $4,
               'PAYMENT_PROVIDER_NOT_CONFIGURED',
               'No payment provider is configured; no charge was attempted.')
       ON CONFLICT (idempotency_key) DO NOTHING
       RETURNING id`,
      [orderId, total.toString(), idempotencyKey, requestHash],
    );
    if (!paymentResult.rows[0]) {
      await client.query("ROLLBACK");
      transactionOpen = false;
      const replayClient = await getPool().connect();
      try {
        const concurrent = await findTransaction(replayClient, idempotencyKey);
        if (!concurrent) throw new Error("Conflicting payment transaction was not found.");
        return replayTransaction(concurrent, requestHash);
      } finally {
        replayClient.release();
      }
    }

    await client.query("COMMIT");
    transactionOpen = false;
    return {
      kind: "order" as const,
      orderNumber,
      transactionId: paymentResult.rows[0].id,
      orderStatus: "pending_payment",
      paymentStatus: "not_started",
      totalToman: total.toString(),
      paymentAvailable: false,
      replayed: false,
    };
  } catch (error) {
    if (transactionOpen) await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
