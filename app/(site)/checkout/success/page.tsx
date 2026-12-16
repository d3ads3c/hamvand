import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ShopOrderSuccess from "@/components/site/ShopOrderSuccess";
import { isShopEnabled } from "@/lib/features";

export const metadata: Metadata = {
  title: "ثبت سفارش | فروشگاه هموند",
  robots: { index: false, follow: false },
};

export default function CheckoutSuccessPage() {
  if (!isShopEnabled()) notFound();

  return <ShopOrderSuccess />;
}
