import "server-only";

import type { Campaign } from "@/lib/campaigns";
import type { BlogArticle } from "@/lib/blogs";
import type { ShopProduct } from "@/lib/shop";
import type { Poyesh } from "@/lib/poyesh";
import { getPool } from "@/lib/server/db";

const publicStatuses = ["active", "published", "در حال اجرا", "فعال"];
const fallbackImage = "/img/charity-donate.png";

type CampaignRow = {
  slug: string;
  name: string;
  description: string;
  target: number | string;
  status: string;
  img: string;
  raised_amount_toman: string;
  donor_count: number;
};

type PoyeshRow = {
  slug: string;
  title: string;
  description: string;
  image: string;
  raised_amount_toman: string;
  donor_count: number;
};

type GalleryRow = {
  id: number;
  title: string;
  description: string | null;
  link: string;
};

type ArticleRow = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  published_at: Date | string;
  image_url: string;
  image_alt: string;
  body: unknown;
};

type ProductRow = {
  slug: string;
  name: string;
  category: string;
  product_type: "tree" | "banner";
  summary: string;
  description: string;
  features: unknown;
  image_url: string;
  image_alt: string;
  price_toman: string | number;
};

export type HomeSlide = {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  action: string;
};

export type ImpactStat = {
  id: string;
  label: string;
  value: number;
  suffix: string;
};

export type Program = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
};

function safeMediaUrl(value: string) {
  if (value.startsWith("/") && !value.startsWith("//")) return value;
  try {
    const url = new URL(value);
    if (url.protocol === "https:") return url.href;
  } catch {
    return fallbackImage;
  }
  return fallbackImage;
}

function isVideoMediaUrl(value: string) {
  try {
    const pathname = new URL(value, "https://hamvand.net").pathname;
    return /\.(mp4|m4v|mov|webm|ogv)$/i.test(pathname);
  } catch {
    return false;
  }
}

function safeInternalPath(value: string) {
  return value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")
    ? value
    : "/";
}

export async function getHomeSlides(): Promise<HomeSlide[]> {
  const result = await getPool().query<{
    id: string;
    title: string;
    category: string;
    description: string;
    image_url: string;
    image_alt: string;
    link_url: string;
    action_label: string;
  }>(
    `SELECT id, title, category, description, image_url, image_alt,
            link_url, action_label
     FROM public.home_slides
     WHERE is_active = true
       AND (starts_at IS NULL OR starts_at <= now())
       AND (ends_at IS NULL OR ends_at > now())
     ORDER BY sort_order, id
     LIMIT 20`,
  );
  return result.rows.map((row) => ({
    id: row.id,
    title: row.title,
    category: row.category,
    description: row.description,
    image: safeMediaUrl(row.image_url),
    imageAlt: row.image_alt,
    href: safeInternalPath(row.link_url),
    action: row.action_label,
  }));
}

export async function getImpactStats(): Promise<ImpactStat[]> {
  const result = await getPool().query<{
    id: string;
    label: string;
    value: string;
    suffix: string | null;
  }>(
    `SELECT id, label, value::text, suffix
     FROM public.impact_stats
     WHERE is_active = true
     ORDER BY sort_order, id
     LIMIT 12`,
  );
  return result.rows.map((row) => ({
    id: row.id,
    label: row.label,
    value: Number(row.value),
    suffix: row.suffix ?? "",
  }));
}

export async function getPublishedPrograms(): Promise<Program[]> {
  const result = await getPool().query<{
    slug: string;
    title: string;
    category: string;
    summary: string;
    description: string;
    image_url: string;
    image_alt: string;
  }>(
    `SELECT slug, title, category, summary, description, image_url, image_alt
     FROM public.programs
     WHERE status = 'published'
       AND (published_at IS NULL OR published_at <= now())
     ORDER BY sort_order, published_at DESC NULLS LAST, id DESC
     LIMIT 100`,
  );
  return result.rows.map((row) => ({
    slug: row.slug,
    title: row.title,
    category: row.category,
    summary: row.summary,
    description: row.description,
    image: safeMediaUrl(row.image_url),
    imageAlt: row.image_alt || row.title,
  }));
}

function campaignFromRow(row: CampaignRow): Campaign {
  return {
    slug: row.slug,
    title: row.name,
    status: row.status,
    description: row.description,
    detail: row.description,
    image: safeMediaUrl(row.img),
    alt: row.name,
    targetAmount: Number(row.target),
    raisedAmount: Number(row.raised_amount_toman),
    donorCount: Number(row.donor_count),
    averageMonthlySupport: 0,
    updates: [],
    topSupporters: [],
    donors: [],
  };
}

export async function getPublishedCampaigns(): Promise<Campaign[]> {
  const result = await getPool().query<CampaignRow>(
    `SELECT campaign.slug, campaign.name, campaign."desc" AS description,
            campaign.target, campaign.status, campaign.img,
            COALESCE(SUM(donation.amount_toman - donation.refunded_amount_toman)
              FILTER (WHERE donation.status = 'confirmed'), 0)::text
              AS raised_amount_toman,
            COUNT(donation.id) FILTER (WHERE donation.status = 'confirmed')::int AS donor_count
     FROM public.campaigns AS campaign
     LEFT JOIN public.donations AS donation
       ON donation.activity_kind = 'campaign' AND donation.activity_id = campaign.id
     WHERE lower(campaign.status) = ANY($1::text[])
     GROUP BY campaign.id
     ORDER BY campaign.start_date DESC, campaign.id DESC
     LIMIT 100`,
    [publicStatuses],
  );
  return result.rows.map(campaignFromRow);
}

export async function getPublishedCampaign(slug: string): Promise<Campaign | undefined> {
  const result = await getPool().query<CampaignRow>(
    `SELECT campaign.slug, campaign.name, campaign."desc" AS description,
            campaign.target, campaign.status, campaign.img,
            COALESCE(SUM(donation.amount_toman - donation.refunded_amount_toman)
              FILTER (WHERE donation.status = 'confirmed'), 0)::text
              AS raised_amount_toman,
            COUNT(donation.id) FILTER (WHERE donation.status = 'confirmed')::int AS donor_count
     FROM public.campaigns AS campaign
     LEFT JOIN public.donations AS donation
       ON donation.activity_kind = 'campaign' AND donation.activity_id = campaign.id
     WHERE campaign.slug = $1 AND lower(campaign.status) = ANY($2::text[])
     GROUP BY campaign.id
     LIMIT 1`,
    [slug, publicStatuses],
  );
  return result.rows[0] ? campaignFromRow(result.rows[0]) : undefined;
}

export async function getPublishedPoyeshes(): Promise<Poyesh[]> {
  const result = await getPool().query<PoyeshRow>(
    `SELECT activity.slug, activity.title, activity."desc" AS description,
            activity.img AS image,
            COALESCE(SUM(donation.amount_toman - donation.refunded_amount_toman)
              FILTER (WHERE donation.status = 'confirmed'), 0)::text
              AS raised_amount_toman,
            COUNT(donation.id) FILTER (WHERE donation.status = 'confirmed')::int AS donor_count
     FROM public.poyesh AS activity
     LEFT JOIN public.donations AS donation
       ON donation.activity_kind = 'poyesh' AND donation.activity_id = activity.id
     WHERE lower(activity.status) = ANY($1::text[])
     GROUP BY activity.id
     ORDER BY activity.id DESC
     LIMIT 100`,
    [publicStatuses],
  );
  return result.rows.map((row) => ({
    slug: row.slug,
    title: row.title,
    category: row.title,
    description: row.description,
    detail: row.description,
    image: safeMediaUrl(row.image),
    alt: row.title,
    raisedAmount: Number(row.raised_amount_toman),
    donorCount: Number(row.donor_count),
    donors: [],
    reviews: [],
    updates: [],
  }));
}

export async function getPublishedPoyesh(slug: string): Promise<Poyesh | undefined> {
  const result = await getPool().query<PoyeshRow>(
    `SELECT activity.slug, activity.title, activity."desc" AS description,
            activity.img AS image,
            COALESCE(SUM(donation.amount_toman - donation.refunded_amount_toman)
              FILTER (WHERE donation.status = 'confirmed'), 0)::text
              AS raised_amount_toman,
            COUNT(donation.id) FILTER (WHERE donation.status = 'confirmed')::int AS donor_count
     FROM public.poyesh AS activity
     LEFT JOIN public.donations AS donation
       ON donation.activity_kind = 'poyesh' AND donation.activity_id = activity.id
     WHERE activity.slug = $1 AND lower(activity.status) = ANY($2::text[])
     GROUP BY activity.id
     LIMIT 1`,
    [slug, publicStatuses],
  );
  const row = result.rows[0];
  if (!row) return undefined;
  return {
    slug: row.slug,
    title: row.title,
    category: row.title,
    description: row.description,
    detail: row.description,
    image: safeMediaUrl(row.image),
    alt: row.title,
    raisedAmount: Number(row.raised_amount_toman),
    donorCount: Number(row.donor_count),
    donors: [],
    reviews: [],
    updates: [],
  };
}

export async function getPublishedGallery() {
  const result = await getPool().query<GalleryRow>(
    `SELECT id, title, "desc" AS description, link
     FROM public.gallary
     WHERE lower(status) = ANY($1::text[])
     ORDER BY id DESC
     LIMIT 100`,
    [publicStatuses],
  );
  return result.rows.map((row) => ({
    id: String(row.id),
    title: row.title,
    description: row.description ?? "",
    image: safeMediaUrl(row.link),
    mediaType: isVideoMediaUrl(row.link) ? "video" : "image",
    alt: row.title,
  }));
}

function articleFromRow(row: ArticleRow): BlogArticle {
  const body = Array.isArray(row.body)
    ? row.body.filter((paragraph): paragraph is string => typeof paragraph === "string")
    : [];
  return {
    slug: row.slug,
    category: row.category,
    title: row.title,
    excerpt: row.excerpt,
    date: new Date(row.published_at).toISOString(),
    image: safeMediaUrl(row.image_url),
    alt: row.image_alt || row.title,
    content: body,
  };
}

export async function getPublishedArticles(limit = 100): Promise<BlogArticle[]> {
  const safeLimit = Number.isInteger(limit) ? Math.min(100, Math.max(1, limit)) : 100;
  const result = await getPool().query<ArticleRow>(
    `SELECT slug, category, title, excerpt, published_at, image_url, image_alt, body
     FROM public.articles
     WHERE status = 'published' AND published_at <= now()
     ORDER BY published_at DESC, id DESC
     LIMIT $1`,
    [safeLimit],
  );
  return result.rows.map(articleFromRow);
}

export async function getPublishedArticle(slug: string): Promise<BlogArticle | undefined> {
  const result = await getPool().query<ArticleRow>(
    `SELECT slug, category, title, excerpt, published_at, image_url, image_alt, body
     FROM public.articles
     WHERE slug = $1 AND status = 'published' AND published_at <= now()
     LIMIT 1`,
    [slug],
  );
  return result.rows[0] ? articleFromRow(result.rows[0]) : undefined;
}

function productFromRow(row: ProductRow): ShopProduct {
  return {
    slug: row.slug,
    name: row.name,
    category: row.category,
    categoryKey: row.product_type,
    summary: row.summary,
    description: row.description,
    features: Array.isArray(row.features)
      ? row.features.filter((feature): feature is string => typeof feature === "string")
      : [],
    image: safeMediaUrl(row.image_url),
    imageAlt: row.image_alt || row.name,
    price: Number(row.price_toman),
  };
}

export async function getPublishedProducts(): Promise<ShopProduct[]> {
  const result = await getPool().query<ProductRow>(
    `SELECT slug, name, category, product_type, summary, description, features,
            image_url, image_alt, price_toman
     FROM public.products
     WHERE status = 'published'
     ORDER BY sort_order, created_at DESC
     LIMIT 100`,
  );
  return result.rows.map(productFromRow);
}

export async function getPublishedProduct(slug: string): Promise<ShopProduct | undefined> {
  const result = await getPool().query<ProductRow>(
    `SELECT slug, name, category, product_type, summary, description, features,
            image_url, image_alt, price_toman
     FROM public.products
     WHERE slug = $1 AND status = 'published'
     LIMIT 1`,
    [slug],
  );
  return result.rows[0] ? productFromRow(result.rows[0]) : undefined;
}
