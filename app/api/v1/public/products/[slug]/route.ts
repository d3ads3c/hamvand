import { ApiError, jsonError } from "@/lib/server/api";
import { isShopEnabled } from "@/lib/features";
import { getPublishedProduct } from "@/lib/server/site-data";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  try {
    if (!isShopEnabled()) {
      throw new ApiError(503, "SHOP_DISABLED", "فروشگاه در حال حاضر غیرفعال است.");
    }

    const { slug } = await context.params;
    const product = await getPublishedProduct(slug);
    if (!product) {
      return Response.json(
        { error: { code: "NOT_FOUND", message: "محصول پیدا نشد." } },
        { status: 404 },
      );
    }
    return Response.json({ data: product });
  } catch (error) {
    return jsonError(error);
  }
}
