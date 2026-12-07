import { ApiError, jsonError } from "@/lib/server/api";
import { getCurrentCustomer } from "@/lib/server/customer-auth";

export const runtime = "nodejs";

export async function GET() {
  try {
    const customer = await getCurrentCustomer();
    if (!customer) throw new ApiError(401, "UNAUTHENTICATED", "برای ادامه وارد حساب کاربری شوید.");
    return Response.json({ data: customer });
  } catch (error) {
    return jsonError(error);
  }
}
