import { ApiError, jsonError, readJsonObject } from "@/lib/server/api";
import { getPool } from "@/lib/server/db";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await readJsonObject(request);
    if (Object.keys(body).some((key) => !["name", "email", "subject", "body"].includes(key))) {
      throw new ApiError(400, "UNKNOWN_FIELD", "درخواست شامل فیلد پشتیبانی‌نشده است.");
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const message = typeof body.body === "string" ? body.body.trim() : "";
    const subject = typeof body.subject === "string" ? body.subject.trim() : null;
    if (name.length < 2 || name.length > 100) {
      throw new ApiError(422, "VALIDATION_ERROR", "نام باید بین ۲ تا ۱۰۰ نویسه باشد.");
    }
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new ApiError(422, "VALIDATION_ERROR", "نشانی ایمیل معتبر نیست.");
    }
    if (message.length < 5 || message.length > 5000) {
      throw new ApiError(422, "VALIDATION_ERROR", "متن پیام باید بین ۵ تا ۵۰۰۰ نویسه باشد.");
    }
    if (subject && subject.length > 200) {
      throw new ApiError(422, "VALIDATION_ERROR", "موضوع پیام نباید بیشتر از ۲۰۰ نویسه باشد.");
    }

    const result = await getPool().query<{ id: string }>(
      `INSERT INTO public.contact_messages (name, email, subject, body)
       VALUES ($1, $2, $3, $4)
       RETURNING id`,
      [name, email, subject, message],
    );
    return Response.json({ data: { id: result.rows[0].id } }, { status: 201 });
  } catch (error) {
    return jsonError(error);
  }
}
