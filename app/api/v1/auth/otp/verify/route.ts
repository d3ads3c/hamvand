import { ApiError, jsonError, readJsonObject } from "@/lib/server/api";
import {
  normalizeIranianPhone,
  sessionCookieNameForResponse,
  sessionCookieOptions,
  verifyOtp,
} from "@/lib/server/customer-auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await readJsonObject(request);
    const phone = normalizeIranianPhone(body.phone);
    if (typeof body.code !== "string") {
      throw new ApiError(422, "VALIDATION_ERROR", "کد تایید معتبر نیست.");
    }

    const { customer, sessionToken } = await verifyOtp(phone, body.code);
    const response = Response.json({ data: customer });
    response.headers.append(
      "Set-Cookie",
      `${sessionCookieNameForResponse()}=${sessionToken}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${sessionCookieOptions().maxAge}${sessionCookieOptions().secure ? "; Secure" : ""}`,
    );
    return response;
  } catch (error) {
    return jsonError(error);
  }
}
