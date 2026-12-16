import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ShopCart from "@/components/site/ShopCart";
import { isShopEnabled } from "@/lib/features";

export const metadata: Metadata = {
  title: "سبد خرید | فروشگاه هموند",
  robots: { index: false, follow: false },
};

export default function CartPage() {
  if (!isShopEnabled()) notFound();

  return <ShopCart />;
}
