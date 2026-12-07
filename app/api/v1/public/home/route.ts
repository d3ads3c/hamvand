import { jsonError } from "@/lib/server/api";
import {
  getHomeSlides,
  getImpactStats,
  getPublishedCampaigns,
  getPublishedProducts,
} from "@/lib/server/site-data";

export const runtime = "nodejs";

export async function GET() {
  try {
    const [slides, impactStats, campaigns, products] = await Promise.all([
      getHomeSlides(),
      getImpactStats(),
      getPublishedCampaigns(),
      getPublishedProducts(),
    ]);
    return Response.json({ data: { slides, impactStats, campaigns, products } });
  } catch (error) {
    return jsonError(error);
  }
}
