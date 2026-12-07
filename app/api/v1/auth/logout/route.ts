import { jsonError } from "@/lib/server/api";
import { revokeCurrentSession } from "@/lib/server/customer-auth";

export const runtime = "nodejs";

export async function POST() {
  try {
    await revokeCurrentSession();
    return new Response(null, { status: 204 });
  } catch (error) {
    return jsonError(error);
  }
}
