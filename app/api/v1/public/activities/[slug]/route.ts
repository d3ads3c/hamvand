import { jsonError } from "@/lib/server/api";
import { getPublishedCampaign, getPublishedPoyesh } from "@/lib/server/site-data";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  try {
    const { slug } = await context.params;
    const campaign = await getPublishedCampaign(slug);
    if (campaign) {
      return Response.json({
        data: {
          ...campaign,
          remainingAmountToman: campaign.targetAmount > 0
            ? Math.max(0, campaign.targetAmount - campaign.raisedAmount)
            : null,
          progressPercent: campaign.targetAmount > 0
            ? Math.min(100, Math.round((campaign.raisedAmount / campaign.targetAmount) * 100))
            : null,
          goalAmountToman: campaign.targetAmount || null,
          raisedAmountToman: campaign.raisedAmount,
          donorCount: campaign.donorCount,
        },
      });
    }
    const poyesh = await getPublishedPoyesh(slug);
    if (poyesh) {
      return Response.json({
        data: {
          ...poyesh,
          goalAmountToman: null,
          raisedAmountToman: poyesh.raisedAmount,
          remainingAmountToman: null,
          progressPercent: null,
          donorCount: 0,
        },
      });
    }
    return Response.json(
      { error: { code: "NOT_FOUND", message: "فعالیت پیدا نشد." } },
      { status: 404 },
    );
  } catch (error) {
    return jsonError(error);
  }
}
