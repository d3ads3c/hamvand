import { jsonError } from "@/lib/server/api";
import { getPublishedProducts } from "@/lib/server/site-data";

export const runtime = "nodejs";

export async function GET() {
  try {
    const products = await getPublishedProducts();
    return Response.json({ data: products, meta: { nextCursor: null, hasMore: false } });
  } catch (error) {
    return jsonError(error);
  }
}
