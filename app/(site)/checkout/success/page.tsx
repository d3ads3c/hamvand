import type { Metadata } from "next";
import ShopOrderSuccess from "@/components/site/ShopOrderSuccess";

export const metadata: Metadata = {
  title: "ثبت سفارش | فروشگاه هموند",
  robots: { index: false, follow: false },
};

export default function CheckoutSuccessPage() {
  return <ShopOrderSuccess />;
}
