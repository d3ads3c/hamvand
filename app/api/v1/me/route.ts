import { ApiError, jsonError, readJsonObject } from "@/lib/server/api";
import { getCurrentCustomer, updateCustomerProfile } from "@/lib/server/customer-auth";

export const runtime = "nodejs";

export async function PATCH(request: Request) {
  try {
    const customer = await getCurrentCustomer();
    if (!customer) throw new ApiError(401, "UNAUTHENTICATED", "برای ادامه وارد حساب کاربری شوید.");

    const body = await readJsonObject(request);
    const keys = Object.keys(body);
    if (keys.some((key) => key !== "fullName" && key !== "email")) {
      throw new ApiError(400, "UNKNOWN_FIELD", "درخواست شامل فیلد پشتیبانی‌نشده است.");
    }
    const profile = await updateCustomerProfile(customer.id, body.fullName, body.email);
    return Response.json({ data: profile });
  } catch (error) {
    return jsonError(error);
  }
}
