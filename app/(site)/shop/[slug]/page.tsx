import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetails from "@/components/site/ProductDetails";
import { shopProducts, treeOptions } from "@/lib/shop";

export const metadata: Metadata = {
  title: "جزئیات محصول | فروشگاه هموند",
  robots: { index: false, follow: false },
};

export default async function ShopProductPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ tree?: string | string[] }>;
}) {
  const [{ slug }, { tree }] = await Promise.all([params, searchParams]);
  const product = shopProducts.find((item) => item.slug === slug);
  if (!product) notFound();
  const initialTreeType = typeof tree === "string" ? treeOptions.find((option) => option.id === tree)?.id : undefined;
  return <ProductDetails product={product} initialTreeType={product.categoryKey === "tree" ? initialTreeType : undefined} />;
}
