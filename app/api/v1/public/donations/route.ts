import { ApiError, jsonError, readJsonObject } from "@/lib/server/api";
import { getCurrentCustomer } from "@/lib/server/customer-auth";
import { arePaymentsEnabled } from "@/lib/features";
import { recordDonation } from "@/lib/server/finance";

export const runtime = "nodejs";

function getIdempotencyKey(request: Request) {
  const key = request.headers.get("idempotency-key");
  if (!key || key.length < 8 || key.length > 128 || !/^[A-Za-z0-9._:-]+$/.test(key)) {
    throw new ApiError(400, "IDEMPOTENCY_KEY_REQUIRED", "کلید یکتای درخواست معتبر نیست.");
  }
  return key;
}

export async function POST(request: Request) {
  try {
    if (!arePaymentsEnabled()) {
      throw new ApiError(503, "PAYMENTS_DISABLED", "ثبت حمایت مالی در حال حاضر غیرفعال است.");
    }

    const body = await readJsonObject(request);
    const allowedFields = [
      "activityKind",
      "activitySlug",
      "amountToman",
      "donorName",
      "donorEmail",
      "isAnonymous",
      "recurring",
    ];
    if (Object.keys(body).some((key) => !allowedFields.includes(key))) {
      throw new ApiError(400, "UNKNOWN_FIELD", "درخواست شامل فیلد پشتیبانی‌نشده است.");
    }

    if (!Number.isSafeInteger(body.amountToman) || Number(body.amountToman) < 1000) {
      throw new ApiError(422, "VALIDATION_ERROR", "مبلغ حمایت باید حداقل ۱٬۰۰۰ تومان باشد.");
    }
    if (body.activitySlug !== undefined && (
      typeof body.activitySlug !== "string"
      || body.activitySlug.trim().length === 0
      || body.activitySlug.length > 160
    )) {
      throw new ApiError(422, "VALIDATION_ERROR", "کمپین انتخاب‌شده معتبر نیست.");
    }
    const activityKind = body.activityKind === undefined && body.activitySlug
      ? "campaign"
      : body.activityKind;
    if (activityKind !== undefined && activityKind !== null && activityKind !== "campaign" && activityKind !== "poyesh") {
      throw new ApiError(422, "VALIDATION_ERROR", "نوع کمپین معتبر نیست.");
    }
    if ((body.activitySlug === undefined) !== (activityKind === undefined || activityKind === null)) {
      throw new ApiError(422, "VALIDATION_ERROR", "اطلاعات کمپین انتخاب‌شده کامل نیست.");
    }
    if (typeof body.isAnonymous !== "boolean" || typeof body.recurring !== "boolean") {
      throw new ApiError(422, "VALIDATION_ERROR", "اطلاعات نمایش نام یا نوع پرداخت معتبر نیست.");
    }
    if (body.recurring) {
      throw new ApiError(422, "RECURRING_UNAVAILABLE", "پرداخت دوره‌ای هنوز فعال نیست.");
    }

    const donorName = typeof body.donorName === "string" ? body.donorName.trim() : null;
    if (!body.isAnonymous && (!donorName || donorName.length < 2 || donorName.length > 100)) {
      throw new ApiError(422, "VALIDATION_ERROR", "نام حامی باید بین ۲ تا ۱۰۰ نویسه باشد.");
    }

    let donorEmail: string | null = null;
    if (body.donorEmail !== undefined && body.donorEmail !== null && body.donorEmail !== "") {
      if (typeof body.donorEmail !== "string" || body.donorEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.donorEmail.trim())) {
        throw new ApiError(422, "VALIDATION_ERROR", "نشانی ایمیل معتبر نیست.");
      }
      donorEmail = body.donorEmail.trim().toLowerCase();
    }

    const customer = await getCurrentCustomer();
    const result = await recordDonation(
      {
        activityKind: activityKind === "campaign" || activityKind === "poyesh" ? activityKind : null,
        activitySlug: typeof body.activitySlug === "string" ? body.activitySlug.trim() : null,
        amountToman: Number(body.amountToman),
        donorName: body.isAnonymous ? null : donorName,
        donorEmail,
        isAnonymous: body.isAnonymous,
      },
      getIdempotencyKey(request),
      customer?.id ?? null,
    );
    return Response.json({ data: result }, { status: result.replayed ? 200 : 202 });
  } catch (error) {
    return jsonError(error);
  }
}
