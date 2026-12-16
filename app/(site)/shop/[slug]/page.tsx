import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetails from "@/components/site/ProductDetails";
import { isShopEnabled } from "@/lib/features";
import { getTreeOption } from "@/lib/shop";
import { getPublishedProduct } from "@/lib/server/site-data";

export const metadata: Metadata = {
  title: "جزئیات محصول | فروشگاه هموند",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

export default async function ShopProductPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ tree?: string | string[] }>;
}) {
  if (!isShopEnabled()) notFound();

  const [{ slug }, { tree }] = await Promise.all([params, searchParams]);
  const product = await getPublishedProduct(slug);
  if (!product) notFound();
  const initialTreeType = typeof tree === "string" ? getTreeOption(tree)?.id : undefined;
  return <ProductDetails product={product} initialTreeType={product.categoryKey === "tree" ? initialTreeType : undefined} />;
}
