import type { MetadataRoute } from "next";
import { getPublishedCampaigns, getPublishedPoyeshes } from "@/lib/server/site-data";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!siteUrl) return [];

  const baseUrl = siteUrl.replace(/\/$/, "");
  const [campaigns, poyeshes] = await Promise.all([
    getPublishedCampaigns(),
    getPublishedPoyeshes(),
  ]);
  const routes = [
    "",
    "/programs",
    "/campaigns",
    ...campaigns.map(({ slug }) => `/campaigns/${slug}`),
    "/poyesh",
    ...poyeshes.map(({ slug }) => `/poyesh/${slug}`),
    "/about",
    "/contact",
    "/qr",
    "/donate",
    "/archive",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/donate" ? 0.9 : 0.8,
  }));
}