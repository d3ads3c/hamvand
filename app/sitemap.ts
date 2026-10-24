import type { MetadataRoute } from "next";
import { campaigns } from "@/lib/campaigns";
import { poyeshes } from "@/lib/poyesh";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!siteUrl) return [];

  const baseUrl = siteUrl.replace(/\/$/, "");
  const routes = ["", "/programs", "/campaigns", ...campaigns.map(({ slug }) => `/campaigns/${slug}`), "/poyesh", ...poyeshes.map(({ slug }) => `/poyesh/${slug}`), "/about", "/contact", "/donate", "/shop", "/archive"];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/donate" ? 0.9 : 0.8,
  }));
}