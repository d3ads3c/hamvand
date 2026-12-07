import { ApiError, jsonError, readJsonObject } from "@/lib/server/api";
import { getPool } from "@/lib/server/db";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await readJsonObject(request);
    if (Object.keys(body).some((key) => !["kind", "category", "name", "phone", "location", "details", "availability"].includes(key))) {
      throw new ApiError(400, "UNKNOWN_FIELD", "درخواست شامل فیلد پشتیبانی‌نشده است.");
    }

    const kind = body.kind;
    const category = typeof body.category === "string" ? body.category.trim() : "";
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const location = typeof body.location === "string" ? body.location.trim() : null;
    const details = typeof body.details === "string" ? body.details.trim() : "";
    const availability = typeof body.availability === "string" ? body.availability.trim() : null;

    if (kind !== "goods" && kind !== "skill") {
      throw new ApiError(422, "VALIDATION_ERROR", "نوع همراهی معتبر نیست.");
    }
    if (category.length < 2 || category.length > 100 || name.length < 2 || name.length > 100) {
      throw new ApiError(422, "VALIDATION_ERROR", "زمینه همراهی یا نام معتبر نیست.");
    }
    if (phone.length < 5 || phone.length > 30 || details.length < 5 || details.length > 1000) {
      throw new ApiError(422, "VALIDATION_ERROR", "شماره تماس یا شرح پیشنهاد معتبر نیست.");
    }
    if ((location && location.length > 100) || (availability && availability.length > 160)) {
      throw new ApiError(422, "VALIDATION_ERROR", "اطلاعات اختیاری بیش از حد مجاز است.");
    }

    const result = await getPool().query<{ id: string }>(
      `INSERT INTO public.noncash_submissions
         (kind, category, name, phone, location, details, availability)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id`,
      [kind, category, name, phone, location || null, details, availability || null],
    );
    return Response.json({ data: { id: result.rows[0].id } }, { status: 201 });
  } catch (error) {
    return jsonError(error);
  }
}
