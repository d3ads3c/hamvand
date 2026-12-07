import { jsonError, readJsonObject } from "@/lib/server/api";
import { normalizeIranianPhone, requestOtp } from "@/lib/server/customer-auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await readJsonObject(request);
    const phone = normalizeIranianPhone(body.phone);
    const expiresAt = await requestOtp(phone);
    return Response.json({ data: { expiresAt } });
  } catch (error) {
    return jsonError(error);
  }
}
