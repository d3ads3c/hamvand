import { ApiError, jsonError } from "@/lib/server/api";
import { getPublishedCampaigns, getPublishedPoyeshes } from "@/lib/server/site-data";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    const kind = new URL(request.url).searchParams.get("kind");
    if (kind === "campaign") {
      return Response.json({
        data: await getPublishedCampaigns(),
        meta: { nextCursor: null, hasMore: false },
      });
    }
    if (kind === "poyesh") {
      return Response.json({
        data: await getPublishedPoyeshes(),
        meta: { nextCursor: null, hasMore: false },
      });
    }
    if (kind === null) {
      const [campaigns, poyeshes] = await Promise.all([
        getPublishedCampaigns(),
        getPublishedPoyeshes(),
      ]);
      const data = [
        ...campaigns.map((activity) => ({ ...activity, kind: "campaign" as const })),
        ...poyeshes.map((activity) => ({
          ...activity,
          status: "فعال",
          targetAmount: 0,
          kind: "poyesh" as const,
        })),
      ];
      return Response.json({
        data,
        meta: { nextCursor: null, hasMore: false },
      });
    }
    throw new ApiError(400, "VALIDATION_ERROR", "نوع فعالیت باید campaign یا poyesh باشد.");
  } catch (error) {
    return jsonError(error);
  }
}
