import { jsonError } from "@/lib/server/api";
import { getPublishedPrograms } from "@/lib/server/site-data";

export const runtime = "nodejs";

export async function GET() {
  try {
    const programs = await getPublishedPrograms();
    return Response.json({
      data: programs,
      meta: { nextCursor: null, hasMore: false },
    });
  } catch (error) {
    return jsonError(error);
  }
}
