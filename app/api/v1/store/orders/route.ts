import { ApiError, jsonError, readJsonObject } from "@/lib/server/api";
import { getCurrentCustomer, normalizeIranianPhone } from "@/lib/server/customer-auth";
import { arePaymentsEnabled, isShopEnabled } from "@/lib/features";
import { recordStoreOrder, type StoreOrderItemInput } from "@/lib/server/finance";

export const runtime = "nodejs";

function getIdempotencyKey(request: Request) {
  const key = request.headers.get("idempotency-key");
  if (!key || key.length < 8 || key.length > 128 || !/^[A-Za-z0-9._:-]+$/.test(key)) {
    throw new ApiError(400, "IDEMPOTENCY_KEY_REQUIRED", "کلید یکتای درخواست معتبر نیست.");
  }
  return key;
}

function parseItems(value: unknown): StoreOrderItemInput[] {
  if (!Array.isArray(value) || value.length < 1 || value.length > 30) {
    throw new ApiError(422, "VALIDATION_ERROR", "سبد خرید باید بین ۱ تا ۳۰ قلم داشته باشد.");
  }

  return value.map((entry) => {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
      throw new ApiError(422, "VALIDATION_ERROR", "یکی از اقلام سبد خرید معتبر نیست.");
    }
    const item = entry as Record<string, unknown>;
    const allowedFields = [
      "productSlug",
      "quantity",
      "displayName",
      "treeType",
      "bannerTemplate",
      "recipientPhone",
      "deliveryDate",
      "deliveryTime",
    ];
    if (Object.keys(item).some((key) => !allowedFields.includes(key))) {
      throw new ApiError(400, "UNKNOWN_FIELD", "قلم سبد خرید شامل فیلد پشتیبانی‌نشده است.");
    }
    if (
      typeof item.productSlug !== "string"
      || item.productSlug.trim().length < 1
      || item.productSlug.length > 160
      || !Number.isInteger(item.quantity)
      || Number(item.quantity) < 1
      || Number(item.quantity) > 20
      || typeof item.displayName !== "string"
    ) {
      throw new ApiError(422, "VALIDATION_ERROR", "مشخصات محصول یا تعداد آن معتبر نیست.");
    }
    for (const field of ["treeType", "bannerTemplate", "recipientPhone", "deliveryDate", "deliveryTime"] as const) {
      if (item[field] !== undefined && typeof item[field] !== "string") {
        throw new ApiError(422, "VALIDATION_ERROR", "گزینه‌های انتخاب‌شده برای محصول معتبر نیستند.");
      }
    }

    return {
      productSlug: item.productSlug.trim(),
      quantity: Number(item.quantity),
      displayName: item.displayName,
      ...(typeof item.treeType === "string" ? { treeType: item.treeType } : {}),
      ...(typeof item.bannerTemplate === "string" ? { bannerTemplate: item.bannerTemplate } : {}),
      ...(typeof item.recipientPhone === "string" ? { recipientPhone: item.recipientPhone } : {}),
      ...(typeof item.deliveryDate === "string" ? { deliveryDate: item.deliveryDate } : {}),
      ...(typeof item.deliveryTime === "string" ? { deliveryTime: item.deliveryTime } : {}),
    };
  });
}

export async function POST(request: Request) {
  try {
    if (!isShopEnabled()) {
      throw new ApiError(503, "SHOP_DISABLED", "فروشگاه در حال حاضر غیرفعال است.");
    }
    if (!arePaymentsEnabled()) {
      throw new ApiError(503, "PAYMENTS_DISABLED", "ثبت سفارش تا زمان فعال شدن پرداخت غیرفعال است.");
    }

    const body = await readJsonObject(request);
    if (Object.keys(body).some((key) => !["customerName", "customerEmail", "customerPhone", "items"].includes(key))) {
      throw new ApiError(400, "UNKNOWN_FIELD", "درخواست شامل فیلد پشتیبانی‌نشده است.");
    }

    if (typeof body.customerName !== "string" || body.customerName.trim().length < 2 || body.customerName.trim().length > 100) {
      throw new ApiError(422, "VALIDATION_ERROR", "نام خریدار باید بین ۲ تا ۱۰۰ نویسه باشد.");
    }
    if (
      typeof body.customerEmail !== "string"
      || body.customerEmail.length > 254
      || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.customerEmail.trim())
    ) {
      throw new ApiError(422, "VALIDATION_ERROR", "نشانی ایمیل معتبر نیست.");
    }
    if (body.customerPhone !== undefined && body.customerPhone !== null && typeof body.customerPhone !== "string") {
      throw new ApiError(422, "VALIDATION_ERROR", "شماره همراه خریدار معتبر نیست.");
    }

    const items = parseItems(body.items);
    const customer = await getCurrentCustomer();
    const result = await recordStoreOrder(
      {
        customerName: body.customerName,
        customerEmail: body.customerEmail,
        customerPhone: typeof body.customerPhone === "string" && body.customerPhone.trim()
          ? normalizeIranianPhone(body.customerPhone)
          : null,
        items,
      },
      getIdempotencyKey(request),
      customer?.id ?? null,
    );
    if (result.kind !== "order") {
      throw new ApiError(409, "IDEMPOTENCY_KEY_REUSED", "این کلید برای درخواست دیگری استفاده شده است.");
    }
    return Response.json({ data: result }, { status: result.replayed ? 200 : 202 });
  } catch (error) {
    return jsonError(error);
  }
}
