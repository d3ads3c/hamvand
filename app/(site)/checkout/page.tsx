import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ShopCheckout from "@/components/site/ShopCheckout";
import { isShopEnabled } from "@/lib/features";

export const metadata: Metadata = {
  title: "تکمیل سفارش | فروشگاه هموند",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  if (!isShopEnabled()) notFound();

  return <ShopCheckout />;
}
