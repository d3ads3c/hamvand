import { ApiError, jsonError } from "@/lib/server/api";
import { isShopEnabled } from "@/lib/features";
import { getPublishedProducts } from "@/lib/server/site-data";

export const runtime = "nodejs";

export async function GET() {
  try {
    if (!isShopEnabled()) {
      throw new ApiError(503, "SHOP_DISABLED", "فروشگاه در حال حاضر غیرفعال است.");
    }

    const products = await getPublishedProducts();
    return Response.json({ data: products, meta: { nextCursor: null, hasMore: false } });
  } catch (error) {
    return jsonError(error);
  }
}
