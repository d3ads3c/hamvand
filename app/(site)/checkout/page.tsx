import type { Metadata } from "next";
import ShopCheckout from "@/components/site/ShopCheckout";

export const metadata: Metadata = {
  title: "تکمیل سفارش | فروشگاه هموند",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return <ShopCheckout />;
}
