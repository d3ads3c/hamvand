import type { Metadata } from "next";
import ShopCart from "@/components/site/ShopCart";

export const metadata: Metadata = {
  title: "سبد خرید | فروشگاه هموند",
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return <ShopCart />;
}
