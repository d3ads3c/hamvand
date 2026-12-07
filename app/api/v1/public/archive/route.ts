import { jsonError } from "@/lib/server/api";
import { getPublishedGallery } from "@/lib/server/site-data";

export const runtime = "nodejs";

export async function GET() {
  try {
    const entries = await getPublishedGallery();
    return Response.json({ data: entries, meta: { nextCursor: null, hasMore: false } });
  } catch (error) {
    return jsonError(error);
  }
}
